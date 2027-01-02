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
    let slots: [GymSlot]

    var sets: Int { slots.reduce(0) { $0 + $1.sets } }
}

enum GymPlan {
    static let days = [
        day("full_a", "Full body A", "A", [
            ("legs", "0122", "squat", 3, 8, 10, 120), ("chest", "0042", "bench press", 3, 8, 10, 120),
            ("back", "0025", "seated row", 3, 10, 12, 90), ("shoulders", "k01", "dumbbell shoulder press", 2, 10, 12, 90),
            ("biceps", "0211", "barbell curl", 2, 10, 12, 60), ("triceps", "0198", "overhead triceps extension", 2, 10, 12, 60)]),
        day("full_b", "Full body B", "B", [
            ("legs", "0118", "romanian deadlift", 3, 8, 10, 120), ("back", "k09", "pull-ups or lat pulldown", 3, 8, 12, 90),
            ("chest", "0080", "incline dumbbell press", 3, 8, 12, 90), ("legs", "0127", "leg press", 2, 10, 12, 90),
            ("shoulders", "0018", "lateral raises", 2, 12, 15, 60), ("biceps", "0227", "hammer curl", 2, 10, 12, 60)], [0, 1, 2, 3, 4, 6]),
        day("upper_c", "Upper body C", "C", [
            ("chest", "k08", "machine chest press", 3, 8, 12, 90), ("chest", "0048", "cable crossover", 2, 12, 15, 60),
            ("shoulders", "0018", "lateral raises", 3, 12, 15, 60), ("shoulders", "k06", "reverse pec deck", 2, 12, 15, 60),
            ("triceps", "0205", "triceps pushdown", 3, 10, 12, 60), ("biceps", "0239", "preacher curl", 3, 10, 12, 60),
            ("biceps", "0214", "incline dumbbell curl", 2, 10, 12, 60)]),
    ]

    private static func day(_ id: String, _ name: String, _ short: String,
                            _ s: [(String, String, String, Int, Int, Int, Int)], _ places: [Int] = []) -> GymDay {
        GymDay(id: id, name: name, short: short, slots: s.enumerated().map { i, x in
            GymSlot(id: "\(id).\(places.isEmpty ? i : places[i])", part: x.0, lib: x.1, her: x.2, sets: x.3, lo: x.4, hi: x.5, rest: x.6)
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
        ["0211", "0226", "0224", "0212", "0239", "0236", "0214"],
        ["0048", "k07", "0056", "0057", "0062"],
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
        let all = days.flatMap(\.slots), own = { (p: String) -> Double in Double(all.filter { $0.part == p }.reduce(0) { $0 + $1.sets }) }
        let press = { (p: String) -> Double in Double(all.filter { $0.part == p && $0.her.contains("press") }.reduce(0) { $0 + $1.sets }) }
        let presses = press("chest"), overhead = press("shoulders")
        let half = part == "triceps" ? presses + overhead : part == "shoulders" ? presses : part == "biceps" ? own("back") : 0
        return Int(((own(part) + half / 2) * 3 / Double(days.count)).rounded(.down))
    }

    static let warmUp = 360.0, setTime = 40.0, change = 90.0
    static func seconds(_ list: [(sets: Int, rest: Int)]) -> Double {
        let l = list.filter { $0.sets > 0 }
        return warmUp + l.reduce(0.0) { $0 + Double($1.sets) * (setTime + Double($1.rest)) } + Double(max(0, l.count - 1)) * change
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

    func about(_ d: GymDay) -> Int { about(d.slots.map { (sets: $0.sets, rest: $0.rest) }) }
    func about(_ list: [(sets: Int, rest: Int)]) -> Int {
        max(5, Int((GymPlan.seconds(list) * tempo / 60 / 5).rounded()) * 5)
    }
    private var tempo: Double {
        let was = finished.filter { $0.doneSets >= 8 && $0.mins != nil }.prefix(6).map { s -> Double in
            s.lastMove.timeIntervalSince(s.start) / GymPlan.seconds(s.exercises.map { (sets: $0.doneSets, rest: $0.rest) })
        }.filter { $0 > 0.4 && $0 < 2.5 }.sorted()
        guard !was.isEmpty else { return 1 }
        return min(1.4, max(0.8, was[was.count / 2]))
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

    func planned(_ l: GymLift, part: String, sets: Int, lo: Int, hi: Int, rest: Int, slot: String?) -> GymEx {
        let a = aim(l.id, sets: sets, lo: lo, hi: hi)
        var e = GymEx(lib: l.id, name: l.title, part: part, sets: a.sets.map { GymSet(kg: $0.kg, reps: $0.reps, aim: $0.reps) }, rest: rest)
        e.lo = lo
        e.hi = hi
        e.slot = slot
        e.up = a.up > 0 ? a.up : nil
        e.why = a.why.isEmpty ? nil : a.why
        return e
    }

    func planned(_ d: GymDay) -> [GymEx] {
        d.slots.compactMap { s in
            GymLibrary.byID[lib(s)].map { planned($0, part: s.part, sets: s.sets, lo: s.lo, hi: s.hi, rest: s.rest, slot: s.id) }
        }
    }

    func other(_ e: GymEx, _ l: GymLift, pace: GymPace) -> GymEx {
        planned(l, part: e.part, sets: e.sets.count, lo: e.lo ?? pace.lo, hi: e.hi ?? pace.reps, rest: e.rest, slot: e.slot)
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
        let top = e.sets.map(\.kg).max() ?? 0, foot = e.sets.map(\.kg).min() ?? 0
        if top > 0 { t += " · " + (foot > 0 && foot < top ? kg(foot) + "–" : "") + kg(top) + " kg" }
        if let up = e.up { t += ", up " + kg(up) }
        return t
    }

    static func side(_ k: Double, _ lib: String) -> String? {
        guard k >= GymLoad.bar, let l = GymLibrary.byID[lib], l.equip == "barbell", l.kind == "compound" else { return nil }
        return k == GymLoad.bar ? "the bar alone" : kg((k - GymLoad.bar) / 2) + " a side + bar"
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
                        .background(Pill().fill(GymLook.tint))
                }
                .buttonStyle(.plain)
                .padding(.top, 8)
            }
            .padding(.horizontal, 12)
            .padding(.top, 12)
            .padding(.bottom, 28)
        }
        .background(GymLook.page)
        .navigationTitle("Your gym plan").v2Bar()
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
            Text("Three days a week").font(.system(size: 22, weight: .semibold)).kerning(-0.3)
            Text("A and B train the full body. C is chest, shoulders and arms, so your legs and back recover before A comes round again.")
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
                        .background(RoundedRectangle(cornerRadius: Skin.r(14), style: .continuous).fill(i == 0 ? GymLook.tint : GymLook.well))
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
                    Button { shown = x.id; Haptic.tap() } label: { GymChip(text: "Day " + x.short, on: x.id == d.id) }.buttonStyle(.plain)
                        .accessibilityLabel(x.name)
                }
            }
            .padding(.top, 4)
            Text("\(d.name): \(list.count) exercises, \(d.sets) sets, about \(book.about(d)) min")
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
            step("1", "Warm up", "5 minutes, then the light sets it shows under the first lift.")
            step("2", "Make the sets hard", "Keep 1 or 2 reps in hand at first. On the last set do as many good reps as you can, and set the number you did.")
            step("3", "Add weight", "The next weight comes from your best set: reach the top number on it and the next time starts heavier by itself. A new lift starts from what your other lifts say.")
            step("4", "Rest", "2 minutes on the heaviest lifts, a minute and a half on the next, a minute on the arms.")
            step("5", "Short of time?", "Leave out the last exercise or two. The first three do most of the work.")
            step("6", "Keep the order", "Big lifts while you're fresh, arms last. A swap trains the same muscle, so it fits in.")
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
                        GymBar(value: min(1, Double(n) / 15))
                        Text("\(n) sets").font(.system(size: 14)).monospacedDigit().foregroundStyle(.secondary).frame(width: 56, alignment: .trailing)
                    }
                    .accessibilityElement(children: .combine)
                }
            }
            Text("Presses work the shoulders and triceps too, rows the biceps. Those sets count half here.")
                .font(.system(size: 14)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            Text("Legs and back get fewer sets on purpose: they take the longest to recover. C puts that time into the muscles that are ready sooner.")
                .font(.system(size: 15)).fixedSize(horizontal: false, vertical: true)
            Text("Miss a day and the next session moves along. The order stays, so C always comes between B and A.")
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
        "Iversen and others, 2021, Sports Medicine: for short workouts, big lifts first and at least 4 sets a week per muscle.",
        "Ramos-Campo and others, 2024, Journal of Strength and Conditioning Research: full body and split are equal when the sets are.",
        "Refalo and others, 2023, Sports Medicine: stopping just short of failure grows about as much as going all the way.",
        "Morton and others, 2018, British Journal of Sports Medicine: protein helps up to about 1.6 g per kg a day.",
    ]
}
