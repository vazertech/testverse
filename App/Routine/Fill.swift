import Foundation

enum RtGap {
    struct Food: Equatable {
        var key: String
        var cat = ""
        var n = 1.0
        var kcal = 0.0
        var grams = false
        var c = false
    }
    struct Meal {
        var id: String
        var name: String
        var usual: [Food]
        var plan: [Food]?
        var had: [Food]?
        var waits = false
    }
    struct Extra: Equatable {
        var food: Food
        var from = ""
    }
    struct Filler { var food: Food; var most: Double }

    static let least = 100.0
    static let rows = 3
    static let order = ["roasted chana", "peanuts", "banana", "almonds", "makhana"]
    static let afterGym = ["banana", "almonds", "peanuts"]

    static func kind(_ f: Food) -> String? {
        if f.key.hasPrefix("whey") { return "whey" }
        if f.key.hasSuffix("milk") { return "milk" }
        if f.key == "curd" || f.key == "greek yogurt" { return "curd" }
        if f.key.hasSuffix("salad") || f.key == "cucumber" { return "salad" }
        if f.cat == "Fruits" { return f.c ? "fresh" : "fruit" }
        if f.cat == "Nuts & seeds" || ["roasted chana", "boiled chana", "sprouts", "makhana"].contains(f.key) { return "nuts" }
        return nil
    }
    private static let first = ["fresh", "salad", "whey", "milk", "curd", "fruit", "nuts"]
    private static func rank(_ f: Food) -> Int { kind(f).flatMap { first.firstIndex(of: $0) } ?? first.count }
    private static func makesUp(_ had: Food, for missed: Food) -> Bool {
        guard let a = kind(had), let b = kind(missed) else { return false }
        return a == b || (a == "fresh" && b == "fruit")
    }

    static func room(_ m: Meal) -> Double {
        let shake = m.usual.contains { kind($0) == "whey" }
        switch m.id {
        case "snack": return shake ? 250 : 400
        case "shake": return 200
        default: return 300
        }
    }

    static func extras(_ meals: [Meal], fillers: [Filler]) -> [String: [Extra]] {
        var out: [String: [Extra]] = [:], due: [Extra] = [], gap = 0.0, used: [String: Double] = [:]
        func kcal(_ list: [Food]) -> Double { list.map(\.kcal).reduce(0, +) }
        func settle(_ got: [Food]) {
            for h in got {
                if let j = due.firstIndex(where: { $0.food.key == h.key }) ?? due.firstIndex(where: { makesUp(h, for: $0.food) }) { due.remove(at: j) }
            }
        }
        for (i, m) in meals.enumerated() {
            if m.had == nil, let plan = m.plan {
                settle(plan.filter { p in !m.usual.contains { $0.key == p.key } })
                gap -= max(0, kcal(plan) - kcal(m.usual))
            }
            var count = used
            for x in meals[i...] where x.had == nil && x.waits {
                for y in x.plan ?? x.usual { count[y.key, default: 0] += y.n }
            }
            let add = pick(m, due, gap, fillers, count)
            if !add.isEmpty { out[m.id] = add }
            if let had = m.had {
                gap += kcal(m.usual) - kcal(had)
                var more = had
                for u in m.usual {
                    if let j = more.firstIndex(where: { $0.key == u.key }) { more.remove(at: j) } else if kind(u) != nil { due.append(Extra(food: u, from: m.name)) }
                }
                settle(more)
                for h in had { used[h.key, default: 0] += h.n }
            } else if m.waits {
                for x in add {
                    gap -= x.food.kcal
                    used[x.food.key, default: 0] += x.food.n
                    if let j = due.firstIndex(of: x) { due.remove(at: j) }
                }
            }
        }
        return out
    }

    private static func pick(_ m: Meal, _ due: [Extra], _ gap: Double, _ fillers: [Filler], _ count: [String: Double]) -> [Extra] {
        var add: [Extra] = [], left = room(m)
        func there(_ key: String) -> Bool { (m.plan ?? m.usual).contains { $0.key == key } || add.contains { $0.food.key == key } }
        var ranked: [Extra] = []
        for r in 0...first.count { ranked += due.filter { rank($0.food) == r } }
        for x in ranked where add.count < rows && !there(x.food.key) && x.food.kcal <= left {
            add.append(x)
            left -= x.food.kcal
        }
        var open = gap - due.map(\.food.kcal).reduce(0, +)
        for key in (m.id == "shake" ? afterGym : order) where add.count < rows && open >= least {
            guard let f = fillers.first(where: { $0.food.key == key }), !there(key), f.food.kcal <= left,
                  (count[key] ?? 0) + f.food.n <= f.most + 0.01 else { continue }
            add.append(Extra(food: f.food))
            left -= f.food.kcal
            open -= f.food.kcal
        }
        return add
    }
}
