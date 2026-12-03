import SwiftUI

struct IntervalPreset {
    let name: String
    let work: Double
    let rest: Double
    let rounds: Double
}

struct IntervalTool: View {
    @AppStorage("tools.interval.work") private var work: Double = 20
    @AppStorage("tools.interval.rest") private var rest: Double = 10
    @AppStorage("tools.interval.rounds") private var rounds: Double = 8
    @AppStorage("tools.interval.since") private var since: Double = 0
    @AppStorage("tools.interval.base") private var base: Double = 0
    @State private var now = Date()
    @State private var seen = ""
    @ObservedObject private var look = Look.shared

    private let presets = [IntervalPreset(name: "Tabata", work: 20, rest: 10, rounds: 8),
                           IntervalPreset(name: "EMOM", work: 60, rest: 0, rounds: 10),
                           IntervalPreset(name: "40 / 20", work: 40, rest: 20, rounds: 10),
                           IntervalPreset(name: "30 / 30", work: 30, rest: 30, rounds: 10),
                           IntervalPreset(name: "Boxing", work: 180, rest: 60, rounds: 5)]

    private var spec: IntervalPlan { IntervalPlan(work: work, rest: rest, rounds: rounds) }
    private var n: Int { spec.n }
    private var total: Double { spec.total }
    private var running: Bool { since > 0 }
    private var started: Bool { running || base > 0 }
    private func elapsed(_ d: Date) -> Double { base + (running ? max(0, d.timeIntervalSince1970 - since) : 0) }

    private func phase(_ t: Double) -> IntervalPlan.Phase { spec.phase(t) }

    var body: some View {
        let t = elapsed(now)
        let p = phase(t)
        ToolPage(title: "Intervals") {
            ToolCard {
                HStack {
                    Text(p.name)
                        .font(.headline)
                        .foregroundStyle(p.name == "Work" ? look.accent.color : Color.secondary)
                    Spacer()
                    Text(p.round > 0 ? "Round \(p.round) of \(n)" : "\(n) rounds")
                        .font(.subheadline.weight(.semibold)).foregroundStyle(.secondary)
                }
                DotDigits(text: Fmt.clock(p.left), dot: 6, gap: 2.6, color: p.name == "Rest" ? Color.secondary : Color.primary)
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 14)
                DotBar(value: Double(p.name == "Done" ? n : max(0, p.round - 1)) / Double(n), count: max(2, min(n, 24)),
                       lit: look.accent.color)
                    .frame(height: 9)
                Text(started ? "\(Fmt.clock(max(0, total - t))) left in all" : "\(Fmt.clock(total - IntervalPlan.lead)) in all, after 5 seconds to get ready")
                    .font(.footnote).foregroundStyle(.secondary)
                HStack(spacing: 10) {
                    if running {
                        WideButton(title: "Pause", icon: "pause.fill") { pause() }
                    } else {
                        WideButton(title: started && p.name != "Done" ? "Go on" : "Start", icon: "play.fill") { start() }
                    }
                    if started { WideButton(title: "Reset", quiet: true) { reset() } }
                }
            }
            if !started {
                ToolCard(title: "Plan") {
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 8) {
                            ForEach(presets, id: \.name) { pr in
                                Button {
                                    work = pr.work
                                    rest = pr.rest
                                    rounds = pr.rounds
                                    Haptic.tap()
                                } label: {
                                    ToolChip(text: pr.name, on: work == pr.work && rest == pr.rest && rounds == pr.rounds)
                                }
                                .buttonStyle(.plain)
                            }
                        }
                    }
                    NumField(label: "Work", value: $work, unit: "s")
                    Divider()
                    NumField(label: "Rest", value: $rest, unit: "s")
                    Divider()
                    NumField(label: "Rounds", value: $rounds)
                }
            }
            ToolFootnote(text: "A notice rings at each change, so it keeps time with the phone locked too.")
        }
        .onAppear { LiveTimer.show("interval", start: false) }
        .onReceive(ToolClock.tick) { d in
            now = d
            check(d)
        }
    }

    private func check(_ d: Date) {
        guard running else { return }
        let t = elapsed(d)
        let p = phase(t)
        let k = "\(p.name)\(p.round)"
        if k != seen {
            if !seen.isEmpty {
                if p.name == "Done" { Haptic.done() } else { Haptic.bump() }
            }
            seen = k
            if p.name != "Done" { LiveTimer.show("interval", start: false) }
        }
        if t >= total {
            base = total
            since = 0
            LiveTimer.show("interval")
        }
    }

    private func start() {
        let d = Date()
        if elapsed(d) >= total { base = 0 }
        seen = ""
        since = d.timeIntervalSince1970
        now = d
        Haptic.bump()
        LiveTimer.ringIntervals(spec, from: base)
        LiveTimer.show("interval")
    }

    private func pause() {
        base = elapsed(Date())
        since = 0
        Notify.cancel(LiveTimer.intervalIDs)
        LiveTimer.show("interval")
    }

    private func reset() {
        base = 0
        since = 0
        seen = ""
        Notify.cancel(LiveTimer.intervalIDs)
        LiveTimer.show("interval")
    }
}

struct StopwatchTool: View {
    @AppStorage("tools.stopwatch.since") private var since: Double = 0
    @AppStorage("tools.stopwatch.base") private var base: Double = 0
    @AppStorage("tools.stopwatch.laps") private var lapsRaw = ""
    @ObservedObject private var look = Look.shared

    private var running: Bool { since > 0 }
    private func elapsed(_ d: Date) -> Double { base + (running ? max(0, d.timeIntervalSince1970 - since) : 0) }
    private var laps: [Double] { lapsRaw.split(separator: ",").compactMap { Double(String($0)) } }

    static func text(_ s: Double) -> String {
        let t = max(0, s)
        let whole = Int(t)
        let tenths = min(9, Int((t - Double(whole)) * 10))
        let h = whole / 3600, m = (whole % 3600) / 60, sec = whole % 60
        if h > 0 { return String(format: "%d:%02d:%02d", h, m, sec) }
        return String(format: "%d:%02d.%d", m, sec, tenths)
    }

    var body: some View {
        let l = laps
        let shown = elapsed(Date())
        ToolPage(title: "Stopwatch") {
            ToolCard {
                TimelineView(.animation(minimumInterval: 0.05, paused: !running)) { ctx in
                    let e = elapsed(ctx.date)
                    VStack(spacing: 10) {
                        DotDigits(text: Self.text(e), dot: 5, gap: 2.2)
                        if !l.isEmpty {
                            Text("Lap \(l.count + 1)   \(Self.text(e - l.reduce(0, +)))")
                                .font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
                        }
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 14)
                }
                HStack(spacing: 10) {
                    if running {
                        WideButton(title: "Lap", icon: "flag", quiet: true) { lap() }
                        WideButton(title: "Stop", icon: "pause.fill") { stop() }
                    } else {
                        if shown > 0 { WideButton(title: "Reset", quiet: true) { reset() } }
                        WideButton(title: shown > 0 ? "Go on" : "Start", icon: "play.fill") { go() }
                    }
                }
            }
            if !l.isEmpty { lapCard(l) }
        }
        .onAppear { LiveTimer.show("stopwatch", start: false) }
    }

    private func lapCard(_ l: [Double]) -> some View {
        let best = l.min() ?? 0, worst = l.max() ?? 0, many = l.count > 1
        return ToolCard(title: "Laps") {
            ForEach(Array(l.indices.reversed()), id: \.self) { i in
                HStack(spacing: 12) {
                    Text("Lap \(i + 1)").font(.subheadline.weight(.semibold)).frame(width: 62, alignment: .leading)
                    DotBar(value: worst > 0 ? l[i] / worst : 0, count: 12,
                           lit: many && l[i] == best ? look.accent.color : Color.primary.opacity(0.4))
                        .frame(height: 6)
                    Text(Self.text(l[i])).font(.subheadline.monospacedDigit())
                        .foregroundStyle(many && l[i] == best ? look.accent.color : many && l[i] == worst ? Color.orange : Color.primary)
                        .frame(width: 78, alignment: .trailing)
                }
            }
            if many { Text("Fastest in your colour, slowest in orange.").font(.caption).foregroundStyle(.secondary) }
        }
    }

    private func go() {
        since = Date().timeIntervalSince1970
        Haptic.tap()
        LiveTimer.show("stopwatch")
    }

    private func stop() {
        base = elapsed(Date())
        since = 0
        Haptic.tap()
        LiveTimer.show("stopwatch")
    }

    private func lap() {
        let l = laps
        let cur = elapsed(Date()) - l.reduce(0, +)
        lapsRaw = (l + [cur]).map { String(format: "%.2f", $0) }.joined(separator: ",")
        Haptic.tap()
        LiveTimer.show("stopwatch", start: false)
    }

    private func reset() {
        base = 0
        since = 0
        lapsRaw = ""
        LiveTimer.show("stopwatch")
    }
}

struct OneRMTool: View {
    @AppStorage("tools.onerm.weight") private var weight: Double = 60
    @AppStorage("tools.onerm.reps") private var reps: Double = 5
    @AppStorage("tools.unit") private var unit = "kg"
    @ObservedObject private var look = Look.shared

    private var r: Double { min(20, max(1, reps.rounded())) }
    private var best: Double {
        guard weight > 0 else { return 0 }
        if r == 1 { return weight }
        return (weight * (1 + r / 30) + weight * 36 / (37 - r)) / 2
    }
    private var inc: Double { unit == "lb" ? 5 : 2.5 }
    private func snap(_ w: Double) -> Double { (w / inc).rounded() * inc }

    var body: some View {
        let b = best
        ToolPage(title: "One-rep max") {
            ToolCard(title: "Your set") {
                NumField(label: "Weight", value: $weight, unit: unit)
                Divider()
                NumField(label: "Reps", value: $reps)
                UnitPicker(unit: $unit)
            }
            ToolCard(title: "Your best single") {
                BigValue(value: b > 0 ? Fmt.n(b, 1) : "–", unit: unit,
                         caption: reps > 12 ? "Past 12 reps the guess gets loose: a heavier set of 3 to 8 reads better."
                                            : "Epley's and Brzycki's formulas, averaged.")
                ForEach([100, 95, 90, 85, 80, 75, 70, 65, 60, 50], id: \.self) { pct in
                    HStack(spacing: 12) {
                        Text("\(pct)%").font(.system(size: 14, weight: .semibold)).monospacedDigit()
                            .frame(width: 46, alignment: .leading)
                        DotBar(value: Double(pct) / 100, count: 10, lit: look.accent.color).frame(height: 6)
                        Text("\(Fmt.n(snap(b * Double(pct) / 100), 1)) \(unit)")
                            .font(.subheadline.weight(.semibold).monospacedDigit())
                            .frame(width: 86, alignment: .trailing)
                        Text(pct == 100 ? "×1" : "×\(max(1, Int((30 * (100 / Double(pct) - 1)).rounded())))")
                            .font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
                            .frame(width: 36, alignment: .trailing)
                    }
                }
            }
        }
    }
}

struct UnitPicker: View {
    @Binding var unit: String

    var body: some View {
        Picker("Unit", selection: $unit) {
            Text("kg").tag("kg")
            Text("lb").tag("lb")
        }
        .pickerStyle(.segmented)
    }
}

enum PlateMath {
    static func plates(_ unit: String) -> [Double] { unit == "lb" ? [45, 35, 25, 10, 5, 2.5] : [25, 20, 15, 10, 5, 2.5, 1.25] }
    static func bars(_ unit: String) -> [Double] { unit == "lb" ? [45, 35, 25, 15] : [20, 15, 10, 7] }

    static func side(_ total: Double, bar: Double, unit: String) -> (plates: [Double], off: Double) {
        var left = max(0, (total - bar) / 2)
        var out: [Double] = []
        for p in plates(unit) {
            while left >= p - 0.0001 && out.count < 30 {
                out.append(p)
                left -= p
            }
        }
        return (out, max(0, left * 2))
    }

    static func text(_ side: [Double]) -> String {
        side.isEmpty ? "Just the bar" : side.map { Fmt.n($0, 2) }.joined(separator: " + ") + " a side"
    }
}

struct BarbellDrawing: View {
    let side: [Double]
    let unit: String
    let acc: Color

    var body: some View {
        Canvas { ctx, size in
            let mid = size.height / 2
            let heavy = unit == "lb" ? 45.0 : 25.0
            let thick: (Double) -> CGFloat = { w in w >= heavy * 0.55 ? 15 : w >= heavy * 0.2 ? 10 : 6 }
            let tall: (Double) -> CGFloat = { w in size.height * CGFloat(0.3 + 0.7 * min(1, w / heavy).squareRoot()) }
            let start: CGFloat = 70
            let need = side.reduce(CGFloat(0)) { $0 + thick($1) + 3 }
            let k = min(1, (size.width - start - 16) / max(1, need))
            ctx.fill(Path(roundedRect: CGRect(x: 0, y: mid - 3, width: start - 10, height: 6), cornerRadius: 3),
                     with: .color(Color.secondary.opacity(0.6)))
            ctx.fill(Path(roundedRect: CGRect(x: start - 12, y: mid - 15, width: 9, height: 30), cornerRadius: 2),
                     with: .color(Color.secondary))
            ctx.fill(Path(roundedRect: CGRect(x: start - 3, y: mid - 6, width: size.width - start + 3, height: 12), cornerRadius: 5),
                     with: .color(Color.secondary.opacity(0.3)))
            var x = start + 1
            for p in side {
                let t = thick(p) * k, h = tall(p)
                ctx.fill(Path(roundedRect: CGRect(x: x, y: mid - h / 2, width: t, height: h), cornerRadius: min(4, t / 2)),
                         with: .color(acc.opacity(0.45 + 0.55 * min(1, p / heavy))))
                x += t + 3 * k
            }
        }
        .accessibilityLabel(PlateMath.text(side))
    }
}

struct PlatesTool: View {
    @AppStorage("tools.plates.target") private var target: Double = 100
    @AppStorage("tools.plates.bar") private var bar: Double = 20
    @AppStorage("tools.unit") private var unit = "kg"
    @ObservedObject private var look = Look.shared

    var body: some View {
        let got = PlateMath.side(target, bar: bar, unit: unit)
        let made = bar + 2 * got.plates.reduce(0, +)
        ToolPage(title: "Plates") {
            ToolCard(title: "Load") {
                NumField(label: "Total on the bar", value: $target, unit: unit)
                Divider()
                Text("The bar").font(.subheadline).foregroundStyle(.secondary)
                ChipPicker(items: PlateMath.bars(unit), pick: $bar) { "\(Fmt.n($0, 1)) \(unit)" }
                UnitPicker(unit: $unit)
            }
            ToolCard(title: "Each side") {
                BarbellDrawing(side: got.plates, unit: unit, acc: look.accent.color).frame(height: 150)
                Text(PlateMath.text(got.plates)).font(.title3.weight(.semibold))
                if target < bar {
                    Text("That's less than the bar.").font(.footnote).foregroundStyle(.orange)
                } else if got.off > 0.01 {
                    Text("\(Fmt.n(target, 2)) can't be made exactly: this loads \(Fmt.n(made, 2)) \(unit).")
                        .font(.footnote).foregroundStyle(.orange)
                }
                counts(got.plates)
            }
        }
        .onChange(of: unit) { _, u in
            bar = PlateMath.bars(u)[0]
            target = u == "lb" ? 225 : 100
        }
        .onAppear { if !PlateMath.bars(unit).contains(bar) { bar = PlateMath.bars(unit)[0] } }
    }

    private func counts(_ side: [Double]) -> some View {
        let kinds = Array(Set(side)).sorted(by: >)
        return ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                ForEach(kinds, id: \.self) { p in
                    ToolChip(text: "\(Fmt.n(p, 2)) × \(side.filter { $0 == p }.count)")
                }
            }
        }
    }
}

struct WarmupTool: View {
    @AppStorage("tools.warmup.work") private var work: Double = 80
    @AppStorage("tools.plates.bar") private var bar: Double = 20
    @AppStorage("tools.unit") private var unit = "kg"
    @ObservedObject private var look = Look.shared

    private struct Row: Identifiable {
        let id: Int
        let weight: Double
        let reps: String
        let note: String
    }

    private var rows: [Row] {
        let inc = unit == "lb" ? 5.0 : 2.5
        let steps: [(Double, String)] = [(0, "×10"), (0.4, "×8"), (0.6, "×5"), (0.75, "×3"), (0.85, "×1–2")]
        var out: [Row] = []
        var last = -1.0
        for (i, s) in steps.enumerated() {
            let wt = s.0 == 0 ? bar : max(bar, ((work * s.0) / inc).rounded() * inc)
            if wt <= last || wt >= work { continue }
            out.append(Row(id: i, weight: wt, reps: s.1, note: s.0 == 0 ? "The empty bar" : "\(Int(s.0 * 100))% of your working weight"))
            last = wt
        }
        out.append(Row(id: 99, weight: work, reps: "Go", note: "Your working sets"))
        return out
    }

    var body: some View {
        let list = rows
        ToolPage(title: "Warm-up") {
            ToolCard(title: "Working weight") {
                NumField(label: "Today's working sets", value: $work, unit: unit)
                Divider()
                Text("The bar").font(.subheadline).foregroundStyle(.secondary)
                ChipPicker(items: PlateMath.bars(unit), pick: $bar) { "\(Fmt.n($0, 1)) \(unit)" }
                UnitPicker(unit: $unit)
            }
            ToolCard(title: "Sets") {
                ForEach(0..<list.count, id: \.self) { k in
                    let row = list[k]
                    HStack(alignment: .top, spacing: 12) {
                        Text("\(k + 1)").font(.system(size: 13, weight: .semibold)).monospacedDigit()
                            .frame(width: 24, height: 24)
                            .background(Circle().fill(row.id == 99 ? look.accent.color.opacity(0.3) : Color(uiColor: .tertiarySystemFill)))
                        VStack(alignment: .leading, spacing: 3) {
                            HStack(alignment: .firstTextBaseline) {
                                Text("\(Fmt.n(row.weight, 2)) \(unit)").font(.headline.monospacedDigit())
                                Text(row.reps).font(.subheadline.weight(.semibold)).foregroundStyle(look.accent.color)
                                Spacer()
                            }
                            Text(row.note).font(.caption).foregroundStyle(.secondary)
                            Text(PlateMath.text(PlateMath.side(row.weight, bar: bar, unit: unit).plates))
                                .font(.caption.monospacedDigit()).foregroundStyle(.secondary)
                            DotBar(value: work > 0 ? row.weight / work : 0, count: 16, lit: look.accent.color).frame(height: 5).padding(.top, 2)
                        }
                    }
                    .padding(.vertical, 4)
                    if row.id != 99 { Divider().padding(.leading, 36) }
                }
            }
            ToolFootnote(text: "Rest a minute between warm-up sets; the last ones are singles or doubles, so you're warm but not tired.")
        }
        .onChange(of: unit) { _, u in bar = PlateMath.bars(u)[0] }
        .onAppear { if !PlateMath.bars(unit).contains(bar) { bar = PlateMath.bars(unit)[0] } }
    }
}

struct BMITool: View {
    @AppStorage("tools.body.height") private var height: Double = 175
    @AppStorage("tools.body.weight") private var weight: Double = 75
    @AppStorage("tools.body.male") private var male = true
    @AppStorage("tools.body.waist") private var waist: Double = 0
    @AppStorage("tools.body.neck") private var neck: Double = 0
    @AppStorage("tools.body.hip") private var hip: Double = 0
    @ObservedObject private var look = Look.shared

    private var h2: Double { pow(height / 100, 2) }
    private var bmi: Double { height > 0 ? weight / h2 : 0 }
    private var fat: Double? {
        guard height > 0, neck > 0, waist > neck else { return nil }
        if male { return 495 / (1.0324 - 0.19077 * log10(waist - neck) + 0.15456 * log10(height)) - 450 }
        guard hip > 0 else { return nil }
        return 495 / (1.29579 - 0.35004 * log10(waist + hip - neck) + 0.22100 * log10(height)) - 450
    }

    var body: some View {
        let b = bmi
        ToolPage(title: "BMI & body fat") {
            ToolCard(title: "You") {
                NumField(label: "Height", value: $height, unit: "cm")
                Divider()
                NumField(label: "Weight", value: $weight, unit: "kg")
                BodyWeightLine(weight: $weight)
                Picker("Sex", selection: $male) {
                    Text("Man").tag(true)
                    Text("Woman").tag(false)
                }
                .pickerStyle(.segmented)
            }
            ToolCard(title: "Body mass index") {
                BigValue(value: b > 0 ? Fmt.n(b, 1) : "–", caption: band(b))
                ScaleDots(value: b, lo: 15, hi: 35, good: 18.5...22.9, marks: [18.5, 23, 25]).frame(height: 40)
                if height > 0 {
                    Text("A healthy weight for your height: \(Fmt.n(18.5 * h2, 1)) to \(Fmt.n(22.9 * h2, 1)) kg. These are India's lines (18.5, 23, 25); WHO's are 18.5, 25 and 30.")
                        .font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                }
            }
            ToolCard(title: "Body fat, with a tape") {
                NumField(label: "Waist, at the navel", value: $waist, unit: "cm")
                Divider()
                NumField(label: "Neck, below the Adam's apple", value: $neck, unit: "cm")
                if !male {
                    Divider()
                    NumField(label: "Hips, widest part", value: $hip, unit: "cm")
                }
                if let f = fat, f > 0, f < 70 {
                    BigValue(value: Fmt.n(f, 1), unit: "%", caption: fatBand(f))
                    ScaleDots(value: f, lo: male ? 4.0 : 10.0, hi: male ? 35.0 : 45.0, good: male ? 10.0...20.0 : 18.0...28.0,
                              marks: male ? [6.0, 14.0, 18.0, 25.0] : [14.0, 21.0, 25.0, 32.0]).frame(height: 40)
                } else {
                    Text("Measure relaxed, tape level, in cm: the US Navy's formula gives your body fat.")
                        .font(.footnote).foregroundStyle(.secondary)
                }
            }
        }
    }

    private func band(_ b: Double) -> String {
        if b <= 0 { return "Put in your height and weight" }
        if b < 18.5 { return "Under the healthy range" }
        if b < 23 { return "In the healthy range" }
        if b < 25 { return "A little over the healthy range" }
        return "Over the healthy range"
    }

    private func fatBand(_ f: Double) -> String {
        let lines = male ? [6.0, 14, 18, 25] : [14.0, 21, 25, 32]
        if f < lines[0] { return "Very lean" }
        if f < lines[1] { return "Athletic" }
        if f < lines[2] { return "Fit" }
        if f < lines[3] { return "Average" }
        return "Above average"
    }
}

struct CaloriesTool: View {
    @AppStorage("tools.body.height") private var height: Double = 175
    @AppStorage("tools.body.weight") private var weight: Double = 75
    @AppStorage("tools.body.age") private var age: Double = 28
    @AppStorage("tools.body.male") private var male = true
    @AppStorage("tools.cal.activity") private var activity = 2
    @AppStorage("tools.cal.goal") private var goal = 1
    @ObservedObject private var look = Look.shared

    private let levels = ["Mostly sitting", "Light: 1–3 days a week", "Moderate: 3–5 days", "Hard: 6–7 days", "Very hard: twice a day"]
    private let factors = [1.2, 1.375, 1.55, 1.725, 1.9]

    private var bmr: Double { 10 * weight + 6.25 * height - 5 * age + (male ? 5 : -161) }
    private var tdee: Double { bmr * factors[min(max(activity, 0), 4)] }
    private var target: Double { max(1200, tdee + [-500, 0, 300][min(max(goal, 0), 2)]) }
    private var protein: Double { weight * (goal == 0 ? 2.0 : 1.8) }
    private var fat: Double { target * 0.25 / 9 }
    private var carbs: Double { max(0, (target - protein * 4 - fat * 9) / 4) }

    var body: some View {
        ToolPage(title: "Calories") {
            ToolCard(title: "You") {
                NumField(label: "Age", value: $age, unit: "years")
                Divider()
                NumField(label: "Height", value: $height, unit: "cm")
                Divider()
                NumField(label: "Weight", value: $weight, unit: "kg")
                BodyWeightLine(weight: $weight)
                Picker("Sex", selection: $male) {
                    Text("Man").tag(true)
                    Text("Woman").tag(false)
                }
                .pickerStyle(.segmented)
                HStack {
                    Text("Exercise")
                    Spacer()
                    Picker("Exercise", selection: $activity) {
                        ForEach(0..<levels.count, id: \.self) { i in Text(levels[i]).tag(i) }
                    }
                    .pickerStyle(.menu)
                }
                Picker("Goal", selection: $goal) {
                    Text("Lose fat").tag(0)
                    Text("Keep").tag(1)
                    Text("Gain muscle").tag(2)
                }
                .pickerStyle(.segmented)
            }
            ToolCard(title: "A day") {
                BigValue(value: Fmt.n(target), unit: "kcal",
                         caption: "You burn about \(Fmt.n(tdee)) a day (\(Fmt.n(bmr)) at rest). " +
                                  (goal == 0 ? "500 under it loses about half a kilo a week." : goal == 2 ? "300 over it, for slow lean gains." : "Eat about this to stay as you are."))
                MacroDots(parts: [protein * 4, carbs * 4, fat * 9], acc: look.accent.color).frame(height: 10)
                macro("Protein", protein, 1.0, "\(Fmt.n(protein / max(1, weight), 1)) g for each kg you weigh")
                macro("Carbs", carbs, 0.55, "The rest of the energy")
                macro("Fat", fat, 0.25, "A quarter of the energy")
            }
            ToolCard(title: "Your goal a day") {
                GoalField(label: "Calories", key: "kcal_target", unit: "kcal", hint: BodyStore.shared.targets.kcal.map { Fmt.n(Double($0)) } ?? "")
                Divider()
                GoalField(label: "Protein", key: "protein_target_g", unit: "g", hint: BodyStore.shared.targets.protein.map { Fmt.n(Double($0)) } ?? "")
                Text("Optional. Set them and Health's Energy and Protein count against yours; leave them empty and Moo works them out from your body.")
                    .font(.caption).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
        }
        .onAppear {
            switch BodyStore.shared.goal {
            case "build_muscle": goal = 2
            case "lose_fat": goal = 0
            case "maintain": goal = 1
            default: break
            }
        }
    }

    private func macro(_ name: String, _ grams: Double, _ shade: Double, _ note: String) -> some View {
        HStack(spacing: 10) {
            Circle().fill(look.accent.color.opacity(shade)).frame(width: 10, height: 10)
            VStack(alignment: .leading, spacing: 1) {
                Text(name).font(.subheadline.weight(.semibold))
                Text(note).font(.caption).foregroundStyle(.secondary)
            }
            Spacer()
            Text("\(Fmt.n(grams)) g").font(.headline.monospacedDigit())
        }
    }
}

struct MacroDots: View {
    let parts: [Double]
    let acc: Color
    var count = 30

    var body: some View {
        let sum = parts.reduce(0, +)
        let shades = [1.0, 0.55, 0.25]
        GeometryReader { g in
            HStack(spacing: 2) {
                ForEach(0..<parts.count, id: \.self) { i in
                    let share = sum > 0 && parts[i].isFinite ? max(0, parts[i]) / sum : 0
                    if share > 0 {
                        Rectangle().fill(acc.opacity(shades[min(i, shades.count - 1)]))
                            .frame(width: max(2, (g.size.width - CGFloat(2 * max(0, parts.count - 1))) * CGFloat(share)))
                    }
                }
                Spacer(minLength: 0)
            }
            .clipShape(Capsule())
        }
        .accessibilityHidden(true)
    }
}

struct WaterTool: View {
    @AppStorage("tools.water.goal") private var goal: Double = 3
    @AppStorage("tools.water.moo") private var toMoo = true
    @AppStorage("tools.water.last") private var last = ""
    @State private var mooGoal: Double?
    @State private var ml = 0
    @State private var note = ""
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var look = Look.shared

    private var key: String { "tools.water.\(ToolDay.key())" }
    private var lastIsToday: Bool {
        let p = last.split(separator: "|", omittingEmptySubsequences: false)
        return p.count > 2 && String(p[2]) == ToolDay.key()
    }
    private var glasses: Int { max(1, min(24, Int((goal * 4).rounded()))) }
    private var filled: Double {
        let whole: Double = max(250, goal * 1000)
        return min(1, max(0, Double(ml) / whole))
    }

    var body: some View {
        let done = ml / 250
        ToolPage(title: "Water") {
            ToolCard(title: "Today") {
                HStack(alignment: .center, spacing: 16) {
                    FillingGlass(level: filled, tint: look.accent.color)
                        .frame(width: 88, height: 88)
                    VStack(alignment: .leading, spacing: 4) {
                        HStack(alignment: .lastTextBaseline, spacing: 8) {
                            DotDigits(text: Fmt.n(Double(ml) / 1000, 2), dot: 5, gap: 2.2)
                            Text("of \(Fmt.n(goal, 1)) L").font(.headline).foregroundStyle(.secondary)
                                .lineLimit(1).minimumScaleFactor(0.7)
                        }
                        Text(done == 1 ? "1 glass of \(glasses)" : "\(done) glasses of \(glasses)")
                            .font(.footnote).foregroundStyle(.secondary)
                    }
                    Spacer(minLength: 0)
                }
                .padding(.vertical, 6)
                .animation(.easeOut(duration: 0.5), value: filled)
                LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 6), count: 8), spacing: 10) {
                    ForEach(0..<glasses, id: \.self) { i in
                        Image(systemName: i < done ? "drop.fill" : "drop")
                            .font(.system(size: 20))
                            .foregroundStyle(i < done ? look.accent.color : Color.secondary.opacity(0.5))
                    }
                }
                HStack(spacing: 10) {
                    WideButton(title: "Glass", icon: "plus") { add(250) }
                    WideButton(title: "Bottle", icon: "plus", quiet: true) { add(500) }
                }
                if lastIsToday {
                    Button("Undo the last one") { undo() }.font(.subheadline.weight(.semibold))
                }
                if !note.isEmpty { Text(note).font(.footnote).foregroundStyle(.secondary) }
            }
            ToolCard(title: "This week") {
                DotColumns(values: week, labels: weekLetters, highlight: 6)
                Text("Each column is a day, full at your goal.").font(.caption).foregroundStyle(.secondary)
            }
            ToolCard(title: "Settings") {
                NumField(label: "Goal a day", value: $goal, unit: "L")
                if link.paired {
                    Divider()
                    Toggle("Log in Moo too", isOn: $toMoo)
                    Text("A glass is 250 ml; Moo counts it in Health › water.").font(.caption).foregroundStyle(.secondary)
                }
            }
        }
        .onAppear {
            ml = UserDefaults.standard.integer(forKey: key)
            if !lastIsToday { last = "" }
        }
        .task { await fromMoo() }
        .onChange(of: goal) { _, v in
            if let m = mooGoal, abs(m - v) < 0.01 { return }
            if toMoo && link.paired { GoalSync.save("water_target_l", v) }
        }
    }

    private func fromMoo() async {
        guard toMoo, link.paired, let h = await link.getJSON("/api/health"), (h["day"] as? String) == ToolDay.key() else { return }
        if let t = (h["targets"] as? [String: Any])?["water_l"] as? Double, t > 0 { mooGoal = t; goal = t }
        if let w = (h["row"] as? [String: Any])?["water_l"] as? Double {
            let have = Int((w * 1000).rounded())
            if have > UserDefaults.standard.integer(forKey: key) {
                ml = have
                UserDefaults.standard.set(have, forKey: key)
            }
        }
    }

    private var week: [Double] {
        (0..<7).reversed().map { k in
            let d = Calendar.current.date(byAdding: .day, value: -k, to: Date()) ?? Date()
            return Double(UserDefaults.standard.integer(forKey: "tools.water.\(ToolDay.key(d))")) / max(250, goal * 1000)
        }
    }

    private var weekLetters: [String] {
        let f = DateFormatter()
        f.dateFormat = "EEEEE"
        return (0..<7).reversed().map { k in f.string(from: Calendar.current.date(byAdding: .day, value: -k, to: Date()) ?? Date()) }
    }

    private func add(_ amount: Int) {
        ml = UserDefaults.standard.integer(forKey: key) + amount
        UserDefaults.standard.set(ml, forKey: key)
        let day = ToolDay.key()
        last = "\(amount)||\(day)"
        note = ""
        Haptic.tap()
        guard toMoo && link.paired else { return }
        Task {
            let got = await link.toolCall("/api/health/log", ["kind": "water", "text": "", "data": ["liters": Double(amount) / 1000]])
            if let id = got?["id"] as? Int {
                if last.hasPrefix("\(amount)||\(day)") { last = "\(amount)|\(id)|\(day)" }
                note = "Logged in Moo too."
            } else {
                note = "Kept on the phone: Moo didn't answer."
            }
        }
    }

    private func undo() {
        guard lastIsToday else { last = ""; return }
        let parts = last.split(separator: "|", omittingEmptySubsequences: false).map(String.init)
        guard let amount = Int(parts.first ?? "") else { return }
        ml = max(0, UserDefaults.standard.integer(forKey: key) - amount)
        UserDefaults.standard.set(ml, forKey: key)
        last = ""
        note = ""
        Haptic.tap()
        if parts.count > 1, let id = Int(parts[1]) {
            Task { _ = await link.toolCall("/api/health/log/\(id)/undo", [:]) }
        }
    }
}

struct BreathPattern {
    let name: String
    let note: String
    let steps: [(String, Double)]
    var cycle: Double { steps.reduce(0) { $0 + $1.1 } }
}

struct BreatheTool: View {
    @AppStorage("tools.breathe.kind") private var kind = 0
    @AppStorage("tools.breathe.minutes") private var minutes: Double = 3
    @State private var startedAt: Date?
    @State private var seen = -1
    @ObservedObject private var look = Look.shared

    private let patterns = [
        BreathPattern(name: "Box", note: "Even counts: steadies you before a heavy lift or a hard talk.",
                      steps: [("Breathe in", 4), ("Hold", 4), ("Breathe out", 4), ("Hold", 4)]),
        BreathPattern(name: "4-7-8", note: "A long breath out: for winding down and falling asleep.",
                      steps: [("Breathe in", 4), ("Hold", 7), ("Breathe out", 8)]),
        BreathPattern(name: "Calm", note: "Out longer than in: slows the heart after a set.",
                      steps: [("Breathe in", 4), ("Breathe out", 6)])
    ]
    private var p: BreathPattern { patterns[min(max(kind, 0), patterns.count - 1)] }

    private func state(_ t: Double) -> (label: String, left: Double, scale: Double, index: Int) {
        let pat = p
        var x = t.truncatingRemainder(dividingBy: pat.cycle)
        var level = 0.5
        for (i, s) in pat.steps.enumerated() {
            let to = s.0 == "Breathe in" ? 1.0 : s.0 == "Breathe out" ? 0.5 : level
            if x < s.1 {
                let f = x / s.1
                let e = (1 - cos(f * Double.pi)) / 2
                return (s.0, s.1 - x, level + (to - level) * e, i)
            }
            x -= s.1
            level = to
        }
        return ("Breathe in", 0, level, 0)
    }

    var body: some View {
        ToolPage(title: "Breathe") {
            ToolCard {
                TimelineView(.animation(minimumInterval: 1.0 / 30, paused: startedAt == nil)) { ctx in
                    let t = startedAt.map { ctx.date.timeIntervalSince($0) } ?? 0
                    let s = state(t)
                    let size: CGFloat = 230
                    ZStack {
                        Circle().fill(look.accent.color.opacity(0.08)).frame(width: size, height: size)
                        Circle().fill(look.accent.color.opacity(0.22)).frame(width: size * s.scale, height: size * s.scale)
                        Circle().stroke(look.accent.color, lineWidth: 2).frame(width: size * s.scale, height: size * s.scale)
                        VStack(spacing: 4) {
                            Text(startedAt == nil ? "Ready" : s.label).font(.title3.weight(.semibold))
                            if startedAt != nil {
                                Text("\(Int(s.left.rounded(.up)))").font(.system(size: 34, weight: .light, design: .rounded)).monospacedDigit()
                            }
                        }
                    }
                    .frame(maxWidth: .infinity)
                    .frame(height: 250)
                }
                if startedAt == nil {
                    ChipPicker(items: Array(0..<patterns.count), pick: $kind) { patterns[$0].name }
                    ChipPicker(items: [1.0, 3, 5, 10], pick: $minutes) { "\(Int($0)) min" }
                    Text(p.note).font(.footnote).foregroundStyle(.secondary)
                    WideButton(title: "Start", icon: "play.fill") {
                        seen = -1
                        startedAt = Date()
                        Haptic.bump()
                    }
                } else {
                    WideButton(title: "Stop", quiet: true) { startedAt = nil }
                }
            }
        }
        .onReceive(ToolClock.tick) { d in
            guard let s0 = startedAt else { return }
            let t = d.timeIntervalSince(s0)
            if t >= minutes * 60 {
                startedAt = nil
                Haptic.done()
                return
            }
            let i = state(t).index + Int(t / p.cycle) * 10
            if i != seen {
                if seen >= 0 { Haptic.tap() }
                seen = i
            }
        }
        .onChange(of: startedAt) { _, s in UIApplication.shared.isIdleTimerDisabled = s != nil }
        .onDisappear {
            startedAt = nil
            UIApplication.shared.isIdleTimerDisabled = false
        }
    }
}

struct PaceTool: View {
    @AppStorage("tools.pace.km") private var km: Double = 5
    @AppStorage("tools.pace.h") private var h: Double = 0
    @AppStorage("tools.pace.m") private var m: Double = 30
    @AppStorage("tools.pace.s") private var s: Double = 0
    @ObservedObject private var look = Look.shared

    private let races: [(Double, String)] = [(5, "5K"), (10, "10K"), (21.0975, "Half marathon"), (42.195, "Marathon")]
    private var secs: Double { max(0, h * 3600 + m * 60 + s) }
    private var pace: Double { km > 0 ? secs / km : 0 }
    private var speed: Double { secs > 0 ? km / secs * 3600 : 0 }

    var body: some View {
        ToolPage(title: "Run pace") {
            ToolCard(title: "Your run") {
                NumField(label: "Distance", value: $km, unit: "km")
                Divider()
                NumField(label: "Hours", value: $h)
                Divider()
                NumField(label: "Minutes", value: $m)
                Divider()
                NumField(label: "Seconds", value: $s)
            }
            ToolCard(title: "Pace") {
                BigValue(value: pace > 0 ? Fmt.clock(pace) : "–", unit: "a km",
                         caption: pace > 0 ? "\(Fmt.n(speed, 1)) km/h · \(Fmt.clock(pace * 1.609344)) a mile" : "Put in a distance and a time")
            }
            if pace > 0 {
                ToolCard(title: "If you race it") {
                    ForEach(0..<races.count, id: \.self) { i in
                        let race = races[i]
                        HStack {
                            Text(race.1).font(.subheadline.weight(.semibold))
                            Spacer()
                            Text(Fmt.clock(secs * pow(race.0 / km, 1.06))).font(.headline.monospacedDigit())
                        }
                    }
                    Text("Riegel's formula: a longer race runs a little slower than this one.").font(.caption).foregroundStyle(.secondary)
                }
            }
        }
    }
}
