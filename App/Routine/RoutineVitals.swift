import SwiftUI

extension RtFoods {
    static let quickName = "Quick to eat"
    static func quick(_ rules: [RtWeekRule]) -> [RtFood] {
        let mine = liked
        let all = RtVitalFoods.quick.compactMap { byKey[$0] }.filter { f in !rules.contains { $0.matches(f.name) } }
        return all.enumerated().sorted {
            let a = mine[$0.element.key] ?? 0, b = mine[$1.element.key] ?? 0
            return a == b ? $0.offset < $1.offset : a > b
        }.map(\.element)
    }
}

extension RoutineStore {
    struct Vitals {
        var sum = RtVitals()
        var foods = 0
        var unknown = 0
    }

    func vitals(_ day: String) -> Vitals {
        var out = Vitals()
        func add(_ parts: [RtPart]) {
            for p in parts {
                guard let f = p.food, let one = RtVitalFoods.all[f.key] else { out.unknown += 1; continue }
                out.sum.add(one, p.n)
                out.foods += 1
            }
        }
        guard !answers(day).isEmpty else { return out }
        for b in blocks(day) where b.of.isEmpty {
            if b.kind == "meal" { if !isOff(b, day) { add(ate(day, b)) } } else if let o = insteadOn(day, b), o.pick == RtInstead.food { add(RtPlan.parts(o.typed)) }
        }
        return out
    }

    func vitalsWeek(_ day: String) -> (mean: RtVitals, days: Int)? {
        let today = RTime.today(), last = day >= today ? RTime.add(today, -1) : day
        let all = (0..<7).map { vitals(RTime.add(last, -$0)) }.filter { $0.foods > 0 }
        return RtVitals.mean(all.map(\.sum)).map { (mean: $0, days: all.count) }
    }

    func vitalsLine(_ day: String) -> String {
        guard let w = vitalsWeek(day), w.days >= 3 else { return "What your food gives of each" }
        return w.mean.line
    }
}

struct RtVitalsRow: View {
    let day: String
    @State private var line = " "
    @State private var open = false

    var body: some View {
        Button { open = true; Haptic.tap() } label: {
            HStack(spacing: 12) {
                VStack(alignment: .leading, spacing: 3) {
                    Text("Vitamins and minerals").font(.subheadline.weight(.semibold)).foregroundStyle(Color.primary)
                    Text(line).font(.footnote).foregroundStyle(Color.secondary).fixedSize(horizontal: false, vertical: true)
                }
                .multilineTextAlignment(.leading)
                Spacer(minLength: 8)
                Image(systemName: "chevron.right").font(.footnote.weight(.semibold)).foregroundStyle(Color.secondary)
            }
            .contentShape(Rectangle().inset(by: -6))
        }
        .buttonStyle(.plain)
        .onAppear { line = RoutineStore.shared.vitalsLine(day) }
        .sheet(isPresented: $open) {
            NavigationStack { RtVitalsPage(day: day) }
                .presentationDetents([.large]).presentationDragIndicator(.visible)
        }
    }
}

struct RtVitalsPage: View {
    let day: String
    var opensDay = false
    @Environment(\.dismiss) private var dismiss
    @State private var week = true
    @State private var mean: RtVitals?
    @State private var days = 0
    @State private var one = RoutineStore.Vitals()
    @State private var ready = false

    private var shown: RtVitals { week ? mean ?? RtVitals() : one.sum }
    private var isToday: Bool { day == RTime.today() }
    private var empty: Bool { ready && (week ? mean == nil : one.foods == 0) }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 24) {
                VStack(alignment: .leading, spacing: 4) {
                    Text("Vitamins and minerals").font(.title2.weight(.semibold)).fixedSize(horizontal: false, vertical: true)
                    Text(sub).font(.subheadline).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                }
                RtPick(options: [(true, "Last 7 days"), (false, V2HealthDay.name(day))], value: $week)
                if !empty {
                    if week {
                        group("Too low", shown.all(.low))
                        group("A little short", shown.all(.near))
                    } else {
                        group(isToday ? "Still to get" : "Short that day", shown.all(.low) + shown.all(.near))
                    }
                    enough
                    sun
                    foot
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.horizontal, 20).padding(.top, 8).padding(.bottom, 32)
        }
        .background(Paper.page)
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .topBarLeading) { Button { dismiss() } label: { Image(systemName: "xmark") }.accessibilityLabel("Close") }
        }
        .onAppear {
            guard !ready else { return }
            let s = RoutineStore.shared
            if let w = s.vitalsWeek(day) { mean = w.mean; days = w.days }
            one = s.vitals(day)
            week = !opensDay && (mean != nil || one.foods == 0)
            ready = true
        }
    }

    private var sub: String {
        if empty { return week ? "No food logged in these days." : "No food logged." }
        if week { return "An average day, from the \(days == 1 ? "one day" : "\(days) days") with food logged. What you didn't log isn't in it." }
        let left = one.unknown == 0 ? "" : one.unknown == 1 ? " One food wasn't on the list, so it isn't counted." : " \(one.unknown) foods weren't on the list, so they aren't counted."
        return (isToday ? "What you logged so far." : "What you logged that day.") + left
    }

    @ViewBuilder private func group(_ title: String, _ list: [RtVital]) -> some View {
        if !list.isEmpty {
            VStack(alignment: .leading, spacing: 10) {
                RtTop(title: title)
                RtRows { ForEach(list) { x in line(x) } }
            }
        }
    }

    private func line(_ x: RtVital) -> some View {
        let low = week && shown.state(x) == .low, give = foods(x)
        return VStack(alignment: .leading, spacing: 8) {
            HStack(alignment: .firstTextBaseline, spacing: 10) {
                Text(x.name).font(.body.weight(.semibold))
                Text(x.does).font(.footnote).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.8)
                Spacer(minLength: 8)
                Text(x.beside(shown[x])).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary).lineLimit(1).layoutPriority(1)
            }
            RtBar(part: min(1, shown.part(x)), tone: low ? Skin.c(.orange) : Color.primary, empty: shown[x] <= 0)
            if !give.isEmpty { Text("Quick: " + give).font(.footnote.monospacedDigit()).foregroundStyle(Color.primary).fixedSize(horizontal: false, vertical: true) }
        }
        .padding(.horizontal, 16).padding(.vertical, 12)
        .accessibilityElement(children: .combine)
    }

    private func foods(_ x: RtVital) -> String {
        let rules = RoutineStore.shared.rules(RTime.today()), table = RtVitalFoods.all
        let best = RtVitalFoods.best(x, table) { k in RtFoods.byKey[k].map { f in rules.contains { $0.matches(f.name) } } ?? true }
        return best.compactMap { k -> String? in
            guard let f = RtFoods.byKey[k], let one = table[k] else { return nil }
            return RtPart(food: f, grams: RtPart.weighed(f)).title + " (" + x.said(one[x.rawValue]) + ")"
        }.joined(separator: ", ")
    }

    @ViewBuilder private var enough: some View {
        let list = shown.all(.enough)
        if !list.isEmpty {
            VStack(alignment: .leading, spacing: 10) {
                RtTop(title: "Enough")
                RtRows {
                    ForEach(list) { x in
                        RtRow(title: x.name) { Text(x.beside(shown[x])).font(.subheadline.monospacedDigit()) }
                            .accessibilityElement(children: .combine)
                    }
                }
            }
        }
    }

    private var sun: some View {
        VStack(alignment: .leading, spacing: 10) {
            RtTop(title: "From the sun")
            VStack(alignment: .leading, spacing: 8) {
                HStack(alignment: .firstTextBaseline, spacing: 10) {
                    Text(RtVital.d.name).font(.body.weight(.semibold))
                    Spacer(minLength: 8)
                    Text(RtVital.number(shown[.d]) + " of " + RtVital.d.said(RtVital.d.need)).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
                }
                Text("Food gives little of it; most comes from sun on the skin. A blood test shows if you need a supplement.")
                    .font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            .rtCard(22)
        }
    }

    private var foot: some View {
        Text("Needs are for a grown man, by India's ICMR, WHO and US figures. Amounts are for usual recipes, so read them as a guide. Supplements aren't counted.")
            .font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
    }
}
