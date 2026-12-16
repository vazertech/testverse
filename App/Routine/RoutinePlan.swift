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
    var done: Set<String> = []

    static func isSmall(_ b: RBlock) -> Bool { b.kind == "habit" && b.mins <= small }

    func blocks() -> [RBlock] {
        var list = Routine.template(type, office: settings.office)
        let every = settings.mins ?? [:], today = data.mins ?? [:]
        for i in list.indices {
            let id = list[i].id
            if let t = settings.times[id] { list[i].at = t }
            if let r = settings.ring[id] { list[i].ring = r }
            if let m = today[id] ?? every[id] { list[i].mins = m }
            if list[i].work == "focus" { list[i].project = settings.focusProject }
            if let p = data.projects[id] { list[i].project = p }
        }
        if data.shift != 0 { Routine.shift(&list, by: data.shift) }
        for e in settings.extra ?? [] where e.on(day) {
            list.append(RBlock(id: e.id, at: e.at, mins: today[e.id] ?? e.mins, kind: "habit", title: e.name, ring: e.ring))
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
        guard let b = blocks().first(where: { $0.id == id && $0.of.isEmpty }), move(id, to: at) else { return false }
        let row = RoutineDelay(block: id, from: b.at, to: at, reason: reason, note: note, at: now)
        data.delays = Array((data.delays ?? []).suffix(49)) + [row]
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

    mutating func reset(every: Bool) {
        data.moves = [:]; data.mins = nil; data.pauses = nil; data.shift = 0; data.sunStart = ""
        if every { settings.times = [:]; settings.mins = nil }
    }

    func clashes() -> [(RBlock, RBlock)] {
        let list = blocks().filter { !Self.isSmall($0) && !isOff($0) }
        var out: [(RBlock, RBlock)] = []
        for (i, a) in list.enumerated() { for b in list.dropFirst(i + 1) { if b.start >= a.end { break }; out.append((a, b)) } }
        return out
    }
}
