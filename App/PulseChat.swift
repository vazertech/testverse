import SwiftUI
import UIKit

struct PulseAsk: Codable, Identifiable, Equatable {
    var id: String
    var q: String
    var a: String?
    var why: String?
    var at: Date
    var readAt: Date?
    var chat: String?
    var mine: Int?

    var waiting: Bool { a == nil && why == nil }
}

@MainActor
final class PulseAsker: ObservableObject {
    static let shared = PulseAsker()

    @Published private(set) var asks: [PulseAsk] = []
    @Published private(set) var busy = false

    private static let saveKey = "pulsechat.asks"
    private static let chatKey = "pulsechat.askChat"
    private static let awayLine = "Moo is away: ask again when her PC is on."

    private init() {
        asks = UserDefaults.standard.data(forKey: Self.saveKey).flatMap { try? JSONDecoder().decode([PulseAsk].self, from: $0) } ?? []
    }

    func ask(_ text: String, context: String) {
        let q = String(text.trimmingCharacters(in: .whitespacesAndNewlines).prefix(2000))
        guard !q.isEmpty, !busy else { return }
        let a = PulseAsk(id: UUID().uuidString, q: q, at: Date())
        asks.append(a)
        save()
        busy = true
        Task { @MainActor in
            await self.run(a.id, q, context)
            self.busy = false
        }
    }

    func catchUp() {
        let left = asks.filter { $0.waiting }.map(\.id)
        guard !busy, !left.isEmpty, MooLink.shared.paired else { return }
        busy = true
        Task { @MainActor in
            for id in left { await self.readBack(id, tries: 1) }
            self.busy = false
        }
    }

    func readAll() {
        var changed = false
        for i in asks.indices where !asks[i].waiting && asks[i].readAt == nil {
            asks[i].readAt = Date()
            changed = true
        }
        if changed { save() }
    }

    func forget(_ id: String) {
        asks.removeAll { $0.id == id }
        save()
    }

    private func run(_ id: String, _ q: String, _ context: String) async {
        guard MooLink.shared.paired else {
            finish(id, why: "This phone isn't paired with Moo yet.")
            return
        }
        let payload: [String: Any] = ["text": q, "extra": context, "assets": [Int]()]
        guard let body = try? JSONSerialization.data(withJSONObject: payload) else { return }
        var answer = GymAnswer(code: 404, data: nil, away: false)
        for _ in 0..<2 {
            guard let cid = await chat() else {
                finish(id, why: Self.awayLine)
                return
            }
            update(id) { $0.chat = cid }
            answer = await MooLink.shared.gymCall("/api/chats/\(cid)/send", post: body)
            if answer.code != 404 { break }
            UserDefaults.standard.removeObject(forKey: Self.chatKey)
        }
        if answer.code == 200, let d = answer.data {
            let got = Self.stream(d)
            if let m = got.mine { update(id) { $0.mine = m } }
            if let text = got.reply, !text.isEmpty {
                finish(id, answer: text)
                return
            }
            if let e = got.error {
                finish(id, why: e)
                return
            }
        }
        if answer.away {
            finish(id, why: Self.awayLine)
            return
        }
        if answer.code == 200 || answer.code == 0 {
            await readBack(id, tries: 24)
            return
        }
        let json = answer.data.flatMap { (try? JSONSerialization.jsonObject(with: $0)) as? [String: Any] }
        finish(id, why: (json?["detail"] as? String) ?? "Moo said \(answer.code)")
    }

    private func chat() async -> String? {
        if let c = UserDefaults.standard.string(forKey: Self.chatKey), !c.isEmpty { return c }
        let payload: [String: Any] = ["mode": "topic", "topic": "Pulse work"]
        guard let body = try? JSONSerialization.data(withJSONObject: payload) else { return nil }
        let a = await MooLink.shared.gymCall("/api/chats", post: body)
        guard a.code == 200, let d = a.data,
              let o = (try? JSONSerialization.jsonObject(with: d)) as? [String: Any],
              let id = o["id"] as? String, !id.isEmpty else { return nil }
        UserDefaults.standard.set(id, forKey: Self.chatKey)
        return id
    }

    static func stream(_ d: Data) -> (reply: String?, error: String?, mine: Int?) {
        var reply: String?
        var error: String?
        var mine: Int?
        for line in String(decoding: d, as: UTF8.self).components(separatedBy: "\n") where line.hasPrefix("data: ") {
            guard let o = (try? JSONSerialization.jsonObject(with: Data(line.dropFirst(6).utf8))) as? [String: Any] else { continue }
            switch o["type"] as? String {
            case "user": mine = (o["index"] as? NSNumber)?.intValue
            case "final": reply = (o["text"] as? String) ?? reply
            case "error": error = (o["text"] as? String) ?? "Moo couldn't answer."
            default: break
            }
        }
        return (reply, error, mine)
    }

    private func readBack(_ id: String, tries: Int) async {
        guard let a = asks.first(where: { $0.id == id }) else { return }
        guard let cid = a.chat else {
            finish(id, why: "It didn't reach Moo: ask again.")
            return
        }
        func idx(_ t: [String: Any]) -> Int { (t["i"] as? NSNumber)?.intValue ?? -1 }
        func role(_ t: [String: Any]) -> String { (t["role"] as? String) ?? "" }
        for n in 0..<max(1, tries) {
            if n > 0 { try? await Task.sleep(nanoseconds: 5_000_000_000) }
            let r = await MooLink.shared.gymCall("/api/chats/\(cid)", post: nil)
            if r.code == 404 {
                finish(id, why: "Her chat for these is gone: ask again.")
                return
            }
            guard r.code == 200, let d = r.data,
                  let o = (try? JSONSerialization.jsonObject(with: d)) as? [String: Any],
                  let turns = o["turns"] as? [[String: Any]] else { continue }
            let replying = o["replying"] != nil && !(o["replying"] is NSNull)
            let his = a.mine ?? turns.last(where: { role($0) == "user" && (($0["content"] as? String) ?? "") == a.q }).map(idx)
            if !replying, let m = his, let hers = turns.first(where: { idx($0) > m && role($0) != "user" }),
               let text = hers["content"] as? String, !text.isEmpty {
                finish(id, answer: text)
                return
            }
        }
        if tries > 1 || Date().timeIntervalSince(a.at) > 900 {
            finish(id, why: "No answer from Moo yet: it will be in her \"Pulse work\" chat.")
        }
    }

    private func update(_ id: String, _ change: (inout PulseAsk) -> Void) {
        guard let i = asks.firstIndex(where: { $0.id == id }) else { return }
        change(&asks[i])
        save()
    }

    private func finish(_ id: String, answer: String? = nil, why: String? = nil) {
        update(id) {
            $0.a = answer
            $0.why = answer == nil ? (why ?? "Moo couldn't answer.") : nil
        }
    }

    private func save() {
        if asks.count > 40 { asks.removeFirst(asks.count - 40) }
        UserDefaults.standard.set(try? JSONEncoder().encode(asks), forKey: Self.saveKey)
    }
}

@MainActor
enum PulseToday {
    static func add(_ lines: [String]) async -> (added: Int, why: String) {
        var added = 0
        var why = ""
        var rest = lines
        while !rest.isEmpty {
            let part = Array(rest.prefix(20))
            rest.removeFirst(part.count)
            do {
                _ = try await PulseClient.shared.call("pulse_post_daily_update", ["add": part])
                added += part.count
            } catch {
                why = PulseError.line(error)
                break
            }
        }
        await PulseStore.shared.look(force: true)
        return (added, why)
    }
}

struct PulseSnooze: Identifiable {
    let id: String
    let label: String
    let until: Date
}

@MainActor
final class PulseChatModel: ObservableObject {
    enum Place { case open, done, hidden }

    @Published private(set) var showDone: Bool
    @Published private(set) var ticked: [String: Double]
    @Published private(set) var hidden: [String: Double]
    @Published private(set) var snoozed: [String: Double]
    @Published var selecting = false
    @Published var picked: Set<String> = []
    @Published private(set) var toast: String? = nil
    @Published private(set) var busy = false
    @Published private(set) var moo: MooCards.Chat? = nil
    let visit = Date()
    private var toastGen = 0

    init() {
        let d = UserDefaults.standard
        showDone = d.bool(forKey: "pulsechat.showDone")
        ticked = (d.dictionary(forKey: "pulsechat.ticked") as? [String: Double]) ?? [:]
        hidden = (d.dictionary(forKey: "pulsechat.hidden") as? [String: Double]) ?? [:]
        snoozed = (d.dictionary(forKey: "pulsechat.snoozed") as? [String: Double]) ?? [:]
    }

    func isDone(_ it: PulseItem) -> Bool {
        ticked[it.key] != nil || PulseStates.review(it.state) || PulseStates.closed(it.state)
    }

    func snoozedUntil(_ key: String) -> Date? {
        guard let u = snoozed[key], u > Date().timeIntervalSince1970 else { return nil }
        return Date(timeIntervalSince1970: u)
    }

    func place(_ it: PulseItem) -> Place {
        if hidden[it.key] != nil || snoozedUntil(it.key) != nil { return .hidden }
        return isDone(it) ? .done : .open
    }

    func note(_ it: PulseItem) -> String {
        if let u = snoozedUntil(it.key) { return "snoozed till " + PulseChatText.until(u) }
        if hidden[it.key] != nil { return "hidden" }
        if ticked[it.key] != nil && !PulseStates.review(it.state) { return "ticked here" }
        return ""
    }

    func onToday(_ key: String, _ l: PulseLists?) -> Bool {
        guard let l else { return false }
        return l.today.contains { PulseChatText.names($0.text, key) || PulseChatText.names($0.meta, key) }
    }

    func toggleShowDone() {
        showDone.toggle()
        UserDefaults.standard.set(showDone, forKey: "pulsechat.showDone")
    }

    func tickHere(_ keys: [String], _ on: Bool) {
        let now = Date().timeIntervalSince1970
        for k in keys { ticked[k] = on ? now : nil }
        persist()
        if on { say(keys.count == 1 ? "Ticked off here" : "\(keys.count) ticked off here") }
    }

    func hide(_ keys: [String], _ on: Bool) {
        let now = Date().timeIntervalSince1970
        for k in keys {
            hidden[k] = on ? now : nil
            if !on { snoozed[k] = nil }
        }
        persist()
        say(on ? (keys.count == 1 ? "Hidden" : "\(keys.count) hidden") : (keys.count == 1 ? "Back on the list" : "\(keys.count) back on the list"))
    }

    func snooze(_ keys: [String], _ s: PulseSnooze) {
        for k in keys { snoozed[k] = s.until.timeIntervalSince1970 }
        persist()
        let when: String = s.label.prefix(1).lowercased() + String(s.label.dropFirst())
        say("Snoozed till " + when)
    }

    func prune(_ s: PulseStats?) {
        guard let s, !s.mine.isEmpty, let at = s.at?.timeIntervalSince1970 else { return }
        let keys = Set(s.mine.map(\.key))
        let now = Date().timeIntervalSince1970
        ticked = ticked.filter { keys.contains($0.key) || $0.value > at }
        hidden = hidden.filter { keys.contains($0.key) || $0.value > at }
        snoozed = snoozed.filter { $0.value > now }
        persist()
    }

    private func persist() {
        let d = UserDefaults.standard
        d.set(ticked, forKey: "pulsechat.ticked")
        d.set(hidden, forKey: "pulsechat.hidden")
        d.set(snoozed, forKey: "pulsechat.snoozed")
    }

    func review(_ keys: [String]) { move(keys, to: "in_review") }
    func reopen(_ keys: [String]) { move(keys, to: "in_progress") }

    private func move(_ keys: [String], to state: String) {
        guard !keys.isEmpty else { return }
        busy = true
        Task { @MainActor in
            var failed = 0
            var why = ""
            for k in keys {
                do { try await PulseStore.shared.change(k, state: state) } catch {
                    failed += 1
                    why = PulseError.line(error)
                }
            }
            if state == "in_progress" {
                for k in keys { self.ticked[k] = nil }
                self.persist()
            }
            self.busy = false
            let ok = keys.count - failed
            let word = state == "in_review" ? "sent to review" : "back in progress"
            let one: String = word.prefix(1).uppercased() + String(word.dropFirst())
            if failed == 0 { self.say(keys.count == 1 ? one : "\(ok) \(word)") }
            else { self.say("Couldn't move \(failed): \(why)") }
        }
    }

    func addToday(_ items: [PulseItem], lists: PulseLists?) {
        let todo = items.filter { !onToday($0.key, lists) }
        guard !todo.isEmpty else {
            say(items.count == 1 ? "Already on today's list" : "All on today's list already")
            return
        }
        let lines = todo.map(PulseChatText.todayLine)
        if lines.count == 1 {
            PulseStore.shared.add(lines[0])
            say("Added to today's list")
            return
        }
        busy = true
        Task { @MainActor in
            let r = await PulseToday.add(lines)
            self.busy = false
            if r.added == lines.count { self.say("\(r.added) added to today's list") }
            else if r.added == 0 { self.say("Couldn't add: " + r.why) }
            else { self.say("\(r.added) of \(lines.count) added: " + r.why) }
        }
    }

    var mooOpen: Int { moo?.cards.filter { $0.state == "open" || $0.state == "snoozed" }.count ?? 0 }

    func loadMoo() async {
        guard MooLink.shared.paired else { return }
        let r = await MooCards.load("pulse")
        moo = r.chat
        if let c = r.chat, r.why.isEmpty { await MooCards.seen("pulse", c) }
    }

    func clearMoo() {
        busy = true
        Task { @MainActor in
            let n = await MooCards.doneAll("pulse")
            self.busy = false
            if let n { self.say(n == 0 ? "Nothing to clear" : "Cleared \(n) of Moo's cards") } else { self.say("Moo is away: try again later") }
            await self.loadMoo()
        }
    }

    func startSelect() {
        picked = []
        selecting = true
    }

    func endSelect() {
        selecting = false
        picked = []
    }

    func pick(_ key: String) {
        if picked.contains(key) { picked.remove(key) } else { picked.insert(key) }
    }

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

enum PulseChatText {
    enum Bucket: Int {
        case overdue, today, week, later, none

        var title: String {
            switch self {
            case .overdue: return "Overdue"
            case .today: return "Today"
            case .week: return "Next 7 days"
            case .later: return "Later"
            case .none: return "No due date"
            }
        }
    }

    struct Run: Identifiable {
        let bucket: Bucket
        let items: [PulseItem]
        var id: Int { bucket.rawValue }
    }

    static func order(_ it: PulseItem) -> (String, Int, Int, String) {
        (it.due.isEmpty ? "9999" : String(it.due.prefix(10)), stateRank(it.state), prioRank(it.priority), it.key)
    }

    static func stateRank(_ s: String) -> Int {
        switch PulseStates.norm(s) {
        case "in_progress": return 0
        case "blocked": return 1
        case "todo": return 2
        case "triage": return 3
        case "backlog": return 4
        case "in_review": return 5
        default: return 3
        }
    }

    static func prioRank(_ p: String) -> Int {
        switch p {
        case "urgent": return 0
        case "high": return 1
        case "medium": return 2
        case "low": return 3
        default: return 4
        }
    }

    static func runs(_ items: [PulseItem], now: Date = Date()) -> [Run] {
        let cal = Calendar.current
        let today = Board.dayF.string(from: now)
        let week = Board.dayF.string(from: cal.date(byAdding: .day, value: 7, to: now) ?? now)
        func bucket(_ it: PulseItem) -> Bucket {
            if it.due.isEmpty { return .none }
            let d = String(it.due.prefix(10))
            if d < today { return .overdue }
            if d == today { return .today }
            return d <= week ? .week : .later
        }
        let all: [Bucket] = [.overdue, .today, .week, .later, .none]
        return all.compactMap { (b: Bucket) -> Run? in
            let these = items.filter { bucket($0) == b }
            return these.isEmpty ? nil : Run(bucket: b, items: these)
        }
    }

    static func stateWord(_ s: String) -> String {
        switch PulseStates.norm(s) {
        case "", "todo": return ""
        case "in_progress": return "In progress"
        case "in_review": return "In review"
        default: return s.replacingOccurrences(of: "_", with: " ").capitalized
        }
    }

    static func meta(_ it: PulseItem, project: String?, note: String) -> Text {
        var head = it.key
        if let p = project, !p.isEmpty { head += " · " + p }
        var t = Text(head)
        if !it.due.isEmpty {
            t = t + Text(" · ") + Text("due " + CardTime.day(String(it.due.prefix(10)))).foregroundColor(it.overdue ? Skin.c(.red) : .secondary)
        }
        var tail: [String] = []
        let s = stateWord(it.state)
        if !s.isEmpty { tail.append(s) }
        if it.hot { tail.append(it.priority.capitalized) }
        if !note.isEmpty { tail.append(note) }
        if !tail.isEmpty { t = t + Text(" · " + tail.joined(separator: " · ")) }
        return t.foregroundColor(.secondary)
    }

    private static let clock: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "yyyy-MM-dd HH:mm"
        return f
    }()

    static func until(_ d: Date) -> String { CardTime.ahead(clock.string(from: d)) }

    static func todayLine(_ it: PulseItem) -> String { todayLine(key: it.key, title: it.title) }

    static func todayLine(key: String, title: String) -> String {
        let t = title.replacingOccurrences(of: "@", with: "").components(separatedBy: .newlines).joined(separator: " ")
        return String((key + " " + t).prefix(500))
    }

    static func onToday(_ key: String, _ l: PulseLists?) -> Bool {
        guard let l else { return false }
        return l.today.contains { names($0.text, key) || names($0.meta, key) }
    }

    static func names(_ s: String, _ key: String) -> Bool {
        guard !key.isEmpty, !s.isEmpty else { return false }
        let p = "(^|[^A-Za-z0-9-])" + NSRegularExpression.escapedPattern(for: key) + "($|[^A-Za-z0-9])"
        return s.range(of: p, options: .regularExpression) != nil
    }

    static func snoozes(_ now: Date = Date()) -> [PulseSnooze] {
        let cal = Calendar.current
        let start = cal.startOfDay(for: now)
        let hour = cal.component(.hour, from: now)
        var out: [PulseSnooze] = []
        if let ev = cal.date(bySettingHour: 19, minute: 0, second: 0, of: now), ev.timeIntervalSince(now) > 1800 {
            out.append(PulseSnooze(id: "evening", label: "This evening, 7 pm", until: ev))
        }
        let morningDay = hour < 4 ? start : (cal.date(byAdding: .day, value: 1, to: start) ?? start)
        if let nine = cal.date(bySettingHour: 9, minute: 0, second: 0, of: morningDay) {
            out.append(PulseSnooze(id: "morning", label: hour < 4 ? "This morning, 9 am" : "Tomorrow, 9 am", until: nine))
        }
        var monday = DateComponents()
        monday.weekday = 2
        monday.hour = 9
        monday.minute = 0
        if let mon = cal.nextDate(after: now, matching: monday, matchingPolicy: .nextTime), cal.startOfDay(for: mon) > morningDay {
            out.append(PulseSnooze(id: "monday", label: "Monday, 9 am", until: mon))
        }
        return out
    }

    static func context(_ items: [PulseItem], projects: [String: String]) -> String {
        let head = "(He is asking from the Pulse chat in his phone app. His Pulse work items, assigned to him:"
        let tail = " Use them when his question is about his work.)"
        var body = ""
        for it in items {
            var parts = [it.key + " " + it.title.replacingOccurrences(of: "\n", with: " ")]
            if let p = projects[it.project], !p.isEmpty { parts.append(p) }
            let s = stateWord(it.state)
            parts.append(s.isEmpty ? "To do" : s)
            if !it.due.isEmpty { parts.append("due " + String(it.due.prefix(10))) }
            if it.hot { parts.append(it.priority) }
            let line = " " + parts.joined(separator: " · ") + ";"
            if head.count + body.count + line.count + tail.count > 1900 {
                body += " and more"
                break
            }
            body += line
        }
        return head + (body.isEmpty ? " none open." : body) + tail
    }
}

struct PulseChatView: View {
    @ObservedObject private var pulse = PulseStore.shared
    @ObservedObject private var asker = PulseAsker.shared
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var look = Look.shared
    @StateObject private var m = PulseChatModel()
    @Environment(\.openURL) private var openURL
    @State private var draft = ""
    @State private var ask: Ask?
    @State private var open: PulseOpen?
    @FocusState private var typing: Bool

    private enum Ask {
        case tick(PulseItem), reopen(PulseItem), item(PulseItem), snooze([String]), bulkDone([String]), clearMoo(Int)
    }

    private static var green: Color { Skin.v2 ? Skin.ink : Color(red: 0.12, green: 0.66, blue: 0.33) }
    private static var sun: Color { Skin.v2 ? Skin.mut : Color(red: 1, green: 0.62, blue: 0.04) }

    private var accent: Color { look.accent(for: "chats").color }
    private var items: [PulseItem] { (pulse.stats?.mine ?? []).sorted { PulseChatText.order($0) < PulseChatText.order($1) } }
    private var openItems: [PulseItem] { items.filter { m.place($0) == .open } }
    private var doneItems: [PulseItem] { items.filter { m.place($0) == .done } }
    private var hiddenItems: [PulseItem] { items.filter { m.place($0) == .hidden } }
    private var shown: [PulseItem] { m.showDone ? openItems + doneItems + hiddenItems : openItems }
    private var shownAsks: [PulseAsk] {
        asker.asks.filter { m.showDone || $0.waiting || ($0.readAt ?? .distantFuture) >= m.visit }
    }
    private var canSend: Bool { !asker.busy && !draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty }

    var body: some View {
        VStack(spacing: 0) {
            top
            ScrollViewReader { proxy in
                List {
                    content
                    asksPart
                    Color.clear.frame(height: 12).id("askEnd")
                        .listRowSeparator(.hidden)
                        .listRowBackground(Color.clear)
                }
                .listStyle(.plain)
                .scrollContentBackground(.hidden)
                .scrollDismissesKeyboard(.interactively)
                .environment(\.defaultMinListRowHeight, 1)
                .refreshable { await refresh() }
                .onChange(of: asker.asks) { _, _ in
                    withAnimation(.easeOut(duration: 0.25)) { proxy.scrollTo("askEnd", anchor: .bottom) }
                }
            }
            .onSheet()
            bottom
        }
        .background(TopBar.ground)
        .overlay(alignment: .bottom) {
            if let t = m.toast { CardToast(text: t).padding(.bottom, 70) }
        }
        .confirmationDialog(askTitle, isPresented: askShown, titleVisibility: .visible, presenting: ask) { a in
            askButtons(a)
        } message: { a in
            askMessage(a)
        }
        .sheet(item: $open) { PulseThreadSheet(open: $0) }
        .onAppear {
            Task { await PulseStore.shared.look(numbers: true) }
            Task { await m.loadMoo() }
            asker.catchUp()
        }
        .onDisappear {
            asker.readAll()
            MooCards.redrawList()
        }
        .onChange(of: pulse.stats) { _, s in m.prune(s) }
    }

    @ViewBuilder private var top: some View {
        if m.selecting {
            CardChatTop(m.picked.isEmpty ? "Select items" : "\(m.picked.count) selected", leadingIcon: "xmark",
                        leadingLabel: "Stop selecting", leading: { m.endSelect() }) {
                let all = !shown.isEmpty && shown.allSatisfy { m.picked.contains($0.key) }
                CardTopWord(text: all ? "None" : "All") { m.picked = all ? [] : Set(shown.map(\.key)) }
            }
        } else {
            CardChatTop("Pulse", line: topLine, leading: { close() }) { menu }
        }
    }

    private var topLine: String {
        if !pulse.problem.isEmpty { return pulse.problem }
        guard pulse.hasKey, pulse.stats != nil else { return "your work items" }
        var s = "\(openItems.count) to do"
        if !doneItems.isEmpty { s += " · \(doneItems.count) done" }
        if !hiddenItems.isEmpty { s += " · \(hiddenItems.count) hidden" }
        return s
    }

    private var menu: some View {
        Menu {
            Button { m.startSelect() } label: { Label("Select", systemImage: "checkmark.circle") }
            Button { m.toggleShowDone() } label: {
                Label(m.showDone ? "Hide done and hidden" : "Show done and hidden", systemImage: m.showDone ? "eye.slash" : "eye")
            }
            if !hiddenItems.isEmpty {
                Button { m.hide(hiddenItems.map(\.key), false) } label: { Label("Unhide all (\(hiddenItems.count))", systemImage: "eye") }
            }
            Button { Task { await refresh() } } label: { Label("Refresh", systemImage: "arrow.clockwise") }
            if m.mooOpen > 0 {
                Button { ask = .clearMoo(m.mooOpen) } label: { Label("Clear Moo's due-date cards (\(m.mooOpen))", systemImage: "tray") }
            }
            if link.paired {
                Button { openPulse() } label: { Label("Open the Pulse screen", systemImage: "square.stack") }
            }
        } label: {
            TopButton.face("ellipsis")
        }
        .accessibilityLabel("More")
    }

    @ViewBuilder private var content: some View {
        if !pulse.hasKey {
            CardListNote(text: "Add your Pulse key in Setup and your work items show here.", button: "Open Setup") { openSetup() }
        } else if pulse.stats == nil {
            CardListNote(text: "Reading your work items on Pulse…")
        } else {
            if openItems.isEmpty {
                CardListNote(text: items.isEmpty ? "Nothing on Pulse is assigned to you right now."
                                                 : "Nothing left to do. Done and hidden ones are under the … menu.")
            }
            ForEach(PulseChatText.runs(openItems)) { r in
                CardListLabel(text: r.bucket.title, tint: r.bucket == .overdue ? Skin.c(.red) : .secondary)
                ForEach(r.items, id: \.key) { row($0) }
            }
            if m.showDone {
                if !doneItems.isEmpty {
                    CardListLabel(text: "Done")
                    ForEach(doneItems, id: \.key) { row($0) }
                }
                if !hiddenItems.isEmpty {
                    CardListLabel(text: "Snoozed and hidden")
                    ForEach(hiddenItems, id: \.key) { row($0) }
                }
            } else if doneItems.count + hiddenItems.count > 0 {
                Button { m.toggleShowDone() } label: {
                    Text("Show \(doneItems.count + hiddenItems.count) done and hidden").font(.system(size: 14, weight: .medium))
                        .foregroundStyle(accent)
                }
                .buttonStyle(.borderless)
                .listRowSeparator(.hidden)
                .listRowBackground(Color.clear)
                .listRowInsets(EdgeInsets(top: 14, leading: 20, bottom: 4, trailing: 20))
            }
        }
    }

    private func row(_ it: PulseItem) -> some View {
        let done = m.isDone(it)
        let away = m.place(it) == .hidden
        let today = m.onToday(it.key, pulse.lists)
        let on = m.selecting ? m.picked.contains(it.key) : done
        return HStack(alignment: .top, spacing: 12) {
            Button { tick(it) } label: { RoundTick(on: on, tint: m.selecting ? accent : Self.green) }
                .buttonStyle(.borderless)
                .accessibilityLabel(m.selecting ? (on ? "Selected" : "Not selected") : (done ? "Done" : "Not done"))
            VStack(alignment: .leading, spacing: 3) {
                Text(it.title).font(.system(size: 16)).foregroundStyle(done || away ? Color.secondary : Color.primary)
                    .lineLimit(3)
                PulseChatText.meta(it, project: pulse.stats?.projects[it.project], note: m.note(it))
                    .font(.system(size: 13))
                    .lineLimit(2)
            }
            .padding(.top, 3)
            Spacer(minLength: 4)
            if today {
                Image(systemName: "sun.max.fill").font(.system(size: 13)).foregroundStyle(Self.sun)
                    .padding(.top, 6)
                    .accessibilityLabel("On today's list")
            }
        }
        .padding(.vertical, 5)
        .contentShape(Rectangle())
        .onTapGesture {
            if m.selecting { m.pick(it.key) } else { open = PulseOpen(key: it.key, ticket: false, focus: nil) }
        }
        .onLongPressGesture(minimumDuration: 0.45) {
            guard !m.selecting else { return }
            Haptic.tap()
            ask = .item(it)
        }
        .listRowBackground(Paper.page)
        .listRowSeparatorTint(Paper.line)
        .listRowInsets(EdgeInsets(top: 4, leading: 16, bottom: 4, trailing: 16))
        .swipeActions(edge: .trailing, allowsFullSwipe: true) {
            if !m.selecting {
                if !today {
                    Button { m.addToday([it], lists: pulse.lists) } label: { Label("Today", systemImage: "sun.max") }
                        .tint(Self.sun)
                }
                Button { ask = .snooze([it.key]) } label: { Label("Snooze", systemImage: "clock") }
                    .tint(Skin.c(.indigo))
            }
        }
        .swipeActions(edge: .leading, allowsFullSwipe: true) {
            if !m.selecting {
                if done {
                    Button { tick(it) } label: { Label("Undo", systemImage: "arrow.uturn.backward") }
                        .tint(.gray)
                } else {
                    Button { ask = .tick(it) } label: { Label("Done", systemImage: "checkmark") }
                        .tint(Self.green)
                }
                if away {
                    Button { m.hide([it.key], false) } label: { Label("Unhide", systemImage: "eye") }
                        .tint(.gray)
                } else {
                    Button { m.hide([it.key], true) } label: { Label("Hide", systemImage: "eye.slash") }
                        .tint(.gray)
                }
            }
        }
    }

    private func tick(_ it: PulseItem) {
        if m.selecting {
            m.pick(it.key)
        } else if m.ticked[it.key] != nil && !PulseStates.review(it.state) {
            m.tickHere([it.key], false)
        } else if PulseStates.review(it.state) {
            ask = .reopen(it)
        } else {
            ask = .tick(it)
        }
    }

    @ViewBuilder private var asksPart: some View {
        if !shownAsks.isEmpty {
            CardListLabel(text: "Asked Moo")
            ForEach(shownAsks) { askRow($0) }
        }
    }

    private func askRow(_ a: PulseAsk) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack {
                Spacer(minLength: 48)
                Text(a.q).font(.system(size: 15.5)).foregroundStyle(Color.white)
                    .padding(.horizontal, 13)
                    .padding(.vertical, 9)
                    .background(RoundedRectangle(cornerRadius: Skin.b(18), style: .continuous).fill(accent))
            }
            HStack {
                Group {
                    if let answer = a.a {
                        Text(answer).foregroundStyle(Color.primary)
                    } else if let why = a.why {
                        Text(why).foregroundStyle(Color.secondary)
                    } else {
                        HStack(spacing: 8) {
                            ProgressView().controlSize(.small)
                            Text("Moo is thinking…").foregroundStyle(Color.secondary)
                        }
                    }
                }
                .font(.system(size: 15.5))
                .padding(.horizontal, 13)
                .padding(.vertical, 9)
                .background(RoundedRectangle(cornerRadius: Skin.b(18), style: .continuous).fill(accent.opacity(0.09)))
                Spacer(minLength: 48)
            }
        }
        .padding(.vertical, 4)
        .listRowSeparator(.hidden)
        .listRowBackground(Paper.page)
        .listRowInsets(EdgeInsets(top: 2, leading: 16, bottom: 2, trailing: 16))
        .contextMenu {
            if let answer = a.a {
                Button { UIPasteboard.general.string = answer } label: { Label("Copy the answer", systemImage: "doc.on.doc") }
            }
            Button(role: .destructive) { asker.forget(a.id) } label: { Label("Remove", systemImage: "trash") }
        }
    }

    @ViewBuilder private var bottom: some View {
        if m.selecting {
            CardBulkBar(items: bulkItems, off: m.picked.isEmpty || m.busy)
                .background(Paper.page.ignoresSafeArea(edges: .bottom))
        } else if link.paired {
            composer
        } else {
            Paper.page.frame(height: 0).ignoresSafeArea(edges: .bottom)
        }
    }

    private var composer: some View {
        HStack(alignment: .bottom, spacing: 10) {
            TextField("Ask Moo about your work", text: $draft, axis: .vertical)
                .font(.system(size: 16))
                .lineLimit(1...5)
                .focused($typing)
                .padding(.horizontal, 14)
                .padding(.vertical, 9)
                .background(RoundedRectangle(cornerRadius: Skin.b(20), style: .continuous).fill(accent.opacity(0.08)))
            Button { send() } label: {
                Image(systemName: "arrow.up.circle.fill").font(.system(size: 32))
                    .foregroundStyle(canSend ? accent : Color.secondary.opacity(0.35))
            }
            .buttonStyle(.plain)
            .disabled(!canSend)
            .accessibilityLabel("Ask Moo")
        }
        .padding(.horizontal, 12)
        .padding(.vertical, 8)
        .background(Paper.page.ignoresSafeArea(edges: .bottom))
        .overlay(alignment: .top) { Rectangle().fill(Paper.line).frame(height: 1) }
    }

    private func send() {
        guard canSend else { return }
        let q = draft
        draft = ""
        Haptic.tap()
        asker.ask(q, context: PulseChatText.context(openItems + doneItems, projects: pulse.stats?.projects ?? [:]))
    }

    private var bulkItems: [CardBulkBar.Item] {
        let keys = items.map(\.key).filter { m.picked.contains($0) }
        let allHidden = !keys.isEmpty && keys.allSatisfy { k in hiddenItems.contains { $0.key == k } }
        var out = [
            CardBulkBar.Item(id: "done", title: "Done", icon: "checkmark.circle") { ask = .bulkDone(keys) },
            CardBulkBar.Item(id: "today", title: "Today", icon: "sun.max") {
                m.addToday(items.filter { keys.contains($0.key) }, lists: pulse.lists)
                m.endSelect()
            },
            CardBulkBar.Item(id: "snooze", title: "Snooze", icon: "clock") { ask = .snooze(keys) }
        ]
        if allHidden {
            out.append(CardBulkBar.Item(id: "unhide", title: "Unhide", icon: "eye") {
                m.hide(keys, false)
                m.endSelect()
            })
        } else {
            out.append(CardBulkBar.Item(id: "hide", title: "Hide", icon: "eye.slash") {
                m.hide(keys, true)
                m.endSelect()
            })
        }
        return out
    }

    private var askShown: Binding<Bool> {
        Binding(get: { ask != nil }, set: { if !$0 { ask = nil } })
    }

    private var askTitle: String {
        switch ask {
        case .tick(let it)?: return "Done with \(it.key)?"
        case .reopen(let it)?: return "\(it.key) is in review"
        case .item(let it)?: return it.title
        case .snooze(let keys)?: return keys.count == 1 ? "Snooze till" : "Snooze \(keys.count) till"
        case .bulkDone(let keys)?: return "Done with \(keys.count)?"
        case .clearMoo(let n)?: return "Clear Moo's \(n) due-date card\(n == 1 ? "" : "s")?"
        case nil: return ""
        }
    }

    @ViewBuilder private func askButtons(_ a: Ask) -> some View {
        switch a {
        case .tick(let it):
            Button("Send to review") { m.review([it.key]) }
            if PulseStore.canMarkDoneOnPulse(it.key, state: it.state) {
                Button("Mark done on Pulse") { PulseStore.shared.markDoneOnPulse(it.key) }
            }
            Button("Tick off here only") { m.tickHere([it.key], true) }
            Button("Cancel", role: .cancel) {}
        case .reopen(let it):
            Button("Move back to In progress") { m.reopen([it.key]) }
            if PulseStore.canMarkDoneOnPulse(it.key, state: it.state) {
                Button("Mark done on Pulse") { PulseStore.shared.markDoneOnPulse(it.key) }
            }
            Button("Cancel", role: .cancel) {}
        case .item(let it):
            if !m.onToday(it.key, pulse.lists) {
                Button("Add to today's list") { m.addToday([it], lists: pulse.lists) }
            }
            if PulseStates.review(it.state) {
                Button("Move back to In progress") { m.reopen([it.key]) }
            } else {
                Button("Send to review") { m.review([it.key]) }
            }
            if PulseStore.canMarkDoneOnPulse(it.key, state: it.state) {
                Button("Mark done on Pulse") { PulseStore.shared.markDoneOnPulse(it.key) }
            }
            if m.ticked[it.key] != nil {
                Button("Untick") { m.tickHere([it.key], false) }
            } else if !m.isDone(it) {
                Button("Tick off here only") { m.tickHere([it.key], true) }
            }
            Button("Snooze…") { later(.snooze([it.key])) }
            if m.place(it) == .hidden {
                Button("Unhide") { m.hide([it.key], false) }
            } else {
                Button("Hide") { m.hide([it.key], true) }
            }
            if let u = PulseLook.web(it.key) {
                Button("Open on Pulse") { openURL(u) }
            }
            Button("Cancel", role: .cancel) {}
        case .snooze(let keys):
            ForEach(PulseChatText.snoozes()) { s in
                Button(s.label) {
                    m.snooze(keys, s)
                    m.endSelect()
                }
            }
            Button("Cancel", role: .cancel) {}
        case .bulkDone(let keys):
            let toReview = items.filter { keys.contains($0.key) && !PulseStates.review($0.state) }.map(\.key)
            let mine = keys.filter { m.ticked[$0] != nil }
            if !toReview.isEmpty {
                Button(toReview.count == 1 ? "Send 1 to review" : "Send \(toReview.count) to review") {
                    m.review(toReview)
                    m.endSelect()
                }
            }
            Button("Tick off here only") {
                m.tickHere(keys, true)
                m.endSelect()
            }
            if !mine.isEmpty {
                Button(mine.count == 1 ? "Untick 1" : "Untick \(mine.count)") {
                    m.tickHere(mine, false)
                    m.endSelect()
                }
            }
            Button("Cancel", role: .cancel) {}
        case .clearMoo:
            Button("Mark them done") { m.clearMoo() }
            Button("Cancel", role: .cancel) {}
        }
    }

    private func askMessage(_ a: Ask) -> Text {
        switch a {
        case .tick, .bulkDone:
            return Text("Pulse lets the app send work to review. Done itself is set on Pulse's page; Tick off here only hides it on this phone.")
        case .reopen:
            return Text("It goes back to In progress on Pulse.")
        case .item(let it):
            let p = pulse.stats?.projects[it.project] ?? ""
            return Text(p.isEmpty ? it.key : it.key + " · " + p)
        case .snooze:
            return Text("It comes back on this list then. Pulse doesn't change.")
        case .clearMoo:
            return Text("Her due-date reminders in the Pulse chat are marked done. Your work items on Pulse don't change.")
        }
    }

    private func later(_ a: Ask) {
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.45) { ask = a }
    }

    private func refresh() async {
        await PulseStore.shared.look(numbers: true, force: true)
        await m.loadMoo()
    }

    private func close() {
        typing = false
        link.tab = "moo"
    }

    private func openSetup() {
        link.tab = "moo"
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) { MooLink.shared.tab = "setup" }
    }

    private func openPulse() {
        link.tab = "moo"
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) { MooRoute.open("pulse/work") }
    }
}
