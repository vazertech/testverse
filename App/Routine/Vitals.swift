import Foundation

enum RtVital: Int, CaseIterable, Identifiable {
    case fibre, a, c, d, e, folate, b12, calcium, iron, magnesium, zinc, potassium, omega3
    var id: Int { rawValue }

    var name: String {
        switch self {
        case .fibre: return "Fibre"
        case .a: return "Vitamin A"
        case .c: return "Vitamin C"
        case .d: return "Vitamin D"
        case .e: return "Vitamin E"
        case .folate: return "Folate"
        case .b12: return "Vitamin B12"
        case .calcium: return "Calcium"
        case .iron: return "Iron"
        case .magnesium: return "Magnesium"
        case .zinc: return "Zinc"
        case .potassium: return "Potassium"
        case .omega3: return "Omega-3"
        }
    }
    var small: String { name.prefix(1).lowercased() + name.dropFirst() }

    var unit: String {
        switch self {
        case .fibre, .omega3: return "g"
        case .a, .folate, .b12: return "µg"
        case .d: return "IU"
        default: return "mg"
        }
    }

    var need: Double {
        switch self {
        case .fibre: return 30
        case .a: return 1000
        case .c: return 80
        case .d: return 600
        case .e: return 15
        case .folate: return 300
        case .b12: return 2.2
        case .calcium: return 1000
        case .iron: return 19
        case .magnesium: return 440
        case .zinc: return 17
        case .potassium: return 3500
        case .omega3: return 2.2
        }
    }
    var floor: Double {
        switch self {
        case .fibre: return 25
        case .a: return 460
        case .c: return 65
        case .d: return 400
        case .e: return 12
        case .folate: return 250
        case .b12: return 2
        case .calcium: return 800
        case .iron: return 11
        case .magnesium: return 370
        case .zinc: return 14
        case .potassium: return 2500
        case .omega3: return 1.6
        }
    }

    var does: String {
        switch self {
        case .fibre: return "Gut"
        case .a: return "Skin, eyes"
        case .c: return "Skin, immunity"
        case .d: return "Bones, muscles, immunity"
        case .e: return "Protects skin and cells"
        case .folate: return "Blood, new cells"
        case .b12: return "Nerves, blood, energy"
        case .calcium: return "Bones, muscles"
        case .iron: return "Blood, energy"
        case .magnesium: return "Muscles, nerves"
        case .zinc: return "Skin, healing, immunity"
        case .potassium: return "Blood pressure, muscles"
        case .omega3: return "Heart, brain"
        }
    }
    var bySun: Bool { self == .d }

    static func number(_ x: Double) -> String {
        if x < 9.95 {
            let r = (x * 10).rounded() / 10
            return r == r.rounded() ? String(Int(r)) : String(format: "%.1f", r)
        }
        var s = String(Int(x.rounded())), out = ""
        while s.count > 3 { out = "," + String(s.suffix(3)) + out; s = String(s.dropLast(3)) }
        return s + out
    }
    func said(_ x: Double) -> String { Self.number(x) + " " + unit }
    func beside(_ x: Double) -> String { Self.number(x) + " of " + said(need) }
}

struct RtVitals: Equatable {
    enum State { case low, near, enough }
    var v = [Double](repeating: 0, count: RtVital.allCases.count)

    subscript(_ x: RtVital) -> Double { v[x.rawValue] }

    mutating func add(_ one: [Double], _ n: Double) {
        guard one.count == v.count else { return }
        for i in v.indices { v[i] += one[i] * n }
    }
    static func mean(_ all: [RtVitals]) -> RtVitals? {
        guard !all.isEmpty else { return nil }
        var out = RtVitals()
        for x in all { out.add(x.v, 1 / Double(all.count)) }
        return out
    }

    func part(_ x: RtVital) -> Double { self[x] / x.need }
    func state(_ x: RtVital) -> State {
        self[x] < x.floor ? .low : part(x) < 0.95 ? .near : .enough
    }
    func all(_ s: State) -> [RtVital] {
        RtVital.allCases.filter { !$0.bySun && state($0) == s }.sorted { part($0) < part($1) }
    }

    var line: String {
        let low = all(.low).map(\.small)
        guard !low.isEmpty else { return "Nothing is low lately" }
        let more = low.count - 3
        if more > 0 { return "Low lately: " + low.prefix(3).joined(separator: ", ") + " and \(more) more" }
        return "Low lately: " + (low.count == 1 ? low[0] : low.dropLast().joined(separator: ", ") + " and " + low[low.count - 1])
    }
}

enum RtVitalFoods {
    static let all: [String: [Double]] = {
        guard let u = Bundle.main.url(forResource: "nutrients", withExtension: "json"), let d = try? Data(contentsOf: u) else { return [:] }
        return read(d)
    }()
    static func read(_ d: Data) -> [String: [Double]] { (try? JSONDecoder().decode([String: [Double]].self, from: d)) ?? [:] }

    static let quick = ["roasted chana", "peanuts", "boiled chana", "sprouts", "banana", "guava", "orange", "almonds", "walnuts", "curd", "milk",
                        "salad", "carrot", "cucumber", "tomato", "apple", "papaya", "kiwi", "pomegranate", "amla", "strawberries", "grapes",
                        "pineapple", "dates", "makhana", "boiled peanuts", "paneer", "egg", "greek yogurt", "chaach", "mixed seeds", "chia seeds", "flax seeds",
                        "cashews", "pistachios", "trail mix", "coconut water", "oats", "whey", "protein bar"]

    static func best(_ x: RtVital, _ table: [String: [Double]], count: Int = 3, skip: (String) -> Bool = { _ in false }) -> [String] {
        let some: [(key: String, part: Double)] = quick.compactMap { k in
            guard !skip(k), let one = table[k], one.indices.contains(x.rawValue) else { return nil }
            let p = one[x.rawValue] / x.need
            return p >= 0.05 ? (key: k, part: min(0.5, p)) : nil
        }
        let ranked = some.enumerated().sorted { $0.element.part == $1.element.part ? $0.offset < $1.offset : $0.element.part > $1.element.part }
        return ranked.prefix(count).map { $0.element.key }
    }
}
