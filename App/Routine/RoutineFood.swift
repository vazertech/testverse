import SwiftUI

struct RtFood: Decodable, Hashable, Identifiable {
    let key: String
    let name: String
    let cat: String
    let serving: String
    let kcal: Double
    let protein: Double
    let aka: [String]
    let grams: Double?
    let carbs: Double?
    let fat: Double?
    var id: String { key }
}

enum RtFoods {
    static let all: [RtFood] = {
        guard let u = Bundle.main.url(forResource: "foods", withExtension: "json"), let d = try? Data(contentsOf: u) else { return [] }
        return (try? JSONDecoder().decode([RtFood].self, from: d)) ?? []
    }()
    static let byKey: [String: RtFood] = Dictionary(all.map { ($0.key, $0) }, uniquingKeysWith: { a, _ in a })
    static let cats: [String] = all.reduce(into: [String]()) { if !$0.contains($1.cat) { $0.append($1.cat) } }

    private static let key = "routine.foods"
    private static var counts: [String: Int] { UserDefaults.standard.dictionary(forKey: key) as? [String: Int] ?? [:] }

    static var liked: [String: Int] { counts }

    static func remember(_ e: RtEaten) {
        var c = counts
        for k in e.order { c[k, default: 0] += 1 }
        UserDefaults.standard.set(c, forKey: key)
    }

    static func named(_ text: String) -> [RtFood] {
        let parts = text.lowercased().split { ",+&;\n".contains($0) }
        return parts.compactMap { part -> RtFood? in
            let w = part.split(separator: " ", omittingEmptySubsequences: false)
            var best: Int? = nil, longest = 0
            for i in w.indices {
                for j in i..<min(i + wordy, w.count) {
                    let n = w[i...j].joined(separator: " ")
                    guard let at = names[n], n.count > longest || (n.count == longest && at < best ?? .max) else { continue }
                    best = at
                    longest = n.count
                }
            }
            return best.map { all[$0] }
        }
    }

    private static let names: [String: Int] = {
        var out: [String: Int] = [:]
        for (i, f) in all.enumerated() { for n in [f.name.lowercased()] + f.aka where out[n] == nil { out[n] = i } }
        return out
    }()
    private static let wordy = (names.keys.map { $0.split(separator: " ").count }.max() ?? 1)

    static func often(_ plan: String, _ meals: [String]) -> [RtFood] {
        let ranked = counts.sorted { $0.value == $1.value ? $0.key < $1.key : $0.value > $1.value }
        let mine: [RtFood] = ranked.prefix(12).compactMap { byKey[$0.key] }
        let rest: [RtFood] = meals.flatMap { named($0) }
        var seen = Set<String>()
        return Array((named(plan) + mine + rest).filter { seen.insert($0.key).inserted }.prefix(18))
    }

    static func find(_ q: String) -> [RtFood] {
        let s = q.lowercased()
        func rank(_ f: RtFood) -> Int? {
            let n = f.name.lowercased()
            if n == s || f.aka.contains(s) { return 0 }
            if n.hasPrefix(s) { return 1 }
            if n.contains(" " + s) || f.aka.contains(where: { $0.hasPrefix(s) }) { return 2 }
            return n.contains(s) || f.aka.contains(where: { $0.contains(s) }) ? 3 : nil
        }
        var hits: [[RtFood]] = [[], [], [], []]
        for f in all { if let r = rank(f) { hits[r].append(f) } }
        let found = hits.flatMap { $0 }
        if !found.isEmpty { return Array(found.prefix(40)) }
        let parts = s.split(separator: " ").map { $0.count > 3 && $0.hasSuffix("s") ? String($0.dropLast()) : String($0) }
        guard !parts.isEmpty else { return [] }
        return Array(all.filter { f in
            let names = ([f.name.lowercased()] + f.aka).joined(separator: " ")
            return parts.allSatisfy { names.contains($0) }
        }.prefix(40))
    }

    static func kind(_ cat: String) -> [RtFood] {
        let mine = counts
        return all.filter { $0.cat == cat }.sorted {
            let a = mine[$0.key] ?? 0, b = mine[$1.key] ?? 0
            return a == b ? $0.name.localizedStandardCompare($1.name) == .orderedAscending : a > b
        }
    }
}

struct RtEaten {
    var n: [String: Int] = [:]
    var order: [String] = []
    var typed: [String] = []
    var q = ""

    private var words: String { q.trimmingCharacters(in: .whitespacesAndNewlines) }
    private var own: [String] { order.isEmpty && typed.isEmpty && words.count > 1 ? [words] : typed }
    var isEmpty: Bool { order.isEmpty && own.isEmpty }
    var foods: [(food: RtFood, n: Int)] { order.compactMap { k in RtFoods.byKey[k].map { (food: $0, n: n[k] ?? 1) } } }
    var kcal: Int { Int(foods.map { $0.food.kcal * Double($0.n) }.reduce(0, +).rounded()) }
    var protein: Int { Int(foods.map { $0.food.protein * Double($0.n) }.reduce(0, +).rounded()) }
    var text: String {
        let picked: [String] = foods.map { RtPart(food: $0.food, n: Double($0.n), grams: RtPart.weighed($0.food)).words }
        return String((picked + own).joined(separator: ", ").prefix(300))
    }

    mutating func add(_ f: RtFood, _ by: Int) {
        let now = max(0, min(20, (n[f.key] ?? 0) + by))
        if now == 0 {
            n[f.key] = nil
            order.removeAll { $0 == f.key }
        } else {
            if n[f.key] == nil { order.append(f.key) }
            n[f.key] = now
        }
    }

    static func read(_ words: String) -> RtEaten {
        var e = RtEaten()
        for p in RtPlan.parts(words) {
            if let f = p.food { e.add(f, max(1, Int(p.n.rounded()))) } else if !e.typed.contains(p.typed) { e.typed.append(p.typed) }
        }
        return e
    }
}

struct RtFoodPicker: View {
    @Binding var eaten: RtEaten
    let plan: String
    let meals: [String]
    var rules: [RtWeekRule] = []
    var title = "What did you eat?"
    var kind = ""
    @State private var cat = ""
    @State private var often: [RtFood] = []
    @FocusState private var typing: Bool

    private var q: String { eaten.q.trimmingCharacters(in: .whitespacesAndNewlines) }
    private var list: [RtFood] {
        if !q.isEmpty { return RtFoods.find(q) }
        return cat.isEmpty ? often : cat == RtFoods.quickName ? RtFoods.quick(rules) : RtFoods.kind(cat)
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            if !title.isEmpty { RtHeading(text: title) }
            search
            if !eaten.typed.isEmpty { typedOnes }
            if q.isEmpty { kinds }
            LazyVStack(alignment: .leading, spacing: 0) {
                ForEach(list) { row($0) }
                if q.count > 1 && !list.contains(where: { $0.name.lowercased() == q.lowercased() }) { own }
            }
        }
        .onAppear {
            if cat.isEmpty { cat = kind }
            if often.isEmpty {
                often = RtFoods.often(plan, meals).filter { food in !rules.contains { $0.matches(food.name) } }
            }
        }
    }

    private var typedOnes: some View {
        FlowRow(spacing: 8) {
            ForEach(eaten.typed, id: \.self) { t in
                Button { eaten.typed.removeAll { $0 == t }; Haptic.tap() } label: {
                    HStack(spacing: 6) {
                        Text(t).lineLimit(1)
                        Image(systemName: "xmark").font(.caption.weight(.semibold))
                    }
                    .font(.subheadline.weight(.medium)).foregroundStyle(Paper.page)
                    .padding(.horizontal, 14).frame(height: 38).background(Pill().fill(Color.primary))
                }
                .buttonStyle(.plain)
                .accessibilityLabel("Remove " + t)
            }
        }
    }

    private var search: some View {
        HStack(spacing: 10) {
            Image(systemName: "magnifyingglass").foregroundStyle(.secondary)
            TextField("Search, or type what it was", text: $eaten.q)
                .focused($typing).submitLabel(.done).autocorrectionDisabled()
            if !eaten.q.isEmpty {
                Button { eaten.q = "" } label: { Image(systemName: "xmark.circle.fill").foregroundStyle(.secondary) }
                    .buttonStyle(.plain).accessibilityLabel("Clear")
            }
        }
        .padding(.horizontal, 16).frame(height: 48)
        .background(Pill().fill(RtFill.card))
    }

    private var kinds: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                RtChip(title: "You eat these", on: cat.isEmpty) { cat = "" }
                RtChip(title: RtFoods.quickName, on: cat == RtFoods.quickName) { cat = RtFoods.quickName }
                ForEach(RtFoods.cats, id: \.self) { c in RtChip(title: c, on: cat == c) { cat = c } }
            }
            .padding(.horizontal, 20)
        }
        .padding(.horizontal, -20)
    }

    private func row(_ f: RtFood) -> some View {
        let n = eaten.n[f.key] ?? 0
        return HStack(spacing: 12) {
            Button { eaten.add(f, 1); Haptic.tap() } label: {
                VStack(alignment: .leading, spacing: 2) {
                    Text(f.name).font(n > 0 ? Font.body.weight(.semibold) : Font.body).foregroundStyle(Color.primary)
                    Text("\(f.serving), \(Int(f.kcal.rounded())) kcal, \(Int(f.protein.rounded())) g protein").font(.subheadline).foregroundStyle(Color.secondary).lineLimit(1)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            if n > 0 {
                step("minus", "One less " + f.name, false) { eaten.add(f, -1) }
                Text("\(n)").font(.body.weight(.semibold).monospacedDigit()).frame(minWidth: 20)
            }
            step("plus", "Add " + f.name, n > 0) { eaten.add(f, 1) }
        }
        .padding(.vertical, 9)
    }

    private func step(_ icon: String, _ says: String, _ on: Bool, _ go: @escaping () -> Void) -> some View {
        Button { go(); Haptic.tap() } label: {
            Image(systemName: icon).font(.subheadline.weight(.semibold)).foregroundStyle(on ? Paper.page : Color.primary)
                .frame(width: 38, height: 38).background(Circle().fill(on ? Color.primary : RtFill.chip)).contentShape(Circle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel(says)
    }

    private var own: some View {
        Button {
            if !eaten.typed.contains(q) { eaten.typed.append(String(q.prefix(80))) }
            eaten.q = ""
            typing = false
            Haptic.tap()
        } label: {
            HStack(spacing: 12) {
                VStack(alignment: .leading, spacing: 2) {
                    Text("Add “\(q)”").foregroundStyle(Color.primary)
                    Text("Not on the list. It goes in as you typed it.").font(.subheadline).foregroundStyle(Color.secondary)
                }
                Spacer(minLength: 8)
                Image(systemName: "plus").font(.subheadline.weight(.semibold)).foregroundStyle(Color.primary)
                    .frame(width: 38, height: 38).background(Circle().fill(RtFill.chip))
            }
            .padding(.vertical, 9)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

struct RtEatenLine: View {
    let eaten: RtEaten
    var body: some View {
        if !eaten.isEmpty {
            VStack(spacing: 2) {
                Text(eaten.text).font(.subheadline.weight(.medium)).lineLimit(2).multilineTextAlignment(.center)
                if !eaten.order.isEmpty {
                    Text("\(eaten.kcal) kcal, \(eaten.protein) g protein" + (eaten.typed.isEmpty ? "" : ", plus what you typed"))
                        .font(.footnote.monospacedDigit()).foregroundStyle(.secondary)
                }
            }
            .frame(maxWidth: .infinity)
            .padding(.bottom, 2)
        }
    }
}

struct SleepStars: View {
    @Binding var value: Int?
    var body: some View {
        VStack(spacing: 0) {
            ForEach(Routine.sleepStars, id: \.0) { s in row(s.stars, s.name) }
        }
        .padding(4)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(RtFill.card))
    }

    private func row(_ stars: Int, _ name: String) -> some View {
        let on = value == stars
        return Button { value = stars; Haptic.tap() } label: {
            HStack(spacing: 12) {
                HStack(spacing: 2) {
                    ForEach(1...5, id: \.self) { i in
                        Image(systemName: i <= stars ? "star.fill" : "star").font(.system(size: 12))
                            .foregroundStyle(i <= stars ? Skin.c(.orange) : Color.secondary.opacity(0.35))
                    }
                }
                Text(name).font(on ? Font.subheadline.weight(.semibold) : Font.subheadline)
                    .foregroundStyle(Color.primary).multilineTextAlignment(.leading)
                Spacer(minLength: 4)
                if on { Image(systemName: "checkmark").font(.footnote.weight(.bold)).foregroundStyle(Color.primary) }
            }
            .padding(.horizontal, 14).frame(maxWidth: .infinity, minHeight: 44)
            .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(on ? RtFill.chip : Color.clear))
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel("\(stars) of 5, " + name)
        .accessibilityAddTraits(on ? .isSelected : [])
    }
}
