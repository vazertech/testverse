import SwiftUI

struct GymLift: Codable, Identifiable, Hashable {
    let id: String
    let title: String
    let muscle: String
    var also: [String]?
    var equip: String?
    var kind: String?
    var steps: [String]?
    var tips: [String]?
    var pic: String?

    var gear: String {
        switch equip ?? "" {
        case "body", "": return "Bodyweight"
        case "ball": return "Exercise ball"
        case "bar": return "Pull-up bar"
        default: return (equip ?? "").prefix(1).uppercased() + (equip ?? "").dropFirst()
        }
    }

    var muscleName: String { muscle.replacingOccurrences(of: "_", with: " ").capitalized }
}

enum GymLibrary {
    static let all: [GymLift] = {
        guard let got = Bundled.file("ios/gym_library.json"),
              let list = try? JSONDecoder().decode([GymLift].self, from: got.0) else { return [] }
        return list
    }()

    static let byID: [String: GymLift] = Dictionary(all.map { ($0.id, $0) }, uniquingKeysWith: { a, _ in a })

    static func art(_ lib: String) -> String { byID[lib]?.pic ?? lib }
}

struct GymSet: Codable, Hashable {
    var kg: Double
    var reps: Int
    var done: Date?
    var aim: Int?
}

struct GymEx: Codable, Identifiable, Hashable {
    var id = UUID().uuidString
    var lib: String
    var name: String
    var part: String
    var sets: [GymSet]
    var rest: Int
    var skipped = false
    var lo: Int?
    var hi: Int?
    var slot: String?
    var up: Double?
    var why: String?
    var tip: String?

    var doneSets: Int { sets.filter { $0.done != nil }.count }
    var finished: Bool { skipped || (!sets.isEmpty && doneSets == sets.count) }
    var volume: Double { sets.filter { $0.done != nil }.reduce(0) { $0 + $1.kg * Double($1.reps) } }
}

struct GymSync: Codable, Hashable {
    var plan: Int?
    var index: [String: Int] = [:]
    var sent: [String: Int] = [:]
    var out = false
    var done = false
    var note = ""
}

struct GymSession: Codable, Identifiable, Hashable {
    var id = UUID().uuidString
    var start: Date
    var end: Date?
    var parts: [String]
    var place: String
    var minutes: Int
    var intensity: String
    var exercises: [GymEx]
    var current = 0
    var sync = GymSync()
    var day: String?

    var doneSets: Int { exercises.reduce(0) { $0 + $1.doneSets } }
    var volume: Double { exercises.reduce(0) { $0 + $1.volume } }
    var lastMove: Date { exercises.flatMap { $0.sets.compactMap(\.done) }.max() ?? start }
    var mins: Int? {
        let m = Int(((end ?? lastMove).timeIntervalSince(start) / 60).rounded())
        return id.hasPrefix("moo") && m < 10 ? nil : max(1, m)
    }
    var trained: [String] { parts.filter { p in exercises.contains { $0.part == p && $0.doneSets > 0 } } }
    func next(after i: Int) -> Int? {
        let n = exercises.count
        guard n > 1 else { return nil }
        return (1..<n).map { (i + $0) % n }.first { !exercises[$0].finished }
    }
}

struct GymSaved: Codable {
    var sessions: [GymSession] = []
    var round: [String] = []
    var rounds = 1
    var routine: [String: [String]] = [:]
    var last: [String: GymSet] = [:]
    var best: [String: Double] = [:]
    var goal: GymGoal?
    var perWeek: Int?
    var targets: [String]?
    var minutes: Int?
    var pace: String?
    var byPart: Bool?
    var swaps: [String: String]?
    var older: [GymSession]?
}

struct GymPace: Identifiable, Hashable {
    let id: String
    let name: String
    let sets: Int
    let reps: Int
    let rest: Int

    static let all = [
        GymPace(id: "easy", name: "Easy", sets: 3, reps: 15, rest: 60),
        GymPace(id: "steady", name: "Steady", sets: 3, reps: 12, rest: 90),
        GymPace(id: "hard", name: "Hard", sets: 4, reps: 8, rest: 120),
        GymPace(id: "strength", name: "Strength", sets: 5, reps: 5, rest: 150),
        GymPace(id: "recovery", name: "Recovery", sets: 2, reps: 15, rest: 60),
    ]

    static func of(_ id: String) -> GymPace { all.first { $0.id == id } ?? all[1] }

    var lo: Int { reps > 6 ? reps - 2 : max(1, reps - 1) }
}

@MainActor
final class GymBook: ObservableObject {
    static let shared = GymBook()

    @Published private(set) var saved: GymSaved { didSet { kept = nil } }
    @Published private(set) var syncing = false

    private static let file: URL = {
        let dir = (try? FileManager.default.url(for: .applicationSupportDirectory, in: .userDomainMask, appropriateFor: nil, create: true))
            ?? FileManager.default.temporaryDirectory
        return dir.appendingPathComponent("gym.json")
    }()

    static let dayF: DateFormatter = {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd"
        return f
    }()

    private init() {
        let d = try? Data(contentsOf: Self.file)
        let dec = JSONDecoder()
        dec.dateDecodingStrategy = .secondsSince1970
        saved = d.flatMap { try? dec.decode(GymSaved.self, from: $0) } ?? GymSaved()
        closeStale()
    }

    #if targetEnvironment(simulator)
    func pretend(_ s: GymSaved) {
        saved = s
        pretending = true
    }
    private var pretending = false
    #else
    private let pretending = false
    #endif

    private func save() {
        guard !pretending else { return }
        let enc = JSONEncoder()
        enc.dateEncodingStrategy = .secondsSince1970
        if let d = try? enc.encode(saved) { try? d.write(to: Self.file, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication]) }
    }

    func change(_ f: (inout GymSaved) -> Void) {
        f(&saved)
        save()
        tellSoon()
        putLive()
    }

    private var telling = false
    private func tellSoon() {
        guard !telling else { return }
        telling = true
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: 400_000_000)
            self.telling = false
            TabState.shared.tellGymCard()
        }
    }

    var parts: [GymGroup] {
        guard let t = saved.targets, !t.isEmpty else { return GymStart.known }
        let mine = GymStart.known.filter { t.contains($0.id) }
        return mine.isEmpty ? GymStart.known : mine
    }

    func part(_ id: String) -> GymGroup? { parts.first { $0.id == id } }

    func lifts(_ part: String) -> [GymLift] {
        guard let g = self.part(part) ?? GymStart.known.first(where: { $0.id == part }) else { return [] }
        let staple = GymStart.staples[part] ?? []
        let mine = routine(part)
        func rank(_ l: GymLift) -> Int {
            if let i = mine.firstIndex(of: l.id) { return i }
            if let i = staple.firstIndex(of: l.id) { return 100 + i }
            return l.kind == "compound" ? 200 : 300
        }
        return GymLibrary.all.filter { g.muscles.contains($0.muscle) }
            .sorted { rank($0) != rank($1) ? rank($0) < rank($1) : $0.title < $1.title }
    }

    func routine(_ part: String) -> [String] {
        if let mine = saved.routine[part], !mine.isEmpty { return mine.filter { GymLibrary.byID[$0] != nil } }
        return Array((GymStart.staples[part] ?? []).filter { GymLibrary.byID[$0] != nil }.prefix(6))
    }

    func inRoutine(_ part: String, _ lib: String) -> Bool { routine(part).contains(lib) }

    func toggleRoutine(_ part: String, _ lib: String) {
        var r = routine(part)
        if let i = r.firstIndex(of: lib) { r.remove(at: i) } else { r.append(lib) }
        change { $0.routine[part] = r }
        Haptic.tap()
    }

    func moveRoutine(_ part: String, from: IndexSet, to: Int) {
        var r = routine(part)
        r.move(fromOffsets: from, toOffset: to)
        change { $0.routine[part] = r }
    }

    func lastTrained(_ part: String) -> Date? {
        let here = finished.filter { $0.trained.contains(part) }.map(\.start).max()
        let kept = GymStart.days().filter { $0.value.contains(part) }.keys.max().flatMap { Self.dayF.date(from: $0) }
        return [here, kept].compactMap { $0 }.max()
    }

    func inRound(_ part: String) -> Bool { saved.round.contains(part) }

    private func recent(_ part: String) -> Bool {
        guard let d = lastTrained(part) else { return false }
        return Date().timeIntervalSince(d) < 14 * 86_400
    }

    var openParts: [String] {
        let left = parts.map(\.id).filter { !inRound($0) }
        let fresh = left.filter { !recent($0) }
        return fresh.isEmpty ? left : fresh
    }

    func why(_ part: String) -> String {
        if openParts.contains(part) { return "" }
        if inRound(part) { return "Done this round" }
        return lastTrained(part).map { "Trained " + Self.ago($0) } ?? "Trained lately"
    }

    var nextPart: String? {
        openParts.min { (lastTrained($0) ?? .distantPast) < (lastTrained($1) ?? .distantPast) }
    }

    var roundDone: Int { parts.filter { inRound($0.id) }.count }

    static func ago(_ d: Date) -> String {
        let days = Calendar.current.dateComponents([.day], from: Calendar.current.startOfDay(for: d),
                                                   to: Calendar.current.startOfDay(for: Date())).day ?? 0
        switch days {
        case ..<1: return "today"
        case 1: return "yesterday"
        default: return "\(days) days ago"
        }
    }

    var workoutDays: Set<String> {
        var out = Set(finished.filter { $0.doneSets > 0 }.map { LifeDay.key($0.start) })
        for (day, groups) in GymStart.days() where !groups.isEmpty { out.insert(day) }
        return out
    }

    private var own: [GymSession] { saved.sessions.filter { $0.end != nil } }

    private var hers: [GymSession] {
        guard let older = saved.older, older.contains(where: { $0.day != nil }) else { return [] }
        let mine = Set(own.compactMap { s in s.day.map { LifeDay.key(s.start) + "|" + $0 } })
        return older.filter { s in s.day.map { !mine.contains(LifeDay.key(s.start) + "|" + $0) } ?? false }
    }

    var finished: [GymSession] { (own + hers).sorted { $0.start > $1.start } }

    var live: GymSession? { saved.sessions.last { $0.end == nil } }

    var doneToday: Bool { finished.contains { LifeDay.isToday($0.start) } }

    private var kept: (book: GymLoad.Book, last: [String: GymSet])?

    private var log: (book: GymLoad.Book, last: [String: GymSet]) {
        if let kept { return kept }
        var rows: [(day: Int, lib: String, sets: [GymLoad.S])] = []
        var last: [String: GymSet] = [:]
        let all = (own + (saved.older ?? [])).sorted { $0.start > $1.start }
        for s in all {
            let day = Self.dayNo(s.start)
            for e in s.exercises where e.doneSets > 0 {
                let sets = Self.done(e)
                rows.append((day: day, lib: e.lib, sets: sets))
                if last[e.lib] == nil && !Self.unweighed(e) {
                    let top = GymLoad.best(sets)
                    last[e.lib] = GymSet(kg: top.kg, reps: top.reps)
                }
            }
        }
        let got = (book: GymLoad.clean(rows) { Self.gear($0) }, last: last)
        kept = got
        return got
    }

    var loads: GymLoad.Book { log.book }

    static func done(_ e: GymEx) -> [GymLoad.S] {
        e.sets.filter { $0.done != nil }.map { GymLoad.S(kg: $0.kg, reps: $0.reps, at: $0.done?.timeIntervalSince1970) }
    }

    static func gear(_ lib: String) -> String { GymLibrary.byID[lib]?.equip ?? "" }

    static func unweighed(_ e: GymEx) -> Bool {
        GymLoad.loaded.contains(gear(e.lib)) && !e.sets.contains { $0.done != nil && $0.kg > 0 }
    }

    static func dayNo(_ d: Date = Date()) -> Int {
        let x = d.addingTimeInterval(-LifeDay.start)
        return Int(((x.timeIntervalSince1970 + Double(TimeZone.current.secondsFromGMT(for: x))) / 86_400).rounded(.down))
    }

    func aim(_ lib: String, sets: Int, lo: Int, hi: Int) -> GymLoad.Aim {
        GymLoad.aim(lib, sets: sets, lo: lo, hi: hi, book: loads, equip: Self.gear(lib), today: Self.dayNo(),
                    body: BodyStore.shared.current) { GymLibrary.byID[$0]?.title ?? "other lifts" }
    }

    func level(_ lib: String) -> Double {
        let mine = loads.logs[lib]?.prefix(3).map { GymLoad.level($0.sets) }.max() ?? 0
        return mine > 0 ? mine : GymLoad.guess(lib, loads.logs, today: Self.dayNo(), body: BodyStore.shared.current).level
    }

    func last(_ lib: String) -> GymSet? { log.last[lib] ?? saved.last[lib] }

    func best(_ lib: String) -> Double? { saved.best[lib] }

    func plan(parts picked: [String], minutes: Int, pace: GymPace) -> [GymEx] {
        plan(parts: picked, count: max(2, min(8, minutes / 15 + 1)), pace: pace)
    }

    func plan(parts picked: [String], count: Int, pace: GymPace) -> [GymEx] {
        GymPlan.inOrder(turns(picked, count: count, pace: pace))
    }

    func turns(_ picked: [String], count: Int, pace: GymPace) -> [GymEx] {
        var queues = picked.map { p in routine(p).isEmpty ? lifts(p).prefix(6).map(\.id) : routine(p) }
        var out: [GymEx] = []
        var used = Set<String>()
        var i = 0
        while out.count < count, queues.contains(where: { !$0.isEmpty }) {
            let k = i % max(1, queues.count)
            i += 1
            guard !queues[k].isEmpty else { continue }
            let lib = queues[k].removeFirst()
            guard !used.contains(lib), let l = GymLibrary.byID[lib] else { continue }
            used.insert(lib)
            out.append(exercise(l, part: picked[k], pace: pace))
        }
        return out
    }

    func exercise(_ l: GymLift, part: String, pace: GymPace) -> GymEx {
        var e = planned(l, part: part, sets: pace.sets, lo: pace.lo, hi: pace.reps, rest: pace.rest, slot: nil)
        if last(l.id) == nil && e.sets.allSatisfy({ $0.kg == 0 }) {
            e.sets = e.sets.map { _ in GymSet(kg: 0, reps: pace.reps, aim: pace.reps) }
        }
        return e
    }

    func seed(_ ex: Int) {
        guard let s = live, s.exercises.indices.contains(ex) else { return }
        let e = s.exercises[ex], hi = e.hi ?? e.sets.first?.reps ?? 12
        guard e.doneSets == 0, last(e.lib) == nil, e.sets.allSatisfy({ $0.kg == 0 }) else { return }
        let a = aim(e.lib, sets: e.sets.count, lo: e.lo ?? max(1, hi - 2), hi: hi)
        guard a.sets.count == e.sets.count, a.sets.contains(where: { $0.kg > 0 }) else { return }
        editLive { s in
            s.exercises[ex].sets = a.sets.map { GymSet(kg: $0.kg, reps: $0.reps, aim: $0.reps) }
            s.exercises[ex].why = a.why
        }
    }

    func start(parts picked: [String], minutes: Int, pace: GymPace, exercises: [GymEx], place: String, free: Bool = false,
               day: String? = nil) {
        guard live == nil, free || !exercises.isEmpty else { return }
        var s = GymSession(start: Date(), parts: picked, place: place, minutes: minutes, intensity: pace.id, exercises: exercises)
        s.day = day
        change { $0.sessions.append(s) }
        GymStart.settle("picked")
        Haptic.done()
    }

    private func editLive(_ f: (inout GymSession) -> Void) {
        guard let i = saved.sessions.lastIndex(where: { $0.end == nil }) else { return }
        change { f(&$0.sessions[i]) }
    }

    func go(to ex: Int) { editLive { s in s.current = max(0, min(ex, s.exercises.count - 1)) } }

    func setKg(_ ex: Int, _ set: Int, _ kg: Double) {
        guard let s = live, s.exercises.indices.contains(ex), s.exercises[ex].sets.indices.contains(set) else { return }
        let lib = s.exercises[ex].lib, now = max(0, (kg * 4).rounded() / 4)
        let today = Self.done(s.exercises[ex])
        let top = max(level(lib), today.isEmpty ? 0 : GymLoad.level(today))
        editLive { s in
            var e = s.exercises[ex]
            e.sets[set].kg = now
            if e.sets[set].done != nil {
                Self.follow(&e, set)
            } else {
                let rest = e.sets.indices.filter { $0 > set && e.sets[$0].done == nil }
                let kgs = GymLoad.climb(now, rest.count, reps: e.sets[set].reps, Self.gear(lib), top: top)
                for (k, w) in zip(rest, kgs) { e.sets[k].kg = w }
            }
            s.exercises[ex] = e
        }
    }

    private static func follow(_ e: inout GymEx, _ set: Int) {
        let d = e.sets[set]
        e.tip = nil
        guard d.done != nil, d.kg > 0, let meant = d.aim, !GymLoad.help.contains(e.lib) else { return }
        let to = e.sets.indices.filter { $0 > set && e.sets[$0].done == nil }
        guard let first = to.first else { return }
        let left = to.map { GymLoad.S(kg: e.sets[$0].kg, reps: e.sets[$0].aim ?? e.sets[$0].reps) }
        let new = GymLoad.after(GymLoad.S(kg: d.kg, reps: d.reps), meant: meant, left, lo: e.lo ?? meant, gear(e.lib))
        guard new != left else { return }
        if new[0].kg != e.sets[first].kg {
            e.tip = "\(GymLoad.said(d.kg, d.reps)) \(new[0].kg < e.sets[first].kg ? "fell short" : "went well"): \(GymLoad.num(new[0].kg)) kg now."
        }
        for (k, n) in zip(to, new) {
            e.sets[k].kg = n.kg
            e.sets[k].reps = n.reps
            e.sets[k].aim = n.reps
        }
    }

    func move(from: IndexSet, to: Int) {
        editLive { s in
            let on = s.exercises.indices.contains(s.current) ? s.exercises[s.current].id : nil
            s.exercises.move(fromOffsets: from, toOffset: to)
            if let on, let n = s.exercises.firstIndex(where: { $0.id == on }) { s.current = n }
        }
        Haptic.tap()
    }

    func tickNext() {
        guard let s = live, !s.exercises.isEmpty else { return }
        var i = min(max(0, s.current), s.exercises.count - 1)
        if s.exercises[i].finished {
            guard let n = s.next(after: i) else { return }
            go(to: n)
            i = n
        }
        if let k = live?.exercises[i].sets.firstIndex(where: { $0.done == nil }) { tick(i, k) }
        if let n = live, n.exercises.indices.contains(i), n.exercises[i].finished, let next = n.next(after: i) { go(to: next) }
    }

    private var shown: Data?

    func putLive(start: Bool = false) {
        guard !pretending else { return }
        let d = UserDefaults.standard
        guard let s = live, let now = Self.now(s), let raw = try? JSONEncoder().encode(now) else {
            guard d.bool(forKey: "gym.live.on") else { return }
            d.set(false, forKey: "gym.live.on")
            d.removeObject(forKey: "gym.live.now")
            shown = nil
            LiveTimer.show("gym", start: false)
            RoutineStore.shared.live()
            return
        }
        let was = d.bool(forKey: "gym.live.on")
        guard start || !was || raw != shown else { return }
        shown = raw
        d.set(raw, forKey: "gym.live.now")
        d.set(true, forKey: "gym.live.on")
        if !was { LiveTimer.show("rest", start: false) }
        if !was {
            d.removeObject(forKey: LiveTimer.dayShown)
            LiveTimer.show("day", start: false)
        }
        LiveTimer.show("gym", start: start || !was)
    }

    static func now(_ s: GymSession) -> GymNow? {
        guard !s.exercises.isEmpty else { return nil }
        let c = min(max(0, s.current), s.exercises.count - 1)
        guard let i = s.exercises[c].finished ? s.next(after: c) : c else {
            return GymNow(ex: "Every set done", set: "\(s.doneSets) sets", load: "", next: "Open the app to finish the workout",
                          pos: "Workout", all: true)
        }
        func load(_ st: GymSet) -> String { st.kg > 0 ? "\(GymText.kg(st.kg)) kg × \(st.reps)" : "\(st.reps) reps" }
        let e = s.exercises[i]
        let k = e.sets.firstIndex { $0.done == nil } ?? 0
        let then: String
        if let k2 = e.sets.indices.first(where: { $0 > k && e.sets[$0].done == nil }) {
            then = "Then " + load(e.sets[k2])
        } else if let n = s.next(after: i) {
            then = "Then " + s.exercises[n].name
        } else {
            then = "Last set of the workout"
        }
        return GymNow(ex: e.name, set: "Set \(k + 1) of \(e.sets.count)", load: e.sets.indices.contains(k) ? load(e.sets[k]) : "",
                      next: then, pos: "Exercise \(i + 1) of \(s.exercises.count)", all: false)
    }

    func setReps(_ ex: Int, _ set: Int, _ reps: Int) {
        editLive { s in
            guard s.exercises.indices.contains(ex), s.exercises[ex].sets.indices.contains(set) else { return }
            let was = s.exercises[ex].sets[set].reps
            let now = max(1, min(100, reps))
            s.exercises[ex].sets[set].reps = now
            if s.exercises[ex].sets[set].done != nil && s.exercises[ex].sets[set].aim != nil {
                var e = s.exercises[ex]
                Self.follow(&e, set)
                s.exercises[ex] = e
                return
            }
            for k in s.exercises[ex].sets.indices where k > set {
                if s.exercises[ex].sets[k].done == nil && s.exercises[ex].sets[k].reps == was { s.exercises[ex].sets[k].reps = now }
            }
        }
    }

    func tick(_ ex: Int, _ set: Int) {
        var rest = 0
        editLive { s in
            guard s.exercises.indices.contains(ex), s.exercises[ex].sets.indices.contains(set) else { return }
            var e = s.exercises[ex]
            if e.sets[set].done != nil {
                e.sets[set].done = nil
                e.tip = nil
            } else {
                e.sets[set].done = Date()
                Self.follow(&e, set)
                rest = e.doneSets < e.sets.count ? e.rest : 0
            }
            e.skipped = false
            s.exercises[ex] = e
        }
        guard let s = live, s.exercises.indices.contains(ex) else { return }
        let e = s.exercises[ex]
        if e.sets.indices.contains(set), e.sets[set].done != nil {
            let top = GymLoad.best(Self.done(e))
            change { $0.last[e.lib] = GymSet(kg: top.kg, reps: top.reps) }
            Haptic.bump()
            if rest > 0 && GymRest.auto { GymRest.start(Double(rest)) } else { GymRest.stop() }
        }
    }

    func addSet(_ ex: Int) {
        editLive { s in
            guard s.exercises.indices.contains(ex) else { return }
            let l = s.exercises[ex].sets.last ?? GymSet(kg: 0, reps: 10, done: nil)
            s.exercises[ex].sets.append(GymSet(kg: l.kg, reps: l.reps, aim: l.aim))
        }
    }

    func removeSet(_ ex: Int, _ set: Int) {
        editLive { s in
            guard s.exercises.indices.contains(ex), s.exercises[ex].sets.indices.contains(set),
                  s.exercises[ex].sets[set].done == nil, s.exercises[ex].sets.count > 1 else { return }
            s.exercises[ex].sets.remove(at: set)
        }
    }

    func fill(_ ex: Int, kg: Double, reps: Int? = nil) {
        editLive { s in
            guard s.exercises.indices.contains(ex) else { return }
            for k in s.exercises[ex].sets.indices where s.exercises[ex].sets[k].done == nil {
                s.exercises[ex].sets[k].kg = max(0, (kg * 4).rounded() / 4)
                if let reps {
                    s.exercises[ex].sets[k].reps = max(1, min(100, reps))
                    s.exercises[ex].sets[k].aim = max(1, min(100, reps))
                }
            }
            s.exercises[ex].why = nil
            s.exercises[ex].tip = nil
        }
        Haptic.tap()
    }

    func setGoal(_ g: GymGoal) { change { $0.goal = g } }
    func setPerWeek(_ n: Int) { change { $0.perWeek = max(1, min(7, n)) } }
    func setTargets(_ ids: [String]) { change { $0.targets = ids.isEmpty ? nil : ids } }
    func setDefaults(minutes: Int, pace: String) { change { $0.minutes = minutes; $0.pace = pace } }
    func replaceRoutine(_ part: String, _ libs: [String]) { change { $0.routine[part] = libs } }

    func dropSet(_ ex: Int) {
        editLive { s in
            guard s.exercises.indices.contains(ex), let l = s.exercises[ex].sets.last, l.done == nil,
                  s.exercises[ex].sets.count > 1 else { return }
            s.exercises[ex].sets.removeLast()
        }
    }

    func skip(_ ex: Int) {
        editLive { s in
            guard s.exercises.indices.contains(ex) else { return }
            s.exercises[ex].skipped = true
            if let n = s.exercises.indices.first(where: { $0 > ex && !s.exercises[$0].finished }) { s.current = n }
        }
        GymRest.stop()
    }

    func swap(_ ex: Int, to l: GymLift) {
        editLive { s in
            guard s.exercises.indices.contains(ex), s.exercises[ex].doneSets == 0 else { return }
            var n = other(s.exercises[ex], l, pace: GymPace.of(s.intensity))
            n.id = s.exercises[ex].id
            s.exercises[ex] = n
        }
        Haptic.tap()
    }

    func add(_ l: GymLift, part: String) {
        editLive { s in
            guard !s.exercises.contains(where: { $0.lib == l.id }), s.exercises.count < GymStart.exMax else { return }
            let e = exercise(l, part: part, pace: GymPace.of(s.intensity))
            if GymPlan.day(s.day) != nil, s.exercises.indices.contains(s.current) {
                let at = GymPlan.place(part, in: s.exercises), busy = !s.exercises[s.current].finished
                s.exercises.insert(e, at: at)
                s.current = busy ? (at <= s.current ? s.current + 1 : s.current) : at
            } else {
                s.exercises.append(e)
                s.current = s.exercises.count - 1
            }
            if !s.parts.contains(part) { s.parts.append(part) }
        }
    }

    func finish(at end: Date = Date()) {
        guard let s = live else { return }
        GymRest.stop()
        if s.doneSets == 0 {
            discard()
            return
        }
        let all = parts.map(\.id)
        change { saved in
            guard let i = saved.sessions.lastIndex(where: { $0.end == nil }) else { return }
            saved.sessions[i].end = end
            for p in s.trained where !saved.round.contains(p) { saved.round.append(p) }
            if all.allSatisfy({ saved.round.contains($0) }) {
                saved.round = []
                saved.rounds += 1
            }
            for e in s.exercises {
                for st in e.sets where st.done != nil && st.kg > (saved.best[e.lib] ?? 0) { saved.best[e.lib] = st.kg }
            }
        }
        GymStart.remember(s.trained, Dictionary(uniqueKeysWithValues: s.trained.map { p in
            (p, s.exercises.filter { $0.part == p && $0.doneSets > 0 }.map(\.lib)) }))
        Haptic.done()
        Task { await sync() }
    }

    func discard() {
        GymRest.stop()
        change { $0.sessions.removeAll { $0.end == nil } }
    }

    func closeStale() {
        guard let s = live, Date().timeIntervalSince(s.lastMove) > 4 * 3600 else { return }
        finish(at: s.lastMove)
    }

    func sync() async {
        let link = MooLink.shared
        guard !syncing, link.paired, link.on else { return }
        syncing = true
        defer { syncing = false }
        var there = true
        for id in saved.sessions.filter({ $0.end != nil && !$0.sync.done }).map(\.id) {
            guard await send(id) else {
                there = false
                break
            }
        }
        if there { await takeIn() }
        NotificationCenter.default.post(name: .mooGym, object: nil)
    }

    private var taken = Date.distantPast

    private func takeIn() async {
        guard Date().timeIntervalSince(taken) > 3600, let got = await MooLink.shared.getJSON("/api/gym/history"),
              let rows = got["sessions"] as? [[String: Any]] else { return }
        taken = Date()
        let old = Self.read(rows, but: Set(saved.sessions.compactMap { $0.sync.plan }))
        if old != (saved.older ?? []) { change { $0.older = old.isEmpty ? nil : old } }
    }

    static func read(_ rows: [[String: Any]], but mine: Set<Int>) -> [GymSession] {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd HH:mm:ss"
        var old: [GymSession] = []
        for r in rows {
            guard let plan = r["plan_id"] as? Int, !mine.contains(plan), let day = r["day"] as? String,
                  let noon = f.date(from: day + " 12:00:00"), let sets = r["sets"] as? [[String: Any]] else { continue }
            let called = r["name"] as? String ?? "", of = GymPlan.days.first { $0.name == called }
            var list: [GymEx] = []
            for x in sets {
                guard let lib = x["lib"] as? String, !lib.isEmpty, let reps = x["reps"] as? Int else { continue }
                let at = (x["at"] as? String).flatMap { f.date(from: $0) } ?? noon
                let one = GymSet(kg: (x["kg"] as? NSNumber)?.doubleValue ?? 0, reps: reps, done: at)
                if let i = list.firstIndex(where: { $0.lib == lib }) {
                    list[i].sets.append(one)
                } else {
                    let said = x["name"] as? String ?? ""
                    list.append(GymEx(id: lib, lib: lib, name: GymLibrary.byID[lib]?.title ?? said, part: part(of, lib, said), sets: [one], rest: 0))
                }
            }
            guard !list.isEmpty else { continue }
            let times: [Date] = list.flatMap { $0.sets.compactMap(\.done) }.filter { LifeDay.key($0) == day }
            var parts: [String] = []
            for e in list where !e.part.isEmpty && !parts.contains(e.part) { parts.append(e.part) }
            var s = GymSession(id: "moo\(plan)", start: times.min() ?? noon, end: times.max() ?? noon, parts: parts, place: "", minutes: 0,
                               intensity: "steady", exercises: list)
            s.sync.plan = plan
            s.sync.done = true
            s.day = of?.id
            old.append(s)
        }
        return old
    }

    private static func part(_ day: GymDay?, _ lib: String, _ said: String) -> String {
        if let slot = day?.slots.first(where: { $0.lib == lib || $0.her == said.lowercased() }) { return slot.part }
        guard let muscle = GymLibrary.byID[lib]?.muscle else { return "" }
        return GymStart.known.first { $0.muscles.contains(muscle) }?.id ?? ""
    }

    private func put(_ id: String, _ f: (inout GymSync) -> Void) {
        guard let i = saved.sessions.firstIndex(where: { $0.id == id }) else { return }
        change { f(&$0.sessions[i].sync) }
    }

    private func gone(_ id: String, _ why: String) {
        put(id) { $0.done = true; $0.note = why.isEmpty ? "Moo didn't take it" : why }
    }

    private func send(_ id: String) async -> Bool {
        let link = MooLink.shared
        guard var s = saved.sessions.first(where: { $0.id == id }), let end = s.end else { return true }
        if s.sync.plan == nil {
            let open: [String: Any] = ["mode": "free", "name": names(s.trained.isEmpty ? s.parts : s.trained), "at": GymStart.stamp(s.start)]
            var r = await link.postJSON("/api/gym/in", s.day.map { ["mode": "part", "slot": $0, "at": GymStart.stamp(s.start)] } ?? open)
            if s.day != nil && r.code == 400 { r = await link.postJSON("/api/gym/in", open) }
            if r.code == 0 { return false }
            guard r.code == 200, let ses = r.json?["session"] as? [String: Any], let plan = ses["id"] as? Int else {
                gone(id, r.why)
                return true
            }
            let hers = (ses["exercises"] as? [[String: Any]] ?? []).map { ($0["name"] as? String ?? "").lowercased() }
            var index: [String: Int] = [:]
            if let d = GymPlan.day(s.day), ses["slot"] as? String == d.id {
                for p in d.slots {
                    if let i = hers.firstIndex(of: p.her), let e = s.exercises.first(where: { $0.slot == p.id && $0.lib == p.lib }) { index[e.id] = i }
                }
            }
            put(id) { $0.plan = plan; $0.index = index }
            s.sync.plan = plan
            s.sync.index = index
        }
        guard let plan = s.sync.plan else { return true }
        for e in s.exercises where e.doneSets > 0 && s.sync.index[e.id] == nil {
            let r = await link.postJSON("/api/gym/add", ["plan_id": plan, "lib": GymLibrary.art(e.lib), "name": e.name, "at": GymStart.stamp(s.start)])
            if r.code == 0 { return false }
            guard r.code == 200, let got = r.json?["added"] as? Int else {
                gone(id, r.why)
                return true
            }
            put(id) { $0.index[e.id] = got }
            s.sync.index[e.id] = got
        }
        for e in s.exercises where e.doneSets > 0 {
            guard let place = s.sync.index[e.id] else { continue }
            let done = e.sets.filter { $0.done != nil }
            var sent = s.sync.sent[e.id] ?? 0
            while sent < done.count {
                let st = done[sent]
                var body: [String: Any] = ["plan_id": plan, "ex": place, "reps": st.reps, "at": GymStart.stamp(st.done ?? end)]
                if st.kg > 0 { body["kg"] = st.kg }
                let r = await link.postJSON("/api/gym/set", body)
                if r.code == 0 { return false }
                sent += 1
                put(id) { $0.sent[e.id] = sent }
            }
        }
        if !s.sync.out {
            let r = await link.postJSON("/api/gym/out", ["at": GymStart.stamp(end)])
            if r.code == 0 { return false }
            put(id) { $0.out = true }
        }
        put(id) { $0.done = true; $0.note = "" }
        return true
    }

    var waiting: Int { saved.sessions.filter { $0.end != nil && !$0.sync.done }.count }
}
