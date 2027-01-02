import SwiftUI

extension BodyStore {
    private static let planFromKey = "body.planFrom"

    func logWeight(_ kg: Double, on day: String) {
        let now = ToolDay.key()
        if day == now { logWeight(kg); return }
        let v = (kg * 10).rounded() / 10
        guard v >= 30, v <= 250, day < now else { return }
        let fields: [String: Any] = ["kind": "weight", "text": "", "data": ["kg": v], "day": day]
        let body = try? JSONSerialization.data(withJSONObject: fields)
        guard Outbox.add(method: "POST", path: "/api/health/log", query: nil, body: body) != nil else { return }
        mine[day] = v
        if day < Self.twoWeeksAgo {
            var list = weights.filter { $0.day != day }
            list.append(Weight(day: day, kg: v))
            weights = list.sorted { $0.day < $1.day }
        }
        if points.last?.day == day { profileWeight(v) }
        persist()
        Haptic.done()
        send()
    }

    private static var twoWeeksAgo: String { ToolDay.key(Date().addingTimeInterval(-14 * 86400)) }

    private func profileWeight(_ v: Double) {
        pending["weight_kg"] = String(format: "%.1f", v)
        UserDefaults.standard.set(v, forKey: "tools.body.weight")
    }

    private func send() {
        let link = MooLink.shared
        link.outboxChanged()
        Task {
            await link.flush()
            await self.sendPending()
        }
    }

    var waitingWeighIns: [String: [String]] {
        var out: [String: [String]] = [:]
        for i in Outbox.all() where i.path == "/api/health/log" {
            guard let b = i.body, let o = (try? JSONSerialization.jsonObject(with: b)) as? [String: Any],
                  o["kind"] as? String == "weight", let day = o["day"] as? String else { continue }
            out[day, default: []].append(i.id)
        }
        return out
    }

    func dropWeight(_ day: String) {
        guard let ids = waitingWeighIns[day] else { return }
        for id in ids { Outbox.remove(id) }
        mine[day] = nil
        if day < Self.twoWeeksAgo { weights = weights.filter { $0.day != day } }
        if let last = points.last, day > last.day { profileWeight(last.kg) }
        persist()
        Haptic.tap()
        MooLink.shared.outboxChanged()
    }

    var planFrom: String {
        get { UserDefaults.standard.string(forKey: Self.planFromKey) ?? "" }
        set {
            objectWillChange.send()
            UserDefaults.standard.set(newValue, forKey: Self.planFromKey)
        }
    }
}

struct V2WeightPlan {
    let from: String
    let plan: GoalPlan

    @MainActor static func of(_ store: BodyStore) -> V2WeightPlan? {
        let p = store.points
        guard let goal = store.goalWeight, let first = p.first else { return nil }
        let saved = store.planFrom
        let start = p.last { $0.day <= saved } ?? first
        let day = saved > first.day ? saved : first.day
        let d = UserDefaults.standard
        let raw = d.object(forKey: "body.pace") as? Int ?? 1, by = d.double(forKey: "body.goalBy")
        let date = V2HealthDay.date(day)
        let plan: GoalPlan
        if raw == GoalPlan.mineTag, by > 0 {
            let end = Date(timeIntervalSince1970: by)
            let days = Calendar.current.dateComponents([.day], from: date, to: end).day ?? 0
            plan = GoalPlan(from: start.kg, to: goal, weeks: max(1, Int((Double(days) / 7).rounded(.up))), by: end, start: date)
        } else {
            plan = GoalPlan(from: start.kg, to: goal, pace: GoalPlan.Pace(rawValue: raw) ?? .steady, start: date)
        }
        return plan.reached ? nil : V2WeightPlan(from: day, plan: plan)
    }

    func kg(after days: Int) -> Double? {
        guard days >= 0 else { return nil }
        let i = days / 7
        guard i + 1 < plan.steps.count else { return plan.to }
        let a = plan.steps[i].kg, b = plan.steps[i + 1].kg
        return a + (b - a) * Double(days % 7) / 7
    }

    func kg(on day: String) -> Double? { kg(after: V2HealthDay.apart(from, day)) }

    func ahead(_ kg: Double, on day: String) -> Double? {
        self.kg(on: day).map { plan.up ? kg - $0 : $0 - kg }
    }

    var how: String {
        if plan.mine { return "On the way to your own date" }
        return "At \(plan.pace == .easy ? "an" : "a") \(plan.pace.name.lowercased()) pace"
    }
}

struct V2Milestone: Identifiable {
    let id: Int
    let name: String
    let kg: Double
    let reached: String?
    let due: Date?

    @MainActor static func all(_ store: BodyStore) -> [V2Milestone] {
        let p = store.points
        guard let goal = store.goalWeight, let first = p.first, let last = p.last, abs(goal - first.kg) >= 0.3 else { return [] }
        let up = goal > first.kg, week: Double = store.estimate?.perWeek ?? 0
        let names = ["A quarter of the way", "Half way", "Three quarters", "Your goal"]
        return (1...4).map { i in
            let kg = first.kg + (goal - first.kg) * Double(i) / 4
            let day = p.first { up ? $0.kg >= kg - 0.05 : $0.kg <= kg + 0.05 }?.day
            let weeks = week == 0 ? -1 : (kg - last.kg) / week
            let due: Date? = day != nil || weeks < 0 || weeks > 520 ? nil
                : Calendar.current.date(byAdding: .day, value: Int((weeks * 7).rounded()), to: V2HealthDay.date(V2HealthDay.today))
            return V2Milestone(id: i, name: names[i - 1], kg: kg, reached: day, due: due)
        }
    }
}

enum V2Kilos {
    static func text(_ v: Double) -> String { String(format: "%.1f", v) }
    static func moved(_ d: Double) -> String {
        abs(d) < 0.05 ? "No change" : "\(text(abs(d))) kg \(d > 0 ? "up" : "down")"
    }
    static func against(_ d: Double) -> String {
        if abs(d) < 0.15 { return "right on the plan" }
        return text(abs(d)) + (d > 0 ? " kg ahead of the plan" : " kg behind the plan")
    }
    static func signed(_ d: Double) -> String { abs(d) < 0.05 ? "0.0" : (d > 0 ? "+" : "\u{2212}") + text(abs(d)) }

    static func average(_ p: [BodyStore.Weight], _ from: String, _ to: String) -> (kg: Double, n: Int)? {
        let v: [Double] = p.filter { $0.day >= from && $0.day <= to }.map(\.kg)
        guard !v.isEmpty else { return nil }
        return (kg: v.reduce(0, +) / Double(v.count), n: v.count)
    }
}

struct V2HealthBucket: Identifiable {
    let from: String
    let to: String
    var label = ""
    var id: String { from }
    var days: [String] { from == to ? [from] : V2HealthDay.list(from, to) }
    var name: String { from == to ? V2HealthDay.name(from) : V2HealthDay.span(from, to) }
}

enum V2HealthRange: String, CaseIterable, Identifiable, Hashable {
    case week, month, quarter, year, all

    var id: String { rawValue }
    var name: String {
        switch self {
        case .week: return "Week"
        case .month: return "Month"
        case .quarter: return "3 months"
        case .year: return "Year"
        case .all: return "All"
        }
    }
    var days: Int? {
        switch self {
        case .week: return 7
        case .month: return 30
        case .quarter: return 91
        case .year: return 365
        case .all: return nil
        }
    }
    var before: String {
        switch self {
        case .week: return "the 7 days before"
        case .month: return "the 30 days before"
        case .quarter: return "the 3 months before"
        case .year: return "the year before"
        case .all: return "before"
        }
    }

    static let picks: [(V2HealthRange, String)] = allCases.map { ($0, $0.name) }
    static let steps: [(V2HealthRange, String)] = [V2HealthRange.week, .month, .quarter, .year].map { ($0, $0.name) }

    func buckets(_ end: String) -> [V2HealthBucket] {
        switch self {
        case .week, .month:
            let n = days ?? 7
            return (0..<n).map { i in
                let d = V2HealthDay.add(end, i - n + 1)
                return V2HealthBucket(from: d, to: d, label: self == .week ? V2HealthDay.letters[V2HealthDay.weekday(d)] : "")
            }
        case .quarter:
            return (0..<13).map { i in
                let to = V2HealthDay.add(end, (i - 12) * 7)
                return V2HealthBucket(from: V2HealthDay.add(to, -6), to: to)
            }
        case .year, .all:
            let start = V2HealthDay.date(String(end.prefix(7)) + "-01")
            return (0..<12).compactMap { i in
                guard let a = Calendar.current.date(byAdding: .month, value: i - 11, to: start),
                      let b = Calendar.current.date(byAdding: .month, value: 1, to: a) else { return nil }
                let from = RTime.iso.string(from: a), last = V2HealthDay.add(RTime.iso.string(from: b), -1)
                return V2HealthBucket(from: from, to: min(last, end), label: String(V2HealthDay.mon(from).prefix(1)))
            }
        }
    }
}

struct V2HealthRed<Content: View>: View {
    let content: () -> Content

    init(@ViewBuilder content: @escaping () -> Content) { self.content = content }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) { content() }
            .foregroundStyle(.white)
            .padding(.horizontal, V2.side)
            .padding(.top, 6)
            .padding(.bottom, 20)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(Skin.top)
    }
}

struct V2HealthPick<T: Hashable>: View {
    let options: [(T, String)]
    @Binding var pick: T

    var body: some View {
        HStack(spacing: 0) {
            ForEach(Array(options.enumerated()), id: \.offset) { _, o in one(o.0, o.1) }
        }
        .padding(3)
        .background(RoundedRectangle(cornerRadius: 14, style: .continuous).fill(Color.white.opacity(0.2)))
    }

    private func one(_ key: T, _ name: String) -> some View {
        let on = key == pick
        return Button {
            V2.haptic()
            withAnimation(.snappy(duration: 0.2)) { pick = key }
        } label: {
            Text(name).font(.system(size: 15, weight: on ? .semibold : .medium)).lineLimit(1)
                .padding(.horizontal, 8).fixedSize()
                .foregroundStyle(on ? Color.black : Color.white)
                .frame(maxWidth: .infinity, minHeight: 40)
                .background(RoundedRectangle(cornerRadius: 11, style: .continuous).fill(on ? Color.white : Color.clear))
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(on ? .isSelected : [])
    }
}

struct V2HealthStepper: View {
    let title: String
    let before: (() -> Void)?
    let after: (() -> Void)?

    var body: some View {
        HStack(spacing: 0) {
            arrow("chevron.left", "The one before", before)
            Text(title).font(.system(size: 17, weight: .semibold)).lineLimit(1).minimumScaleFactor(0.8).frame(maxWidth: .infinity)
            arrow("chevron.right", "The next one", after)
        }
        .padding(.horizontal, -8)
    }

    private func arrow(_ icon: String, _ label: String, _ go: (() -> Void)?) -> some View {
        Button { if let go { V2.haptic(); go() } } label: {
            Image(systemName: icon).font(.system(size: 16, weight: .semibold)).frame(width: 44, height: 44).contentShape(Rectangle())
                .opacity(go == nil ? 0.35 : 1)
        }
        .buttonStyle(PressStyle())
        .disabled(go == nil)
        .accessibilityLabel(label)
    }
}

struct V2HealthSay<Buttons: View>: View {
    let title: String
    let text: String
    let buttons: () -> Buttons

    init(_ title: String, _ text: String, @ViewBuilder buttons: @escaping () -> Buttons) {
        self.title = title
        self.text = text
        self.buttons = buttons
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 5) {
            Text(title).font(.system(size: 19, weight: .semibold)).kerning(-0.3)
            if !text.isEmpty { Text(text).font(.system(size: 16)).foregroundStyle(Skin.mut).fixedSize(horizontal: false, vertical: true) }
            if Buttons.self != EmptyView.self { HStack(spacing: 8) { buttons() }.padding(.top, 10) }
        }
        .padding(.horizontal, V2.side)
        .padding(.vertical, 18)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Skin.soft)
    }
}

struct V2HealthFoot: View {
    let main: String
    let go: () -> Void
    var other = ""
    var alt: () -> Void = {}

    var body: some View {
        HStack(spacing: 0) {
            half(main, Skin.red, go)
            if !other.isEmpty { half(other, Skin.second, alt) }
        }
    }

    private func half(_ title: String, _ ground: Color, _ act: @escaping () -> Void) -> some View {
        Button { V2.haptic(); act() } label: {
            Text(title).font(.system(size: 17, weight: .semibold)).foregroundStyle(.white).lineLimit(1).minimumScaleFactor(0.8)
                .padding(.horizontal, 10)
                .frame(maxWidth: .infinity, minHeight: 58)
                .background(ground.ignoresSafeArea(edges: .bottom))
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

struct V2HealthRuler: View {
    @Binding var value: Double
    let step: Double
    let range: ClosedRange<Double>
    var major = 10
    var gap: CGFloat = 11
    let label: (Double) -> String
    @State private var from: Double?
    @State private var pos: Double?

    private var at: Double { pos ?? value / step }

    var body: some View {
        V2RulerFace(pos: at, step: step, range: range, major: major, gap: gap, label: label)
            .animation(Live.still || from != nil ? nil : .snappy(duration: 0.2), value: at)
            .frame(height: 74)
            .overlay(alignment: .top) { Rectangle().fill(Skin.act).frame(width: 3, height: 46) }
            .contentShape(Rectangle())
            .modifier(PulsePan(right: true, left: true, moved: slide, ended: { from = nil; pos = nil }))
            .accessibilityElement()
            .accessibilityLabel("Ruler")
            .accessibilityValue(label(value))
            .accessibilityAdjustableAction { d in
                if d == .increment { put(value + step) } else { put(value - step) }
            }
    }

    private func slide(_ x: CGFloat) {
        let start = from ?? at
        if from == nil { from = start }
        let p = min(range.upperBound / step, max(range.lowerBound / step, start - Double(x / gap)))
        pos = p
        put(p * step)
    }

    private func put(_ v: Double) {
        let n = min(range.upperBound, max(range.lowerBound, (v / step).rounded() * step))
        guard abs(n - value) > step / 10 else { return }
        value = n
        V2.haptic()
    }
}

private struct V2RulerFace: View, Animatable {
    var pos: Double
    let step: Double
    let range: ClosedRange<Double>
    let major: Int
    let gap: CGFloat
    let label: (Double) -> String
    var animatableData: Double {
        get { pos }
        set { pos = newValue }
    }

    var body: some View { Canvas { c, size in draw(c, size) } }

    private func draw(_ c: GraphicsContext, _ size: CGSize) {
        let mid = size.width / 2, now = Int(pos.rounded())
        let n = Int(mid / gap) + 1
        for i in -n...n {
            let k = now + i, v = Double(k) * step
            guard v >= range.lowerBound - step / 2, v <= range.upperBound + step / 2 else { continue }
            let long = k % major == 0
            let x = mid + CGFloat(Double(k) - pos) * gap
            var p = Path()
            p.addRect(CGRect(x: x - 0.8, y: 0, width: 1.6, height: long ? 34 : 20))
            c.fill(p, with: .color(long ? Skin.ink : Skin.mut.opacity(0.6)))
            if long {
                c.draw(Text(label(v)).font(.system(size: 13)).foregroundColor(Skin.mut), at: CGPoint(x: x, y: 60))
            }
        }
    }
}

struct V2HealthNudge: View {
    let icon: String
    let label: String
    var ground = Skin.soft
    let act: () -> Void

    var body: some View {
        Button { V2.haptic(); act() } label: {
            Image(systemName: icon).font(.system(size: 18, weight: .semibold)).foregroundStyle(Skin.ink).frame(width: 48, height: 48)
                .background(RoundedRectangle(cornerRadius: 14, style: .continuous).fill(ground))
                .contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
        .buttonRepeatBehavior(.enabled)
        .accessibilityLabel(label)
    }
}

enum V2HealthStep: Hashable {
    case weighIns, milestones, pace
    case day(String), days, weeks
    case one(V2HealthGoal)
}

struct V2Weight: View {
    let back: () -> Void
    @State private var path: [V2HealthStep]

    init(back: @escaping () -> Void, at start: [V2HealthStep] = []) {
        self.back = back
        _path = State(initialValue: start)
    }

    var body: some View {
        NavigationStack(path: $path) {
            V2WeightHome(back: back, go: { path.append($0) })
                .navigationDestination(for: V2HealthStep.self) { s in V2HealthStepPage(step: s, path: $path, leave: back) }
        }
        .v2HealthDigits()
    }
}

struct V2Targets: View {
    let back: () -> Void
    private let day: String
    @State private var path: [V2HealthStep]

    init(back: @escaping () -> Void, day: String? = nil, weeks: Bool = false, goal: V2HealthGoal? = nil) {
        self.back = back
        self.day = day ?? V2HealthDay.today
        var start: [V2HealthStep] = weeks ? [.weeks] : []
        if let goal { start = [.one(goal)] }
        _path = State(initialValue: start)
    }

    var body: some View {
        NavigationStack(path: $path) {
            V2TargetsDay(day: day, back: back, go: { path.append($0) }, leave: back)
                .navigationDestination(for: V2HealthStep.self) { s in V2HealthStepPage(step: s, path: $path, leave: back) }
        }
        .v2HealthDigits()
    }
}

private struct V2HealthStepPage: View {
    let step: V2HealthStep
    @Binding var path: [V2HealthStep]
    let leave: () -> Void

    var body: some View {
        switch step {
        case .weighIns: V2WeighIns(back: back)
        case .milestones: V2WeightMilestones(back: back, go: go)
        case .pace: V2WeightPace(back: back)
        case .day(let d): V2TargetsDay(day: d, back: back, go: go, leave: leave)
        case .days: V2TargetsMonth(back: back, go: go)
        case .weeks: V2TargetsWeeks(back: back, go: go)
        case .one(let g): V2TargetOne(goal: g, back: back, go: go, leave: leave)
        }
    }

    private func back() { if !path.isEmpty { path.removeLast() } }
    private func go(_ s: V2HealthStep) { path.append(s) }
}

@MainActor
private func v2OpenGym(_ leave: () -> Void) {
    withAnimation(.snappy(duration: 0.25)) { TabState.shared.gym = true }
    leave()
}

private struct V2WeightHome: View {
    let back: () -> Void
    let go: (V2HealthStep) -> Void
    @ObservedObject private var store = BodyStore.shared
    @ObservedObject private var book = V2HealthBook.shared
    @AppStorage("v2.weight.range") private var rangeRaw = V2HealthRange.quarter.rawValue
    @State private var picked: String?
    @State private var sheet: V2HealthSheet?

    private var range: V2HealthRange { V2HealthRange(rawValue: rangeRaw) ?? .quarter }

    var body: some View {
        let p = store.points
        V2OpenedPage("Weight", back: back, trailing: { top }, content: { page(p) })
            .safeAreaInset(edge: .bottom, spacing: 0) {
                V2HealthFoot(main: "Log weight", go: { sheet = .weight(V2HealthDay.today) }, other: "Goal and pace", alt: { go(.pace) })
            }
            .v2HealthSheet($sheet)
            .task { await store.load() }
    }

    private var top: some View {
        HStack(spacing: 6) {
            V2TopButton("list.bullet", "All weigh-ins") { go(.weighIns) }
            Menu {
                Button { go(.milestones) } label: { Label("Milestones", systemImage: "flag") }
                Button { sheet = .plan } label: { Label("The whole plan", systemImage: "list.clipboard") }
                Button { sheet = .body } label: { Label("Body and goals", systemImage: "figure.arms.open") }
            } label: { V2TopButton.face("ellipsis") }
                .accessibilityLabel("More")
        }
    }

    @ViewBuilder private func page(_ p: [BodyStore.Weight]) -> some View {
        if p.isEmpty {
            V2Empty(title: "No weigh-ins yet", text: "Log your first one: the chart, your real pace and the milestones start from it.",
                    button: "Log weight", action: { sheet = .weight(V2HealthDay.today) })
        } else {
            let i = spot(p)
            red(p, i)
            tiles(p, i)
            V2WeightSay(points: p, go: go)
            thatDay(p[i].day)
            nextMilestone
            lastOnes(p)
        }
    }

    private func spot(_ p: [BodyStore.Weight]) -> Int {
        guard let d = picked, let i = p.firstIndex(where: { $0.day == d }) else { return p.count - 1 }
        return i
    }

    private func shown(_ p: [BodyStore.Weight], _ day: String) -> [BodyStore.Weight] {
        guard let n = range.days else { return p }
        let now = V2HealthDay.today
        let end = V2HealthDay.add(now, -(V2HealthDay.apart(day, now) / n) * n)
        let from = V2HealthDay.add(end, 1 - n)
        return p.filter { $0.day >= from && $0.day <= end }
    }

    private func red(_ p: [BodyStore.Weight], _ i: Int) -> some View {
        let list = shown(p, p[i].day), last = i == p.count - 1
        let before: (() -> Void)? = i > 0 ? { picked = p[i - 1].day } : nil
        let after: (() -> Void)? = last ? nil : { picked = i + 1 == p.count - 1 ? nil : p[i + 1].day }
        return V2HealthRed {
            V2HealthStepper(title: V2HealthDay.title(p[i].day), before: before, after: after)
            HStack(alignment: .firstTextBaseline, spacing: 7) {
                Text(V2Kilos.text(p[i].kg)).font(.system(size: 54, weight: .semibold)).kerning(-1.6).monospacedDigit()
                    .contentTransition(.numericText())
                Text("kg").font(.system(size: 20, weight: .semibold))
            }
            Text(line(p, i, list)).font(.system(size: 16)).fixedSize(horizontal: false, vertical: true).padding(.bottom, 14)
            V2WeightChart(points: list, picked: last ? nil : p[i].day, pick: { d in picked = d == p.last?.day ? nil : d })
            V2HealthPick(options: V2HealthRange.picks, pick: Binding(get: { range }, set: { rangeRaw = $0.rawValue })).padding(.top, 14)
        }
    }

    private func line(_ p: [BodyStore.Weight], _ i: Int, _ list: [BodyStore.Weight]) -> String {
        if i == p.count - 1, let a = list.first, list.count > 1 {
            return V2Kilos.moved(p[i].kg - a.kg) + " since " + V2HealthDay.short(a.day)
        }
        guard i > 0 else { return "Your first weigh-in" }
        let head = V2Kilos.moved(p[i].kg - p[i - 1].kg) + " since " + V2HealthDay.short(p[i - 1].day)
        guard let plan = V2WeightPlan.of(store), let a = plan.ahead(p[i].kg, on: p[i].day) else { return head }
        return head + ", " + V2Kilos.against(a)
    }

    @ViewBuilder private func tiles(_ p: [BodyStore.Weight], _ i: Int) -> some View {
        let t: [V2Tiles.Tile] = i == p.count - 1 ? nowTiles(p) : dayTiles(p, i)
        if !t.isEmpty { V2Tiles(columns: min(3, t.count), height: 104, tiles: t) }
    }

    private func nowTiles(_ p: [BodyStore.Weight]) -> [V2Tiles.Tile] {
        let now = V2HealthDay.today
        var out: [V2Tiles.Tile] = []
        let est = store.estimate
        if let a = V2Kilos.average(p, V2HealthDay.add(now, -6), now), let b = V2Kilos.average(p, V2HealthDay.add(now, -13), V2HealthDay.add(now, -7)) {
            out.append(V2Tiles.Tile(label: "This week", value: V2Kilos.signed(a.kg - b.kg), unit: "kg", sub: "on last week"))
        }
        if let t = store.trend {
            out.append(V2Tiles.Tile(label: "Real pace", value: GoalPlan.signed(t, 2), sub: "kg a week"))
        }
        if let e = est, let by = e.by {
            out.append(V2Tiles.Tile(label: "Goal day", value: V2HealthDay.said(by), sub: e.real ? "at your pace" : "by the plan", open: { go(.pace) }))
        }
        return out
    }

    private func dayTiles(_ p: [BodyStore.Weight], _ i: Int) -> [V2Tiles.Tile] {
        var out: [V2Tiles.Tile] = []
        if i > 0 {
            let b = p[i - 1]
            out.append(V2Tiles.Tile(label: "Before", value: V2Kilos.text(b.kg), unit: "kg", sub: V2HealthDay.short(b.day), open: { picked = b.day }))
        }
        if i + 1 < p.count {
            let a = p[i + 1]
            out.append(V2Tiles.Tile(label: "After", value: V2Kilos.text(a.kg), unit: "kg", sub: V2HealthDay.short(a.day), open: { picked = a.day }))
        }
        let from = V2HealthDay.monday(p[i].day)
        if let w = V2Kilos.average(p, from, V2HealthDay.add(from, 6)), w.n > 1 {
            out.append(V2Tiles.Tile(label: "That week", value: V2Kilos.text(w.kg), unit: "kg", sub: "average of \(w.n)"))
        }
        return out
    }

    @ViewBuilder private func thatDay(_ day: String) -> some View {
        let goals: [V2HealthGoal] = V2HealthGoal.allCases.filter { book.value($0, day) != nil }
        if !goals.isEmpty {
            V2Section(day == V2HealthDay.today ? "Today" : "That day", link: "Open the day", go: { go(.day(day)) }) {
                ForEach(goals) { g in
                    V2Row(g.name, sub: book.line(g, day), lead: .icon(g.icon), last: g == goals.last, action: { go(.one(g)) }, trailing: {
                        Text(g == .gym ? "" : g.said(book.value(g, day) ?? 0)).font(.system(size: 17, weight: .medium)).monospacedDigit()
                    })
                }
            }
        }
    }

    @ViewBuilder private var nextMilestone: some View {
        let all = V2Milestone.all(store)
        if let m = all.first(where: { $0.reached == nil }) ?? all.last {
            V2Section("Milestones", count: "", link: "All of them", go: { go(.milestones) }) {
                V2Row("\(V2Kilos.text(m.kg)) kg, \(m.name.lowercased())", sub: milestoneLine(m), lead: .icon("flag.fill"), last: true,
                      action: { go(.milestones) })
            }
        }
    }

    private func milestoneLine(_ m: V2Milestone) -> String {
        if let d = m.reached { return "Reached " + V2HealthDay.name(d).lowercasedFirst }
        guard let due = m.due else { return "No date yet: your weight isn't moving towards it" }
        return "Next, around " + V2HealthDay.said(due)
    }

    private func lastOnes(_ p: [BodyStore.Weight]) -> some View {
        let list: [Int] = Array(p.indices.suffix(4).reversed())
        return V2Section("Weigh-ins", link: "All \(p.count)", go: { go(.weighIns) }) {
            ForEach(list, id: \.self) { i in
                V2Row(V2HealthDay.name(p[i].day), sub: i > 0 ? V2Kilos.moved(p[i].kg - p[i - 1].kg) : "The first one",
                      value: V2Kilos.text(p[i].kg) + " kg", last: i == list.last, action: { sheet = .weight(p[i].day) })
            }
        }
    }
}

private extension String {
    var lowercasedFirst: String { self == "Today" || self == "Yesterday" ? lowercased() : self }
}

private struct V2WeightChart: View {
    let points: [BodyStore.Weight]
    let picked: String?
    let pick: (String) -> Void
    @ObservedObject private var store = BodyStore.shared

    private struct Line {
        var values: [Double] = []
        var at: [Int] = []

        init(_ p: [BodyStore.Weight]) {
            for k in p.indices {
                at.append(values.count)
                guard k + 1 < p.count else { values.append(p[k].kg); break }
                let n = max(1, V2HealthDay.apart(p[k].day, p[k + 1].day))
                for j in 0..<n { values.append(p[k].kg + (p[k + 1].kg - p[k].kg) * Double(j) / Double(n)) }
            }
        }
    }

    var body: some View {
        if points.count < 2 {
            Text(points.isEmpty ? "No weigh-ins in this time" : "One weigh-in in this time: a line needs two")
                .font(.system(size: 16)).opacity(0.85).frame(maxWidth: .infinity, minHeight: 172, alignment: .leading)
        } else {
            chart(Line(points))
        }
    }

    private func chart(_ l: Line) -> some View {
        let goal = near(l.values), plan = planned(l.values.count)
        let spot: Int? = points.firstIndex { $0.day == picked }.map { l.at[$0] }
        return VStack(alignment: .leading, spacing: 8) {
            V2Curve(values: l.values, goal: goal, color: .white, height: 150, picked: spot, pick: { i in if let i { choose(i, l) } })
                .background(V2PlanPath(plan: plan, values: l.values, goal: goal)
                    .stroke(Color.white.opacity(0.45), style: StrokeStyle(lineWidth: 2.4, lineCap: .round)).clipped())
            HStack {
                Text(V2HealthDay.short(points[0].day))
                Spacer()
                Text(V2HealthDay.short(points[points.count - 1].day))
            }
            .font(.system(size: 13)).opacity(0.85)
            HStack(spacing: 16) {
                key("Logged", 1, dotted: false)
                if plan.contains(where: { $0 != nil }) { key("Plan", 0.45, dotted: false) }
                if goal != nil { key("Goal \(Fmt.n(goal ?? 0, 1))", 0.6, dotted: true) }
            }
        }
    }

    private func key(_ name: String, _ see: Double, dotted: Bool) -> some View {
        HStack(spacing: 6) {
            HStack(spacing: 2) {
                ForEach(0..<(dotted ? 4 : 1), id: \.self) { _ in
                    Rectangle().fill(Color.white.opacity(see)).frame(width: dotted ? 3 : 16, height: 3)
                }
            }
            Text(name).font(.system(size: 13, weight: .medium))
        }
        .accessibilityHidden(true)
    }

    private func choose(_ i: Int, _ l: Line) {
        guard let k = l.at.indices.min(by: { abs(l.at[$0] - i) < abs(l.at[$1] - i) }), points[k].day != picked ?? points.last?.day else { return }
        V2.haptic()
        pick(points[k].day)
    }

    private func near(_ v: [Double]) -> Double? {
        guard let g = store.goalWeight, let lo = v.min(), let hi = v.max() else { return nil }
        let off = g > hi ? g - hi : g < lo ? lo - g : 0
        return off <= max(1.5, (hi - lo) * 1.5) ? g : nil
    }

    private func planned(_ n: Int) -> [Double?] {
        guard let p = V2WeightPlan.of(store) else { return [] }
        let off = V2HealthDay.apart(p.from, points[0].day)
        return (0..<n).map { p.kg(after: off + $0) }
    }
}

private struct V2PlanPath: Shape {
    let plan: [Double?]
    let values: [Double]
    let goal: Double?

    func path(in r: CGRect) -> Path {
        var p = Path()
        let all: [Double] = values + (goal.map { [$0] } ?? [])
        guard plan.count > 1, let lo = all.min(), let hi = all.max() else { return p }
        let span = max(hi - lo, 0.0001), high = r.height - 8
        var on = false
        for (i, v) in plan.enumerated() {
            guard let v else { on = false; continue }
            let at = CGPoint(x: r.width * CGFloat(i) / CGFloat(plan.count - 1), y: 4 + high * CGFloat(1 - (v - lo) / span))
            if on { p.addLine(to: at) } else { p.move(to: at) }
            on = true
        }
        return p
    }
}

private struct V2WeightSay: View {
    let points: [BodyStore.Weight]
    let go: (V2HealthStep) -> Void
    @ObservedObject private var store = BodyStore.shared
    @ObservedObject private var book = V2HealthBook.shared

    var body: some View {
        if let goal = store.goalWeight, let now = points.last {
            if abs(goal - now.kg) < 0.3 {
                V2HealthSay("You are at your goal", "Keep it there, or set a new one when you want one.") {
                    V2Button("New goal", .red) { go(.pace) }
                }
            } else {
                V2HealthSay(title(now), text(now, goal)) {
                    if off(now) { V2Button("Plan from today", .red) { store.planFrom = V2HealthDay.today; Haptic.done() } }
                    V2Button("Adjust the pace", .gray) { go(.pace) }
                }
            }
        } else {
            V2HealthSay("No goal weight yet", "Put one in and the plan, the milestones and the day you get there follow.") {
                V2Button("Set a goal", .red) { go(.pace) }
            }
        }
    }

    private func ahead(_ w: BodyStore.Weight) -> Double? {
        guard let p = V2WeightPlan.of(store), p.from < w.day else { return nil }
        return p.ahead(w.kg, on: w.day)
    }

    private func off(_ w: BodyStore.Weight) -> Bool { ahead(w).map { abs($0) >= 0.5 } ?? false }

    private func title(_ w: BodyStore.Weight) -> String {
        guard let a = ahead(w) else { return "Your plan starts here" }
        return abs(a) < 0.15 ? "Right on the plan" : V2Kilos.against(a)
    }

    private func text(_ w: BodyStore.Weight, _ goal: Double) -> String {
        var out: [String] = []
        if let p = V2WeightPlan.of(store), p.from < w.day, let kg = p.kg(on: w.day), abs(kg - w.kg) >= 0.15 {
            let from = "\(V2Kilos.text(p.plan.from)) kg on \(V2HealthDay.short(p.from))"
            out.append("\(p.how) from \(from) you would weigh \(V2Kilos.text(kg)) kg now.")
        }
        out.append(advice(up: goal > w.kg, from: w.kg, goal: goal))
        if let f = foodDays { out.append(f) }
        return out.joined(separator: " ")
    }

    private func advice(up: Bool, from kg: Double, goal: Double) -> String {
        guard let t = store.trend else { return "Weigh in three or more mornings a week: after about two weeks your real pace shows here." }
        let d = UserDefaults.standard
        let plan = GoalPlan.his(from: kg, to: goal, paceRaw: d.object(forKey: "body.pace") as? Int ?? 1, goalBy: d.double(forKey: "body.goalBy"))
        guard up ? t > 0.05 : t < -0.05 else {
            return up ? "You are not gaining now: add about 250 kcal a day and check again in two weeks."
                      : "You are not losing now: take about 250 kcal a day off and check again in two weeks."
        }
        if abs(t) < plan.perWeek * 0.6 {
            return "Your real pace is slower than the plan: eat about 150 kcal \(up ? "more" : "less") a day and check again in two weeks."
        }
        if abs(t) > plan.perWeek * 1.6 {
            return up ? "Faster than the plan: about 150 kcal less a day keeps the gain lean." : "Faster than the plan: about 150 kcal more a day keeps your muscle."
        }
        return "Your real pace fits the plan: keep going."
    }

    private var foodDays: String? {
        guard book.target(.kcal) != nil else { return nil }
        let now = V2HealthDay.today
        let v = book.values(.kcal, V2HealthDay.list(V2HealthDay.add(now, -28), V2HealthDay.add(now, -1)))
        guard v.count >= 7 else { return nil }
        let n = v.filter { book.met(.kcal, $0) }.count
        return "You \(book.isLimit(.kcal) ? "stayed under" : "reached") your calories on \(n) of the last \(v.count) days you logged."
    }
}

private struct V2WeighIns: View {
    let back: () -> Void
    @ObservedObject private var store = BodyStore.shared
    @State private var weeks = false
    @State private var sheet: V2HealthSheet?
    @State private var gone: BodyStore.Weight?

    private struct Row: Identifiable {
        let id: String
        let title: String
        let sub: String
        let kg: Double
        let day: String?
    }

    var body: some View {
        let p = store.points
        V2OpenedPage("Weigh-ins", sub: head(p), back: back, content: { page(p) })
            .safeAreaInset(edge: .bottom, spacing: 0) { foot }
            .v2HealthSheet($sheet)
    }

    private func head(_ p: [BodyStore.Weight]) -> String {
        guard let a = p.first, let z = p.last, p.count > 1 else { return "" }
        return "\(p.count) since \(V2HealthDay.short(a.day)), \(V2Kilos.moved(z.kg - a.kg).lowercased())"
    }

    private var foot: some View {
        VStack(spacing: 0) {
            if let g = gone {
                V2Notice(title: "One weigh-in deleted", sub: V2HealthDay.name(g.day), button: "Undo") {
                    store.logWeight(g.kg, on: g.day)
                    gone = nil
                }
            }
            V2HealthFoot(main: "Log weight", go: { sheet = .weight(V2HealthDay.today) })
        }
    }

    @ViewBuilder private func page(_ p: [BodyStore.Weight]) -> some View {
        V2HealthRed {
            V2HealthPick(options: [(false, "Every one"), (true, "Week average")], pick: $weeks)
        }
        if p.isEmpty { V2Empty(title: "No weigh-ins yet", text: "They show here by month, each with its change.") }
        let waiting = store.waitingWeighIns
        ForEach(months(p), id: \.self) { m in month(m, p, waiting) }
    }

    private func months(_ p: [BodyStore.Weight]) -> [String] {
        let all: [String] = p.map { w in String((weeks ? V2HealthDay.monday(w.day) : w.day).prefix(7)) }
        return Set(all).sorted(by: >)
    }

    private func month(_ m: String, _ p: [BodyStore.Weight], _ waiting: [String: [String]]) -> some View {
        let mine = p.filter { $0.day.hasPrefix(m) }
        let was: Double? = p.last { $0.day < m }?.kg ?? mine.first?.kg
        let change: String = mine.last.map { V2Kilos.moved($0.kg - (was ?? $0.kg)).lowercased() } ?? ""
        let rows: [Row] = weeks ? weekRows(m, p) : dayRows(mine, p)
        return V2Section(V2HealthDay.month(m + "-01"), count: change) {
            ForEach(rows) { r in row(r, last: r.id == rows.last?.id, canDrop: r.day.map { waiting[$0] != nil } ?? false) }
        }
    }

    @ViewBuilder private func row(_ r: Row, last: Bool, canDrop: Bool) -> some View {
        let words = V2Kilos.text(r.kg) + " kg"
        if let day = r.day {
            V2Row(r.title, sub: r.sub, value: words, last: last, action: { sheet = .weight(day) })
                .contextMenu {
                    Button { sheet = .weight(day) } label: { Label("Edit", systemImage: "pencil") }
                    if canDrop { Button(role: .destructive) { drop(day, r.kg) } label: { Label("Delete", systemImage: "trash") } }
                }
        } else {
            V2Row(r.title, sub: r.sub, last: last, trailing: {
                Text(words).font(.system(size: 17, weight: .medium)).monospacedDigit()
            })
        }
    }

    private func drop(_ day: String, _ kg: Double) {
        store.dropWeight(day)
        gone = BodyStore.Weight(day: day, kg: kg)
    }

    private func dayRows(_ mine: [BodyStore.Weight], _ p: [BodyStore.Weight]) -> [Row] {
        mine.reversed().map { w in
            let was = p.last { $0.day < w.day }
            return Row(id: w.day, title: V2HealthDay.name(w.day), sub: was.map { V2Kilos.moved(w.kg - $0.kg) } ?? "The first one", kg: w.kg, day: w.day)
        }
    }

    private func weekRows(_ month: String, _ p: [BodyStore.Weight]) -> [Row] {
        let mondays: [String] = Set(p.map { V2HealthDay.monday($0.day) }).filter { $0.hasPrefix(month) }.sorted(by: >)
        return mondays.compactMap { m in
            guard let a = V2Kilos.average(p, m, V2HealthDay.add(m, 6)) else { return nil }
            let b = V2Kilos.average(p, V2HealthDay.add(m, -7), V2HealthDay.add(m, -1))
            let n = "\(a.n) weigh-in\(a.n == 1 ? "" : "s")"
            let sub: String = b.map { V2Kilos.moved(a.kg - $0.kg) + " on the week before, " + n } ?? n
            return Row(id: "w" + m, title: V2HealthDay.span(m, V2HealthDay.add(m, 6)), sub: sub, kg: a.kg, day: nil)
        }
    }
}

private struct V2WeightMilestones: View {
    let back: () -> Void
    let go: (V2HealthStep) -> Void
    @ObservedObject private var store = BodyStore.shared
    @ObservedObject private var book = V2HealthBook.shared
    @ObservedObject private var gym = GymBook.shared

    var body: some View {
        V2OpenedPage("Milestones", back: back, content: { page })
            .safeAreaInset(edge: .bottom, spacing: 0) { V2HealthFoot(main: "Goal and pace", go: { go(.pace) }) }
    }

    @ViewBuilder private var page: some View {
        let all = V2Milestone.all(store)
        let next: Int? = all.first { $0.reached == nil }?.id
        if let part = store.goalPart, let e = store.estimate, !all.isEmpty {
            V2Hero("From \(V2Kilos.text(e.from)) to \(V2Kilos.text(e.goal)) kg", value: "\(Int((part * 100).rounded()))%", unit: "of the way",
                   part: part, note: heroNote(e))
            V2Section("On the way", count: "\(all.filter { $0.reached != nil }.count) of \(all.count)") {
                ForEach(all) { m in V2MilestoneRow(m: m, next: m.id == next, last: m.id == all.count) }
            }
        } else {
            V2Empty(title: "No milestones yet", text: "They are the quarters of the way from your first weigh-in to your goal weight.",
                    button: "Set a goal", action: { go(.pace) })
        }
        habits
    }

    private func heroNote(_ e: GoalEstimate) -> String {
        guard let by = e.by else { return "You are there" }
        return "\(V2Kilos.text(abs(e.goal - e.now))) kg to go, around \(V2HealthDay.said(by)) \(e.real ? "at your real pace" : "by the plan")"
    }

    private var habits: some View {
        let now = V2HealthDay.today, week = V2HealthDay.monday(now)
        let n = store.points.filter { $0.day >= week }.count
        let runs: [V2HealthGoal] = [V2HealthGoal.protein, .water, .sleep].filter { book.first($0) != nil && book.target($0) != nil }
        return V2Section("What carries it") {
            habit("Weigh-ins this week", "Three or more show the real pace", "scalemass.fill", "\(n)", { go(.weighIns) })
            habit("Gym weeks in a row", "\(gym.weekCount) of \(gym.perWeek) this week", "dumbbell.fill", "\(gym.streakWeeks)", { go(.one(.gym)) })
            ForEach(runs) { g in
                habit("\(g.name) days in a row", book.line(g, now), g.icon, "\(book.run(g, upTo: now))", { go(.one(g)) })
            }
        }
    }

    private func habit(_ title: String, _ sub: String, _ icon: String, _ n: String, _ open: @escaping () -> Void) -> some View {
        V2Row(title, sub: sub, lead: .icon(icon), value: n, action: open)
    }
}

private struct V2MilestoneRow: View {
    let m: V2Milestone
    let next: Bool
    let last: Bool

    var body: some View {
        HStack(alignment: .top, spacing: 14) {
            VStack(spacing: 0) {
                Image(systemName: m.reached != nil ? "checkmark" : "flag.fill").font(.system(size: 15, weight: .semibold))
                    .foregroundStyle(m.reached != nil ? Skin.page : next ? Color.white : Skin.mut)
                    .frame(width: 38, height: 38)
                    .background(RoundedRectangle(cornerRadius: 11, style: .continuous).fill(m.reached != nil ? Skin.ink : next ? Skin.red : Skin.soft2))
                if !last { Rectangle().fill(Skin.soft2).frame(width: 2).frame(maxHeight: .infinity) }
            }
            VStack(alignment: .leading, spacing: 2) {
                Text("\(V2Kilos.text(m.kg)) kg").font(.system(size: 18, weight: .semibold)).monospacedDigit()
                Text(m.name).font(.system(size: 15)).foregroundStyle(Skin.mut)
            }
            .padding(.bottom, last ? 8 : 22)
            Spacer(minLength: 8)
            Text(when).font(.system(size: 15, weight: next ? .semibold : .regular)).foregroundStyle(next ? Skin.act : Skin.mut).padding(.top, 2)
        }
        .padding(.horizontal, V2.side)
        .padding(.top, 6)
        .fixedSize(horizontal: false, vertical: true)
        .accessibilityElement(children: .combine)
    }

    private var when: String {
        if let d = m.reached { return V2HealthDay.short(d) }
        return m.due.map { "about " + V2HealthDay.said($0) } ?? "no date yet"
    }
}

private struct V2WeightPace: View {
    let back: () -> Void
    @ObservedObject private var store = BodyStore.shared
    @State private var kg: Double
    @State private var word: String
    @State private var pace: Int
    @State private var by: Date
    @State private var sheet: V2HealthSheet?

    init(back: @escaping () -> Void) {
        self.back = back
        let s = BodyStore.shared, d = UserDefaults.standard
        let now: Double = s.current ?? 70
        let set = d.double(forKey: "body.goalBy")
        let start = Calendar.current.startOfDay(for: Date())
        let later = Calendar.current.date(byAdding: .day, value: 84, to: start) ?? start
        _kg = State(initialValue: s.goalWeight ?? now)
        _word = State(initialValue: s.goal)
        _pace = State(initialValue: d.object(forKey: "body.pace") as? Int ?? 1)
        _by = State(initialValue: set > start.timeIntervalSince1970 ? Date(timeIntervalSince1970: set) : later)
    }

    var body: some View {
        V2OpenedPage("Goal and pace", back: back, content: { page })
            .safeAreaInset(edge: .bottom, spacing: 0) {
                if store.current != nil { V2HealthFoot(main: "Save", go: save, other: "Cancel", alt: back) }
            }
            .v2HealthSheet($sheet)
    }

    @ViewBuilder private var page: some View {
        if let now = store.current {
            hero(plan(now, pace))
            goalRow(now)
            wordRow
            V2Section("Pace") {
                ForEach(GoalPlan.Pace.allCases) { p in paceRow(p, plan(now, p.rawValue)) }
                ownDate
            }
            real(plan(now, pace))
            V2Row("The whole plan", sub: "Every week, food and training", lead: .icon("list.clipboard"), last: true, action: { sheet = .plan })
        } else {
            V2Empty(title: "Log a weight first", text: "The plan goes from your weight to your goal.", button: "Log weight",
                    action: { sheet = .weight(V2HealthDay.today) })
        }
    }

    private func plan(_ now: Double, _ raw: Int) -> GoalPlan {
        GoalPlan.his(from: now, to: kg, paceRaw: raw, goalBy: by.timeIntervalSince1970)
    }

    private func hero(_ p: GoalPlan) -> some View {
        let name = p.mine ? "your own date" : "\(p.pace == .easy ? "an" : "a") \(p.pace.name.lowercased()) pace"
        let how = p.mine ? "by \(name)" : "at \(name)"
        return V2HealthRed {
            Text(p.reached ? "You are there" : V2HealthDay.said(p.mine ? by : p.end))
                .font(.system(size: 50, weight: .semibold)).kerning(-1.4).lineLimit(1).minimumScaleFactor(0.6)
            Text(p.reached ? "Your goal is your weight now" : "\(Fmt.n(kg, 1)) kg \(how), \(GoalPlan.span(p.weeks)) from now")
                .font(.system(size: 16)).padding(.top, 2)
        }
    }

    private func goalRow(_ now: Double) -> some View {
        let away = abs(kg - now)
        return V2Row("Goal weight", sub: away < 0.05 ? "What you weigh now" : "\(V2Kilos.text(away)) kg to \(kg > now ? "gain" : "lose")", trailing: {
            HStack(spacing: 0) {
                bump("minus", "Less", -0.5)
                Text(Fmt.n(kg, 1)).font(.system(size: 18, weight: .semibold)).monospacedDigit().frame(minWidth: 50)
                bump("plus", "More", 0.5)
            }
            .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(Skin.soft))
        })
    }

    private func bump(_ icon: String, _ label: String, _ by: Double) -> some View {
        Button {
            V2.haptic()
            kg = min(250, max(30, ((kg + by) * 2).rounded() / 2))
        } label: {
            Image(systemName: icon).font(.system(size: 15, weight: .semibold)).frame(width: 44, height: 44).contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
        .buttonRepeatBehavior(.enabled)
        .accessibilityLabel(label)
    }

    private var wordRow: some View {
        let name = BodyStore.goals.first { $0.value == word }?.label ?? "General fitness"
        return Menu {
            ForEach(BodyStore.goals, id: \.self) { c in
                Button { word = c.value } label: { if c.value == word { Label(c.label, systemImage: "checkmark") } else { Text(c.label) } }
            }
        } label: {
            V2Row("What for", sub: name, trailing: { V2Go() })
        }
        .buttonStyle(.plain)
    }

    private func paceRow(_ p: GoalPlan.Pace, _ g: GoalPlan) -> some View {
        choice(p.name, rate(g), on: pace == p.rawValue, end: g.reached ? "" : V2HealthDay.said(g.end)) {
            pace = p.rawValue
        }
    }

    private func rate(_ g: GoalPlan) -> String {
        g.reached ? "" : Fmt.n(g.perWeek, 2) + " kg a week, " + food(g)
    }

    private var dateRate: String { store.current.map { rate(plan($0, GoalPlan.mineTag)) } ?? "" }

    private func food(_ g: GoalPlan) -> String {
        if let l = store.level { return "\(Fmt.n(Double(l + g.kcalShift))) kcal" }
        return "\(Fmt.n(Double(abs(g.kcalShift)))) kcal \(g.up ? "over" : "under") a day"
    }

    @ViewBuilder private var ownDate: some View {
        let on = pace == GoalPlan.mineTag
        choice("My own date", on ? dateRate : "Pick a day, the pace follows", on: on, end: on ? V2HealthDay.said(by) : "") { pace = GoalPlan.mineTag }
        if on {
            DatePicker("Reach it by", selection: $by, in: tomorrow..., displayedComponents: .date)
                .font(.system(size: 17, weight: .medium)).tint(Skin.act)
                .padding(.horizontal, V2.side).padding(.vertical, 8)
            HStack(spacing: 8) {
                span("8 weeks", 8)
                span("12 weeks", 12)
                span("6 months", 26)
                span("1 year", 52)
            }
            .padding(.horizontal, V2.side)
            .padding(.bottom, 14)
        }
    }

    private var tomorrow: Date { Calendar.current.date(byAdding: .day, value: 1, to: Date()) ?? Date() }

    private func span(_ name: String, _ weeks: Int) -> some View {
        Button {
            V2.haptic()
            by = Calendar.current.date(byAdding: .day, value: 7 * weeks, to: Calendar.current.startOfDay(for: Date())) ?? by
        } label: {
            Text(name).font(.system(size: 15, weight: .semibold)).lineLimit(1).minimumScaleFactor(0.75).foregroundStyle(Skin.ink)
                .frame(maxWidth: .infinity, minHeight: 44)
                .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(Skin.soft))
        }
        .buttonStyle(PressStyle())
    }

    private func choice(_ title: String, _ sub: String, on: Bool, end: String, act: @escaping () -> Void) -> some View {
        Button { V2.haptic(); withAnimation(.snappy(duration: 0.2)) { act() } } label: {
            HStack(spacing: 14) {
                Circle().fill(on ? Skin.red : Skin.soft2).frame(width: 24, height: 24)
                    .overlay { if on { Circle().fill(Color.white).frame(width: 9, height: 9) } }
                VStack(alignment: .leading, spacing: 2) {
                    Text(title).font(.system(size: 17, weight: .medium))
                    if !sub.isEmpty { Text(sub).font(.system(size: 15)).foregroundStyle(Skin.mut) }
                }
                Spacer(minLength: 8)
                Text(end).font(.system(size: 17, weight: .medium)).monospacedDigit()
            }
            .foregroundStyle(Skin.ink)
            .padding(.horizontal, V2.side)
            .frame(minHeight: 62)
            .contentShape(Rectangle())
        }
        .buttonStyle(V2RowPress())
        .accessibilityAddTraits(on ? .isSelected : [])
    }

    private func real(_ p: GoalPlan) -> some View {
        let t = store.trend
        let title: String = t.map { "Your real pace is \(GoalPlan.signed($0, 2)) kg a week" } ?? "Your real pace isn't known yet"
        let text: String = t == nil ? "Weigh in three or more mornings a week: after about two weeks it shows here." : "From your last four weeks. " + advice(p)
        return V2HealthSay(title, text) { EmptyView() }
    }

    private func advice(_ p: GoalPlan) -> String {
        if p.reached { return "" }
        let share = p.perWeek / max(1, p.from)
        if p.mine {
            if share > GoalPlan.share(.fast, up: p.up) * 1.05 {
                return p.up ? "Your date asks for more than Fast: more of the gain will be fat. A later one is kinder."
                            : "Your date asks for more than Fast: hard on muscle and energy. A later one is safer."
            }
            return share < GoalPlan.share(.easy, up: p.up) ? "Your date asks for less than Easy: a calm way there." : "Your date asks for a pace you can keep."
        }
        if p.up {
            return ["Easy keeps the fat that comes with it lowest.", "Steady is lean gain for most people who train.",
                    "Fast gets there sooner, with more fat to lose later."][p.pace.rawValue]
        }
        return ["Easy is the gentlest on your training.", "Steady: fat comes off, muscle stays.",
                "Fast gets there sooner but risks muscle and energy."][p.pace.rawValue]
    }

    private func save() {
        let d = UserDefaults.standard
        var change: [String: String] = [:]
        let was: Double = store.goalWeight ?? store.current ?? 0
        let newGoal = abs(was - kg) > 0.04
        if newGoal { change["goal_weight_kg"] = String(format: "%.1f", kg) }
        if word != store.goal { change["goal"] = word }
        let newPace = pace != (d.object(forKey: "body.pace") as? Int ?? 1)
        let newDate = pace == GoalPlan.mineTag && abs(d.double(forKey: "body.goalBy") - by.timeIntervalSince1970) > 1
        d.set(pace, forKey: "body.pace")
        if pace == GoalPlan.mineTag { d.set(by.timeIntervalSince1970, forKey: "body.goalBy") }
        if newGoal || newPace || newDate { store.planFrom = V2HealthDay.today }
        Haptic.done()
        if !change.isEmpty {
            let c = change
            Task { await store.save(c) }
        }
        back()
    }
}

struct V2LogWeight: View {
    @ObservedObject private var store = BodyStore.shared
    @Environment(\.dismiss) private var dismiss
    @State private var day: String
    @State private var kg: Double
    @State private var chip: String
    @State private var date: Date

    init(day: String) {
        let s = BodyStore.shared, now = V2HealthDay.today
        let had = s.points.first { $0.day == day }?.kg
        _day = State(initialValue: day)
        _kg = State(initialValue: had ?? s.points.last { $0.day <= day }?.kg ?? s.current ?? 70)
        _chip = State(initialValue: day == now ? "today" : day == V2HealthDay.add(now, -1) ? "yesterday" : "other")
        _date = State(initialValue: V2HealthDay.date(day))
    }

    private var had: Double? { store.points.first { $0.day == day }?.kg }

    var body: some View {
        VStack(spacing: 0) {
            V2OpenedTop(had == nil ? "Log weight" : "Edit weight", sub: last, backIcon: "xmark", back: { dismiss() }, trailing: { EmptyView() })
            ScrollView {
                VStack(spacing: 0) {
                    chips
                    number
                    V2HealthRuler(value: $kg, step: 0.1, range: 30...250, label: { Fmt.n($0) }).padding(.top, 18)
                    if had != nil, store.waitingWeighIns[day] != nil { deleteRow }
                }
                .padding(.vertical, 18)
            }
        }
        .background(Skin.page)
        .foregroundStyle(Skin.ink)
        .safeAreaInset(edge: .bottom, spacing: 0) { V2HealthFoot(main: "Save", go: save, other: "Cancel", alt: { dismiss() }) }
        .presentationDetents([.large])
        .onChange(of: chip) { _, c in pick(c) }
        .onChange(of: date) { _, d in if chip == "other" { move(to: min(RTime.iso.string(from: d), V2HealthDay.today)) } }
    }

    private var last: String {
        guard let p = store.points.last(where: { $0.day != day }) else { return "Your first weigh-in" }
        return "Last: \(V2Kilos.text(p.kg)) kg, \(V2HealthDay.short(p.day))"
    }

    @ViewBuilder private var chips: some View {
        V2Chips(chips: [(key: "today", name: "Today", count: 0), (key: "yesterday", name: "Yesterday", count: 0),
                        (key: "other", name: chip == "other" ? V2HealthDay.full(day) : "Pick a day", count: 0)], pick: $chip)
        if chip == "other" {
            DatePicker("Which day", selection: $date, in: ...Date(), displayedComponents: .date)
                .font(.system(size: 17, weight: .medium)).tint(Skin.act)
                .padding(.horizontal, V2.side).padding(.top, 12)
        }
    }

    private var number: some View {
        VStack(spacing: 4) {
            HStack(spacing: 12) {
                V2HealthNudge(icon: "minus", label: "Less") { bump(-0.1) }
                HStack(alignment: .firstTextBaseline, spacing: 6) {
                    Text(V2Kilos.text(kg)).font(.system(size: 62, weight: .semibold)).kerning(-2).monospacedDigit().lineLimit(1).minimumScaleFactor(0.6)
                        .contentTransition(.numericText()).animation(Live.still ? nil : .snappy(duration: 0.2), value: kg)
                    Text("kg").font(.system(size: 20, weight: .semibold)).foregroundStyle(Skin.mut)
                }
                .frame(maxWidth: .infinity)
                V2HealthNudge(icon: "plus", label: "More") { bump(0.1) }
            }
            Text(line).font(.system(size: 16)).foregroundStyle(Skin.mut).multilineTextAlignment(.center)
        }
        .padding(.horizontal, V2.side)
        .padding(.top, 26)
    }

    private var line: String {
        guard let p = store.points.last(where: { $0.day < day }) else { return "Everything is counted from this one" }
        let head = V2Kilos.moved(kg - p.kg) + " since " + V2HealthDay.name(p.day).lowercasedFirst
        guard let a = V2WeightPlan.of(store)?.ahead(kg, on: day) else { return head }
        return head + ", " + V2Kilos.against(a)
    }

    private var deleteRow: some View {
        V2Button("Delete this weigh-in", icon: "trash", .gray) {
            store.dropWeight(day)
            dismiss()
        }
        .padding(.horizontal, V2.side)
        .padding(.top, 26)
    }

    private func bump(_ by: Double) { kg = min(250, max(30, ((kg + by) * 10).rounded() / 10)) }

    private func pick(_ c: String) {
        let now = V2HealthDay.today
        switch c {
        case "today": move(to: now)
        case "yesterday": move(to: V2HealthDay.add(now, -1))
        default: date = V2HealthDay.date(day)
        }
    }

    private func move(to d: String) {
        day = d
        if let v = had { kg = v }
    }

    private func save() {
        store.logWeight(kg, on: day)
        dismiss()
    }
}

private struct V2TargetsDay: View {
    let back: () -> Void
    let go: (V2HealthStep) -> Void
    let leave: () -> Void
    @State private var day: String
    @State private var sheet: V2HealthSheet?
    @ObservedObject private var book = V2HealthBook.shared
    @AppStorage("tools.water.last") private var waterMark = ""
    @AppStorage("tools.sleep.last") private var sleepMark = ""

    init(day: String, back: @escaping () -> Void, go: @escaping (V2HealthStep) -> Void, leave: @escaping () -> Void) {
        _day = State(initialValue: day)
        self.back = back
        self.go = go
        self.leave = leave
    }

    private var today: String { V2HealthDay.today }
    private var isToday: Bool { day == today }

    var body: some View {
        let _ = (waterMark, sleepMark)
        V2OpenedPage("Targets", back: back, trailing: { top }, content: { page })
            .v2HealthSheet($sheet)
            .onAppear { book.look() }
    }

    private var top: some View {
        HStack(spacing: 6) {
            V2TopButton("calendar", "All days") { go(.days) }
            Menu {
                ForEach([V2HealthGoal.kcal, .protein, .water, .sleep, .gym]) { g in
                    Button { sheet = .target(g) } label: { Label(g == .gym ? "Gym days a week" : g.name, systemImage: g.icon) }
                }
            } label: { V2TopButton.face("pencil") }
                .accessibilityLabel("Change a target")
        }
    }

    @ViewBuilder private var page: some View {
        red
        let goals: [V2HealthGoal] = shown
        if goals.isEmpty {
            V2Empty(title: "Nothing logged", text: "No food, water, sleep, steps or workout is known for this day.")
        } else {
            score
            ForEach(goals) { g in row(g, last: g == goals.last) }
            story
        }
        weighIn
        V2Section("Over time") {
            V2Row("How it is going", sub: "Averages against the time before", lead: .icon("chart.bar.fill"), action: { go(.weeks) })
            V2Row("All days", sub: "Every day by how much of it was met", lead: .icon("calendar"), last: true, action: { go(.days) })
        }
    }

    private var shown: [V2HealthGoal] {
        guard isToday || book.score(day) != nil else { return [] }
        return V2HealthGoal.allCases.filter { book.counts($0, day) || (isToday && $0 == .sleep) }
    }

    private var red: some View {
        let after: (() -> Void)? = isToday ? nil : { show(V2HealthDay.add(day, 1)) }
        return V2HealthRed {
            V2HealthStepper(title: V2HealthDay.title(day), before: { show(V2HealthDay.add(day, -1)) }, after: after)
            HStack(spacing: 0) {
                ForEach(week, id: \.self) { d in cell(d) }
            }
            .padding(.top, 10)
        }
    }

    private var week: [String] {
        let m = V2HealthDay.monday(day)
        return (0..<7).map { V2HealthDay.add(m, $0) }
    }

    private func show(_ d: String) { withAnimation(.snappy(duration: 0.2)) { day = d } }

    private func cell(_ d: String) -> some View {
        let on = d == day, s = book.score(d), later = d > today
        let part: CGFloat = s.map { CGFloat($0.met) / CGFloat(max(1, $0.of)) } ?? 0
        let fill: Color = on ? Skin.red : .white
        let said: String = s.map { "\($0.met) of \($0.of) met" } ?? "Nothing logged"
        return Button { V2.haptic(); show(d) } label: {
            VStack(spacing: 7) {
                Text(V2HealthDay.letters[V2HealthDay.weekday(d)]).font(.system(size: 14, weight: on ? .semibold : .medium))
                    .foregroundStyle(on ? Color.black : Color.white)
                RoundedRectangle(cornerRadius: 8, style: .continuous).fill(on ? Color.black.opacity(0.1) : Color.white.opacity(0.25))
                    .frame(width: 30, height: 30)
                    .overlay(alignment: .bottom) { Rectangle().fill(fill).frame(height: 30 * part) }
                    .clipShape(RoundedRectangle(cornerRadius: 8, style: .continuous))
            }
            .padding(.vertical, 8)
            .frame(maxWidth: .infinity)
            .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(on ? Color.white : Color.clear).padding(.horizontal, 2))
            .opacity(later ? 0.5 : 1)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .disabled(later)
        .accessibilityLabel(V2HealthDay.name(d))
        .accessibilityValue(said)
    }

    private var score: some View {
        let s = book.score(day), g = book.going
        let big: String = isToday ? "\(g.ok) of \(g.of) on track" : "\(s?.met ?? 0) of \(s?.of ?? 0) met"
        let met = s?.met ?? 0
        let side: String = isToday ? (met == 0 ? "None met yet" : "\(met) met") : versus
        return HStack(alignment: .firstTextBaseline) {
            Text(big).font(.system(size: 25, weight: .semibold)).kerning(-0.6)
            Spacer(minLength: 8)
            Text(side).font(.system(size: 15)).foregroundStyle(Skin.mut)
        }
        .lineLimit(1)
        .minimumScaleFactor(0.8)
        .padding(.horizontal, V2.side)
        .padding(.top, 20)
        .padding(.bottom, 4)
    }

    private var usual: Double? {
        let v: [Double] = V2HealthDay.list(V2HealthDay.add(day, -7), V2HealthDay.add(day, -1)).compactMap { book.score($0).map { Double($0.met) } }
        return v.count >= 3 ? v.reduce(0, +) / Double(v.count) : nil
    }

    private var versus: String {
        guard let u = usual, let s = book.score(day) else { return "" }
        let d = Double(s.met) - u
        return d >= 0.5 ? "Better than usual" : d <= -0.5 ? "Below usual" : "As usual"
    }

    private func row(_ g: V2HealthGoal, last: Bool) -> some View {
        let b = action(g)
        return V2TargetRow(goal: g, day: day, icon: b.icon, label: b.label, last: last, act: b.act, open: { go(.one(g)) })
    }

    private func action(_ g: V2HealthGoal) -> (icon: String, label: String, act: () -> Void) {
        let open: () -> Void = { go(.one(g)) }
        switch g {
        case .kcal, .protein:
            guard let m = meal else { return (icon: "chevron.right", label: "Open", act: open) }
            return (icon: isToday ? "plus" : "pencil", label: isToday ? "Add food" : "Change the food", act: { if !RtInputs.shared.reopen(day, m.id) { sheet = .meal(day, m) } })
        case .water where isToday:
            return (icon: "plus", label: "Add a glass", act: drink)
        case .sleep where isToday && book.value(.sleep, day) == nil:
            return (icon: "plus", label: "Log last night", act: { sheet = .sleep })
        case .gym where isToday:
            return (icon: "play.fill", label: "Open the gym", act: { v2OpenGym(leave) })
        default:
            return (icon: "chevron.right", label: "Open", act: open)
        }
    }

    private var meal: RBlock? {
        let all = book.eaten(day).meals, now = RTime.nowRel()
        let open = all.filter { !$0.eaten }
        if isToday { return (open.last { $0.block.start <= now } ?? open.first ?? all.last)?.block }
        return (open.first ?? all.last)?.block
    }

    private func drink() {
        Haptic.done()
        Task {
            _ = await HealthLog.addWater(250)
            book.touch()
        }
    }

    @ViewBuilder private var story: some View {
        if isToday { todayStory } else { pastStory }
    }

    @ViewBuilder private var todayStory: some View {
        let behind: [V2HealthGoal] = V2HealthGoal.allCases.filter { book.mark($0, day) == .behind }
        if let g = behind.min(by: { gap($0) < gap($1) }) {
            V2HealthSay("\(g.name) needs you first", book.line(g, day) + "." + tip(g)) { EmptyView() }.padding(.top, 16)
        } else if book.going.of > 0 {
            V2HealthSay("Going well", "Everything you track today is met or on its way.") { EmptyView() }.padding(.top, 16)
        }
    }

    private func gap(_ g: V2HealthGoal) -> Double {
        guard let t = book.target(g), t > 0 else { return 1 }
        return (book.value(g, day) ?? 0) / t - (book.share(g) ?? 1)
    }

    private func tip(_ g: V2HealthGoal) -> String {
        switch g {
        case .water:
            guard let t = book.target(.water) else { return "" }
            let n = Int(((t - (book.value(.water, day) ?? 0)) / 0.25).rounded(.up))
            return n > 0 ? " \(n) more glass\(n == 1 ? "" : "es") reach\(n == 1 ? "es" : "") it." : ""
        case .kcal, .protein:
            let now = RTime.nowRel()
            guard let m = book.eaten(day).meals.first(where: { !$0.eaten && $0.block.start > now }) else { return "" }
            return " \(m.title) comes at \(m.block.at)."
        default: return ""
        }
    }

    @ViewBuilder private var pastStory: some View {
        if let s = book.score(day) {
            V2HealthSay(pastTitle(s.met, s.of), pastText(usual)) { EmptyView() }.padding(.top, 16)
        }
    }

    private func pastTitle(_ met: Int, _ of: Int) -> String {
        if met == of { return "Everything met" }
        switch versus {
        case "Better than usual": return "A good day"
        case "Below usual": return "A weaker day"
        default: return "\(met) of \(of) met"
        }
    }

    private func pastText(_ u: Double?) -> String {
        var out: [String] = []
        if let u { out.append("The week before you met \(Fmt.n(u, 1)) a day.") }
        var best: (g: V2HealthGoal, d: Double)?, worst: (g: V2HealthGoal, d: Double)?
        for g in V2HealthGoal.allCases where g != .gym && !book.isLimit(g) {
            guard let v = book.value(g, day), let t = book.target(g), t > 0, let was = book.usual(g, before: day) else { continue }
            let d = (v - was) / t
            if d > max(0.05, best?.d ?? 0) { best = (g: g, d: d) }
            if d < min(-0.05, worst?.d ?? 0) { worst = (g: g, d: d) }
        }
        if let b = best { out.append("\(b.g.name) was \(b.g.said(b.d * (book.target(b.g) ?? 0))) over your usual.") }
        if let w = worst { out.append("\(w.g.name) was \(w.g.said(-w.d * (book.target(w.g) ?? 0))) under it.") }
        if out.isEmpty { return "With a few more days logged, this says how the day compares." }
        return out.joined(separator: " ")
    }

    @ViewBuilder private var weighIn: some View {
        if let w = BodyStore.shared.points.first(where: { $0.day == day }) {
            V2Section("Weight") {
                V2Row("Weighed in", sub: "Tap to change it", lead: .icon("scalemass.fill"), value: V2Kilos.text(w.kg) + " kg", last: true,
                      action: { sheet = .weight(day) })
            }
        }
    }
}

private struct V2TargetRow: View {
    let goal: V2HealthGoal
    let day: String
    let icon: String
    let label: String
    let last: Bool
    let act: () -> Void
    let open: () -> Void
    @ObservedObject private var book = V2HealthBook.shared

    var body: some View {
        HStack(spacing: 14) {
            Button { V2.haptic(); open() } label: { words }.buttonStyle(.plain)
            Button { V2.haptic(); act() } label: {
                Image(systemName: icon).font(.system(size: 16, weight: .semibold)).foregroundStyle(Skin.ink).frame(width: 44, height: 44)
                    .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(Skin.soft))
                    .contentShape(Rectangle())
            }
            .buttonStyle(PressStyle())
            .accessibilityLabel(label)
        }
        .padding(.vertical, 13)
        .overlay(alignment: .bottom) { if !last { Rectangle().fill(Skin.hair).frame(height: 1) } }
        .padding(.horizontal, V2.side)
    }

    private var words: some View {
        let v = book.value(goal, day), t: Double = book.target(goal) ?? 1
        let mark = book.mark(goal, day)
        return VStack(alignment: .leading, spacing: 8) {
            HStack(alignment: .firstTextBaseline, spacing: 5) {
                Text(goal.name).font(.system(size: 17, weight: .medium))
                Spacer(minLength: 6)
                numbers(v, t)
            }
            .lineLimit(1)
            V2Meter((v ?? 0) / max(0.01, t), on: mark == .behind ? Skin.red : Skin.ink)
                .overlay(alignment: .leading) { if let s = due { tick(s) } }
            Text(book.line(goal, day)).font(.system(size: 15)).foregroundStyle(Skin.mut).lineLimit(2)
        }
        .foregroundStyle(Skin.ink)
        .contentShape(Rectangle())
        .accessibilityElement(children: .combine)
    }

    @ViewBuilder private func numbers(_ v: Double?, _ t: Double) -> some View {
        if goal == .gym {
            if day == V2HealthDay.today, let b = book.gymBlock, (v ?? 0) < 1 {
                Text(b.at).font(.system(size: 17, weight: .semibold)).monospacedDigit()
            }
        } else {
            Text(v.map { goal.text($0) } ?? "\u{2013}").font(.system(size: 17, weight: .semibold)).monospacedDigit()
            Text("of " + goal.said(t)).font(.system(size: 16)).foregroundStyle(Skin.mut).monospacedDigit().minimumScaleFactor(0.8)
        }
    }

    private var due: Double? {
        guard day == V2HealthDay.today, !book.isLimit(goal), let s = book.share(goal), s > 0.02, s < 0.98 else { return nil }
        return s
    }

    private func tick(_ s: Double) -> some View {
        GeometryReader { g in
            Rectangle().fill(Skin.mut).frame(width: 2, height: 16).offset(x: g.size.width * CGFloat(s) - 1, y: -4)
        }
    }
}

private struct V2TargetOne: View {
    let goal: V2HealthGoal
    let back: () -> Void
    let go: (V2HealthStep) -> Void
    let leave: () -> Void
    @ObservedObject private var book = V2HealthBook.shared
    @ObservedObject private var gym = GymBook.shared
    @AppStorage("tools.water.last") private var waterMark = ""
    @AppStorage("tools.sleep.last") private var sleepMark = ""
    @State private var range = V2HealthRange.week
    @State private var picked: String?
    @State private var sheet: V2HealthSheet?

    private var today: String { V2HealthDay.today }
    private var target: Double { book.target(goal) ?? 0 }

    var body: some View {
        let _ = (waterMark, sleepMark)
        let all = range.buckets(today)
        V2OpenedPage(goal.name, back: back, trailing: { top }, content: { page(all) })
            .safeAreaInset(edge: .bottom, spacing: 0) { foot }
            .v2HealthSheet($sheet)
            .onChange(of: range) { _, _ in picked = nil }
    }

    @ViewBuilder private var top: some View {
        if goal != .steps { V2TopButton("pencil", "Change the target") { sheet = .target(goal) } }
    }

    @ViewBuilder private func page(_ all: [V2HealthBucket]) -> some View {
        red(all)
        tiles
        V2HealthSay(headline, insight) {
            if goal != .steps { V2Button(goal == .gym ? "Days a week" : "Change target", .gray) { sheet = .target(goal) } }
        }
        if goal == .kcal || goal == .protein { meals }
        days
    }

    private func value(_ b: V2HealthBucket) -> Double? {
        if goal == .gym { return Double(b.days.filter { book.workouts.contains($0) }.count) }
        return b.from == b.to ? book.value(goal, b.from) : book.average(goal, b.days)
    }

    private func red(_ all: [V2HealthBucket]) -> some View {
        let i = all.firstIndex { $0.from == picked } ?? all.count - 1
        let before: (() -> Void)? = i > 0 ? { picked = all[i - 1].from } : nil
        let after: (() -> Void)? = i < all.count - 1 ? { picked = all[i + 1].from } : nil
        let v = value(all[i])
        return V2HealthRed {
            V2HealthStepper(title: all[i].name, before: before, after: after)
            HStack(alignment: .firstTextBaseline, spacing: 7) {
                Text(big(v)).font(.system(size: 44, weight: .semibold)).kerning(-1.2).monospacedDigit().lineLimit(1).minimumScaleFactor(0.6)
                Text(small(all[i])).font(.system(size: 18, weight: .semibold)).lineLimit(1).minimumScaleFactor(0.7)
            }
            Text(line(all[i], v)).font(.system(size: 16)).padding(.top, 1).padding(.bottom, 16).fixedSize(horizontal: false, vertical: true)
            chart(all, i)
            V2HealthPick(options: V2HealthRange.steps, pick: $range).padding(.top, 16)
        }
    }

    private func big(_ v: Double?) -> String {
        guard let v else { return "\u{2013}" }
        return goal == .gym ? Fmt.n(v) : goal.text(v)
    }

    private func small(_ b: V2HealthBucket) -> String {
        if goal == .gym { return b.from == b.to ? "" : "workouts" }
        return "of " + goal.said(target) + (b.from == b.to ? "" : " a day")
    }

    private func line(_ b: V2HealthBucket, _ v: Double?) -> String {
        if b.from == b.to { return book.line(goal, b.from) }
        guard v != nil else { return "Nothing logged in this time" }
        if goal == .gym { return "Of \(gym.perWeek) a week" }
        let list = book.values(goal, b.days)
        return "Average of \(list.count) day\(list.count == 1 ? "" : "s"), met on \(list.filter { book.met(goal, $0) }.count)"
    }

    private func chart(_ all: [V2HealthBucket], _ i: Int) -> some View {
        let values: [Double] = all.map { value($0) ?? 0 }
        let labels: [String] = all.allSatisfy { $0.label.isEmpty } ? [] : all.map(\.label)
        return VStack(spacing: 8) {
            V2Columns(values: values, labels: labels, lit: i, goal: goal == .gym ? nil : target, height: 124, onTop: true, pick: { k in
                guard all.indices.contains(k), all[k].from != picked else { return }
                V2.haptic()
                picked = all[k].from
            })
            if labels.isEmpty, let a = all.first, let z = all.last {
                HStack {
                    Text(V2HealthDay.short(a.from))
                    Spacer()
                    Text(V2HealthDay.short(z.to))
                }
                .font(.system(size: 13)).opacity(0.85)
            }
        }
    }

    private var span: Int { range.days ?? 365 }
    private var these: [String] { V2HealthDay.list(V2HealthDay.add(today, 1 - span), today) }
    private var those: [String] { V2HealthDay.list(V2HealthDay.add(today, 1 - span * 2), V2HealthDay.add(today, -span)) }

    private var change: Double? {
        guard let a = book.average(goal, these), let b = book.average(goal, those), b > 0 else { return nil }
        return a / b - 1
    }

    @ViewBuilder private var tiles: some View {
        let t: [V2Tiles.Tile] = goal == .gym ? gymTiles : dayTiles
        if !t.isEmpty { V2Tiles(columns: min(3, t.count), height: 104, tiles: t) }
    }

    private var gymTiles: [V2Tiles.Tile] {
        let n = these.filter { book.workouts.contains($0) }.count
        return [V2Tiles.Tile(label: "This week", value: "\(gym.weekCount)", unit: "of \(gym.perWeek)", sub: "workouts"),
                V2Tiles.Tile(label: "In a row", value: "\(gym.streakWeeks)", sub: "weeks met"),
                V2Tiles.Tile(label: range.name, value: "\(n)", sub: n == 1 ? "workout" : "workouts")]
    }

    private var dayTiles: [V2Tiles.Tile] {
        let list = book.values(goal, these)
        guard let avg = book.average(goal, these) else { return [] }
        let run = book.run(goal, upTo: today), met = list.filter { book.met(goal, $0) }.count
        let sub: String = change.map { percent($0) } ?? "a day"
        var out = [V2Tiles.Tile(label: "Average", value: goal.text(avg), sub: sub),
                   V2Tiles.Tile(label: "Met", value: "\(met)", unit: "of \(list.count)", sub: list.count == 1 ? "day" : "days")]
        if run >= 2 {
            out.append(V2Tiles.Tile(label: "In a row", value: "\(run)", sub: "days"))
        } else if let best = these.filter({ book.value(goal, $0) != nil }).max(by: { (book.value(goal, $0) ?? 0) < (book.value(goal, $1) ?? 0) }) {
            out.append(V2Tiles.Tile(label: book.isLimit(goal) ? "Most" : "Best day", value: goal.text(book.value(goal, best) ?? 0), sub: V2HealthDay.short(best),
                                    open: { go(.day(best)) }))
        }
        return out
    }

    private func percent(_ c: Double) -> String {
        let n = Int((c * 100).rounded())
        return n == 0 ? "as before" : (n > 0 ? "+" : "\u{2212}") + "\(abs(n))%"
    }

    private var headline: String {
        if goal == .gym {
            let left = gym.perWeek - gym.weekCount
            return left <= 0 ? "This week is met" : "\(left) more this week"
        }
        guard let c = change else { return "Not enough days to compare yet" }
        let n = abs(Int((c * 100).rounded()))
        if n < 3 { return "About the same as before" }
        return "\(n)% \(c > 0 ? "more" : "less") than before"
    }

    private var insight: String {
        if goal == .gym { return gymInsight }
        var out: [String] = []
        if let a = book.average(goal, these), let b = book.average(goal, those) {
            out.append("\(goal.said(a)) a day against \(goal.said(b)) in \(range.before).")
        } else {
            out.append("With numbers for \(range.before) too, this says how much it changed.")
        }
        if let w = weakDay { out.append(w) }
        if goal.growing { out.append("Today counts once it is over.") }
        return out.joined(separator: " ")
    }

    private var gymInsight: String {
        let last = gym.finished.first.map { gym.lastLine($0) }
        return "Next is \(gym.nextDay.name)." + (last.map { " Last one: \($0)." } ?? "")
    }

    private var weakDay: String? {
        guard range != .week, !book.isLimit(goal) else { return nil }
        var by = [[Double]](repeating: [], count: 7)
        for d in these where !(goal.growing && d == today) {
            if let v = book.value(goal, d) { by[V2HealthDay.weekday(d)].append(v) }
        }
        guard by.allSatisfy({ $0.count >= 2 }) else { return nil }
        let avg: [Double] = by.map { $0.reduce(0, +) / Double($0.count) }
        guard let low = avg.indices.min(by: { avg[$0] < avg[$1] }), let all = book.average(goal, these), avg[low] < all * 0.9 else { return nil }
        let names = ["Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays", "Sundays"]
        return "\(names[low]) are your lowest, \(goal.said(avg[low])) on average."
    }

    @ViewBuilder private var meals: some View {
        let list = book.eaten(today).meals
        if !list.isEmpty {
            V2Section("Today's meals", count: "\(list.filter(\.eaten).count) of \(list.count)") {
                ForEach(list) { m in
                    let n = goal == .kcal ? "\(Fmt.n(m.kcal.rounded())) kcal" : "\(Fmt.n(m.protein.rounded())) g"
                    V2Row(m.title, sub: m.words, lead: .time(m.block.at), value: m.eaten ? n : "",
                          action: { if !RtInputs.shared.reopen(today, m.block.id) { sheet = .meal(today, m.block) } })
                }
                V2Row("Vitamins and minerals", sub: book.vitals, lead: .time(""), last: true, action: { sheet = .vitals })
            }
        }
    }

    @ViewBuilder private var days: some View {
        let list: [String] = Array(V2HealthDay.list(V2HealthDay.add(today, -29), today).reversed().filter { book.value(goal, $0) != nil }.prefix(14))
        if !list.isEmpty {
            V2Section("Days", link: "All days", go: { go(.days) }) {
                ForEach(list, id: \.self) { d in
                    V2Row(V2HealthDay.name(d), sub: book.line(goal, d), last: d == list.last, action: { go(.day(d)) }, trailing: { dayEnd(d) })
                }
            }
        } else {
            V2Empty(title: "Nothing logged yet", text: goal == .steps ? "Steps come from Apple Health." : "What you log shows here day by day.")
        }
    }

    private func dayEnd(_ d: String) -> some View {
        let v: Double = book.value(goal, d) ?? 0
        return HStack(spacing: 10) {
            if goal != .gym { Text(goal.said(v)).font(.system(size: 16, weight: .medium)).monospacedDigit() }
            V2Check(state: book.met(goal, v) ? .done : .open)
        }
    }

    @ViewBuilder private var foot: some View {
        switch goal {
        case .water:
            V2HealthFoot(main: "Add a glass", go: { drink(250) }, other: "Add a bottle", alt: { drink(500) })
        case .kcal, .protein:
            if let m = nextMeal {
                V2HealthFoot(main: "Add food", go: { if !RtInputs.shared.reopen(today, m.id) { sheet = .meal(today, m) } }, other: "Scan", alt: { sheet = .scan })
            } else {
                V2HealthFoot(main: "Scan a pack", go: { sheet = .scan })
            }
        case .sleep:
            V2HealthFoot(main: book.value(.sleep, today) == nil ? "Log last night" : "Change last night", go: { sheet = .sleep })
        case .gym:
            V2HealthFoot(main: "Open the gym", go: { v2OpenGym(leave) })
        case .steps:
            EmptyView()
        }
    }

    private var nextMeal: RBlock? {
        let all = book.eaten(today).meals, now = RTime.nowRel()
        let open = all.filter { !$0.eaten }
        return (open.last { $0.block.start <= now } ?? open.first ?? all.last)?.block
    }

    private func drink(_ ml: Int) {
        Haptic.done()
        Task {
            _ = await HealthLog.addWater(ml)
            book.touch()
        }
    }
}

private struct V2TargetsWeeks: View {
    let back: () -> Void
    let go: (V2HealthStep) -> Void
    @ObservedObject private var book = V2HealthBook.shared
    @ObservedObject private var gym = GymBook.shared
    @State private var range = V2HealthRange.week
    @State private var shift = 0
    @State private var picked: String?

    private struct Change: Identifiable {
        let goal: V2HealthGoal
        let now: Double
        let was: Double?
        let line: [Double]
        var id: String { goal.rawValue }
        var part: Double? { was.flatMap { $0 > 0 ? now / $0 - 1 : nil } }
    }

    private var span: Int { range.days ?? 7 }
    private var end: String { V2HealthDay.add(V2HealthDay.today, -span * shift) }
    private var these: [String] { V2HealthDay.list(V2HealthDay.add(end, 1 - span), end) }
    private var those: [String] { V2HealthDay.list(V2HealthDay.add(end, 1 - span * 2), V2HealthDay.add(end, -span)) }

    var body: some View {
        let now = these, was = those
        let list: [Change] = V2HealthGoal.allCases.compactMap { change($0, now, was) }
        V2OpenedPage("How it is going", back: back, content: { page(list, now) })
            .onAppear { book.look() }
            .onChange(of: range) { _, _ in shift = 0; picked = nil }
    }

    private func change(_ g: V2HealthGoal, _ now: [String], _ was: [String]) -> Change? {
        guard book.target(g) != nil else { return nil }
        if g == .gym {
            let a = now.filter { book.workouts.contains($0) }.count, b = was.filter { book.workouts.contains($0) }.count
            guard a + b > 0 else { return nil }
            return Change(goal: g, now: Double(a), was: Double(b), line: [])
        }
        guard let a = book.average(g, now) else { return nil }
        let line: [Double] = book.values(g, now)
        return Change(goal: g, now: a, was: book.average(g, was), line: line)
    }

    private func better(_ c: Change) -> Bool { (c.part ?? 0) * (book.isLimit(c.goal) ? -1 : 1) >= 0.03 }
    private func worse(_ c: Change) -> Bool { (c.part ?? 0) * (book.isLimit(c.goal) ? -1 : 1) <= -0.03 }

    @ViewBuilder private func page(_ list: [Change], _ now: [String]) -> some View {
        red(list, now)
        if list.isEmpty {
            V2Empty(title: "Nothing logged in this time", text: "Log food, water, sleep or a workout and the averages show here.")
        } else {
            V2Section("Average a day", count: "against \(range.before)") {
                ForEach(list) { c in row(c, last: c.id == list.last?.id) }
            }
            advice(list).padding(.top, 14)
        }
    }

    private func red(_ list: [Change], _ now: [String]) -> some View {
        let compared = list.filter { $0.part != nil }, up = compared.filter { better($0) }.count
        let buckets = range.buckets(end)
        let after: (() -> Void)? = shift > 0 ? { shift -= 1; picked = nil } : nil
        return V2HealthRed {
            V2HealthStepper(title: V2HealthDay.span(now.first ?? end, end), before: { shift += 1; picked = nil }, after: after)
            Text(compared.isEmpty ? "Not enough to compare yet" : "\(up) of \(compared.count) are better")
                .font(.system(size: 28, weight: .semibold)).kerning(-0.7).lineLimit(1).minimumScaleFactor(0.7)
            Text(metLine(now)).font(.system(size: 16)).padding(.top, 2).padding(.bottom, 16)
            chart(buckets)
            V2HealthPick(options: V2HealthRange.steps, pick: $range).padding(.top, 14)
        }
    }

    private func met(_ days: [String]) -> Double? {
        let v: [Double] = days.filter { $0 != V2HealthDay.today }.compactMap { book.score($0).map { Double($0.met) } }
        return v.isEmpty ? nil : v.reduce(0, +) / Double(v.count)
    }

    private func metLine(_ now: [String]) -> String {
        guard let a = met(now) else { return "Targets met show here once a day is over" }
        let head = "\(Fmt.n(a, 1)) targets met a day"
        guard let b = met(those) else { return head }
        let d = a - b
        return abs(d) < 0.1 ? head + ", as before" : head + ", \(Fmt.n(abs(d), 1)) \(d > 0 ? "more" : "fewer") than before"
    }

    private func chart(_ all: [V2HealthBucket]) -> some View {
        let values: [Double] = all.map { b in b.from == b.to ? Double(book.score(b.from)?.met ?? 0) : met(b.days) ?? 0 }
        let labels: [String] = all.allSatisfy { $0.label.isEmpty } ? [] : all.map(\.label)
        let i = all.firstIndex { $0.from == picked }
        return VStack(alignment: .leading, spacing: 10) {
            V2Columns(values: values, labels: labels, lit: i ?? all.count - 1, height: 96, onTop: true, pick: { k in
                guard all.indices.contains(k), all[k].from != picked else { return }
                V2.haptic()
                picked = all[k].from
            })
            if let i { reading(all[i], values[i]) }
        }
    }

    private func reading(_ b: V2HealthBucket, _ v: Double) -> some View {
        HStack(spacing: 10) {
            Text(b.name + ": " + Fmt.n(v, 1) + (b.from == b.to ? " met" : " met a day")).font(.system(size: 16, weight: .medium)).lineLimit(1)
            Spacer(minLength: 4)
            if b.from == b.to, b.from <= V2HealthDay.today {
                Button { V2.haptic(); go(.day(b.from)) } label: {
                    Text("Open the day").font(.system(size: 15, weight: .semibold)).foregroundStyle(.white)
                        .padding(.horizontal, 14).frame(height: 44)
                        .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(Skin.red))
                }
                .buttonStyle(PressStyle())
            }
        }
        .frame(minHeight: 44)
    }

    private func row(_ c: Change, last: Bool) -> some View {
        V2Row(c.goal.name, sub: c.goal == .gym ? c.goal.said(c.now) : c.goal.said(c.now) + " a day", lead: .icon(c.goal.icon), last: last,
              action: { go(.one(c.goal)) }, trailing: {
            HStack(spacing: 12) {
                if c.line.count > 1 { V2ArtView(art: .line(c.line), height: 30).frame(width: 64) }
                chip(c)
            }
        })
    }

    private func chip(_ c: Change) -> some View {
        let good = better(c), bad = worse(c)
        let words = chipText(c)
        let said: String = good ? "Better, " + words : bad ? "Worse, " + words : words
        return Text(words).font(.system(size: 14, weight: .semibold)).monospacedDigit().lineLimit(1)
            .foregroundStyle(bad ? Color.white : good ? Skin.page : Skin.ink)
            .padding(.horizontal, 9)
            .frame(minWidth: 58, minHeight: 28)
            .background(RoundedRectangle(cornerRadius: 9, style: .continuous).fill(bad ? Skin.red : good ? Skin.ink : Skin.soft2))
            .accessibilityLabel(said)
    }

    private func chipText(_ c: Change) -> String {
        guard let was = c.was else { return "New" }
        if c.goal == .gym {
            let d = Int(c.now - was)
            return d == 0 ? "Same" : (d > 0 ? "+" : "\u{2212}") + "\(abs(d))"
        }
        guard let p = c.part, abs(p) >= 0.005 else { return "Same" }
        return (p > 0 ? "+" : "\u{2212}") + "\(Int((abs(p) * 100).rounded()))%"
    }

    @ViewBuilder private func advice(_ list: [Change]) -> some View {
        let short: [(c: Change, part: Double)] = list.compactMap { c in
            guard c.goal != .gym, !book.met(c.goal, c.now), !book.isLimit(c.goal), let t = book.target(c.goal), t > 0 else { return nil }
            return (c: c, part: c.now / t)
        }
        if let w = short.min(by: { $0.part < $1.part }) {
            V2HealthSay("Work on \(w.c.goal.name.lowercased()) first", under(w.c)) {
                V2Button("Open \(w.c.goal.name.lowercased())", .red) { go(.one(w.c.goal)) }
            }
        } else if let k = list.first(where: { book.isLimit($0.goal) && !book.met($0.goal, $0.now) }) {
            V2HealthSay("Calories run over", "\(k.goal.said(k.now - (book.target(k.goal) ?? 0))) too many on an average day.") {
                V2Button("Open calories", .red) { go(.one(k.goal)) }
            }
        } else {
            V2HealthSay("All of it reaches its target", "On an average day in this time.") { EmptyView() }
        }
    }

    private func under(_ c: Change) -> String {
        let t: Double = book.target(c.goal) ?? 0
        let list = book.values(c.goal, these), n = list.filter { book.met(c.goal, $0) }.count
        return "\(c.goal.said(t - c.now)) under the target on an average day, met on \(n) of \(list.count)."
    }
}

private struct V2TargetsMonth: View {
    let back: () -> Void
    let go: (V2HealthStep) -> Void
    @ObservedObject private var book = V2HealthBook.shared
    @State private var month = String(V2HealthDay.today.prefix(7))
    @State private var pick = "all"
    @State private var day = V2HealthDay.today

    private var first: String { month + "-01" }
    private var goal: V2HealthGoal? { V2HealthGoal(rawValue: pick) }

    private func moved(_ n: Int) -> String {
        let d = Calendar.current.date(byAdding: .month, value: n, to: V2HealthDay.date(first)) ?? Date()
        return String(RTime.iso.string(from: d).prefix(7))
    }

    private var days: [String] { V2HealthDay.list(first, V2HealthDay.add(moved(1) + "-01", -1)) }

    private func turn(_ n: Int) {
        month = moved(n)
        day = min(V2HealthDay.today, days.last ?? V2HealthDay.today)
    }

    private func part(_ d: String) -> Double? {
        guard d <= V2HealthDay.today else { return nil }
        if let g = goal {
            guard let v = book.value(g, d), let t = book.target(g), t > 0 else { return nil }
            return book.met(g, v) ? 1 : min(0.95, max(0, v / t))
        }
        return book.score(d).map { Double($0.met) / Double($0.of) }
    }

    var body: some View {
        V2OpenedPage("Days", back: back, content: { page })
    }

    @ViewBuilder private var page: some View {
        let now = String(V2HealthDay.today.prefix(7))
        let after: (() -> Void)? = month < now ? { turn(1) } : nil
        V2HealthRed {
            V2HealthStepper(title: V2HealthDay.month(first), before: { turn(-1) }, after: after)
        }
        V2Chips(chips: chips, pick: $pick).padding(.top, 16)
        grid.padding(.horizontal, V2.side).padding(.top, 14)
        legend
        tiles
        V2Section(V2HealthDay.name(day)) {
            V2Row(book.score(day).map { "\($0.met) of \($0.of) met" } ?? "Nothing logged", sub: goal.map { book.line($0, day) } ?? "", last: true,
                  action: { go(.day(day)) })
        }
    }

    private var chips: [(key: String, name: String, count: Int)] {
        var out: [(key: String, name: String, count: Int)] = [(key: "all", name: "All targets", count: 0)]
        for g in V2HealthGoal.allCases where book.target(g) != nil && book.first(g) != nil { out.append((key: g.rawValue, name: g.name, count: 0)) }
        return out
    }

    private var grid: some View {
        let empty: [String] = (0..<V2HealthDay.weekday(first)).map { "x\($0)" }
        let spots: [String] = empty + days
        return VStack(spacing: 6) {
            HStack(spacing: 5) {
                ForEach(0..<7, id: \.self) { i in
                    Text(V2HealthDay.letters[i]).font(.system(size: 13)).foregroundStyle(Skin.mut).frame(maxWidth: .infinity)
                }
            }
            LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 5), count: 7), spacing: 5) {
                ForEach(spots, id: \.self) { d in
                    if d.hasPrefix("x") { Color.clear.frame(height: 44) } else { cell(d) }
                }
            }
        }
    }

    private func shade(_ p: Double?) -> Color {
        guard let p else { return Skin.soft }
        return p >= 1 ? Skin.ink : Skin.ink.opacity(0.1 + 0.55 * p)
    }

    private func cell(_ d: String) -> some View {
        let p = part(d), on = d == day, later = d > V2HealthDay.today
        let word: Color = on ? .white : (p ?? 0) >= 0.9 ? Skin.page : Skin.ink
        let said: String = p.map { "\(Int(($0 * 100).rounded())) percent" } ?? "Nothing logged"
        return Button { V2.haptic(); day = d } label: {
            Text("\(Int(d.suffix(2)) ?? 0)").font(.system(size: 16, weight: on ? .semibold : .medium)).monospacedDigit()
                .foregroundStyle(word)
                .frame(maxWidth: .infinity, minHeight: 44)
                .background(RoundedRectangle(cornerRadius: 11, style: .continuous).fill(on ? Skin.red : shade(p)))
                .opacity(later ? 0.4 : 1)
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .disabled(later)
        .accessibilityLabel(V2HealthDay.name(d))
        .accessibilityValue(said)
        .accessibilityAddTraits(on ? .isSelected : [])
    }

    private var legend: some View {
        HStack(spacing: 6) {
            Text("Less")
            ForEach([0.1, 0.35, 0.65], id: \.self) { o in RoundedRectangle(cornerRadius: 3).fill(Skin.ink.opacity(o)).frame(width: 13, height: 13) }
            RoundedRectangle(cornerRadius: 3).fill(Skin.ink).frame(width: 13, height: 13)
            Text("All met")
        }
        .font(.system(size: 13))
        .foregroundStyle(Skin.mut)
        .padding(.horizontal, V2.side)
        .padding(.vertical, 12)
        .accessibilityHidden(true)
    }

    @ViewBuilder private var tiles: some View {
        let known: [(day: String, part: Double)] = days.compactMap { d in d == V2HealthDay.today ? nil : part(d).map { (day: d, part: $0) } }
        if !known.isEmpty {
            let full = known.filter { $0.part >= 1 }.count
            let avg: Double = known.map(\.part).reduce(0, +) / Double(known.count)
            let best = known.max { $0.part < $1.part }
            V2Tiles(columns: 3, height: 104, tiles: [
                V2Tiles.Tile(label: "Average", value: "\(Int((avg * 100).rounded()))%", sub: "of a day met"),
                V2Tiles.Tile(label: "All met", value: "\(full)", unit: "of \(known.count)", sub: "days"),
                V2Tiles.Tile(label: "Best day", value: best.map { V2HealthDay.short($0.day) } ?? "", sub: best.map { "\(Int(($0.part * 100).rounded()))% met" } ?? "",
                             open: { if let b = best { day = b.day } }),
            ])
        }
    }
}

struct V2ChangeTarget: View {
    let goal: V2HealthGoal
    @ObservedObject private var store = BodyStore.shared
    @Environment(\.dismiss) private var dismiss
    @State private var value: Double

    init(goal: V2HealthGoal) {
        self.goal = goal
        let now: Double = goal == .gym ? Double(GymBook.shared.perWeek) : V2HealthBook.shared.target(goal) ?? V2ChangeTarget.start(goal)
        _value = State(initialValue: now)
    }

    private static func start(_ g: V2HealthGoal) -> Double {
        switch g {
        case .kcal: return 2000
        case .protein: return 100
        case .water: return 3
        case .sleep: return 7.5
        case .steps: return 10_000
        case .gym: return 3
        }
    }

    private var step: Double {
        switch goal {
        case .kcal: return 50
        case .protein: return 5
        case .water, .sleep: return 0.25
        case .steps: return 500
        case .gym: return 1
        }
    }

    private var major: Int {
        switch goal {
        case .water, .sleep: return 4
        case .gym: return 1
        default: return 10
        }
    }

    private var range: ClosedRange<Double> {
        if goal == .gym { return 1...7 }
        guard let key = goal.field, let r = BodyStore.bounds[key] else { return 1000...30_000 }
        return r
    }

    var body: some View {
        VStack(spacing: 0) {
            V2OpenedTop(goal == .gym ? "Gym days a week" : goal.name + " a day", sub: usual, backIcon: "xmark", back: { dismiss() }, trailing: { EmptyView() })
            VStack(spacing: 0) {
                HStack(spacing: 12) {
                    V2HealthNudge(icon: "minus", label: "Less") { bump(-step) }
                    HStack(alignment: .firstTextBaseline, spacing: 6) {
                        Text(goal == .gym ? Fmt.n(value) : goal.text(value)).font(.system(size: 52, weight: .semibold)).kerning(-1.6).monospacedDigit()
                            .contentTransition(.numericText()).animation(Live.still ? nil : .snappy(duration: 0.2), value: value)
                            .lineLimit(1).minimumScaleFactor(0.6)
                        if !goal.unit.isEmpty { Text(goal.unit).font(.system(size: 20, weight: .semibold)).foregroundStyle(Skin.mut) }
                    }
                    .frame(maxWidth: .infinity)
                    V2HealthNudge(icon: "plus", label: "More") { bump(step) }
                }
                .padding(.horizontal, V2.side)
                V2HealthRuler(value: $value, step: step, range: range, major: major, gap: goal == .gym ? 44 : 11, label: { goal == .gym ? Fmt.n($0) : goal.text($0) }).padding(.top, 22)
                if let own = goal.field, !store.value(own).isEmpty, goal != .gym {
                    V2Button("Let Kosmos work it out", .gray) { put("") }.padding(.horizontal, V2.side).padding(.top, 24)
                }
                Spacer(minLength: 0)
            }
            .padding(.top, 32)
        }
        .background(Skin.page)
        .foregroundStyle(Skin.ink)
        .safeAreaInset(edge: .bottom, spacing: 0) { V2HealthFoot(main: "Save", go: save, other: "Cancel", alt: { dismiss() }) }
        .presentationDetents([.medium, .large])
    }

    private var usual: String {
        if goal == .gym { return "\(GymBook.shared.weekCount) this week" }
        guard let u = V2HealthBook.shared.usual(goal, before: V2HealthDay.today) else { return "" }
        return "You average \(goal.said(u))"
    }

    private func bump(_ by: Double) { value = min(range.upperBound, max(range.lowerBound, ((value + by) / step).rounded() * step)) }

    private func save() {
        if goal == .gym {
            GymBook.shared.setPerWeek(Int(value.rounded()))
            Haptic.done()
            dismiss()
        } else {
            put(goal == .kcal || goal == .protein ? String(Int(value.rounded())) : Fmt.field(value))
        }
    }

    private func put(_ text: String) {
        guard let key = goal.field else { return }
        if !text.isEmpty {
            if goal == .water { UserDefaults.standard.set(value, forKey: "tools.water.goal") }
            if goal == .sleep { UserDefaults.standard.set(value, forKey: "tools.sleep.goal") }
        }
        Haptic.done()
        let change = [key: text]
        Task { await store.save(change) }
        dismiss()
    }
}
