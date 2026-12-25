import Foundation

struct StorySpring: Equatable {
    var response = 0.36
    var damping = 0.92

    static let page = StorySpring(response: 0.36, damping: 0.95)
    static let side = StorySpring(response: 0.34, damping: 0.94)
    static let open = StorySpring(response: 0.42, damping: 0.86)
    static let shut = StorySpring(response: 0.34, damping: 0.90)

    func step(_ x: Double, _ v: Double, to goal: Double, _ dt: Double) -> (x: Double, v: Double) {
        guard dt > 0 else { return (x, v) }
        let w = 2 * Double.pi / max(response, 0.01), d = x - goal, z = min(max(damping, 0.05), 1)
        if z >= 0.9999 {
            let b = v + w * d, e = exp(-w * dt)
            return (goal + (d + b * dt) * e, (v - w * b * dt) * e)
        }
        let wd = w * (1 - z * z).squareRoot(), a = d, b = (v + z * w * d) / wd, e = exp(-z * w * dt), c = cos(wd * dt), s = sin(wd * dt)
        return (goal + e * (a * c + b * s), e * ((wd * b - z * w * a) * c - (wd * a + z * w * b) * s))
    }

    static func rests(_ x: Double, _ v: Double, _ goal: Double, near: Double) -> Bool { abs(x - goal) < near && abs(v) < near * 12 }
}

enum StoryMath {
    static func clamp(_ x: Double, _ a: Double = 0, _ b: Double = 1) -> Double { min(max(x, a), b) }
    static func mix(_ a: Double, _ b: Double, _ t: Double) -> Double { a + (b - a) * t }
    static func part(_ x: Double, _ a: Double, _ b: Double) -> Double { b == a ? (x >= b ? 1 : 0) : clamp((x - a) / (b - a)) }
    static func ease(_ t: Double) -> Double { let x = clamp(t); return x * x * (3 - 2 * x) }
    static func rubber(_ over: Double, _ size: Double) -> Double {
        guard size > 0 else { return 0 }
        let a = abs(over)
        return (over < 0 ? -1 : 1) * (1 - 1 / (a * 0.55 / size + 1)) * size
    }

    static func snap(_ y: Double, speed: Double, open: Double) -> Double? {
        guard y < open else { return nil }
        if speed > 260 { return open }
        if speed < -260 { return 0 }
        return y > open * 0.42 ? open : 0
    }

    static func side(_ pos: Double, from: Int, speed: Double, count: Int) -> Int {
        let ahead = pos + speed * 0.16 - Double(from)
        let step = ahead > 0.42 ? 1 : ahead < -0.42 ? -1 : 0
        return min(max(from + step, 0), max(count - 1, 0))
    }

    static func closes(_ dy: Double, speed: Double, height: Double) -> Bool { speed > 700 || (dy > height * 0.16 && speed > -200) }

    static func reads(_ x: Double, _ n: Int) -> Int { n < 2 ? 0 : min(max(Int((x * Double(n - 1)).rounded()), 0), n - 1) }
    static func bar(_ x: Double, _ n: Int) -> Int { n < 1 ? 0 : min(max(Int(x * Double(n)), 0), n - 1) }

    static func cue(_ cues: [Double], at t: Double) -> Int? { cues.lastIndex { $0 <= t + 0.0001 } }
}

struct StorySeen: Codable, Equatable {
    var marks: [String: String] = [:]
    var days: [String: String] = [:]
    var told: [String: String] = [:]

    func fresh(_ id: String, _ mark: String) -> Bool { marks[id] != mark }
    mutating func see(_ id: String, _ mark: String, _ day: String) { marks[id] = mark; days[id] = day }

    static func order<T>(_ all: [T], fresh: (T) -> Bool) -> [T] { all.filter(fresh) + all.filter { !fresh($0) } }

    private static let small: Set<String> = ["the", "a", "an", "to", "of", "in", "on", "for", "and", "as", "at", "by", "is", "are", "with", "after", "from", "its", "it", "after", "over"]
    static func words(_ title: String) -> Set<String> {
        Set(title.lowercased().split { !$0.isLetter && !$0.isNumber }.map(String.init)).subtracting(small)
    }
    static func same(_ a: Set<String>, _ b: Set<String>) -> Bool {
        let both = Double(a.intersection(b).count), any = Double(a.union(b).count)
        return any > 0 && both >= 3 && both / any >= 0.6
    }
    func old(_ title: String, today: String) -> Bool {
        let w = Self.words(title)
        return told.contains { $0.value < today && ($0.key == title || Self.same(Self.words($0.key), w)) }
    }
    mutating func tell(_ title: String, _ day: String) { if told[title] == nil { told[title] = day } }

    mutating func tidy(before cut: String) {
        told = told.filter { $0.value >= cut }
        let gone = Set(days.filter { $0.value < cut }.map(\.key))
        marks = marks.filter { !gone.contains($0.key) }
        days = days.filter { !gone.contains($0.key) }
    }
}
