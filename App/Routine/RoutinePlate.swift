import SwiftUI

struct RtPart: Hashable {
    var meal = ""
    var food: RtFood?
    var n = 1.0
    var grams = false
    var typed = ""
    var have = true

    var kcal: Double { (food?.kcal ?? 0) * n }
    var protein: Double { (food?.protein ?? 0) * n }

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
        let several = !grams && s.unit.isEmpty && s.count * n > 1 && ["Eggs", "Fruits"].contains(f.cat) && !name.hasSuffix("s")
        return amount + " " + name + (several ? "s" : "")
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
                                             "creatine", "bcaa", "multivitamin", "raisins", "mass gainer", "cheese", "diet coke", "black coffee"]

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
            guard o.key != f.key, kinds.contains(role(o)), !sides.contains(o.key), o.kcal > 0 else { return nil }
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
    func food(_ day: String, _ meal: String) -> String { dayData(day).meals?[meal] ?? settings.meals[meal] ?? "" }
    func food(_ day: String, _ b: RBlock) -> String { Self.foodKeys(b).map { food(day, $0) }.filter { !$0.isEmpty }.joined(separator: ", ") }
    func usualFood(_ b: RBlock) -> String { Self.foodKeys(b).compactMap { settings.meals[$0] }.filter { !$0.isEmpty }.joined(separator: ", ") }
    func parts(_ day: String, _ b: RBlock) -> [RtPart] { Self.foodKeys(b).flatMap { RtPlan.parts(food(day, $0), meal: $0) } }

    func menu(_ day: String, _ b: RBlock) -> [RtPart] {
        guard let a = answers(day)[b.key], a.choice == "planned" || a.choice == "other" else { return RtPlan.marked(parts(day, b), false) }
        let had = ate(day, b), there = Set(had.map { $0.food?.key ?? $0.typed })
        let usual: [RtPart] = Self.foodKeys(b).flatMap { RtPlan.parts(settings.meals[$0] ?? "", meal: $0) }
        return had + RtPlan.marked(usual.filter { !there.contains($0.food?.key ?? $0.typed) }, false)
    }
    func ate(_ day: String, _ b: RBlock) -> [RtPart] {
        guard let a = answers(day)[b.key] else { return ticked(day, b) ? parts(day, b) : [] }
        return a.choice == "planned" ? parts(day, b) : a.choice == "other" ? RtPlan.parts(a.note, meal: b.meal) : []
    }
    func setUsual(_ b: RBlock, _ parts: [RtPart]) {
        let keys = Self.foodKeys(b)
        for k in keys { setMeal(k, RtPlan.text(parts.filter { $0.meal == k || (!keys.contains($0.meal) && k == keys.first) })) }
    }
    func short(_ day: String, _ b: RBlock, kcal: Double, protein: Double) -> RtShort {
        func sum(_ list: [RtPart]) -> (k: Double, p: Double) { (list.map(\.kcal).reduce(0, +), list.map(\.protein).reduce(0, +)) }
        var s = RtShort()
        let plan = sum(RtPlan.parts(usualFood(b)))
        s.meal = plan.k - kcal
        s.protein = plan.p - protein
        let said = answers(day)
        for x in blocks(day) where x.kind == "meal" && x.of.isEmpty && x.start < b.start && !isOff(x, day) {
            let want = sum(RtPlan.parts(usualFood(x))), had = sum(ate(day, x))
            s.before += want.k - had.k
            s.protein += want.p - had.p
            if said[x.key] == nil && !ticked(day, x) { s.open.append(Self.head(x.title)) }
        }
        return s
    }

    func setParts(_ day: String, _ b: RBlock, _ parts: [RtPart], every: Bool) {
        let keys = Self.foodKeys(b)
        for k in keys {
            let t = RtPlan.text(parts.filter { $0.meal == k || (!keys.contains($0.meal) && k == keys.first) })
            if every { setMeal(k, t) }
            setFood(day, k, every || t == RtPlan.text(RtPlan.parts(settings.meals[k] ?? "")) ? nil : t)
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

struct RtDeficit: View {
    let name: String
    let short: RtShort
    var body: some View {
        let from = Routine.deficitFrom(meal: short.meal, before: short.before)
        VStack(alignment: .leading, spacing: 5) {
            Text("Deficit by " + RoutineStore.low(RoutineStore.head(name))).font(.subheadline.weight(.medium)).foregroundStyle(.secondary)
            Text(Routine.deficit(kcal: short.meal + short.before, protein: short.protein))
                .font(.title3.weight(.semibold).monospacedDigit()).contentTransition(.numericText())
            if !from.isEmpty { Text(from).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary) }
            if !short.open.isEmpty {
                Text("Not answered, so not counted as eaten: " + short.open.joined(separator: ", ")).font(.subheadline).foregroundStyle(Color.orange)
            }
        }
        .fixedSize(horizontal: false, vertical: true)
        .frame(maxWidth: .infinity, alignment: .leading)
        .rtCard(24)
        .accessibilityElement(children: .combine)
    }
}

struct RtPlate: View {
    let parts: [RtPart]
    var usual: [RtPart]?
    var title = "What to eat"
    var picks = false
    var scopes = true
    let change: ([RtPart], Bool) -> Void

    private struct Pick: Identifiable { let i: Int; var id: Int { i } }
    @State private var pick: Pick?

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack(alignment: .firstTextBaseline) {
                Text(title).font(.body.weight(.semibold))
                Spacer(minLength: 8)
                Text(RtPlan.total(picks ? parts.filter(\.have) : parts)).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
            }
            .padding(.bottom, 4)
            ForEach(Array(parts.enumerated()), id: \.offset) { i, p in
                if picks { tickRow(i, p) } else { Button { pick = Pick(i: i) } label: { row(p) }.buttonStyle(.plain) }
            }
            FlowRow(spacing: 8) {
                if picks && parts.contains(where: { !$0.have }) {
                    RtChip(title: "All of it", on: false) { change(RtPlan.marked(parts, true), false) }
                }
                RtChip(title: "Add something", on: false) { pick = Pick(i: -1) }
                if let usual { RtChip(title: "Back to usual", on: false) { change(usual, false) } }
            }
            .padding(.top, 6)
        }
        .rtCard(24)
        .sheet(item: $pick) { p in
            NavigationStack {
                RtSwap(part: p.i >= 0 && p.i < parts.count ? parts[p.i] : nil, scopes: scopes) { new, every in
                    var all = parts
                    if p.i < 0 { if var n = new { n.meal = parts.last?.meal ?? ""; n.have = true; all.append(n) } } else if p.i < all.count {
                        if var n = new { n.have = true; all[p.i] = n } else { all.remove(at: p.i) }
                    }
                    change(all, every)
                }
            }
            .presentationDetents([.large]).presentationDragIndicator(.visible)
        }
    }

    private func tickRow(_ i: Int, _ p: RtPart) -> some View {
        HStack(spacing: 12) {
            Button {
                var all = parts
                all[i].have.toggle()
                change(all, false)
                Haptic.tap()
            } label: {
                HStack(spacing: 12) {
                    Image(systemName: p.have ? "checkmark.circle.fill" : "circle").font(.title3)
                        .foregroundStyle(p.have ? Color.primary : Color.secondary.opacity(0.5))
                    words(p)
                    Spacer(minLength: 8)
                }
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityAddTraits(p.have ? .isSelected : [])
            Button { pick = Pick(i: i) } label: { arrows }.buttonStyle(.plain).accessibilityLabel("Something instead of " + p.title)
        }
        .padding(.vertical, 6)
    }

    private func words(_ p: RtPart) -> some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(p.head).font(.body).foregroundStyle(Color.primary).multilineTextAlignment(.leading)
            Text(p.food == nil ? "Not on the list, so it isn't counted" : RtPlan.total([p])).font(.subheadline.monospacedDigit()).foregroundStyle(Color.secondary)
        }
    }

    private var arrows: some View {
        Image(systemName: "arrow.left.arrow.right").font(.footnote.weight(.semibold)).foregroundStyle(Color.primary)
            .frame(width: 38, height: 38).background(Circle().fill(RtFill.chip)).contentShape(Circle())
    }

    private func row(_ p: RtPart) -> some View {
        HStack(spacing: 12) {
            words(p)
            Spacer(minLength: 8)
            arrows
        }
        .padding(.vertical, 6)
        .contentShape(Rectangle())
        .accessibilityElement(children: .combine)
        .accessibilityHint("Change it or put something else in its place")
    }
}

struct RtSwap: View {
    let part: RtPart?
    let scopes: Bool
    let done: (RtPart?, Bool) -> Void
    @Environment(\.dismiss) private var dismiss
    @State private var now: RtPart?
    @State private var every = false
    @State private var q = ""
    @State private var same: [RtPart] = []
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
                    HStack(spacing: 8) {
                        RtChip(title: "Today only", on: !every) { every = false }
                        RtChip(title: "Every day", on: every) { every = true }
                    }
                }
                search
                LazyVStack(alignment: .leading, spacing: 0) {
                    if words.isEmpty {
                        if !same.isEmpty { RtHeading(text: part == nil ? "You eat these" : "About the same energy and protein").padding(.bottom, 6) }
                        ForEach(Array(same.enumerated()), id: \.offset) { _, p in option(p) }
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
            VStack(spacing: 6) {
                RtButton(title: button) { finish(now) }.disabled(now == nil || !changed)
                if part != nil {
                    Button { finish(nil) } label: {
                        Text("Leave it out").font(.subheadline).foregroundStyle(Color.secondary).padding(.horizontal, 24).padding(.vertical, 9).contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                }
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
        .background(Capsule().fill(RtFill.card))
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
        .navigationTitle("Meals")
    }
}
