import SwiftUI
import UIKit
import WebKit
import WidgetKit

struct TodoDraft: Identifiable {
    let id = UUID()
    var todo: String?
    var title = ""
    var hasDue = false
    var due = Date()

    init() {}

    init(_ l: PulseLine) {
        todo = l.id
        title = l.text
        if let d = l.due, let day = Board.dayF.date(from: d) {
            hasDue = true
            due = day
        }
    }
}

@MainActor
final class PulseStore: ObservableObject {
    static let shared = PulseStore()

    @Published private(set) var lists: PulseLists?
    @Published private(set) var stats: PulseStats?
    @Published private(set) var problem = ""
    @Published var editing: TodoDraft?
    @Published var story: StoryOpen?
    @Published var addressField = ""
    @Published private(set) var hasKey = false
    @Published private(set) var setupLine = ""

    private var lastLook = Date.distantPast
    private var lastStats = Date.distantPast
    private var looking = false
    private var counting = false
    private var saving = 0
    private var gen = 0
    private var holdProblem = Date.distantPast
    private var timer: Timer?
    private var doneOnPulse: Set<String> = []

    private init() {
        hasKey = PulseKey.ready
        addressField = PulseKey.address.flatMap { URLComponents(string: $0)?.host } ?? ""
        let d = UserDefaults.standard
        lists = d.data(forKey: "pulse.lists").flatMap { try? JSONDecoder().decode(PulseLists.self, from: $0) }
        stats = d.data(forKey: "pulse.stats").flatMap { try? JSONDecoder().decode(PulseStats.self, from: $0) }
        if !hasKey { lists = nil; stats = nil }
    }

    var badge: String? {
        guard hasKey, let l = lists else { return nil }
        return l.open == 0 ? "" : l.open > 99 ? "99+" : String(l.open)
    }

    func start() {
        timer?.invalidate()
        timer = Timer.scheduledTimer(withTimeInterval: 120, repeats: true) { _ in
            Task { @MainActor in await PulseStore.shared.look() }
        }
        if !doneOnPulse.isEmpty {
            doneOnPulse = []
            lastStats = .distantPast
            Task { await look(numbers: true, force: true) }
        } else if Date().timeIntervalSince(lastLook) > 20 {
            Task { await look() }
        }
    }

    func stop() {
        timer?.invalidate()
        timer = nil
    }

    func look(numbers: Bool = false, force: Bool = false) async {
        guard PulseKey.ready else {
            hasKey = false
            lists = nil
            stats = nil
            push()
            return
        }
        hasKey = true
        if numbers || Date().timeIntervalSince(lastStats) > 600 { Task { await count() } }
        guard force || !looking else { return }
        looking = true
        lastLook = Date()
        let g = gen
        do {
            let l = try await PulseSync.lists()
            if saving == 0 && g == gen { take(l) }
            if Date() > holdProblem { problem = "" }
            setupLine = "Connected: \(l.todayOpen) open on Today's List, \(l.todosOpen) to-do\(l.todosOpen == 1 ? "" : "s")"
        } catch {
            if Date() > holdProblem { problem = "Pulse: " + PulseError.line(error) }
            setupLine = PulseError.line(error).prefix(1).uppercased() + PulseError.line(error).dropFirst()
        }
        looking = false
        push()
    }

    private func count() async {
        guard !counting, PulseKey.ready else { return }
        counting = true
        lastStats = Date()
        if let s = try? await PulseSync.stats() {
            stats = s
            UserDefaults.standard.set(try? JSONEncoder().encode(s), forKey: "pulse.stats")
            publishWork()
            RoutineStore.shared.tidy(s)
        }
        counting = false
        push()
    }

    private func take(_ l: PulseLists) {
        lists = l
        RoutineStore.shared.tidy(l)
        UserDefaults.standard.set(try? JSONEncoder().encode(l), forKey: "pulse.lists")
        toBoard(l)
    }

    private func toBoard(_ l: PulseLists) {
        if let b = badge { TabState.shared.updates = b }
        var board = Board.saved()
        let before = board
        board.take(pulse: l)
        if board != before {
            board.save()
            WidgetCenter.shared.reloadAllTimelines()
        }
    }

    private func publishWork() {
        guard let s = stats else { return }
        let w = Board.Work.of(s.mine, total: s.mineTotal)
        var board = Board.saved()
        guard !w.same(board.work) else { return }
        board.work = w
        board.save()
        WidgetCenter.shared.reloadAllTimelines()
    }

    private func write(_ local: (inout PulseLists) -> Void, _ send: @escaping () async throws -> Void) {
        if var l = lists {
            local(&l)
            lists = l
            push()
            toBoard(l)
        }
        saving += 1
        gen += 1
        Task { @MainActor in
            do {
                try await send()
                if Date() > holdProblem { problem = "" }
            } catch {
                problem = "Couldn't save: " + PulseError.line(error)
                holdProblem = Date().addingTimeInterval(15)
            }
            saving -= 1
            if saving == 0 { await look(force: true) }
        }
    }

    func tick(_ kind: String, _ id: String, _ done: Bool) {
        let c = PulseClient.shared
        if kind == "todo" {
            write({ l in
                if let i = l.todos.firstIndex(where: { $0.id == id }) { l.todos[i].done = done }
            }, {
                _ = try await c.call("pulse_update_todo", ["id": id, "action": done ? "done" : "undone"])
            })
        } else {
            write({ l in
                if let i = l.today.firstIndex(where: { $0.id == id }) { l.today[i].done = done }
            }, {
                _ = try await c.call("pulse_post_daily_update", [done ? "done" : "undone": [id]])
            })
        }
    }

    func add(_ text: String) {
        let t = String(text.trimmingCharacters(in: .whitespacesAndNewlines).prefix(500))
        guard !t.isEmpty else { return }
        write({ l in
            l.today.append(PulseLine(id: "new-" + UUID().uuidString, text: t, done: false, meta: "saving…"))
        }, {
            _ = try await PulseClient.shared.call("pulse_post_daily_update", ["add": [t]])
        })
    }

    func carry() {
        write({ l in l.carry = 0 }, {
            _ = try await PulseClient.shared.call("pulse_post_daily_update", ["carry_over": true])
        })
    }

    func save(_ d: TodoDraft) {
        let title = String(d.title.trimmingCharacters(in: .whitespacesAndNewlines).prefix(500))
        guard !title.isEmpty else { return }
        let day = d.hasDue ? Board.dayF.string(from: d.due) : nil
        let meta = day.map { "due " + $0 } ?? ""
        let c = PulseClient.shared
        if let id = d.todo {
            write({ l in
                if let i = l.todos.firstIndex(where: { $0.id == id }) {
                    l.todos[i].text = title
                    l.todos[i].meta = meta
                }
            }, {
                _ = try await c.call("pulse_update_todo", ["id": id, "action": "edit", "title": title, "due_on": day ?? "none"])
            })
        } else {
            var made: [String: Any] = ["title": title]
            if let day { made["due_on"] = day }
            let args = made
            write({ l in
                l.todos.append(PulseLine(id: "new-" + UUID().uuidString, text: title, done: false, meta: meta.isEmpty ? "saving…" : meta))
            }, {
                _ = try await c.call("pulse_create_todo", args)
            })
        }
    }

    func change(_ key: String, state: String? = nil, priority: String? = nil) async throws {
        if var s = stats {
            func fix(_ list: inout [PulseItem]) {
                for i in list.indices where list[i].key == key {
                    if let state { list[i].state = state }
                    if let priority { list[i].priority = priority }
                }
            }
            fix(&s.mine)
            fix(&s.review)
            fix(&s.open)
            if state == "in_review", !s.review.contains(where: { $0.key == key }),
               let it = s.open.first(where: { $0.key == key }) ?? s.mine.first(where: { $0.key == key }) {
                s.review.append(it)
            }
            stats = s
            publishWork()
        }
        let c = PulseClient.shared
        defer {
            lastStats = .distantPast
            Task { await look(numbers: true) }
        }
        if let state { _ = try await c.call("pulse_set_state", ["key": key, "to": state]) }
        if let priority { _ = try await c.call("pulse_set_priority", ["key": key, "priority": priority]) }
    }

    func resolve(ticket key: String) async throws {
        _ = try await PulseClient.shared.call("pulse_update_ticket", ["key": key, "action": "resolve", "close": true])
    }

    func markDoneOnPulse(_ key: String) {
        guard let u = PulseLook.web(key) else { return }
        doneOnPulse.insert(key)
        UIApplication.shared.open(u)
    }

    nonisolated static func canMarkDoneOnPulse(_ key: String, state: String) -> Bool {
        !PulseStates.closed(state) && PulseLook.web(key) != nil
    }

    func openStory(_ id: String, slide: Int, block: [String] = [], prev: Bool = false, more: Bool = false) {
        guard stats != nil || id == MarketsStory.id else {
            Task { await look(numbers: true) }
            return
        }
        let ids = block.contains(id) ? block : [id]
        let all = ids.compactMap { x -> Story? in
            if x == MarketsStory.id { return MarketsStory.make() }
            return stats.map { Stories.make(x, $0, lists) }
        }.filter { !$0.slides.isEmpty }
        guard let at = all.firstIndex(where: { $0.id == id }) else { return }
        story = StoryOpen(stories: all, at: at, start: min(max(slide, 0), all[at].slides.count - 1), prev: prev, more: more)
        seen(id)
    }

    func seen(_ id: String) {
        if id == MarketsStory.id { MarketsStory.seen(); push(); return }
        guard let s = stats else { return }
        UserDefaults.standard.set(Stories.mark(id, s), forKey: "pulse.seen." + id)
        push()
    }

    func handOff(_ id: String, forward: Bool) {
        let safe = id.filter { $0.isLetter || $0.isNumber }
        TabState.shared.web?.evaluateJavaScript("window.MooIOS && window.MooIOS.\(forward ? "after" : "before")('\(safe)')")
    }

    func connect(address: String, key: String) async {
        guard let url = PulseKey.endpoint(address) else {
            setupLine = "That address doesn't look right"
            return
        }
        PulseKey.save(address: url)
        let k = key.trimmingCharacters(in: .whitespacesAndNewlines)
        if !k.isEmpty { PulseKey.save(token: k) }
        PulseInbox.shared.newKey()
        addressField = URLComponents(string: url)?.host ?? address
        setupLine = "Checking…"
        lastStats = .distantPast
        await look(numbers: true)
        WidgetBoard.tick(origin: Pairing.origin, cookie: Pairing.cookie, force: true)
    }

    func forget() {
        PulseKey.save(token: nil)
        UserDefaults.standard.removeObject(forKey: "pulse.lists")
        UserDefaults.standard.removeObject(forKey: "pulse.stats")
        PulseInbox.shared.forget()
        setupLine = ""
        Task { await look() }
    }

    func handle(_ p: [String: Any]) {
        let act = (p["act"] as? String) ?? ""
        let id = (p["id"] as? String) ?? ""
        switch act {
        case "hello":
            push()
            MarketsStory.wake()
            if Date().timeIntervalSince(lastLook) > 20 { Task { await look() } }
        case "tick": tick((p["kind"] as? String) ?? "today", id, (p["done"] as? Bool) ?? true)
        case "add": add((p["text"] as? String) ?? "")
        case "carry": carry()
        case "new": editing = TodoDraft()
        case "edit":
            if let t = lists?.todos.first(where: { $0.id == id && !$0.id.hasPrefix("new-") }) { editing = TodoDraft(t) }
        case "story":
            openStory((p["story"] as? String) ?? "work", slide: (p["slide"] as? NSNumber)?.intValue ?? 0,
                      block: (p["block"] as? [String]) ?? [], prev: (p["prev"] as? Bool) ?? false, more: (p["more"] as? Bool) ?? false)
        case "setup": MooLink.shared.tab = "setup"
        case "refresh": Task { await look(numbers: true) }
        default: break
        }
    }

    func push() {
        guard let w = TabState.shared.web,
              let data = try? JSONSerialization.data(withJSONObject: model()),
              let json = String(data: data, encoding: .utf8) else { return }
        w.evaluateJavaScript("window.MooPulse && window.MooPulse.set(\(json))")
    }

    private static let hm: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "HH:mm"
        return f
    }()

    private func model() -> [String: Any] {
        var m: [String: Any] = ["key": hasKey, "problem": problem]
        let today = Board.dayF.string(from: Date())
        if let l = lists {
            let row: (PulseLine) -> [String: Any] = { x in
                let late = !x.done && (x.due.map { $0 < today } ?? false)
                return ["id": x.id, "text": x.text, "done": x.done, "meta": x.meta, "late": late]
            }
            let lm: [String: Any] = [
                "status": l.status, "posted": l.posted, "late": l.late, "carry": l.carry,
                "at": l.at.map { Self.hm.string(from: $0) } ?? "",
                "today": l.today.map(row), "todos": l.todos.map(row),
            ]
            m["lists"] = lm
        }
        m["stats"] = cards()
        m["stories"] = rings()
        m["markets"] = MarketsStory.make() == nil ? "" : MarketsStory.fresh ? "new" : "seen"
        return m
    }

    private func cards() -> [[String: Any]] {
        var out: [[String: Any]] = []
        func card(_ label: String, _ value: Int, _ sub: String, hot: Bool = false, story: String, slide: Int = 0, icon: String,
                  fill: Double? = nil) {
            var c: [String: Any] = ["label": label, "value": String(value), "sub": sub, "hot": hot, "story": story, "slide": slide, "icon": icon]
            if let fill { c["fill"] = fill }
            out.append(c)
        }
        func share(_ a: Int, _ b: Int) -> Double { b > 0 ? min(1, Double(a) / Double(b)) : 0 }
        if let s = stats {
            let mine = s.mine
            let doing = mine.filter { $0.state == "in_progress" }.count
            let review = mine.filter { $0.state == "in_review" }.count
            let late = mine.filter(\.overdue).count
            let hot = mine.filter(\.hot).count
            let all = max(s.mineTotal, mine.count)
            card("Assigned", s.mineTotal, doing > 0 ? "\(doing) in progress" : "to you", story: "work", slide: Stories.workAll, icon: "work",
                 fill: share(doing, all))
            card("Overdue", late, late > 0 ? "past due" : "none late", hot: late > 0, story: "work", slide: Stories.workFirst, icon: "late",
                 fill: share(late, all))
            card("High priority", hot, "urgent and high", story: "work", slide: Stories.workFirst, icon: "hot", fill: share(hot, all))
            card("In review", review, "of yours", story: "work", slide: Stories.workReview, icon: "review", fill: share(review, all))
            card("Team review", s.reviewTotal, "waiting review", story: "review", slide: 0, icon: "team")
            let open = s.open.isEmpty ? s.mine : s.open
            card("Projects", Set(open.map(\.project)).count, "with open work", story: "projects", slide: 0, icon: "projects")
            let duty = s.people.filter(\.posts)
            if !duty.isEmpty {
                out.append(["label": "Team updates", "value": "\(duty.filter(\.posted).count)/\(duty.count)", "sub": "posted today",
                            "hot": false, "story": "team", "slide": 3, "icon": "people",
                            "fill": share(duty.filter(\.posted).count, duty.count)])
            }
            let week = Date().addingTimeInterval(-7 * 86400)
            card("Shipped", s.ships.filter { ($0.at ?? .distantPast) >= week }.count, "in 7 days", story: "ships", slide: 0, icon: "ships")
        }
        if let l = lists {
            card("Today's List", l.todayOpen, "of \(l.today.count) left", hot: l.late, story: "", icon: "list",
                 fill: share(l.todayOpen, l.today.count))
            card("To-do", l.todosOpen, "open", story: "", icon: "todo")
        }
        return out
    }

    private func rings() -> [[String: Any]] {
        guard let s = stats else { return [] }
        var out: [[String: Any]] = []
        for (id, label) in Stories.all {
            let seen = UserDefaults.standard.string(forKey: "pulse.seen." + id)
            out.append(["id": id, "label": label, "fresh": seen != Stories.mark(id, s)])
        }
        return out
    }
}

struct TodoSheet: View {
    @State var draft: TodoDraft
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    TextField("What to do", text: $draft.title, axis: .vertical)
                        .lineLimit(1...4)
                    Toggle("Due date", isOn: $draft.hasDue.animation())
                    if draft.hasDue {
                        DatePicker("Due", selection: $draft.due, displayedComponents: .date)
                    }
                }
                if let id = draft.todo {
                    Section {
                        Button {
                            PulseStore.shared.tick("todo", id, true)
                            dismiss()
                        } label: {
                            Label("Mark as done", systemImage: "checkmark.circle.fill")
                        }
                    } footer: {
                        Text("Done is how a to-do leaves the list; nothing is deleted.")
                    }
                }
            }
            .paperList()
            .navigationTitle(draft.todo == nil ? "New to-do" : "To-do").v2Bar()
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } }
                ToolbarItem(placement: .confirmationAction) {
                    Button("Save") {
                        PulseStore.shared.save(draft)
                        dismiss()
                    }
                    .disabled(draft.title.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty)
                }
            }
        }
        .presentationDetents([.medium, .large])
    }
}

extension Bridge {
    static var pulse: String { pulseJS.replacingOccurrences(of: "PULSE_CSS", with: pulseCSS) }

    private static let pulseJS = #"""
    (() => {
      const post = m => { try { webkit.messageHandlers.shell.postMessage({ pulse: m }); } catch (_) {} };
      const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
      const PLUS = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
      const SEND = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
      const ICON = {
        work: '<rect x="3.5" y="7.5" width="17" height="12" rx="2.5"/><path d="M9 7.5V5.5h6v2M3.5 12.5h17"/>',
        review: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
        projects: '<path d="M3.5 6.5h6l2 2h9v10h-17z"/>',
        team: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 19.5c.7-3.3 3.1-5 6-5s5.3 1.7 6 5"/><path d="M15.5 5.6a3.2 3.2 0 0 1 0 6M17.5 14.8c1.8.6 3 2.1 3.5 4.7"/>',
        ships: '<path d="M12 3c3 2.2 4.8 5.6 4.8 9.4L15 16H9l-1.8-3.6C7.2 8.6 9 5.2 12 3z"/><circle cx="12" cy="10" r="1.7"/><path d="M9 16l-2.2 4.2L10 19M15 16l2.2 4.2L14 19"/>'
      };
      const svg = p => `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
      const CARD = {
        work: ICON.work, review: ICON.review, team: ICON.team,
        late: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.4 1.6M9.5 2.8h5M18.6 5.6l1.2 1.2"/>',
        hot: '<path d="M12 3.2c.6 3.2 4.8 5.2 4.8 10a4.8 4.8 0 0 1-9.6 0c0-2 .9-3.4 2-4.5.3 1.4 1 2.3 2 2.6-.4-3 .1-5.6.8-8.1z"/>',
        list: '<rect x="4.5" y="3.8" width="15" height="17" rx="3"/><path d="m8.2 9.4 1.4 1.4 2.6-2.6M8.2 15l1.4 1.4 2.6-2.6M14.6 9.6h1.8M14.6 15.2h1.8"/>',
        todo: '<circle cx="12" cy="12" r="8.4"/><path d="m8.4 12.2 2.4 2.4 4.8-4.8"/>'
      };
      let D = null, draft = "", pending = false;

      function row(it, kind) {
        return `<div class="v2-task${it.done ? " done" : ""}${it.late ? " late" : ""}" data-kind="${kind}" data-id="${esc(it.id)}">`
          + `<button type="button" class="v2-check" data-pa="tick" aria-pressed="${!!it.done}" aria-label="${it.done ? "Not done" : "Done"}: ${esc(it.text)}"></button>`
          + `<span${kind === "todo" ? ' data-pa="edit"' : ""}><b>${esc(it.text)}</b>${it.meta ? `<small>${esc(it.meta)}</small>` : ""}</span></div>`;
      }
      function card() {
        if (!D) return '<h2>Today’s List</h2><p class="v2-wait">Loading…</p>';
        if (!D.key) return '<h2>Today’s List</h2><p class="v2-wait">Add your Pulse address and key in Setup: your Today’s List and to-dos show here, the same as on Pulse.</p>'
          + `<button type="button" class="v2-addrow" data-pa="setup"><span class="v2-ck">${PLUS}</span>Open Setup</button>`;
        const L = D.lists;
        if (!L) return `<h2>Today’s List</h2><p class="v2-wait">${esc(D.problem || "Loading…")}</p>`;
        let h = `<h2>Today’s List<span class="v2-pillf${L.late ? " ios-late" : L.posted ? " ios-ok" : ""}">${esc(L.status)}</span></h2>`;
        if (!L.posted && L.carry > 0) h += `<button type="button" class="ios-carry" data-pa="carry">Carry over yesterday’s ${L.carry} open line${L.carry === 1 ? "" : "s"}</button>`;
        h += `<div class="v2-tasks">${L.today.length ? L.today.map(x => row(x, "today")).join("") : '<p class="v2-wait">Nothing on today’s list yet.</p>'}</div>`;
        h += `<form class="v2-say" data-pa="add" autocomplete="off"><input name="text" maxlength="500" placeholder="Add a line to today" aria-label="Add a line to Today’s List" enterkeyhint="send" value="${esc(draft)}"><button type="submit" aria-label="Add">${SEND}</button></form>`;
        const tn = L.todos.filter(x => !x.done).length;
        h += `<h2 class="ios-sub">To-do<span class="v2-pillf">${tn ? tn + " open" : ""}</span></h2>`;
        h += `<div class="v2-tasks">${L.todos.length ? L.todos.map(x => row(x, "todo")).join("") : '<p class="v2-wait">No open to-dos.</p>'}</div>`;
        h += `<button type="button" class="v2-addrow" data-pa="new"><span class="v2-ck">${PLUS}</span>New to-do</button>`;
        h += `<button type="button" class="ios-pnote${D.problem ? " bad" : ""}" data-pa="refresh">${esc(D.problem || ("Synced with Pulse" + (L.at ? " · " + L.at : "")))}</button>`;
        return h;
      }
      const stats = () => {
        const fresh = {};
        ((D && D.stories) || []).forEach(s => { fresh[s.id] = !!s.fresh; });
        const list = (D && D.stats) || [];
        const top = Math.max(1, ...list.map(c => parseInt(c.value, 10) || 0));
        const ring = f => {
          const n = 30, lit = Math.round(Math.max(0, Math.min(1, f)) * n);
          let t = "";
          for (let i = 0; i < n; i++) {
            const a = (i / n) * 2 * Math.PI - Math.PI / 2, x = Math.cos(a), y = Math.sin(a);
            t += `<line x1="${(34 + x * 29.5).toFixed(2)}" y1="${(34 + y * 29.5).toFixed(2)}" x2="${(34 + x * 25).toFixed(2)}" y2="${(34 + y * 25).toFixed(2)}"${i < lit ? ' class="on"' : ""}/>`;
          }
          return `<svg viewBox="0 0 68 68" aria-hidden="true">${t}</svg>`;
        };
        return list.map(c => {
          const f = c.fill != null ? Number(c.fill) : (parseInt(c.value, 10) || 0) / top;
          return `<button type="button" class="ios-tile${c.hot ? " hot" : ""}${c.story && fresh[c.story] ? " new" : ""}" data-pa="stat" data-story="${esc(c.story)}" data-slide="${Number(c.slide) || 0}" data-k="${esc(c.icon)}" aria-label="${esc(c.label)}: ${esc(c.value)}, ${esc(c.sub)}"><span class="ios-tf"><b>${ring(f)}<i>${esc(c.value)}</i></b></span><span class="ios-tl">${esc(c.label)}</span></button>`;
        }).join("");
      };

      function drawCard() {
        const s = document.getElementById("iosPulse");
        if (!s) return;
        const i = s.querySelector("form[data-pa=add] input");
        if (i && document.activeElement === i) { pending = true; return; }
        s.innerHTML = card();
      }
      function drawStats() {
        const r = document.getElementById("iosStats");
        if (!r) return;
        r.innerHTML = stats();
        r.hidden = !r.innerHTML;
      }
      function drawRings() {
        const st = document.getElementById("uiStatus");
        if (!st) return;
        st.querySelectorAll('.ios-story:not([data-story="markets"])').forEach(x => x.remove());
        drawMarkets();
      }
      function drawMarkets() {
        const st = document.getElementById("uiStatus");
        if (!st || !D) return;
        let b = st.querySelector('.ios-story[data-story="markets"]');
        if (!D.markets) { if (b) b.remove(); return; }
        if (!b) {
          b = document.createElement("button");
          b.type = "button";
          b.className = "v2-st ios-story";
          b.dataset.story = "markets";
          b.setAttribute("aria-label", "Markets today");
          b.innerHTML = '<span class="v2-ring"><span class="sv-emblem ios-mkt"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17l5-6 4 3 7-8"/><path d="M15 6h5v5"/></svg></span></span><small>Markets</small>';
          const near = st.querySelector(':scope > [data-id="pulse-team"]') || st.querySelector(":scope > .v2-st");
          if (near) near.after(b); else st.prepend(b);
        }
        b.classList.toggle("new", D.markets === "new");
      }
      function place() {
        const tasks = document.getElementById("uiTasks"), old = tasks && tasks.closest("section");
        if (old && !document.getElementById("iosPulse")) {
          const s = document.createElement("section");
          s.className = "v2-card ios-pulse";
          s.id = "iosPulse";
          old.parentNode.insertBefore(s, old);
          drawCard();
        }
        const st = document.getElementById("uiStatus");
        if (st) {
          let r = document.getElementById("iosStats");
          if (!r) {
            r = document.createElement("div");
            r.id = "iosStats";
            r.className = "ios-stats";
            st.append(r);
            drawStats();
          } else if (r.parentNode !== st || r !== st.lastElementChild) st.append(r);
          drawMarkets();
        }
      }
      window.MooPulse = { set(d) { D = d; drawCard(); drawStats(); drawRings(); } };

      document.addEventListener("click", e => {
        const b = e.target.closest && e.target.closest("[data-pa]");
        if (!b || b.tagName === "FORM" || !b.closest("#iosPulse, #iosStats, #uiStatus")) return;
        const a = b.dataset.pa, r = b.closest("[data-id]");
        if (a === "tick") {
          if (!r) return;
          const on = b.getAttribute("aria-pressed") !== "true";
          b.setAttribute("aria-pressed", String(on));
          r.classList.toggle("done", on);
          post({ act: "tick", kind: r.dataset.kind, id: r.dataset.id, done: on });
        } else if (a === "edit") {
          if (r) post({ act: "edit", id: r.dataset.id });
        } else if (a === "story" || a === "stat") {
          if (b.dataset.story) post({ act: "story", story: b.dataset.story, slide: Number(b.dataset.slide) || 0 });
          else { const p = document.getElementById("iosPulse"); if (p) p.scrollIntoView({ behavior: "smooth", block: "start" }); }
        } else post({ act: a });
      }, true);
      document.addEventListener("submit", e => {
        const f = e.target;
        if (!f.matches || !f.matches("#iosPulse form[data-pa=add]")) return;
        e.preventDefault();
        e.stopPropagation();
        const i = f.querySelector("input"), t = (i.value || "").trim();
        if (!t) return;
        i.value = "";
        draft = "";
        post({ act: "add", text: t });
        i.blur();
      }, true);
      document.addEventListener("input", e => { if (e.target.matches && e.target.matches("#iosPulse form[data-pa=add] input")) draft = e.target.value; }, true);
      document.addEventListener("focusout", e => {
        if (pending && e.target.matches && e.target.matches("#iosPulse form[data-pa=add] input")) { pending = false; setTimeout(drawCard, 0); }
      }, true);

      const boot = () => {
        const st = document.createElement("style");
        st.id = "iosPulseCss";
        st.textContent = `PULSE_CSS`;
        document.head.appendChild(st);
        let queued = false;
        new MutationObserver(() => {
          if (queued) return;
          queued = true;
          requestAnimationFrame(() => { queued = false; place(); });
        }).observe(document.body, { childList: true, subtree: true });
        place();
        post({ act: "hello" });
      };
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
    })();
    """#

    private static let pulseCSS = """
    html.ios-app section.v2-card:has(#uiTasks), html.ios-app #uiPulseNote { display: none !important; }
    html.ios-app .ios-mkt { background: #d9f3e4; color: #0f7d59; }
    html.ios-app .ios-mkt svg { width: 52%; height: 52%; }
    html.v2 .ios-pulse .ios-sub { margin-top: 14px; }
    html.v2 .ios-pulse .v2-pillf.ios-ok { color: var(--gym); }
    html.v2 .ios-pulse .v2-pillf.ios-late { color: #fff; background: #E5484D; }
    html.v2 .ios-pulse .v2-task > span[data-pa] { cursor: pointer; }
    html.v2 .ios-carry { display: block; width: 100%; margin: 6px 0 2px; padding: 11px 14px; border-radius: 999px; background: var(--fill);
      color: var(--ink); font: 650 14.5px/1.3 var(--sans); text-align: center; }
    html.ios-app .ios-carry { color: color-mix(in srgb, var(--ios-accent, #25D366) 72%, var(--ink)); }
    html.v2 .ios-pnote { display: block; width: 100%; margin-top: 4px; padding: 8px 0 0; border-top: 1px solid var(--line); text-align: left;
      font: 500 12px/1.4 var(--sans); color: var(--muted); background: none; }
    html.v2 .ios-pnote.bad { color: var(--warn); }
    html.v2 .ios-stats { display: flex; gap: 12px; overflow-x: auto; margin-top: -2px; padding: 2px 4px 14px; scrollbar-width: none;
      scroll-snap-type: x proximity; }
    html.v2 #uiStatus > .ios-stats { display: contents; }
    html.v2 .ios-tile { order: -1; flex: none; width: 74px; display: grid; justify-items: center; align-content: start; gap: 7px; padding: 0;
      background: none; color: var(--ink); scroll-snap-align: start; -webkit-tap-highlight-color: transparent; }
    html.v2 .ios-tile:active .ios-tf { transform: scale(.93); }
    html.v2 .ios-tf { position: relative; width: 70px; height: 70px; display: grid; transition: transform .15s ease; }
    html.v2 .ios-tile.new .ios-tf::after { content: ""; position: absolute; top: 3px; right: 3px; width: 11px; height: 11px;
      border-radius: 50%; background: var(--ios-accent, #25D366); border: 2.5px solid var(--card, #fff); }
    html.v2 .ios-tf b { position: relative; display: grid; place-items: center; border-radius: 50%; background: var(--soft, #F4F4F6);
      color: var(--ink); }
    html.v2 .ios-tf svg { position: absolute; inset: 0; width: 100%; height: 100%; }
    html.v2 .ios-tf line { stroke: color-mix(in srgb, var(--ink) 13%, transparent); stroke-width: 2.2; stroke-linecap: round; }
    html.v2 .ios-tf line.on { stroke: var(--k-fg, var(--ink)); }
    html.v2 .ios-tf i { position: relative; font: 600 19px/1 var(--sans); font-style: normal; font-variant-numeric: tabular-nums;
      letter-spacing: -0.02em; }
    html.v2 .ios-tile.hot .ios-tf i { color: #E5484D; }
    html.v2 .ios-tl { max-width: 80px; font: 600 12px/1.25 var(--sans); text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    html.v2 .ios-tile[data-k=work] { --k-fg: #4F6BFF; }
    html.v2 .ios-tile[data-k=review] { --k-fg: #F2711C; }
    html.v2 .ios-tile[data-k=late] { --k-fg: #E5484D; }
    html.v2 .ios-tile[data-k=hot] { --k-fg: #F08C00; }
    html.v2 .ios-tile[data-k=team] { --k-fg: #1FA855; }
    html.v2 .ios-tile[data-k=projects] { --k-fg: #0F9DB0; }
    html.v2 .ios-tile[data-k=people] { --k-fg: #5B9A0B; }
    html.v2 .ios-tile[data-k=ships] { --k-fg: #E8365B; }
    html.v2 .ios-tile[data-k=list] { --k-fg: #2F86E0; }
    html.v2 .ios-tile[data-k=todo] { --k-fg: #8E5CF7; }
    html.v2[data-theme=dark] .ios-tf line { stroke: rgba(255, 255, 255, 0.16); }
    @media (prefers-color-scheme: dark) { html.v2:not([data-theme=light]) .ios-tf line { stroke: rgba(255, 255, 255, 0.16); } }
    html.v2[data-theme=dark] .ios-tf line.on { stroke: var(--k-fg); }
    @media (prefers-color-scheme: dark) { html.v2:not([data-theme=light]) .ios-tf line.on { stroke: var(--k-fg); } }
    html.v2 .ios-stats::-webkit-scrollbar { display: none; }
    html.v2 .ios-stats[hidden] { display: none; }
    html.v2 .ios-stat { position: relative; flex: none; min-width: 118px; display: grid; gap: 2px; justify-items: start; text-align: left; padding: 12px 14px;
      border-radius: 20px; background: var(--card); border: 1px solid var(--line); color: var(--ink); scroll-snap-align: start; }
    html.v2 .ios-sic { position: absolute; top: 10px; right: 10px; width: 30px; height: 30px; display: grid; place-items: center; border-radius: 50%;
      background: var(--k-bg, var(--fill)); color: var(--k-fg, var(--muted)); font-style: normal; }
    html.v2 .ios-sic:empty { display: none; }
    html.v2 .ios-sic svg { width: 17px; height: 17px; }
    html.v2 .ios-stat b { padding-right: 30px; }
    html.v2 .ios-stat[data-k=work] { --k-bg: #E3E8FF; --k-fg: #4F6BFF; }
    html.v2 .ios-stat[data-k=review] { --k-bg: #FFE9DB; --k-fg: #F2711C; }
    html.v2 .ios-stat[data-k=late] { --k-bg: #FDE2E3; --k-fg: #E5484D; }
    html.v2 .ios-stat[data-k=hot] { --k-bg: #FFEFD6; --k-fg: #F08C00; }
    html.v2 .ios-stat[data-k=team] { --k-bg: #DCF4E5; --k-fg: #1FA855; }
    html.v2 .ios-stat[data-k=list] { --k-bg: #DDEDFD; --k-fg: #2F86E0; }
    html.v2 .ios-stat[data-k=todo] { --k-bg: #ECE4FF; --k-fg: #8E5CF7; }
    html.v2[data-theme=dark] .ios-sic { background: color-mix(in srgb, var(--k-fg, #888) 22%, #000); }
    @media (prefers-color-scheme: dark) { html.v2:not([data-theme=light]) .ios-sic { background: color-mix(in srgb, var(--k-fg, #888) 22%, #000); } }
    html.v2 .ios-stat b { font: 600 27px/1.05 var(--sans); font-variant-numeric: tabular-nums; }
    html.v2 .ios-stat span { font: 650 13px/1.3 var(--sans); }
    html.v2 .ios-stat small { font: 500 11.5px/1.3 var(--sans); color: var(--muted); white-space: nowrap; }
    html.v2 .ios-stat.hot b { color: #E5484D; }
    html.v2 .ios-sti { color: var(--k-fg); background: var(--k-bg) !important; }
    html.v2 .ios-sti svg { width: 28px; height: 28px; }
    html.v2 .ios-sti[data-k=work] { --k-bg: #E3E8FF; --k-fg: #4F6BFF; }
    html.v2 .ios-sti[data-k=review] { --k-bg: #FFE9DB; --k-fg: #F2711C; }
    html.v2 .ios-sti[data-k=projects] { --k-bg: #D9F3F6; --k-fg: #0F9DB0; }
    html.v2 .ios-sti[data-k=team] { --k-bg: #DCF4E5; --k-fg: #1FA855; }
    html.v2 .ios-sti[data-k=ships] { --k-bg: #FDE1E7; --k-fg: #E8365B; }
    html.v2[data-theme=dark] .ios-sti { background: color-mix(in srgb, var(--k-fg) 24%, #000) !important; }
    @media (prefers-color-scheme: dark) { html.v2:not([data-theme=light]) .ios-sti { background: color-mix(in srgb, var(--k-fg) 24%, #000) !important; } }
    """
}
