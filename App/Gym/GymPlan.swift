import SwiftUI

struct GymSlot: Identifiable, Hashable {
    let id: String
    let part: String
    let lib: String
    let her: String
    let sets: Int
    let lo: Int
    let hi: Int
    let rest: Int
}

struct GymDay: Identifiable, Hashable {
    let id: String
    let name: String
    let short: String
    let minutes: Int
    let slots: [GymSlot]

    var sets: Int { slots.reduce(0) { $0 + $1.sets } }
}

enum GymPlan {
    static let days = [
        day("full_a", "Full body A", "A", 60, [
            ("legs", "0122", "squat", 4, 8, 10, 150), ("chest", "0042", "bench press", 4, 8, 10, 150),
            ("back", "0025", "seated row", 3, 10, 12, 90), ("shoulders", "k01", "dumbbell shoulder press", 3, 10, 10, 90),
            ("biceps", "0211", "barbell curl", 3, 12, 12, 60), ("triceps", "0198", "overhead triceps extension", 3, 12, 12, 60)]),
        day("full_b", "Full body B", "B", 70, [
            ("legs", "0118", "romanian deadlift", 4, 8, 10, 150), ("back", "k09", "pull-ups or lat pulldown", 4, 8, 12, 120),
            ("chest", "0080", "incline dumbbell press", 3, 10, 10, 90), ("legs", "0127", "leg press", 3, 10, 12, 120),
            ("shoulders", "0018", "lateral raises", 3, 12, 15, 60), ("triceps", "0205", "triceps pushdown", 3, 12, 12, 60),
            ("biceps", "0227", "hammer curl", 3, 12, 12, 60)]),
    ]

    private static func day(_ id: String, _ name: String, _ short: String, _ minutes: Int,
                            _ s: [(String, String, String, Int, Int, Int, Int)]) -> GymDay {
        GymDay(id: id, name: name, short: short, minutes: minutes, slots: s.enumerated().map { i, x in
            GymSlot(id: "\(id).\(i)", part: x.0, lib: x.1, her: x.2, sets: x.3, lo: x.4, hi: x.5, rest: x.6)
        })
    }

    static func day(_ id: String?) -> GymDay? { days.first { $0.id == id } }
    static func slot(_ id: String?) -> GymSlot? { days.flatMap(\.slots).first { $0.id == id } }

    private static let alikes: [[String]] = [
        ["0122", "0127", "0123", "0124", "k12", "k14", "0138", "0130"],
        ["0118", "0117", "0119", "k13", "0120"],
        ["0042", "0055", "k08", "0078", "0054", "0077"],
        ["0080", "0043", "0081", "0059"],
        ["0025", "k10", "0029", "0026"],
        ["k09", "0087", "k11", "0096", "0093"],
        ["k01", "k02", "k04", "k03", "0004", "0038"],
        ["0018", "k06", "k05", "0017", "0015"],
        ["0211", "0226", "0224", "0212", "0239", "0236"],
        ["0227", "0216", "0221", "0213"],
        ["0198", "0192", "0201", "0191"],
        ["0205", "0206", "0207", "0189", "0210", "0204"],
    ]

    static func alike(_ lib: String) -> [String] { alikes.first { $0.contains(lib) } ?? [] }

    static func muscles(_ lib: String) -> Set<String> {
        Set((alike(lib) + [lib]).compactMap { GymLibrary.byID[$0]?.muscle })
    }

    static func place(_ part: String, in list: [GymEx]) -> Int {
        list.lastIndex { $0.part == part }.map { $0 + 1 } ?? list.count
    }

    private static let order = ["legs", "back", "chest", "shoulders", "biceps", "triceps", "abs"]

    static func inOrder(_ list: [GymEx]) -> [GymEx] {
        let rank = { (e: GymEx) -> Int in order.firstIndex(of: e.part) ?? order.count }
        return list.enumerated().sorted { a, b in
            let x = rank(a.element), y = rank(b.element)
            return x == y ? a.offset < b.offset : x < y
        }.map(\.element)
    }

    static func weekly(_ part: String) -> Int {
        let two = days.flatMap(\.slots).filter { $0.part == part }.reduce(0) { $0 + $1.sets }
        return Int((Double(two) * 1.5).rounded(.down))
    }

    static func next(_ was: [GymSet], sets n: Int, lo: Int, hi: Int, big: Bool, first: GymSet) -> (sets: [GymSet], up: Double) {
        guard !was.isEmpty else { return (Array(repeating: first, count: n), 0) }
        let all = was.count >= n && was.allSatisfy { $0.reps >= hi }
        let top = was.map(\.kg).max() ?? 0
        let up: Double = all && top > 0 ? (big ? 5 : top < 10 ? 1 : 2.5) : 0
        let out = (0..<n).map { i -> GymSet in
            let w = was[min(i, was.count - 1)]
            return GymSet(kg: w.kg + (w.kg > 0 ? up : 0), reps: up > 0 ? lo : max(lo, min(hi, w.reps + 1)), done: nil)
        }
        return (out, up)
    }

    static func range(_ lo: Int, _ hi: Int) -> String { lo == hi ? "\(hi)" : "\(lo)–\(hi)" }
}

extension GymBook {
    var onPlan: Bool { saved.byPart != true }

    func setPlan(_ on: Bool) { change { $0.byPart = on ? nil : true } }

    var nextDay: GymDay {
        guard let was = finished.first(where: { GymPlan.day($0.day) != nil })?.day,
              let i = GymPlan.days.firstIndex(where: { $0.id == was }) else { return GymPlan.days[0] }
        return GymPlan.days[(i + 1) % GymPlan.days.count]
    }

    func lib(_ s: GymSlot) -> String {
        if let mine = saved.swaps?[s.id], GymLibrary.byID[mine] != nil { return mine }
        return s.lib
    }

    func swapPlan(_ s: GymSlot, to lib: String) {
        change {
            var w = $0.swaps ?? [:]
            w[s.id] = lib == s.lib ? nil : lib
            $0.swaps = w.isEmpty ? nil : w
        }
        Haptic.tap()
    }

    func lastSets(_ lib: String) -> [GymSet] {
        for s in finished {
            if let e = s.exercises.first(where: { $0.lib == lib && $0.doneSets > 0 }) { return e.sets.filter { $0.done != nil } }
        }
        return []
    }

    func planned(_ l: GymLift, part: String, sets: Int, lo: Int, hi: Int, rest: Int, slot: String?) -> GymEx {
        let first = GymSet(kg: last(l.id)?.kg ?? Self.startKg(l, reps: hi, body: BodyStore.shared.current), reps: lo, done: nil)
        let big = l.kind == "compound" && l.equip != "dumbbell" && ["quads", "glutes", "hamstrings", "lower_back"].contains(l.muscle)
        let n = GymPlan.next(lastSets(l.id), sets: sets, lo: lo, hi: hi, big: big, first: first)
        var e = GymEx(lib: l.id, name: l.title, part: part, sets: n.sets, rest: rest)
        e.lo = lo
        e.hi = hi
        e.slot = slot
        e.up = n.up > 0 ? n.up : nil
        return e
    }

    func planned(_ d: GymDay) -> [GymEx] {
        d.slots.compactMap { s in
            GymLibrary.byID[lib(s)].map { planned($0, part: s.part, sets: s.sets, lo: s.lo, hi: s.hi, rest: s.rest, slot: s.id) }
        }
    }

    func other(_ e: GymEx, _ l: GymLift, pace: GymPace) -> GymEx {
        guard let lo = e.lo, let hi = e.hi else { return exercise(l, part: e.part, pace: pace) }
        return planned(l, part: e.part, sets: e.sets.count, lo: lo, hi: hi, rest: e.rest, slot: e.slot)
    }

    func ahead(_ n: Int = 3) -> [(when: String, day: GymDay)] {
        let store = RoutineStore.shared, today = RTime.today()
        var out: [(when: String, day: GymDay)] = []
        var i = GymPlan.days.firstIndex(of: nextDay) ?? 0
        for k in (doneToday ? 1 : 0)..<15 where out.count < n {
            let d = RTime.add(today, k)
            guard let b = store.blocks(d).first(where: { $0.id == "gym" }), !store.isOff(b, d), k > 0 || RTime.nowRel() < b.end else { continue }
            let name = k == 0 ? "Today" : k == 1 ? "Tomorrow" : RTime.date(d).map { Self.shortF.string(from: $0) } ?? d
            out.append((name + " " + b.at, GymPlan.days[i % GymPlan.days.count]))
            i += 1
        }
        return out
    }

    func title(_ s: GymSession) -> String {
        GymPlan.day(s.day)?.name ?? names(s.trained.isEmpty ? s.parts : s.trained)
    }
}

extension GymText {
    static func keeps(_ e: GymEx) -> String? {
        guard let lo = e.lo, let hi = e.hi else { return nil }
        return "Keeps \(e.sets.count) × \(GymPlan.range(lo, hi)) and its place, for today."
    }

    static func goal(_ e: GymEx) -> String {
        guard let lo = e.lo, let hi = e.hi else { return "\(e.sets.count) × \(e.sets.first?.reps ?? 0)" }
        var t = "\(e.sets.count) × " + GymPlan.range(lo, hi)
        if let k = e.sets.first?.kg, k > 0 { t += " · " + kg(k) + " kg" }
        if let up = e.up { t += ", up " + kg(up) }
        return t
    }
}

struct GymPartLabel: View {
    let part: String
    @ObservedObject private var book = GymBook.shared

    var body: some View {
        Text(book.partName(part)).font(.system(size: 12.5, weight: .semibold)).foregroundStyle(GymLook.acc).lineLimit(1)
    }
}

struct GymPlanView: View {
    var start = ""
    @ObservedObject private var book = GymBook.shared
    @ObservedObject private var look = Look.shared
    @State private var shown = ""
    @State private var learn: GymLearn?
    @State private var swap: GymSlot?

    private var day: GymDay { GymPlan.day(shown) ?? GymPlan.day(start) ?? book.nextDay }

    var body: some View {
        ScrollView {
            VStack(spacing: 10) {
                head
                session
                GymHeading(text: "How to do it")
                how
                GymHeading(text: "Why this plan")
                why
                Button { book.setPlan(!book.onPlan); Haptic.tap() } label: {
                    Text(book.onPlan ? "Pick body parts myself instead" : "Follow this plan")
                        .font(.system(size: 16, weight: .semibold)).foregroundStyle(GymLook.acc)
                        .frame(maxWidth: .infinity, minHeight: 50)
                        .background(Capsule().fill(GymLook.tint))
                }
                .buttonStyle(.plain)
                .padding(.top, 8)
            }
            .padding(.horizontal, 12)
            .padding(.top, 12)
            .padding(.bottom, 28)
        }
        .background(GymLook.page)
        .navigationTitle("Your gym plan")
        .navigationBarTitleDisplayMode(.inline)
        .toolbar(.visible, for: .navigationBar)
        .blackBar()
        .fullScreenCover(item: $learn) { GymLearnView(learn: $0) }
        .sheet(item: $swap) { s in
            GymPickSheet(title: "Swap", part: s.part, muscle: GymLibrary.byID[s.lib]?.muscle,
                         skip: Set(day.slots.map { book.lib($0) }), like: s.lib, slot: s,
                         note: "Keeps \(s.sets) × \(GymPlan.range(s.lo, s.hi)) and its place, from now on.") { l, _ in
                book.swapPlan(s, to: l.id)
            }
        }
    }

    private var head: some View {
        VStack(alignment: .leading, spacing: 0) {
            Text("Full body, three days a week").font(.system(size: 22, weight: .semibold)).kerning(-0.3)
            Text("A and B take turns. Legs, chest, back, shoulders and arms every time, so no muscle waits a week.")
                .font(.system(size: 15)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true).padding(.top, 5)
            let next = book.ahead()
            if !next.isEmpty {
                HStack(spacing: 8) {
                    ForEach(Array(next.enumerated()), id: \.offset) { i, n in
                        VStack(alignment: .leading, spacing: 2) {
                            Text(n.when).font(.system(size: 13)).monospacedDigit().foregroundStyle(i == 0 ? GymLook.acc : Color.secondary)
                                .lineLimit(1).minimumScaleFactor(0.75)
                            Text(n.day.short).font(.system(size: 22, weight: .semibold))
                        }
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .padding(.horizontal, 12).padding(.vertical, 10)
                        .background(RoundedRectangle(cornerRadius: 14, style: .continuous).fill(i == 0 ? GymLook.tint : GymLook.well))
                        .accessibilityElement(children: .ignore)
                        .accessibilityLabel(n.when + ", " + n.day.name)
                    }
                }
                .padding(.top, 14)
            }
        }
        .gymCard()
    }

    private var session: some View {
        let d = day, list = book.planned(d)
        return VStack(alignment: .leading, spacing: 0) {
            HStack(spacing: 8) {
                ForEach(GymPlan.days) { x in
                    Button { shown = x.id; Haptic.tap() } label: { GymChip(text: x.name, on: x.id == d.id) }.buttonStyle(.plain)
                }
            }
            .padding(.top, 4)
            Text("\(list.count) exercises, \(d.sets) sets, about \(d.minutes) min")
                .font(.system(size: 14)).foregroundStyle(.secondary).padding(.top, 12).padding(.bottom, 4)
            ForEach(Array(list.enumerated()), id: \.offset) { i, e in
                if i > 0 { Rectangle().fill(GymLook.rule).frame(height: 1).padding(.leading, 66) }
                HStack(spacing: 8) {
                    Button {
                        learn = GymLearn(title: d.name, note: "Your plan",
                                         items: list.map { GymLearnItem(lib: $0.lib, part: $0.part, goal: $0) }, start: i)
                    } label: {
                        HStack(spacing: 12) {
                            GymThumb(lib: e.lib, size: 54)
                            VStack(alignment: .leading, spacing: 2) {
                                GymPartLabel(part: e.part)
                                Text(e.name).font(.system(size: 16, weight: .medium)).lineLimit(2).multilineTextAlignment(.leading)
                                    .foregroundStyle(Color.primary)
                                Text(GymText.goal(e)).font(.system(size: 14)).monospacedDigit().foregroundStyle(.secondary).lineLimit(1)
                            }
                            Spacer(minLength: 4)
                        }
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    Button { swap = GymPlan.slot(e.slot) } label: {
                        Image(systemName: "arrow.left.arrow.right").font(.system(size: 15, weight: .semibold))
                            .foregroundStyle(Color.secondary.opacity(0.7)).frame(width: 44, height: 44).contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("Swap " + e.name)
                }
                .padding(.vertical, 6)
                .contextMenu {
                    if let s = GymPlan.slot(e.slot), e.lib != s.lib {
                        Button { book.swapPlan(s, to: s.lib) } label: {
                            Label("Back to " + (GymLibrary.byID[s.lib]?.title ?? "the plan's"), systemImage: "arrow.uturn.backward")
                        }
                    }
                }
            }
        }
        .gymCard()
    }

    private var how: some View {
        VStack(alignment: .leading, spacing: 14) {
            step("1", "Warm up", "5 minutes, then two light sets of the first lift.")
            step("2", "Make the sets hard", "Stop when you have 1 to 3 reps left in you.")
            step("3", "Add weight", "Reach the top number on every set and the next time starts heavier by itself.")
            step("4", "Rest", "2 minutes or more on the first two lifts, about a minute on the arms.")
            step("5", "Keep the order", "Big lifts while you're fresh, arms last. A swap trains the same muscle, so it fits in.")
        }
        .gymCard()
    }

    private func step(_ n: String, _ title: String, _ text: String) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 12) {
            Text(n).font(.system(size: 16, weight: .semibold)).monospacedDigit().foregroundStyle(GymLook.acc).frame(width: 14)
            VStack(alignment: .leading, spacing: 2) {
                Text(title).font(.system(size: 16, weight: .semibold))
                Text(text).font(.system(size: 15)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
        }
    }

    private var why: some View {
        VStack(alignment: .leading, spacing: 14) {
            Text("Growth follows the hard sets each muscle gets in a week. About 10, over at least two days, is a good target.")
                .font(.system(size: 15)).fixedSize(horizontal: false, vertical: true)
            VStack(spacing: 9) {
                ForEach(["chest", "back", "legs", "shoulders", "biceps", "triceps"], id: \.self) { p in
                    let n = GymPlan.weekly(p)
                    HStack(spacing: 12) {
                        Text(book.partName(p)).font(.system(size: 15)).frame(width: 84, alignment: .leading)
                        GymBar(value: min(1, Double(n) / 22))
                        Text("\(n) sets").font(.system(size: 14)).monospacedDigit().foregroundStyle(.secondary).frame(width: 56, alignment: .trailing)
                    }
                    .accessibilityElement(children: .combine)
                }
            }
            Text("Presses work the shoulders and triceps too, rows the biceps, so those get more than their own sets.")
                .font(.system(size: 14)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            Text("A split with the same weekly sets grows as much. Full body suits three days: miss one and nothing goes untrained.")
                .font(.system(size: 15)).fixedSize(horizontal: false, vertical: true)
            Text("It only adds muscle if you eat for it: your meal plan's calories, and about 1.6 g of protein per kg of body weight a day.")
                .font(.system(size: 15)).fixedSize(horizontal: false, vertical: true)
            DisclosureGroup {
                VStack(alignment: .leading, spacing: 8) {
                    ForEach(Self.sources, id: \.self) { s in
                        Text(s).font(.system(size: 13.5)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                    }
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(.top, 10)
            } label: { Text("The studies").font(.system(size: 15, weight: .semibold)) }
            .tint(Color.secondary)
        }
        .gymCard()
    }

    private static let sources = [
        "Schoenfeld and others, 2016, Sports Medicine: training a muscle twice a week grew more than once.",
        "Schoenfeld and others, 2017, Journal of Sports Sciences: more weekly sets, more growth, 10 or more best.",
        "Ramos-Campo and others, 2024, Journal of Strength and Conditioning Research: full body and split are equal when the sets are.",
        "Refalo and others, 2023, Sports Medicine: stopping just short of failure grows about as much as going all the way.",
        "Morton and others, 2018, British Journal of Sports Medicine: protein helps up to about 1.6 g per kg a day.",
    ]
}
