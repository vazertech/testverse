import SwiftUI

@MainActor
final class GmailThreadModel: ObservableObject {
    enum Work: Equatable { case suggest, structure }

    let row: GmailRow
    let rich = RichText()
    @Published private(set) var mails: [GmailMail] = []
    @Published private(set) var loading = true
    @Published private(set) var problem = ""
    @Published var expanded: Set<String> = []
    @Published private(set) var pages: [String: String] = [:]
    @Published private(set) var thumbs: [String: UIImage] = [:]
    @Published private(set) var opening: String?
    @Published private(set) var fileNote = ""
    @Published var writing = false
    @Published private(set) var working: Work?
    @Published private(set) var undo: NSAttributedString?
    @Published private(set) var note = ""
    @Published private(set) var saving = false
    @Published private(set) var savedText: NSAttributedString?
    @Published private(set) var saveNote = ""
    @Published private(set) var sending = false
    @Published private(set) var sent = false
    private var preparing: Set<String> = []
    private var thumbing: Set<String> = []
    private var bytes: [String: Data] = [:]
    private var look: SlackLook?
    private var shown: [String: [GmailFile]] = [:]

    private static var drafts: [String: String] = [:]
    private static var draftText: [String: NSAttributedString] = [:]
    private static var unsent: [String: NSAttributedString] = [:]

    static func forget() {
        drafts = [:]
        draftText = [:]
        unsent = [:]
    }

    init(row: GmailRow) { self.row = row }

    func files(_ mail: GmailMail) -> [GmailFile] { shown[mail.id] ?? [] }

    var subject: String {
        let s = mails.last(where: { !$0.subject.isEmpty })?.subject ?? ""
        return s.isEmpty ? row.subject : s
    }

    var saved: Bool { savedText.map { $0.isEqual(to: rich.text) } ?? false }

    func load() async {
        loading = true
        problem = ""
        do {
            let got = try await GmailAPI.thread(row.id)
            for mail in got { shown[mail.id] = MailPage.files(mail) }
            mails = got
            if let last = got.last {
                expanded = [last.id]
                prepare(last)
            }
            loading = false
            if let t = Self.draftText[row.id] { savedText = t }
            if rich.isEmpty, let t = Self.unsent[row.id] ?? Self.draftText[row.id] { rich.set(t) }
        } catch GmailError.signedOut {
            GmailStore.shared.endSignIn()
            problem = "Your Gmail sign-in ended: sign in again in Setup"
            loading = false
        } catch {
            problem = GmailError.line(error)
            loading = false
        }
    }

    func leave() {
        Self.unsent[row.id] = rich.isEmpty || saved ? nil : NSAttributedString(attributedString: rich.text)
    }

    func toggle(_ id: String) {
        withAnimation(.easeOut(duration: 0.2)) {
            if expanded.contains(id) { expanded.remove(id) } else { expanded.insert(id) }
        }
        if expanded.contains(id), let mail = mails.first(where: { $0.id == id }) { prepare(mail) }
    }

    func prepare(_ mail: GmailMail) {
        guard pages[mail.id] == nil, !preparing.contains(mail.id) else { return }
        preparing.insert(mail.id)
        Task {
            let want = MailPage.referenced(mail)
            let files = Array(mail.files.filter {
                !$0.cid.isEmpty && want.contains($0.cid.lowercased()) && $0.mime.hasPrefix("image/") && $0.size <= 6_000_000
            }.prefix(12))
            var pics: [String: MailPicture] = [:]
            await withTaskGroup(of: (String, MailPicture?).self) { g in
                for f in files {
                    g.addTask {
                        let d = try? await GmailAPI.attachment(f)
                        return (f.cid.lowercased(), d.map { MailPicture(mime: f.mime, data: $0) })
                    }
                }
                for await (k, p) in g { if let p { pics[k] = p } }
            }
            let got = pics
            let page = await Task.detached(priority: .userInitiated) { MailPage.build(mail, pictures: got) }.value
            pages[mail.id] = page
            preparing.remove(mail.id)
        }
    }

    private func read(_ f: GmailFile) async throws -> Data {
        if let d = bytes[f.id] { return d }
        let d = try await GmailAPI.attachment(f)
        if d.count <= 8_000_000 { bytes[f.id] = d }
        return d
    }

    func thumb(_ f: GmailFile) {
        guard f.isPicture, thumbs[f.id] == nil, !thumbing.contains(f.id) else { return }
        thumbing.insert(f.id)
        Task {
            defer { thumbing.remove(f.id) }
            guard let d = try? await read(f) else { return }
            let img = await Task.detached(priority: .userInitiated) { () -> UIImage? in
                guard let i = UIImage(data: d) else { return nil }
                let s = i.size, k = min(1, 600 / max(s.width, s.height, 1))
                return i.preparingThumbnail(of: CGSize(width: s.width * k, height: s.height * k)) ?? i
            }.value
            if let img { thumbs[f.id] = img }
        }
    }

    func open(_ f: GmailFile) {
        guard opening == nil else { return }
        Haptic.tap()
        opening = f.id
        fileNote = ""
        Task {
            defer { opening = nil }
            do {
                let d = try await read(f)
                let fm = FileManager.default
                let folder = fm.temporaryDirectory.appendingPathComponent("MooMail", isDirectory: true)
                    .appendingPathComponent(UUID().uuidString, isDirectory: true)
                try fm.createDirectory(at: folder, withIntermediateDirectories: true,
                                       attributes: [.protectionKey: FileProtectionType.complete])
                let u = folder.appendingPathComponent(MailFiles.fileName(f))
                try d.write(to: u, options: [.atomic, .completeFileProtection])
                let l = SlackLook(u)
                look = l
                SlackUI.look(l)
            } catch GmailError.signedOut {
                GmailStore.shared.endSignIn()
                fileNote = "Your Gmail sign-in ended: sign in again in Setup"
            } catch {
                fileNote = "Couldn't open it: " + GmailError.line(error)
            }
        }
    }

    func suggest() async {
        guard !mails.isEmpty, working == nil else { return }
        guard ClaudeKey.saved else {
            note = "Add your Claude API key in Setup to use this"
            return
        }
        Haptic.tap()
        working = .suggest
        note = ""
        let before = NSAttributedString(attributedString: rich.text)
        let a = await Claude.reply(subject: subject, mails: mails)
        working = nil
        took(a, before: before, refused: "Claude didn't write a reply for this one")
    }

    func structure() async {
        guard !mails.isEmpty, !rich.isEmpty, working == nil else { return }
        guard ClaudeKey.saved else {
            note = "Add your Claude API key in Setup to use this"
            return
        }
        Haptic.tap()
        working = .structure
        note = ""
        let before = NSAttributedString(attributedString: rich.text)
        let a = await Claude.structure(subject: subject, mails: mails, draft: RichText.markdown(before))
        working = nil
        took(a, before: before, refused: "Claude didn't change this one")
    }

    private func took(_ a: ClaudeAnswer, before: NSAttributedString, refused: String) {
        switch a {
        case .text(let t):
            guard rich.text.isEqual(to: before) else {
                note = "You changed it while Claude was writing: your words stayed"
                return
            }
            rich.set(RichText.fromMarkdown(t))
            undo = before
            Haptic.done()
        case .refused:
            note = refused
        case .failed(let w):
            note = w
        }
    }

    func takeBack() {
        guard let u = undo else { return }
        Haptic.tap()
        rich.set(u)
        undo = nil
    }

    private func reply() -> (raw: String, snap: NSAttributedString)? {
        let text = rich.text.string.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty else { return nil }
        guard GmailKey.canDraft else {
            saveNote = GmailError.line(GmailError.scope)
            return nil
        }
        guard let to = GmailParse.replyTarget(mails) else {
            saveNote = "There's no one to reply to in this thread"
            return nil
        }
        let snap = NSAttributedString(attributedString: rich.text)
        let raw = GmailParse.draftRaw(to: to.to, cc: to.cc,
                                      subject: GmailParse.reSubject(to.subject.isEmpty ? subject : to.subject),
                                      inReplyTo: to.messageID, references: to.references, body: text,
                                      html: RichText.html(snap))
        return (raw, snap)
    }

    private func keep(_ raw: String, _ snap: NSAttributedString) async throws -> String {
        let id = try await GmailAPI.saveDraft(id: Self.drafts[row.id], threadID: row.id, raw: raw)
        Self.drafts[row.id] = id
        Self.draftText[row.id] = snap
        Self.unsent[row.id] = nil
        savedText = snap
        undo = nil
        return id
    }

    func save() async {
        guard !saving, !sending, let r = reply() else { return }
        saving = true
        saveNote = ""
        defer { saving = false }
        do {
            _ = try await keep(r.raw, r.snap)
            Haptic.done()
        } catch GmailError.signedOut {
            GmailStore.shared.endSignIn()
            saveNote = "Your Gmail sign-in ended: sign in again in Setup"
        } catch GmailError.scope {
            saveNote = GmailError.line(GmailError.scope)
        } catch {
            saveNote = "Not saved: " + GmailError.line(error)
        }
    }

    func send() async {
        guard !saving, !sending, working == nil, let r = reply() else { return }
        sending = true
        saveNote = ""
        defer { sending = false }
        var kept = false
        do {
            let id = try await keep(r.raw, r.snap)
            kept = true
            try await GmailAPI.sendDraft(id: id)
            Self.drafts[row.id] = nil
            Self.draftText[row.id] = nil
            savedText = nil
            rich.set(NSAttributedString())
            sent = true
            writing = false
            Haptic.done()
            await load()
            Task { await GmailStore.shared.refresh() }
        } catch GmailError.signedOut {
            GmailStore.shared.endSignIn()
            saveNote = "Not sent: your Gmail sign-in ended, sign in again in Setup"
        } catch GmailError.scope {
            saveNote = GmailError.line(GmailError.scope)
        } catch {
            saveNote = (kept ? "Not sent (it's in your drafts): " : "Not sent: ") + GmailError.line(error)
        }
    }
}

enum GmailLook {
    static let soft = Color(red: 0.949, green: 0.949, blue: 0.969)
    static let hair = Color.black.opacity(0.07)

    private static let clock: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "HH:mm"
        return f
    }()

    private static let day: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "d MMM, HH:mm"
        return f
    }()

    private static let year: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "d MMM yyyy"
        return f
    }()

    static func when(_ at: Double) -> String {
        guard at > 0 else { return "" }
        let d = Date(timeIntervalSince1970: at), cal = Calendar.current
        if cal.isDateInToday(d) { return clock.string(from: d) }
        if cal.component(.year, from: d) == cal.component(.year, from: Date()) { return day.string(from: d) }
        return year.string(from: d)
    }

    static func firstLine(_ s: String) -> String {
        let line = s.split(whereSeparator: \.isNewline).first { !$0.trimmingCharacters(in: .whitespaces).isEmpty }
        return line.map { GmailParse.spaces(String($0)) } ?? ""
    }

    static func people(_ list: String, skipping me: String = "") -> [String] {
        var parts: [String] = []
        var cur = ""
        var quoted = false
        var angle = false
        for ch in list {
            if ch == "\"" { quoted.toggle() }
            if ch == "<" && !quoted { angle = true }
            if ch == ">" && !quoted { angle = false }
            if ch == "," && !quoted && !angle {
                parts.append(cur)
                cur = ""
            } else {
                cur.append(ch)
            }
        }
        parts.append(cur)
        return parts.compactMap { p -> String? in
            let a = GmailParse.address(p)
            guard !a.addr.isEmpty || !a.name.isEmpty else { return nil }
            if !me.isEmpty, a.addr.lowercased() == me { return nil }
            if !a.name.isEmpty { return a.name }
            return String(a.addr.split(separator: "@").first ?? Substring(a.addr))
        }
    }

    static func tint(_ name: String) -> Color {
        if Skin.v2 { return Color(uiColor: Skin.ui(0x6B6B6B)) }
        let n = name.unicodeScalars.reduce(UInt32(7)) { ($0 &* 31) &+ $1.value }
        return Color(hue: Double(n % 360) / 360, saturation: 0.42, brightness: 0.80)
    }
}

struct GmailThreadView: View {
    let row: GmailRow
    @StateObject private var m: GmailThreadModel
    @ObservedObject private var g = GmailStore.shared
    @Environment(\.dismiss) private var dismiss

    init(row: GmailRow) {
        self.row = row
        _m = StateObject(wrappedValue: GmailThreadModel(row: row))
    }

    var body: some View {
        VStack(spacing: 0) {
            top
            ScrollView {
                VStack(alignment: .leading, spacing: 0) {
                    Text(m.subject.isEmpty ? "(no subject)" : m.subject)
                        .font(.system(size: 20, weight: .semibold))
                        .fixedSize(horizontal: false, vertical: true)
                        .padding(.bottom, 8)
                        .accessibilityAddTraits(.isHeader)
                    if m.mails.isEmpty {
                        if m.loading {
                            ProgressView().frame(maxWidth: .infinity).padding(.vertical, 40)
                        } else {
                            VStack(alignment: .leading, spacing: 12) {
                                Text(m.problem.isEmpty ? "Nothing in this thread to show." : m.problem)
                                    .font(.system(size: 15)).foregroundStyle(.secondary)
                                Button("Try again") { Task { await m.load() } }
                                    .font(.system(size: 15, weight: .semibold))
                            }
                            .padding(.vertical, 20)
                        }
                    }
                    ForEach(Array(m.mails.enumerated()), id: \.element.id) { i, mail in
                        if i > 0 { Rectangle().fill(GmailLook.hair).frame(height: 1) }
                        mailView(mail)
                    }
                }
                .padding(.horizontal, 16)
                .padding(.bottom, 24)
            }
            .scrollDismissesKeyboard(.interactively)
            if !m.mails.isEmpty { bottom }
        }
        .background(Color.white.ignoresSafeArea())
        .environment(\.colorScheme, .light)
        .task {
            g.markOpened(row)
            await m.load()
        }
        .onDisappear { m.leave() }
    }

    private var top: some View {
        ZStack {
            Text(countLine).font(.system(size: 13)).foregroundStyle(.secondary)
            HStack {
                roundButton("xmark", "Close") { dismiss() }
                Spacer()
                roundButton("arrow.up.forward.app", "Open Gmail") { GmailOpen.open(thread: row.id) }
            }
        }
        .padding(.horizontal, 16)
        .padding(.top, 18)
        .padding(.bottom, 10)
    }

    private var countLine: String {
        let n = m.mails.isEmpty ? row.count : m.mails.count
        return n == 1 ? "1 mail" : "\(n) mails"
    }

    private func roundButton(_ icon: String, _ label: String, _ action: @escaping () -> Void) -> some View {
        Button {
            Haptic.tap()
            action()
        } label: {
            Image(systemName: icon).font(.system(size: 15, weight: .semibold)).foregroundStyle(.primary)
                .frame(width: 36, height: 36)
                .background(Circle().fill(GmailLook.soft))
        }
        .buttonStyle(.plain)
        .accessibilityLabel(label)
    }

    private func name(_ mail: GmailMail) -> String {
        if mail.mine { return "Me" }
        if !mail.from.isEmpty { return mail.from }
        return GmailParse.address(mail.fromRaw).addr
    }

    private func toLine(_ mail: GmailMail) -> String {
        if mail.mine {
            let to = GmailLook.people(mail.to)
            return to.isEmpty ? "" : "to " + to.prefix(3).joined(separator: ", ") + (to.count > 3 ? " +\(to.count - 3)" : "")
        }
        let others = GmailLook.people(mail.to, skipping: GmailKey.email.lowercased())
        return "to me" + (others.isEmpty ? "" : ", " + others.prefix(2).joined(separator: ", ")
            + (others.count > 2 ? " +\(others.count - 2)" : ""))
    }

    private func preview(_ mail: GmailMail) -> String {
        let l = GmailLook.firstLine(mail.body)
        if !l.isEmpty { return l }
        let files = m.files(mail)
        return files.isEmpty ? "(no text)" : "Attachment: " + (files[0].name.isEmpty ? "file" : files[0].name)
    }

    private func mailView(_ mail: GmailMail) -> some View {
        let open = m.expanded.contains(mail.id)
        let files = m.files(mail)
        return VStack(alignment: .leading, spacing: 12) {
            HStack(alignment: .top, spacing: 10) {
                Text(String(name(mail).prefix(1)).uppercased())
                    .font(.system(size: 15, weight: .semibold))
                    .foregroundStyle(.white)
                    .frame(width: 34, height: 34)
                    .background(Circle().fill(GmailLook.tint(name(mail))))
                VStack(alignment: .leading, spacing: 2) {
                    HStack(alignment: .firstTextBaseline, spacing: 8) {
                        Text(name(mail)).font(.system(size: 15, weight: .semibold)).lineLimit(1)
                        Spacer(minLength: 8)
                        if !open && !files.isEmpty {
                            Image(systemName: "paperclip").font(.system(size: 12)).foregroundStyle(.secondary)
                        }
                        Text(GmailLook.when(mail.at)).font(.system(size: 12.5)).foregroundStyle(.secondary)
                    }
                    Text(open ? toLine(mail) : preview(mail))
                        .font(.system(size: open ? 13 : 14))
                        .foregroundStyle(.secondary)
                        .lineLimit(1)
                }
            }
            .contentShape(Rectangle())
            .onTapGesture { m.toggle(mail.id) }
            .accessibilityElement(children: .combine)
            .accessibilityHint(open ? "Folds the mail" : "Opens the mail")
            if open {
                MailBody(mail: mail, page: m.pages[mail.id])
                if !files.isEmpty { MailFiles(files: files, m: m) }
            }
        }
        .padding(.vertical, 14)
    }

    @ViewBuilder
    private var bottom: some View {
        let who = replyPeople
        if m.writing {
            ReplyComposer(m: m, rich: m.rich, to: Self.names(who), all: who.count > 1)
        } else {
            ReplyButton(m: m, rich: m.rich, all: who.count > 1)
        }
    }

    private var replyPeople: [String] {
        guard let t = GmailParse.replyTarget(m.mails) else { return [] }
        return GmailLook.people(t.to + ", " + t.cc)
    }

    static func names(_ p: [String]) -> String {
        switch p.count {
        case 0: return ""
        case 1: return p[0]
        case 2: return p[0] + " and " + p[1]
        case 3: return p[0] + ", " + p[1] + " and " + p[2]
        default: return p[0] + ", " + p[1] + " and \(p.count - 2) more"
        }
    }
}

struct ReplyButton: View {
    @ObservedObject var m: GmailThreadModel
    @ObservedObject var rich: RichText
    var all = false

    var body: some View {
        Button {
            Haptic.tap()
            m.writing = true
        } label: {
            Label(rich.isEmpty ? (m.sent ? "Reply · sent" : all ? "Reply all" : "Reply")
                    : m.saved ? "Reply · saved to drafts" : "Edit reply",
                  systemImage: all ? "arrowshape.turn.up.left.2" : "arrowshape.turn.up.left")
                .font(.system(size: 16, weight: .semibold))
                .foregroundStyle(.white)
                .frame(maxWidth: .infinity)
                .frame(height: 50)
                .background(Pill().fill(Color.black))
        }
        .buttonStyle(.plain)
        .padding(.horizontal, 16)
        .padding(.top, 8)
        .padding(.bottom, 10)
        .background(Color.white)
    }
}

struct ReplyComposer: View {
    @ObservedObject var m: GmailThreadModel
    @ObservedObject var rich: RichText
    let to: String
    var all = false
    @ObservedObject private var g = GmailStore.shared
    @State private var asking = false

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack(spacing: 8) {
                Image(systemName: all ? "arrowshape.turn.up.left.2" : "arrowshape.turn.up.left")
                    .font(.system(size: 12, weight: .semibold)).foregroundStyle(.secondary)
                Text(to.isEmpty ? "Reply" : (all ? "Reply all to " : "Reply to ") + to)
                    .font(.system(size: 13, weight: .semibold)).foregroundStyle(.secondary).lineLimit(1)
                Spacer(minLength: 6)
                Button {
                    rich.view?.resignFirstResponder()
                    m.writing = false
                } label: {
                    Image(systemName: "chevron.down").font(.system(size: 13, weight: .semibold)).foregroundStyle(.secondary)
                        .frame(width: 30, height: 30)
                        .background(Circle().fill(GmailLook.soft))
                }
                .buttonStyle(.plain)
                .accessibilityLabel("Fold the reply")
            }
            RichTextField(rich: rich, placeholder: m.working == .suggest ? "Claude is writing a reply…" : "Write your reply")
                .frame(height: 140)
            if !m.note.isEmpty {
                Text(m.note).font(.system(size: 13)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            if !g.canDraft {
                Text("Drafts need permission: sign in to Gmail again and allow drafts")
                    .font(.system(size: 13)).foregroundStyle(.secondary)
            } else if !m.saveNote.isEmpty {
                Text(m.saveNote).font(.system(size: 13)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            HStack(spacing: 6) {
                mark("bold", .bold, "Bold") { rich.toggle(.traitBold) }
                mark("italic", .italic, "Italic") { rich.toggle(.traitItalic) }
                mark("underline", .underline, "Underline") { rich.underline() }
                mark("list.bullet", .list, "List") { rich.bullets() }
                Spacer(minLength: 4)
                if m.undo != nil && m.working == nil {
                    Button("Undo") { m.takeBack() }
                        .font(.system(size: 14, weight: .semibold))
                        .foregroundStyle(.secondary)
                        .padding(.horizontal, 6)
                }
                claude
            }
            HStack(spacing: 8) {
                Button {
                    rich.view?.resignFirstResponder()
                    Task { await m.save() }
                } label: {
                    Text(saveTitle).font(.system(size: 16, weight: .semibold)).foregroundStyle(.white)
                        .frame(maxWidth: .infinity)
                        .frame(height: 48)
                        .background(Pill().fill(Color.black))
                }
                .buttonStyle(.plain)
                .disabled(saveOff)
                .opacity(saveOff && !m.saved ? 0.35 : 1)
                send
            }
        }
        .padding(.horizontal, 16)
        .padding(.top, 12)
        .padding(.bottom, 10)
        .background(Color.white.shadow(.drop(color: .black.opacity(0.07), radius: 14, y: -4)))
    }

    private var saveTitle: String { m.saving ? "Saving…" : m.saved ? "Saved to drafts" : "Save as draft" }

    private var saveOff: Bool { m.saving || m.sending || m.saved || !g.canDraft || m.working != nil || rich.isEmpty }

    private var sendOff: Bool { m.saving || m.sending || !g.canDraft || m.working != nil || rich.isEmpty }

    private var send: some View {
        Button {
            rich.view?.resignFirstResponder()
            Haptic.tap()
            asking = true
        } label: {
            Group {
                if m.sending {
                    ProgressView().controlSize(.small).tint(.white)
                } else {
                    Image(systemName: "paperplane.fill").font(.system(size: 17, weight: .semibold))
                }
            }
            .foregroundStyle(.white)
            .frame(width: 48, height: 48)
            .background(Circle().fill(Color.black))
        }
        .buttonStyle(.plain)
        .disabled(sendOff)
        .opacity(sendOff && !m.sending ? 0.35 : 1)
        .accessibilityLabel(to.isEmpty ? "Send" : "Send to " + to)
        .confirmationDialog(to.isEmpty ? "Send this reply?" : "Send this reply to " + to + "?", isPresented: $asking,
                            titleVisibility: .visible) {
            Button("Send") { Task { await m.send() } }
            Button("Cancel", role: .cancel) {}
        }
    }

    private func mark(_ icon: String, _ k: RichText.Mark, _ label: String, _ act: @escaping () -> Void) -> some View {
        let on = rich.on.contains(k)
        return Button(action: act) {
            Image(systemName: icon)
                .font(.system(size: 15, weight: .semibold))
                .foregroundStyle(on ? Color.white : Color.primary)
                .frame(width: 36, height: 36)
                .background(Circle().fill(on ? Color.black : GmailLook.soft))
        }
        .buttonStyle(.plain)
        .accessibilityLabel(label)
        .accessibilityAddTraits(on ? .isSelected : [])
    }

    private var claude: some View {
        let busy = m.working != nil
        let title = m.working == .suggest ? "Writing…" : m.working == .structure ? "Rewriting…" : rich.isEmpty ? "Suggest" : "Structure"
        return Button {
            Task {
                if rich.isEmpty { await m.suggest() } else { await m.structure() }
            }
        } label: {
            HStack(spacing: 6) {
                if busy { ProgressView().controlSize(.small) } else { Image(systemName: "sparkles") }
                Text(title)
            }
            .font(.system(size: 14, weight: .semibold))
            .foregroundStyle(Color.accentColor)
            .padding(.horizontal, 14)
            .frame(height: 36)
            .background(Pill().fill(Color.accentColor.opacity(0.12)))
        }
        .buttonStyle(.plain)
        .disabled(busy || !g.hasClaude)
        .opacity(!g.hasClaude ? 0.4 : 1)
        .accessibilityLabel(rich.isEmpty ? "Suggest a reply with Claude" : "Structure your reply with Claude")
    }
}
