import Foundation

struct RBlock: Codable, Hashable, Identifiable {
    var id: String
    var at: String
    var mins: Int
    var kind: String
    var title: String
    var ring = true
    var meal = ""
    var work = ""
    var items = ""
    var rate = ""
    var group = ""
    var project = ""
    var of = ""
    var cut = 0

    var key: String { of.isEmpty ? id : of }
    var start: Int { RTime.rel(at) }
    var end: Int { start + mins }
    var endClock: String { RTime.clock(end) }
    var isPlay: Bool { kind == "game" || id.hasPrefix(Routine.playID) }
    var bare: String { ["gym", "wake"].contains(kind) ? title.components(separatedBy: " · ")[0] : title }
}

enum RTime {
    static let dayStart = 6 * 60
    static func mins(_ t: String) -> Int? {
        let p = t.split(separator: ":")
        guard p.count == 2, let h = Int(p[0]), let m = Int(p[1]), (0..<24).contains(h), (0..<60).contains(m) else { return nil }
        return h * 60 + m
    }
    static func rel(_ t: String) -> Int { ((mins(t) ?? 0) - dayStart + 1440) % 1440 }
    static func clock(_ rel: Int) -> String { hhmm(rel + dayStart) }
    static func hhmm(_ m: Int) -> String { let x = ((m % 1440) + 1440) % 1440; return String(format: "%02d:%02d", x / 60, x % 60) }
    static let iso: DateFormatter = {
        let f = DateFormatter(); f.calendar = Calendar(identifier: .gregorian); f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd"; return f
    }()
    static func today(_ now: Date = Date()) -> String { iso.string(from: now.addingTimeInterval(-Double(dayStart) * 60)) }
    static func date(_ day: String) -> Date? { iso.date(from: day) }
    static func add(_ day: String, _ n: Int) -> String {
        guard let d = date(day), let x = Calendar.current.date(byAdding: .day, value: n, to: d) else { return day }
        return iso.string(from: x)
    }
    static func moment(_ day: String, _ at: String) -> Date? {
        guard let d = date(day), let m = mins(at) else { return nil }
        let base = m < dayStart ? Calendar.current.date(byAdding: .day, value: 1, to: d) ?? d : d
        return Calendar.current.date(bySettingHour: m / 60, minute: m % 60, second: 0, of: base)
    }
    static func weekday(_ day: String) -> String {
        guard let d = date(day) else { return "mon" }
        return ["sun", "mon", "tue", "wed", "thu", "fri", "sat"][Calendar(identifier: .gregorian).component(.weekday, from: d) - 1]
    }
    static func nowRel(_ now: Date = Date()) -> Int {
        let c = Calendar.current.dateComponents([.hour, .minute], from: now)
        return ((c.hour ?? 0) * 60 + (c.minute ?? 0) - dayStart + 1440) % 1440
    }
}

enum Routine {
    static let fixed: Set<String> = ["game", "call", "bed", "wind", "event"]
    static let playID = "ev-play-"
    static let kept: Set<String> = ["wake", "bath", "meal", "wind", "bed"]
    static let onTime = 10
    static let stays: Set<String> = ["wake", "meal", "gym", "bed", "habit"]
    static func asks(_ b: RBlock) -> Bool { b.ring && stays.contains(b.kind) && b.of.isEmpty }
    static func aloud(_ b: RBlock) -> Bool { b.kind != "bed" }
    static let bedNudges = [0, 15, 30, 60]
    static func bedReminders(_ at: Date, now: Date) -> [(n: Int, at: Date)] {
        bedNudges.enumerated().map { (n: $0.offset, at: at.addingTimeInterval(Double($0.element) * 60)) }.filter { $0.at > now }
    }
    static func reasonName(_ r: String) -> String { offReasons.first(where: { $0.0 == r })?.1 ?? r }
    static let offReasons = [("unwell", "Unwell", "thermometer.medium"), ("hospital", "Hospital", "cross.case.fill"),
                             ("outside", "Outside", "car.fill"), ("activity", "Activity", "figure.hiking"),
                             ("family", "Family", "person.3.fill"), ("rest", "Rest", "bed.double.fill"),
                             ("other", "Other", "ellipsis.circle.fill")]
    static let workNames = ["assigned": "Assigned work", "team": "Team time", "focus": "Focus work", "mixed": "Mixed work"]
    static let morning = ["Glass of water", "Bathroom", "Brush", "Salt water gargle", "Shower", "Minoxidil", "Face wash", "Moisturiser", "Sunscreen"]
    static let morning85 = ["Glass of water", "Bathroom", "Brush", "Salt water gargle", "Shower", "Face wash", "Moisturiser", "Sunscreen"]
    static let night = ["Floss", "Brush", "Face wash", "Moisturiser", "Phone down"]
    static let oldMorning = ["Glass of water", "Bathroom", "Brush", "Salt water gargle", "Face wash", "Skincare", "Shower"]
    static let oldNight = ["Brush", "Floss", "Face wash", "Night skincare", "Phone down"]
    static let meals = ["breakfast": "5 egg omelette, 2 roti, 1 banana, 1 orange, 250 ml milk", "lunch": "3 roti, dal, 1 katori curd, 1 bowl salad",
                        "snack": "2 soya chilla, 1 guava, 20 g peanuts", "shake": "1 scoop whey, 300 ml milk",
                        "dinner": "2 bowl dalia, 1 katori curd", "late": "40 g roasted chana, 10 almonds, 6 halves walnuts"]
    static let oldMeals = ["breakfast": ["5 egg omelette, 2 roti, 1 banana"],
                           "lunch": ["3 roti, dal, sabzi, 1 katori curd", "3 roti, dal, 1 katori curd"],
                           "snack": ["2 banana, 30 g peanuts", "2 soya chilla, 1 banana"],
                           "dinner": ["1 katori rice, 2 roti, 100 g paneer"], "late": ["40 g roasted chana, 10 almonds"]]
    static let choices: [String: [(String, String)]] = [
        "wake": [("up", "I'm up")], "bath": [("done", "Done")],
        "meal": [("planned", "As planned"), ("other", "Something else"), ("none", "Not eating")],
        "work": [("done", "Done"), ("other", "Something else")],
        "brk": [("done", "Done")], "game": [("done", "Done"), ("over", "Ran over")],
        "gym": [("going", "Going"), ("done", "Done"), ("tomorrow", "Tomorrow")],
        "call": [("done", "Done"), ("long", "Ran long")], "wind": [("done", "Done")], "bed": [("bed", "Going to bed")],
        "event": [("done", "Done")], "habit": [("done", "Done")],
    ]
    enum Phase: String { case start, on, over }
    static func phase(_ b: RBlock, begun: Bool, cur: Int, ring: RoutineRinging) -> Phase {
        if begun { return cur >= b.end + grace(b) ? .over : .on }
        let last = stays.contains(b.kind) ? max(b.end, b.start + ring.every * ring.times + 15) : b.end
        return cur >= last ? .over : .start
    }
    static let settle = 10, errand = 25, longest = 300, leave = 30
    static let nudges = [0, 5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 80, 90]
    static let realCall = 3, redial = 5

    static func canTick(_ b: RBlock, cur: Int) -> Bool {
        switch b.kind {
        case "wake": return false
        case "bed": return cur < b.start
        default: return b.of.isEmpty
        }
    }
    static func planned(_ kind: String) -> String? { kind == "wake" || kind == "bed" ? nil : kind == "meal" ? "planned" : "done" }
    static func planEnd(_ list: [RBlock], _ key: String) -> Int { list.filter { $0.key == key }.map { $0.end }.max() ?? 0 }
    static func grace(_ b: RBlock) -> Int { b.kind == "meal" || RoutinePlan.isSmall(b) ? 0 : 30 }
    static func until(_ b: RBlock, from: Int) -> Int {
        if RoutinePlan.isSmall(b) || (b.kind == "meal" && from < b.start) { return from + b.mins }
        return max(b.end, from + min(b.mins, 15))
    }
    static func starts(_ kind: String, _ choice: String) -> Bool {
        switch kind {
        case "gym": return choice == "going"
        case "meal": return choice == "planned" || choice == "other"
        case "work": return choice == "other"
        default: return false
        }
    }
    static func icon(_ b: RBlock) -> String {
        if b.isPlay { return "gamecontroller.fill" }
        switch b.kind {
        case "wake": return "sun.max.fill"
        case "bath": return "shower.fill"
        case "meal": return "fork.knife"
        case "work": return b.work == "focus" ? "brain.head.profile" : b.work == "team" ? "person.2.fill" : "laptopcomputer"
        case "brk": return "cup.and.saucer.fill"
        case "gym": return "dumbbell.fill"
        case "call": return "phone.fill"
        case "wind", "bed": return "moon.stars.fill"
        case "habit": return presetIcon(b.title)
        default: return "calendar"
        }
    }
    static func buttons(_ kind: String, _ p: Phase) -> [(String, String)] {
        switch (kind, p) {
        case ("wake", .over): return [("up", "I got up")]
        case ("wake", _): return [("up", "I'm up")]
        case ("meal", .over): return [("planned", "Ate as planned"), ("other", "Something else"), ("none", "Didn't eat")]
        case ("meal", _): return [("planned", "Eating as planned"), ("other", "Something else"), ("none", "Not eating")]
        case ("gym", .start): return [("going", "Going"), ("tomorrow", "Move gym")]
        case ("gym", .on): return []
        case ("gym", .over): return [("done", "Went"), ("tomorrow", "Move gym")]
        case ("bed", .over): return [("bed", "Went to bed")]
        case ("bed", _): return [("bed", "Going to bed")]
        case ("work", .start): return [("start", "Start"), ("other", "Doing something else")]
        case ("work", .on): return [("other", "Doing something else")]
        case ("work", .over): return [("done", "Did it"), ("other", "Did something else")]
        case ("game", .over): return [("done", "Played"), ("over", "Ran over")]
        case ("call", .over): return [("done", "Had it"), ("long", "Ran long")]
        case (_, .on): return []
        case (_, .start): return [("start", "Start")]
        default: return [("done", "Did it")]
        }
    }
    static func press(_ kind: String) -> (text: String, icon: String) {
        switch kind {
        case "wake": return ("I'm up", "sun.max.fill")
        case "meal": return ("Eating now", "fork.knife")
        case "gym": return ("Going", "figure.walk")
        case "bed": return ("Going to bed", "bed.double.fill")
        default: return ("Start", "play.fill")
        }
    }
    static func notYet(_ kind: String) -> String {
        ["wake": "Still in bed", "meal": "Not eating yet", "gym": "Not going yet", "bed": "Not in bed yet"][kind] ?? "Not started yet"
    }
    static let lateReasons: [(id: String, name: String, icon: String, kinds: [String])] = [
        ("call", "On a call", "phone.fill", []), ("overran", "The last thing ran over", "clock.arrow.circlepath", []),
        ("work", "Busy with work", "laptopcomputer", []), ("food", "Food isn't ready", "frying.pan.fill", ["meal"]),
        ("nothungry", "Not hungry", "fork.knife", ["meal"]), ("out", "Outside", "car.fill", []),
        ("tired", "Too tired", "battery.25percent", []), ("unwell", "Unwell", "thermometer.medium", []),
        ("missed", "Didn't notice it", "bell.slash.fill", []), ("other", "Something else", "ellipsis.circle.fill", [])]
    static func lateFor(_ kind: String) -> [(id: String, name: String, icon: String, kinds: [String])] {
        lateReasons.filter { $0.kinds.isEmpty || $0.kinds.contains(kind) }
    }
    static func lateName(_ id: String) -> String { lateReasons.first(where: { $0.id == id })?.name ?? id }
    static let sleepStars: [(stars: Int, name: String)] = [
        (5, "Woke up fresh"), (4, "Took a while to fall asleep, a bit tired"), (3, "Slept less than planned"),
        (2, "Woke up in between or too early"), (1, "Slept too late, routine off")]
    static func sleepStar(_ n: Int?) -> String { sleepStars.first(where: { $0.stars == n })?.name ?? "" }
    static func settle(_ stars: Int) -> Int { [4: 40, 2: 35][stars] ?? 15 }
    static func slept(bed: String, woke: String, asleep: Int) -> Int? {
        guard let b = RTime.mins(bed), let w = RTime.mins(woke) else { return nil }
        return max(0, (w - b + 1440) % 1440 - asleep)
    }
    static let quick = ["wake": 5, "bath": 10, "breakfast": 15]
    static let quickWash = "Quick face wash"
    static let enough = 450
    static func quickItems(_ list: [String]) -> [String] {
        list.filter { x in ["water", "bathroom", "brush", "face wash", "minoxidil"].contains { x.lowercased().contains($0) } && !x.lowercased().contains("gargle") }
    }
    static let presets: [(name: String, icon: String, at: String, mins: Int)] = [
        ("Minoxidil", "drop.fill", "21:40", 5), ("Water", "waterbottle.fill", "16:00", 5), ("Medicine", "pills.fill", "21:30", 5),
        ("Walk", "figure.walk", "20:30", 30), ("Stretch", "figure.flexibility", "17:00", 10), ("Nap", "moon.zzz.fill", "16:00", 30),
        ("Meditate", "brain.head.profile", "10:40", 10), ("Read", "book.fill", "23:10", 30), ("Grooming", "scissors", "20:30", 30),
        ("Laundry", "washer.fill", "12:00", 15), ("Groceries", "cart.fill", "20:00", 45), ("Call home", "phone.fill", "20:45", 15)]
    static func presetIcon(_ name: String) -> String { presets.first(where: { $0.name == name })?.icon ?? "bell.fill" }
    static func cancelChoice(_ kind: String) -> String { ["gym", "wake", "bath", "wind", "bed"].contains(kind) ? "skip" : "none" }
    static func answerName(_ kind: String, _ choice: String) -> String {
        if kind == "bed" && choice == "bed" { return "In bed" }
        if let c = choices[kind]?.first(where: { $0.0 == choice }) { return c.1 }
        return choice == "none" || choice == "skip" ? "Cancelled" : choice
    }
    static func span(_ mins: Int) -> String {
        let h = mins / 60, m = mins % 60
        if h == 0 { return "\(m) min" }
        return m == 0 ? "\(h) h" : "\(h) h \(m) min"
    }

    static func b(_ id: String, _ at: String, _ mins: Int, _ kind: String, _ title: String, ring: Bool = true,
                  meal: String = "", work: String = "", items: String = "", rate: String = "", group: String = "") -> RBlock {
        RBlock(id: id, at: at, mins: mins, kind: kind, title: title, ring: ring, meal: meal, work: work, items: items, rate: rate, group: group)
    }

    static func morningPart() -> [RBlock] {
        [b("wake", "09:30", 10, "wake", "Wake up · slow start", rate: "sleep"),
         b("bath", "09:40", 35, "bath", "Morning routine", items: "morning"),
         b("breakfast", "10:15", 25, "meal", "Breakfast", meal: "breakfast")]
    }
    static func nightPart(mixed: Bool = true) -> [RBlock] {
        var out = [b("call", "22:00", 60, "call", "Regular call"), b("late", "23:00", 5, "meal", "Late snack", meal: "late")]
        if mixed { out.append(b("mx2", "23:05", 60, "work", "Mixed work · plan tomorrow", work: "mixed")) }
        out += [b("wind", "00:05", 40, "wind", "PC off · night routine", items: "night"), b("bed", "00:45", 15, "bed", "Bed")]
        return out
    }
    static func template(_ kind: String, office: RoutineOffice) -> [RBlock] {
        let game = b("game", "18:00", 60, "game", "Game")
        switch kind {
        case "gym":
            return morningPart() + [
                b("aw1", "10:50", 90, "work", "Assigned work", work: "assigned"), b("brk1", "12:20", 10, "brk", "Break"),
                b("aw2", "12:30", 30, "work", "Assigned work", work: "assigned"), b("team", "13:00", 30, "work", "Team time", work: "team"),
                b("lunch", "13:30", 40, "meal", "Lunch", meal: "lunch"),
                b("f1", "14:10", 90, "work", "Focus work", work: "focus", rate: "focus"), b("brk2", "15:40", 15, "brk", "Break"),
                b("f2", "15:55", 95, "work", "Focus work 2", work: "focus", rate: "focus"),
                b("snack", "17:30", 15, "meal", "Snack", meal: "snack"), b("brk3", "17:45", 15, "brk", "Free"), game,
                b("gym", "19:00", 120, "gym", "Gym · leave now", rate: "workout"),
                b("shake", "21:00", 30, "meal", "Shake · change clothes", meal: "shake"),
                b("dinner", "21:30", 30, "meal", "Dinner", meal: "dinner"),
            ] + nightPart()
        case "sunday":
            return morningPart() + [
                b("aw1", "10:50", 90, "work", "Assigned work", work: "assigned", group: "sun"),
                b("brk1", "12:20", 15, "brk", "Break", group: "sun"),
                b("team", "12:35", 55, "work", "Weekly review", work: "team", group: "sun"),
                b("lunch", "13:30", 40, "meal", "Lunch", meal: "lunch"),
                b("f1", "14:10", 90, "work", "Focus work", work: "focus", rate: "focus", group: "sun"),
                b("snack", "17:25", 35, "meal", "Snack + shake", meal: "snack"), game,
                b("walk", "20:30", 30, "brk", "Free · grooming"), b("dinner", "21:00", 30, "meal", "Dinner", meal: "dinner"),
            ] + nightPart(mixed: false)
        case "office":
            let s = RTime.mins(office.start) ?? 600, e = RTime.mins(office.end) ?? 1110, tr = office.travel
            let leave = s - tr, wake = leave - 90, home = e + tr
            var out = [b("wake", RTime.hhmm(wake), 10, "wake", "Wake up · slow start", rate: "sleep"),
                       b("bath", RTime.hhmm(wake + 10), 40, "bath", "Morning routine", items: "morning"),
                       b("breakfast", RTime.hhmm(wake + 50), 20, "meal", "Breakfast", meal: "breakfast"),
                       b("go", RTime.hhmm(leave), tr, "brk", "Travel to office"),
                       b("aw1", RTime.hhmm(s), 120, "work", "Assigned work", work: "assigned"),
                       b("team", RTime.hhmm(s + 120), 60, "work", "Team time", work: "team"),
                       b("lunch", RTime.hhmm(s + 180), 40, "meal", "Lunch", meal: "lunch"),
                       b("f1", RTime.hhmm(s + 220), max(30, e - s - 220), "work", "Focus work", work: "focus", rate: "focus"),
                       b("back", RTime.hhmm(e), tr, "brk", "Travel home"),
                       b("dinner", RTime.hhmm(max(home, 20 * 60 + 30)), 30, "meal", "Dinner", meal: "dinner")]
            if RTime.rel(RTime.hhmm(home)) <= RTime.rel("18:00") { out.append(game) }
            out += [b("call", "22:00", 60, "call", "Regular call"), b("wind", "23:00", 30, "wind", "PC off · night routine", items: "night"),
                    b("bed", "23:30", 15, "bed", "Bed")]
            return out
        default:
            return morningPart() + [
                b("aw1", "10:50", 90, "work", "Assigned work", work: "assigned"), b("brk1", "12:20", 15, "brk", "Break"),
                b("team", "12:35", 55, "work", "Team time", work: "team"),
                b("lunch", "13:30", 40, "meal", "Lunch", meal: "lunch"),
                b("f1", "14:10", 90, "work", "Focus work", work: "focus", rate: "focus"), b("brk2", "15:40", 15, "brk", "Break"),
                b("aw2", "15:55", 90, "work", "Assigned work 2", work: "assigned"),
                b("snack", "17:25", 35, "meal", "Snack + shake", meal: "snack"), game,
                b("f2", "19:00", 90, "work", "Focus work 2", work: "focus", rate: "focus"), b("walk", "20:30", 30, "brk", "Walk · free"),
                b("dinner", "21:00", 30, "meal", "Dinner", meal: "dinner"), b("mx1", "21:30", 30, "work", "Mixed work", work: "mixed"),
            ] + nightPart()
        }
    }

    static func lateStart(_ blocks: inout [RBlock], _ late: RoutineLate, own: Set<String>) {
        let first = blocks.filter { !fixed.contains($0.kind) && $0.kind != "habit" && quick[$0.id] == nil }.map { $0.start }.min() ?? 1440
        let idx = blocks.indices.filter { quick[blocks[$0].id] != nil && blocks[$0].start < first }.sorted { blocks[$0].start < blocks[$1].start }
        guard !idx.isEmpty else { return }
        var t = RTime.rel(late.wake), prev: Int? = nil
        for i in idx {
            let at = blocks[i].start
            let gap = late.short ? 0 : prev.map { max(0, at - $0) } ?? 0
            prev = blocks[i].end
            if late.short {
                if !own.contains(blocks[i].id) { blocks[i].mins = min(blocks[i].mins, quick[blocks[i].id] ?? blocks[i].mins) }
                if blocks[i].id == "bath" { blocks[i].title = quickWash }
            }
            t += gap
            blocks[i].at = RTime.clock(t)
            t += blocks[i].mins
        }
        let by = t - (late.short ? first : prev ?? first)
        if by > 0 { shift(&blocks, by: by, skip: Set(idx.map { blocks[$0].id })) }
    }

    static func shift(_ blocks: inout [RBlock], by: Int, skip: Set<String> = ["wake"]) {
        let limit = blocks.first(where: { $0.id == "game" })?.start ?? blocks.first(where: { fixed.contains($0.kind) })?.start ?? 1440
        let idx = blocks.indices.filter { !fixed.contains(blocks[$0].kind) && blocks[$0].kind != "habit" && !skip.contains(blocks[$0].id) && blocks[$0].start < limit }
            .sorted { blocks[$0].start < blocks[$1].start }
        guard let first = idx.first else { return }
        var gaps: [Int] = [], prev: Int? = nil
        for i in idx { gaps.append(prev.map { max(0, blocks[i].start - $0) } ?? 0); prev = blocks[i].end }
        let start = blocks[first].start + by
        var over = start + gaps.reduce(0, +) + idx.map { blocks[$0].mins }.reduce(0, +) - limit
        for i in idx.reversed() where over > 0 && blocks[i].kind == "work" {
            var cut = min(over, blocks[i].mins)
            if blocks[i].mins - cut < 15 { cut = blocks[i].mins }
            blocks[i].mins -= cut; blocks[i].cut += cut; over -= cut
        }
        var t = start
        for (g, i) in zip(gaps, idx) { t += g; blocks[i].at = RTime.clock(t); t += blocks[i].mins }
    }

    static func flow(_ blocks: inout [RBlock], group: Set<String>, from start: String) {
        let others = blocks.filter { !group.contains($0.id) && !RoutinePlan.isSmall($0) }
        let walls = others.filter { $0.kind != "brk" }.map { ($0.start, $0.end) }.sorted { $0.0 < $1.0 }
        let endOfDay = blocks.first(where: { $0.id == "bed" })?.start ?? 1440
        var pieces: [RBlock] = [], prev: Int? = nil, t = RTime.rel(start)
        var dropped = Set<String>()
        for i in blocks.indices.filter({ group.contains(blocks[$0].id) }).sorted(by: { blocks[$0].start < blocks[$1].start }) {
            let at0 = blocks[i].start, n0 = blocks[i].mins
            if let p = prev {
                let inside = others.filter { $0.start >= p && $0.start < at0 }.map(\.mins).reduce(0, +)
                t += max(0, at0 - p - inside)
            }
            prev = at0 + n0
            var left = n0, part = 1
            while left > 0 {
                for w in walls where w.0 <= t && t < w.1 { t = w.1 }
                if t >= endOfDay { break }
                let next = (walls.map { $0.0 }.filter { $0 > t } + [endOfDay]).min() ?? endOfDay
                let need = blocks[i].kind == "work" ? min(10, left) : left
                if next - t < need { t = next; continue }
                let take = min(left, next - t)
                if part == 1 { blocks[i].at = RTime.clock(t); blocks[i].mins = take } else {
                    var p = blocks[i]; p.id = "\(blocks[i].id).\(part)"; p.title += " (cont.)"; p.of = blocks[i].id
                    p.at = RTime.clock(t); p.mins = take; pieces.append(p)
                }
                t += take; left -= take; part += 1
            }
            if left > 0 { blocks[i].cut = left; if part == 1 { dropped.insert(blocks[i].id) } }
        }
        let placed = (blocks.filter { group.contains($0.id) && !dropped.contains($0.id) } + pieces).map { ($0.start, $0.end) }
        for o in others where o.kind == "brk" && placed.contains(where: { $0.0 < o.end && o.start < $0.1 }) { dropped.insert(o.id) }
        blocks.removeAll { dropped.contains($0.id) }
        blocks += pieces
    }
}

struct RoutineOffice: Codable, Equatable {
    var enabled = false
    var days: [String] = []
    var start = "10:00"
    var end = "18:30"
    var travel = 90
}

struct RoutineSettings: Codable, Equatable {
    var times: [String: String] = [:]
    var ring: [String: Bool] = [:]
    var morning = Routine.morning
    var night = Routine.night
    var focusProject = ""
    var projects: [String] = []
    var meals = Routine.meals
    var office = RoutineOffice()
    var mins: [String: Int]?
    var extra: [RoutineExtra]?
    var ringing: RoutineRinging?
    var gymPlace: Bool?
}

struct RoutineOff: Codable, Equatable {
    var reason: String
    var note = ""
    var from = ""
    var keep = true
}

struct RoutineEvent: Codable, Equatable, Identifiable {
    var id = "ev-" + UUID().uuidString.prefix(8).lowercased()
    var name: String
    var at: String
    var mins: Int
    var covers: [String] = []
}

struct RoutineLate: Codable, Equatable {
    var wake: String
    var short = true
}

struct RoutineDay: Codable, Equatable {
    var type: String?
    var moves: [String: String] = [:]
    var projects: [String: String] = [:]
    var shift = 0
    var sunStart = ""
    var off: RoutineOff?
    var events: [RoutineEvent]?
    var mins: [String: Int]?
    var pauses: [String: RoutinePause]?
    var delays: [RoutineDelay]?
    var late: RoutineLate?
    var begun: [String: String]?
    var started: [String: String]?
    var stopped: [String: [String]]?
    var finished: [String: String]?
    var meals: [String: String]?
    var details: [String: RoutineDetail]?
    var away: RoutineAway?
    var call: RoutineAway?
    var alarmChanges: [String: RoutineAlarmChange]? // a single occurrence, keyed by piece id
    var held: [String: String]?
    var ahead: [String]?
    var lapsed: [String]?
    var tasks: [String: [String]]?
    var works: [String: String]?
    var worksSet: Bool?
}

struct RoutineAway: Codable, Equatable {
    var left: String
    var gym = false
    var back: String?
    var ended: [String]?
}

struct RoutineDetail: Codable, Equatable {
    var note = ""
    var instead = ""
    var work = false
    var project = ""
    var bare: Bool?
}

struct RoutineOn: Equatable, Identifiable {
    var day: String
    var block: RBlock
    var from: Int
    var until: Int
    var note = ""
    var instead = ""
    var open = ""
    var due: Int?
    var then: RBlock?
    var id: String { block.id }
    var last: Int { max(until, then?.start ?? until) }
    func long(_ now: Date = Date()) -> Bool { open.isEmpty && to <= now }
    var tag: String { day + "|" + block.id + "|" + String(from) }
    var start: Date { RTime.moment(day, RTime.clock(from)) ?? Date() }
    var end: Date { start.addingTimeInterval(Double(until - from) * 60) }
    var to: Date { start.addingTimeInterval(Double(last - from) * 60) }
    var title: String { instead.isEmpty ? block.bare : instead }
    var line: String {
        if open == "out" { return "Left home at " + RTime.clock(from) + ". It ends when you're back." }        // 0.96
        if open == "call" { return "Since " + RTime.clock(from) + ". It ends when you hang up." }
        if open == "game" { return "Since " + RTime.clock(from) + ". It ends when you stop playing." }
        let by = from - (due ?? block.start)
        return "Started " + RTime.clock(from) + (by > Routine.onTime ? ", " + Routine.span(by) + " late" : "") + (long() ? "" : ", until " + RTime.clock(last))
    }
}

struct RoutineAnswer: Codable, Equatable, Identifiable {
    var id = UUID().uuidString
    var day: String
    var block: String
    var choice: String
    var project = ""
    var rating: Int?
    var items: [String] = []
    var note = ""
    var at: String
    var gone = false
    var movedGymTo: String?
    var previousGymType: String?
    var reason: String?
    var asleep: Int?
    var open: Bool?
    var isOpen: Bool { open == true && choice == "planned" }

    static let workMark = "work"
    var isInstead: Bool { !note.isEmpty && (choice == "other" || ((choice == "none" || choice == "skip") && reason == "other")) }
}
