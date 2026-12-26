import Foundation

struct YearGoal: Codable, Equatable, Identifiable {
    var id = UUID().uuidString.lowercased()
    var year: Int
    var text: String
    var many = true
    var target = 100
    var source = ""
    var at = ""
    var by = 12
    var done = ""
}

struct YearAim: Equatable {
    var text: String
    var word: String
}

struct YearKept: Codable {
    var goals: [YearGoal] = []
    var aims: [String: String]?
}

struct YearFacts: Equatable {
    var gym = false
    var up = ""
    var bed = ""
    var did: Set<String> = []
}

enum YearRule {
    struct State: Equatable {
        var value: String
        var unit = ""
        var line = ""
        var part = 0.0
        var met = false
    }

    static let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    static let slack = 5

    static let best = "Reach your best self"

    static func aim(_ aims: [String: String], _ day: String, yearly: Bool = false) -> YearAim {
        let year = String(day.prefix(4)), month = String(day.prefix(7))
        if !yearly, let own = aims[month], !own.isEmpty { return YearAim(text: own, word: name(month: day)) }
        let own = aims[year] ?? ""
        return YearAim(text: own.isEmpty ? best : own, word: year)
    }

    static func set(_ aims: [String: String], _ key: String, _ text: String) -> [String: String] {
        let t = text.trimmingCharacters(in: .whitespacesAndNewlines)
        var out = aims
        out[key] = t.isEmpty || (key.count == 4 && t == best) ? nil : t
        return out
    }

    static func name(month day: String) -> String { months[min(12, max(1, Int(day.dropFirst(5).prefix(2)) ?? 1)) - 1] }

    static func short(_ month: Int) -> String { String(months[min(12, max(1, month)) - 1].prefix(3)) }
    static func short(day: String) -> String { "\(Int(day.suffix(2)) ?? 0) " + short(Int(day.dropFirst(5).prefix(2)) ?? 1) }

    static func early(_ a: String, _ b: String) -> Bool {
        guard let x = RTime.mins(a), let y = RTime.mins(b) else { return false }
        return (x - y + 2160) % 1440 - 720 <= slack
    }

    static func counts(_ g: YearGoal, _ f: YearFacts) -> Bool {
        switch g.source {
        case "": return false
        case "gym": return f.gym
        case "up": return !f.up.isEmpty && early(f.up, g.at)
        case "bed": return !f.bed.isEmpty && early(f.bed, g.at)
        default: return f.did.contains(g.source)
        }
    }

    static func days(_ g: YearGoal, _ facts: [String: YearFacts]) -> [String] {
        if !g.many { return g.done.isEmpty ? [] : [g.done] }
        let year = String(g.year) + "-"
        return facts.filter { $0.key.hasPrefix(year) && counts(g, $0.value) }.keys.sorted()
    }

    static func state(_ g: YearGoal, _ days: [String], today: String) -> State {
        g.many ? many(g, days, today) : once(g, today)
    }

    private static func once(_ g: YearGoal, _ today: String) -> State {
        if !g.done.isEmpty { return State(value: "Done", line: "On " + short(day: g.done), part: 1, met: true) }
        let y = Int(today.prefix(4)) ?? g.year, m = Int(today.dropFirst(5).prefix(2)) ?? 1
        let left = (g.year - y) * 12 + g.by - m
        let value = "By " + short(g.by)
        if g.year < y { return State(value: value, line: "Not done") }
        if left < 0 { return State(value: value, line: "Still open") }
        if left == 0 { return State(value: value, line: "This month") }
        return State(value: value, line: g.year > y ? String(g.year) : left == 1 ? "Next month" : "\(left) months left")
    }

    private static func many(_ g: YearGoal, _ days: [String], _ today: String) -> State {
        let n = days.count, goal = max(1, g.target)
        var s = State(value: String(n), unit: "of \(goal)", part: min(1, Double(n) / Double(goal)), met: n >= goal)
        s.line = g.source.isEmpty ? "Nothing counts for it yet" : s.met ? "Reached on " + short(day: days[goal - 1]) : pace(g, goal - n, days, today)
        return s
    }

    private static func pace(_ g: YearGoal, _ left: Int, _ days: [String], _ today: String) -> String {
        let first = String(g.year) + "-01-01", end = String(g.year) + "-12-31"
        if today > end { return "\(left) short" }
        var open = apart(max(today, first), end) + 1
        if days.contains(today) { open -= 1 }
        let here = today < first ? "" : " from here"
        if open < left || open <= 14 { return "\(left) to go, \(open) " + (open == 1 ? "day" : "days") + " left" }
        let week = Double(left) * 7 / Double(open), month = Double(left) * 30.4 / Double(open)
        if week > 6 { return "Every day" + here }
        if week >= 0.95 { return "\(Int((week - 0.05).rounded(.up))) a week" + here }
        if month >= 0.95 { return "\(Int((month - 0.05).rounded(.up))) a month" + here }
        return "\(left) to go"
    }

    static func apart(_ a: String, _ b: String) -> Int { number(b) - number(a) }

    private static func number(_ day: String) -> Int {
        let p: [Int] = day.split(separator: "-").compactMap { Int($0) }
        guard p.count == 3 else { return 0 }
        let late = p[1] > 2
        let y = late ? p[0] : p[0] - 1
        return 365 * y + y / 4 - y / 100 + y / 400 + (153 * (late ? p[1] - 3 : p[1] + 9) + 2) / 5 + p[2] - 1
    }
}
