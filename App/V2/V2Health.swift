import Combine
import SwiftUI

enum V2HealthDay {
    private static func form(_ s: String) -> DateFormatter {
        let f = DateFormatter()
        f.dateFormat = s
        return f
    }
    private static let fullF = form("EEE d MMM")
    private static let shortF = form("d MMM")
    private static let yearF = form("d MMM yyyy")
    private static let monthF = form("MMMM yyyy")
    private static let monF = form("MMM")
    static let letters = ["M", "T", "W", "T", "F", "S", "S"]

    static var today: String { LifeDay.key() }
    static func date(_ day: String) -> Date { RTime.date(day) ?? Date() }
    static func add(_ day: String, _ n: Int) -> String { number(day).map { text($0 + n) } ?? day }
    static func apart(_ a: String, _ b: String) -> Int { (number(b) ?? 0) - (number(a) ?? 0) }

    static func weekday(_ day: String) -> Int { ((number(day) ?? 0) + 3) % 7 }
    static func monday(_ day: String) -> String { add(day, -weekday(day)) }

    static func list(_ from: String, _ to: String) -> [String] {
        guard let a = number(from), let b = number(to), a <= b else { return [] }
        return (a...b).map { text($0) }
    }

    private static func number(_ day: String) -> Int? {
        let p: [Int] = day.split(separator: "-").compactMap { Int($0) }
        guard p.count == 3 else { return nil }
        let late = p[1] > 2
        let y = late ? p[0] : p[0] - 1
        let era = y / 400
        let inEra = y - era * 400
        let inYear = (153 * (late ? p[1] - 3 : p[1] + 9) + 2) / 5 + p[2] - 1
        return era * 146_097 + inEra * 365 + inEra / 4 - inEra / 100 + inYear - 719_468
    }

    private static func text(_ n: Int) -> String {
        let z = n + 719_468
        let era = z / 146_097
        let d = z - era * 146_097
        let y = (d - d / 1460 + d / 36_524 - d / 146_096) / 365
        let inYear = d - (365 * y + y / 4 - y / 100)
        let m = (5 * inYear + 2) / 153
        let day = inYear - (153 * m + 2) / 5 + 1
        let month = m < 10 ? m + 3 : m - 9
        return String(format: "%04d-%02d-%02d", y + era * 400 + (month <= 2 ? 1 : 0), month, day)
    }

    static func full(_ day: String) -> String { fullF.string(from: date(day)) }
    static func short(_ day: String) -> String { shortF.string(from: date(day)) }
    static func month(_ day: String) -> String { monthF.string(from: date(day)) }
    static func mon(_ day: String) -> String { monF.string(from: date(day)) }

    static func said(_ d: Date) -> String {
        let near = abs(d.timeIntervalSinceNow) < 300 * 86400
        return (near ? shortF : yearF).string(from: d)
    }

    static func name(_ day: String) -> String {
        if day == today { return "Today" }
        if day == add(today, -1) { return "Yesterday" }
        return full(day)
    }

    static func title(_ day: String) -> String {
        let n = name(day)
        return n == full(day) ? n : n + ", " + full(day)
    }

    static func span(_ from: String, _ to: String) -> String {
        if from == to { return short(from) }
        let same = from.prefix(7) == to.prefix(7)
        let head: String = same ? String(Int(from.suffix(2)) ?? 0) : short(from)
        return head + " to " + short(to)
    }
}

enum V2HealthGoal: String, CaseIterable, Identifiable, Hashable {
    case kcal, protein, water, steps, sleep, gym

    var id: String { rawValue }

    var name: String {
        switch self {
        case .kcal: return "Calories"
        case .protein: return "Protein"
        case .water: return "Water"
        case .steps: return "Steps"
        case .sleep: return "Sleep"
        case .gym: return "Gym"
        }
    }

    var icon: String {
        switch self {
        case .kcal: return "flame.fill"
        case .protein: return "fork.knife"
        case .water: return "drop.fill"
        case .steps: return "figure.walk"
        case .sleep: return "moon.fill"
        case .gym: return "dumbbell.fill"
        }
    }

    var unit: String {
        switch self {
        case .kcal: return "kcal"
        case .protein: return "g"
        case .water: return "L"
        case .steps: return "steps"
        case .sleep, .gym: return ""
        }
    }

    func text(_ v: Double) -> String {
        switch self {
        case .water: return Fmt.n(v, 2)
        case .sleep: return V2HealthGoal.span(v)
        default: return Fmt.n(v.rounded())
        }
    }

    func said(_ v: Double) -> String {
        if self == .gym { return Fmt.n(v.rounded()) + (v.rounded() == 1 ? " workout" : " workouts") }
        return unit.isEmpty ? text(v) : text(v) + " " + unit
    }

    var growing: Bool { self != .sleep && self != .gym }

    var field: String? {
        switch self {
        case .kcal: return "kcal_target"
        case .protein: return "protein_target_g"
        case .water: return "water_target_l"
        case .sleep: return "sleep_target_h"
        case .steps, .gym: return nil
        }
    }

    static func span(_ hours: Double) -> String {
        let m = Int((abs(hours) * 60).rounded())
        if m < 60 { return "\(m) min" }
        return m % 60 == 0 ? "\(m / 60) h" : "\(m / 60) h \(m % 60)"
    }
}

enum V2HealthMark { case met, on, behind, unknown }

struct V2HealthMeal: Identifiable {
    let block: RBlock
    let title: String
    let words: String
    let kcal: Double
    let protein: Double
    let eaten: Bool
    var id: String { block.id }
}

@MainActor
final class V2HealthBook: ObservableObject {
    static let shared = V2HealthBook()

    struct Food {
        var kcal = 0.0
        var protein = 0.0
        var any = false
        var meals: [V2HealthMeal] = []
    }

    private static let key = "v2.health.past"
    @Published private(set) var past: [String: [String: Double]] = [:]

    private var food: [String: Food] = [:]
    private var foodAt = -1
    private var nights: [String: Double] = [:]
    private var gymDay: [String: Bool] = [:]
    private var plan: [(end: Int, kcal: Double, protein: Double)]?
    private var planDay = ""
    private var answered: Set<String>?
    private var low: (day: String, line: String)?
    private var trained: Set<String>?
    private var firsts: [V2HealthGoal: String]?
    private var scores: [String: [Int]] = [:]
    private var fake = false
    private var bag: Set<AnyCancellable> = []

    private init() {
        if let d = UserDefaults.standard.data(forKey: Self.key),
           let p = try? JSONDecoder().decode([String: [String: Double]].self, from: d) { past = p }
        RoutineStore.shared.objectWillChange.sink { [weak self] _ in self?.routineChanged() }.store(in: &bag)
        GymBook.shared.objectWillChange.sink { [weak self] _ in self?.gymChanged() }.store(in: &bag)
        BodyStore.shared.objectWillChange.sink { [weak self] _ in self?.touch() }.store(in: &bag)
    }

    private func routineChanged() {
        food = [:]
        nights = [:]
        gymDay = [:]
        plan = nil
        answered = nil
        low = nil
        firsts = nil
        scores = [:]
        objectWillChange.send()
    }

    private func gymChanged() {
        trained = nil
        firsts = nil
        scores = [:]
        objectWillChange.send()
    }

    func touch() {
        scores = [:]
        objectWillChange.send()
    }

    #if targetEnvironment(simulator)
    func pretend(_ p: [String: [String: Double]]) {
        fake = true
        past = p
        firsts = nil
        scores = [:]
    }
    #endif

    func look() {
        guard !fake else { return }
        var all = past
        if let d = UserDefaults.standard.data(forKey: "moo.health.days"),
           let list = (try? JSONSerialization.jsonObject(with: d)) as? [[String: Any]] {
            for x in list { take(x, into: &all) }
        }
        if let d = Board.saved().diet, !d.day.isEmpty {
            var row = all[d.day] ?? [:]
            if let v = d.kcal { row["kcal"] = v }
            if let v = d.protein { row["protein"] = v }
            if let v = d.water { row["water"] = v }
            all[d.day] = row
        }
        let night = LifeDay.night()
        var row = all[night] ?? [:]
        row["logged"] = HealthLog.sleepToday?.hours
        all[night] = row.isEmpty ? nil : row
        let cut = V2HealthDay.add(V2HealthDay.today, -800)
        all = all.filter { $0.key >= cut }
        guard all != past else { return }
        past = all
        firsts = nil
        scores = [:]
        UserDefaults.standard.set(try? JSONEncoder().encode(all), forKey: Self.key)
    }

    private func take(_ x: [String: Any], into all: inout [String: [String: Double]]) {
        guard let day = x["day"] as? String else { return }
        var row = all[day] ?? [:]
        if let v = (x["steps"] as? NSNumber)?.doubleValue { row["steps"] = v }
        if let z = x["sleep"] as? [String: Any], let h = (z["asleep_h"] as? NSNumber)?.doubleValue, h > 0 { row["sleep"] = h }
        if !row.isEmpty { all[day] = row }
    }

    private static func more(_ a: Double?, _ b: Double?) -> Double? {
        guard let a else { return b }
        guard let b else { return a }
        return max(a, b)
    }

    func value(_ g: V2HealthGoal, _ day: String) -> Double? {
        switch g {
        case .kcal, .protein:
            let f = eaten(day)
            let mine: Double? = f.any ? (g == .kcal ? f.kcal : f.protein) : nil
            return Self.more(mine, past[day]?[g.rawValue])
        case .water:
            let ml = UserDefaults.standard.integer(forKey: HealthLog.waterKey(day))
            return Self.more(ml > 0 ? Double(ml) / 1000 : nil, past[day]?["water"])
        case .steps:
            return past[day]?["steps"]
        case .sleep:
            return night(day)
        case .gym:
            if workouts.contains(day) { return 1 }
            return isGymDay(day) ? 0 : nil
        }
    }

    var workouts: Set<String> {
        if let t = trained { return t }
        let t = GymBook.shared.workoutDays
        trained = t
        return t
    }

    private var answeredDays: Set<String> {
        if let a = answered { return a }
        let a = Set(RoutineStore.shared.saved.answers.filter { !$0.gone }.map(\.day))
        answered = a
        return a
    }

    private func isGymDay(_ day: String) -> Bool {
        if let on = gymDay[day] { return on }
        let s = RoutineStore.shared
        let used = day == V2HealthDay.today || answeredDays.contains(day)
        let on = used && s.type(day) == "gym" && !s.gymCancelled(day)
        gymDay[day] = on
        return on
    }

    private func night(_ day: String) -> Double? {
        if !fake, day == LifeDay.night(), let s = HealthLog.sleepToday { return s.hours }
        if let l = past[day]?["logged"] { return l }
        if nights[day] == nil {
            let m: Int? = answeredDays.contains(day) ? RoutineStore.shared.slept(day) : nil
            nights[day] = m.map { Double($0) / 60 } ?? 0
        }
        if let n = nights[day], n > 0 { return n }
        return past[day]?["sleep"]
    }

    func eaten(_ day: String) -> Food {
        let isToday = day == V2HealthDay.today, now = RTime.nowRel()
        if let f = food[day], !isToday || foodAt == now { return f }
        guard isToday || answeredDays.contains(day) else { return Food() }
        let s = RoutineStore.shared, said = s.answers(day)
        var f = Food()
        for b in s.blocks(day) where b.kind == "meal" && b.of.isEmpty && !s.isOff(b, day) {
            let begun = !isToday || b.start <= now || said[b.key] != nil
            let had: [RtPart] = begun ? s.ate(day, b) : []
            let k: Double = had.map(\.kcal).reduce(0, +), p: Double = had.map(\.protein).reduce(0, +)
            f.kcal += k
            f.protein += p
            if !had.isEmpty { f.any = true }
            f.meals.append(V2HealthMeal(block: b, title: RoutineStore.head(b.title), words: said[b.key]?.isOpen == true ? "Add what you ate" : had.isEmpty ? s.plateText(day, b) : RtPlan.text(had),
                                        kcal: k, protein: p, eaten: !had.isEmpty))
        }
        food[day] = f
        if isToday { foodAt = now }
        return f
    }

    var vitals: String {
        let day = V2HealthDay.today
        if let l = low, l.day == day { return l.line }
        let line = RoutineStore.shared.vitalsLine(day)
        low = (day: day, line: line)
        return line
    }

    func first(_ g: V2HealthGoal) -> String? {
        if let f = firsts { return f[g] }
        var f: [V2HealthGoal: String] = [:]
        func take(_ g: V2HealthGoal, _ day: String?) {
            guard let day else { return }
            if let was = f[g], was <= day { return }
            f[g] = day
        }
        let began = answeredDays.min()
        take(.kcal, began)
        take(.protein, began)
        take(.sleep, began)
        for (day, row) in past {
            for g in V2HealthGoal.allCases where row[g.rawValue] != nil { take(g, day) }
        }
        let head = "tools.water.2"
        for k in UserDefaults.standard.dictionaryRepresentation().keys where k.hasPrefix(head) {
            take(.water, String(k.dropFirst("tools.water.".count)))
        }
        take(.gym, workouts.min())
        firsts = f
        return f[g]
    }

    func target(_ g: V2HealthGoal) -> Double? {
        let b = BodyStore.shared, d = UserDefaults.standard
        switch g {
        case .kcal: return b.number("kcal_target") ?? b.targets.kcal.map { Double($0) }
        case .protein: return b.number("protein_target_g") ?? b.targets.protein.map { Double($0) }
        case .water: return b.number("water_target_l") ?? b.targets.water ?? (d.object(forKey: "tools.water.goal") as? Double) ?? 3
        case .steps: return 10_000
        case .sleep: return b.number("sleep_target_h") ?? b.targets.sleep ?? (d.object(forKey: "tools.sleep.goal") as? Double) ?? 7.5
        case .gym: return 1
        }
    }

    func isLimit(_ g: V2HealthGoal) -> Bool { g == .kcal && BodyStore.shared.goal == "lose_fat" }

    func met(_ g: V2HealthGoal, _ v: Double) -> Bool {
        guard let t = target(g) else { return false }
        switch g {
        case .kcal where isLimit(g): return v > 0 && v.rounded() <= t.rounded()
        case .kcal, .protein, .steps: return v.rounded() >= t.rounded()
        case .water: return v >= t - 0.01
        case .sleep: return v >= t - 0.25
        case .gym: return v >= 1
        }
    }

    func counts(_ g: V2HealthGoal, _ day: String) -> Bool {
        guard target(g) != nil else { return false }
        if value(g, day) != nil { return true }
        guard g.growing, g != .steps else { return false }
        if day == V2HealthDay.today { return true }
        return first(g).map { day >= $0 } ?? false
    }

    func score(_ day: String) -> (met: Int, of: Int)? {
        if let s = scores[day] { return s.count == 2 ? (met: s[0], of: s[1]) : nil }
        let now = V2HealthDay.today
        guard day <= now else { return nil }
        let s = tally(day)
        if day < now { scores[day] = s.map { [$0.met, $0.of] } ?? [] }
        return s
    }

    private func tally(_ day: String) -> (met: Int, of: Int)? {
        var n = 0, all = 0, known = false
        for g in V2HealthGoal.allCases where counts(g, day) {
            all += 1
            guard let v = value(g, day) else { continue }
            if g != .gym || v > 0 { known = true }
            if met(g, v) { n += 1 }
        }
        guard known, all > 0 else { return nil }
        return (met: n, of: all)
    }

    func mark(_ g: V2HealthGoal, _ day: String) -> V2HealthMark {
        guard let t = target(g), t > 0 else { return .unknown }
        let v = value(g, day)
        if day != V2HealthDay.today {
            guard let v else { return .unknown }
            return met(g, v) ? .met : .behind
        }
        if isLimit(g) { return (v ?? 0).rounded() <= t.rounded() ? .on : .behind }
        if let v, met(g, v) { return .met }
        switch g {
        case .sleep: return v == nil ? .unknown : .behind
        case .gym: return v == nil ? .unknown : gymWaits ? .on : .behind
        case .steps where v == nil: return .unknown
        default: return (v ?? 0) / t >= (share(g) ?? 1) - 0.1 ? .on : .behind
        }
    }

    var going: (ok: Int, of: Int) {
        let marks: [V2HealthMark] = V2HealthGoal.allCases.map { mark($0, V2HealthDay.today) }.filter { $0 != .unknown }
        return (ok: marks.filter { $0 != .behind }.count, of: marks.count)
    }

    var gymBlock: RBlock? {
        let s = RoutineStore.shared, day = V2HealthDay.today
        guard s.type(day) == "gym", !s.gymCancelled(day) else { return nil }
        return s.blocks(day).first { $0.kind == "gym" && $0.of.isEmpty && !s.isOff($0, day) }
    }

    private var gymWaits: Bool {
        if GymBook.shared.live != nil { return true }
        return gymBlock.map { $0.end > RTime.nowRel() } ?? false
    }

    func share(_ g: V2HealthGoal) -> Double? {
        let now = RTime.nowRel(), day = V2HealthDay.today
        switch g {
        case .kcal, .protein:
            let p = planned(day)
            let all: Double = p.map { g == .kcal ? $0.kcal : $0.protein }.reduce(0, +)
            guard all > 0 else { return nil }
            let over: Double = p.filter { $0.end <= now }.map { g == .kcal ? $0.kcal : $0.protein }.reduce(0, +)
            return over / all
        case .water, .steps:
            let b = RoutineStore.shared.blocks(day)
            let up = b.first { $0.kind == "wake" }?.start ?? 180, bed = b.first { $0.id == "bed" }?.start ?? 1110
            guard bed > up else { return nil }
            return min(1, max(0, Double(now - up) / Double(bed - up)))
        case .sleep, .gym:
            return nil
        }
    }

    private func planned(_ day: String) -> [(end: Int, kcal: Double, protein: Double)] {
        if let p = plan, planDay == day { return p }
        let s = RoutineStore.shared
        var p: [(end: Int, kcal: Double, protein: Double)] = []
        for b in s.blocks(day) where b.kind == "meal" && b.of.isEmpty && !s.isOff(b, day) {
            let parts: [RtPart] = RtPlan.parts(s.usualFood(day, b))
            p.append((end: b.end, kcal: parts.map(\.kcal).reduce(0, +), protein: parts.map(\.protein).reduce(0, +)))
        }
        plan = p
        planDay = day
        return p
    }

    func values(_ g: V2HealthGoal, _ days: [String]) -> [Double] {
        let now = V2HealthDay.today
        return days.compactMap { d in g.growing && d == now ? nil : value(g, d) }
    }

    func average(_ g: V2HealthGoal, _ days: [String]) -> Double? {
        let v = values(g, days)
        return v.isEmpty ? nil : v.reduce(0, +) / Double(v.count)
    }

    func usual(_ g: V2HealthGoal, before day: String) -> Double? {
        let v = values(g, V2HealthDay.list(V2HealthDay.add(day, -14), V2HealthDay.add(day, -1)))
        return v.count >= 3 ? v.reduce(0, +) / Double(v.count) : nil
    }

    func run(_ g: V2HealthGoal, upTo day: String) -> Int {
        var d = day, n = 0
        if d == V2HealthDay.today, !(value(g, d).map { met(g, $0) } ?? false) { d = V2HealthDay.add(d, -1) }
        while n < 800, let v = value(g, d), met(g, v) {
            n += 1
            d = V2HealthDay.add(d, -1)
        }
        return n
    }

    func line(_ g: V2HealthGoal, _ day: String) -> String {
        let now = day == V2HealthDay.today
        if g == .gym { return gymLine(day) }
        guard let t = target(g) else { return "" }
        guard let v = value(g, day) else {
            if !now || g == .sleep { return "Not logged" }
            return g == .steps ? "No steps from Apple Health yet" : "Nothing yet, \(g.said(t)) to go"
        }
        if isLimit(g) { return v <= t ? "\(g.said(t - v)) left" : "\(g.said(v - t)) over" }
        if met(g, v) { return metLine(g, v, t, day) }
        if now, g.growing {
            let left = "\(g.said(t - v)) left"
            if mark(g, day) == .on { return left + ", on track" }
            let due = (share(g) ?? 1) * t - v
            return due > 0 ? "\(g.said(due)) behind for this time" : left
        }
        return "\(g.said(t - v)) short" + beside(g, v, t, day)
    }

    private func metLine(_ g: V2HealthGoal, _ v: Double, _ t: Double, _ day: String) -> String {
        let n = run(g, upTo: day)
        if n >= 3 { return "Met, \(n) days in a row" }
        let over = v - t
        return over > t * 0.03 ? "Met, \(g.said(over)) over" : "Met"
    }

    private func beside(_ g: V2HealthGoal, _ v: Double, _ t: Double, _ day: String) -> String {
        guard let u = usual(g, before: day), abs(v - u) > t * 0.05 else { return "" }
        return ", \(g.said(abs(v - u))) \(v > u ? "over" : "under") your usual"
    }

    private func gymLine(_ day: String) -> String {
        let b = GymBook.shared
        if day == V2HealthDay.today {
            if b.live != nil { return "On now" }
            if b.doneToday { return "Done" }
            if let g = gymBlock { return gymWaits ? "\(b.nextDay.name) at \(g.at)" : "Not done, it was at \(g.at)" }
            return "No gym today"
        }
        guard let s = b.finished.first(where: { LifeDay.key($0.start) == day }) else {
            return workouts.contains(day) ? "Done" : "Missed"
        }
        return "Done, " + b.title(s)
    }
}

enum V2HealthSheet: Identifiable {
    case meal(String, RBlock)
    case sleep, water, scan, body, plan, vitals
    case weight(String)
    case target(V2HealthGoal)

    var id: String {
        switch self {
        case .meal(let day, let b): return "meal" + day + b.id
        case .sleep: return "sleep"
        case .water: return "water"
        case .scan: return "scan"
        case .body: return "body"
        case .plan: return "plan"
        case .vitals: return "vitals"
        case .weight(let day): return "weight" + day
        case .target(let g): return "target" + g.rawValue
        }
    }
}

extension View {
    func v2HealthSheet(_ sheet: Binding<V2HealthSheet?>) -> some View {
        self.sheet(item: sheet) { s in V2HealthSheetPage(sheet: s) }
    }

    @MainActor func v2HealthDigits() -> some View {
        onAppear { StatusBar.light() }
            .onDisappear { StatusBar.back() }
    }
}

private struct V2HealthSheetPage: View {
    let sheet: V2HealthSheet

    var body: some View {
        switch sheet {
        case .meal(let day, let b): BlockSheet(day: day, block: b)
        case .sleep: V2HealthTool { SleepTool() }
        case .water: V2HealthTool { WaterTool() }
        case .scan: V2HealthTool { FoodTool() }
        case .body: BodyView()
        case .plan: GoalPlanSheet()
        case .vitals: NavigationStack { RtVitalsPage(day: V2HealthDay.today) }
        case .weight(let day): V2LogWeight(day: day)
        case .target(let g): V2ChangeTarget(goal: g)
        }
    }
}

private struct V2HealthTool<Content: View>: View {
    @ViewBuilder let content: () -> Content
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            content().toolbar {
                ToolbarItem(placement: .topBarTrailing) { Button("Done") { dismiss() }.fontWeight(.semibold) }
            }
        }
        .tint(Look.shared.accent.color)
        .onDisappear {
            V2HealthBook.shared.look()
            V2HealthBook.shared.touch()
        }
    }
}

struct V2Health: View {
    private enum Cover: Identifiable {
        case weight, day(String), weeks, goal(V2HealthGoal)
        var id: String {
            switch self {
            case .weight: return "weight"
            case .day(let d): return "day" + d
            case .weeks: return "weeks"
            case .goal(let g): return "goal" + g.rawValue
            }
        }
    }

    @ObservedObject private var book = V2HealthBook.shared
    @ObservedObject private var store = BodyStore.shared
    @AppStorage(Nudge.dayKey) private var away = ""
    @ObservedObject private var gym = GymBook.shared
    @AppStorage("tools.water.last") private var waterMark = ""
    @AppStorage("tools.sleep.last") private var sleepMark = ""
    @Environment(\.scenePhase) private var phase
    @State private var cover: Cover?
    @State private var sheet: V2HealthSheet?
    @State private var picked: String?

    init() {}

    private var today: String { V2HealthDay.today }

    var body: some View {
        let _ = (waterMark, sleepMark)
        V2TabPage("health", "Health", refresh: { await load() }, trailing: { top }, banner: { banner }, content: { page })
            .task { await load() }
            .onChange(of: phase) { _, p in if p == .active { book.look(); book.touch() } }
            .fullScreenCover(item: $cover) { c in covered(c) }
            .v2HealthSheet($sheet)
    }

    private func load() async {
        book.look()
        await HealthLog.flush()
        await store.load()
        await HealthSync.shared.sync()
        book.look()
        book.touch()
    }

    @ViewBuilder private func covered(_ c: Cover) -> some View {
        switch c {
        case .weight: V2Weight(back: { cover = nil })
        case .day(let d): V2Targets(back: { cover = nil }, day: d)
        case .weeks: V2Targets(back: { cover = nil }, weeks: true)
        case .goal(let g): V2Targets(back: { cover = nil }, goal: g)
        }
    }

    private var top: some View {
        HStack(spacing: 8) {
            V2TopButton("magnifyingglass", "Find a food") { V2Web.open("health", "tracker") }
            Menu { menu } label: { V2TopButton.face("plus", main: true) }
                .accessibilityLabel("Log")
        }
    }

    @ViewBuilder private var menu: some View {
        Button { drink(250) } label: { Label("A glass of water", systemImage: "drop") }
        Button { drink(500) } label: { Label("A bottle of water", systemImage: "waterbottle") }
        if HealthLog.waterUndo {
            Button { undoWater() } label: { Label("Take back the last water", systemImage: "arrow.uturn.backward") }
        }
        Button { addFood() } label: { Label("Food", systemImage: "fork.knife") }
        Button { sheet = .scan } label: { Label("Scan a pack", systemImage: "barcode.viewfinder") }
        Button { sheet = .weight(today) } label: { Label("Weight", systemImage: "scalemass") }
        Button { sheet = .sleep } label: { Label("Last night's sleep", systemImage: "moon") }
    }

    private func drink(_ ml: Int, felt: Bool = false) {
        if !felt { Haptic.done() }
        Task {
            _ = await HealthLog.addWater(ml)
            book.touch()
        }
    }

    private func undoWater() {
        Haptic.tap()
        Task {
            await HealthLog.undoWater()
            book.touch()
        }
    }

    private func addFood() {
        if let one = mealNow { if !RtInputs.shared.reopen(today, one.block.id) { sheet = .meal(today, one.block) } } else { V2Web.open("health", "tracker") }
    }

    private var mealNow: V2HealthMeal? {
        let meals = book.eaten(today).meals, now = RTime.nowRel()
        let said = RoutineStore.shared.answers(today)
        let open = meals.filter { said[$0.block.key]?.isOpen ?? true }
        return open.last { $0.block.start <= now } ?? open.first ?? meals.last
    }

    private func openGym() {
        withAnimation(.snappy(duration: 0.25)) { TabState.shared.gym = true }
    }

    @ViewBuilder private var page: some View {
        mealAsk.padding(.bottom, Live.gap)
        waterCard.padding(.bottom, Live.gap)
        nightsCard.padding(.bottom, Live.gap)
        V2Tiles(height: 146, tiles: tiles)
        eatenToday
        thisWeek
        more
    }

    @ViewBuilder private var banner: some View {
        let left = pending
        HStack(alignment: .top, spacing: 24) {
            ForEach(left) { g in figure(g) }
        }
        .padding(.horizontal, V2.side)
        .padding(.top, 6)
        if left != [.water] { mealLine } else { Color.clear.frame(height: 18) }
    }

    private var pending: [V2HealthGoal] {
        let food: [V2HealthGoal] = [.kcal, .protein].filter { (book.target($0) ?? 0) > 0 }
        return food.isEmpty ? [.water] : food
    }

    private func figure(_ g: V2HealthGoal) -> some View {
        let t: Double = book.target(g) ?? 3, v: Double = book.value(g, today) ?? 0
        let over = v > t * 1.02
        let what: String = g == .kcal ? "kcal" : g == .protein ? "g protein" : "L water"
        return Button { V2.haptic(); cover = .goal(g) } label: {
            VStack(alignment: .leading, spacing: 0) {
                Text(g.text(abs(t - v))).font(.system(size: 34, weight: .semibold)).kerning(-0.8).monospacedDigit()
                    .minimumScaleFactor(0.7).contentTransition(.numericText())
                Text(what + (over ? " over" : " left")).font(.system(size: 15, weight: .medium)).opacity(0.9)
                V2Meter(v / max(0.1, t), on: .white, off: .white.opacity(0.3), height: 5).padding(.top, 9)
            }
            .lineLimit(1)
            .frame(maxWidth: .infinity, alignment: .leading)
            .contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
        .accessibilityLabel("\(g.said(v)) of \(g.said(t))")
    }

    private var mealLine: some View {
        HStack(spacing: 10) {
            Text(mealWords).font(.system(size: 16)).lineLimit(1).minimumScaleFactor(0.85)
            Spacer(minLength: 6)
            V2BannerButton("Add food") { addFood() }
        }
        .padding(.horizontal, V2.side)
        .padding(.top, 8)
        .padding(.bottom, 10)
    }

    private var mealWords: String {
        guard let m = mealNow else { return "Nothing planned to eat" }
        let a = RoutineStore.shared.answers(today)[m.block.key]
        if a?.isOpen == true { return m.title + ": add what you had" }
        if m.block.start > RTime.nowRel() { return m.title + " at " + m.block.at }
        return a == nil ? m.title + " not logged yet" : "All meals logged"
    }

    private var tiles: [V2Tiles.Tile] {
        [weightTile, targetsTile, stepsTile, gymTile].compactMap { $0 }
    }

    @ViewBuilder private var mealAsk: some View {
        if let m = mealNow, m.block.start <= RTime.nowRel(), RoutineStore.shared.answers(today)[m.block.key] == nil,
           !RoutineStore.shared.food(today, m.block).isEmpty, !floats(m) {
            let over = RoutineStore.shared.phase(today, m.block) == .over
            LiveAsk(icon: Routine.icon(m.block), title: m.words.isEmpty ? m.title : m.words, line: Self.facts(m), side: m.block.at,
                    live: true, yes: LiveWay(over ? "Ate as planned" : "Eating now", "checkmark") { ate(m, over) },
                    no: LiveWay("Something else", "square.and.pencil") { openMeal(m) }, open: { openMeal(m) })
        }
    }

    private static func facts(_ m: V2HealthMeal) -> String {
        [m.words.isEmpty ? "" : m.title, m.kcal >= 1 ? Fmt.n(m.kcal.rounded()) + " kcal" : "", m.protein >= 1 ? Fmt.n(m.protein.rounded()) + " g protein" : ""]
            .filter { !$0.isEmpty }.joined(separator: ", ")
    }

    private func floats(_ m: V2HealthMeal) -> Bool {
        guard gym.live == nil, let p = RoutineStore.shared.mini() else { return false }
        return p.block.id == m.block.id && p.tag != away
    }

    private func ate(_ m: V2HealthMeal, _ over: Bool) {
        if over { RoutineStore.shared.answer(today, m.block, "planned", at: m.block.at) } else if !RoutineStore.shared.startNow(today, id: m.block.id) { openMeal(m) }
    }

    private func openMeal(_ m: V2HealthMeal) {
        if !RtInputs.shared.reopen(today, m.block.id) { sheet = .meal(today, m.block) }
    }

    @ViewBuilder private var waterCard: some View {
        if let t = book.target(.water), t > 0 {
            LiveWater(have: book.value(.water, today) ?? 0, goal: t, tone: .dark, add: { drink($0, felt: true) }, undo: HealthLog.waterUndo ? { undoWater() } : nil,
                      open: { cover = .goal(.water) })
        }
    }

    private var nightsCard: some View {
        LiveNights(days: lastDays, hours: lastDays.map { book.value(.sleep, $0) }, goal: book.target(.sleep) ?? 7.5,
                   log: { h in
                       Task {
                           _ = await HealthLog.logSleep(h, quality: 0)
                           book.touch()
                       }
                   }, open: { cover = .goal(.sleep) })
    }

    private var lastDays: [String] { V2HealthDay.list(V2HealthDay.add(today, -6), today) }

    private func bars(_ g: V2HealthGoal) -> V2Art? {
        let v: [Double?] = lastDays.map { book.value(g, $0) }
        guard v.compactMap({ $0 }).count >= 2 else { return nil }
        let lit: Int? = v.last.flatMap { $0 } == nil ? nil : v.count - 1
        return .bars(v.map { $0 ?? 0 }, lit: lit)
    }

    private var weightTile: V2Tiles.Tile? {
        guard let kg = store.current else { return nil }
        let line: [Double] = store.points.suffix(20).map(\.kg)
        return V2Tiles.Tile(label: "Weight", icon: "scalemass.fill", value: String(format: "%.1f", kg), unit: "kg",
                            art: line.count > 1 ? .line(line) : nil, add: { sheet = .weight(today) }, open: { cover = .weight })
    }

    private var targetsTile: V2Tiles.Tile? {
        let n = book.going
        guard n.of > 0 else { return nil }
        return V2Tiles.Tile(label: "Targets", icon: "flag.fill", value: "\(n.ok)", unit: "of \(n.of)", art: .steps(n.ok, of: n.of),
                            open: { cover = .day(today) })
    }

    private var stepsTile: V2Tiles.Tile? {
        guard let v = book.value(.steps, today) else { return nil }
        return V2Tiles.Tile(label: "Steps", icon: "figure.walk", value: Fmt.n(v), unit: "of 10,000", art: bars(.steps),
                            open: { cover = .goal(.steps) })
    }

    private var gymTile: V2Tiles.Tile? {
        let marks: [V2Mark] = gym.thisWeek.map { d in d.on ? .done : d.today ? .today : .none }
        var value = "\(gym.weekCount) of \(gym.perWeek)", unit = "this week"
        if gym.live != nil {
            value = "On now"
            unit = ""
        } else if gym.doneToday {
            value = "Done"
            unit = "today"
        } else if let b = book.gymBlock {
            value = b.at
            unit = "today"
        }
        return V2Tiles.Tile(label: "Gym", icon: "dumbbell.fill", value: value, unit: unit, art: .week(marks), open: { openGym() })
    }

    @ViewBuilder private var eatenToday: some View {
        let meals = book.eaten(today).meals
        if !meals.isEmpty {
            V2Section("Eaten today", count: "\(meals.filter(\.eaten).count) of \(meals.count)") {
                ForEach(meals) { m in
                    V2Row(m.title, sub: m.words, lead: .time(m.block.at), value: m.eaten ? "\(Fmt.n(m.kcal.rounded())) kcal" : "",
                          action: { if !RtInputs.shared.reopen(today, m.block.id) { sheet = .meal(today, m.block) } })
                }
                V2Row("Vitamins and minerals", sub: book.vitals, lead: .time(""), last: true, action: { sheet = .vitals })
            }
        }
    }

    private var weekDays: [String] {
        let from = V2HealthDay.monday(today)
        return (0..<7).map { V2HealthDay.add(from, $0) }
    }

    private var thisWeek: some View {
        let days = weekDays
        let values: [Double] = days.map { Double(book.score($0)?.met ?? 0) }
        let day = picked.flatMap { days.contains($0) ? $0 : nil } ?? today
        return V2Section("This week", link: "How it is going", go: { cover = .weeks }) {
            V2Columns(values: values, labels: V2HealthDay.letters, lit: days.firstIndex(of: day), height: 96,
                      pick: { i in if days[i] <= today { picked = days[i] } })
                .padding(.horizontal, V2.side)
                .padding(.top, 8)
                .padding(.bottom, 6)
            V2Row(V2HealthDay.name(day), sub: weekLine(day), last: true, action: { cover = .day(day) })
        }
    }

    private func weekLine(_ day: String) -> String {
        guard let s = book.score(day) else { return "Nothing logged" }
        return "\(s.met) of \(s.of) targets met" + (day == today ? " so far" : "")
    }

    private var more: some View {
        V2Section("More") {
            V2Row("Body and goals", sub: "Your profile, goal and targets", lead: .icon("figure.arms.open"), action: { sheet = .body })
            V2Row("Gym", sub: "Workouts, the plan and your weights", lead: .icon("dumbbell.fill"), action: { openGym() })
            V2Row("Sleep", sub: "Log last night, change the goal", lead: .icon("moon.fill"), action: { sheet = .sleep })
            V2Row("Food facts", sub: "Scan a pack", lead: .icon("barcode.viewfinder"), action: { sheet = .scan })
            V2Row("All of Health", sub: "Food search, history and the rest", lead: .icon("heart.text.square"), last: true, action: { V2Web.open("health") })
        }
    }
}
