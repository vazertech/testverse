import Combine
import SwiftUI

@MainActor
final class YearStore: ObservableObject {
    static let shared = YearStore()

    @Published private(set) var goals: [YearGoal] = []
    @Published private(set) var days: [String: [String]] = [:]

    @Published private(set) var aims: [String: String] = [:]

    private let file: URL = {
        let dir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        return dir.appendingPathComponent("year.json")
    }()

    private var watch: AnyCancellable?
    private var health: AnyCancellable?
    private var tracks: Bool { goals.contains { $0.many && $0.source.hasPrefix(Self.track) } }
    private static let track = "track:"
    private var fake = false

    init() {
        if let data = try? Data(contentsOf: file) {
            if let k = try? JSONDecoder().decode(YearKept.self, from: data) { goals = k.goals; aims = k.aims ?? [:] }
            else { try? data.write(to: file.deletingLastPathComponent().appendingPathComponent("year-unread.json")) }
        }
        watch = RoutineStore.shared.$saved.dropFirst().debounce(for: .milliseconds(400), scheduler: RunLoop.main)
            .sink { [weak self] _ in Task { @MainActor in self?.count() } }
        health = V2HealthBook.shared.objectWillChange.debounce(for: .milliseconds(700), scheduler: RunLoop.main)
            .sink { [weak self] _ in Task { @MainActor in if self?.tracks == true { self?.count() } } }
    }

    func of(_ year: Int) -> [YearGoal] { goals.filter { $0.year == year } }
    func hits(_ g: YearGoal) -> [String] { days[g.id] ?? [] }
    func state(_ g: YearGoal) -> YearRule.State { YearRule.state(g, hits(g), today: RTime.today()) }

    func put(_ g: YearGoal) {
        if let i = goals.firstIndex(where: { $0.id == g.id }) { goals[i] = g } else { goals.append(g) }
        write()
    }

    func remove(_ id: String) {
        goals.removeAll { $0.id == id }
        write()
    }

    func aim(_ key: String, _ text: String) {
        aims = YearRule.set(aims, key, text)
        write()
    }

    func carry(to year: Int) {
        for g in of(year - 1) where g.many || g.done.isEmpty {
            goals.append(YearGoal(year: year, text: g.text, many: g.many, target: g.target, source: g.source, at: g.at, by: g.by))
        }
        write()
    }

    private func write() {
        if !fake, let data = try? JSONEncoder().encode(YearKept(goals: goals, aims: aims)) { try? data.write(to: file, options: .atomic) }
        count()
    }

    func count() {
        guard !fake else { return }
        if tracks { V2HealthBook.shared.look() }
        var out: [String: [String]] = [:]
        for y in Set(goals.map(\.year)) {
            let f = facts(y)
            for g in of(y) { out[g.id] = YearRule.days(g, f) }
        }
        if out != days { days = out }
    }

    private func facts(_ year: Int) -> [String: YearFacts] {
        let asked = Set(of(year).filter(\.many).map(\.source)).subtracting([""])
        guard !asked.isEmpty else { return [:] }
        let plan = RoutineStore.shared, pre = String(year) + "-"
        var out: [String: YearFacts] = [:]
        if asked.contains("gym") {
            for d in GymBook.shared.workoutDays where d.hasPrefix(pre) { out[d, default: YearFacts()].gym = true }
        }
        let numbers = asked.filter { $0.hasPrefix(Self.track) }.compactMap(Self.number)
        if !numbers.isEmpty {
            let book = V2HealthBook.shared, today = RTime.today(), last = min(today, pre + "12-31")
            for d in last >= pre + "01-01" ? V2HealthDay.list(pre + "01-01", last) : [] {
                for n in numbers where !(d == today && book.isLimit(n)) {
                    if let v = book.value(n, d), book.met(n, v) { out[d, default: YearFacts()].did.insert(Self.track + n.rawValue) }
                }
            }
        }
        var told: [String: [String: RoutineAnswer]] = [:]
        for a in plan.saved.answers where !a.gone && a.day.hasPrefix(pre) {
            told[a.day, default: [:]][a.block] = a
            switch (a.block, a.choice) {
            case ("wake", "up"): out[a.day, default: YearFacts()].up = a.at
            case ("bed", "bed"): out[a.day, default: YearFacts()].bed = a.at
            case ("gym", "going"), ("gym", "done"): out[a.day, default: YearFacts()].gym = true
            default: break
            }
            if a.isInstead, a.items.contains(RoutineAnswer.workMark), !a.project.isEmpty {
                out[a.day, default: YearFacts()].did.insert("work:" + a.project)
            }
        }
        let own = asked.filter { $0.hasPrefix("own:") }, work = asked.contains { $0.hasPrefix("work:") }
        guard work || !own.isEmpty else { return out }
        for d in Set(told.keys).union(plan.saved.days.keys.filter { $0.hasPrefix(pre) }) {
            let said = told[d] ?? [:], data = plan.dayData(d), no = said.filter { RtDone.off($0.value) || $0.value.isInstead }
            let ran = Set((data.finished ?? [:]).keys).union((data.begun ?? [:]).keys)
            for id in ran.union(said.keys) {
                let key = id.components(separatedBy: ".")[0]
                if own.contains("own:" + key), no[key] == nil { out[d, default: YearFacts()].did.insert("own:" + key) }
            }
            guard work, !(ran.isEmpty && said.isEmpty) else { continue }
            for b in plan.blocks(d) where b.kind == "work" && no[b.key] == nil && (said[b.key] != nil || ran.contains(b.id)) {
                let project = said[b.key]?.project ?? ""
                out[d, default: YearFacts()].did.insert("work:" + (project.isEmpty ? b.project : project))
            }
        }
        return out
    }

    struct Source: Identifiable { let id: String; let name: String; var words = "" }

    private static func number(_ source: String) -> V2HealthGoal? { V2HealthGoal(rawValue: String(source.dropFirst(track.count))) }

    static let trackers: [Source] = {
        var out = [Source(id: "gym", name: "Gym", words: "Gym"), Source(id: "up", name: "Up by", words: "Up by"),
                   Source(id: "bed", name: "In bed by", words: "In bed by")]
        let health: [V2HealthGoal] = [.sleep, .water, .protein, .kcal, .steps]
        for n in health { out.append(Source(id: track + n.rawValue, name: n.name, words: n.name)) }
        return out
    }()

    static func routine(_ plan: RoutineStore, keep: String = "") -> [Source] {
        var out: [Source] = (plan.settings.extra ?? []).filter { $0.only.isEmpty }.map { Source(id: "own:" + $0.id, name: $0.name, words: $0.name) }
        out += plan.settings.projects.map { Source(id: "work:" + $0, name: $0, words: "Work on " + $0) }
        for b in plan.blocks(RTime.today()) where ["bath", "call", "wind"].contains(b.kind) && b.of.isEmpty {
            let name = RoutineStore.head(b.title)
            out.append(Source(id: "own:" + b.key, name: name, words: name))
        }
        if !keep.isEmpty, !(out + trackers).contains(where: { $0.id == keep }) {
            out.append(Source(id: keep, name: keep.hasPrefix("work:") ? String(keep.dropFirst(5)) : "An old activity"))
        }
        return out
    }

    static func says(_ g: YearGoal) -> String {
        switch g.source {
        case "": return g.many ? "Pick a tracker or an activity in Edit." : ""
        case "gym": return "Counts your gym days."
        case "up": return "Counts the days you're up by \(g.at)."
        case "bed": return "Counts the nights you're in bed by \(g.at)."
        default:
            if g.source.hasPrefix("work:") { return "Counts the days you worked on \(g.source.dropFirst(5))." }
            guard g.source.hasPrefix(track), let n = number(g.source) else { return "Counts the days you did it." }
            let book = V2HealthBook.shared
            guard let t = book.target(n), t > 0 else { return "Counts once you have a target for it in Health." }
            switch n {
            case .sleep: return "Counts the nights you sleep \(n.said(t))."
            case .kcal where book.isLimit(n): return "Counts the days you stay within \(n.said(t))."
            case .water, .protein: return "Counts the days you reach \(n.said(t)) of \(n.name.lowercased())."
            default: return "Counts the days you reach \(n.said(t))."
            }
        }
    }

    func show(_ g: [YearGoal], _ d: [String: [String]], _ a: [String: String] = [:]) {
        fake = true
        aims = a
        goals = g
        days = d
    }
}
