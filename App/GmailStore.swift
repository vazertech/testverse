import SwiftUI

@MainActor
final class GmailStore: ObservableObject {
    static let shared = GmailStore()

    struct Mark: Codable, Equatable {
        var key: String
        var state: String
        var until: Double = 0
        var at: Double
    }

    @Published private(set) var rows: [GmailRow] = []
    @Published private(set) var refreshing = false
    @Published private(set) var problem = ""
    @Published private(set) var signedIn = false
    @Published private(set) var email = ""
    @Published private(set) var canDraft = false
    @Published private(set) var ended = false
    @Published private(set) var hasClient = false
    @Published private(set) var signingIn = false
    @Published private(set) var refreshedAt: Date?
    @Published private(set) var marks: [String: Mark]
    @Published private(set) var opened: [String: Double]
    @Published private(set) var pins: [String: Double]
    @Published private(set) var showAll: Bool
    @Published private(set) var hasClaude = false
    @Published private(set) var toast: String?
    @Published var clientField = ""
    @Published var setupLine = ""
    @Published var claudeLine = ""
    private(set) var visit = Date()
    private var running: Task<Void, Never>?
    private var lastTry = Date.distantPast
    private var started = false
    private var toastGen = 0
    private var fake = false

    private init() {
        let d = UserDefaults.standard
        marks = (try? JSONDecoder().decode([String: Mark].self, from: d.data(forKey: "gmail.marks") ?? Data())) ?? [:]
        opened = (d.dictionary(forKey: "gmail.opened") as? [String: Double]) ?? [:]
        pins = (d.dictionary(forKey: "gmail.pins") as? [String: Double]) ?? [:]
        showAll = d.bool(forKey: "gmail.showAll")
        rows = GmailCache.load() ?? []
        for k in ["gmailchat.seen", "gmailchat.hidden", "gmailchat.kept", "gmailchat.showAll"] { d.removeObject(forKey: k) }
        syncKeys()
    }

    func start() {
        syncKeys()
        pushRow()
        guard !started else { return }
        started = true
        if signedIn { Task { await refresh() } }
    }

    func foreground() {
        syncKeys()
        guard signedIn, Date().timeIntervalSince(lastTry) > 240 else {
            pushRow()
            return
        }
        Task { await refresh() }
    }

    func beginVisit() {
        visit = Date()
        syncKeys()
        prune()
    }

    func refresh() async {
        if let t = running {
            await t.value
            return
        }
        let t = Task { @MainActor in await self.load() }
        running = t
        await t.value
        running = nil
    }

    private func load() async {
        guard !fake else { return }
        syncKeys()
        guard signedIn else {
            pushRow()
            return
        }
        lastTry = Date()
        refreshing = true
        defer { refreshing = false }
        do {
            if email.isEmpty {
                let e = try await GmailAPI.profile()
                if !e.isEmpty {
                    GmailKey.set("email", e)
                    email = e
                }
            }
            let got = try await GmailAPI.list()
            var list = got.rows
            var failed = got.failed
            let have = Set(list.map(\.id) + failed)
            let lost = pins.keys.filter { !have.contains($0) }
            if !lost.isEmpty {
                let more = await GmailAPI.threads(lost)
                list += more.rows
                failed += more.failed
                let gone = Set(lost).subtracting(more.rows.map(\.id)).subtracting(more.failed)
                if !gone.isEmpty {
                    for id in gone { pins[id] = nil }
                    savePins()
                }
            }
            if !failed.isEmpty {
                let old = Dictionary(rows.map { ($0.id, $0) }, uniquingKeysWith: { a, _ in a })
                list += failed.compactMap { old[$0] }
            }
            list.sort { $0.at > $1.at }
            rows = list
            for r in list where r.unread {
                Attention.check("gmail",r.newest,Date(timeIntervalSince1970:r.at),r.subject + " " + r.snippet)
            }
            problem = ""
            refreshedAt = Date()
            GmailCache.save(list)
            prune()
        } catch GmailError.signedOut {
            endSignIn()
        } catch {
            problem = GmailError.line(error)
        }
        pushRow()
    }

    func mark(_ r: GmailRow) -> Mark? {
        guard let m = marks[r.id], m.key == r.key else { return nil }
        if m.state == "snooze" && m.until <= Date().timeIntervalSince1970 { return nil }
        return m
    }

    func isOpen(_ r: GmailRow) -> Bool {
        guard let m = mark(r) else { return true }
        return m.state == "kept" || m.state == "hide"
    }

    private func openedAt(_ r: GmailRow) -> Double? { opened[r.id + "|" + r.key] }

    func isUnread(_ r: GmailRow) -> Bool { r.unread && openedAt(r) == nil }

    func isHidden(_ r: GmailRow) -> Bool {
        if let m = mark(r) { return m.state != "kept" }
        if isPinned(r) { return false }
        let before = (openedAt(r) ?? .infinity) < visit.timeIntervalSince1970
        let read = !r.unread || before
        return read && r.at < Calendar.current.startOfDay(for: Date()).timeIntervalSince1970
    }

    func hiddenWord(_ r: GmailRow) -> String {
        guard isHidden(r) else { return "" }
        switch mark(r)?.state ?? "" {
        case "done": return "Done"
        case "snooze":
            let u = mark(r)?.until ?? 0
            return u > 0 ? "Snoozed till " + CardTime.ahead(Self.stamp.string(from: Date(timeIntervalSince1970: u))) : "Snoozed"
        case "hide": return "Hidden"
        default: return "Read"
        }
    }

    var visible: [GmailRow] { pinnedFirst(rows.filter { !isHidden($0) }) }
    var hidden: [GmailRow] { pinnedFirst(rows.filter { isHidden($0) }) }

    func isPinned(_ r: GmailRow) -> Bool { pins[r.id] != nil }

    private func pinnedFirst(_ rs: [GmailRow]) -> [GmailRow] {
        let top = rs.filter { pins[$0.id] != nil }.sorted { (pins[$0.id] ?? 0) > (pins[$1.id] ?? 0) }
        return top + rs.filter { pins[$0.id] == nil }
    }

    private static let stamp: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "yyyy-MM-dd HH:mm:ss"
        return f
    }()

    static func time(_ r: GmailRow) -> String {
        r.at > 0 ? CardTime.list(stamp.string(from: Date(timeIntervalSince1970: r.at))) : ""
    }

    func markOpened(_ r: GmailRow) {
        let k = r.id + "|" + r.key
        guard opened[k] == nil else { return }
        opened[k] = Date().timeIntervalSince1970
        UserDefaults.standard.set(opened, forKey: "gmail.opened")
        pushRow()
    }

    func done(_ rs: [GmailRow]) {
        set(rs, "done")
        say(rs.count == 1 ? "Done" : "\(rs.count) done")
    }

    func snooze(_ rs: [GmailRow], _ choice: SnoozeChoice) {
        set(rs, "snooze", until: Self.until(choice.id))
        say("Snoozed: " + choice.label)
    }

    func hide(_ rs: [GmailRow]) {
        set(rs, "hide")
        say(rs.count == 1 ? "Hidden" : "\(rs.count) hidden")
    }

    func unhide(_ rs: [GmailRow]) {
        set(rs, "kept")
        say(rs.count == 1 ? "Back on the list" : "\(rs.count) back on the list")
    }

    func doneAll() {
        let rs = visible
        guard !rs.isEmpty else {
            say("Nothing open")
            return
        }
        set(rs, "done")
        say("\(rs.count) marked done")
    }

    func pin(_ rs: [GmailRow], _ on: Bool) {
        guard !rs.isEmpty else { return }
        let now = Date().timeIntervalSince1970
        withAnimation(.easeOut(duration: 0.2)) {
            for (k, r) in rs.enumerated() {
                pins[r.id] = on ? now + Double(rs.count - k) * 0.001 : nil
            }
            if on {
                let have = Set(rows.map(\.id))
                let add = rs.filter { !have.contains($0.id) }
                if !add.isEmpty {
                    rows = (rows + add).sorted { $0.at > $1.at }
                    if !fake { GmailCache.save(rows) }
                }
            }
        }
        savePins()
        pushRow()
        say(on ? (rs.count == 1 ? "Pinned" : "\(rs.count) pinned") : (rs.count == 1 ? "Unpinned" : "\(rs.count) unpinned"))
    }

    private func savePins() {
        if !fake { UserDefaults.standard.set(pins, forKey: "gmail.pins") }
    }

    func setShowAll(_ on: Bool) {
        showAll = on
        UserDefaults.standard.set(on, forKey: "gmail.showAll")
    }

    private func set(_ rs: [GmailRow], _ state: String, until: Double = 0) {
        let now = Date().timeIntervalSince1970
        withAnimation(.easeOut(duration: 0.2)) {
            for r in rs { marks[r.id] = Mark(key: r.key, state: state, until: until, at: now) }
        }
        saveMarks()
        pushRow()
    }

    nonisolated static func until(_ id: String, now: Date = Date()) -> Double {
        let cal = Calendar.current
        switch id {
        case "10m": return now.addingTimeInterval(600).timeIntervalSince1970
        case "1h": return now.addingTimeInterval(3600).timeIntervalSince1970
        case "evening":
            return (cal.date(bySettingHour: 19, minute: 0, second: 0, of: now) ?? now.addingTimeInterval(3600)).timeIntervalSince1970
        default:
            let h = cal.component(.hour, from: now)
            let day = h < 4 ? now : (cal.date(byAdding: .day, value: 1, to: now) ?? now)
            return (cal.date(bySettingHour: 9, minute: 0, second: 0, of: day) ?? now.addingTimeInterval(36000)).timeIntervalSince1970
        }
    }

    private func saveMarks() {
        if let d = try? JSONEncoder().encode(marks) { UserDefaults.standard.set(d, forKey: "gmail.marks") }
    }

    private func prune() {
        guard !fake else { return }
        let edge = Date().addingTimeInterval(-45 * 86400).timeIntervalSince1970
        let m = marks.filter { $0.value.at > edge || pins[$0.key] != nil }
        let o = opened.filter { k, at in
            at > edge || pins[String(k.split(separator: "|", maxSplits: 1).first ?? "")] != nil
        }
        if m.count != marks.count {
            marks = m
            saveMarks()
        }
        if o.count != opened.count {
            opened = o
            UserDefaults.standard.set(o, forKey: "gmail.opened")
        }
    }

    func syncKeys() {
        guard !fake else { return }
        signedIn = GmailKey.signedIn
        email = GmailKey.email
        canDraft = GmailKey.canDraft
        ended = !signedIn && GmailKey.read("ended") != nil
        hasClient = !GmailKey.clientID.isEmpty
        hasClaude = ClaudeKey.saved
    }

    func signIn() async {
        guard !signingIn else { return }
        let typed = clientField.trimmingCharacters(in: .whitespacesAndNewlines)
        guard let id = GmailAuth.normalize(typed.isEmpty ? GmailKey.clientID : typed) else {
            setupLine = typed.isEmpty ? "Paste your Google iOS client ID first" : "That isn't a Google client ID: it ends in .apps.googleusercontent.com"
            return
        }
        signingIn = true
        setupLine = ""
        defer { signingIn = false }
        do {
            let t = try await GmailAuth.signIn(clientID: id)
            guard !t.refresh.isEmpty else {
                setupLine = "Google didn't give a lasting sign-in: try again"
                return
            }
            let before = GmailKey.email
            guard GmailKey.set("client", id), GmailKey.set("refresh", t.refresh) else {
                GmailKey.set("refresh", nil)
                setupLine = "Couldn't keep the sign-in in this phone's Keychain"
                return
            }
            GmailKey.set("scope", t.scope)
            GmailKey.set("ended", nil)
            await GmailToken.shared.set(t)
            let addr = (try? await GmailAPI.profile()) ?? ""
            if !before.isEmpty, !addr.isEmpty, before.lowercased() != addr.lowercased() { wipe() }
            GmailKey.set("email", addr.isEmpty ? nil : addr)
            clientField = ""
            syncKeys()
            setupLine = canDraft ? "" : "Drafts are off: sign in again and tick the box that lets the app make drafts."
            await refresh()
        } catch GmailError.cancelled {
            setupLine = ""
        } catch {
            setupLine = "Not signed in: " + GmailError.line(error)
        }
    }

    func signOut() async {
        let rt = GmailKey.refresh
        for k in ["refresh", "scope", "email", "ended"] { GmailKey.set(k, nil) }
        await GmailToken.shared.clear()
        wipe()
        syncKeys()
        setupLine = "Signed out: the sign-in is taken back at Google and the mail list kept here is gone."
        pushRow()
        if let rt { await GmailAuth.revoke(rt) }
    }

    func endSignIn() {
        GmailKey.set("refresh", nil)
        GmailKey.set("ended", "1")
        Task { await GmailToken.shared.clear() }
        syncKeys()
        problem = ""
        pushRow()
    }

    private func wipe() {
        rows = []
        marks = [:]
        opened = [:]
        pins = [:]
        refreshedAt = nil
        problem = ""
        saveMarks()
        savePins()
        UserDefaults.standard.set(opened, forKey: "gmail.opened")
        GmailCache.wipe()
        GmailThreadModel.forget()
    }

    func saveClaude(_ raw: String) {
        let k = raw.trimmingCharacters(in: .whitespacesAndNewlines)
        guard k.count >= 20, !k.contains(where: { $0.isWhitespace }) else {
            claudeLine = "That doesn't look like a Claude API key"
            return
        }
        guard ClaudeKey.set(k) else {
            claudeLine = "Couldn't keep the key in this phone's Keychain"
            return
        }
        GmailThreadModel.forget()
        syncKeys()
        claudeLine = "Saved. A Gmail thread you open gets a suggested reply."
    }

    func forgetClaude() {
        ClaudeKey.set(nil)
        GmailThreadModel.forget()
        syncKeys()
        claudeLine = "The key is gone from this phone."
    }

    func pushRow() {
        var p: [String: Any] = ["on": hasClient || signedIn || ended]
        if signedIn {
            if let r = rows.first {
                p["preview"] = r.from + " · " + r.subject
                p["time"] = Int(r.at * 1000)
            } else {
                p["preview"] = problem.isEmpty ? (refreshedAt == nil ? "Your important mail" : "No important mail in the last two weeks") : problem
                p["time"] = 0
            }
            p["unread"] = visible.filter { isUnread($0) }.count
        } else {
            p["preview"] = ended ? "Sign in again to see your mail" : "Sign in to see your important mail"
            p["time"] = 0
            p["unread"] = 0
        }
        guard let d = try? JSONSerialization.data(withJSONObject: p), let s = String(data: d, encoding: .utf8) else { return }
        TabState.shared.web?.evaluateJavaScript("window.MooGmail && window.MooGmail.row(\(s)); void 0", completionHandler: nil)
    }

    func handle(_ d: [String: Any]) {
        if (d["act"] as? String) == "ready" { pushRow() }
    }

    #if targetEnvironment(simulator)
    func pretend(_ rs: [GmailRow], pins p: [String: Double], marks m: [String: Mark] = [:]) {
        fake = true
        rows = rs
        pins = p
        marks = m
        opened = [:]
        signedIn = true
        hasClient = true
        canDraft = true
        email = "me@example.com"
        refreshedAt = Date()
        problem = ""
    }
    #endif

    func say(_ s: String) {
        toastGen += 1
        let g = toastGen
        withAnimation(.easeOut(duration: 0.2)) { toast = s }
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: 2_400_000_000)
            if self.toastGen == g { withAnimation(.easeIn(duration: 0.2)) { self.toast = nil } }
        }
    }
}

enum GmailCache {
    private static var dir: URL {
        let fm = FileManager.default
        var d = fm.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0].appendingPathComponent("gmail", isDirectory: true)
        if !fm.fileExists(atPath: d.path) {
            try? fm.createDirectory(at: d, withIntermediateDirectories: true, attributes: [.protectionKey: FileProtectionType.complete])
            var v = URLResourceValues()
            v.isExcludedFromBackup = true
            try? d.setResourceValues(v)
        }
        return d
    }

    static func save(_ rows: [GmailRow]) {
        guard let data = try? JSONEncoder().encode(rows) else { return }
        try? data.write(to: dir.appendingPathComponent("list.json"), options: [.atomic, .completeFileProtection])
    }

    static func load() -> [GmailRow]? {
        guard let d = try? Data(contentsOf: dir.appendingPathComponent("list.json")) else { return nil }
        return try? JSONDecoder().decode([GmailRow].self, from: d)
    }

    static func wipe() {
        let fm = FileManager.default
        try? fm.removeItem(at: fm.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0].appendingPathComponent("gmail"))
    }
}

struct GmailSetupSection: View {
    @ObservedObject private var g = GmailStore.shared
    @State private var changing = false
    @State private var asking = false

    var body: some View {
        Section {
            if g.signedIn {
                LabeledContent("Signed in as", value: g.email.isEmpty ? "Gmail" : g.email)
                LabeledContent("Drafts", value: g.canDraft ? "Allowed" : "Not allowed")
                if !g.canDraft {
                    Text("Sign in again and tick the box that lets the app make drafts.").font(.footnote).foregroundStyle(.secondary)
                }
                if !g.setupLine.isEmpty { Text(g.setupLine).font(.footnote).foregroundStyle(.secondary) }
                if !g.canDraft {
                    Button(g.signingIn ? "Signing in…" : "Sign in again") { Task { await g.signIn() } }.disabled(g.signingIn)
                }
                Button("Sign out of Gmail", role: .destructive) { asking = true }
                    .confirmationDialog("Sign out of Gmail on this phone?", isPresented: $asking, titleVisibility: .visible) {
                        Button("Sign out of Gmail", role: .destructive) { Task { await g.signOut() } }
                    } message: {
                        Text("Takes the app's sign-in back at Google and wipes the mail list kept on this phone. Your mail stays in Gmail.")
                    }
            } else {
                if g.ended {
                    Text("Google ended the sign-in (it does that after 7 days while your Google app is in Testing). Sign in again.")
                        .font(.footnote).foregroundStyle(.secondary)
                }
                if g.hasClient && !changing {
                    LabeledContent("Google iOS client ID", value: "Saved")
                    Button("Change client ID") { changing = true }
                } else {
                    TextField("Google iOS client ID", text: $g.clientField)
                        .textInputAutocapitalization(.never).autocorrectionDisabled()
                        .keyboardType(.asciiCapable)
                }
                Button(g.signingIn ? "Signing in…" : g.ended ? "Sign in again" : "Sign in with Google") {
                    Task {
                        await g.signIn()
                        if g.signedIn { changing = false }
                    }
                }
                .disabled(g.signingIn || (g.clientField.trimmingCharacters(in: .whitespaces).isEmpty && (!g.hasClient || changing)))
                if changing {
                    Button("Cancel") {
                        changing = false
                        g.clientField = ""
                    }
                }
                if !g.setupLine.isEmpty { Text(g.setupLine).font(.footnote).foregroundStyle(.secondary) }
            }
        } header: { Text("Gmail") } footer: {
            Text("Your important mail in Chats, with reply drafts. The client ID: Google Cloud Console › Gmail API on › an OAuth client of type iOS with bundle ID app.moo.phone (add yourself as a test user). The app reads mail and saves drafts, and sends a reply only when you tap Send and say yes; it never moves or deletes. The sign-in stays in this phone's Keychain and only goes to Google.")
        }
    }
}

struct ClaudeSetupSection: View {
    @ObservedObject private var g = GmailStore.shared
    @State private var key = ""
    @State private var asking = false

    var body: some View {
        Section {
            SecureField(g.hasClaude ? "Key saved (type a new one to replace it)" : "Claude API key", text: $key)
                .textInputAutocapitalization(.never).autocorrectionDisabled()
            Button(g.hasClaude ? "Replace key" : "Save key") {
                g.saveClaude(key)
                key = ""
            }
            .disabled(key.trimmingCharacters(in: .whitespaces).isEmpty)
            if g.hasClaude {
                Button("Forget the key", role: .destructive) { asking = true }
                    .confirmationDialog("Forget the Claude API key?", isPresented: $asking, titleVisibility: .visible) {
                        Button("Forget the key", role: .destructive) { g.forgetClaude() }
                    } message: {
                        Text("Your Chief of Staff's chat, suggested replies, Format in Pulse and deep reads in Markets stop until you add a key again.")
                    }
            }
            if !g.claudeLine.isEmpty { Text(g.claudeLine).font(.footnote).foregroundStyle(.secondary) }
        } header: { Text("Claude") } footer: {
            Text("For your Chief of Staff's chat, the suggested reply in a Gmail thread, Format in Pulse and the deep reads in Markets (Claude Sonnet). Make a key in the Claude Console › API keys. It stays in this phone's Keychain and only goes to Anthropic, with what you ask about. Deep reads and her looks online also need web search switched on in the Console.")
        }
    }
}
