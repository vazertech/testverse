import SwiftUI

@MainActor
final class GmailThreadModel: ObservableObject {
    let row: GmailRow
    @Published private(set) var mails: [GmailMail] = []
    @Published private(set) var loading = true
    @Published private(set) var problem = ""
    @Published var expanded: Set<String> = []
    @Published private(set) var reply = ""
    @Published private(set) var suggesting = false
    @Published private(set) var note = ""
    @Published private(set) var saving = false
    @Published private(set) var savedText: String?
    @Published private(set) var saveNote = ""
    private var touched = false

    private static var suggestions: [String: String] = [:]
    private static var drafts: [String: String] = [:]
    private static var draftText: [String: String] = [:]

    static func forget() {
        suggestions = [:]
        drafts = [:]
        draftText = [:]
    }

    init(row: GmailRow) { self.row = row }

    var subject: String {
        let s = mails.last(where: { !$0.subject.isEmpty })?.subject ?? ""
        return s.isEmpty ? row.subject : s
    }

    var saved: Bool { savedText != nil && savedText == reply }

    private var key: String { row.id + "|" + (mails.last?.id ?? row.newest) }

    func load() async {
        loading = true
        problem = ""
        do {
            let got = try await GmailAPI.thread(row.id)
            mails = got
            if let last = got.last { expanded = [last.id] }
            loading = false
            if let t = Self.draftText[row.id] {
                reply = t
                savedText = t
                touched = true
            }
            await suggest(force: false)
        } catch GmailError.signedOut {
            GmailStore.shared.endSignIn()
            problem = "Your Gmail sign-in ended: sign in again in Setup"
            loading = false
        } catch {
            problem = GmailError.line(error)
            loading = false
        }
    }

    func typed(_ s: String) {
        reply = s
        touched = true
    }

    func toggle(_ id: String) {
        withAnimation(.easeOut(duration: 0.2)) {
            if expanded.contains(id) { expanded.remove(id) } else { expanded.insert(id) }
        }
    }

    func suggest(force: Bool) async {
        guard !mails.isEmpty, !suggesting else { return }
        guard ClaudeKey.saved else {
            note = "Add your Claude API key in Setup for a suggested reply"
            return
        }
        let k = key
        if !force, let s = Self.suggestions[k] {
            if !touched { reply = s }
            note = ""
            return
        }
        if !force && touched { return }
        suggesting = true
        note = ""
        let a = await Claude.reply(subject: subject, mails: mails)
        suggesting = false
        switch a {
        case .text(let t):
            Self.suggestions[k] = t
            if force || !touched || reply.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
                reply = t
                touched = false
            }
        case .refused:
            note = "Claude didn't write a reply for this one"
        case .failed(let w):
            note = w
        }
    }

    func save() async {
        let text = reply.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty, !saving else { return }
        guard GmailKey.canDraft else {
            saveNote = GmailError.line(GmailError.scope)
            return
        }
        guard let to = GmailParse.replyTarget(mails) else {
            saveNote = "There's no one to reply to in this thread"
            return
        }
        saving = true
        saveNote = ""
        defer { saving = false }
        let raw = GmailParse.draftRaw(to: to.to, subject: GmailParse.reSubject(to.subject.isEmpty ? subject : to.subject),
                                      inReplyTo: to.messageID, references: to.references, body: reply)
        do {
            let id = try await GmailAPI.saveDraft(id: Self.drafts[row.id], threadID: row.id, raw: raw)
            Self.drafts[row.id] = id
            Self.draftText[row.id] = reply
            savedText = reply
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
}

enum GmailLook {
    static let card = Color(uiColor: UIColor { t in
        t.userInterfaceStyle == .dark ? UIColor(white: 1, alpha: 0.08) : UIColor(red: 0.949, green: 0.949, blue: 0.969, alpha: 1)
    })
    static let mine = Color(uiColor: UIColor { t in
        t.userInterfaceStyle == .dark ? UIColor(red: 0.13, green: 0.22, blue: 0.36, alpha: 1) : UIColor(red: 0.90, green: 0.945, blue: 1, alpha: 1)
    })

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
}

struct GmailThreadView: View {
    let row: GmailRow
    @StateObject private var m: GmailThreadModel
    @ObservedObject private var g = GmailStore.shared
    @Environment(\.dismiss) private var dismiss
    @FocusState private var typing: Bool

    init(row: GmailRow) {
        self.row = row
        _m = StateObject(wrappedValue: GmailThreadModel(row: row))
    }

    var body: some View {
        VStack(spacing: 0) {
            top
            ScrollView {
                VStack(alignment: .leading, spacing: 10) {
                    Text(m.subject.isEmpty ? "(no subject)" : m.subject)
                        .font(.system(size: 18, weight: .semibold))
                        .fixedSize(horizontal: false, vertical: true)
                        .padding(.horizontal, 2)
                        .padding(.bottom, 6)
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
                    ForEach(m.mails) { mailCard($0) }
                    if !m.mails.isEmpty { replyCard }
                }
                .padding(.horizontal, 16)
                .padding(.bottom, 20)
            }
            .scrollDismissesKeyboard(.interactively)
            bar
        }
        .background(Paper.page.ignoresSafeArea())
        .task {
            g.markOpened(row)
            await m.load()
        }
    }

    private var top: some View {
        ZStack {
            Text(countLine).font(.system(size: 13)).foregroundStyle(.secondary)
            HStack {
                roundButton("xmark", "Close") { dismiss() }
                Spacer()
                roundButton("arrow.up.forward.app", "Open in Gmail") { GmailOpen.open(thread: row.id) }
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
                .background(Circle().fill(GmailLook.card))
        }
        .buttonStyle(.plain)
        .accessibilityLabel(label)
    }

    private func mailCard(_ mail: GmailMail) -> some View {
        let open = m.expanded.contains(mail.id)
        return VStack(alignment: .leading, spacing: 6) {
            HStack(alignment: .firstTextBaseline, spacing: 8) {
                Text(mail.mine ? "Me" : mail.from).font(.system(size: 15, weight: .semibold)).lineLimit(1)
                Spacer(minLength: 8)
                Text(GmailLook.when(mail.at)).font(.system(size: 12.5)).foregroundStyle(.secondary)
            }
            if open {
                Text(mail.body.isEmpty ? "(no text)" : mail.body)
                    .font(.system(size: 15))
                    .fixedSize(horizontal: false, vertical: true)
                    .textSelection(.enabled)
            } else {
                Text(GmailLook.firstLine(mail.body)).font(.system(size: 14)).foregroundStyle(.secondary).lineLimit(1)
            }
        }
        .padding(14)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: 18, style: .continuous).fill(mail.mine ? GmailLook.mine : GmailLook.card))
        .padding(.leading, mail.mine ? 36 : 0)
        .contentShape(Rectangle())
        .onTapGesture { m.toggle(mail.id) }
        .accessibilityElement(children: .combine)
        .accessibilityHint(open ? "Folds the mail" : "Opens the mail")
    }

    private var replyCard: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack(spacing: 8) {
                Text("Suggested reply · edit freely").font(.system(size: 13, weight: .semibold)).foregroundStyle(.secondary)
                Spacer(minLength: 6)
                if m.suggesting { ProgressView().controlSize(.small) }
            }
            if !m.note.isEmpty {
                Text(m.note).font(.system(size: 14)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            TextField(m.suggesting ? "Claude is writing a reply…" : "Write your reply",
                      text: Binding(get: { m.reply }, set: { m.typed($0) }), axis: .vertical)
                .font(.system(size: 15))
                .lineLimit(3...24)
                .focused($typing)
            if !g.canDraft {
                Text("Drafts need permission: sign in to Gmail again and allow drafts")
                    .font(.system(size: 13)).foregroundStyle(.secondary)
            } else if !m.saveNote.isEmpty {
                Text(m.saveNote).font(.system(size: 13)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
        }
        .padding(14)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: 18, style: .continuous).fill(GmailLook.card))
        .padding(.top, 8)
    }

    private var saveTitle: String { m.saving ? "Saving…" : m.saved ? "Saved to drafts" : "Save as draft" }

    private var saveOff: Bool {
        m.saving || m.saved || !g.canDraft || m.mails.isEmpty || m.reply.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
    }

    private var bar: some View {
        HStack(spacing: 10) {
            Button {
                typing = false
                Task { await m.save() }
            } label: {
                Text(saveTitle).font(.system(size: 16, weight: .semibold)).foregroundStyle(Paper.page)
                    .frame(maxWidth: .infinity)
                    .frame(height: 48)
                    .background(Capsule().fill(Color.primary))
            }
            .buttonStyle(.plain)
            .disabled(saveOff)
            .opacity(saveOff && !m.saved ? 0.4 : 1)
            Button {
                Haptic.tap()
                Task { await m.suggest(force: true) }
            } label: {
                Image(systemName: "arrow.clockwise").font(.system(size: 17, weight: .semibold)).foregroundStyle(.primary)
                    .frame(width: 48, height: 48)
                    .background(Circle().fill(GmailLook.card))
            }
            .buttonStyle(.plain)
            .disabled(m.suggesting || !g.hasClaude || m.mails.isEmpty)
            .opacity(m.suggesting || !g.hasClaude || m.mails.isEmpty ? 0.4 : 1)
            .accessibilityLabel("Suggest a reply again")
            Button {
                Haptic.tap()
                GmailOpen.open(thread: row.id)
            } label: {
                Text("Open Gmail").font(.system(size: 15, weight: .semibold)).foregroundStyle(.primary)
                    .padding(.horizontal, 16)
                    .frame(height: 48)
                    .background(Capsule().fill(GmailLook.card))
            }
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 16)
        .padding(.top, 8)
        .padding(.bottom, 10)
        .background(Paper.page)
    }
}
