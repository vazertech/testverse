import SwiftUI

struct GymGoal: Codable, Hashable {
    var count: Int
    var from: Date
    var until: Date
}

extension GymBook {
    static var cal: Calendar {
        var c = Calendar(identifier: .gregorian)
        c.firstWeekday = 2
        c.minimumDaysInFirstWeek = 4
        return c
    }

    static let letterF: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "EEEEE"
        return f
    }()

    static let shortF: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "EEE"
        return f
    }()

    static let dateF: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "d MMM"
        return f
    }()

    struct Day: Identifiable {
        let day: Date
        let on: Bool
        let today: Bool
        var id: Date { day }
    }

    private static func monday(_ d: Date) -> Date {
        cal.dateInterval(of: .weekOfYear, for: d)?.start ?? cal.startOfDay(for: d)
    }

    private func count(from start: Date, _ days: Set<String>) -> Int {
        (0..<7).filter { i in
            Self.cal.date(byAdding: .day, value: i, to: start).map { days.contains(Self.dayF.string(from: $0)) } ?? false
        }.count
    }

    var thisWeek: [Day] {
        let start = Self.monday(Date().addingTimeInterval(-LifeDay.start)), days = workoutDays, now = LifeDay.key()
        return (0..<7).compactMap { i in
            guard let d = Self.cal.date(byAdding: .day, value: i, to: start) else { return nil }
            return Day(day: d, on: days.contains(Self.dayF.string(from: d)), today: Self.dayF.string(from: d) == now)
        }
    }

    var weekCount: Int { thisWeek.filter(\.on).count }

    var perWeek: Int { saved.perWeek ?? (onPlan ? 3 : 4) }

    var planMinutes: Int { saved.minutes ?? 60 }
    var planPace: String { saved.pace ?? "steady" }
    var planCount: Int { max(2, min(8, planMinutes / 15 + 1)) }

    static func planLine(_ list: [GymEx], minutes: Int) -> String {
        let sets = list.reduce(0) { $0 + $1.sets.count }
        return "\(list.count) exercise\(list.count == 1 ? "" : "s") · \(sets) sets · \(minutes) min"
    }

    var streakWeeks: Int {
        let days = workoutDays, need = perWeek
        var start = Self.monday(Date().addingTimeInterval(-LifeDay.start))
        var n = count(from: start, days) >= need ? 1 : 0
        for _ in 0..<156 {
            guard let prev = Self.cal.date(byAdding: .day, value: -7, to: start) else { break }
            start = prev
            guard count(from: start, days) >= need else { break }
            n += 1
        }
        return n
    }

    var goal: GymGoal {
        if let g = saved.goal { return g }
        let from = Self.cal.startOfDay(for: Date())
        return GymGoal(count: perWeek * 13, from: from, until: Self.cal.date(byAdding: .day, value: 91, to: from) ?? from)
    }

    func keepGoal() {
        if saved.goal == nil { setGoal(goal) }
    }

    var goalDone: Int {
        let g = goal
        return workoutDays.compactMap { Self.dayF.date(from: $0) }.filter { $0 >= g.from && $0 <= g.until }.count
    }

    var goalDaysLeft: Int {
        max(0, Self.cal.dateComponents([.day], from: Self.cal.startOfDay(for: Date()), to: goal.until).day ?? 0)
    }

    func recovery(_ part: String) -> Double {
        guard let d = lastTrained(part) else { return 1 }
        return max(0, min(1, Date().timeIntervalSince(d) / (72 * 3600)))
    }

    func partName(_ id: String) -> String { part(id)?.name ?? id.capitalized }

    func names(_ ids: [String]) -> String {
        ids.isEmpty ? "Free session" : ids.map(partName).joined(separator: ", ")
    }

    func lastLine(_ s: GymSession) -> String {
        let mins = Int(((s.end ?? s.lastMove).timeIntervalSince(s.start) / 60).rounded())
        return "\(title(s)) · \(Self.ago(s.start)) · \(max(1, mins)) min"
    }

    static func when(_ d: Date) -> String {
        let c = cal
        if c.isDateInToday(d) { return "Today" }
        if c.isDateInYesterday(d) { return "Yesterday" }
        if let days = c.dateComponents([.day], from: c.startOfDay(for: d), to: c.startOfDay(for: Date())).day, days < 7 {
            return shortF.string(from: d)
        }
        return dateF.string(from: d)
    }

    static func load(_ kg: Double) -> String {
        kg >= 1000 ? String(format: "%.1f t", kg / 1000) : "\(Int(kg.rounded())) kg"
    }

    var forPage: [String: Any] {
        var d: [String: Any] = [
            "state": Places.shared.atGym ? "gym" : "away",
            "week": thisWeek.map { ["l": Self.letterF.string(from: $0.day), "on": $0.on, "today": $0.today] as [String: Any] },
            "done": weekCount,
            "target": perWeek,
            "streak": streakWeeks,
            "round": "\(roundDone) of \(parts.count)",
            "next": onPlan ? nextDay.name : "",
            "last": finished.first.map(lastLine) ?? "",
        ]
        if let s = live {
            let total = s.exercises.reduce(0) { $0 + $1.sets.count }
            var line = "Free session"
            if s.exercises.indices.contains(s.current) {
                line = "Exercise \(s.current + 1) of \(s.exercises.count) · \(s.exercises[s.current].name)"
            }
            line += " · \(s.doneSets) of \(total) sets"
            d["live"] = ["title": title(s), "line": line, "start": s.start.timeIntervalSince1970,
                         "pct": total > 0 ? Double(s.doneSets) / Double(total) : 0] as [String: Any]
        } else {
            d["live"] = NSNull()
        }
        return d
    }

    func oneRepMax(_ lib: String) -> (max: Double, from: GymSet?)? {
        let today = Self.dayNo()
        var all = (loads.logs[lib] ?? []).filter { today - $0.day <= GymLoad.fresh }.flatMap(\.sets)
        if all.isEmpty { all = loads.logs[lib]?.first?.sets ?? [] }
        for e in live?.exercises ?? [] where e.lib == lib { all += Self.done(e) }
        all = all.filter { $0.kg > 0 }
        if !all.isEmpty {
            let b = GymLoad.best(all)
            return (max: GymLoad.e1(b.kg, b.reps), from: GymSet(kg: b.kg, reps: b.reps, done: b.at.map { Date(timeIntervalSince1970: $0) }))
        }
        if let l = saved.last[lib], l.kg > 0 { return (max: GymLoad.e1(l.kg, l.reps), from: l) }
        let l = level(lib)
        guard l > 0 else { return nil }
        return (max: l, from: nil)
    }

    static func working(_ max: Double, reps: Int) -> Double {
        ((max / (1 + Double(reps) / 30)) / 2.5).rounded() * 2.5
    }
}
