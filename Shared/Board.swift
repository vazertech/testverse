import Foundation
import Security
import WidgetKit

enum MooGroup {
    static let declared = "group.app.moo.phone"

    static let id: String = {
        let names = ((Bundle.main.object(forInfoDictionaryKey: "ALTAppGroups") as? [String]) ?? []) + (MooGroup.provisioned() ?? [])
        return names.first { $0.hasPrefix(MooGroup.declared) } ?? names.first ?? MooGroup.declared
    }()

    static let defaults: UserDefaults? =
        FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: MooGroup.id) == nil
            ? nil : UserDefaults(suiteName: MooGroup.id)

    private static func provisioned() -> [String]? {
        groups(inProfileAt: Bundle.main.url(forResource: "embedded", withExtension: "mobileprovision"))
    }

    static func profile(at url: URL?) -> [String: Any]? {
        guard let url, let raw = try? Data(contentsOf: url) else { return nil }
        let s = String(decoding: raw, as: UTF8.self)
        guard let a = s.range(of: "<?xml"), let b = s.range(of: "</plist>", range: a.upperBound..<s.endIndex) else { return nil }
        return try? PropertyListSerialization.propertyList(from: Data(s[a.lowerBound..<b.upperBound].utf8), format: nil) as? [String: Any]
    }

    static func groups(inProfileAt url: URL?) -> [String]? {
        (profile(at: url)?["Entitlements"] as? [String: Any])?["com.apple.security.application-groups"] as? [String]
    }

    private static let service = "moo.widget"

    static var address: String? { defaults?.string(forKey: "moo.address") }

    static var cookie: String? {
        var q = query()
        q[kSecReturnData as String] = true
        var out: AnyObject?
        guard SecItemCopyMatching(q as CFDictionary, &out) == errSecSuccess, let d = out as? Data else { return nil }
        return String(data: d, encoding: .utf8)
    }

    static func share(address: String?, cookie: String?) {
        guard let g = defaults else { return }
        if g.string(forKey: "moo.address") != address { g.set(address, forKey: "moo.address") }
        guard self.cookie != cookie else { return }
        SecItemDelete(query() as CFDictionary)
        guard let c = cookie else { return }
        var add = query()
        add[kSecValueData as String] = Data(c.utf8)
        add[kSecAttrAccessible as String] = kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
        SecItemAdd(add as CFDictionary, nil)
    }

    private static func query() -> [String: Any] {
        [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service,
         kSecAttrAccount as String: "cookie", kSecAttrAccessGroup as String: id]
    }
}

struct Board: Codable, Equatable {
    struct Line: Codable, Equatable, Hashable { var title: String; var detail: String; var count: Int }

    var day = ""
    var at: Date?
    var tried: Date?
    var why = ""
    var pcOn: Bool?
    var pc = 0.0
    var laptop = 0.0
    var busy = 0.0
    var first: String?
    var last: String?
    var hours: [Double] = []
    var apps: [Line] = []
    var tasksOpen = 0
    var tasksDone = 0
    var tasks: [Line] = []
    var unread = 0
    var chats: [Line] = []
    var todo: Todo?
    var diet: Diet?
    var work: Work?

    struct Work: Codable, Equatable {
        var open = 0
        var progress = 0
        var review = 0
        var top: String?
        var at: Date?
        var other: Int { max(0, open - progress) }

        static func of(_ items: [PulseItem], total: Int, at: Date? = Date()) -> Work {
            var w = Work()
            for i in items {
                if PulseStates.closed(i.state) { continue }
                if PulseStates.review(i.state) {
                    w.review += 1
                    continue
                }
                w.open += 1
                if PulseStates.progress(i.state) { w.progress += 1 }
            }
            w.open += max(0, total - items.count)
            let live = items.filter { PulseStates.open($0.state) }
            w.top = (live.first { PulseStates.progress($0.state) } ?? live.first)?.title
            w.at = at
            return w
        }

        func same(_ o: Work?) -> Bool {
            guard let o else { return false }
            return open == o.open && progress == o.progress && review == o.review && top == o.top
        }
    }

    struct Diet: Codable, Equatable {
        var day = ""
        var kcal: Double?
        var protein: Double?
        var carbs: Double?
        var fat: Double?
        var meals = 0
        var water: Double?
        var kcalGoal: Double?
        var proteinGoal: Double?
        var waterGoal: Double?
        var at: Date?
    }

    struct Todo: Codable, Equatable {
        struct Item: Codable, Equatable, Hashable { var title: String; var due: String?; var done = false }
        var today: [Item] = []
        var todos: [Item] = []
        var todosOpen = 0
        var posted = false
        var late = false
        var due: String?
        var at: Date?

        var todayDone: Int { today.filter(\.done).count }
        var todayOpen: Int { today.count - todayDone }
    }

    var screen: Double { pc + laptop }
    var isEmpty: Bool { at == nil }

    static func span(_ s: Double) -> String {
        let m = Int(s / 60)
        return m >= 60 ? "\(m / 60)h \(m % 60)m" : "\(m)m"
    }

    static func ago(_ d: Date, now: Date = Date()) -> String {
        let s = max(0, now.timeIntervalSince(d))
        if s < 90 { return "just now" }
        if s < 3600 { return "\(Int(s / 60)) min ago" }
        if s < 86_400 { return "\(Int(s / 3600)) h ago" }
        let days = Int(s / 86_400)
        return days == 1 ? "yesterday" : "\(days) days ago"
    }

    private static var store: UserDefaults { MooGroup.defaults ?? .standard }

    static func saved() -> Board {
        store.data(forKey: "moo.board").flatMap { try? JSONDecoder().decode(Board.self, from: $0) } ?? Board()
    }

    func save() { Self.store.set(try? JSONEncoder().encode(self), forKey: "moo.board") }

    static func fetch(origin: String?, cookie: String?) async -> Board {
        async let lists = pulseLists()
        async let mine = pulseWork()
        var b = await fromPC(origin: origin, cookie: cookie)
        if let l = await lists { b.take(pulse: l) }
        if let w = await mine { b.work = w }
        return b
    }

    private static func pulseWork() async -> Work? {
        guard PulseKey.ready, let t = try? await PulseClient.shared.call("pulse_my_work", ["limit": 200]) else { return nil }
        let got = PulseText.items(t)
        return Work.of(got.items, total: got.total)
    }

    private static func pulseLists() async -> PulseLists? {
        guard PulseKey.ready else { return nil }
        return try? await PulseSync.lists()
    }

    private static func fromPC(origin: String?, cookie: String?) async -> Board {
        var b = saved()
        b.tried = Date()
        guard let o = origin, let c = cookie else {
            b.why = MooGroup.defaults == nil && origin == nil ? "the widget can't share with the app" : "this phone isn't paired"
            return b
        }
        async let relay = get(o, c, "/relay/status")
        async let deck = get(o, c, "/api/deck?parts=activity")
        async let chats = get(o, c, "/api/chats")
        async let health = get(o, c, "/api/health")
        async let screen = get(o, c, "/relay/screen?day=" + dayF.string(from: Date()))
        let (r, d, ch, h, sc) = await (relay, deck, chats, health, screen)
        if let s = r.obj { b.pcOn = s["on"] as? Bool }
        let got = [d, ch, sc].filter { $0.obj != nil }
        if got.isEmpty {
            b.why = [d, ch].first { !$0.why.isEmpty }?.why ?? "no answer"
            if r.obj != nil && b.pcOn == false { b.why = "her PC is asleep" }
            return b
        }
        b.why = ""
        b.at = Date()
        let today = dayF.string(from: Date())
        if b.day != today {
            b.pc = 0; b.laptop = 0; b.busy = 0; b.hours = []; b.apps = []; b.first = nil; b.last = nil
            b.diet = nil
        }
        b.day = today
        if let x = ScreenMerge.merge(deck: d.obj, relay: sc.obj) { b.take(deck: x) }
        if let x = ch.obj { b.take(chats: x) }
        if let x = h.obj { b.take(health: x) }
        return b
    }

    private struct Got { var obj: [String: Any]?; var why = "" }

    private static let session: URLSession = {
        let c = URLSessionConfiguration.ephemeral
        c.httpCookieStorage = nil
        c.httpShouldSetCookies = false
        c.requestCachePolicy = .reloadIgnoringLocalCacheData
        c.timeoutIntervalForRequest = 15
        return URLSession(configuration: c)
    }()

    private static func get(_ origin: String, _ cookie: String, _ path: String) async -> Got {
        guard let url = URL(string: origin + path) else { return Got(why: "a bad address") }
        var r = URLRequest(url: url)
        r.setValue("__Host-moo=" + cookie, forHTTPHeaderField: "Cookie")
        do {
            let (data, resp) = try await session.data(for: r)
            let code = (resp as? HTTPURLResponse)?.statusCode ?? 0
            switch code {
            case 200: return Got(obj: (try? JSONSerialization.jsonObject(with: data)) as? [String: Any])
            case 401: return Got(why: "her PC doesn't know this phone: pair again in Setup")
            case 502, 503, 504, 520...530: return Got(why: "her PC is away")
            default: return Got(why: "her PC answered \(code)")
            }
        } catch let e as URLError {
            switch e.code {
            case .notConnectedToInternet, .dataNotAllowed: return Got(why: "no internet")
            case .timedOut: return Got(why: "her PC took too long")
            case .cannotFindHost, .dnsLookupFailed: return Got(why: "the address isn't found")
            case .secureConnectionFailed, .serverCertificateUntrusted, .serverCertificateHasBadDate:
                return Got(why: "a secure connection failed")
            default: return Got(why: "can't reach her PC (\(e.code.rawValue))")
            }
        } catch {
            return Got(why: "can't reach her PC")
        }
    }

    static let dayF: DateFormatter = {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd"
        return f
    }()

    private static func num(_ v: Any?) -> Double { (v as? NSNumber)?.doubleValue ?? 0 }

    private mutating func take(deck: [String: Any]) {
        guard let act = deck["activity"] as? [String: Any] else { return }
        var mins = [Double](repeating: 0, count: 24)
        var use: [String: Double] = [:]
        func add(_ d: [String: Any]) -> Double {
            for h in (d["hours"] as? [[String: Any]]) ?? [] {
                if let i = (h["hour"] as? NSNumber)?.intValue, (0..<24).contains(i) { mins[i] += Self.num(h["active"]) / 60 }
            }
            for a in (d["apps"] as? [[String: Any]]) ?? [] {
                if let n = a["app"] as? String { use[n, default: 0] += Self.num(a["seconds"]) }
            }
            return Self.num(d["active"])
        }
        pc = 0; laptop = 0; busy = 0; first = nil; last = nil
        if let t = act["today"] as? [String: Any], (t["day"] as? String) == day {
            pc = add(t)
            first = t["first"] as? String
            last = t["last"] as? String
        }
        for l in (act["laptops"] as? [[String: Any]]) ?? [] {
            if let t = l["today"] as? [String: Any], (t["day"] as? String) == day { laptop += add(t) }
        }
        hours = mins
        busy = mins.filter { $0 >= 50 }.reduce(0, +) * 60
        apps = use.sorted { $0.value > $1.value }.prefix(4).map {
            Line(title: $0.key, detail: Self.span($0.value), count: Int($0.value))
        }
    }

    private mutating func take(health d: [String: Any]) {
        guard let row = d["row"] as? [String: Any] else { return }
        func n(_ v: Any?) -> Double? { (v as? NSNumber)?.doubleValue }
        let extra = (row["extra"] as? [String: Any]) ?? [:]
        let goal = (d["targets"] as? [String: Any]) ?? [:]
        var x = Diet()
        x.day = (d["day"] as? String) ?? day
        x.kcal = n(row["kcal"])
        x.protein = n(row["protein_g"])
        x.carbs = n(extra["carbs_g"])
        x.fat = n(extra["fat_g"])
        x.meals = Int(n(row["meals"]) ?? 0)
        x.water = n(row["water_l"])
        x.kcalGoal = n(goal["kcal"])
        x.proteinGoal = n(goal["protein_g"])
        x.waterGoal = n(goal["water_l"])
        x.at = Date()
        diet = x
    }

    mutating func take(pulse l: PulseLists) {
        tasksOpen = l.open
        tasksDone = l.today.filter(\.done).count
        let today = l.today.filter { !$0.done }.map { Line(title: $0.text, detail: "Today", count: 0) }
        let todos = l.todos.filter { !$0.done }.map { t -> Line in
            let due = t.due.flatMap { Board.dayF.date(from: $0) }.map { Board.shortDay.string(from: $0) }
            return Line(title: t.text, detail: due ?? "To-do", count: 0)
        }
        tasks = Array((today + todos).prefix(6))
        var t = Todo()
        t.today = l.today.prefix(12).map { Todo.Item(title: $0.text, due: nil, done: $0.done) }
        let open = l.todos.filter { !$0.done }
        t.todos = open.enumerated().sorted { a, b in
            let x = a.element.due ?? "9999", y = b.element.due ?? "9999"
            return x == y ? a.offset < b.offset : x < y
        }.prefix(12).map { Todo.Item(title: $0.element.text, due: $0.element.due) }
        t.todosOpen = open.count
        t.posted = l.posted
        t.late = l.late
        t.due = l.due
        t.at = Date()
        todo = t
    }

    static let shortDay: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "d MMM"
        return f
    }()

    private mutating func take(chats d: [String: Any]) {
        let list = ((d["chats"] as? [[String: Any]]) ?? []).filter { ($0["id"] as? String) != "gmail" }
        let lines = list.map { c -> Line in
            let call = c["last_kind"] as? String == "call"
            let preview = (c["preview"] as? String) ?? ""
            return Line(title: (c["title"] as? String).flatMap { $0.isEmpty ? nil : $0 } ?? "Moo",
                        detail: call ? "Called you" : preview, count: (c["unread"] as? NSNumber)?.intValue ?? 0)
        }
        unread = lines.reduce(0) { $0 + $1.count }
        chats = Array((lines.filter { $0.count > 0 } + lines.filter { $0.count == 0 }).prefix(4))
    }
}

@MainActor
enum WidgetBoard {
    private static var job: Task<Void, Never>?
    private static var lastAt = Date.distantPast
    private static var shared: [String?]?

    static func tick(origin: String?, cookie: String?, force: Bool = false) {
        if shared != [origin, cookie] {
            MooGroup.share(address: origin, cookie: cookie)
            shared = [origin, cookie]
        }
        guard job == nil, force || Date().timeIntervalSince(lastAt) > 300 else { return }
        lastAt = Date()
        job = Task { @MainActor in
            let b = await Board.fetch(origin: origin, cookie: cookie)
            b.save()
            WidgetCenter.shared.reloadAllTimelines()
            NotificationCenter.default.post(name: .mooBoard, object: nil)
            WidgetBoard.job = nil
        }
    }

    static func wait() async { await WidgetBoard.job?.value }
}

struct SlackGlance: Codable, Equatable {
    var on = false
    var unread = 0
    var from: [String: Int]?

    private static var store: UserDefaults { MooGroup.defaults ?? .standard }

    static func saved() -> SlackGlance? {
        store.data(forKey: "moo.slack").flatMap { try? JSONDecoder().decode(SlackGlance.self, from: $0) }
    }

    func publish() {
        guard Self.saved() != self else { return }
        Self.store.set(try? JSONEncoder().encode(self), forKey: "moo.slack")
        WidgetCenter.shared.reloadTimelines(ofKind: "MooStats")
        WidgetCenter.shared.reloadTimelines(ofKind: "MooRing")
    }
}

struct PulseGlance: Codable, Equatable {
    var unread = 0
    var who = ""
    var text = ""
    var key = ""
    var at: Date?
    var from: [String: Int]?
    var handle: String?
    var name: String?
    var projects: [String]?
    var since: [String: Date]?
    var known: [String]?
    var looked: Date?

    private static var store: UserDefaults { MooGroup.defaults ?? .standard }

    static func saved() -> PulseGlance? {
        store.data(forKey: "moo.mentions").flatMap { try? JSONDecoder().decode(PulseGlance.self, from: $0) }
    }

    func publish() {
        guard Self.saved() != self else { return }
        keep()
        WidgetCenter.shared.reloadTimelines(ofKind: "MooStats")
        WidgetCenter.shared.reloadTimelines(ofKind: "MooRing")
    }

    func keep() { Self.store.set(try? JSONEncoder().encode(self), forKey: "moo.mentions") }

    static func look() async {
        guard PulseKey.ready, let was = saved(), let handle = was.handle, !handle.isEmpty, let name = was.name,
              !name.isEmpty, let projects = was.projects, !projects.isEmpty else { return }
        if let t = was.looked, Date().timeIntervalSince(t) < 240 { return }
        let since = was.since ?? [:]
        let start = Date().addingTimeInterval(-86_400)
        let c = PulseClient.shared
        let got = await withTaskGroup(of: (String, String?).self, returning: [(String, String?)].self) { group in
            for p in projects {
                let s = PulseInboxText.iso(since[p] ?? start)
                group.addTask { (p, try? await c.call("pulse_what_changed", ["scope": p, "since": s])) }
            }
            var out: [(String, String?)] = []
            for await r in group { out.append(r) }
            return out
        }
        var g = was
        var known = Set(was.known ?? [])
        var next = since
        var from = was.from ?? [:]
        var added = 0
        for (p, text) in got {
            guard let text else { continue }
            let ch = PulseInboxText.changes(text)
            if let newest = ch.map(\.at).max() { next[p] = newest }
            for e in ch {
                guard e.kind.contains("comment"), !e.kind.hasPrefix("pr."), e.who != name,
                      PulseInboxText.names(e.body, handle) else { continue }
                guard known.insert(PulseInboxText.mid(e.key, e.at, e.who)).inserted else { continue }
                added += 1
                from[e.who, default: 0] += 1
                if g.at.map({ e.at > $0 }) ?? true {
                    g.who = e.who
                    g.text = e.body
                    g.key = e.key
                    g.at = e.at
                }
            }
        }
        guard saved() == was else { return }
        g.since = next
        g.known = Array(known)
        g.looked = Date()
        if added > 0 {
            g.unread += added
            g.from = from
        }
        g.keep()
    }
}

enum LifeDay {
    static let start: TimeInterval = 6 * 3600
    static func key(_ d: Date = Date()) -> String { Board.dayF.string(from: d.addingTimeInterval(-start)) }
    static func isToday(_ d: Date) -> Bool { key(d) == key() }
    static func night(_ d: Date = Date()) -> String {
        Calendar.current.component(.hour, from: d) >= 4 ? Board.dayF.string(from: d) : key(d)
    }
}
