import Foundation

struct WorkItem: Codable, Equatable, Identifiable {
    var id = UUID().uuidString
    var title: String
    var work: String
    var from: String
    var mins: Int?
    var note: String?
    var pin: String?
    var after: String?
    var pulse: String?
    var line: String?
    var done: String?
}

struct WorkSlot: Equatable, Identifiable {
    var day: String
    var key: String
    var at: String
    var mins: Int
    var work: String
    var fixed = false
    var id: String { WorkRule.tag(day, key) }
}

enum WorkRule {
    static let kinds = ["assigned", "team", "focus", "mixed"]
    static let evening = "20:00"
    static let pulse = "pulse"
    static let least = 10
    static let steps = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 75, 90, 105, 120, 150, 180, 210, 240, 300, 360, 480]
    private static let usual = ["assigned": 30, "team": 20, "focus": 60, "mixed": 15]

    static func tag(_ day: String, _ key: String) -> String { day + "|" + key }
    static func day(_ tag: String) -> String { tag.components(separatedBy: "|")[0] }

    static func guess(_ work: String, _ items: [WorkItem]) -> Int {
        let said = items.filter { $0.work == work }.compactMap(\.mins).sorted()
        return said.count >= 3 ? said[said.count / 2] : usual[work] ?? 30
    }
    static func need(_ i: WorkItem, _ items: [WorkItem]) -> Int { i.mins ?? guess(i.work, items) }

    static func about(_ mins: Int) -> String {
        let m = mins < 60 ? mins : (mins + 7) / 15 * 15
        return "about " + Routine.span(m)
    }

    struct Laid: Equatable {
        var each: [String: [String]] = [:]
        var ends: [String: String] = [:]
        var over: [String] = []
    }

    static func lay(_ work: String, _ items: [WorkItem], _ slots: [WorkSlot]) -> Laid {
        let mine = slots.filter { $0.work == work }.sorted { ($0.day, RTime.rel($0.at)) < ($1.day, RTime.rel($1.at)) }
        let here = Set(mine.map(\.id)), order = Dictionary(uniqueKeysWithValues: mine.enumerated().map { ($1.id, $0) })
        var left = items.filter { $0.work == work && $0.done == nil }
        var needs = Dictionary(left.map { ($0.id, need($0, items)) }, uniquingKeysWith: { a, _ in a })
        var out = Laid()
        for (n, s) in mine.enumerated() {
            var room = s.mins - items.filter { $0.done == s.id }.map { need($0, items) }.reduce(0, +), got: [String] = []
            func put(_ i: WorkItem) {
                let has = needs[i.id] ?? 0, take = min(has, max(room, 0))
                got.append(i.id)
                room -= take
                if has - take < 5 { out.ends[i.id] = s.id; left.removeAll { $0.id == i.id } } else { needs[i.id] = has - take }
            }
            for i in left where i.pin == s.id { put(i) }
            for i in left where !got.contains(i.id) && room >= least {
                if let p = i.pin, here.contains(p), (order[p] ?? 0) > n { continue }
                if i.from > s.day || i.after.map({ waits($0, s, n, order) }) == true { continue }
                put(i)
            }
            out.each[s.id] = got
        }
        out.over = left.map(\.id)
        return out
    }

    private static func waits(_ after: String, _ s: WorkSlot, _ n: Int, _ order: [String: Int]) -> Bool {
        if let o = order[after] { return n <= o }
        return s.day < day(after)
    }

    struct Load: Equatable, Identifiable {
        var work: String
        var need: Int
        var have: Int
        var short: Int { max(0, need - have) }
        var spare: Int { max(0, have - need) }
        var id: String { work }
    }
    static func loads(_ need: [String: Int], _ slots: [WorkSlot]) -> [Load] {
        kinds.map { k in Load(work: k, need: need[k] ?? 0, have: slots.filter { $0.work == k }.map(\.mins).reduce(0, +)) }
    }

    struct Turn: Equatable { var slot: String; var from: String; var to: String }

    static func turns(_ need: [String: Int], _ slots: [WorkSlot], most many: Int = 2) -> [Turn] {
        var now = slots, out: [Turn] = []
        for _ in slots where out.count < many {
            let l = loads(need, now)
            guard let to = l.max(by: { $0.short < $1.short }), to.short >= 15 else { break }
            let can = now.filter { s in
                guard !s.fixed, s.work != to.work, !out.contains(where: { $0.slot == s.id }), let from = l.first(where: { $0.work == s.work }) else { return false }
                if s.work == "focus" && now.filter({ $0.work == "focus" }).count < 2 { return false }
                return from.need <= from.have - s.mins
            }
            guard let most = can.compactMap({ s in l.first { $0.work == s.work }?.spare }).max(),
                  let s = can.filter({ s in l.first { $0.work == s.work }?.spare == most }).min(by: { abs($0.mins - to.short) < abs($1.mins - to.short) }),
                  let i = now.firstIndex(of: s) else { break }
            out.append(Turn(slot: s.id, from: s.work, to: to.work))
            now[i].work = to.work
        }
        return out
    }

    static func turned(_ slots: [WorkSlot], _ t: [Turn]) -> [WorkSlot] {
        slots.map { s in var s = s; if let x = t.first(where: { $0.slot == s.id }) { s.work = x.to }; return s }
    }

    static func move(_ tasks: [String: [String]], day: String, said: [String: String]) -> [WorkItem] {
        kinds.flatMap { k in (tasks[k] ?? []).map { t in
            let slot = said.first { $0.value.components(separatedBy: "; ").contains(t) }?.key
            return WorkItem(title: t, work: k, from: day, done: slot.map { tag(day, $0) })
        } }
    }

    static func trim(_ items: [WorkItem], today: String) -> [WorkItem] {
        let old = RTime.add(today, -366)
        return items.filter { i in i.done.map { day($0) >= old } ?? true }
    }
}
