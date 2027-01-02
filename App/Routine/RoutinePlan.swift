import Foundation

struct RoutineExtra: Codable, Equatable, Hashable, Identifiable {
    var id = "ex-" + UUID().uuidString.prefix(8).lowercased()
    var name: String
    var at: String
    var mins: Int
    var ring = true
    var days: [String] = []
    var only = ""

    func on(_ day: String) -> Bool { only.isEmpty ? days.isEmpty || days.contains(RTime.weekday(day)) : only == day }
}

struct RoutineRinging: Codable, Equatable {
    var secs = 60
    var every = 10
    var times = 3
    var pc = true
}

extension RoutineSettings {
    var ringSet: RoutineRinging { ringing ?? RoutineRinging() }
}

struct RoutinePause: Codable, Equatable {
    var mins: Int
    var at: String
    var left: Int
    var by: String
}

struct RoutineDelay: Codable, Equatable {
    var block: String
    var from: String
    var to: String
    var reason = ""
    var note = ""
    var at = ""
}

struct RoutineRoom: Equatable {
    var at: [String: String] = [:]
    var mins: [String: Int] = [:]
    var pause: [String: RoutinePause] = [:]
    var isEmpty: Bool { at.isEmpty && mins.isEmpty && pause.isEmpty }
}

struct RoutinePlan {
    static let small = 15
    static let minPiece = 10
    static let free: Set<String> = ["brk3", "walk"]
    static let travel: Set<String> = ["go", "back"]

    let day: String
    let type: String
    var settings: RoutineSettings
    var data: RoutineDay
    var gymCancelled = false
    var done: Set<String> = []

    static func isSmall(_ b: RBlock) -> Bool { b.kind == "habit" && b.mins <= small }

    func blocks() -> [RBlock] {
        var list = Routine.template(type, office: settings.office)
        if type == "gym", let gym = list.first(where: { $0.id == "gym" }), isOff(gym) {
            list.removeAll { $0.id == "shake" }
            if let i = list.firstIndex(where: { $0.id == "dinner" }) { list[i].at = "21:00" }
        }
        let every = settings.mins ?? [:], today = data.mins ?? [:]
        for i in list.indices {
            let id = list[i].id
            if let t = settings.times[id] { list[i].at = t }
            if let r = settings.ring[id] { list[i].ring = r }
            if let m = today[id] ?? every[id] { list[i].mins = m }
            if let w = data.works?[id], list[i].kind == "work", w != list[i].work, let name = Routine.workNames[w] {
                list[i].work = w; list[i].title = name; list[i].rate = w == "focus" ? "focus" : ""
            }
            if list[i].work == "focus" { list[i].project = settings.focusProject }
            if let p = data.projects[id] { list[i].project = p }
        }
        if let l = data.late { Routine.lateStart(&list, l, own: Set(today.keys)) }
        if data.shift != 0 { Routine.shift(&list, by: data.shift) }
        for e in settings.extra ?? [] where e.on(day) {
            let early = data.late.map { RTime.rel(e.at) < RTime.rel($0.wake) } ?? false
            list.append(RBlock(id: e.id, at: early ? data.late?.wake ?? e.at : e.at, mins: today[e.id] ?? e.mins, kind: "habit", title: e.name, ring: e.ring))
        }
        for i in list.indices { if let t = data.moves[list[i].id] { list[i].at = t } }
        for (id, p) in data.pauses ?? [:] {
            guard let i = list.firstIndex(where: { $0.id == id }) else { continue }
            if p.left > 0 {
                var rest = list[i]
                rest.id = id + ".2"; rest.title += " (cont.)"; rest.of = id; rest.at = p.at; rest.mins = p.left
                list.append(rest)
            }
            list[i].mins = p.mins
        }
        if type == "sunday" && !data.sunStart.isEmpty {
            let group = Set(list.filter { $0.group == "sun" }.map { $0.id })
            Routine.flow(&list, group: group, from: data.sunStart)
        }
        for e in data.events ?? [] { list.append(RBlock(id: e.id, at: e.at, mins: e.mins, kind: "event", title: e.name)) }
        return list.filter { $0.mins > 0 }.sorted { $0.start < $1.start }
    }

    func covering(_ b: RBlock) -> RoutineEvent? { (data.events ?? []).first { $0.covers.contains(b.key) } }

    func isOff(_ b: RBlock) -> Bool {
        if gymCancelled && b.key == "gym" { return true }
        if b.kind == "event" { return false }
        if covering(b) != nil { return true }
        guard let off = data.off else { return false }
        let from = off.from.isEmpty ? 0 : RTime.rel(off.from)
        return b.start >= from && (!Routine.kept.contains(b.kind) || !off.keep)
    }

    private struct Wall { let from: Int; let to: Int; let night: Bool }

    func room(_ list: [RBlock], for b: RBlock, to: Int, mins: Int, every: Bool) -> RoutineRoom {
        var out = RoutineRoom()
        if b.kind == "habit" && mins <= Self.small { return out }
        let flows = !data.sunStart.isEmpty
        let rest = list.filter { x in
            if x.id == b.id || !x.of.isEmpty || Self.isSmall(x) || Routine.fixed.contains(x.kind) { return false }
            if isOff(x) || (!every && done.contains(x.id)) { return false }
            return !(flows && x.group == "sun")
        }
        let walls = list.filter { Routine.fixed.contains($0.kind) && $0.id != b.id && !isOff($0) }
            .map { Wall(from: $0.start, to: $0.end, night: $0.kind == "wind" || $0.kind == "bed") }
            .sorted { $0.from < $1.from }
        let night = walls.filter { $0.night }.map { $0.from }.min() ?? 1440
        func clear(_ t0: Int) -> Int {
            var t = t0
            for w in walls where w.from <= t && t < w.to { t = w.to }
            return t
        }
        func next(_ t: Int) -> Int {
            let ahead = walls.map { $0.from }.filter { $0 > t }.min() ?? 1440
            return min(ahead, night > t ? night : 1440)
        }
        var cursor = to + mins
        var later = rest.filter { $0.start >= to }
        for x in rest.filter({ $0.start < to && to < $0.end }).sorted(by: { $0.start < $1.start }) {
            let kept = to - x.start
            if Self.travel.contains(x.id) || list.contains(where: { $0.of == x.id }) { continue }
            if x.kind == "brk" || (x.kind == "work" && every) {
                if kept >= 5 { out.mins[x.id] = kept }
            } else if x.kind == "work" && kept < Self.minPiece {
                later.append(x)
            } else if x.kind == "work" {
                let t = clear(cursor)
                let left = t < night ? max(0, min(x.end - to, next(t) - t)) : 0
                out.pause[x.id] = RoutinePause(mins: kept, at: RTime.clock(t), left: left, by: b.id)
                if left > 0 { cursor = t + left }
            }
        }
        later.sort { $0.start < $1.start }
        for (i, x) in later.enumerated() {
            if x.start >= cursor { break }
            let trip = Self.travel.contains(x.id)
            let gives = (x.kind == "work" || x.kind == "brk") && !trip
            var t = clear(cursor), n = x.mins
            if Self.free.contains(x.id) { n = min(n, x.end - t) } else if x.kind == "brk" && gives { n = min(n, max(10, x.end - t)) }
            var low = max(10, (n + 1) / 2)
            if trip { low = n } else if x.kind == "work" { low = Self.small } else if x.kind == "brk" { low = 5 }
            var fits = n > 0 && !(gives && t > cursor)
            var after = 0
            if x.kind == "work" {
                let wall = next(t)
                after = later.dropFirst(i + 1).filter { $0.kind != "work" && $0.kind != "brk" && $0.start < wall }.map { $0.mins }.reduce(0, +)
            }
            while fits && t < night && next(t) - t - after < n {
                let space = next(t) - t - after
                if space >= low { n = space } else if gives { fits = false } else { t = clear(next(t)) }
            }
            if !fits || t >= night || (x.kind == "brk" && n < 5) {
                if !every || x.kind == "brk" { out.mins[x.id] = 0 }
                continue
            }
            out.at[x.id] = RTime.clock(t)
            if n != x.mins { out.mins[x.id] = n }
            cursor = t + n
        }
        return out
    }

    private mutating func keep(_ room: RoutineRoom, every: Bool) {
        if every {
            settings.times.merge(room.at) { $1 }
            settings.mins = (settings.mins ?? [:]).merging(room.mins) { $1 }
            for k in room.at.keys { data.moves[k] = nil }
            for k in room.mins.keys { data.mins?[k] = nil }
        } else {
            data.moves.merge(room.at) { $1 }
            data.mins = (data.mins ?? [:]).merging(room.mins) { $1 }
            data.pauses = (data.pauses ?? [:]).merging(room.pause) { $1 }
        }
    }

    private mutating func unpause(_ id: String) {
        data.pauses = (data.pauses ?? [:]).filter { $0.key != id && $0.value.by != id }
    }

    private mutating func find(_ id: String) -> (list: [RBlock], block: RBlock)? {
        guard blocks().contains(where: { $0.id == id && $0.of.isEmpty }) else { return nil }
        unpause(id)
        let list = blocks()
        guard let b = list.first(where: { $0.id == id && $0.of.isEmpty }) else { return nil }
        return (list, b)
    }

    func preview(_ id: String, at: String, mins: Int, every: Bool) -> RoutineRoom {
        var p = self
        guard let (list, b) = p.find(id), !(b.group == "sun" && !p.data.sunStart.isEmpty) else { return RoutineRoom() }
        return p.room(list, for: b, to: RTime.rel(at), mins: mins, every: every && b.kind != "event")
    }

    @discardableResult
    mutating func move(_ id: String, to at: String, every ask: Bool = false, push: Bool = true) -> Bool {
        guard RTime.mins(at) != nil, let (list, b) = find(id) else { return false }
        data.alarmChanges?[id] = nil
        let to = RTime.rel(at), clock = RTime.clock(to), every = ask && b.kind != "event"
        if b.group == "sun" && !data.sunStart.isEmpty && !every {
            data.sunStart = RTime.clock(max(0, min(1439, RTime.rel(data.sunStart) + to - b.start)))
            return true
        }
        if push { keep(room(list, for: b, to: to, mins: b.mins, every: every), every: every) }
        if b.kind == "event" {
            if let i = data.events?.firstIndex(where: { $0.id == id }) { data.events?[i].at = clock }
        } else if every {
            if let i = settings.extra?.firstIndex(where: { $0.id == id }) { settings.extra?[i].at = clock } else { settings.times[id] = clock }
            data.moves[id] = nil
        } else {
            data.moves[id] = clock
        }
        return true
    }

    @discardableResult
    mutating func length(_ id: String, _ minutes: Int, every ask: Bool = false, push: Bool = true) -> Bool {
        if !ask, let p = data.pauses?[id], p.left > 0, min(minutes, 960) > p.mins,
           let b = blocks().first(where: { $0.id == id && $0.of.isEmpty }) {
            let list = blocks(), from = RTime.rel(p.at), left = min(min(minutes, 960) - p.mins, 1440 - from)
            data.pauses?[id] = RoutinePause(mins: p.mins, at: p.at, left: left, by: p.by)
            data.mins = (data.mins ?? [:]).merging([id: p.mins + left]) { $1 }
            if push { keep(room(list, for: b, to: from, mins: left, every: false), every: false) }
            return true
        }
        guard let (list, b) = find(id) else { return false }
        let every = ask && b.kind != "event", n = max(5, min(minutes, 960, 1440 - b.start))
        if push && !(b.group == "sun" && !data.sunStart.isEmpty) {
            keep(room(list, for: b, to: b.start, mins: n, every: every), every: every)
        }
        if b.kind == "event" {
            if let i = data.events?.firstIndex(where: { $0.id == id }) { data.events?[i].mins = n }
        } else if every {
            if let i = settings.extra?.firstIndex(where: { $0.id == id }) { settings.extra?[i].mins = n } else {
                settings.mins = (settings.mins ?? [:]).merging([id: n]) { $1 }
            }
            data.mins?[id] = nil
        } else {
            data.mins = (data.mins ?? [:]).merging([id: n]) { $1 }
        }
        return true
    }

    @discardableResult
    mutating func delay(_ id: String, to at: String, reason: String, note: String, now: String) -> Bool {
        guard let b = blocks().first(where: { $0.id == id && $0.of.isEmpty }), at == b.at || move(id, to: at) else { return false }
        let row = RoutineDelay(block: id, from: b.at, to: at, reason: reason, note: note, at: now)
        data.delays = Array((data.delays ?? []).suffix(49)) + [row]
        return true
    }

    @discardableResult
    mutating func onTime(_ id: String, at: String) -> Bool {
        let was = data.delays ?? []
        let left = was.filter { $0.block != id || RTime.rel(at) > RTime.rel($0.from) + Routine.onTime }
        guard left.count != was.count else { return false }
        data.delays = left
        return true
    }

    mutating func setExtra(_ e: RoutineExtra, push: Bool = true) {
        settings.extra = (settings.extra ?? []).filter { $0.id != e.id } + [e]
        data.moves[e.id] = nil
        data.mins?[e.id] = nil
        unpause(e.id)
        let list = blocks(), every = e.only.isEmpty && e.days.isEmpty
        guard push, let b = list.first(where: { $0.id == e.id }) else { return }
        keep(room(list, for: b, to: b.start, mins: e.mins, every: every), every: every)
    }

    mutating func removeExtra(_ id: String) {
        settings.extra = (settings.extra ?? []).filter { $0.id != id }
        unpause(id)
    }

    func lateWake(bed: String) -> RoutineLate? {
        guard let m = RTime.mins(bed), data.moves["wake"] == nil else { return nil }
        var p = self
        p.data.late = nil
        let list = p.blocks()
        guard let wake = list.first(where: { $0.id == "wake" }) else { return nil }
        let up = (m >= RTime.dayStart ? m - 1440 : m) + Routine.enough - RTime.dayStart
        guard up > wake.start else { return nil }
        let stop = list.filter { ($0.kind == "event" || $0.id == "go") && $0.start > wake.start }.map { $0.start }.min() ?? 1440
        let to = min((up + 4) / 5 * 5, stop - Routine.quick.values.reduce(0, +))
        guard to > wake.start + 10 else { return nil }
        return RoutineLate(wake: RTime.clock(to), short: to - wake.start >= 30 || stop - to < 80)
    }

    mutating func lateStart(_ late: RoutineLate?) {
        data.late = late
        data.pauses = nil
        guard late != nil else { return }
        for id in Routine.quick.keys { data.moves[id] = nil; data.mins?[id] = nil }
    }

    mutating func reset(every: Bool) {
        data.alarmChanges = nil
        data.moves = [:]; data.mins = nil; data.pauses = nil; data.shift = 0; data.sunStart = ""; data.late = nil
        if every { settings.times = [:]; settings.mins = nil }
    }

    func clashes() -> [(RBlock, RBlock)] {
        let list = blocks().filter { !Self.isSmall($0) && !isOff($0) }
        var out: [(RBlock, RBlock)] = []
        for (i, a) in list.enumerated() { for b in list.dropFirst(i + 1) { if b.start >= a.end { break }; out.append((a, b)) } }
        return out
    }
}

extension Routine {
    static let brief = 20
    static let playGap = 10, playLeast = 10, playEarly = 60, playRoom = 15

    static func lapsed(_ b: RBlock, cur: Int, rang: Int? = nil) -> Bool {
        b.kind == "brk" && b.of.isEmpty && !RoutinePlan.travel.contains(b.id) && b.mins <= brief && cur >= max(b.start, rang ?? 0) + b.mins
    }

    static func earlyTo(_ b: RBlock, at: Int) -> Int? {
        guard ["bath", "meal", "work", "brk", "game", "gym", "call", "wind", "event"].contains(b.kind), b.of.isEmpty, b.group != "sun",
              b.start - at > onTime else { return nil }
        return at / 5 * 5
    }

    static func lateTo(_ b: RBlock, at: Int) -> Int? {
        guard ["bath", "meal", "work", "brk", "game", "gym", "call"].contains(b.kind), b.of.isEmpty, at - b.start > onTime else { return nil }
        return at / 5 * 5
    }

    static func sitting(_ list: [(from: Int, to: Int)], for b: RBlock, begun: Int?, busy: Int = 0) -> (from: Int, to: Int)? {
        let real = list.filter { $0.to - $0.from >= playLeast }.sorted { $0.from < $1.from }
        if let s = begun { return real.last { $0.to > s && $0.from < max(b.end, s + b.mins) } }
        return real.first { $0.from >= b.start - playEarly } ?? real.first { $0.from >= busy }
    }

    static func sittings(_ list: [(from: Int, to: Int)], beside game: (from: Int, to: Int)?) -> [(from: Int, to: Int)] {
        list.filter { s in s.to - s.from >= playLeast && !(game.map { s.from < $0.to && s.to > $0.from } ?? false) }.sorted { $0.from < $1.from }
    }

    static func sittingBefore(_ list: [(from: Int, to: Int)], for b: RBlock, begun: Int?) -> (from: Int, to: Int)? {
        guard let s = sitting(list, for: b, begun: begun, busy: 1440), begun != nil || s.from < b.end + 60 else { return nil }
        return s
    }

    static func saysPlay(_ words: String) -> Bool {
        let plays: Set<String> = ["game", "games", "gaming", "gamed", "play", "played", "playing"]
        return words.lowercased().split { !$0.isLetter }.contains { plays.contains(String($0)) }
    }
}

extension RoutineDay {
    func due(_ b: RBlock) -> Int? {
        guard let d = (delays ?? []).last(where: { $0.block == b.id }), d.to == b.at, d.reason.isEmpty, d.note.isEmpty,
              RTime.mins(d.at) != nil, RTime.rel(d.at) >= RTime.rel(d.to), d.from != d.to else { return nil }
        return RTime.rel(d.from)
    }
}

struct RoutineAlarmChange: Codable, Equatable {
    let planned: String
    let fire: Date?

    init?(silence block: RBlock, day: String, now: Date) {
        guard block.ring, day == RTime.today(now) else { return nil }
        planned = block.at
        fire = nil
    }
}

extension RoutineDay {
    func silenced(_ block: RBlock) -> Bool {
        guard let edit = alarmChanges?[block.id], edit.planned == block.at else { return false }
        return edit.fire == nil
    }

    func alarmEnabled(_ block: RBlock) -> Bool { block.ring && !silenced(block) }

    func alarmTime(_ day: String, _ block: RBlock, heldUntil: Int?) -> Date? {
        guard alarmEnabled(block), let at = RTime.moment(day, block.at) else { return nil }
        if let heldUntil, let limit = RTime.moment(day, RTime.clock(heldUntil)) { return max(at, limit) }
        return at
    }

    mutating func dropAlarmDelays() -> Bool {
        guard let all = alarmChanges else { return false }
        let kept = all.filter { $0.value.fire == nil }
        guard kept.count != all.count else { return false }
        alarmChanges = kept.isEmpty ? nil : kept
        return true
    }
}

extension Routine {
    typealias Ring = (day: String, block: RBlock, at: Date, n: Int)

    static func deficit(kcal: Double, protein: Double) -> String {
        let k = Int((kcal / 10).rounded()) * 10, p = Int(protein.rounded())
        var out: [String] = []
        if k >= 20 { out.append("\(k) kcal") }
        if p >= 2 { out.append("\(p) g protein") }
        if !out.isEmpty { return out.joined(separator: ", ") }
        return k <= -20 ? "None, \(-k) kcal over the plan" : "None, you're on plan"
    }
    static func deficitFrom(meal: Double, before: Double) -> String {
        func one(_ x: Double, _ from: String) -> String? {
            let k = Int((x / 10).rounded()) * 10
            return k >= 20 ? "\(k) kcal short " + from : k <= -20 ? "\(-k) kcal extra " + from : nil
        }
        let parts: [String] = [one(meal, "at this meal"), one(before, "from earlier")].compactMap { $0 }
        return parts.joined(separator: ", ")
    }

    static func rings(_ blocks: [(day: String, b: RBlock, at: Date)], repeats: [Int], now: Date, most: Int = 50) -> [Ring] {
        let all = blocks.sorted { $0.at < $1.at }
        var list: [Ring] = []
        for (i, r) in all.enumerated() {
            let asking = asks(r.b), after = all[(i + 1)...]
            var stop = (asking ? after.first { asks($0.b) } : after.first { $0.at > r.at })?.at ?? .distantFuture
            if !asking { stop = min(stop, r.at.addingTimeInterval(Double(r.b.mins) * 60)) }
            for (n, m) in ([0] + repeats).enumerated() {
                let t = r.at.addingTimeInterval(Double(m) * 60)
                if n > 0 && t >= stop { break }
                if t > now.addingTimeInterval(5) { list.append((r.day, r.b, t, n)) }
            }
        }
        var kept: [Ring] = []
        for r in list.sorted(by: { (rank($0, now), $0.at) < (rank($1, now), $1.at) }) where kept.count < most {
            if r.n == 0 {
                var ring = r
                while kept.contains(where: { abs($0.at.timeIntervalSince(ring.at)) < 60 }) {
                    ring.at = ring.at.addingTimeInterval(60)
                }
                kept.append(ring)
            } else if !kept.contains(where: { abs($0.at.timeIntervalSince(r.at)) < 90 }) { kept.append(r) }
        }
        return kept.sorted { $0.at < $1.at }
    }
    static func follow(_ list: [AlarmSlot], day: String, plan: RoutinePlan, after: RBlock, from: Int, originalStart: Int? = nil,
                       originalTimes: [String:Int] = [:]) -> [AlarmSlot] {
        guard from > after.start else { return list }
        var p = plan
        guard p.move(after.key, to: RTime.clock(min(1439, from))) else { return list }
        var end = p.blocks().first { $0.id == after.id }?.end ?? from + after.mins
        for b in plan.blocks() where b.of.isEmpty && b.key != after.key && b.start > after.start && b.start < from
            && !fixed.contains(b.kind) && !RoutinePlan.isSmall(b) && !plan.done.contains(b.key) {
            guard let now = p.blocks().first(where: { $0.id == b.id }), now.start < end, p.move(b.key, to: RTime.clock(min(1439, end))) else { break }
            end = p.blocks().first { $0.id == b.id }?.end ?? end + b.mins
        }
        var moved: [String: Int] = [:]
        for b in p.blocks() where moved[b.id] == nil { moved[b.id] = b.start }
        return list.map { r in
            guard r.day == day, r.b.key != after.key, !fixed.contains(r.b.kind), !RoutinePlan.isSmall(r.b),
                  min(r.b.start, originalTimes[r.b.key] ?? r.b.start) >= (originalStart ?? after.start),
                  let t = moved[r.b.id], t > r.b.start, let at = RTime.moment(day, RTime.clock(t)), at > r.at else { return r }
            return (r.day, r.b, at)
        }
    }
    static func nextUp(_ b: RBlock, in p: RoutinePlan, gone: (RBlock) -> Bool) -> RBlock? {
        guard !RoutinePlan.isSmall(b) else { return nil }
        return p.blocks().first { $0.start > b.start && $0.key != b.key && !RoutinePlan.isSmall($0) && !p.isOff($0) && !gone($0) }
    }
    static func stretch(_ on: [RoutineOn], next: RBlock, to: Int) -> [(block: RBlock, mins: Int)] {
        guard !RoutinePlan.isSmall(next), !fixed.contains(next.kind) else { return [] }
        return on.filter { o in
            o.open.isEmpty && !RoutinePlan.isSmall(o.block) && o.block.key != next.key && o.block.start < next.start
                && next.start <= o.until + onTime && to > o.until
        }.map { ($0.block, to - $0.block.start) }
    }

    struct ActiveWindow {
        let id: String
        let start: Date
        let end: Date

        init(_ on: RoutineOn, openUntil: Date? = nil) {
            id = on.block.id
            start = on.start
            end = max(on.end, openUntil ?? .distantPast)
        }
    }

    struct WaitingAlarm: Codable, Equatable {
        var at: Date
        var pausedUntil: Date?
    }
    typealias AlarmSlot = (day: String, b: RBlock, at: Date)

    static func afterActive(_ list: [AlarmSlot], day: String, now: Date, active: [ActiveWindow],
                            repeats: [Int], waiting: inout [String: WaitingAlarm]) -> [AlarmSlot] {
        guard !active.isEmpty || !waiting.isEmpty else { return list }
        var out = list, saved: [String: WaitingAlarm] = [:]
        var moved: [(index: Int, earliest: Date, key: String, pausedUntil: Date?)] = []
        let nextMinute = Date(timeIntervalSince1970: ceil((now.timeIntervalSince1970 + 6) / 60) * 60)
        for (i, slot) in list.enumerated() where slot.day == day {
            let key = day + "|" + slot.b.id + "|" + slot.b.at
            let old = waiting[key]
            let other = active.filter { $0.id != slot.b.id && $0.end > now }
            let paused = (old?.pausedUntil ?? .distantPast) > now
            var baseline = slot.at
            if let old, !paused { baseline = max(baseline, old.at) }
            let last = repeats.filter { asks(slot.b) || $0 < slot.b.mins }.max() ?? 0
            let lastRing = baseline.addingTimeInterval(Double(last) * 60)
            let limit = other.filter { lastRing >= $0.start || paused }.map(\.end).max()
            if let limit, baseline < limit {
                moved.append((i, limit, key, limit))
            } else if paused, let old, slot.at < nextMinute {
                moved.append((i, max(slot.at, min(old.at, nextMinute)), key, nil))
            } else if baseline > slot.at {
                out[i].at = baseline
                saved[key] = WaitingAlarm(at: baseline, pausedUntil: nil)
            }
        }
        let moving = Set(moved.map(\.index))
        var occupied = out.indices.filter { !moving.contains($0) }.map { out[$0].at }
        for item in moved.sorted(by: { (list[$0.index].at, $0.index) < (list[$1.index].at, $1.index) }) {
            var t = item.earliest
            while occupied.contains(where: { abs($0.timeIntervalSince(t)) < 60 }) { t = t.addingTimeInterval(60) }
            out[item.index].at = t
            saved[item.key] = WaitingAlarm(at: t, pausedUntil: item.pausedUntil)
            occupied.append(t)
        }
        waiting = saved
        return out
    }

    static func held(_ list: [Ring], until hold: Date) -> [Ring] {
        var kept = list.filter { $0.at >= hold }, seen = Set<String>(), n = 0
        for r in list where r.at < hold && seen.insert(r.day + "|" + r.block.id).inserted {
            while kept.contains(where: { abs($0.at.timeIntervalSince(hold.addingTimeInterval(Double(n) * 300))) < 90 }) { n += 1 }
            kept.append((r.day, r.block, hold.addingTimeInterval(Double(n) * 300), 0))
            n += 1
        }
        return kept.sorted { $0.at < $1.at }
    }
    static func rank(_ r: Ring, _ now: Date) -> Int {
        let day = r.at < now.addingTimeInterval(24 * 3600)
        if r.n == 0 { return day ? 0 : 3 }
        if r.block.kind == "wake" && day { return 1 }
        if r.at < now.addingTimeInterval(6 * 3600) { return 2 }
        return asks(r.block) ? 4 : 5
    }
}

struct RoutineSet: Codable, Equatable {
    var id = ""
    var at: Int
    var day: String
    var block: String
    var says: String
    var key: String { "\(day)|\(block)|\(at)" }
}

extension Routine {
    static func changes(have: [RoutineSet], want: [RoutineSet], now: Int, live: Set<String>?,
                        open: (RoutineSet) -> Bool) -> (keep: [RoutineSet], drop: [RoutineSet], add: [RoutineSet]) {
        var left = want, keep: [RoutineSet] = [], drop: [RoutineSet] = []
        for h in have {
            if h.at <= now {
                if now - h.at < 900 && open(h) { keep.append(h) } else { drop.append(h) }
            } else if live?.contains(h.id) ?? true, let i = left.firstIndex(where: { $0.key == h.key && $0.says == h.says }) {
                keep.append(h)
                left.remove(at: i)
            } else { drop.append(h) }
        }
        return (keep, drop, left)
    }
}
