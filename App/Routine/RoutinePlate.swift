import SwiftUI

struct RtPart: Hashable {
    var meal = ""
    var food: RtFood?
    var n = 1.0
    var grams = false
    var typed = ""
    var have = true
    var from: String?

    var kcal: Double { (food?.kcal ?? 0) * n }
    var protein: Double { (food?.protein ?? 0) * n }
    var carbs: Double { (food?.carbs ?? 0) * n }
    var fat: Double { (food?.fat ?? 0) * n }

    static func serving(_ f: RtFood) -> (count: Double, unit: String) {
        let w = f.serving.split(separator: " ").map(String.init)
        guard let first = w.first else { return (1, "") }
        let unit = w.count > 1 ? w[1] : ""
        guard let c = Double(first) else { return (1, unit) }
        if unit == "g" { return (c, "g") }
        return (c, ["medium", "plain", "small", "serving"].contains(unit) ? (w.count > 2 && unit == "small" ? w[2] : "") : unit)
    }
    static func weighed(_ f: RtFood) -> Bool { f.grams != nil && (f.serving.contains(" g") || f.serving.hasPrefix("a ")) }
    private static let cups: Set<String> = ["glass"]
    private static func num(_ x: Double) -> String {
        let r = (x * 100).rounded() / 100
        return r == r.rounded() ? String(Int(r)) : String(format: r * 10 == (r * 10).rounded() ? "%.1f" : "%.2f", r)
    }
    private static func many(_ unit: String, _ c: Double) -> String {
        let one = unit.hasSuffix("ss") ? unit : unit.hasSuffix("s") ? String(unit.dropLast()) : unit
        if c <= 1 || ["katori", "tbsp", "tsp", "g", ""].contains(one) { return one }
        return one == "half" || one == "halve" ? "halves" : one + (one.hasSuffix("ss") ? "es" : "s")
    }
    var amount: String {
        guard let f = food else { return "" }
        if grams, let g = f.grams { return "\(Int((g * n).rounded())) " + (Self.cups.contains(Self.serving(f).unit) ? "ml" : "g") }
        let s = Self.serving(f), c = s.count * n
        return Self.num(c) + (s.unit.isEmpty ? "" : " " + Self.many(s.unit, c))
    }
    var title: String {
        guard let f = food else { return typed }
        let s = Self.serving(f), name = f.name.lowercased()
        if s.unit == "eggs" { return words }
        let several = !grams && s.unit.isEmpty && s.count * n > 1 && ["Eggs", "Fruits", "Sabzi & sides"].contains(f.cat) && !name.hasSuffix("s")
        let es = ["to", "go", "ch", "sh"].contains { name.hasSuffix($0) }
        return amount + " " + name + (several ? (es ? "es" : "s") : "")
    }
    var head: String { let t = title; return t.prefix(1).uppercased() + String(t.dropFirst()) }
    var words: String {
        guard let f = food else { return typed }
        let name = f.name.lowercased(), s = Self.serving(f), c = s.count * n
        if grams { return amount + " " + name }
        if s.unit == "eggs" {
            if f.key.hasSuffix("omelette") { return Self.num(c) + " egg " + name }
            return Self.num(n) + (n > 1 ? " plates " : " plate ") + name
        }
        if s.count > 1 {
            var unit = " " + Self.many(s.unit, max(c, 2))
            if s.unit.isEmpty { unit = c > 3 && s.count >= 4 ? "" : " pieces" }
            return Self.num(c) + unit + " " + name
        }
        return amount + " " + name
    }

    static func step(_ f: RtFood, _ grams: Bool) -> Double {
        if grams, let g = f.grams { return (g >= 200 ? 50 : g >= 100 ? 25 : g >= 50 ? 10 : 5) / g }
        let s = serving(f)
        if s.unit == "eggs" { return f.key.hasSuffix("omelette") ? 1 / s.count : 0.5 }
        if s.count > 1 { return s.count >= 10 ? 5 / s.count : s.count >= 4 ? 2 / s.count : 1 / s.count }
        return ["", "slice", "bottle", "can", "pack", "piece", "bar"].contains(s.unit) ? 1 : 0.5
    }
    var step: Double { food.map { Self.step($0, grams) } ?? 1 }
    mutating func add(_ by: Int) {
        let k = (n / step).rounded() + Double(by)
        n = min(20, max(1, k) * step)
    }
}

enum RtPlan {
    private static let eggs = try? NSRegularExpression(pattern: #"^(\d+)[\s-]*eggs?[\s-]+(?:masala\s+)?omelet"#, options: .caseInsensitive)
    private static let count = try? NSRegularExpression(pattern: #"^(\d+(?:\.\d+)?)\s*(kg|gms?|grams?|g|ml|l)?\b"#, options: .caseInsensitive)

    static func parts(_ text: String, meal: String = "") -> [RtPart] {
        text.split { ",+&;\n".contains($0) }.map { $0.trimmingCharacters(in: .whitespaces) }.filter { !$0.isEmpty }.map { part($0, meal) }
    }

    static func part(_ w: String, _ meal: String = "") -> RtPart {
        guard let f = RtFoods.named(w).first else { return RtPart(meal: meal, typed: w) }
        var p = RtPart(meal: meal, food: f, grams: RtPart.weighed(f))
        let all = NSRange(w.startIndex..., in: w), s = RtPart.serving(f)
        func group(_ m: NSTextCheckingResult, _ i: Int) -> String { Range(m.range(at: i), in: w).map { String(w[$0]) } ?? "" }
        if s.unit == "eggs", let m = eggs?.firstMatch(in: w, range: all), let c = Double(group(m, 1)) {
            p.n = c / s.count
        } else if let m = count?.firstMatch(in: w, range: all), let c = Double(group(m, 1)) {
            let u = group(m, 2).lowercased()
            if !u.isEmpty {
                p.grams = f.grams != nil
                p.n = f.grams.map { c * (u == "kg" || u == "l" ? 1000 : 1) / $0 } ?? 1
            } else {
                let said = ["piece", "stick", "halves", "square", "slice", "tbsp"].contains { w.lowercased().contains(" " + $0) }
                p.n = s.count > 1 && s.unit != "eggs" && (said || (s.count >= 4 && c > 3)) ? c / s.count : c
            }
        }
        p.n = min(20, max(0.1, p.n))
        return p
    }

    static func marked(_ parts: [RtPart], _ have: Bool) -> [RtPart] {
        var all = parts
        for i in all.indices { all[i].have = have }
        return all
    }
    static func whole(_ parts: [RtPart]) -> [RtPart] {
        var all = parts
        for i in all.indices where all[i].from == nil { all[i].have = true }
        return all
    }
    static func text(_ parts: [RtPart]) -> String { String(parts.map(\.words).joined(separator: ", ").prefix(300)) }
    static func total(_ parts: [RtPart]) -> String {
        "\(Int(parts.map(\.kcal).reduce(0, +).rounded())) kcal, \(Int(parts.map(\.protein).reduce(0, +).rounded())) g protein"
    }

    private static func role(_ f: RtFood) -> String {
        switch f.key {
        case "roasted chana", "makhana", "boiled chana", "sprouts", "corn": return "nut"
        case "greek yogurt": return "shake"
        default: break
        }
        switch f.cat {
        case "Rotis & breads": return "grain"
        case "Rice & grains": return f.kcal >= 300 ? "dish" : "grain"
        case "Dals & legumes": return "pulse"
        case "Sabzi & sides": return "veg"
        case "Paneer, soya & tofu", "Eggs", "Chicken, meat & fish": return "protein"
        case "Fruits": return "fruit"
        case "Nuts & seeds": return "nut"
        case "Dairy": return "dairy"
        case "Protein & supplements": return "shake"
        case "Breakfast & South Indian": return "breakfast"
        case "Drinks": return "drink"
        case "Sweets": return "sweet"
        case "Fast food & meals": return "dish"
        default: return "snack"
        }
    }
    private static let near: [String: Set<String>] = [
        "grain": ["grain"], "pulse": ["pulse"], "veg": ["veg"], "protein": ["protein", "shake"], "fruit": ["fruit"], "nut": ["nut"],
        "dairy": ["dairy"], "shake": ["shake", "protein"], "breakfast": ["breakfast", "grain"], "drink": ["drink", "dairy"],
        "sweet": ["sweet", "fruit"], "dish": ["dish"], "snack": ["snack", "nut"]]
    private static let sides: Set<String> = ["ghee", "butter", "cream", "pickle", "chutney", "papad", "cucumber", "sugar", "honey", "jam",
                                             "creatine", "bcaa", "multivitamin", "raisins", "mass gainer", "cheese", "diet coke", "black coffee",
                                             "lemon", "onion", "radish", "lettuce", "ketchup", "mayonnaise", "cooking oil", "egg yolk",
                                             "milk powder", "condensed milk", "khoya", "probiotic drink", "green tea", "jaljeera", "soda water",
                                             "electrolytes", "olives", "salsa", "guacamole", "cheese dip", "soy sauce", "cream cheese", "amla", "tahini", "jaggery", "candy", "nutella", "maple syrup", "pre workout"]
    private static let rare: Set<String> = [
        "couscous", "millet", "sama rice", "kuttu puri", "rice roti", "sourdough", "tortilla", "bagel", "croissant", "risotto",
        "kulthi dal", "moth dal", "edamame", "falafel", "gatte ki sabzi",
        "arbi", "parwal", "kundru", "gawar", "turnip sabzi", "raw banana sabzi", "lotus root", "suran", "drumstick sabzi", "zucchini",
        "baby corn", "undhiyu", "avial", "poriyal", "caesar salad", "greek salad", "coleslaw", "roasted potatoes",
        "tempeh", "tofu bhurji", "tofu curry", "chilli tofu", "shakshuka", "protein chips", "protein cookie", "casein",
        "nihari", "haleem", "shami kebab", "salmon", "sardines", "crab", "chicken salami", "chicken sausage",
        "prunes", "dragon fruit", "singhara", "persimmon", "ber", "apricot", "mulberries", "grapefruit", "ripe jackfruit", "raw mango", "avocado",
        "custard apple", "jamun", "hazelnuts", "sesame seeds", "flax seeds", "almond butter", "almond milk", "oat milk", "vegetable juice",
        "sweet rice", "fruit cream", "modak", "ghevar", "balushahi", "malpua", "gujiya", "mysore pak", "cham cham", "baklava", "crackers",
        "asparagus", "pasta salad", "turkey", "bacon", "pork", "beef", "liver", "dahi chura", "bruschetta", "kefir", "passion fruit",
        "star fruit", "dried cranberries", "brazil nuts", "pine nuts", "falooda", "jelly",
        "thai curry", "pad thai", "ramen", "thukpa", "sushi", "lasagna", "cocktail", "breezer", "kombucha", "thandai"]

    static func fit(_ f: RtFood, _ k: Double, _ p: Double) -> (part: RtPart, off: Double) {
        let grams = RtPart.weighed(f), step = RtPart.step(f, grams)
        let top = f.grams != nil || RtPart.serving(f).unit == "eggs" ? 3.0 : f.key == "egg" || f.kcal < 80 ? 6.0 : 3.0
        var best = (part: RtPart(food: f, n: step, grams: grams), off: Double.infinity), n = step
        while n <= top + 0.001 {
            let dk = abs(f.kcal * n - k) / max(k, 60), dp = (f.protein * n - p) / max(p, 6)
            let off = dk + (dp < 0 ? -dp : dp * 0.4)
            if off < best.off - 0.0001 { best = (RtPart(food: f, n: n, grams: grams), off) }
            n += step
        }
        return best
    }

    static func instead(of x: RtPart) -> [RtPart] {
        guard let f = x.food else { return [] }
        let kinds = near[role(f)] ?? [], liked = RtFoods.liked
        var found: [(RtPart, Double)] = RtFoods.all.compactMap { o -> (RtPart, Double)? in
            guard o.key != f.key, kinds.contains(role(o)), !sides.contains(o.key), o.kcal > 0,
                  liked[o.key] != nil || !rare.contains(o.key) else { return nil }
            let r = fit(o, x.kcal, x.protein)
            let meat = o.cat.hasPrefix("Chicken") && f.cat != o.cat && liked[o.key] == nil ? 0.2 : 0.0
            return (r.part, r.off + meat - (liked[o.key] == nil ? 0 : 0.15))
        }
        found.sort { $0.1 == $1.1 ? $0.0.words < $1.0.words : $0.1 < $1.1 }
        let close = found.filter { $0.1 <= 0.6 }
        return (close.count >= 4 ? Array(close.prefix(14)) : Array(found.prefix(4))).map { var p = $0.0; p.meal = x.meal; return p }
    }

    static func differs(_ a: RtPart, from b: RtPart) -> String {
        let k = Int((a.kcal - b.kcal).rounded()), p = Int((a.protein - b.protein).rounded())
        var out: [String] = []
        if abs(k) > 15 { out.append("\(abs(k)) kcal " + (k > 0 ? "more" : "less")) }
        if abs(p) > 1 { out.append("\(abs(p)) g protein " + (p > 0 ? "more" : "less")) }
        return out.isEmpty ? "About the same" : out.joined(separator: ", ")
    }
}

extension RoutineStore {
    static func foodKeys(_ b: RBlock) -> [String] {
        b.meal.isEmpty ? [] : b.meal == "snack" && b.title.lowercased().contains("shake") ? ["snack", "shake"] : [b.meal]
    }
    func defaultFood(_ day: String, _ meal: String) -> String {
        RtWeekRule.applying(rules(day), to: settings.meals[meal] ?? "")
    }
    func food(_ day: String, _ meal: String) -> String { dayData(day).meals?[meal] ?? defaultFood(day, meal) }
    func foodSuggestions(_ day: String) -> [String] {
        settings.meals.keys.map { defaultFood(day, $0) }.filter { !$0.isEmpty }.sorted()
    }
    func changedByRule(_ day: String, _ block: RBlock) -> Bool {
        Self.foodKeys(block).contains { defaultFood(day, $0) != (settings.meals[$0] ?? "") }
    }
    func food(_ day: String, _ b: RBlock) -> String { Self.foodKeys(b).map { food(day, $0) }.filter { !$0.isEmpty }.joined(separator: ", ") }
    func usualFood(_ day: String, _ b: RBlock) -> String { Self.foodKeys(b).map { defaultFood(day, $0) }.filter { !$0.isEmpty }.joined(separator: ", ") }
    func parts(_ day: String, _ b: RBlock) -> [RtPart] { Self.foodKeys(b).flatMap { RtPlan.parts(food(day, $0), meal: $0) } }

    func menu(_ day: String, _ b: RBlock) -> [RtPart] {
        func with(_ own: [RtPart]) -> [RtPart] {
            let there = Set(own.map { $0.food?.key ?? $0.typed })
            return own + extras(day, b).filter { !there.contains($0.food?.key ?? $0.typed) }
        }
        guard let a = answers(day)[b.key], !a.isOpen, a.choice == "planned" || a.choice == "other" else { return with(RtPlan.marked(parts(day, b), false)) }
        let had = ate(day, b), there = Set(had.map { $0.food?.key ?? $0.typed })
        let usual: [RtPart] = Self.foodKeys(b).flatMap { RtPlan.parts(defaultFood(day, $0), meal: $0) }
        return with(had + RtPlan.marked(usual.filter { !there.contains($0.food?.key ?? $0.typed) }, false))
    }
    func extras(_ day: String, _ b: RBlock) -> [RtPart] {
        guard day == RTime.today() else { return [] }
        let now = RTime.nowRel()
        if let f = filled, f.day == day, f.at == now { return f.all[b.id] ?? [] }
        let made = fill(day)
        filled = (day, now, made)
        return made[b.id] ?? []
    }
    private func fill(_ day: String) -> [String: [RtPart]] {
        func foods(_ list: [RtPart]) -> [RtGap.Food] {
            list.map { p -> RtGap.Food in
                guard let f = p.food else { return RtGap.Food(key: p.typed.lowercased(), n: p.n) }
                let c: Double = RtVitalFoods.all[f.key]?[RtVital.c.rawValue] ?? 0
                return RtGap.Food(key: f.key, cat: f.cat, n: p.n, kcal: p.kcal, grams: p.grams, c: c >= 30)
            }
        }
        let said = answers(day)
        var meals: [(start: Int, meal: RtGap.Meal)] = []
        for b in blocks(day) where b.of.isEmpty && !isOff(b, day) {
            if b.kind == "meal" {
                let told = said[b.key].map { !$0.isOpen } ?? false, usual = usualFood(day, b), plan = food(day, b)
                var m = RtGap.Meal(id: b.id, name: Self.head(b.title), usual: foods(RtPlan.parts(usual)))
                if told { m.had = foods(ate(day, b)) } else { m.waits = phase(day, b) != .over }
                if !told && plan != usual { m.plan = foods(RtPlan.parts(plan)) }
                meals.append((b.start, m))
            } else if let o = insteadOn(day, b), o.pick == RtInstead.food {
                meals.append((b.start, RtGap.Meal(id: b.id, name: b.title, usual: [], had: foods(RtPlan.parts(o.typed)))))
            }
        }
        guard meals.contains(where: { $0.meal.had != nil }) else { return [:] }
        let much: [(String, Double)] = [("40 g roasted chana", 90.0 / 30), ("20 g peanuts", 2), ("1 banana", 2), ("10 almonds", 2), ("1 bowl makhana", 2)]
        var fillers: [RtGap.Filler] = []
        for (words, most) in much { for f in foods(RtPlan.parts(words)) { fillers.append(RtGap.Filler(food: f, most: most)) } }
        meals.sort { $0.start < $1.start }
        let made: [String: [RtGap.Extra]] = RtGap.extras(meals.map(\.meal), fillers: fillers)
        return made.mapValues { list -> [RtPart] in
            list.compactMap { x -> RtPart? in
                guard let f = RtFoods.byKey[x.food.key] else { return nil }
                return RtPart(food: f, n: x.food.n, grams: x.food.grams, have: false, from: x.from)
            }
        }
    }
    func plateText(_ day: String, _ b: RBlock) -> String {
        let own = food(day, b)
        if let a = answers(day)[b.key], !a.isOpen { return own }
        let there = Set(parts(day, b).map { $0.food?.key ?? $0.typed })
        let more = extras(day, b).filter { !there.contains($0.food?.key ?? $0.typed) }
        return ([own] + more.map(\.words)).filter { !$0.isEmpty }.joined(separator: ", ")
    }
    func ate(_ day: String, _ b: RBlock) -> [RtPart] {
        guard let a = answers(day)[b.key], !a.isOpen else { return [] }
        return a.choice == "planned" ? parts(day, b) : a.choice == "other" ? RtPlan.parts(a.note, meal: b.meal) : []
    }
    func setUsual(_ b: RBlock, _ parts: [RtPart]) {
        let keys = Self.foodKeys(b), parts = parts.filter { $0.from == nil }
        for k in keys { setMeal(k, RtPlan.text(parts.filter { $0.meal == k || (!keys.contains($0.meal) && k == keys.first) })) }
    }
    func short(_ day: String, _ b: RBlock, kcal: Double, protein: Double) -> RtShort {
        func sum(_ list: [RtPart]) -> (k: Double, p: Double) { (list.map(\.kcal).reduce(0, +), list.map(\.protein).reduce(0, +)) }
        var s = RtShort()
        let plan = sum(RtPlan.parts(usualFood(day, b)))
        s.meal = plan.k - kcal
        s.protein = plan.p - protein
        let said = answers(day)
        for x in blocks(day) where x.kind == "meal" && x.of.isEmpty && x.start < b.start && !isOff(x, day) {
            let want = sum(RtPlan.parts(usualFood(day, x))), had = sum(ate(day, x))
            s.before += want.k - had.k
            s.protein += want.p - had.p
            if said[x.key]?.isOpen ?? true { s.open.append(Self.head(x.title)) }
        }
        let instead = blocks(day).filter { $0.kind != "meal" && $0.of.isEmpty && $0.start < b.start }.compactMap { insteadOn(day, $0) }
        for o in instead where o.pick == RtInstead.food {
            let had = sum(RtPlan.parts(o.typed))
            s.before -= had.k
            s.protein -= had.p
        }
        return s
    }

    func unsay(_ day: String, _ b: RBlock) {
        guard let a = answers(day)[b.key], !a.isOpen, a.choice == "planned" || a.choice == "other" else { return }
        if a.choice == "planned" { for k in Self.foodKeys(b) { setFood(day, k, nil) } }
        answer(day, b, "planned", at: a.at, filed: true, open: true)
    }

    func setParts(_ day: String, _ b: RBlock, _ parts: [RtPart], every: Bool) {
        let keys = Self.foodKeys(b), parts = parts.filter { $0.from == nil || ($0.have && !every) }
        for k in keys {
            let t = RtPlan.text(parts.filter { $0.meal == k || (!keys.contains($0.meal) && k == keys.first) })
            if every { setMeal(k, t) }
            setFood(day, k, every || t == RtPlan.text(RtPlan.parts(defaultFood(day, k))) ? nil : t)
        }
        if let a = answers(day)[b.key], a.choice == "planned" {
            answer(day, b, "planned", at: a.at, filed: true)
        }
    }
}

struct RtShort {
    var meal = 0.0
    var before = 0.0
    var protein = 0.0
    var open: [String] = []
}

struct RtDiet: View {
    let name: String
    let had: [RtPart]
    let plan: [RtPart]
    var short: RtShort?
    var day = ""
    @ObservedObject private var look = Look.shared

    private func sum(_ list: [RtPart], _ of: KeyPath<RtPart, Double>) -> Double { list.map { $0[keyPath: of] }.reduce(0, +) }
    private static func whole(_ x: Double) -> String { String(Int(x.rounded())) }

    var body: some View {
        let eaten = sum(had, \.kcal), all = sum(plan, \.kcal)
        VStack(alignment: .leading, spacing: 18) {
            HStack(alignment: .center, spacing: 16) {
                figure(all)
                Spacer(minLength: 0)
                if short != nil { ring(eaten, all) }
            }
            HStack(alignment: .top, spacing: 14) {
                macro("Protein", sum(had, \.protein), sum(plan, \.protein))
                macro("Carbs", sum(had, \.carbs), sum(plan, \.carbs))
                macro("Fat", sum(had, \.fat), sum(plan, \.fat))
            }
            if let s = short { from(s) }
            if !day.isEmpty { RtVitalsRow(day: day) }
        }
        .rtCard(26)
    }

    @ViewBuilder private func figure(_ all: Double) -> some View {
        let total: Double = short.map { $0.meal + $0.before } ?? all
        let k: Int = short == nil ? Int(total.rounded()) : Int((total / 10).rounded()) * 10
        let grams: Int = short.map { Int($0.protein.rounded()) } ?? 0
        let over = short != nil && k <= -20, none = short != nil && !over && k < 20
        VStack(alignment: .leading, spacing: 2) {
            Text(short == nil ? "This meal" : over ? "Over the plan by " + low : "Deficit by " + low).font(.subheadline).foregroundStyle(.secondary)
            HStack(alignment: .firstTextBaseline, spacing: 5) {
                Text(none ? (grams >= 2 ? "\(grams) g" : "None") : String(abs(k))).font(.system(size: 44, weight: .semibold).monospacedDigit())
                    .contentTransition(.numericText()).lineLimit(1).minimumScaleFactor(0.7)
                if !none { Text("kcal").font(.title3).foregroundStyle(.secondary) } else if grams >= 2 { Text("protein").font(.title3).foregroundStyle(.secondary) }
            }
            if !none && grams >= 2 { Text("and \(grams) g protein").font(.subheadline.monospacedDigit()).foregroundStyle(.secondary) }
        }
        .accessibilityElement(children: .combine)
    }
    private var low: String { RoutineStore.low(RoutineStore.head(name)) }

    private func ring(_ eaten: Double, _ all: Double) -> some View {
        let part = all > 0 ? min(1, eaten / all) : 0
        return ZStack {
            Circle().stroke(RtFill.chip, lineWidth: 8).padding(4)
            Circle().trim(from: 0, to: part).stroke(look.accent.color, style: StrokeStyle(lineWidth: 8, lineCap: .round)).rotationEffect(.degrees(-90)).padding(4)
            VStack(spacing: 0) {
                Text(Self.whole(eaten)).font(.headline.monospacedDigit()).contentTransition(.numericText())
                Text("of " + Self.whole(all)).font(.caption2.monospacedDigit()).foregroundStyle(.secondary)
            }
            .lineLimit(1).minimumScaleFactor(0.7).padding(.horizontal, 10)
        }
        .frame(width: 92, height: 92)
        .animation(.snappy(duration: 0.3), value: part)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Self.whole(eaten) + " of " + Self.whole(all) + " kcal at this meal")
    }

    private func macro(_ title: String, _ have: Double, _ of: Double) -> some View {
        VStack(alignment: .leading, spacing: 7) {
            Text(title).font(.footnote).foregroundStyle(.secondary)
            HStack(alignment: .firstTextBaseline, spacing: 3) {
                Text(Self.whole(short == nil ? of : have)).font(.body.weight(.semibold).monospacedDigit()).contentTransition(.numericText())
                Text(short == nil ? "g" : "/ " + Self.whole(of) + " g").font(.footnote.monospacedDigit()).foregroundStyle(.secondary)
            }
            .lineLimit(1).minimumScaleFactor(0.8)
            if short != nil { RtBar(part: of > 0 ? min(1, have / of) : 0, tone: look.accent.color, empty: have <= 0) }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .accessibilityElement(children: .combine)
    }

    @ViewBuilder private func from(_ s: RtShort) -> some View {
        let where_ = abs(s.before) >= 15 ? Routine.deficitFrom(meal: s.meal, before: s.before) : ""
        if !where_.isEmpty || !s.open.isEmpty {
            VStack(alignment: .leading, spacing: 3) {
                if !where_.isEmpty { Text(where_).foregroundStyle(.secondary) }
                if !s.open.isEmpty { Text("Food not added yet: " + s.open.joined(separator: ", ")).foregroundStyle(Skin.c(.orange)) }
            }
            .font(.footnote.monospacedDigit()).fixedSize(horizontal: false, vertical: true)
        }
    }
}

struct RtPlate: View {
    let parts: [RtPart]
    var usual: [RtPart]?
    var title = "What to eat"
    var picks = false
    var scopes = true
    var todayOnly = false
    var rules: [RtWeekRule] = []
    var sums = true
    let change: ([RtPart], Bool) -> Void

    private struct Pick: Identifiable { let i: Int; var id: Int { i } }
    @State private var pick: Pick?

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(alignment: .firstTextBaseline, spacing: 12) {
                RtHeading(text: title)
                Spacer(minLength: 8)
                if sums { Text(RtPlan.total(picks ? parts.filter(\.have) : parts)).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.8) }
                if picks && parts.contains(where: { !$0.have && $0.from == nil }) { side("All") { change(RtPlan.whole(parts), false); Haptic.tap() } }
                if let usual { side("Usual") { change(usual, false); Haptic.tap() }.accessibilityLabel("Back to the usual food") }
            }
            if todayOnly {
                Text(parts.isEmpty ? "A weekday rule left this meal empty. Add what you plan to eat." : "Weekday rule applied. Changes here are for this date.")
                    .font(.footnote).foregroundStyle(.secondary)
            }
            RtRows {
                ForEach(Array(parts.enumerated()), id: \.offset) { i, p in line(i, p) }
                Button { pick = Pick(i: -1) } label: {
                    HStack(spacing: 12) {
                        if picks { Image(systemName: "plus").font(.body.weight(.medium)).frame(width: 26) }
                        Text("Add something")
                        Spacer(minLength: 0)
                        if !picks { Image(systemName: "plus").font(.subheadline.weight(.semibold)).frame(width: 40) }
                    }
                    .foregroundStyle(Color.secondary)
                    .padding(.leading, 16).padding(.trailing, 6).frame(minHeight: 50)
                    .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
            }
        }
        .sheet(item: $pick) { p in
            NavigationStack {
                RtSwap(part: p.i >= 0 && p.i < parts.count ? parts[p.i] : nil, scopes: scopes && !todayOnly, rules: rules) { new, every in
                    var all = parts
                    if p.i < 0 { if var n = new { n.meal = parts.last?.meal ?? ""; n.have = true; all.append(n) } } else if p.i < all.count {
                        if var n = new { n.have = true; all[p.i] = n } else { all.remove(at: p.i) }
                    }
                    change(all, every && !todayOnly)
                }
            }
            .presentationDetents([.large]).presentationDragIndicator(.visible)
        }
    }

    private func side(_ t: String, _ go: @escaping () -> Void) -> some View {
        Button(action: go) { Text(t).font(.subheadline.weight(.semibold)).foregroundStyle(Color.primary).contentShape(Rectangle().inset(by: -10)) }.buttonStyle(.plain)
    }

    private func gives(_ p: RtPart) -> String {
        guard p.food != nil else { return "Not on the list, so not counted" }
        guard let from = p.from else { return RtPlan.total([p]) }
        return from.isEmpty ? "To fill up, " + RtPlan.total([p]) : "Missed at " + RoutineStore.low(from) + ", \(Int(p.kcal.rounded())) kcal"
    }

    private func line(_ i: Int, _ p: RtPart) -> some View {
        HStack(spacing: 4) {
            Button {
                guard picks else { pick = Pick(i: i); return }
                var all = parts
                all[i].have.toggle()
                change(all, false)
                Haptic.tap()
            } label: {
                HStack(spacing: 12) {
                    if picks {
                        Image(systemName: p.have ? "checkmark.circle.fill" : "circle").font(.title3).frame(width: 26)
                            .foregroundStyle(p.have ? Color.primary : Color.secondary.opacity(0.45))
                    }
                    VStack(alignment: .leading, spacing: 1) {
                        Text(p.head).foregroundStyle(Color.primary)
                        Text(gives(p)).font(.footnote.monospacedDigit()).foregroundStyle(Color.secondary)
                    }
                    .multilineTextAlignment(.leading)
                    Spacer(minLength: 8)
                }
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityAddTraits(picks && p.have ? .isSelected : [])
            Button { pick = Pick(i: i) } label: {
                Image(systemName: "arrow.left.arrow.right").font(.footnote.weight(.semibold)).foregroundStyle(Color.secondary)
                    .frame(width: 40, height: 44).contentShape(Rectangle())
            }
            .buttonStyle(.plain).accessibilityLabel("Something instead of " + p.title)
        }
        .padding(.leading, 16).padding(.trailing, 6)
        .frame(minHeight: 56)
    }
}

struct RtSwap: View {
    let part: RtPart?
    let scopes: Bool
    var rules: [RtWeekRule] = []
    let done: (RtPart?, Bool) -> Void
    @Environment(\.dismiss) private var dismiss
    @State private var now: RtPart?
    @State private var every = false
    @State private var q = ""
    @State private var same: [RtPart] = []
    @State private var quick: [RtPart] = []
    @State private var ready = false

    private var words: String { q.trimmingCharacters(in: .whitespacesAndNewlines) }
    private var changed: Bool { now != part }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 22) {
                VStack(alignment: .leading, spacing: 4) {
                    Text(part == nil ? "Add something" : "Instead of " + (part?.title ?? "")).font(.title2.weight(.semibold)).fixedSize(horizontal: false, vertical: true)
                    if let p = part, p.food != nil { Text(RtPlan.total([p])).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary) }
                }
                if let n = now, n.food != nil { amount(n) }
                if scopes {
                    RtPick(options: [(false, "Today only"), (true, "Every day")], value: $every)
                }
                search
                LazyVStack(alignment: .leading, spacing: 0) {
                    if words.isEmpty {
                        if !same.isEmpty { RtHeading(text: part == nil ? "You eat these" : "About the same energy and protein").padding(.bottom, 6) }
                        ForEach(Array(same.enumerated()), id: \.offset) { _, p in option(p) }
                        if !quick.isEmpty {
                            RtHeading(text: RtFoods.quickName).padding(.top, 20).padding(.bottom, 6)
                            ForEach(quick, id: \.self) { p in option(p) }
                        }
                    } else {
                        ForEach(RtFoods.find(words)) { f in option(sized(f)) }
                        if words.count > 1 { option(RtPart(meal: part?.meal ?? "", typed: String(words.prefix(60)).replacingOccurrences(of: ",", with: " "))) }
                    }
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.horizontal, 20).padding(.top, 8).padding(.bottom, 24)
        }
        .scrollDismissesKeyboard(.interactively)
        .background(Paper.page)
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .topBarLeading) { Button { dismiss() } label: { Image(systemName: "xmark") }.accessibilityLabel("Close") }
        }
        .safeAreaInset(edge: .bottom) {
            RtDuo {
                RtButton(title: button) { finish(now) }.disabled(now == nil || !changed)
                if part != nil { RtButton(title: "Leave out", strong: false) { finish(nil) } }
            }
            .padding(.horizontal, 20).padding(.top, 10).padding(.bottom, 8).background(Paper.page)
        }
        .onAppear {
            guard !ready else { return }
            ready = true
            now = part
            if let p = part { same = RtPlan.instead(of: p) } else {
                let meals = Array(RoutineStore.shared.settings.meals.values).sorted()
                same = RtFoods.often("", meals).map { f in RtPart(food: f, grams: RtPart.weighed(f)) }
            }
            same = same.filter { candidate in !rules.contains { $0.matches(candidate.words) } }
            if part == nil {
                let there = Set(same.compactMap { $0.food?.key })
                quick = RtFoods.quick(rules).filter { !there.contains($0.key) }.map { RtPart(food: $0, grams: RtPart.weighed($0)) }
            }
        }
    }

    private var button: String {
        guard let n = now, changed else { return part == nil ? "Pick a food" : "Pick one" }
        return part == nil ? "Add " + n.title : n.food?.key == part?.food?.key ? "Make it " + n.title : "Eat " + n.title
    }

    private func sized(_ f: RtFood) -> RtPart {
        var p = part.flatMap { $0.food == nil ? nil : RtPlan.fit(f, $0.kcal, $0.protein).part } ?? RtPart(food: f, grams: RtPart.weighed(f))
        p.meal = part?.meal ?? ""
        return p
    }

    private func amount(_ n: RtPart) -> some View {
        HStack(spacing: 8) {
            VStack(alignment: .leading, spacing: 2) {
                Text(n.food?.name ?? "").font(.body.weight(.semibold)).lineLimit(2)
                Text(RtPlan.total([n])).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.75)
            }
            Spacer(minLength: 4)
            round("minus", "Less") { now?.add(-1) }
            Text(n.amount).font(.body.weight(.semibold).monospacedDigit()).lineLimit(1).minimumScaleFactor(0.8).frame(minWidth: 52)
            round("plus", "More") { now?.add(1) }
        }
        .rtCard(22)
    }

    private func round(_ icon: String, _ says: String, _ go: @escaping () -> Void) -> some View {
        Button { go(); Haptic.tap() } label: {
            Image(systemName: icon).font(.subheadline.weight(.semibold)).foregroundStyle(Color.primary)
                .frame(width: 38, height: 38).background(Circle().fill(RtFill.chip)).contentShape(Circle())
        }
        .buttonStyle(.plain).accessibilityLabel(says)
    }

    private var search: some View {
        HStack(spacing: 10) {
            Image(systemName: "magnifyingglass").foregroundStyle(.secondary)
            TextField("Any other food", text: $q).submitLabel(.done).autocorrectionDisabled()
            if !q.isEmpty {
                Button { q = "" } label: { Image(systemName: "xmark.circle.fill").foregroundStyle(.secondary) }.buttonStyle(.plain).accessibilityLabel("Clear")
            }
        }
        .padding(.horizontal, 16).frame(height: 48)
        .background(Pill().fill(RtFill.card))
    }

    private func option(_ p: RtPart) -> some View {
        let on = p.food == nil ? now?.typed == p.typed && now?.food == nil : now?.food?.key == p.food?.key
        return Button { now = p; Haptic.tap() } label: {
            HStack(spacing: 12) {
                VStack(alignment: .leading, spacing: 2) {
                    Text(p.head).font(on ? Font.body.weight(.semibold) : Font.body).foregroundStyle(Color.primary)
                    Text(p.food == nil ? "As you typed it, not counted" : part?.food == nil ? RtPlan.total([p]) : RtPlan.differs(p, from: part ?? p))
                        .font(.subheadline.monospacedDigit()).foregroundStyle(Color.secondary)
                }
                Spacer(minLength: 8)
                Image(systemName: on ? "checkmark.circle.fill" : "circle").font(.title3).foregroundStyle(on ? Color.primary : Color.secondary.opacity(0.5))
            }
            .multilineTextAlignment(.leading)
            .padding(.vertical, 9)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(on ? .isSelected : [])
    }

    private func finish(_ p: RtPart?) {
        if let k = p?.food?.key, k != part?.food?.key { var e = RtEaten(); e.order = [k]; RtFoods.remember(e) }
        done(p, every || !scopes)
        Haptic.done()
        dismiss()
    }
}

struct RtMeals: View {
    @ObservedObject private var store = RoutineStore.shared
    private static let all = ["breakfast", "lunch", "snack", "shake", "dinner", "late"]

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 14) {
                VStack(alignment: .leading, spacing: 4) {
                    Text(RtPlan.total(Self.all.flatMap { RtPlan.parts(store.settings.meals[$0] ?? "") })).font(.title3.weight(.semibold).monospacedDigit())
                    Text("A full day. Tap an item to put something else in its place.").font(.subheadline).foregroundStyle(.secondary)
                }
                .padding(.bottom, 6)
                ForEach(Self.all, id: \.self) { m in
                    RtPlate(parts: RtPlan.parts(store.settings.meals[m] ?? "", meal: m), title: m == "late" ? "Late snack" : m.capitalized, scopes: false) { new, _ in
                        store.setMeal(m, RtPlan.text(new))
                    }
                }
            }
            .padding(.horizontal, 20).padding(.top, 8).padding(.bottom, 24)
        }
        .background(Paper.page)
        .navigationTitle("Meals").v2Bar()
    }
}
