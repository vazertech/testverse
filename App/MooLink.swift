import Foundation
import Security
import UserNotifications

enum Keychain {
    private static let service = "moo.pairing"

    static func get(_ key: String) -> String? {
        let q: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service,
                                kSecAttrAccount as String: key, kSecReturnData as String: true]
        var out: AnyObject?
        guard SecItemCopyMatching(q as CFDictionary, &out) == errSecSuccess, let d = out as? Data else { return nil }
        return String(data: d, encoding: .utf8)
    }

    static func set(_ key: String, _ value: String?) {
        let q: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service,
                                kSecAttrAccount as String: key]
        SecItemDelete(q as CFDictionary)
        guard let v = value else { return }
        var add = q
        add[kSecValueData as String] = Data(v.utf8)
        add[kSecAttrAccessible as String] = kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
        SecItemAdd(add as CFDictionary, nil)
    }
}

struct WakeView: Equatable {
    var line = ""
    var note = ""
    var button = false
}

struct Wake: Decodable, Equatable {
    let at: Double
    let age: Double
    let done: Double
    let sent: String?
}

struct RelayStatus: Decodable, Equatable {
    let on: Bool
    let last_seen: Double?
    let queued: Int?
    let wake: Wake?
}

enum WakeRules {
    static let fresh = 180_000.0, pickup = 45_000.0, noteFor = 600_000.0
    static let why = ["no_keyboard": "its keyboard to her PC isn't on", "no_root": "it has no root for the keyboard",
                      "timeout": "the key press didn't finish"]

    static func view(_ s: RelayStatus) -> WakeView {
        var v = WakeView()
        if s.on { return v }
        let sent = s.wake?.sent ?? ""
        guard let w = s.wake, w.age < fresh else {
            v.button = true
            if let w = s.wake, w.done != 0, sent == "wake", w.age < noteFor, !((s.last_seen ?? 0) > w.at) {
                v.note = "The desk phone pressed a key, but her PC didn't come online. If it's shut down (not asleep), a key can't start it."
            }
            return v
        }
        if w.done == 0 {
            if w.age < pickup { v.line = "waking her PC: asking the desk phone…" } else {
                v.line = "waiting for the desk phone…"
                v.note = "The desk phone hasn't picked up the wake yet. It looks every 15 s while her PC is off; off its cable or out of battery, it can't."
            }
            return v
        }
        if sent == "wake" { v.line = "key pressed: her PC is waking…"; return v }
        if sent == "awake" { v.note = "The desk phone says her PC is already awake: it should be online in a moment."; return v }
        v.button = true
        let reason = sent.hasPrefix("usb_") ? "it isn't connected to her PC by USB (\(sent.dropFirst(4)))"
                                            : (why[sent] ?? "it said \(sent)")
        v.note = "The desk phone couldn't wake her PC: \(reason)."
        return v
    }
}

struct Today: Codable, Equatable {
    struct Use: Codable, Equatable, Hashable {
        let app: String; let seconds: Double
        var parts: [Part]? = nil
        struct Part: Codable, Equatable, Hashable { let name: String; let seconds: Double }

        static func sum(_ all: [Use]) -> [Use] {
            var secs: [String: Double] = [:], within: [String: [String: Double]] = [:]
            for a in all where a.seconds > 0 {
                secs[a.app, default: 0] += a.seconds
                for p in a.parts ?? [] { within[a.app, default: [:]][p.name, default: 0] += p.seconds }
            }
            return secs.map { app, s in
                let p = (within[app] ?? [:]).map { Part(name: $0.key, seconds: $0.value) }.sorted { $0.seconds > $1.seconds }
                return Use(app: app, seconds: s, parts: p.isEmpty ? nil : p)
            }.sorted { $0.seconds > $1.seconds }
        }
    }
    struct Hour: Codable, Equatable, Hashable {
        let hour: Int; let active: Double; let idle: Double
        var busy: Bool { active >= Today.busyFrom }
    }
    static let busyFrom = 3000.0
    let day: String
    let active: Double
    let first: String?
    let last: String?
    let apps: [Use]
    let fetched: Date
    let idle: Double?
    let locked: Double?
    let hours: [Hour]?

    init?(deck: Any, at: Date) {
        guard let d = ((deck as? [String: Any])?["activity"] as? [String: Any])?["today"] as? [String: Any] else { return nil }
        self.init(day: d, at: at)
    }

    init?(day d: [String: Any], at: Date) {
        guard let day = d["day"] as? String else { return nil }
        let num = { (v: Any?) in (v as? NSNumber)?.doubleValue ?? 0 }
        self.day = day
        active = num(d["active"])
        first = d["first"].flatMap { $0 is NSNull ? nil : "\($0)" }
        last = d["last"].flatMap { $0 is NSNull ? nil : "\($0)" }
        apps = ((d["apps"] as? [[String: Any]]) ?? []).compactMap { a in
            guard let n = a["app"] as? String else { return nil }
            let parts = ((a["projects"] as? [[String: Any]]) ?? []).compactMap { p in (p["name"] as? String).map { Use.Part(name: $0, seconds: num(p["seconds"])) } }
            return Use(app: n, seconds: num(a["seconds"]), parts: n == "Claude" && !parts.isEmpty ? parts : nil)
        }
        fetched = at
        idle = num(d["idle"])
        locked = num(d["locked"])
        hours = ((d["hours"] as? [[String: Any]]) ?? []).compactMap { h in
            guard let i = (h["hour"] as? NSNumber)?.intValue else { return nil }
            return Hour(hour: i, active: num(h["active"]), idle: num(h["idle"]) + num(h["locked"]))
        }
    }

    var away: Double { (idle ?? 0) + (locked ?? 0) }
    var busySeconds: Double { (hours ?? []).filter(\.busy).reduce(0) { $0 + $1.active } }

    var busySpans: String {
        var spans: [(Int, Int)] = []
        for h in (hours ?? []).filter(\.busy).map(\.hour).sorted() {
            if let last = spans.last, last.1 == h { spans[spans.count - 1].1 = h + 1 } else { spans.append((h, h + 1)) }
        }
        return spans.map { String(format: "%02d–%02d", $0.0, $0.1) }.joined(separator: " · ")
    }

    static func span(_ s: Double) -> String {
        let m = Int(s / 60)
        return m >= 60 ? "\(m / 60) h \(m % 60) m" : "\(m) m"
    }
}

struct Laptop: Codable, Equatable, Identifiable {
    let id: String
    let name: String
    let today: Today?
    let synced: String?

    static func all(deck: Any, at: Date) -> [Laptop]? {
        guard let list = ((deck as? [String: Any])?["activity"] as? [String: Any])?["laptops"] as? [[String: Any]] else {
            return nil
        }
        return list.compactMap { l in
            guard let id = l["id"] as? String, let name = l["name"] as? String else { return nil }
            return Laptop(id: id, name: name, today: (l["today"] as? [String: Any]).flatMap { Today(day: $0, at: at) },
                          synced: l["synced"] as? String)
        }
    }
}

struct DayRecord: Codable, Equatable {
    let today: Today
    let laptops: [Laptop]
}

struct DayAnswer {
    let record: DayRecord
    let kept: Bool
}

enum DayStore {
    private static var url: URL? {
        guard let dir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask).first else { return nil }
        try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        return dir.appendingPathComponent("moo-days.json")
    }

    static func all() -> [String: DayRecord] {
        guard let u = url, let d = try? Data(contentsOf: u) else { return [:] }
        return (try? JSONDecoder().decode([String: DayRecord].self, from: d)) ?? [:]
    }

    static func get(_ day: String) -> DayRecord? { all()[day] }

    static func keep(_ r: DayRecord) {
        guard let u = url else { return }
        var days = all()
        days[r.today.day] = r
        for old in days.keys.sorted().dropLast(60) { days[old] = nil }
        if let d = try? JSONEncoder().encode(days) { try? d.write(to: u, options: .atomic) }
    }
}

@MainActor
final class MooLink: ObservableObject {
    static let shared = MooLink()

    @Published var address: String = UserDefaults.standard.string(forKey: "moo.address") ?? ""
    @Published var tab = "moo"
    @Published private(set) var paired = Pairing.cookie != nil
    @Published private(set) var status: RelayStatus?
    @Published private(set) var relayNow: Double?
    @Published private(set) var problem = ""
    @Published private(set) var busy = false
    @Published private(set) var waiting = Outbox.all().count
    @Published private(set) var today: Today? = UserDefaults.standard.data(forKey: "moo.today")
        .flatMap { try? JSONDecoder().decode(Today.self, from: $0) }
    @Published private(set) var laptops: [Laptop] = UserDefaults.standard.data(forKey: "moo.laptops")
        .flatMap { try? JSONDecoder().decode([Laptop].self, from: $0) } ?? []
    @Published private(set) var sleepNote = ""

    private var fastUntil = Date.distantPast
    private var followUp: Task<Void, Never>?
    private var ringCheck: Task<Void, Never>?
    private var sleptAt: Double?
    private var relaySkew: Double?
    private var todayAt = Date.distantPast
    #if targetEnvironment(simulator)
    func pretend(_ t: Today?) { today = t; todayAt = Date() }
    #endif
    private var chatsAt = Date.distantPast
    var openChat: String?
    var route: String?
    var runJS: String?

    func switchCall(drive: Bool) {
        runJS = "if (typeof store === 'function') store('moo-call-drive', '\(drive ? "1" : "0")');"
            + " if (typeof openCall === 'function') openCall();"
        tab = "moo"
        NotificationCenter.default.post(name: .mooRunJS, object: nil)
    }
    private var flushing = false
    private var timer: Task<Void, Never>?
    private let session: URLSession = {
        let c = URLSessionConfiguration.ephemeral
        c.httpCookieStorage = nil
        c.httpShouldSetCookies = false
        c.requestCachePolicy = .reloadIgnoringLocalCacheData
        c.timeoutIntervalForRequest = 20
        return URLSession(configuration: c)
    }()

    var origin: String? { Pairing.normalize(address) }
    var view: WakeView { status.map(WakeRules.view) ?? WakeView() }
    var on: Bool { status?.on == true }

    var waitLine: String {
        guard paired, waiting > 0 else { return "" }
        let n = "\(waiting) log\(waiting == 1 ? "" : "s")"
        return on ? "Sending \(n) to Moo…" : n + " on this phone: they go to Moo when she's on"
    }

    func saveAddress() {
        if let o = origin { address = o }
        UserDefaults.standard.set(address, forKey: "moo.address")
    }

    private func request(_ path: String, post body: Data? = nil) -> URLRequest? {
        guard let o = Pairing.origin, let url = URL(string: o + path) else { return nil }
        var r = URLRequest(url: url)
        if let b = body {
            r.httpMethod = "POST"
            r.httpBody = b
            r.setValue("application/json", forHTTPHeaderField: "Content-Type")
        }
        Pairing.sign(&r, post: body != nil)
        return r
    }

    private static func detail(_ data: Data) -> String? {
        ((try? JSONSerialization.jsonObject(with: data)) as? [String: Any])?["detail"] as? String
    }

    func pair(code: String) async {
        saveAddress()
        let clean = code.uppercased().filter { $0.isLetter || $0.isNumber }
        guard origin != nil, let body = try? JSONSerialization.data(withJSONObject: ["code": clean, "name": "iPhone app"]),
              let req = request("/api/login", post: body) else { problem = "Type Moo's address first."; return }
        busy = true
        defer { busy = false }
        do {
            let (data, resp) = try await session.data(for: req)
            guard let http = resp as? HTTPURLResponse else { return }
            Pairing.note(http)
            if http.statusCode == 200, Pairing.cookie != nil {
                paired = true
                problem = ""
                tab = "moo"
                NotificationCenter.default.post(name: .mooPaired, object: nil)
                WidgetBoard.tick(origin: Pairing.origin, cookie: Pairing.cookie, force: true)
                await refresh()
            } else {
                problem = Self.detail(data) ?? "Pairing didn't work (\(http.statusCode))."
            }
        } catch { problem = "Moo can't be reached right now. Her PC must be on to pair." }
    }

    func unpair() {
        Keychain.set("cookie", nil)
        paired = false
        status = nil
        WidgetBoard.tick(origin: Pairing.origin, cookie: nil, force: true)
    }

    var reachLine: String {
        let b = Board.saved()
        let at = b.at.map { "Her PC last answered this phone " + Self.when($0) } ?? "Her PC hasn't answered this phone yet"
        let widget = MooGroup.defaults != nil ? ""
            : " The widget isn't linked: this install has no app group (install Moo.ipa with SideStore and keep its widget)."
        return (b.why.isEmpty ? at + "." : at + " · now: " + b.why + ".") + widget
    }

    static func when(_ d: Date) -> String {
        let f = DateFormatter()
        f.dateFormat = Calendar.current.isDateInToday(d) ? "'at' HH:mm" : "'on' d MMM 'at' HH:mm"
        return f.string(from: d)
    }

    func refresh(wait: Bool = false) async {
        paired = Pairing.cookie != nil
        WidgetBoard.tick(origin: Pairing.origin, cookie: Pairing.cookie)
        guard paired, let req = request("/relay/status") else { return }
        do {
            let (data, resp) = try await session.data(for: req)
            guard let http = resp as? HTTPURLResponse else { return }
            switch http.statusCode {
            case 200:
                var s = try JSONDecoder().decode(RelayStatus.self, from: data)
                if let d = http.value(forHTTPHeaderField: "Date"), let t = Self.httpDate.date(from: d) {
                    relayNow = t.timeIntervalSince1970 * 1000
                    relaySkew = relayNow! - Date().timeIntervalSince1970 * 1000
                }
                if let at = sleptAt {
                    if !s.on || (s.last_seen ?? 0) > at + 15_000 {
                        if s.on { sleptAt = nil; sleepNote = "" }
                    } else {
                        s = RelayStatus(on: false, last_seen: s.last_seen, queued: s.queued, wake: s.wake)
                    }
                }
                if !s.on && sleptAt != nil { sleepNote = "" }
                status = s
                problem = ""
                await Pics.shared.tick()
                if on {
                    if ringCheck == nil {
                        ringCheck = Task { [weak self] in
                            await CallRing.shared.check()
                            self?.ringCheck = nil
                        }
                    }
                    if followUp == nil {
                        followUp = Task { [weak self] in
                            await self?.followUps()
                            self?.followUp = nil
                        }
                    }
                    if wait { await followUp?.value }
                }
            case 401: problem = "The relay doesn't know this phone yet. Open the app once while her PC is on."
            case 404: problem = "Needs the new relay (not deployed yet)."
            default: problem = "The relay answered \(http.statusCode)."
            }
        } catch { problem = "No internet, or the relay can't be reached." }
    }

    private func followUps() async {
        await flush()
        if Date().timeIntervalSince(todayAt) > 60 { await loadToday() }
        if Date().timeIntervalSince(chatsAt) > 60 { await checkChats() }
        await PlannedCalls.sync()
        await Places.shared.sync()
        await HealthSync.shared.sync()
        await BodyStore.shared.sendPending()
        await Pics.shared.ensureKey()
        await BriefStore.shared.refresh()
        await ChiefStore.shared.refresh()
        ChiefFill.run()
        await Faces.sync()
    }

    func wake() async {
        guard let req = request("/relay/wake", post: Data("{}".utf8)) else { return }
        busy = true
        defer { busy = false }
        do {
            let (_, resp) = try await session.data(for: req)
            switch (resp as? HTTPURLResponse)?.statusCode ?? 0 {
            case 200: fastUntil = Date().addingTimeInterval(120)
            case 401: problem = "Open the app once while her PC is on: then this phone can wake it."
            case 404: problem = "Needs the new relay (not deployed yet)."
            case let c: problem = "The relay answered \(c)."
            }
        } catch { problem = "No internet, or the relay can't be reached." }
        await refresh()
    }

    func sleepPC() async {
        guard let req = request("/api/deck/act", post: Data(#"{"id":"pc.sleep"}"#.utf8)) else { return }
        busy = true
        defer { busy = false }
        do {
            let (data, resp) = try await session.data(for: req)
            switch (resp as? HTTPURLResponse)?.statusCode ?? 0 {
            case 200:
                sleepNote = "Her PC is going to sleep."
                fastUntil = Date().addingTimeInterval(120)
                sleptAt = Date().timeIntervalSince1970 * 1000 + (relaySkew ?? 0)
            case 404: sleepNote = Self.detail(data) ?? "The desk deck is off on her PC."
            case let c: sleepNote = Self.detail(data) ?? "Her PC answered \(c)."
            }
        } catch { sleepNote = "Her PC can't be reached." }
        await refresh()
    }

    func placesCall(_ body: Data?) async -> (data: Data?, why: String) {
        guard on else { return (nil, "her PC is off") }
        guard let req = request("/api/places", post: body) else { return (nil, "not paired") }
        guard let got = try? await session.data(for: req), let http = got.1 as? HTTPURLResponse else { return (nil, "no answer") }
        if http.statusCode == 200 { return (got.0, "") }
        return (nil, "Moo said \(http.statusCode)" + (Self.detail(got.0).map { ": " + $0 } ?? ""))
    }

    func pairedPost(_ path: String) async -> Bool {
        guard paired, let req = request(path, post: Data("{}".utf8)),
              let got = try? await session.data(for: req), let code = (got.1 as? HTTPURLResponse)?.statusCode else { return false }
        return (200..<300).contains(code)
    }

    func toolCall(_ path: String, _ body: [String: Any]) async -> [String: Any]? {
        guard on, let data = try? JSONSerialization.data(withJSONObject: body), let req = request(path, post: data),
              let got = try? await session.data(for: req), (got.1 as? HTTPURLResponse)?.statusCode == 200 else { return nil }
        return (try? JSONSerialization.jsonObject(with: got.0)) as? [String: Any]
    }

    func getJSON(_ path: String) async -> [String: Any]? {
        guard paired, let req = request(path), let got = try? await session.data(for: req),
              (got.1 as? HTTPURLResponse)?.statusCode == 200 else { return nil }
        return (try? JSONSerialization.jsonObject(with: got.0)) as? [String: Any]
    }

    func postJSON(_ path: String, _ body: [String: Any]) async -> (code: Int, json: [String: Any]?, why: String) {
        guard on, let data = try? JSONSerialization.data(withJSONObject: body), let req = request(path, post: data),
              let got = try? await session.data(for: req), let http = got.1 as? HTTPURLResponse else { return (0, nil, "") }
        if Load.awayCodes.contains(http.statusCode) { return (0, nil, "") }
        return (http.statusCode, (try? JSONSerialization.jsonObject(with: got.0)) as? [String: Any], Self.detail(got.0) ?? "")
    }

    func relay(_ path: String, _ body: [String: Any]? = nil) async -> (code: Int, json: [String: Any]?) {
        guard paired else { return (0, nil) }
        let data = body.flatMap { try? JSONSerialization.data(withJSONObject: $0) }
        guard body == nil || data != nil, let req = request(path, post: data), let got = try? await session.data(for: req),
              let http = got.1 as? HTTPURLResponse else { return (0, nil) }
        return (http.statusCode, (try? JSONSerialization.jsonObject(with: got.0)) as? [String: Any])
    }

    func picture(_ path: String) async -> (mime: String, data: Data)? {
        guard on, let req = request(path), let got = try? await session.data(for: req), let http = got.1 as? HTTPURLResponse,
              http.statusCode == 200, let mime = http.mimeType, mime.hasPrefix("image/"), !got.0.isEmpty else { return nil }
        return (mime, got.0)
    }

    func healthCall(_ body: Data) async -> Bool {
        guard on, let req = request("/api/health/phone", post: body),
              let got = try? await session.data(for: req) else { return false }
        return (got.1 as? HTTPURLResponse)?.statusCode == 200
    }

    private nonisolated static func fetchJSON(_ s: URLSession, _ req: URLRequest?) async -> [String: Any]? {
        guard let req, let got = try? await s.data(for: req), (got.1 as? HTTPURLResponse)?.statusCode == 200 else { return nil }
        return (try? JSONSerialization.jsonObject(with: got.0)) as? [String: Any]
    }

    func loadToday() async {
        guard let pcReq = request("/api/deck?parts=activity") else { return }
        let relayReq = request("/relay/screen?day=" + Board.dayF.string(from: Date()))
        todayAt = Date()
        let s = session
        async let pc = Self.fetchJSON(s, pcReq)
        async let relay = Self.fetchJSON(s, relayReq)
        guard let obj = ScreenMerge.merge(deck: await pc, relay: await relay) else { return }
        let at = Date()
        if let t = Today(deck: obj, at: at) {
            today = t
            UserDefaults.standard.set(try? JSONEncoder().encode(t), forKey: "moo.today")
        }
        if let l = Laptop.all(deck: obj, at: at) {
            laptops = l
            UserDefaults.standard.set(try? JSONEncoder().encode(l), forKey: "moo.laptops")
        }
        if let t = Today(deck: obj, at: at) {
            DayStore.keep(DayRecord(today: t, laptops: Laptop.all(deck: obj, at: at) ?? []))
        }
    }

    func loadDay(_ day: String) async -> DayAnswer? {
        let s = session
        let pcReq = on ? request("/api/deck?parts=activity&day=" + day) : nil
        let relayReq = request("/relay/screen?day=" + day)
        async let pc = Self.fetchJSON(s, pcReq)
        async let relay = Self.fetchJSON(s, relayReq)
        var deck = await pc
        if let d = deck, Today(deck: d, at: Date())?.day != day { deck = nil }
        if let obj = ScreenMerge.merge(deck: deck, relay: await relay) {
            let at = Date()
            let laps = Laptop.all(deck: obj, at: at) ?? []
            if let t = Today(deck: obj, at: at), t.day == day {
                let r = DayRecord(today: t, laptops: laps)
                DayStore.keep(r)
                return DayAnswer(record: r, kept: false)
            }
            if laps.contains(where: { $0.today?.day == day }),
               let t = DayStore.get(day)?.today ?? Today(day: ["day": day], at: at) {
                return DayAnswer(record: DayRecord(today: t, laptops: laps), kept: true)
            }
        }
        return DayStore.get(day).map { DayAnswer(record: $0, kept: true) }
    }

    func checkChats() async {
        chatsAt = Date()
        guard let req = request("/api/chats"), let got = try? await session.data(for: req),
              (got.1 as? HTTPURLResponse)?.statusCode == 200,
              let obj = try? JSONSerialization.jsonObject(with: got.0) as? [String: Any],
              let list = obj["chats"] as? [[String: Any]] else { return }
        let key = "moo.chats.said"
        let first = UserDefaults.standard.dictionary(forKey: key) == nil
        var said = UserDefaults.standard.dictionary(forKey: key) as? [String: String] ?? [:]
        var total = 0
        let center = UNUserNotificationCenter.current()
        for c in list {
            guard let id = c["id"] as? String, id != "gmail" else { continue }
            let unread = c["unread"] as? Int ?? 0
            total += unread
            let mark = "\(c["count"] as? Int ?? 0).\(c["calls"] as? Int ?? 0)"
            guard unread > 0, c["last_role"] as? String == "assistant", said[id] != mark else { continue }
            said[id] = mark
            if first { continue }
            let n = UNMutableNotificationContent()
            let title = c["title"] as? String ?? ""
            n.title = title.isEmpty ? "Moo" : title
            let preview = c["preview"] as? String ?? ""
            n.body = c["last_kind"] as? String == "call" ? "Called you" : (preview.isEmpty ? "New message" : preview)
            n.sound = .default
            n.threadIdentifier = id
            n.userInfo = ["chat": id]
            try? await center.add(UNNotificationRequest(identifier: "moo.chat.\(id).\(mark)", content: n, trigger: nil))
        }
        UserDefaults.standard.set(said, forKey: key)
        try? await center.setBadgeCount(total + PulseInbox.shared.unread)
    }

    func flush() async {
        guard !flushing, paired else { return }
        flushing = true
        defer { flushing = false; waiting = Outbox.all().count }
        for item in Outbox.all() {
            guard let o = Pairing.origin, let url = URL(string: o + item.path) else { return }
            var r = URLRequest(url: url)
            r.httpMethod = item.method
            r.httpBody = item.body
            r.setValue("application/json", forHTTPHeaderField: "Content-Type")
            r.setValue(item.id, forHTTPHeaderField: "X-Moo-Once")
            Pairing.sign(&r, post: true)
            guard let got = try? await session.data(for: r), let code = (got.1 as? HTTPURLResponse)?.statusCode,
                  !Load.awayCodes.contains(code), code != 401, code != 429, code < 500 else { return }
            Outbox.remove(item.id)
            waiting = Outbox.all().count
        }
    }

    func pcAnswered() { AvatarStore.ahead(); if waiting > 0 { Task { await flush() } } }
    func outboxChanged() { waiting = Outbox.all().count }

    func gymCall(_ path: String, post body: Data?) async -> GymAnswer {
        guard paired, let req = request(path, post: body) else {
            return GymAnswer(code: 401, data: Data(#"{"detail":"This phone isn't paired with Moo yet."}"#.utf8), away: false)
        }
        do {
            let (data, resp) = try await session.data(for: req)
            guard let http = resp as? HTTPURLResponse else { return GymAnswer(code: 0, data: nil, away: false) }
            let type = http.value(forHTTPHeaderField: "Content-Type") ?? ""
            if Load.awayCodes.contains(http.statusCode) && !type.contains("json") {
                return GymAnswer(code: http.statusCode, data: nil, away: true)
            }
            Pairing.note(http)
            pcAnswered()
            if body == nil && http.statusCode == 200 && type.contains("json") { ApiCache.put(path, data) }
            return GymAnswer(code: http.statusCode, data: data, away: false)
        } catch {
            let code = (error as? URLError)?.code ?? .unknown
            return GymAnswer(code: 0, data: nil, away: Load.undeliveredCodes.contains(code))
        }
    }

    func start() {
        timer?.cancel()
        timer = Task { [weak self] in
            while !Task.isCancelled {
                await self?.refresh()
                let fast = (self?.fastUntil ?? .distantPast) > Date()
                try? await Task.sleep(nanoseconds: (fast ? 4 : 15) * 1_000_000_000)
            }
        }
    }

    func stop() { timer?.cancel(); timer = nil }

    var stateLine: String {
        guard let s = status else { return paired ? "checking…" : "not paired" }
        if s.on { return "online" }
        guard let seen = s.last_seen, let now = relayNow else { return "away" }
        return "away · last seen " + Self.ago((now - seen) / 1000)
    }

    static func ago(_ s: Double) -> String {
        if s < 90 { return "just now" }
        if s < 5400 { return "\(Int(s / 60)) min ago" }
        if s < 172_800 { return "\(Int(s / 3600)) h ago" }
        return "\(Int(s / 86400)) days ago"
    }

    static let httpDate: DateFormatter = {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.timeZone = TimeZone(identifier: "GMT")
        f.dateFormat = "EEE, dd MMM yyyy HH:mm:ss zzz"
        return f
    }()
}

struct GymAnswer: Sendable {
    let code: Int
    let data: Data?
    let away: Bool
}

extension Notification.Name {
    static let mooPaired = Notification.Name("moo.paired")
    static let mooOpenChat = Notification.Name("moo.openChat")
    static let mooRoute = Notification.Name("moo.route")
    static let mooRunJS = Notification.Name("moo.runJS")
    static let mooGym = Notification.Name("moo.gym")
}

extension MooLink {
    func askFromShortcut(_ question: String, assets: [Int] = []) async -> String {
        let payload: [String:Any] = ["text":question,"assets":assets]
        guard let data = try? JSONSerialization.data(withJSONObject: payload),
              var req = request("/api/chats/current-main/send", post:data) else { return "Pair your PC first." }
        req.timeoutInterval = 90
        do {
            let (bytes,response) = try await session.bytes(for:req)
            guard (response as? HTTPURLResponse)?.statusCode == 200 else { return "Check the PC connection." }
            for try await line in bytes.lines where line.hasPrefix("data:") {
                guard let item = try? JSONSerialization.jsonObject(with: Data(line.dropFirst(5).utf8)) as? [String:Any] else { continue }
                if item["type"] as? String == "final", let answer = item["text"] as? String { return answer }
            }
        } catch {}
        return "Couldn’t confirm the reply. Check Chats."
    }

    func sendSharedFile(_ data: Data, type: String, caption: String) async -> String {
        guard var req = request("/api/assets", post:data) else { return "Pair your PC first." }
        req.setValue(type, forHTTPHeaderField:"Content-Type")
        guard let (raw,response) = try? await session.data(for:req), (response as? HTTPURLResponse)?.statusCode == 200,
              let item = try? JSONSerialization.jsonObject(with:raw) as? [String:Any],
              let id = item["id"] as? Int else { return "Upload failed. Check the PC connection." }
        return await askFromShortcut(caption,assets:[id])
    }
}

extension MooLink {
    func savePerson(_ name:String,relation:String,words:String,data:Data) async -> Bool {
        guard let info = try? JSONSerialization.data(withJSONObject:["name":name,"relation":relation,"words":words]),
              let header = String(decoding:info,as:UTF8.self).addingPercentEncoding(withAllowedCharacters:.alphanumerics),
              var req = request("/api/people/photo",post:data) else { return false }
        req.setValue("image/jpeg",forHTTPHeaderField:"Content-Type")
        req.setValue(header,forHTTPHeaderField:"X-Person")
        guard let (_,response) = try? await session.data(for:req) else { return false }
        return (response as? HTTPURLResponse)?.statusCode == 200
    }
}
