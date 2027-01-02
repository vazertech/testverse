import Foundation
import SwiftUI

struct BriefDay {
    enum Kind: Equatable { case needs, moved, stuck, decided, risk, said, number, other }

    struct More: Identifiable { let id: Int; let text: String; let at: String; let link: URL? }

    struct Figure {
        let value: Double
        let unit: String
        let was: Double?
        let of: Double?
        let points: [Double]
    }

    struct Card: Identifiable {
        let id: String
        let source: String
        let kind: Kind
        let title: String
        let text: String
        let who: [String]
        let at: String
        let link: URL?
        let more: [More]
        let figure: Figure?
    }

    struct Item: Identifiable { let id: Int; let title: String; let mins: Int; let next: String; let why: String; let link: URL?; let done: Bool }
    struct Slot: Identifiable { let id: Int; let at: String; let mins: Int; let work: String; let items: [Item] }
    struct Source: Identifiable { let id: String; let label: String; let at: String; let ok: Bool; let note: String }

    let day: String
    let made: String
    let name: String
    let opening: String
    let cards: [Card]
    let slots: [Slot]
    let sources: [Source]
    let met: String

    init?(_ j: J) {
        guard let d = j["day"].string, Self.valid(d) else { return nil }
        day = d
        made = j["made"].string ?? ""
        name = Self.words(j["name"])
        met = j["met"].string ?? ""
        opening = Self.words(j["opening"])
        var ids = Set<String>()
        cards = j["cards"].array.enumerated().compactMap { n, c in
            let title = Self.words(c["title"]), text = Self.words(c["text"])
            guard !(title + text).isEmpty else { return nil }
            var id = c["id"].string ?? "card\(n)"
            if !ids.insert(id).inserted { id += "-\(n)" }
            return Card(id: id, source: c["source"].string ?? "", kind: Self.kind(c["kind"].string ?? ""), title: title.isEmpty ? text : title,
                        text: title.isEmpty ? "" : text, who: c["who"].array.compactMap(\.string).filter { !$0.isEmpty }, at: c["at"].string ?? "",
                        link: Self.link(c["link"]),
                        more: c["more"].array.enumerated().compactMap { i, m in
                            let t = Self.words(m["text"])
                            return t.isEmpty ? nil : More(id: i, text: t, at: m["at"].string ?? "", link: Self.link(m["link"]))
                        },
                        figure: c["figure"]["value"].double.map {
                            Figure(value: $0, unit: Self.words(c["figure"]["unit"]), was: c["figure"]["was"].double, of: c["figure"]["of"].double,
                                   points: c["figure"]["points"].array.compactMap(\.double))
                        })
        }
        slots = j["slots"].array.enumerated().map { n, s in
            Slot(id: n, at: s["at"].string ?? "", mins: s["mins"].int ?? 0, work: Self.words(s["work"]),
                 items: s["items"].array.enumerated().compactMap { i, t in
                     let title = Self.words(t["title"])
                     return title.isEmpty ? nil : Item(id: i, title: title, mins: max(t["mins"].int ?? 0, 0), next: Self.words(t["next"]),
                                                       why: Self.words(t["why"]), link: Self.link(t["link"]), done: t["done"].bool ?? false)
                 })
        }
        sources = j["sources"].array.enumerated().compactMap { n, s in
            guard let id = s["id"].string ?? s["label"].string else { return nil }
            return Source(id: id, label: Self.words(s["label"]), at: s["at"].string ?? "", ok: s["ok"].bool ?? true, note: Self.words(s["note"]))
        }
    }

    var order: [Card] { cards.filter { $0.kind == .needs } + cards.filter { $0.kind != .needs } }
    var unread: [Source] { sources.filter { !$0.ok } }

    func source(_ id: String) -> String {
        if let s = sources.first(where: { $0.id == id }), !s.label.isEmpty { return s.label }
        return Self.known[id]?.name ?? id.prefix(1).uppercased() + String(id.dropFirst())
    }

    static let known: [String: (name: String, icon: String)] = [
        "pulse": ("Pulse", "waveform.path.ecg"), "slack": ("Slack", "number"), "mail": ("Mail", "envelope.fill"),
        "code": ("Your sessions", "chevron.left.forwardslash.chevron.right"), "meetings": ("Meetings", "video.fill"),
        "people": ("People", "person.2.fill"), "web": ("Web", "globe")]
    static func icon(_ id: String) -> String { known[id]?.icon ?? "doc.text.fill" }

    static func valid(_ day: String) -> Bool { day.range(of: #"^20[0-9]{2}-[01][0-9]-[0-3][0-9]$"#, options: .regularExpression) != nil }

    private static func words(_ j: J) -> String { (j.string ?? "").trimmingCharacters(in: .whitespacesAndNewlines) }

    private static func link(_ j: J) -> URL? {
        guard let s = j.string, let u = URL(string: s), ["https", "http"].contains(u.scheme?.lowercased() ?? ""), u.host != nil else { return nil }
        return u
    }

    private static func kind(_ k: String) -> Kind {
        switch k {
        case "needs_you": return .needs
        case "moved": return .moved
        case "stuck": return .stuck
        case "decided": return .decided
        case "risk": return .risk
        case "said": return .said
        case "number": return .number
        default: return .other
        }
    }
}

struct BriefIndex {
    struct Row { let day: String; let made: String; let cards: Int; let needs: Int }

    let name: String
    let photo: String
    let rows: [Row]
    var running: Bool
    var away: Bool
    var since: Date?
    let last: Date?
    let next: String

    init(_ j: J) {
        func many(_ x: J) -> Int { x.int ?? x.array.count }
        name = j["name"].string ?? ""
        photo = j["photo"].string ?? ""
        rows = j["days"].array.compactMap { r in
            guard let d = r["day"].string, BriefDay.valid(d) else { return nil }
            return Row(day: d, made: r["made"].string ?? "", cards: many(r["cards"]), needs: many(r["needs_you"]))
        }.sorted { $0.day > $1.day }
        let s = j["state"]
        running = s["running"].bool ?? false
        away = s["away"].bool ?? false
        since = BriefTime.date(s["since"])
        last = BriefTime.date(s["last"])
        next = BriefTime.date(s["next"]).map { BriefTime.clock($0) } ?? ""
    }
}

struct BriefAway: Codable, Equatable {
    var on = false
    var since: Double = 0
    var back = ""
    var waits = false

    var sinceDate: Date? { since > 0 ? Date(timeIntervalSince1970: since) : nil }
}

enum BriefTime {
    private static func form(_ s: String) -> DateFormatter {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = s
        return f
    }
    private static let hm = form("HH:mm")
    private static let plain = ["yyyy-MM-dd'T'HH:mm:ss", "yyyy-MM-dd HH:mm:ss", "yyyy-MM-dd'T'HH:mm", "yyyy-MM-dd HH:mm"].map(form)
    private static let long = form("EEEE d MMMM")
    private static let short = form("EEE")
    private static let iso = ISO8601DateFormatter()
    private static let isoPart: ISO8601DateFormatter = {
        let f = ISO8601DateFormatter()
        f.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
        return f
    }()

    static func date(_ j: J) -> Date? {
        if let n = j.v as? NSNumber, n.doubleValue > 1e9 { return Date(timeIntervalSince1970: n.doubleValue > 1e11 ? n.doubleValue / 1000 : n.doubleValue) }
        guard let s = j.v as? String, !s.isEmpty else { return nil }
        if let d = iso.date(from: s) ?? isoPart.date(from: s) { return d }
        for f in plain { if let d = f.date(from: s) { return d } }
        return today(s)
    }

    static func today(_ clock: String) -> Date? {
        let p = clock.split(separator: ":").compactMap { Int($0) }
        guard p.count >= 2, (0..<24).contains(p[0]), (0..<60).contains(p[1]) else { return nil }
        return Calendar.current.date(bySettingHour: p[0], minute: p[1], second: 0, of: Date())
    }

    static func clock(_ d: Date) -> String { hm.string(from: d) }
    static func clock(_ made: String) -> String { date(J(made)).map { hm.string(from: $0) } ?? "" }
    static func long(_ day: String) -> String { Board.dayF.date(from: day).map { long.string(from: $0) } ?? day }
    static func weekday(_ day: String) -> String { Board.dayF.date(from: day).map { short.string(from: $0) } ?? "" }
    static func number(_ day: String) -> String { String(Int(day.suffix(2)) ?? 0) }

    static func add(_ day: String, _ n: Int) -> String {
        guard let d = Board.dayF.date(from: day), let e = Calendar.current.date(byAdding: .day, value: n, to: d) else { return day }
        return Board.dayF.string(from: e)
    }
}

private enum BriefFiles {
    static let dir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        .appendingPathComponent("Brief", isDirectory: true)

    static func read(_ name: String) -> J? {
        guard let d = try? Data(contentsOf: dir.appendingPathComponent(name)), let o = try? JSONSerialization.jsonObject(with: d) else { return nil }
        return J(o)
    }

    static func write(_ name: String, _ json: [String: Any]) {
        guard let d = try? JSONSerialization.data(withJSONObject: json) else { return }
        let fm = FileManager.default
        if !fm.fileExists(atPath: dir.path) {
            try? fm.createDirectory(at: dir, withIntermediateDirectories: true, attributes: [.protectionKey: FileProtectionType.complete])
            var u = dir
            var v = URLResourceValues()
            v.isExcludedFromBackup = true
            try? u.setResourceValues(v)
        }
        try? d.write(to: dir.appendingPathComponent(name), options: [.atomic, .completeFileProtection])
    }

    static func at(_ name: String) -> Date? {
        (try? FileManager.default.attributesOfItem(atPath: dir.appendingPathComponent(name).path))?[.modificationDate] as? Date
    }

    static func days() -> [String] {
        ((try? FileManager.default.contentsOfDirectory(atPath: dir.path)) ?? [])
            .filter { $0.hasSuffix(".json") }.map { String($0.dropLast(5)) }.filter(BriefDay.valid).sorted(by: >)
    }
}

@MainActor
final class BriefStore: ObservableObject {
    static let shared = BriefStore()

    enum Trouble { case none, off, old }

    @Published private(set) var index: BriefIndex?
    @Published private(set) var days: [String: BriefDay] = [:]
    @Published private(set) var gone: Set<String> = []
    @Published private(set) var marked: Set<String>
    @Published private(set) var away: BriefAway
    @Published private(set) var awaySays = ""
    @Published private(set) var reading = false
    @Published private(set) var trouble = Trouble.none
    @Published private(set) var readAt: Date?
    @Published var ask: String?

    private var ready = false, sending = false, made = false
    private var next = Date.distantPast
    private let keep = UserDefaults.standard

    private init() {
        let keep = UserDefaults.standard
        marked = Set(keep.stringArray(forKey: "brief.marked") ?? [])
        away = keep.data(forKey: "brief.away").flatMap { try? JSONDecoder().decode(BriefAway.self, from: $0) } ?? BriefAway()
    }

    var known: Bool { keep.bool(forKey: "brief.known") }
    var name: String {
        if let own = ChiefName.own { return own }
        let n = index?.name ?? ""
        return n.isEmpty ? days.values.max { $0.day < $1.day }?.name.nilIfEmpty ?? "Your Chief of Staff" : n
    }
    var today: String { max(LifeDay.key(), index?.rows.first?.day ?? "") }
    var newest: String? { max(index?.rows.first?.day ?? "", days.keys.max() ?? "").nilIfEmpty }

    var strip: [String] {
        let first = today
        let oldest = min(index?.rows.last?.day ?? first, days.keys.min() ?? first)
        return (0..<62).map { BriefTime.add(first, -$0) }.enumerated().filter { n, d in n < 7 || d >= oldest }.map(\.element)
    }

    func has(_ day: String) -> Bool { days[day] != nil || index?.rows.contains { $0.day == day } == true }

    func open(_ day: String) -> Int {
        if let d = days[day] { return d.cards.filter { $0.kind == .needs && !marked.contains(day + "/" + $0.id) }.count }
        return index?.rows.first { $0.day == day }?.needs ?? 0
    }

    func load() {
        guard !ready, !made else { return }
        if let j = BriefFiles.read("index.json") {
            index = BriefIndex(j)
            readAt = BriefFiles.at("index.json")
        }
        let here = BriefFiles.days()
        for d in here.prefix(7) { take(d) }
        ready = index != nil || !here.isEmpty || UIApplication.shared.isProtectedDataAvailable
    }

    @discardableResult private func take(_ day: String) -> Bool {
        if days[day] != nil { return true }
        guard let j = BriefFiles.read(day + ".json"), let d = BriefDay(j) else { return false }
        days[day] = d
        return true
    }

    var paired: Bool { made || MooLink.shared.paired }

    func refresh(now: Bool = false) async {
        guard !made else { return }
        load()
        guard MooLink.shared.paired, !reading, now || Date() > next else { return }
        reading = true
        defer { reading = false }
        next = Date().addingTimeInterval(120)
        await sendAway()
        let got = await MooLink.shared.relay("/api/chief/days")
        switch got.code {
        case 200:
            guard let json = got.json else { trouble = .off; return }
            BriefFiles.write("index.json", json)
            let was = index
            index = BriefIndex(J(json))
            readAt = Date()
            trouble = .none
            keep.set(true, forKey: "brief.known")
            settle(was)
        case 404:
            trouble = .old
            return
        default:
            trouble = .off
            return
        }
        for r in (index?.rows ?? []).prefix(7) {
            take(r.day)
            if days[r.day] == nil || days[r.day]?.made != r.made { await fetch(r.day) }
        }
        tell()
    }

    func show(_ day: String) async {
        guard !made else { return }
        load()
        guard !take(day), BriefDay.valid(day), index?.rows.contains(where: { $0.day == day }) == true else { return }
        await fetch(day)
    }

    private func fetch(_ day: String) async {
        let got = await MooLink.shared.relay("/api/chief/day?day=" + day)
        switch got.code {
        case 200:
            guard let json = got.json, let d = BriefDay(J(json)), d.day == day else { return }
            BriefFiles.write(day + ".json", json)
            days[day] = d
            gone.remove(day)
        case 404: gone.insert(day)
        default: if days[day] == nil { trouble = .off }
        }
    }

    private func tell() {
        BriefNote.plan()
        TabState.shared.tellBrief()
    }

    func mark(_ day: String, _ id: String, _ on: Bool) {
        let k = day + "/" + id
        if on { marked.insert(k) } else { marked.remove(k) }
        guard !made else { return }
        keep.set(Array(marked.sorted(by: >).prefix(300)), forKey: "brief.marked")
        tell()
    }

    func setAway(_ on: Bool, back: String = "") {
        let since = on ? (away.on ? away.since : Date().timeIntervalSince1970) : 0
        let new = BriefAway(on: on, since: since, back: on ? back : "", waits: true)
        guard new != away else { return }
        awaySays = ""
        put(new)
        Task { await sendAway() }
    }

    private func put(_ a: BriefAway) {
        away = a
        guard !made else { return }
        keep.set(try? JSONEncoder().encode(a), forKey: "brief.away")
    }

    func sendAway() async {
        guard !sending, !made, away.waits, MooLink.shared.paired else { return }
        sending = true
        defer { sending = false }
        while away.waits {
            if away.on, stale(away) { put(BriefAway()); return }
            let was = away
            let back: Any = was.back.isEmpty ? NSNull() : was.back
            let body: [String: Any] = was.on ? ["away": true, "back": back] : ["away": false]
            let got = await MooLink.shared.relay("/api/chief/away", body)
            if away != was { continue }
            switch got.code {
            case 200:
                var a = was
                a.waits = false
                put(a)
                index?.away = was.on
                index?.running = got.json?["running"] as? Bool ?? false
                index?.since = nil
            case 400..<500:
                put(BriefAway())
                awaySays = got.code == 404 ? "Moo on the PC can't do this yet. It comes with her next update." : "The PC said no to that (\(got.code))."
            default: return
            }
        }
    }

    private func stale(_ a: BriefAway) -> Bool {
        guard let since = a.sinceDate else { return true }
        if let t = BriefTime.today(a.back), t > since, Date() > t { return true }
        return Date().timeIntervalSince(since) > 12 * 3600
    }

    private func settle(_ was: BriefIndex?) {
        guard !away.waits, let i = index, i.away != away.on else { return }
        put(i.away ? BriefAway(on: true, since: (i.since ?? Date()).timeIntervalSince1970, back: "", waits: false) : BriefAway())
    }

    var working: Date? {
        guard let i = index, i.running else { return nil }
        return i.since ?? away.sinceDate ?? Date()
    }

    #if targetEnvironment(simulator)
    func pretend(_ index: BriefIndex?, _ list: [BriefDay], away: BriefAway = BriefAway(), trouble: Trouble = .none, readAt: Date? = nil, marked: Set<String> = []) {
        made = true
        self.index = index
        days = Dictionary(uniqueKeysWithValues: list.map { ($0.day, $0) })
        self.away = away
        self.trouble = trouble
        self.readAt = readAt
        self.marked = marked
    }
    #endif
}

private extension String {
    var nilIfEmpty: String? { isEmpty ? nil : self }
}
