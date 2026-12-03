import SwiftUI
import Charts

@MainActor
final class BodyStore: ObservableObject {
    static let shared = BodyStore()

    struct Weight: Codable, Hashable, Identifiable {
        let day: String
        let kg: Double
        var id: String { day }
        var date: Date { Board.dayF.date(from: day) ?? Date() }
    }

    struct Targets: Codable, Equatable {
        var kcal: Int?
        var why = ""
        var protein: Int?
        var water: Double?
        var sleep: Double?
    }

    struct Choice: Hashable {
        let value: String
        let label: String
    }

    static let goals = [Choice(value: "build_muscle", label: "Build muscle"), Choice(value: "lose_fat", label: "Lose fat"),
                        Choice(value: "recomp", label: "Recomp"), Choice(value: "maintain", label: "Stay as I am"),
                        Choice(value: "fitness", label: "General fitness")]
    static let activities = [Choice(value: "desk", label: "Desk job"), Choice(value: "light", label: "Lightly active"),
                             Choice(value: "active", label: "Active")]
    static let diets = [Choice(value: "veg", label: "Vegetarian"), Choice(value: "eggetarian", label: "Eggetarian"),
                        Choice(value: "nonveg", label: "Non-veg"), Choice(value: "vegan", label: "Vegan")]
    static let bounds: [String: ClosedRange<Double>] = [
        "weight_kg": 30...250, "goal_weight_kg": 30...250, "sleep_target_h": 4...12, "water_target_l": 0.5...8,
        "kcal_target": 1000...5000, "protein_target_g": 20...400, "session_min": 15...180,
    ]
    static let names: [String: String] = [
        "weight_kg": "Weight", "goal_weight_kg": "Goal weight", "sleep_target_h": "Sleep", "water_target_l": "Water",
        "kcal_target": "Calories", "protein_target_g": "Protein", "session_min": "Session", "birthday": "birthday",
        "age": "age", "sex": "sex", "height_cm": "height",
    ]

    @Published private(set) var fields: [String: String]
    @Published private(set) var locked: [String]
    @Published private(set) var targets: Targets
    @Published private(set) var weights: [Weight]
    @Published private(set) var mine: [String: Double]
    @Published private(set) var pending: [String: String]
    @Published private(set) var loadedAt: Date?
    @Published private(set) var note = ""
    @Published private(set) var loading = false
    private var sending = false

    private static let store = UserDefaults.standard

    private init() {
        let d = Self.store
        fields = d.dictionary(forKey: "body.fields") as? [String: String] ?? [:]
        locked = d.stringArray(forKey: "body.locked") ?? []
        targets = d.data(forKey: "body.targets").flatMap { try? JSONDecoder().decode(Targets.self, from: $0) } ?? Targets()
        weights = d.data(forKey: "body.weights").flatMap { try? JSONDecoder().decode([Weight].self, from: $0) } ?? []
        mine = d.dictionary(forKey: "body.mine") as? [String: Double] ?? [:]
        pending = d.dictionary(forKey: "body.pending") as? [String: String] ?? [:]
        loadedAt = d.object(forKey: "body.at") as? Date
    }

    private func persist() {
        let d = Self.store
        d.set(fields, forKey: "body.fields")
        d.set(locked, forKey: "body.locked")
        d.set(try? JSONEncoder().encode(targets), forKey: "body.targets")
        d.set(try? JSONEncoder().encode(weights), forKey: "body.weights")
        d.set(mine, forKey: "body.mine")
        d.set(pending, forKey: "body.pending")
        d.set(loadedAt, forKey: "body.at")
    }

    func value(_ key: String) -> String { pending[key] ?? fields[key] ?? "" }

    func number(_ key: String) -> Double? {
        let t = value(key).replacingOccurrences(of: ",", with: ".").trimmingCharacters(in: .whitespaces)
        guard let v = Double(t), v.isFinite else { return nil }
        return v
    }

    var points: [Weight] {
        var by: [String: Double] = [:]
        for w in weights { by[w.day] = w.kg }
        for (k, v) in mine { by[k] = v }
        return by.keys.sorted().compactMap { k in by[k].map { Weight(day: k, kg: $0) } }
    }

    var current: Double? { points.last?.kg ?? number("weight_kg") }
    var goalWeight: Double? { number("goal_weight_kg") }
    var goal: String { value("goal").isEmpty ? "fitness" : value("goal") }
    var goalName: String { Self.goals.first { $0.value == goal }?.label ?? "General fitness" }
    var loggedToday: Bool { points.last.map { Calendar.current.isDateInToday($0.date) } ?? false }

    var start: Double? { points.first?.kg ?? current }

    var goalPart: Double? {
        guard let now = current, let goal = goalWeight else { return nil }
        let from: Double = start ?? now
        if abs(goal - from) < 0.05 { return 1 }
        return min(1, max(0, (now - from) / (goal - from)))
    }

    var lastLine: String {
        guard let d = points.last?.date else { return current == nil ? "Not logged yet" : "From your profile" }
        if Calendar.current.isDateInToday(d) { return "Logged today" }
        if Calendar.current.isDateInYesterday(d) { return "Logged yesterday" }
        let f = DateFormatter()
        f.dateFormat = "d MMM"
        return "Logged " + f.string(from: d)
    }

    func change(days: Int) -> Double? {
        guard let now = points.last else { return nil }
        let cut = now.date.addingTimeInterval(-Double(days) * 86400)
        guard let then = points.last(where: { $0.date <= cut }) else { return nil }
        return now.kg - then.kg
    }

    var trend: Double? {
        let cut = Date().addingTimeInterval(-28 * 86400)
        let p = points.filter { $0.date >= cut }
        guard p.count >= 3, let a = p.first?.date, let b = p.last?.date, b.timeIntervalSince(a) >= 10 * 86400 else { return nil }
        let xs = p.map { $0.date.timeIntervalSince(a) / 86400 }, ys = p.map(\.kg)
        let mx = xs.reduce(0, +) / Double(xs.count), my = ys.reduce(0, +) / Double(ys.count)
        var top = 0.0, bottom = 0.0
        for i in xs.indices {
            top += (xs[i] - mx) * (ys[i] - my)
            bottom += (xs[i] - mx) * (xs[i] - mx)
        }
        guard bottom > 0 else { return nil }
        return top / bottom * 7
    }

    var level: Int? {
        guard let k = targets.kcal, targets.why != "yours" else { return nil }
        return k - (["lose_fat": -450, "build_muscle": 250, "recomp": -150][goal] ?? 0)
    }

    func load() async {
        let link = MooLink.shared
        guard link.paired, !loading else { return }
        loading = true
        defer { loading = false }
        await sendPending()
        guard let obj = await link.getJSON("/api/health") else {
            note = "Her PC is away: these are the last numbers this phone saw."
            return
        }
        let j = J(obj)
        apply(profile: j["profile"], targets: j["targets"])
        var by: [String: Double] = [:]
        for r in j["table"].array {
            if let d = r["day"].string, let kg = r["weight_kg"].double { by[d] = kg }
        }
        if let more = await link.getJSON("/api/health/days?n=120") {
            for r in J(more)["days"].array {
                if let d = r["day"].string, let kg = r["weight_kg"].double { by[d] = kg }
            }
        }
        let first = by.keys.min()
        for w in weights where by[w.day] == nil && (first.map { w.day < $0 } ?? true) { by[w.day] = w.kg }
        weights = by.keys.sorted().compactMap { d in by[d].map { Weight(day: d, kg: $0) } }
        let cut = ToolDay.key(Date().addingTimeInterval(-14 * 86400))
        mine = mine.filter { e in e.key >= cut && !(by[e.key].map { abs($0 - e.value) < 0.05 } ?? false) }
        loadedAt = Date()
        note = ""
        persist()
    }

    private func apply(profile p: J, targets t: J) {
        guard p.exists else { return }
        var f: [String: String] = [:]
        for k in p.keys where k != "locked" {
            if let s = p[k].string { f[k] = s }
        }
        fields = f
        locked = p["locked"].array.compactMap { $0.string }
        if t.exists {
            targets = Targets(kcal: t["kcal"].int, why: t["kcal_why"].string ?? "", protein: t["protein_g"].int,
                              water: t["water_l"].double, sleep: t["sleep_h"].double)
        }
    }

    func logWeight(_ kg: Double) {
        let v = (kg * 10).rounded() / 10
        guard v >= 30, v <= 250 else { note = "A weight between 30 and 250 kg."; return }
        let body = try? JSONSerialization.data(withJSONObject: ["kind": "weight", "text": "", "data": ["kg": v]])
        guard Outbox.add(method: "POST", path: "/api/health/log", query: nil, body: body) != nil else { return }
        mine[ToolDay.key()] = v
        pending["weight_kg"] = String(format: "%.1f", v)
        note = ""
        persist()
        Self.store.set(v, forKey: "tools.body.weight")
        Haptic.done()
        let link = MooLink.shared
        link.outboxChanged()
        Task {
            await link.flush()
            await self.sendPending()
        }
    }

    func save(_ changes: [String: String]) async {
        for (k, v) in changes {
            var t = v.trimmingCharacters(in: .whitespacesAndNewlines)
            if Self.bounds[k] != nil { t = t.replacingOccurrences(of: ",", with: ".") }
            pending[k] = t
        }
        persist()
        await sendPending()
    }

    func sendPending() async {
        guard !pending.isEmpty, MooLink.shared.on, !sending else { return }
        sending = true
        defer { sending = false }
        let sent = pending
        let got = await MooLink.shared.postJSON("/api/health/profile", sent)
        switch got.code {
        case 200:
            for (k, v) in sent where pending[k] == v { pending[k] = nil }
            if let j = got.json { apply(profile: J(j)["profile"], targets: J(j)["targets"]) }
            note = ""
        case 400..<500 where got.code != 401 && got.code != 429:
            for (k, v) in sent where pending[k] == v { pending[k] = nil }
            note = got.why.isEmpty ? "Moo didn't take that change (\(got.code))." : "Moo didn't take that: " + got.why
        default:
            return
        }
        persist()
    }
}

struct GoalPlan {
    enum Pace: Int, CaseIterable, Identifiable {
        case easy, steady, fast
        var id: Int { rawValue }
        var name: String { ["Easy", "Steady", "Fast"][rawValue] }
    }

    struct Step: Identifiable {
        let id: Int
        let date: Date
        let kg: Double
    }

    let from: Double
    let to: Double
    let pace: Pace
    let steps: [Step]
    let weeksSet: Int?
    let by: Date?

    var up: Bool { to > from }
    var mine: Bool { weeksSet != nil }
    var reached: Bool { abs(to - from) < 0.3 }
    var weeks: Int { max(0, steps.count - 1) }
    var end: Date { steps.last?.date ?? Date() }

    static func share(_ p: Pace, up: Bool) -> Double {
        up ? [0.0025, 0.004, 0.006][p.rawValue] : [0.005, 0.0075, 0.01][p.rawValue]
    }

    var perWeek: Double {
        if let w = weeksSet { return abs(to - from) / Double(max(1, w)) }
        return from * Self.share(pace, up: up)
    }

    static let mineTag = 3

    static func his(from: Double, to: Double, paceRaw: Int, goalBy: Double) -> GoalPlan {
        if paceRaw == mineTag, goalBy > 0 {
            let by = Date(timeIntervalSince1970: goalBy)
            let cal = Calendar.current
            let days = cal.dateComponents([.day], from: cal.startOfDay(for: Date()), to: cal.startOfDay(for: by)).day ?? 0
            return GoalPlan(from: from, to: to, weeks: max(1, Int((Double(days) / 7).rounded(.up))), by: by)
        }
        return GoalPlan(from: from, to: to, pace: Pace(rawValue: paceRaw) ?? .steady)
    }

    init(from: Double, to: Double, weeks: Int, by: Date? = nil, start: Date = Date()) {
        self.from = from
        self.to = to
        self.pace = .steady
        let n = max(1, weeks)
        self.weeksSet = n
        self.by = by
        var list = [Step(id: 0, date: start, kg: from)]
        if abs(to - from) >= 0.3 {
            for i in 1...n {
                let d = Calendar.current.date(byAdding: .day, value: 7 * i, to: start) ?? start
                list.append(Step(id: i, date: d, kg: from + (to - from) * Double(i) / Double(n)))
            }
        }
        steps = list
    }

    var kcalShift: Int { Int((perWeek * 7700 / 7 / 10).rounded()) * 10 * (up ? 1 : -1) }

    init(from: Double, to: Double, pace: Pace, start: Date = Date()) {
        self.from = from
        self.to = to
        self.pace = pace
        self.weeksSet = nil
        self.by = nil
        var list = [Step(id: 0, date: start, kg: from)]
        if abs(to - from) >= 0.3 {
            let gaining = to > from, share = Self.share(pace, up: gaining)
            var w = from
            while list.count < 521 {
                w += (gaining ? 1 : -1) * max(0.05, w * share)
                let kg = gaining ? min(w, to) : max(w, to)
                let d = Calendar.current.date(byAdding: .day, value: 7 * list.count, to: start) ?? start
                list.append(Step(id: list.count, date: d, kg: kg))
                if kg == to { break }
            }
        }
        steps = list
    }

    func milestone(_ part: Double) -> Step? {
        let kg = from + (to - from) * part
        return steps.first { up ? $0.kg >= kg - 0.001 : $0.kg <= kg + 0.001 }
    }

    static func span(_ weeks: Int) -> String {
        if weeks <= 1 { return "a week" }
        if weeks < 9 { return "\(weeks) weeks" }
        let months = Int((Double(weeks) * 7 / 30.44).rounded())
        if months < 24 { return "\(months) months" }
        return Fmt.n(Double(weeks) * 7 / 365.25, 1) + " years"
    }

    static let month: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "MMM yyyy"
        return f
    }()

    static let day: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "d MMM yyyy"
        return f
    }()

    var endText: String { mine ? Self.day.string(from: by ?? end) : Self.month.string(from: end) }

    static func signed(_ v: Double, _ digits: Int = 1) -> String {
        (v >= 0 ? "+" : "−") + Fmt.n(abs(v), digits)
    }
}

struct BodyView: View {
    @ObservedObject private var store = BodyStore.shared
    @ObservedObject private var look = Look.shared
    @Environment(\.dismiss) private var dismiss
    @State private var draft: [String: String] = [:]
    @State private var kgText = ""
    @State private var showPlan = false
    @State private var problem = ""
    @AppStorage("body.pace") private var paceRaw = 1
    @AppStorage("body.goalBy") private var goalBy: Double = 0
    @FocusState private var kgFocus: Bool

    private struct Day: Hashable { let key: String; let letter: String; let name: String }
    private static let week = [Day(key: "mon", letter: "M", name: "Monday"), Day(key: "tue", letter: "T", name: "Tuesday"),
                               Day(key: "wed", letter: "W", name: "Wednesday"), Day(key: "thu", letter: "T", name: "Thursday"),
                               Day(key: "fri", letter: "F", name: "Friday"), Day(key: "sat", letter: "S", name: "Saturday"),
                               Day(key: "sun", letter: "S", name: "Sunday")]

    var body: some View {
        NavigationStack {
            ToolPage(title: "Body and goals") {
                VStack(alignment: .leading, spacing: PageKit.gap) {
                    if !statusLine.isEmpty {
                        Text(statusLine).font(.footnote).foregroundStyle(.secondary)
                            .fixedSize(horizontal: false, vertical: true)
                            .frame(maxWidth: .infinity, alignment: .leading).padding(.horizontal, 4)
                    }
                    weightSection
                    goalSection
                    targetsSection
                    profileSections
                    if !store.locked.isEmpty {
                        ToolFootnote(text: "Your " + store.locked.compactMap { BodyStore.names[$0] }.joined(separator: ", ")
                                     + " are saved on her PC and locked, so they aren't sent to this phone. Change them there (tools/health_profile.py).")
                    }
                }
            }
            .safeAreaInset(edge: .bottom) {
                if !draft.isEmpty { saveBar }
            }
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) { Button("Done") { dismiss() }.fontWeight(.semibold) }
            }
            .navigationDestination(isPresented: $showPlan) { GoalPlanView() }
            .refreshable { await store.load() }
            .task {
                if kgText.isEmpty, let c = store.current { kgText = String(format: "%.1f", c) }
                await store.load()
                if !kgFocus, let c = store.current { kgText = String(format: "%.1f", c) }
            }
        }
        .tint(look.accent.color)
    }

    private var statusLine: String {
        if !problem.isEmpty { return problem }
        if !store.note.isEmpty { return store.note }
        if !store.pending.isEmpty {
            return "\(store.pending.count) change\(store.pending.count == 1 ? "" : "s") wait\(store.pending.count == 1 ? "s" : "") for her PC: they go when she's on."
        }
        if store.loading && store.loadedAt == nil { return "Asking Moo…" }
        return ""
    }

    @ViewBuilder private var profileSections: some View {
        section("Food", "fork.knife") {
            choiceRow("Diet", "diet", BodyStore.diets)
            Divider()
            numRow("Calories a day", "kcal_target", "kcal", hint: "Moo's")
            Divider()
            numRow("Protein a day", "protein_target_g", "g", hint: "Moo's")
            Divider()
            numRow("Water a day", "water_target_l", "L")
            Divider()
            timeRow("First meal by", "first_meal_by", "14:00")
        }
        section("Gym", "dumbbell") {
            daysRow
            Divider()
            timeRow("Time", "gym_time", "18:00")
            Divider()
            numRow("Session", "session_min", "min")
        }
        section("Day", "sun.max") {
            timeRow("Work starts", "work_start", "10:00")
            Divider()
            timeRow("Work ends", "work_end", "19:00")
            Divider()
            numRow("Sleep", "sleep_target_h", "h")
        }
        section("Health notes", "cross.case") {
            textRow("Allergies", "allergies")
            Divider()
            textRow("Conditions", "conditions")
            Divider()
            textRow("Injuries", "injuries")
            Divider()
            textRow("Medicines", "meds")
            Divider()
            textRow("Anything else", "notes")
        }
    }

    private var parsedKg: Double? {
        let t = kgText.replacingOccurrences(of: ",", with: ".").trimmingCharacters(in: .whitespaces)
        guard let v = Double(t), v >= 30, v <= 250 else { return nil }
        return v
    }

    private var weightSection: some View {
        PageSection("Weight", icon: "scalemass", note: store.lastLine, rule: false) {
            weightCard
            logCard
        }
    }

    private var weightCard: some View {
        let recent = store.points.filter { $0.date >= Date().addingTimeInterval(-90 * 86400) }
        return VStack(alignment: .leading, spacing: 12) {
            HStack(alignment: .center, spacing: 12) {
                Art(kind: .scale, tint: look.accent.color).frame(width: 54, height: 54)
                HStack(alignment: .firstTextBaseline, spacing: 5) {
                    Text(store.current.map { Fmt.n($0, 1) } ?? "–")
                        .font(.system(size: 36, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.6)
                    Text("kg").font(.headline).foregroundStyle(.secondary)
                }
                .accessibilityElement(children: .combine)
                Spacer(minLength: 8)
                VStack(alignment: .trailing, spacing: 4) {
                    if let c = store.change(days: 7) { changeChip(c, "7 days") }
                    if let c = store.change(days: 30) { changeChip(c, "30 days") }
                }
            }
            if recent.count >= 2 {
                WeightChart(points: recent, goal: nil, plan: []).frame(height: 110)
            }
        }
        .miniCard()
    }

    private var logCard: some View {
        let acc = look.accent.color
        return VStack(alignment: .leading, spacing: 8) {
            Text(store.loggedToday ? "Today's weight (logged: change it if you like)" : "Today's weight")
                .font(.subheadline.weight(.semibold)).fixedSize(horizontal: false, vertical: true)
            HStack(spacing: 8) {
                roundButton("minus") { bump(-0.1) }
                    .accessibilityLabel("A tenth of a kilo less")
                HStack(spacing: 4) {
                    TextField("0.0", text: $kgText)
                        .keyboardType(.decimalPad)
                        .multilineTextAlignment(.center)
                        .font(.title3.weight(.semibold).monospacedDigit())
                        .focused($kgFocus)
                        .frame(minWidth: 56)
                    Text("kg").foregroundStyle(.secondary)
                }
                .padding(.horizontal, 12)
                .frame(minHeight: 44)
                .frame(maxWidth: .infinity)
                .background(Capsule().fill(Color(uiColor: .tertiarySystemFill)))
                roundButton("plus") { bump(0.1) }
                    .accessibilityLabel("A tenth of a kilo more")
                Button {
                    guard let v = parsedKg else { return }
                    kgFocus = false
                    store.logWeight(v)
                } label: {
                    Text(store.loggedToday ? "Update" : "Log")
                        .font(.headline).foregroundStyle(.white)
                        .padding(.horizontal, 18).frame(minHeight: 44)
                        .background(Capsule().fill(parsedKg == nil ? Color.secondary.opacity(0.4) : acc))
                }
                .buttonStyle(.plain)
                .disabled(parsedKg == nil)
            }
        }
        .miniCard()
    }

    private func changeChip(_ v: Double, _ span: String) -> some View {
        Text("\(GoalPlan.signed(v)) kg · \(span)")
            .font(.caption.weight(.semibold)).monospacedDigit()
            .foregroundStyle(.secondary)
            .padding(.horizontal, 10).padding(.vertical, 5)
            .paperChip()
    }

    private func roundButton(_ icon: String, _ action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Image(systemName: icon).font(.headline)
                .frame(width: 44, height: 44)
                .background(Circle().fill(Color(uiColor: .tertiarySystemFill)))
        }
        .buttonStyle(.plain)
    }

    private func bump(_ d: Double) {
        let v = (parsedKg ?? store.current ?? 70) + d
        kgText = String(format: "%.1f", min(250, max(30, v)))
        Haptic.tap()
    }

    private var goalSection: some View {
        PageSection("Goal", icon: "flag", note: store.goalName, trailing: {
            if store.current != nil && store.goalWeight != nil {
                SectionLink(title: "Plan") { showPlan = true }
            }
        }, content: {
            goalCard
            VStack(alignment: .leading, spacing: 10) {
                choiceRow("Goal", "goal", BodyStore.goals)
                Divider()
                numRow("Goal weight", "goal_weight_kg", "kg")
                Divider()
                choiceRow("Day to day", "activity", BodyStore.activities)
            }
            .miniCard()
        })
    }

    @ViewBuilder private var goalCard: some View {
        let acc = look.accent.color
        if let now = store.current, let goal = store.goalWeight {
            let plan = GoalPlan.his(from: now, to: goal, paceRaw: paceRaw, goalBy: goalBy)
            let part: Double = plan.reached ? 1 : (store.goalPart ?? 0)
            let line: String = plan.reached ? "You're at your goal weight."
                : "About \(GoalPlan.span(plan.weeks)) \(plan.mine ? "to your date" : "at a \(plan.pace.name.lowercased()) pace") · \(plan.endText)"
            Button { showPlan = true } label: {
                VStack(alignment: .leading, spacing: 10) {
                    GoalClimb(progress: part, color: acc).frame(height: 108)
                    HStack(alignment: .lastTextBaseline, spacing: 8) {
                        climbEnd("Now", now, .leading)
                        Spacer(minLength: 6)
                        Text("\(Int((part * 100).rounded()))% of the way")
                            .font(.caption.weight(.semibold)).monospacedDigit().foregroundStyle(.secondary)
                            .lineLimit(1).minimumScaleFactor(0.8)
                        Spacer(minLength: 6)
                        climbEnd("Goal", goal, .trailing)
                    }
                    Text(line).font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                }
                .miniCard()
                .contentShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
            }
            .buttonStyle(.plain)
            .accessibilityElement(children: .combine)
            .accessibilityHint("Opens the plan")
            .contextMenu {
                Button { showPlan = true } label: { Label("Open the plan", systemImage: "flag.checkered") }
            }
        } else {
            ArtCard(.flag, title: "Your goal",
                    text: store.current == nil
                        ? "Log today's weight and put in a goal weight below: Moo draws the plan and its date from them."
                        : "Put in a goal weight below: Moo draws the plan and its date from it.")
        }
    }

    private func climbEnd(_ label: String, _ kg: Double, _ side: HorizontalAlignment) -> some View {
        VStack(alignment: side, spacing: 1) {
            Text(label).font(.caption).foregroundStyle(.secondary)
            HStack(alignment: .firstTextBaseline, spacing: 3) {
                Text(Fmt.n(kg, 1)).font(.system(size: 19, weight: .semibold)).monospacedDigit().lineLimit(1)
                Text("kg").font(.caption.weight(.semibold)).foregroundStyle(.secondary)
            }
        }
    }

    private var targetsSection: some View {
        let t = store.targets
        let acc = look.accent.color
        let why: String = t.why.isEmpty ? "" : t.why.prefix(1).uppercased() + String(t.why.dropFirst())
        let two: [GridItem] = [GridItem(.flexible(), spacing: PageKit.inner), GridItem(.flexible(), spacing: PageKit.inner)]
        return PageSection("Today's targets", icon: "target", note: why) {
            LazyVGrid(columns: two, spacing: PageKit.inner) {
                ArtStat(kind: .flame, value: t.kcal.map { Fmt.n(Double($0)) } ?? "–", unit: "kcal", label: "Calories", tint: acc)
                ArtStat(kind: .plate, value: t.protein.map { Fmt.n(Double($0)) } ?? "–", unit: "g", label: "Protein", tint: acc)
                ArtStat(kind: .drop, value: t.water.map { Fmt.n($0, 1) } ?? "–", unit: "L", label: "Water", tint: acc)
                ArtStat(kind: .moon, value: t.sleep.map { Fmt.n($0, 1) } ?? "–", unit: "h", label: "Sleep", tint: acc)
            }
        }
    }

    private func section<C: View>(_ title: String, _ icon: String, @ViewBuilder _ rows: @escaping () -> C) -> some View {
        PageSection(title, icon: icon) {
            VStack(alignment: .leading, spacing: 10) { rows() }
                .miniCard()
        }
    }

    private func bind(_ k: String) -> Binding<String> {
        Binding(get: { draft[k] ?? store.value(k) }, set: { v in
            if v == store.value(k) { draft[k] = nil } else { draft[k] = v }
        })
    }

    private func choiceRow(_ label: String, _ key: String, _ options: [BodyStore.Choice]) -> some View {
        HStack {
            Text(label)
            Spacer()
            Picker(label, selection: bind(key)) {
                if !options.contains(where: { $0.value == bind(key).wrappedValue }) { Text("Pick one").tag(bind(key).wrappedValue) }
                ForEach(options, id: \.value) { o in Text(o.label).tag(o.value) }
            }
            .pickerStyle(.menu)
            .labelsHidden()
        }
    }

    private func numRow(_ label: String, _ key: String, _ unit: String, hint: String = "–") -> some View {
        HStack(spacing: 8) {
            Text(label)
            Spacer(minLength: 8)
            TextField(hint, text: bind(key))
                .keyboardType(.decimalPad)
                .multilineTextAlignment(.trailing)
                .font(.body.monospacedDigit())
                .frame(maxWidth: 120)
            Text(unit).foregroundStyle(.secondary).frame(minWidth: 30, alignment: .leading)
        }
    }

    private func textRow(_ label: String, _ key: String) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(label).font(.subheadline).foregroundStyle(.secondary)
            TextField("None", text: bind(key), axis: .vertical).lineLimit(1...4)
        }
    }

    @ViewBuilder private func timeRow(_ label: String, _ key: String, _ fallback: String) -> some View {
        let b = bind(key)
        HStack {
            Text(label)
            Spacer()
            if b.wrappedValue.isEmpty {
                Button("Add") { b.wrappedValue = fallback }.font(.subheadline.weight(.semibold))
            } else {
                DatePicker(label, selection: Binding(get: { Self.date(b.wrappedValue) }, set: { b.wrappedValue = Self.hhmm($0) }),
                           displayedComponents: .hourAndMinute)
                    .labelsHidden()
                Button { b.wrappedValue = "" } label: {
                    Image(systemName: "xmark.circle.fill").foregroundStyle(.tertiary)
                }
                .buttonStyle(.plain)
                .accessibilityLabel("Clear " + label)
            }
        }
    }

    private var daysRow: some View {
        let b = bind("gym_days")
        let on = Set(b.wrappedValue.split(separator: ",").map { String($0).trimmingCharacters(in: .whitespaces) })
        let acc = look.accent.color
        return VStack(alignment: .leading, spacing: 8) {
            Text("Days")
            HStack(spacing: 6) {
                ForEach(Self.week, id: \.key) { d in
                    let lit = on.contains(d.key)
                    Button {
                        var next = on
                        if lit { next.remove(d.key) } else { next.insert(d.key) }
                        guard !next.isEmpty else { Haptic.warn(); return }
                        b.wrappedValue = Self.week.map(\.key).filter { next.contains($0) }.joined(separator: ",")
                        Haptic.tap()
                    } label: {
                        Text(d.letter).font(.subheadline.weight(.semibold))
                            .frame(maxWidth: .infinity).frame(height: 38)
                            .foregroundStyle(lit ? Color.white : Color.primary)
                            .background(Circle().fill(lit ? acc : Color(uiColor: .tertiarySystemFill)))
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel(d.name + (lit ? ", gym day" : ""))
                }
            }
        }
    }

    static func date(_ hhmm: String) -> Date {
        let p = hhmm.split(separator: ":").compactMap { Int($0) }
        return Calendar.current.date(bySettingHour: min(23, max(0, p.first ?? 9)), minute: min(59, max(0, p.count > 1 ? p[1] : 0)),
                                     second: 0, of: Date()) ?? Date()
    }

    static func hhmm(_ d: Date) -> String {
        let c = Calendar.current.dateComponents([.hour, .minute], from: d)
        return String(format: "%02d:%02d", c.hour ?? 0, c.minute ?? 0)
    }

    private var saveBar: some View {
        HStack(spacing: 10) {
            Button {
                draft = [:]
                problem = ""
                Keyboard.hide()
            } label: {
                Text("Undo").font(.headline).frame(width: 90, height: 50)
                    .background(Capsule().fill(Color(uiColor: .tertiarySystemFill)))
            }
            .buttonStyle(.plain)
            WideButton(title: "Save \(draft.count) change\(draft.count == 1 ? "" : "s")", icon: "checkmark") { saveNow() }
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 10)
        .background(.bar)
    }

    private func saveNow() {
        for (k, v) in draft {
            guard let r = BodyStore.bounds[k] else { continue }
            let t = v.replacingOccurrences(of: ",", with: ".").trimmingCharacters(in: .whitespaces)
            if t.isEmpty { continue }
            guard let x = Double(t), r.contains(x) else {
                problem = "\(BodyStore.names[k] ?? k): a number from \(Fmt.n(r.lowerBound, 1)) to \(Fmt.n(r.upperBound, 1))."
                Haptic.warn()
                return
            }
        }
        let changes = draft
        draft = [:]
        problem = ""
        Keyboard.hide()
        Haptic.done()
        Task { await store.save(changes) }
    }
}

struct GoalPlanSheet: View {
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            GoalPlanView()
                .toolbar { ToolbarItem(placement: .topBarTrailing) { Button("Done") { dismiss() }.fontWeight(.semibold) } }
                .task { await BodyStore.shared.load() }
        }
        .tint(Look.shared.accent.color)
    }
}

struct GoalPlanView: View {
    @ObservedObject private var store = BodyStore.shared
    @ObservedObject private var look = Look.shared
    @AppStorage("body.pace") private var paceRaw = 1
    @AppStorage("body.goalBy") private var goalBy: Double = 0

    var body: some View {
        ToolPage(title: "Plan to your goal") {
            if let now = store.current, let goal = store.goalWeight {
                planCards(GoalPlan.his(from: now, to: goal, paceRaw: paceRaw, goalBy: goalBy))
            } else {
                ArtCard(.flag, title: "No plan yet",
                        text: "Log today's weight and put in a goal weight in Body and goals: the plan and its date come from those two.")
            }
        }
    }

    @ViewBuilder private func planCards(_ p: GoalPlan) -> some View {
        if p.reached {
            ArtCard(.trophy, title: "You're at your goal",
                    text: "\(Fmt.n(p.from, 1)) kg against a goal of \(Fmt.n(p.to, 1)). Eat about \(store.level.map { Fmt.n(Double($0)) + " kcal" } ?? "what keeps you level") a day, keep training, and set a new goal in Body and goals when you want one.")
        } else {
            VStack(alignment: .leading, spacing: PageKit.gap) {
                hero(p)
                wayCard(p)
                trendCard(p)
                milestones(p)
                dailyCard(p)
                weeklyCard(p)
                if (store.goal == "lose_fat" && p.up) || (store.goal == "build_muscle" && !p.up) {
                    ToolFootnote(text: "Your goal says \(store.goalName.lowercased()), but the goal weight is \(p.up ? "above" : "below") you: check both in Body and goals.")
                }
            }
        }
    }

    private func card<C: View>(@ViewBuilder _ content: () -> C) -> some View {
        VStack(alignment: .leading, spacing: 12) { content() }
            .miniCard()
    }

    private func wayCard(_ p: GoalPlan) -> some View {
        PageSection("The way there", icon: "chart.xyaxis.line") {
            card {
                WeightChart(points: store.points.filter { $0.date >= Date().addingTimeInterval(-120 * 86400) },
                            goal: p.to, plan: p.steps)
                    .frame(height: 190)
                HStack(spacing: 14) {
                    key(look.accent.color, "Logged", dashed: false)
                    key(look.accent.color.opacity(0.55), "The plan", dashed: true)
                    key(Color.secondary, "Goal", dashed: true)
                }
            }
        }
    }

    private func key(_ c: Color, _ name: String, dashed: Bool) -> some View {
        HStack(spacing: 6) {
            Capsule().fill(c).frame(width: dashed ? 10 : 18, height: 3)
            if dashed { Capsule().fill(c).frame(width: 6, height: 3) }
            Text(name).font(.caption).foregroundStyle(.secondary)
        }
    }

    private func hero(_ p: GoalPlan) -> some View {
        let part: Double = store.goalPart ?? 0
        return PageSection("Goal", icon: "flag.checkered", note: store.goalName, rule: false) {
            card {
                GoalClimb(progress: part, color: look.accent.color).frame(height: 116)
                Text("\(Fmt.n(p.to, 1)) kg by \(p.endText)")
                    .font(.system(size: 28, weight: .semibold)).lineLimit(2).minimumScaleFactor(0.7)
                Text("About \(GoalPlan.span(p.weeks)) · \(Fmt.n(abs(p.to - p.from), 1)) kg to \(p.up ? "gain" : "lose") from \(Fmt.n(p.from, 1)) kg")
                    .font(.subheadline).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            card {
                Text("Pace").font(.subheadline.weight(.semibold)).foregroundStyle(.secondary)
                Picker("Pace", selection: $paceRaw) {
                    ForEach(GoalPlan.Pace.allCases) { Text($0.name).tag($0.rawValue) }
                    Text("Your date").tag(GoalPlan.mineTag)
                }
                .pickerStyle(.segmented)
                if paceRaw == GoalPlan.mineTag { dateRow }
                Text(paceLine(p)).font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            .onSideSwipe { step in movePace(step) }
            .onChange(of: paceRaw) { _, v in
                if v == GoalPlan.mineTag && goalBy <= 0 { setDate(weeks: 12) }
            }
        }
    }

    private var dateRow: some View {
        let tomorrow = Calendar.current.date(byAdding: .day, value: 1, to: Date()) ?? Date()
        let date = Binding<Date>(
            get: { goalBy > 0 ? Date(timeIntervalSince1970: goalBy) : (Calendar.current.date(byAdding: .day, value: 84, to: Date()) ?? Date()) },
            set: { goalBy = $0.timeIntervalSince1970 })
        return VStack(alignment: .leading, spacing: 10) {
            DatePicker("Reach it by", selection: date, in: tomorrow..., displayedComponents: .date)
                .font(.subheadline.weight(.semibold))
            HStack(spacing: 8) {
                ForEach([(8, "8 weeks"), (12, "12 weeks"), (26, "6 months"), (52, "1 year")], id: \.0) { w, name in
                    Button { Haptic.tap(); setDate(weeks: w) } label: {
                        Text(name).font(.footnote.weight(.medium)).lineLimit(1).minimumScaleFactor(0.8)
                            .frame(maxWidth: .infinity).padding(.vertical, 8)
                            .background(Capsule().fill(Color(uiColor: .systemBackground)))
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }

    private func setDate(weeks: Int) {
        let d = Calendar.current.date(byAdding: .day, value: 7 * weeks, to: Calendar.current.startOfDay(for: Date())) ?? Date()
        goalBy = d.timeIntervalSince1970
    }

    private func movePace(_ step: Int) {
        let next: Int = min(GoalPlan.mineTag, max(0, paceRaw + step))
        guard next != paceRaw else { return }
        Haptic.tap()
        paceRaw = next
    }

    private func paceLine(_ p: GoalPlan) -> String {
        if p.mine {
            if let by = p.by, by < Calendar.current.startOfDay(for: Date()) { return "Your date has passed: pick a new one." }
            let share = p.perWeek / max(1, p.from)
            let head = "\(GoalPlan.signed(p.up ? p.perWeek : -p.perWeek, 2)) kg a week (\(Fmt.n(share * 100, 2))% of your weight) to be there by your date. "
            if share > GoalPlan.share(.fast, up: p.up) * 1.05 {
                return head + (p.up ? "That's faster than Fast: more of the gain will be fat. A later date is kinder."
                                    : "That's faster than Fast: hard on your muscle and energy. A later date is safer.")
            }
            if share < GoalPlan.share(.easy, up: p.up) { return head + "Gentler than Easy: a calm climb." }
            return head + "A pace you can keep."
        }
        let pct = Fmt.n(GoalPlan.share(p.pace, up: p.up) * 100, 2)
        let head = "\(GoalPlan.signed(p.up ? p.perWeek : -p.perWeek, 2)) kg a week now (\(pct)% of your weight). "
        if p.up {
            return head + ["Easy keeps the fat that comes with it lowest.", "Steady: lean gains for most people who train.",
                           "Fast gets there sooner, with more fat to lose later."][p.pace.rawValue]
        }
        return head + ["Easy is the gentlest on your training.", "Steady: fat comes off, muscle stays.",
                       "Fast gets there sooner but risks muscle and energy."][p.pace.rawValue]
    }

    private func trendCard(_ p: GoalPlan) -> some View {
        PageSection("Your real pace", icon: "speedometer") {
            card { trendRows(p) }
        }
    }

    @ViewBuilder private func trendRows(_ p: GoalPlan) -> some View {
        if let t = store.trend {
            let toward = p.up ? t > 0.05 : t < -0.05
            Text("Your last four weeks: \(GoalPlan.signed(t, 2)) kg a week.").fixedSize(horizontal: false, vertical: true)
            if toward {
                let weeks = Int(((p.to - p.from) / t).rounded(.up))
                let when = Calendar.current.date(byAdding: .day, value: 7 * weeks, to: Date()) ?? Date()
                Text("At that pace you get there around \(GoalPlan.month.string(from: when)) (\(GoalPlan.span(weeks))).")
                    .foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                if abs(t) < p.perWeek * 0.6 {
                    advice("Slower than the plan: \(p.up ? "eat about 150 kcal more" : "eat about 150 kcal less") a day, and check again in two weeks.")
                } else if abs(t) > p.perWeek * 1.6 {
                    advice("Faster than the plan: \(p.up ? "about 150 kcal less a day keeps the gain lean" : "about 150 kcal more a day keeps your muscle").")
                } else {
                    advice("On the plan: keep going.")
                }
            } else {
                advice(p.up ? "You're not gaining yet: add about 250 kcal a day (a glass of milk and a banana, or a paneer roll) and check again in two weeks."
                            : "You're not losing yet: take about 250 kcal a day off (a sweet, a fried snack or a sugary drink) and check again in two weeks.")
            }
        } else {
            Text("Log your weight three or more mornings a week: after about two weeks the plan checks itself against your real trend.")
                .foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
        }
    }

    private func advice(_ text: String) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 8) {
            Image(systemName: "lightbulb").foregroundStyle(look.accent.color)
            Text(text).font(.subheadline).fixedSize(horizontal: false, vertical: true)
        }
    }

    private func milestones(_ p: GoalPlan) -> some View {
        PageSection("Milestones", icon: "flag") {
            card {
                ForEach([0.25, 0.5, 0.75, 1.0], id: \.self) { part in
                    milestoneRow(p, part)
                }
            }
        }
    }

    private func milestoneRow(_ p: GoalPlan, _ part: Double) -> some View {
        let kg: Double = p.from + (p.to - p.from) * part
        let name: String = part == 1 ? "Your goal" : part == 0.5 ? "Half way" : part == 0.25 ? "A quarter of the way" : "Three quarters"
        return HStack(spacing: 12) {
            ZStack {
                Circle().strokeBorder(look.accent.color.opacity(0.5), lineWidth: 2).frame(width: 30, height: 30)
                Text(part == 1 ? "" : "\(Int(part * 100))").font(.system(size: 10, weight: .semibold)).foregroundStyle(.secondary)
                if part == 1 { Image(systemName: "flag.fill").font(.caption).foregroundStyle(look.accent.color) }
            }
            .accessibilityHidden(true)
            VStack(alignment: .leading, spacing: 2) {
                Text("\(Fmt.n(kg, 1)) kg").font(.body.weight(.semibold)).monospacedDigit()
                Text(name).font(.footnote).foregroundStyle(.secondary)
            }
            Spacer()
            Text(p.milestone(part).map { GoalPlan.month.string(from: $0.date) } ?? "–")
                .font(.subheadline.weight(.semibold)).foregroundStyle(.secondary)
        }
        .accessibilityElement(children: .combine)
    }

    private func dailyCard(_ p: GoalPlan) -> some View {
        let t = store.targets
        let protein: Int = t.protein ?? Int((p.from * 1.8 / 5).rounded() * 5)
        let days: Int = store.value("gym_days").split(separator: ",").count
        return PageSection("Each day", icon: "sun.max") {
            card {
                if let level = store.level {
                    artRow(.flame, "\(Fmt.n(Double(level + p.kcalShift))) kcal",
                           "\(Fmt.n(Double(abs(p.kcalShift)))) \(p.up ? "over" : "under") the \(Fmt.n(Double(level))) that keeps you level. Moo's target now: \(t.kcal.map { Fmt.n(Double($0)) } ?? "–").")
                } else {
                    artRow(.flame, "\(p.up ? "+" : "−")\(Fmt.n(Double(abs(p.kcalShift)))) kcal",
                           "\(p.up ? "Over" : "Under") what keeps you level." + (t.kcal.map { " Your target now: \(Fmt.n(Double($0))) kcal." } ?? ""))
                }
                artRow(.plate, "\(protein) g protein", p.up ? "About 1.8 g for each kg: what muscle is built from." : "About 1.8 g for each kg keeps your muscle while you lose.")
                if days > 0 {
                    artRow(.dumbbell, "\(days) gym day\(days == 1 ? "" : "s") a week",
                           p.up ? "Add a rep or a little weight each week: that's what turns the extra food into muscle."
                                : "Keep lifting heavy: it tells your body to keep the muscle.")
                }
                if let w = t.water { artRow(.drop, "\(Fmt.n(w, 1)) L water", "More on gym days.") }
                if let s = t.sleep { artRow(.moon, "\(Fmt.n(s, 1)) h sleep", "Muscle is built while you sleep.") }
            }
        }
    }

    private func artRow(_ kind: ArtKind, _ head: String, _ text: String) -> some View {
        HStack(alignment: .center, spacing: 12) {
            Art(kind: kind, tint: look.accent.color).frame(width: 36, height: 36)
            VStack(alignment: .leading, spacing: 2) {
                Text(head).font(.body.weight(.semibold)).monospacedDigit()
                Text(text).font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            Spacer(minLength: 0)
        }
        .accessibilityElement(children: .combine)
    }

    private func row(_ icon: String, _ head: String, _ text: String) -> some View {
        HStack(alignment: .top, spacing: 12) {
            Image(systemName: icon).font(.subheadline.weight(.semibold)).foregroundStyle(look.accent.color).frame(width: 22)
            VStack(alignment: .leading, spacing: 2) {
                Text(head).font(.body.weight(.semibold)).monospacedDigit()
                Text(text).font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
        }
    }

    private func weeklyCard(_ p: GoalPlan) -> some View {
        let half: String = Fmt.n(p.perWeek / 2, 2)
        let more: String = Fmt.n(p.perWeek * 1.6, 2)
        return PageSection("Every week", icon: "calendar") {
            card {
                row("sunrise", "Weigh in the morning", "After the loo, before food, three or more days a week.")
                row("chart.xyaxis.line", "Judge the week, not a day", "Water and salt move a single day by a kilo; the weekly average is the real number.")
                row("slider.horizontal.3", "Adjust by 150 kcal",
                    p.up ? "Gaining less than \(half) kg a week for two weeks: eat about 150 kcal more. More than \(more): about 150 less."
                         : "Losing less than \(half) kg a week for two weeks: eat about 150 kcal less. More than \(more): about 150 more.")
                row("arrow.triangle.2.circlepath", "The date moves with you", "The plan is drawn again from every weight you log.")
            }
        }
    }
}

struct ProgressLine: View {
    let value: Double
    var tint: Color

    var body: some View {
        GeometryReader { g in
            ZStack(alignment: .leading) {
                Capsule().fill(Color.primary.opacity(0.08))
                Capsule().fill(tint).frame(width: max(g.size.height, g.size.width * CGFloat(min(1, max(0, value)))))
            }
        }
        .accessibilityElement()
        .accessibilityValue("\(Int((min(1, max(0, value)) * 100).rounded())) percent")
    }
}

struct WeightChart: View {
    let points: [BodyStore.Weight]
    var goal: Double?
    var plan: [GoalPlan.Step]

    var body: some View {
        let acc = Look.shared.accent.color
        let all = points.map(\.kg) + plan.map(\.kg) + (goal.map { [$0] } ?? [])
        let lo = ((all.min() ?? 60) - 1).rounded(.down), hi = ((all.max() ?? 80) + 1).rounded(.up)
        Chart {
            ForEach(points) { p in
                AreaMark(x: .value("Day", p.date), yStart: .value("kg", lo), yEnd: .value("kg", p.kg))
                    .foregroundStyle(LinearGradient(colors: [acc.opacity(0.22), acc.opacity(0.0)], startPoint: .top, endPoint: .bottom))
                    .interpolationMethod(.monotone)
                LineMark(x: .value("Day", p.date), y: .value("kg", p.kg), series: .value("Line", "Logged"))
                    .foregroundStyle(acc)
                    .lineStyle(StrokeStyle(lineWidth: 2.5, lineCap: .round))
                    .interpolationMethod(.monotone)
            }
            ForEach(plan) { s in
                LineMark(x: .value("Day", s.date), y: .value("kg", s.kg), series: .value("Line", "Plan"))
                    .foregroundStyle(acc.opacity(0.55))
                    .lineStyle(StrokeStyle(lineWidth: 2, lineCap: .round, dash: [5, 5]))
            }
            if let g = goal {
                RuleMark(y: .value("Goal", g))
                    .foregroundStyle(Color.secondary.opacity(0.6))
                    .lineStyle(StrokeStyle(lineWidth: 1, dash: [2, 4]))
            }
        }
        .chartYScale(domain: lo...hi)
        .chartYAxis { AxisMarks(position: .trailing, values: .automatic(desiredCount: 3)) }
        .chartXAxis { AxisMarks(values: .automatic(desiredCount: 4)) }
        .accessibilityLabel("Weight chart")
    }
}

struct BodyWeightLine: View {
    @Binding var weight: Double
    @ObservedObject private var store = BodyStore.shared
    @ObservedObject private var link = MooLink.shared

    var body: some View {
        HStack(spacing: 8) {
            Image(systemName: "scalemass").foregroundStyle(.secondary)
            if let c = store.current, abs(c - weight) < 0.05 {
                Text("Your weight · \(store.lastLine.lowercased())").font(.footnote).foregroundStyle(.secondary)
            } else {
                Text(store.current.map { "Last logged \(Fmt.n($0, 1)) kg" } ?? "No weight logged yet")
                    .font(.footnote).foregroundStyle(.secondary)
                Spacer(minLength: 4)
                if link.paired, weight >= 30, weight <= 250 {
                    Button("Log \(Fmt.n(weight, 1)) kg today") { store.logWeight(weight) }
                        .font(.footnote.weight(.semibold))
                }
            }
            Spacer(minLength: 0)
        }
        .onAppear { if let c = store.current { weight = c } }
        .task { await store.load() }
    }
}
