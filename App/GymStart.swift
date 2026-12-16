import SwiftUI
import UIKit
import UserNotifications

struct GymGroup: Identifiable, Equatable {
    let id: String
    let name: String
    let muscles: [String]
    let icon: String
}

struct GymLibEx: Identifiable, Equatable {
    let id: String
    let title: String
    let muscle: String
    let muscleName: String
    let equipName: String
    let kind: String
}

struct GymMuscle: Equatable {
    let key: String
    let name: String
}

struct GymLib {
    var items: [GymLibEx] = []
    var muscles: [GymMuscle] = []

    static func parse(_ data: Data) -> GymLib? {
        guard let o = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any],
              let list = o["items"] as? [[String: Any]] else { return nil }
        var lib = GymLib()
        for i in list {
            guard let id = i["id"] as? String, let title = i["title"] as? String else { continue }
            lib.items.append(GymLibEx(id: id, title: title, muscle: i["muscle"] as? String ?? "",
                                      muscleName: i["muscle_name"] as? String ?? "",
                                      equipName: i["equip_name"] as? String ?? "", kind: i["kind"] as? String ?? ""))
        }
        for m in o["muscles"] as? [[String: Any]] ?? [] {
            guard let k = m["key"] as? String else { continue }
            lib.muscles.append(GymMuscle(key: k, name: m["name"] as? String ?? k.capitalized))
        }
        return lib
    }
}

struct GymTab {
    struct Ex { let name: String; let muscle: String; let done: Int; let sets: Int }
    struct Session {
        let id: Int
        let day: String
        let status: String
        let name: String
        let focus: String
        let free: Bool
        let visitStart: String?
        let setsDone: Int
        let setsTotal: Int
        let minutes: Int?
        let exercises: [Ex]
        let summarySets: Int?
        let volume: Int?
        var started: Bool { status == "done" || exercises.contains { $0.done > 0 } }
    }
    struct Part { let slot: String; let name: String; let focus: String; let next: Bool }
    struct Day { let day: String; let state: String; let name: String }
    struct Last { let slot: String; let name: String; let day: String }

    var day = ""
    var session: Session?
    var nextName: String?
    var last: Last?
    var cycle: [Part] = []
    var week: [Day] = []

    var today: Session? {
        guard let s = session, s.day == Board.dayF.string(from: Date()) else { return nil }
        return s
    }

    static func parse(_ data: Data) -> GymTab? {
        guard let o = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any] else { return nil }
        var t = GymTab()
        t.day = text(o["day"])
        if let s = o["session"] as? [String: Any] { t.session = readSession(s) }
        if let n = o["next"] as? [String: Any] { t.nextName = n["name"] as? String }
        if let l = o["last"] as? [String: Any] {
            t.last = Last(slot: text(l["slot"]), name: text(l["name"]), day: text(l["day"]))
        }
        for p in o["cycle"] as? [[String: Any]] ?? [] {
            t.cycle.append(Part(slot: text(p["slot"]), name: text(p["name"]), focus: text(p["focus"]),
                                next: p["next"] as? Bool ?? false))
        }
        for w in o["week"] as? [[String: Any]] ?? [] {
            t.week.append(Day(day: text(w["day"]), state: text(w["state"]), name: text(w["name"])))
        }
        return t
    }

    private static func readSession(_ s: [String: Any]) -> Session? {
        guard let id = int(s["id"]) else { return nil }
        var exs: [Ex] = []
        for e in s["exercises"] as? [[String: Any]] ?? [] {
            let done = (e["done"] as? [Any] ?? []).count
            exs.append(Ex(name: text(e["name"]), muscle: text(e["muscle"]), done: done, sets: int(e["sets"]) ?? 3))
        }
        let visit = s["visit"] as? [String: Any]
        let sum = s["summary"] as? [String: Any]
        return Session(id: id, day: text(s["day"]), status: text(s["status"]), name: text(s["name"]),
                       focus: text(s["focus"]), free: s["free"] as? Bool ?? false, visitStart: visit?["start"] as? String,
                       setsDone: int(s["sets_done"]) ?? 0, setsTotal: int(s["sets_total"]) ?? 0,
                       minutes: int(s["minutes"]), exercises: exs, summarySets: int(sum?["sets"]),
                       volume: int(sum?["volume"]))
    }

    private static func int(_ v: Any?) -> Int? { (v as? NSNumber)?.intValue }
    private static func text(_ v: Any?) -> String { v as? String ?? "" }
}

@MainActor
enum GymStart {
    static let exMax = 20
    static let libKey = "/api/gym/lib"
    private static let visitKey = "moo.gym.arrival"
    private static let fresh: TimeInterval = 3 * 3600
    private static var bgTask: UIBackgroundTaskIdentifier = .invalid

    struct Visit: Codable {
        var at: Date
        var place: String
        var state: String
        var shown: Bool
        var mark: Date
    }

    static var visit: Visit? {
        get { UserDefaults.standard.data(forKey: visitKey).flatMap { try? JSONDecoder().decode(Visit.self, from: $0) } }
        set { UserDefaults.standard.set(newValue.flatMap { try? JSONEncoder().encode($0) }, forKey: visitKey) }
    }

    static var current: Visit? {
        guard let v = visit, Date().timeIntervalSince(v.at) < fresh else { return nil }
        return v
    }

    static func arrived(_ place: String) -> Bool {
        let now = Date()
        if let was = current, was.state != "skipped" || now.timeIntervalSince(was.mark) < 15 * 60 { return false }
        guard MooLink.shared.paired else { return false }
        visit = Visit(at: now, place: place, state: "new", shown: false, mark: now)
        if UIApplication.shared.applicationState == .active {
            present()
        } else {
            notify(place)
        }
        return true
    }

    private static func getIn(at: Date) {
        endTask()
        bgTask = UIApplication.shared.beginBackgroundTask(withName: "moo.gym.in") {
            MainActor.assumeIsolated { GymStart.endTask() }
        }
        let body = (try? JSONSerialization.data(withJSONObject: ["mode": "next", "at": stamp(at)])) ?? Data("{}".utf8)
        Task { @MainActor in
            let got = await MooLink.shared.gymCall("/api/gym/in", post: body)
            if got.code == 200, let d = got.data {
                ApiCache.put(GymAway.tab, d)
            } else if got.away {
                _ = GymStart.offline("/api/gym/in", body)
            }
            NotificationCenter.default.post(name: .mooGym, object: nil)
            GymStart.endTask()
        }
    }

    private static func endTask() {
        guard bgTask != .invalid else { return }
        UIApplication.shared.endBackgroundTask(bgTask)
        bgTask = .invalid
    }

    static func offline(_ path: String, _ body: Data?) -> (Int, Data) {
        let before = Outbox.all().count
        let got = GymAway.answer(path: path, body: body)
        if got.0 == 503, Outbox.all().count == before, Outbox.add(method: "POST", path: path, query: nil, body: body) != nil {
            MooLink.shared.outboxChanged()
            return (202, Data("{}".utf8))
        }
        return got
    }

    private static func notify(_ place: String) {
        let c = UNMutableNotificationContent()
        c.body = "At \(place): pick today's workout"
        c.sound = .default
        c.userInfo = ["gym": "pick"]
        UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: "moo.gym.arrival", content: c, trigger: nil))
    }

    @discardableResult
    static func present() -> Bool {
        let link = MooLink.shared, bar = TabState.shared, pulse = PulseStore.shared
        guard link.paired, !bar.inCall, link.tab != "video" else { return false }
        if var v = current, !v.shown {
            v.shown = true
            visit = v
        }
        if link.tab == "gymstart" { return true }
        if link.tab == "moo" && pulse.story == nil && pulse.editing == nil {
            link.tab = "gymstart"
            return true
        }
        pulse.story = nil
        pulse.editing = nil
        link.tab = "moo"
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: 650_000_000)
            if MooLink.shared.tab == "moo" { MooLink.shared.tab = "gymstart" }
        }
        return true
    }

    static func cameToFront() {
        guard UIApplication.shared.applicationState != .background, let v = current, v.state == "new", !v.shown,
              GymBook.shared.live == nil else { return }
        present()
    }

    static func open() {
        guard MooLink.shared.paired else { return }
        if GymBook.shared.live != nil { MooLink.shared.tab = "gymlive" }
        else if Places.shared.atGym { present() } else { openGymPage() }
    }

    static func inToday() -> Bool {
        guard let kept = ApiCache.get(GymAway.tab), let t = GymTab.parse(kept.0), let s = t.today else { return false }
        return s.visitStart != nil
    }

    static func doneToday() -> Bool {
        guard let kept = ApiCache.get(GymAway.tab), let t = GymTab.parse(kept.0), let s = t.today else { return false }
        return s.status == "done"
    }

    static func openLive() {
        guard MooLink.shared.paired else { return }
        if GymBook.shared.live != nil { MooLink.shared.tab = "gymlive" } else { open() }
    }

    static func startedToday() -> Bool {
        guard let kept = ApiCache.get(GymAway.tab), let t = GymTab.parse(kept.0), let s = t.today else { return false }
        return s.started
    }

    static func openGymPage(full: Bool = false) {
        let link = MooLink.shared, bar = TabState.shared
        bar.pc = false
        bar.money = false
        bar.pulse = false
        link.tab = "moo"
        if bar.tab != "health" {
            bar.tab = "health"
            link.route = "tab:health"
            NotificationCenter.default.post(name: .mooRoute, object: nil)
        }
        withAnimation(.snappy(duration: 0.25)) { bar.gym = true }
    }

    static func settle(_ state: String) {
        guard var v = current else { return }
        v.state = state
        v.shown = true
        v.mark = Date()
        visit = v
    }

    static var arrivalStamp: String? {
        guard let v = current, Calendar.current.isDateInToday(v.at) else { return nil }
        return stamp(v.at)
    }

    static func stamp(_ d: Date) -> String {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd HH:mm:ss"
        return f.string(from: d)
    }

    static func hm(_ d: Date) -> String {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "HH:mm"
        return f.string(from: d)
    }

    static func todayAt(_ clock: String) -> Date? {
        let parts = clock.split(separator: ":").compactMap { Int($0) }
        guard parts.count >= 2 else { return nil }
        return Calendar.current.date(bySettingHour: parts[0], minute: parts[1], second: 0, of: Date())
    }

    static func span(from since: Date, to now: Date) -> String {
        let m = max(0, Int(now.timeIntervalSince(since) / 60))
        if m < 60 { return "\(m) min" }
        return "\(m / 60) h " + String(format: "%02d", m % 60) + " min"
    }

    static func daysBetween(_ a: String, _ b: String) -> Int {
        guard let x = Board.dayF.date(from: a), let y = Board.dayF.date(from: b) else { return 99 }
        return max(0, Calendar.current.dateComponents([.day], from: x, to: y).day ?? 99)
    }

    static func join(_ names: [String]) -> String {
        guard names.count > 1, let tail = names.last else { return names.first ?? "" }
        return names.dropLast().joined(separator: ", ") + " + " + tail
    }

    static func detail(_ data: Data?) -> String? {
        guard let d = data, let o = (try? JSONSerialization.jsonObject(with: d)) as? [String: Any] else { return nil }
        return o["detail"] as? String
    }

    static let known: [GymGroup] = [
        GymGroup(id: "chest", name: "Chest", muscles: ["chest"], icon: "figure.strengthtraining.traditional"),
        GymGroup(id: "back", name: "Back", muscles: ["lats", "traps", "lower_back"], icon: "figure.rower"),
        GymGroup(id: "shoulders", name: "Shoulders", muscles: ["shoulders"], icon: "figure.arms.open"),
        GymGroup(id: "biceps", name: "Biceps", muscles: ["biceps"], icon: "dumbbell.fill"),
        GymGroup(id: "triceps", name: "Triceps", muscles: ["triceps"], icon: "figure.strengthtraining.functional"),
        GymGroup(id: "legs", name: "Legs", muscles: ["quads", "hamstrings", "glutes", "calves"], icon: "figure.step.training"),
        GymGroup(id: "abs", name: "Abs", muscles: ["abs", "obliques"], icon: "figure.core.training"),
    ]

    static func groups(_ muscles: [GymMuscle]) -> [GymGroup] {
        guard !muscles.isEmpty else { return known }
        let have = Set(muscles.map { $0.key })
        var out: [GymGroup] = []
        for g in known {
            let m = g.muscles.filter { have.contains($0) }
            if !m.isEmpty { out.append(GymGroup(id: g.id, name: g.name, muscles: m, icon: g.icon)) }
        }
        let mapped = Set(known.flatMap { $0.muscles })
        for m in muscles where !mapped.contains(m.key) {
            out.append(GymGroup(id: m.key, name: m.name, muscles: [m.key], icon: "figure.mixed.cardio"))
        }
        return out
    }

    static func isKnown(_ id: String) -> Bool { known.contains(where: { $0.id == id }) }

    static let staples: [String: [String]] = [
        "chest": ["0042", "0080", "0056", "0048", "0054", "0055", "0043", "k08", "k07", "0077"],
        "back": ["0087", "k09", "0025", "0026", "k10", "0029", "0099", "0030", "0103", "k11", "0096"],
        "shoulders": ["0004", "k01", "0018", "k02", "k05", "0033", "0032", "k04", "k06", "k03", "0038", "0014", "0017"],
        "biceps": ["0211", "0224", "0227", "0239", "0220", "0212", "0226"],
        "triceps": ["0206", "0183", "0198", "0172", "0205", "0204", "0188", "0210"],
        "legs": ["0122", "0127", "0118", "0117", "0142", "0282", "0121", "k13", "k12", "k14", "0123", "0119", "0109"],
        "abs": ["0288", "k16", "k15", "0021", "0285", "0291", "0113", "0284", "0292", "0293"],
    ]

    static let focusGroup: [String: String] = [
        "chest": "chest", "back": "back", "lats": "back", "traps": "back", "lower back": "back",
        "shoulders": "shoulders", "biceps": "biceps", "triceps": "triceps", "legs": "legs", "quads": "legs",
        "hamstrings": "legs", "glutes": "legs", "calves": "legs", "abs": "abs", "core": "abs", "obliques": "abs",
    ]

    static func focusGroups(_ focus: String) -> [String] {
        var out: [String] = []
        for w in focus.lowercased().split(separator: ",") {
            let word = w.trimmingCharacters(in: .whitespaces)
            if let g = focusGroup[word], !out.contains(g) { out.append(g) }
        }
        return out
    }

    static func mark(_ when: inout [String: String], _ groups: [String], _ day: String) {
        for g in groups where day > (when[g] ?? "") { when[g] = day }
    }

    static func days() -> [String: [String]] {
        UserDefaults.standard.dictionary(forKey: "moo.gym.picks") as? [String: [String]] ?? [:]
    }

    static func lastGroups() -> [String] { UserDefaults.standard.stringArray(forKey: "moo.gym.groups.last") ?? [] }

    static func keptTicks() -> [String: [String]] {
        UserDefaults.standard.dictionary(forKey: "moo.gym.ticks") as? [String: [String]] ?? [:]
    }

    static func remember(_ groups: [String], _ ticks: [String: [String]]) {
        let used = groups.filter { !(ticks[$0] ?? []).isEmpty }
        guard !used.isEmpty else { return }
        let d = UserDefaults.standard
        let today = Board.dayF.string(from: Date())
        let cut = Board.dayF.string(from: Date().addingTimeInterval(-30 * 86_400))
        var byDay = days().filter { $0.key >= cut }
        var had = byDay[today] ?? []
        for g in used where !had.contains(g) { had.append(g) }
        byDay[today] = had
        d.set(byDay, forKey: "moo.gym.picks")
        d.set(used, forKey: "moo.gym.groups.last")
        var all = keptTicks()
        for g in used { all[g] = ticks[g] ?? [] }
        d.set(all, forKey: "moo.gym.ticks")
    }
}

@MainActor
final class GymPicker: ObservableObject {
    @Published private(set) var tab: GymTab?
    @Published private(set) var groups: [GymGroup] = []
    @Published private(set) var lastDays: [String: Int] = [:]
    @Published private(set) var due: String?
    @Published private(set) var picked: [String] = []
    @Published private(set) var ticks: [String: [String]] = [:]
    @Published private(set) var loading = false
    @Published private(set) var away = false
    @Published private(set) var busy = false
    @Published private(set) var step = ""
    @Published private(set) var progress = 0.0
    @Published private(set) var failed: String?
    @Published private(set) var retry = false
    @Published private(set) var note = ""
    let lastGroups: [String]
    private var ordered: [String: [GymLibEx]] = [:]
    private var libFetched = false

    init() {
        lastGroups = GymStart.lastGroups()
        groups = GymStart.groups([])
        if let kept = ApiCache.get(GymAway.tab) { take(kept.0) }
        if let kept = ApiCache.get(GymStart.libKey) { takeLib(kept.0) }
    }

    func load() async {
        loading = true
        let got = await MooLink.shared.gymCall(GymAway.tab, post: nil)
        if got.code == 200, let d = got.data { take(d) }
        away = got.away
        if !libFetched {
            let lib = await MooLink.shared.gymCall(GymStart.libKey, post: nil)
            if lib.code == 200, let d = lib.data {
                libFetched = true
                takeLib(d)
            }
        }
        loading = false
    }

    private func take(_ data: Data) {
        guard let t = GymTab.parse(data) else { return }
        tab = t
        figure()
    }

    private func takeLib(_ data: Data) {
        guard let lib = GymLib.parse(data), !lib.items.isEmpty else { return }
        groups = GymStart.groups(lib.muscles)
        order(lib.items)
        for g in picked { defaults(g) }
        figure()
    }

    private func order(_ items: [GymLibEx]) {
        let kept = GymStart.keptTicks()
        var out: [String: [GymLibEx]] = [:]
        for g in groups {
            let mine = items.filter { g.muscles.contains($0.muscle) }
            var ids: [String] = kept[g.id] ?? []
            let staple = GymStart.staples[g.id] ?? []
            for id in staple where !ids.contains(id) { ids.append(id) }
            var row: [GymLibEx] = []
            for id in ids {
                if let e = mine.first(where: { $0.id == id }), !row.contains(e) { row.append(e) }
            }
            for e in mine where e.kind == "compound" && !row.contains(e) { row.append(e) }
            for e in mine where !row.contains(e) { row.append(e) }
            out[g.id] = row
        }
        ordered = out
    }

    private func figure() {
        var when: [String: String] = [:]
        if let t = tab {
            for w in t.week where w.state == "done" {
                if let p = t.cycle.first(where: { $0.name == w.name }) {
                    GymStart.mark(&when, GymStart.focusGroups(p.focus), w.day)
                }
            }
            if let l = t.last, let p = t.cycle.first(where: { $0.slot == l.slot }) {
                GymStart.mark(&when, GymStart.focusGroups(p.focus), l.day)
            }
            if let s = t.today {
                var gs: [String] = []
                for e in s.exercises where e.done > 0 {
                    if let g = groupOf(e.muscle), !gs.contains(g) { gs.append(g) }
                }
                GymStart.mark(&when, gs, s.day)
            }
        }
        for (day, gs) in GymStart.days() { GymStart.mark(&when, gs, day) }
        let today = Board.dayF.string(from: Date())
        var out: [String: Int] = [:]
        for (g, day) in when { out[g] = GymStart.daysBetween(day, today) }
        lastDays = out
        var best: String?
        var gap = 0
        for g in groups where GymStart.isKnown(g.id) {
            if let n = out[g.id], n > gap {
                gap = n
                best = g.id
            }
        }
        due = best
    }

    private func groupOf(_ muscleName: String) -> String? {
        let key = muscleName.lowercased().replacingOccurrences(of: " ", with: "_")
        for g in groups where g.muscles.contains(key) { return g.id }
        return GymStart.focusGroup[muscleName.lowercased()]
    }

    func toggle(_ g: GymGroup) {
        note = ""
        if let i = picked.firstIndex(of: g.id) {
            picked.remove(at: i)
        } else {
            picked.append(g.id)
            defaults(g.id)
            trim(g.id)
        }
        Haptic.tap()
    }

    func pickLast() {
        note = ""
        picked = picked.filter { lastGroups.contains($0) }
        for id in lastGroups where !picked.contains(id) && groups.contains(where: { $0.id == id }) {
            picked.append(id)
            defaults(id)
            trim(id)
        }
        Haptic.tap()
    }

    func toggleEx(_ gid: String, _ id: String) {
        var mine = ticks[gid] ?? []
        if let i = mine.firstIndex(of: id) {
            mine.remove(at: i)
            note = ""
        } else {
            guard total < GymStart.exMax else {
                note = "A session takes up to \(GymStart.exMax) exercises."
                Haptic.warn()
                return
            }
            mine.append(id)
        }
        ticks[gid] = mine
        Haptic.tap()
    }

    func replace(_ gid: String, _ old: String, with new: String) {
        var mine = ticks[gid] ?? []
        guard let i = mine.firstIndex(of: old), !mine.contains(new) else { return }
        mine[i] = new
        ticks[gid] = mine
        note = ""
        Haptic.tap()
    }

    private func defaults(_ gid: String) {
        guard ticks[gid] == nil else { return }
        let all = list(gid)
        guard !all.isEmpty else { return }
        let have = Set(all.map { $0.id })
        var first = (GymStart.keptTicks()[gid] ?? []).filter { have.contains($0) }
        if first.isEmpty { first = all.prefix(4).map { $0.id } }
        ticks[gid] = first
    }

    private func trim(_ gid: String) {
        let mine = ticks[gid] ?? []
        let room = max(0, GymStart.exMax - (total - mine.count))
        if mine.count > room {
            ticks[gid] = Array(mine.prefix(room))
            note = "A session takes up to \(GymStart.exMax) exercises."
        }
    }

    func isTicked(_ gid: String, _ id: String) -> Bool { (ticks[gid] ?? []).contains(id) }
    func list(_ gid: String) -> [GymLibEx] { ordered[gid] ?? [] }
    func count(_ gid: String) -> Int { (ticks[gid] ?? []).count }

    var total: Int {
        var n = 0
        for g in picked { n += (ticks[g] ?? []).count }
        return n
    }

    func mine(_ gid: String) -> [GymLibEx] {
        let all = list(gid)
        return (ticks[gid] ?? []).compactMap { id in all.first(where: { $0.id == id }) }
    }

    func others(_ gid: String) -> [GymLibEx] {
        let on = Set(ticks[gid] ?? [])
        return list(gid).filter { !on.contains($0.id) }
    }

    func firstNumber(_ gid: String) -> Int {
        var n = 1
        for g in picked {
            if g == gid { break }
            n += mine(g).count
        }
        return n
    }

    var chosen: [GymLibEx] { picked.flatMap { mine($0) } }

    var partNames: [String] { picked.compactMap { id in groups.first(where: { $0.id == id })?.name } }

    var canStart: Bool { !busy && !chosen.isEmpty }

    var startTitle: String {
        var names: [String] = []
        for id in picked {
            if let g = groups.first(where: { $0.id == id }) { names.append(g.name.lowercased()) }
        }
        if names.isEmpty { return "Pick what you're training" }
        return "Start " + GymStart.join(names) + " workout"
    }

    var lastNames: String {
        var names: [String] = []
        for id in lastGroups {
            if let g = groups.first(where: { $0.id == id }) { names.append(g.name) }
        }
        return GymStart.join(names)
    }

    func todayPicks(fallback: String) -> String {
        let ids = GymStart.days()[Board.dayF.string(from: Date())] ?? []
        var names: [String] = []
        for id in ids {
            if let g = groups.first(where: { $0.id == id }) { names.append(g.name) }
        }
        return names.isEmpty ? fallback : GymStart.join(names)
    }

    func lastLine(_ gid: String) -> String {
        guard let n = lastDays[gid] else { return "Not lately" }
        if n == 0 { return "Today" }
        if n == 1 { return "Yesterday" }
        return "\(n) days ago"
    }

    func rest(_ gid: String) -> Double {
        guard let n = lastDays[gid] else { return 1 }
        return min(1, Double(n) / 7)
    }

    func sub(_ gid: String, _ e: GymLibEx) -> String {
        let many = (groups.first(where: { $0.id == gid })?.muscles.count ?? 1) > 1
        if many && !e.muscleName.isEmpty { return e.muscleName + " · " + e.equipName }
        return e.equipName
    }

    var planName: String? {
        guard let t = tab else { return nil }
        let part = t.cycle.first(where: { $0.next })
        if let s = t.today {
            if s.free { return part?.name }
            return s.name
        }
        return t.nextName ?? part?.name
    }

    var lastName: String? { tab?.last?.name }

    var lastWhen: String {
        guard let d = tab?.last?.day, let date = Board.dayF.date(from: d) else { return "Your last session again" }
        let f = DateFormatter()
        f.dateFormat = "EEE d MMM"
        return "Last done " + f.string(from: date)
    }

    var keepCount: Int {
        guard let s = tab?.today, s.free, !s.started else { return 0 }
        return s.exercises.count
    }

    private var herAway: Bool { away || MooLink.shared.status?.on == false }

    func start() async -> Bool {
        let exs = chosen
        guard !busy, !exs.isEmpty else { return false }
        busy = true
        failed = nil
        retry = false
        progress = 0
        step = "Getting you in…"
        defer {
            busy = false
            step = ""
        }
        await MooLink.shared.flush()
        var body: [String: Any] = ["mode": "free"]
        if let at = GymStart.arrivalStamp { body["at"] = at }
        let names = partNames
        if !names.isEmpty {
            body["name"] = GymStart.join(names)
            body["focus"] = names.map { $0.lowercased() }.joined(separator: ", ")
        }
        let got = await call("/api/gym/in", body)
        guard got.code == 200, let d = got.data else {
            fail(why(got, "Couldn't get you in"), retry: true)
            return false
        }
        ApiCache.put(GymAway.tab, d)
        take(d)
        guard let s = tab?.today else {
            fail("Her PC has no session for today.", retry: true)
            return false
        }
        if s.started { return false }
        for (k, e) in exs.enumerated() {
            step = "Adding \(e.title) · \(k + 1) of \(exs.count)"
            progress = Double(k) / Double(exs.count)
            let r = await call("/api/gym/add", ["plan_id": s.id, "lib": e.id])
            guard r.code == 200, let rd = r.data else {
                fail(why(r, "Couldn't add \(e.title)"), retry: true)
                return false
            }
            ApiCache.put(GymAway.tab, rd)
        }
        progress = 1
        GymStart.remember(picked, ticks)
        GymStart.settle("picked")
        Haptic.done()
        return true
    }

    func plan() async -> Bool {
        guard !busy else { return false }
        if herAway { return planAway() }
        busy = true
        failed = nil
        step = "Getting you in…"
        defer {
            busy = false
            step = ""
        }
        await MooLink.shared.flush()
        var body: [String: Any] = ["mode": "next"]
        if let s = tab?.today, s.free, !s.started, let part = tab?.cycle.first(where: { $0.next }) {
            body["mode"] = "part"
            body["slot"] = part.slot
        }
        if let at = GymStart.arrivalStamp { body["at"] = at }
        let got = await call("/api/gym/in", body)
        if got.code == 200, let d = got.data {
            ApiCache.put(GymAway.tab, d)
            GymStart.settle("picked")
            Haptic.done()
            return true
        }
        if got.away { return planAway() }
        fail(why(got, "Couldn't start today's plan"), retry: false)
        return false
    }

    func planAway() -> Bool {
        if let s = tab?.today, s.free {
            fail("Going back to today's plan needs her PC: the open session stays as it is.", retry: false)
            return false
        }
        var body: [String: Any] = ["mode": "next"]
        if let at = GymStart.arrivalStamp { body["at"] = at }
        let data = try? JSONSerialization.data(withJSONObject: body)
        let got = GymStart.offline("/api/gym/in", data)
        if got.0 == 200 || got.0 == 202 {
            GymStart.settle("picked")
            Haptic.done()
            return true
        }
        fail(GymStart.detail(got.1) ?? "Today's plan needs her PC.", retry: false)
        return false
    }

    func repeatLast() async -> Bool {
        guard !busy, !herAway else { return false }
        busy = true
        failed = nil
        step = "Getting you in…"
        defer {
            busy = false
            step = ""
        }
        await MooLink.shared.flush()
        var body: [String: Any] = ["mode": "repeat"]
        if let at = GymStart.arrivalStamp { body["at"] = at }
        let got = await call("/api/gym/in", body)
        guard got.code == 200, let d = got.data else {
            fail(why(got, "Couldn't start your last session"), retry: false)
            return false
        }
        ApiCache.put(GymAway.tab, d)
        GymStart.settle("picked")
        Haptic.done()
        return true
    }

    func skip() async -> Bool {
        guard !busy else { return false }
        let inNow = tab?.today?.visitStart != nil || GymStart.current != nil
        if !inNow {
            GymStart.settle("skipped")
            return true
        }
        if herAway {
            _ = GymStart.offline("/api/gym/out", Data("{}".utf8))
            GymStart.settle("skipped")
            return true
        }
        busy = true
        failed = nil
        step = "Leaving…"
        defer {
            busy = false
            step = ""
        }
        await MooLink.shared.flush()
        let got = await call("/api/gym/out", [:])
        if got.code == 200, let d = got.data {
            ApiCache.put(GymAway.tab, d)
        } else if got.away {
            _ = GymStart.offline("/api/gym/out", Data("{}".utf8))
        } else if got.code != 400 {
            fail(why(got, "Couldn't leave"), retry: false)
            return false
        }
        GymStart.settle("skipped")
        return true
    }

    private func call(_ path: String, _ body: [String: Any]) async -> GymAnswer {
        let data = (try? JSONSerialization.data(withJSONObject: body)) ?? Data("{}".utf8)
        let got = await MooLink.shared.gymCall(path, post: data)
        away = got.away
        return got
    }

    private func fail(_ text: String, retry again: Bool) {
        failed = text
        retry = again
        Haptic.warn()
    }

    private func why(_ got: GymAnswer, _ lead: String) -> String {
        if got.away { return lead + ": her PC is away." }
        if got.code == 0 { return lead + ": her PC didn't answer in time." }
        if let d = GymStart.detail(got.data) { return lead + ": " + d }
        return lead + ": her PC said \(got.code)."
    }
}

struct GymStartView: View {
    @StateObject private var m = GymPicker()
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var look = Look.shared
    @ObservedObject private var bodyStore = BodyStore.shared
    @State private var choosing: ExChoice?

    private var acc: Color { look.accent.color }
    private var away: Bool { m.away || link.status?.on == false }
    private var columns: [GridItem] { [GridItem(.flexible(), spacing: 12), GridItem(.flexible(), spacing: 12)] }

    private var started: GymTab.Session? {
        guard let s = m.tab?.today, s.started else { return nil }
        return s
    }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: PageKit.gap) {
                head
                if let s = started { onNow(s) } else { picker }
            }
            .padding(.horizontal, 16)
            .padding(.top, 10)
            .padding(.bottom, 28)
        }
        .scrollIndicators(.hidden)
        .background(Paper.page)
        .refreshable { await m.load() }
        .safeAreaInset(edge: .bottom) { bottom }
        .mask { UnevenRoundedRectangle(topLeadingRadius: 24, topTrailingRadius: 24, style: .continuous).padding(.bottom, -200) }
        .background(Color.black.ignoresSafeArea())
        .tint(acc)
        .task { await m.load() }
        .task { if bodyStore.loadedAt == nil { await bodyStore.load() } }
        .sheet(item: $choosing) { c in
            ExercisePick(m: m, choice: c)
                .presentationDetents([.medium, .large])
                .presentationDragIndicator(.visible)
        }
        .onReceive(NotificationCenter.default.publisher(for: .mooGym)) { _ in
            Task { await m.load() }
        }
    }

    private func close() { link.tab = "moo" }

    private var place: String {
        if let v = GymStart.current { return v.place }
        if let p = Places.shared.places.first(where: { $0.isGym }) { return p.name }
        return "Gym"
    }

    private var since: Date? {
        if let hm = m.tab?.today?.visitStart, let d = GymStart.todayAt(hm) { return d }
        return GymStart.current?.at
    }

    private var head: some View {
        HStack(alignment: .top, spacing: 12) {
            VStack(alignment: .leading, spacing: 6) {
                MXLabel(text: since == nil ? "Gym" : "At the gym")
                Text(place)
                    .font(.system(size: 30, weight: .semibold, design: .rounded))
                    .lineLimit(2)
                    .minimumScaleFactor(0.7)
                TimelineView(.periodic(from: .now, by: 15)) { ctx in
                    sinceRow(ctx.date)
                }
            }
            Spacer(minLength: 8)
            Button { close() } label: {
                Image(systemName: "xmark")
                    .font(.system(size: 14, weight: .semibold))
                    .foregroundStyle(.secondary)
                    .frame(width: 34, height: 34)
                    .background(Circle().fill(Color(uiColor: .tertiarySystemFill)))
            }
            .buttonStyle(.plain)
            .accessibilityLabel("Close")
        }
    }

    @ViewBuilder private func sinceRow(_ now: Date) -> some View {
        if let s = since {
            HStack(spacing: 8) {
                Text("In since")
                    .font(.system(size: 12, weight: .semibold)).monospacedDigit()
                    .foregroundStyle(.secondary)
                DotDigits(text: GymStart.hm(s), dot: 2.6, gap: 1.2, color: .primary)
                Text("· " + GymStart.span(from: s, to: now))
                    .font(.subheadline.weight(.medium))
                    .foregroundStyle(.secondary)
                    .monospacedDigit()
            }
            .accessibilityElement(children: .combine)
        } else {
            Text("Pick today's workout: Start gets you in.")
                .font(.subheadline)
                .foregroundStyle(.secondary)
        }
    }

    private var picker: some View {
        VStack(alignment: .leading, spacing: PageKit.gap) {
            if away { awayCard }
            if let e = bodyStore.estimate { GoalEstimateCard(e: e) }
            tiles
            ForEach(m.picked, id: \.self) { gid in
                exerciseCard(gid)
            }
            others
        }
    }

    private var tiles: some View {
        PageSection("What are you training?", icon: "figure.strengthtraining.traditional", trailing: {
            if m.loading && m.tab == nil { ProgressView().controlSize(.small) }
        }, content: {
            lastTime
            LazyVGrid(columns: columns, spacing: PageKit.inner) {
                ForEach(m.groups) { g in
                    tile(g)
                }
            }
            if m.picked.isEmpty {
                Text("Pick one or more. Their exercises come up here, the big lifts first.")
                    .font(.footnote)
                    .foregroundStyle(.secondary)
                    .fixedSize(horizontal: false, vertical: true)
                    .padding(.horizontal, 4)
            }
        })
    }

    @ViewBuilder private var lastTime: some View {
        if !m.lastNames.isEmpty && m.picked != m.lastGroups {
            Button {
                withAnimation(.snappy(duration: 0.25)) { m.pickLast() }
            } label: {
                HStack(spacing: 7) {
                    Image(systemName: "arrow.counterclockwise")
                        .font(.system(size: 12, weight: .semibold))
                        .foregroundStyle(acc)
                    Text("Last time: " + m.lastNames)
                        .font(.subheadline.weight(.medium))
                        .foregroundStyle(.primary)
                        .lineLimit(1)
                }
                .padding(.horizontal, 13)
                .padding(.vertical, 8)
                .paperChip()
            }
            .buttonStyle(ToolPress())
        }
    }

    private func tile(_ g: GymGroup) -> some View {
        let on = m.picked.contains(g.id)
        let due = m.due == g.id
        return Button {
            withAnimation(.snappy(duration: 0.22)) { m.toggle(g) }
        } label: {
            VStack(alignment: .leading, spacing: 8) {
                HStack(alignment: .top, spacing: 6) {
                    ArtBody(part: g.id, tint: acc, ink: on ? Color.white : Color.primary, lit: on ? Color.white : nil)
                        .padding(4)
                        .frame(width: 46, height: 46)
                        .background(Circle().fill(on ? acc : acc.opacity(0.14)))
                    Spacer(minLength: 4)
                    if due { dueBadge }
                    Image(systemName: on ? "checkmark.circle.fill" : "circle")
                        .font(.system(size: 20))
                        .foregroundStyle(on ? acc : Color.secondary.opacity(0.35))
                }
                VStack(alignment: .leading, spacing: 2) {
                    Text(g.name).font(.headline).foregroundStyle(.primary).lineLimit(1).minimumScaleFactor(0.8)
                    Text(m.lastLine(g.id)).font(.footnote).foregroundStyle(.secondary).lineLimit(1)
                }
                DotBar(value: m.rest(g.id), count: 7, lit: due ? acc : acc.opacity(0.45), dim: Color.primary.opacity(0.08))
                    .frame(height: 6)
            }
            .padding(14)
            .frame(maxWidth: .infinity, alignment: .leading)
            .modifier(TileFill(on: on, acc: acc))
            .contentShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
        }
        .buttonStyle(ToolPress())
        .accessibilityLabel(tileLabel(g, due: due))
        .accessibilityAddTraits(on ? .isSelected : [])
        .contextMenu { tileMenu(g, on: on) }
    }

    @ViewBuilder private func tileMenu(_ g: GymGroup, on: Bool) -> some View {
        Button {
            withAnimation(.snappy(duration: 0.22)) { m.toggle(g) }
        } label: {
            Label(on ? "Take \(g.name) off today" : "Train \(g.name) today", systemImage: on ? "minus.circle" : "plus.circle")
        }
        if on && !m.others(g.id).isEmpty {
            Button { choosing = ExChoice(gid: g.id, old: nil) } label: {
                Label("Add a \(g.name.lowercased()) exercise", systemImage: "plus")
            }
        }
        if !m.lastNames.isEmpty && m.picked != m.lastGroups {
            Button {
                withAnimation(.snappy(duration: 0.25)) { m.pickLast() }
            } label: {
                Label("Pick last time's: " + m.lastNames, systemImage: "arrow.counterclockwise")
            }
        }
    }

    private func tileLabel(_ g: GymGroup, due: Bool) -> String {
        let base = g.name + ", last trained " + m.lastLine(g.id).lowercased()
        return due ? base + ", due" : base
    }

    private var dueBadge: some View {
        Stamp(text: "Due", color: acc)
            .accessibilityHidden(true)
    }

    @ViewBuilder private func exerciseCard(_ gid: String) -> some View {
        if let g = m.groups.first(where: { $0.id == gid }) {
            let all = m.list(gid)
            let rows = m.mine(gid)
            let first = m.firstNumber(gid)
            PageSection(g.name, icon: "checklist", note: rows.count == 1 ? "1 exercise" : "\(rows.count) exercises") {
                VStack(alignment: .leading, spacing: 8) {
                    if all.isEmpty {
                        Text(away ? "The exercise list comes with her PC." : "Getting the exercises…")
                            .font(.footnote)
                            .foregroundStyle(.secondary)
                            .padding(.vertical, 6)
                            .padding(.horizontal, 6)
                    }
                    ForEach(Array(rows.enumerated()), id: \.element.id) { i, e in
                        exRow(gid, e, number: first + i)
                    }
                    if !m.others(gid).isEmpty {
                        Button {
                            Haptic.tap()
                            choosing = ExChoice(gid: gid, old: nil)
                        } label: {
                            Label("Add exercise", systemImage: "plus")
                                .font(.subheadline.weight(.semibold))
                                .foregroundStyle(acc)
                                .frame(maxWidth: .infinity)
                                .padding(.vertical, 12)
                                .background(RoundedRectangle(cornerRadius: 16, style: .continuous).fill(Paper.card))
                        }
                        .buttonStyle(ToolPress())
                    }
                }
                .padding(8)
                .background(RoundedRectangle(cornerRadius: 22, style: .continuous).fill(Color(uiColor: .secondarySystemBackground)))
            }
        }
    }

    private func exRow(_ gid: String, _ e: GymLibEx, number: Int) -> some View {
        HStack(spacing: 12) {
            Text("\(number)")
                .font(.system(size: 15, weight: .semibold))
                .monospacedDigit()
                .foregroundStyle(Color(uiColor: .systemBackground))
                .frame(width: 30, height: 30)
                .background(RoundedRectangle(cornerRadius: 9, style: .continuous).fill(Color.primary))
            VStack(alignment: .leading, spacing: 2) {
                Text(e.title)
                    .font(.subheadline.weight(.semibold))
                    .foregroundStyle(.primary)
                    .multilineTextAlignment(.leading)
                    .fixedSize(horizontal: false, vertical: true)
                Text(m.sub(gid, e)).font(.caption).foregroundStyle(.secondary)
            }
            Spacer(minLength: 0)
            Button {
                Haptic.tap()
                choosing = ExChoice(gid: gid, old: e.id)
            } label: {
                Image(systemName: "arrow.triangle.2.circlepath")
                    .font(.system(size: 14, weight: .semibold))
                    .foregroundStyle(.secondary)
                    .frame(width: 34, height: 34)
                    .background(Circle().fill(Color(uiColor: .tertiarySystemFill)))
            }
            .buttonStyle(.plain)
            .accessibilityLabel("Replace \(e.title)")
        }
        .padding(.horizontal, 12)
        .padding(.vertical, 10)
        .background(RoundedRectangle(cornerRadius: 16, style: .continuous).fill(Paper.card))
        .contentShape(RoundedRectangle(cornerRadius: 16, style: .continuous))
        .contextMenu {
            Button { choosing = ExChoice(gid: gid, old: e.id) } label: {
                Label("Replace", systemImage: "arrow.triangle.2.circlepath")
            }
            Button(role: .destructive) {
                withAnimation(.snappy(duration: 0.2)) { m.toggleEx(gid, e.id) }
            } label: {
                Label("Take it off today", systemImage: "minus.circle")
            }
        }
    }

    @ViewBuilder private var others: some View {
        let keep = m.keepCount > 0
        let plan = m.planName
        let again = away ? nil : m.lastName
        PageSection("Other ways in", icon: "arrow.triangle.branch") {
          VStack(alignment: .leading, spacing: 0) {
            if keep {
                option("arrow.right.circle", "Go on with today's", "\(m.keepCount) exercises, set up already", top: false) {
                    GymStart.openLive()
                }
            }
            if let p = plan {
                option("calendar", "Today's plan: " + p, away ? "Works on this phone" : "As planned", top: keep) {
                    Task { if await m.plan() { GymStart.openLive() } }
                }
            }
            if let r = again {
                option("arrow.counterclockwise", "Repeat last: " + r, m.lastWhen, top: keep || plan != nil) {
                    Task { if await m.repeatLast() { GymStart.openLive() } }
                }
            }
            option("figure.walk", "Not working out", "Just passing: nothing stays open",
                   top: keep || plan != nil || again != nil) {
                Task { if await m.skip() { close() } }
            }
          }
          .miniCard(14)
        }
    }

    private func option(_ icon: String, _ title: String, _ sub: String, top: Bool,
                        _ act: @escaping () -> Void) -> some View {
        VStack(spacing: 0) {
            if top { Rectangle().fill(Paper.line).frame(height: 1) }
            Button(action: act) {
                HStack(spacing: 12) {
                    Image(systemName: icon)
                        .font(.system(size: 15, weight: .semibold))
                        .foregroundStyle(acc)
                        .frame(width: 34, height: 34)
                        .background(Circle().fill(acc.opacity(0.12)))
                    VStack(alignment: .leading, spacing: 2) {
                        Text(title).font(.subheadline.weight(.semibold)).foregroundStyle(.primary).lineLimit(2)
                        Text(sub).font(.caption).foregroundStyle(.secondary)
                    }
                    Spacer(minLength: 4)
                    Image(systemName: "chevron.right")
                        .font(.system(size: 12, weight: .semibold))
                        .foregroundStyle(.tertiary)
                }
                .padding(.vertical, 11)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .disabled(m.busy)
        }
    }

    private var awayCard: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack(alignment: .center, spacing: 12) {
                Art(kind: .dumbbell, tint: acc).frame(width: 52, height: 52)
                VStack(alignment: .leading, spacing: 3) {
                    Text("Today's plan is ready").font(.headline)    // 0.44: no away line here (the PC tab says it)
                    Text("It works on this phone and reaches Moo by itself. Picking your own exercises comes back when Moo answers.")
                        .font(.footnote).foregroundStyle(.secondary)
                        .fixedSize(horizontal: false, vertical: true)
                }
                Spacer(minLength: 0)
            }
            WideButton(title: "Start today's plan", icon: "calendar") {
                if m.planAway() { GymStart.openLive() }
            }
            PlainWide(title: "Try again", icon: "arrow.clockwise", acc: acc) {
                Task { await m.load() }
            }
        }
        .miniCard()
    }

    private func onNow(_ s: GymTab.Session) -> some View {
        let done = s.status == "done"
        let part = s.setsTotal > 0 ? Double(s.setsDone) / Double(s.setsTotal) : 0
        return PageSection(done ? "Done today" : "On now", icon: done ? "checkmark.seal" : "dumbbell", rule: false) {
            VStack(alignment: .leading, spacing: 12) {
                VStack(alignment: .leading, spacing: 3) {
                    Text(s.free ? m.todayPicks(fallback: s.name) : s.name)
                        .font(.system(size: 26, weight: .semibold, design: .rounded))
                    Text(onNowLine(s)).font(.subheadline).foregroundStyle(.secondary)
                }
                HStack(alignment: .center, spacing: 10) {
                    DotDigits(text: "\(s.setsDone)", dot: 4, gap: 1.8, color: acc)
                    Text(setsLine(s)).font(.subheadline.weight(.medium)).foregroundStyle(.secondary)
                }
                DotMeter(value: done ? 1 : part)
                VStack(spacing: 0) {
                    ForEach(0..<s.exercises.count, id: \.self) { i in
                        exLine(s.exercises[i], top: i > 0)
                    }
                }
            }
            .miniCard()
            WideButton(title: "Open the Gym page", icon: "dumbbell.fill") { GymStart.openGymPage() }
            PlainWide(title: "Close", acc: acc) { close() }
        }
    }

    private func onNowLine(_ s: GymTab.Session) -> String {
        if s.status == "done" {
            var bits: [String] = []
            if let v = s.volume, v > 0 { bits.append("\(v) kg lifted") }
            if let n = s.minutes { bits.append("\(n) min") }
            return bits.isEmpty ? "Today's session is done." : bits.joined(separator: " · ")
        }
        let left = s.exercises.filter { $0.done == 0 }.count
        if left == 0 { return "Every exercise has a set" }
        return left == 1 ? "1 exercise to go" : "\(left) exercises to go"
    }

    private func setsLine(_ s: GymTab.Session) -> String {
        if s.setsTotal > 0 { return "of \(s.setsTotal) sets" }
        return s.setsDone == 1 ? "set" : "sets"
    }

    private func exLine(_ e: GymTab.Ex, top: Bool) -> some View {
        VStack(spacing: 0) {
            if top { Rectangle().fill(Paper.line).frame(height: 1) }
            HStack(spacing: 10) {
                Image(systemName: e.done >= e.sets ? "checkmark.circle.fill" : "circle")
                    .font(.system(size: 15))
                    .foregroundStyle(e.done > 0 ? acc : Color.secondary.opacity(0.4))
                Text(e.name).font(.subheadline).lineLimit(1)
                Spacer(minLength: 8)
                Text("\(e.done)/\(e.sets)")
                    .font(.system(size: 13, weight: .semibold)).monospacedDigit()
                    .foregroundStyle(.secondary)
            }
            .padding(.vertical, 9)
        }
    }

    @ViewBuilder private var bottom: some View {
        if started == nil {
            VStack(alignment: .leading, spacing: 10) {
                if m.busy && !m.step.isEmpty {
                    VStack(alignment: .leading, spacing: 8) {
                        Text(m.step).font(.subheadline.weight(.medium)).lineLimit(1)
                        DotMeter(value: m.progress)
                    }
                } else if let f = m.failed {
                    HStack(alignment: .top, spacing: 8) {
                        Image(systemName: "exclamationmark.circle").foregroundStyle(acc)
                        Text(f).font(.footnote).fixedSize(horizontal: false, vertical: true)
                    }
                } else if !m.note.isEmpty {
                    Text(m.note).font(.footnote).foregroundStyle(.secondary)
                }
                startButton
                if m.retry && m.failed != nil && !m.busy {
                    PlainWide(title: "Open the Gym page", icon: "dumbbell", acc: acc) { GymStart.openGymPage() }
                }
            }
            .padding(.horizontal, 16)
            .padding(.top, 12)
            .padding(.bottom, 8)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(Paper.page)
            .overlay(alignment: .top) { Rectangle().fill(Paper.line).frame(height: 1) }
        }
    }

    private var startLabel: String {
        if m.retry && m.failed != nil { return "Try again" }
        return m.startTitle
    }

    private var startButton: some View {
        let ready = m.canStart && !away
        return Button {
            Task { if await m.start() { GymStart.openLive() } }
        } label: {
            HStack(spacing: 8) {
                Image(systemName: m.retry && m.failed != nil ? "arrow.clockwise" : "play.fill")
                Text(startLabel).lineLimit(1).minimumScaleFactor(0.7)
            }
            .font(.headline)
            .foregroundStyle(Color.white)
            .frame(maxWidth: .infinity, minHeight: 54)
            .padding(.horizontal, 14)
            .background(Capsule().fill(ready ? acc : acc.opacity(0.35)))
        }
        .buttonStyle(ToolPress())
        .disabled(!ready)
        .accessibilityLabel(startLabel)
    }
}

struct ExChoice: Identifiable {
    let gid: String
    let old: String?
    var id: String { gid + "|" + (old ?? "+") }
}

private struct ExercisePick: View {
    @ObservedObject var m: GymPicker
    let choice: ExChoice
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        let name = m.groups.first(where: { $0.id == choice.gid })?.name ?? "Exercises"
        let old = choice.old.flatMap { id in m.list(choice.gid).first(where: { $0.id == id }) }
        NavigationStack {
            List {
                if let o = old {
                    Section("In place of") {
                        Text(o.title).foregroundStyle(.secondary)
                    }
                }
                Section(name) {
                    ForEach(m.others(choice.gid)) { e in
                        Button {
                            if let o = choice.old { m.replace(choice.gid, o, with: e.id) } else { m.toggleEx(choice.gid, e.id) }
                            dismiss()
                        } label: {
                            VStack(alignment: .leading, spacing: 2) {
                                Text(e.title).font(.body.weight(.medium)).foregroundStyle(.primary)
                                Text(m.sub(choice.gid, e)).font(.caption).foregroundStyle(.secondary)
                            }
                        }
                    }
                }
            }
            .navigationTitle(old == nil ? "Add exercise" : "Replace")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarLeading) { Button("Cancel") { dismiss() } }
            }
        }
    }
}

private struct TileFill: ViewModifier {
    let on: Bool
    let acc: Color

    func body(content: Content) -> some View {
        content
            .background(RoundedRectangle(cornerRadius: 18, style: .continuous).fill(on ? acc.opacity(0.12) : Paper.card))
            .overlay(RoundedRectangle(cornerRadius: 18, style: .continuous)
                .strokeBorder(on ? acc : Paper.line, lineWidth: on ? 1.5 : 1))
    }
}

private struct PlainWide: View {
    let title: String
    var icon: String?
    let acc: Color
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: 8) {
                if let icon { Image(systemName: icon) }
                Text(title).lineLimit(1).minimumScaleFactor(0.8)
            }
            .font(.headline)
            .foregroundStyle(acc)
            .frame(maxWidth: .infinity, minHeight: 50)
            .paperChip()
        }
        .buttonStyle(ToolPress())
    }
}
