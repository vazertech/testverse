import SwiftUI

struct BlockSheet: View {
    let day: String
    let block: RBlock
    var full = false
    var plate: RtEaten?
    var details = false
    var picking: RtOther?
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var alarms = RoutineAlarms.shared
    @Environment(\.dismiss) private var dismiss
    @State private var rating: Int?
    @State private var picked: Set<String> = []
    @State private var note = ""
    @State private var project = ""
    @State private var when = Date()
    @State private var shiftDay = true
    @State private var writing = false
    @State private var other = RtOther()
    @State private var more = ""
    @State private var sheet: String?
    @State private var ready = false
    var having = 0
    @State private var menu: [RtPart] = []
    @State private var eaten = RtEaten()
    @State private var bedAt: Date?
    @State private var fixBed = false
    @State private var asleepMins: Int?
    @State private var moved = false
    @State private var quick: Bool?
    @State private var wakeLater = true
    @State private var wakeAt: Date?
    @FocusState private var typing: Bool

    private struct Named: Identifiable { let name: String; var id: String { name } }

    private var planned: Date? { RTime.moment(day, block.at) }
    private var begun: Bool { (planned ?? .distantFuture) <= Date() }
    private var lateBy: Int { planned.map { Int(Date().timeIntervalSince($0) / 60) - block.mins } ?? 0 }
    private var ahead: Bool {
        if block.kind == "wake" && day == RTime.today() { return false }
        return day > RTime.today() || (planned ?? .distantPast).timeIntervalSinceNow > 3600
    }
    private var given: RoutineAnswer? { store.answers(day)[block.key] }
    private var open: Bool { given == nil || given?.choice == "going" }
    private var told: Bool { !open && on == nil }
    private var asksHow: Bool { told && rates && given?.rating == nil }
    private var on: RoutineOn? { store.onNow(day, block) }
    private var fresh: RBlock { store.blocks(day).first { $0.id == block.id } ?? block }
    private var detailed: Bool {
        RoutineStore.hasDetails(block) && (on != nil || (begun && (phase == .over || (given != nil && given?.choice != "going"))))
    }
    private var swapped: RtOther? { detailed ? store.insteadOn(day, block) : nil }
    private var noted: Bool {
        if let o = swapped { return more.trimmingCharacters(in: .whitespacesAndNewlines) != o.details }
        return detailed && note.trimmingCharacters(in: .whitespacesAndNewlines) != store.noteOn(day, block)
    }
    private var rates: Bool { given?.choice == "done" && RoutineStore.asksStars(block) }
    private var phase: Routine.Phase { store.phase(day, block) }
    private var lastNight: Bool { block.kind == "bed" && phase == .over }
    private var asksTime: Bool {
        guard open, !ahead, !lastNight else { return false }
        return block.kind == "wake" || (lateBy > 20 && (phase == .over || block.kind == "bed"))
    }
    private var pressed: String? {
        guard let t = store.dayData(day).started?[block.id], RTime.rel(t) >= block.start - 60 else { return nil }
        return t
    }
    private var wokeLate: Int {
        guard open, block.kind == "wake", day == RTime.today() else { return 0 }
        let by = RTime.rel(RTime.hhmm(rtMinutes(when))) - block.start
        return by < 600 ? by : 0
    }

    private var clock: String { RTime.hhmm(rtMinutes(when)) }
    private var night: String { RTime.add(day, -1) }
    private var bedSaid: RoutineAnswer? { block.kind == "wake" ? store.answers(night)["bed"] : nil }
    private var bed: String? {
        guard block.kind == "wake" else { return nil }
        if let b = bedAt { return RTime.hhmm(rtMinutes(b)) }
        return bedSaid?.choice == "bed" ? bedSaid?.at : nil
    }
    private var stars: Int? { block.rate == "sleep" && !ahead ? rating ?? 5 : rating }
    private var asleep: Int { asleepMins ?? Routine.settle(stars ?? 5) }
    private var asksBed: Bool { block.kind == "wake" && open && !ahead && (bedSaid?.choice != "bed" || fixBed) }
    private var past: Bool { open && !ahead && on == nil && phase == .over }
    private var asksQuick: Bool { wokeLate > 20 && store.dayData(day).late?.short != true }
    private var quickDay: Bool { asksQuick && (quick ?? (bed.flatMap { store.sleepGuess(day, bed: $0, woke: clock) } == 1)) }
    private var pushed: RoutineLate? {
        guard block.kind == "bed", open, !ahead, let l = store.lateWake(day, bed: clock) else { return nil }
        return RoutineLate(wake: wakeAt.map { RTime.hhmm(rtMinutes($0)) } ?? l.wake, short: quick ?? l.short)
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 26) {
                    head
                    if !writing && day == RTime.today() && fresh.ring && given == nil && on == nil && !store.settled(day, fresh) && (!canWait || didnt != nil) {
                        RtLink(title: "Alarm options") { sheet = "alarm" }
                    }
                    if block.kind == "meal" { diet }
                    if writing && block.kind != "meal" { RtInstead(block: block, over: on == nil && phase == .over, other: $other, day: day) } else if told {
                        RtDone(day: day, block: fresh, asking: asksHow)
                        if asksHow { howItWent; noteField }
                    } else {
                    if let on { RtOnFace(on: on, titled: !on.instead.isEmpty).rtCard(26) }
                    if writing && !open {
                        RtFoodPicker(eaten: $eaten, plan: store.food(day, block), meals: store.foodSuggestions(day), rules: store.rules(day))
                    }
                    if detailed && block.items.isEmpty && !past { noteField }
                    if block.kind == "meal" && !writing && (given == nil || given?.choice == "planned") { eats }
                    if open {
                        if let e = store.covering(block, day) { instead(e) } else if writing && block.kind == "meal" {
                            if asksTime { RtRows { RtTimeRow(title: "When", at: $when) } }
                            RtFoodPicker(eaten: $eaten, plan: store.food(day, block), meals: store.foodSuggestions(day), rules: store.rules(day))
                        } else if lastNight { RtBedAsk(night: day, at: $bedAt) } else if block.kind == "wake" && !ahead {
                            questions; morningAfter; tip
                        } else if ahead { RtPlanned(day: day, block: fresh); tip } else if past { questions; morningAfter } else if !block.items.isEmpty { questions; tip } else {
                            tip; questions; morningAfter
                        }
                    }
                    if detailed && (!block.items.isEmpty || past) { noteField }
                    if let t = elseTitle { RtLink(title: t) { write() } }
                    }
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(.horizontal, 20).padding(.top, 6).padding(.bottom, 24)
            }
            .scrollDismissesKeyboard(.interactively)
            .background(Paper.page)
            .safeAreaInset(edge: .bottom) { bar }
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button { if writing { typing = false; withAnimation { writing = false } } else { close() } } label: { Image(systemName: writing ? "chevron.left" : "xmark") }
                        .accessibilityLabel(writing ? "Back" : "Close")
                }
                if !writing {
                    ToolbarItem(placement: .topBarTrailing) { Button("Edit") { saveStars(); saveNote(); sheet = "edit" } }
                }
                if !writing && hasMore {
                    ToolbarItem(placement: .topBarTrailing) { Menu { moreItems } label: { Image(systemName: "ellipsis") }.accessibilityLabel("More") }
                }
            }
            .sheet(item: Binding(get: { sheet.map { Named(name: $0) } }, set: { sheet = $0?.name })) { s in
                if s.name == "gymDate" {
                    NavigationStack { GymDestination(day: day, block: block) { finish() } }
                } else if s.name == "edit" {
                    NavigationStack { RtEdit(day: day, block: fresh) { edited() } }.presentationDragIndicator(.visible)
                } else if s.name == "alarm" {
                    NavigationStack { RtAlarmOptions(day: day, block: fresh) { finish() } }.presentationDragIndicator(.visible)
                } else if s.name == "why" {
                    NavigationStack { RtWhy(day: day, block: block) { finish() } }.presentationDragIndicator(.visible)
                } else {
                    NavigationStack { RtCancel(day: day, block: block) { finish() } }.presentationDragIndicator(.visible)
                }
            }
            .onAppear(perform: prepare)
            .onDisappear { saveStars(); saveNote() }
        }
        .modifier(RtMaybeStatus(full: full, plain: sheet == nil))
    }

    private func edited() {
        guard store.blocks(day).contains(where: { $0.id == block.id }) else { finish(); return }
        sheet = nil
        rating = given?.rating
        note = RoutineStore.hasDetails(block) ? store.noteOn(day, block) : ""
        more = swapped?.details ?? ""
        project = fresh.project
        menu = picks ? store.menu(day, block) : []
    }

    private func prepare() {
        guard !ready else { return }
        ready = true
        if let plate { eaten = plate; writing = true }
        if let picking { other = picking; writing = true }
        if picks {
            menu = store.menu(day, block)
            for i in menu.indices where i < having { menu[i].have = true }
        }
        note = RoutineStore.hasDetails(block) ? store.noteOn(day, block) : ""
        more = swapped?.details ?? ""
        if details && on != nil {
            Task { try? await Task.sleep(nanoseconds: 600_000_000); typing = true }
        }
        project = block.project
        picked = Set(block.items == "morning" ? store.settings.morning : block.items == "night" ? store.settings.night : [])
        if block.items == "morning", store.dayData(day).late?.short == true { picked = Set(Routine.quickItems(store.settings.morning)) }
        let now = block.kind == "wake" || block.kind == "bed" || lateBy < 60
        if rates { rating = given?.rating }
        when = pressed.flatMap { RTime.moment(day, $0) } ?? (now ? Date() : planned ?? Date())
    }

    private var head: some View {
        VStack(alignment: .leading, spacing: 6) {
            if !told || !["wake", "bed"].contains(block.kind) {
                Text((told ? "Planned " : "") + fresh.at + " to " + fresh.endClock).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
            }
            Text(told || on != nil ? block.bare : block.title).font(.largeTitle.weight(.semibold)).fixedSize(horizontal: false, vertical: true)
            if told { EmptyView() } else if block.kind == "bed", day == RTime.today(), let s = store.sleepDelayed() {
                Text("Sleep delayed by " + Routine.span(max(0, RTime.nowRel() - RTime.rel(s.since)))).font(.subheadline).foregroundStyle(Color.orange)
            } else if on == nil, given == nil, let l = store.startedLine(day, block) {
                Text(l).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
            } else if store.isLate(day, block) {
                Text(past ? "Not answered yet" : Routine.span(max(1, RTime.nowRel() - block.start)) + " late" + (again.map { ", rings again at " + $0 } ?? "")).font(.subheadline.monospacedDigit()).foregroundStyle(Color.orange)
            }
        }
    }

    @ViewBuilder private var diet: some View {
        if picks {
            let list: [RtPart] = writing ? eaten.foods.map { RtPart(food: $0.food, n: Double($0.n)) } : told || given?.choice == "other" ? store.ate(day, block) : had
            RtDiet(name: block.title, had: list, plan: everyDay, short: short)
        } else { RtDiet(name: block.title, had: [], plan: store.parts(day, block)) }
    }
    private var everyDay: [RtPart] { RoutineStore.foodKeys(block).flatMap { RtPlan.parts(store.defaultFood(day, $0), meal: $0) } }

    private var eats: some View {
        let usual = store.usualFood(day, block)
        if picks {
            var plan: [RtPart]?
            if given == nil && store.food(day, block) != usual { plan = RtPlan.marked(everyDay, false) }
            let asks: String = given != nil ? "What you eat" : phase == .over ? "What did you eat?" : "What do you have?"
            return RtPlate(parts: menu, usual: plan, title: asks, picks: true, todayOnly: store.changedByRule(day, block), rules: store.rules(day), sums: false) { new, every in
                withAnimation { took(new, every) }
            }
        }
        let parts = store.parts(day, block)
        return RtPlate(parts: parts, usual: store.food(day, block) == usual ? nil : everyDay, todayOnly: store.changedByRule(day, block), rules: store.rules(day), sums: false) { new, every in
            withAnimation { store.setParts(day, block, new, every: every) }
        }
    }

    private var picks: Bool { block.kind == "meal" && day <= RTime.today() }
    private var had: [RtPart] { menu.filter(\.have) }
    private var short: RtShort {
        if writing { return store.short(day, block, kcal: Double(eaten.kcal), protein: Double(eaten.protein)) }
        let list = told || given?.choice == "other" ? store.ate(day, block) : had
        return store.short(day, block, kcal: list.map(\.kcal).reduce(0, +), protein: list.map(\.protein).reduce(0, +))
    }
    private func took(_ new: [RtPart], _ every: Bool) {
        let now = new.filter(\.have), other = new.map(\.words) != menu.map(\.words)
        if given != nil {
            guard !now.isEmpty else { return }
            menu = new
            if every { store.setUsual(block, new) }
            store.setParts(day, block, now, every: false)
        } else {
            menu = new
            if other { store.setParts(day, block, new, every: every) }
        }
    }
    private func title(_ c: (String, String)) -> String {
        guard picks && c.0 == "planned" else { return c.1 }
        return had.isEmpty ? "Tick what you have" : phase == .over ? "Ate this" : "Eating this"
    }
    private func blocked(_ c: (String, String)) -> Bool { c.0 == "planned" && (picks ? had.isEmpty : store.food(day, block).isEmpty) }

    private var noteField: some View {
        TextField(on == nil ? "Add details: how it went, what you got done" : "Add details: what you're on, how it's going",
                  text: swapped == nil ? $note : $more, axis: .vertical)
            .focused($typing).lineLimit(2...8).rtCard(22)
    }

    private func saveNote() {
        guard noted else { return }
        if let o = swapped { store.instead(day, fresh, o.with(details: more.trimmingCharacters(in: .whitespacesAndNewlines))) } else { store.setNote(day, block, note) }
    }

    @ViewBuilder private var tip: some View {
        if let t = store.tip(block, day), !(block.kind == "bed" && day == RTime.today() && store.sleepDelayed() != nil) {
            VStack(alignment: .leading, spacing: 8) {
                Text(t.line).font(.title3.weight(.medium)).fixedSize(horizontal: false, vertical: true)
                if !t.why.isEmpty { Text(t.why).font(.subheadline).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true) }
                if let u = URL(string: t.url), !t.source.isEmpty {
                    Link(destination: u) {
                        HStack(spacing: 4) { Text(t.source); Image(systemName: "arrow.up.right").imageScale(.small) }
                            .font(.footnote).foregroundStyle(Color.secondary)
                    }
                }
            }
            .rtCard()
        }
    }

    private var howItWent: some View {
        VStack(alignment: .leading, spacing: 10) {
            RtHeading(text: block.rate == "focus" ? "How focused were you?" : "How was the workout?")
            Stars(value: $rating).rtCard(22)
        }
    }

    private func saveStars() {
        guard rates, let n = rating, n != given?.rating else { return }
        store.rate(day, block, n)
    }

    private func instead(_ e: RoutineEvent) -> some View {
        VStack(alignment: .leading, spacing: 14) {
            Text(e.name + " takes its place").font(.title3.weight(.medium))
            RtButton(title: "Do this anyway", strong: false) { store.uncover(day, block) }
        }
        .rtCard()
    }

    @ViewBuilder private var questions: some View {
        if block.rate == "sleep" && !ahead {
            VStack(alignment: .leading, spacing: 10) {
                RtHeading(text: "How did you sleep?")
                SleepStars(value: Binding(get: { stars }, set: { rating = $0 }))
            }
            if asksBed { RtBedAsk(night: night, at: $bedAt) }
            if let b = bed { nightCard(b) }
        } else if begun && phase == .over && !block.rate.isEmpty {
            howItWent
        }
        if !ahead && !block.items.isEmpty {
            RtRows {
                ForEach(block.items == "morning" ? store.settings.morning : store.settings.night, id: \.self) { item in
                    RtTick(title: item, on: picked.contains(item)) {
                        if picked.contains(item) { picked.remove(item) } else { picked.insert(item) }
                    }
                    .padding(.horizontal, 16)
                }
            }
        }
        let works = block.work == "focus" || block.work == "mixed", moves = wokeLate > 20 && !quickDay
        if works || asksTime || asksQuick || moves {
            VStack(alignment: .leading, spacing: 10) {
                RtRows {
                    if works { RtProject(day: day, block: block, project: $project) { use($0) }.padding(.horizontal, 16).frame(minHeight: 50) }
                    if asksTime {
                        RtTimeRow(title: block.kind == "wake" ? "Woke up at" : block.kind == "bed" ? "In bed at" : "When",
                                  at: Binding(get: { when }, set: { when = $0; moved = true }))
                    }
                    if asksQuick {
                        Toggle("Quick face wash, then work", isOn: Binding(get: { quickDay }, set: { quick = $0 })).tint(.green).padding(.horizontal, 16).frame(minHeight: 50)
                    }
                    if moves { Toggle("Move today by " + Routine.span(wokeLate), isOn: $shiftDay).tint(.green).padding(.horizontal, 16).frame(minHeight: 50) }
                }
                if asksQuick && quickDay {
                    Text(store.lateLine(day, RoutineLate(wake: fives(when)))).font(.footnote).foregroundStyle(.secondary).padding(.horizontal, 4)
                }
            }
        }
    }

    private func nightCard(_ b: String) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(alignment: .firstTextBaseline) {
                Text("Slept " + Routine.span(Routine.slept(bed: b, woke: clock, asleep: asleep) ?? 0)).font(.body.weight(.semibold))
                Spacer(minLength: 8)
                if !asksBed { Button("Change") { withAnimation { fixBed = true } }.font(.subheadline).foregroundStyle(Color.secondary) }
            }
            Text(RoutineStore.nightLine(bed: b, woke: clock, asleep: asleep)).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
            Stepper(value: Binding(get: { asleep }, set: { asleepMins = $0 }), in: 0...180, step: 5) {
                Text("Fell asleep in " + Routine.span(asleep)).font(.subheadline.monospacedDigit())
            }
        }
        .rtCard(20)
    }

    private func fives(_ d: Date) -> String { RTime.hhmm(rtMinutes(d) / 5 * 5) }

    @ViewBuilder private var morningAfter: some View {
        if let l = pushed {
            VStack(alignment: .leading, spacing: 16) {
                Toggle(isOn: $wakeLater) {
                    VStack(alignment: .leading, spacing: 2) {
                        Text("Wake up later").font(.body.weight(.medium))
                        Text("7 h 30 min in bed. The alarm was " + (store.wakeTime(after: day) ?? "") + ".").font(.subheadline).foregroundStyle(.secondary)
                    }
                }
                .tint(.green)
                if wakeLater {
                    RtTimePicker(title: "Wake up at", at: Binding(get: { RTime.moment(RTime.add(day, 1), l.wake) ?? Date() }, set: { wakeAt = $0 }))
                    Toggle("Quick face wash, then work", isOn: Binding(get: { l.short }, set: { quick = $0 })).tint(.green)
                    Text(store.lateLine(RTime.add(day, 1), l)).font(.subheadline).foregroundStyle(.secondary)
                }
            }
            .rtCard()
        }
    }

    private func use(_ p: String) {
        project = p
        store.setProject(day, block, p, every: false)
        Haptic.tap()
    }

    private var choices: [(String, String)] {
        let all = Routine.buttons(block.kind, phase)
        return phase == .over && RoutineStore.hasDetails(block) && !all.contains { $0.0 == "other" } ? all + [("other", "Something else")] : all
    }

    private var canWait: Bool { given == nil && begun && phase != .on && (day == RTime.today() || (block.kind == "bed" && !lastNight)) }

    @ViewBuilder private var bar: some View {
        if writing {
            dock {
                if block.kind == "meal" { RtEatenLine(eaten: eaten) }
                RtButton(title: "Save", sub: block.kind == "meal" ? "" : other.words) { if block.kind == "meal" { pick("other") } else { saveOther() } }
                    .disabled(block.kind == "meal" ? eaten.isEmpty : other.isEmpty)
            }
        } else if told {
            if asksHow { dock { RtButton(title: noted || rating != nil ? "Save" : "OK") { saveStars(); saveNote(); close() } } }
        } else if let on {
            if noted { dock { RtButton(title: "Save details") { saveNote(); Haptic.done(); typing = false } } } else if on.over() {
                dock {
                    RtDuo {
                        RtButton(title: "Done", action: finished)
                        if store.canAdd(on) { RtButton(title: "+15 min", strong: false) { store.more(day, id: block.id) } }
                    }
                }
            }
        } else if open && store.covering(block, day) == nil {
            if !ahead { dock { answers } } else if picks && !had.isEmpty, let c = choices.first { dock { RtButton(title: title(c)) { press(c.0) } } }
        } else if noted { dock { RtButton(title: "Save") { saveNote(); close() } } }
    }

    private func dock<V: View>(@ViewBuilder _ content: () -> V) -> some View {
        VStack(spacing: 10) { content() }
            .padding(.horizontal, 20).padding(.top, 10).padding(.bottom, 8).background(Paper.page)
    }

    private var didnt: (String, String)? { phase == .over ? choices.first { $0.0 == "none" || $0.0 == "tomorrow" } : nil }

    private var answers: some View {
        RtDuo {
            if let c = choices.first { RtButton(title: title(c)) { press(c.0) }.disabled((lastNight && bedAt == nil) || blocked(c)) }
            if let d = didnt { RtButton(title: d.1, strong: false) { press(d.0) } } else if canWait {
                RtButton(title: block.ring ? "Alarm options" : "Not now", strong: false) {
                    store.stop(day, id: block.id)
                    quietPC()
                    sheet = block.ring ? "alarm" : "why"
                }
            }
        }
    }

    private var elseTitle: String? {
        guard !writing, !told, !ahead, !lastNight else { return nil }
        if let on { return !RoutineStore.hasDetails(block) ? (block.kind == "meal" ? "Ate something else" : nil) : on.instead.isEmpty ? "Doing something else" : "Change what it is" }
        return open && store.covering(block, day) == nil ? choices.first { $0.0 == "other" }?.1 : nil
    }

    private var rest: [(String, String)] {
        guard open, on == nil, store.covering(block, day) == nil else { return [] }
        let shown: [String] = ahead ? (picks ? ["planned"] : []) : [choices.first?.0 ?? "", didnt?.0 ?? ""]
        return day > RTime.today() ? [] : choices.filter { $0.0 != "other" && $0.0 != "none" && !shown.contains($0.0) }
    }
    private var ticks: Bool { on == nil && !begun && store.canTick(day, block) }
    private var calls: Bool { on == nil && given == nil && didnt?.0 != "none" }
    private var hasMore: Bool { !told && (on != nil || ticks || calls || !rest.isEmpty) }

    @ViewBuilder private var moreItems: some View {
        if let on {
            let over = on.over()
            if !over && store.canAdd(on) { Button { store.more(day, id: block.id); Haptic.tap() } label: { Label("15 minutes more", systemImage: "plus") } }
            if !on.instead.isEmpty && RoutineStore.hasDetails(block) {
                Button {
                    withAnimation { store.notInstead(day, block) }
                    more = ""
                    note = store.noteOn(day, block)
                    Haptic.tap()
                } label: { Label("Back to " + RoutineStore.low(block.title), systemImage: "arrow.uturn.backward") }
            } else if open { Button { store.unstart(day, block); Haptic.tap() } label: { Label("Not started yet", systemImage: "arrow.uturn.backward") } }
            if !over { Button(action: finished) { Label("End it now", systemImage: "stop.fill") } }
        }
        if block.kind == "gym" && day > RTime.today() && on == nil && given == nil {
            Button { sheet = "gymDate" } label: { Label("Move gym",systemImage:"calendar") }
        }
        ForEach(rest, id: \.0) { c in Button { press(c.0) } label: { Label(c.1, systemImage: Self.icons[c.0] ?? "checkmark") } }
        if ticks {
            let on = store.ticked(day, block)
            Button { withAnimation { store.tick(day, block) } } label: { Label(on ? "Let it ring" : "Goes to plan, don't ring", systemImage: on ? "bell" : "bell.slash") }
        }
        if calls { Button(role: .destructive) { sheet = "cancel" } label: { Label("Cancel it", systemImage: "xmark") } }
    }
    private static let icons = ["start": "play.fill", "going": "figure.walk", "tomorrow": "arrow.right.circle", "over": "clock", "long": "clock", "up": "sun.max", "bed": "bed.double"]

    private func saveOther() {
        typing = false
        store.instead(day, fresh, other, at: asksTime ? clock : nil)
        more = swapped?.details ?? ""
        quietPC()
        Haptic.done()
        if on != nil { withAnimation { writing = false } } else { close() }
    }

    private func finished() {
        saveNote()
        if given == nil && !block.items.isEmpty && store.detail(day, block).instead.isEmpty {
            store.answer(day, fresh, "done", project: project, items: Array(picked).sorted(), note: note)
        } else { store.finish(day, fresh) }
        if !rates { close() }
    }

    private func press(_ c: String) {
        switch c {
        case "start":
            withAnimation { store.start(day, id: block.id) }
            Haptic.done()
            quietPC()
        case "other": write()
        case "none": sheet = "cancel"
        default: pick(c)
        }
    }

    private func quietPC() { Task { await RoutineSync.shared.hush(day, block.key) } }

    private var again: String? {
        guard block.ring, begun, given == nil, let t = alarms.again(day, block) else { return nil }
        return RTime.hhmm(rtMinutes(t))
    }

    private func write() {
        saveNote()
        if let o = swapped { other = o }
        typing = false
        withAnimation { writing = true }
    }

    private func pick(_ choice: String) {
        if choice == "tomorrow", block.kind == "gym" { sheet = "gymDate"; return }
        var at = asksTime && (block.kind != "bed" || moved) ? clock : phase == .start ? pressed : nil
        if lastNight {
            guard let b = bedAt else { return }
            at = RTime.hhmm(rtMinutes(b))
        }
        let star = block.rate == "sleep" ? stars : rating, next = RTime.add(day, 1), settle = bed == nil ? nil : asleep
        let late = wokeLate, short = quickDay, push = choice == "bed" && wakeLater ? pushed : nil
        var text = String(note.trimmingCharacters(in: .whitespacesAndNewlines).prefix(300))
        if block.kind == "meal", let g = given { at = g.at }
        if choice == "planned" && picks && given == nil { store.setParts(day, block, had, every: false) }
        if choice == "other" && block.kind == "meal" { text = eaten.text; RtFoods.remember(eaten) }
        if block.kind == "wake", let b = bedAt, let was = store.blocks(night).first(where: { $0.id == "bed" }) {
            store.answer(night, was, "bed", at: RTime.hhmm(rtMinutes(b)))
        }
        if late > 20 {
            if short { store.lateStart(day, RoutineLate(wake: fives(when))) } else if shiftDay { store.shift(day, by: late) }
        }
        store.answer(day, block, choice, project: project, rating: star, items: Array(picked).sorted(), note: text, at: at, asleep: settle)
        if choice == "bed" && (push != nil || store.dayData(next).late != nil) && store.answers(next)["wake"] == nil { store.lateStart(next, push) }
        if on != nil { withAnimation { writing = false }; typing = false } else { close() }
    }

    private func close() {
        dismiss()
        if MooLink.shared.tab == "routineask" { MooLink.shared.tab = "moo" }
    }

    private func finish() {
        sheet = nil
        Task {
            try? await Task.sleep(nanoseconds: 400_000_000)
            close()
        }
    }
}

struct RtBedAsk: View {
    let night: String
    @Binding var at: Date?
    @ObservedObject private var store = RoutineStore.shared
    @State private var own = false

    private var times: [String] {
        let since = RTime.mins(store.bedSince(night)) ?? 45
        var list = [0, 30, 60, 90, 120, 180].map { RTime.hhmm(since + $0) }
        if let stop = store.dayData(night).stopped?["bed"]?.last, !list.contains(stop) { list.append(stop) }
        return list.sorted { RTime.rel($0) < RTime.rel($1) }
    }

    var body: some View {
        let mine = at.map { RTime.hhmm(rtMinutes($0)) }
        return VStack(alignment: .leading, spacing: 10) {
            RtHeading(text: "When did you go to bed?")
            RtGrid(columns: 3) {
                ForEach(times, id: \.self) { t in RtChip(title: t, on: !own && mine == t) { own = false; at = RTime.moment(night, t) } }
                RtChip(title: "Another time", on: own) { own = true; at = at ?? RTime.moment(night, times[0]) }
            }
            if own { RtRows { RtTimeRow(title: "Went to bed at", at: Binding(get: { at ?? Date() }, set: { at = $0 })) } }
        }
    }
}

struct RtMaybeStatus: ViewModifier {
    let full: Bool
    let plain: Bool
    @ViewBuilder func body(content: Content) -> some View {
        if full { content.rtStatus(plain) } else { content }
    }
}

struct Stars: View {
    @Binding var value: Int?
    var body: some View {
        HStack(spacing: 14) {
            ForEach(1...5, id: \.self) { i in
                Button { value = value == i ? nil : i; Haptic.tap() } label: {
                    Image(systemName: (value ?? 0) >= i ? "star.fill" : "star").font(.title2)
                        .foregroundStyle((value ?? 0) >= i ? Color.orange : Color.secondary.opacity(0.45))
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .accessibilityLabel("\(i) of 5")
            }
        }
    }
}

struct RoutineAsk: View {
    @ObservedObject private var store = RoutineStore.shared
    var body: some View {
        let day = store.askDay ?? RTime.today()
        if let id = store.askBlock, let b = store.blocks(day).first(where: { $0.id == id }) {
            if store.askWhat == "alarm" {
                page { RtAlarmOptions(day: day, block: b, answer: { store.askWhat = "" }) { close() }.id(day + b.id) }
            } else if store.askWhat == "why" && store.answers(day)[b.key] == nil {
                page { RtWhy(day: day, block: b, answer: { store.askWhat = "" }) { close() } }
            } else if store.askWhat == "cancel" && store.answers(day)[b.key] == nil {
                page { RtCancel(day: day, block: b) { close() } }
            } else {
                BlockSheet(day: day, block: b, full: true, details: store.askWhat == "details").id(day + b.id)
            }
        } else {
            RoutinePage()
        }
    }

    private func page<V: View>(@ViewBuilder _ content: () -> V) -> some View {
        NavigationStack {
            content().toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button { close() } label: { Image(systemName: "xmark") }.accessibilityLabel("Close")
                }
            }
        }
        .rtStatus(true)
    }

    private func close() {
        store.askWhat = ""
        if MooLink.shared.tab == "routineask" { MooLink.shared.tab = "moo" }
    }
}

struct RtEventForm: View {
    let day: String
    var block: RBlock?
    var event: RoutineEvent?
    let done: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @State private var name = ""
    @State private var start = Date()
    @State private var mins = 60
    @State private var touched: [String: Bool] = [:]
    @State private var ready = false
    private let ideas = ["Doctor", "Family", "Guests", "Outing", "Errand", "Travel"]

    private var at: String { RTime.hhmm(rtMinutes(start)) }

    private var hit: [RBlock] {
        let s = RTime.rel(at), e = s + mins, ans = store.answers(day)
        var seen = Set<String>()
        return store.blocks(day).filter { b in
            guard b.kind != "event", ans[b.key] == nil else { return false }
            let over = b.start < e && s < b.end
            return (over || b.key == block?.key) && seen.insert(b.key).inserted
        }
    }

    private func replaced(_ b: RBlock) -> Bool {
        if b.key == block?.key { return true }
        if let t = touched[b.key] { return t }
        let s = RTime.rel(at), over = min(s + mins, b.end) - max(s, b.start)
        return over * 2 >= b.mins && !Routine.kept.contains(b.kind)
    }

    var body: some View {
        RtForm(title: event == nil ? "Add an event" : "Change it", button: event == nil ? "Add it" : "Save",
               ready: !name.trimmingCharacters(in: .whitespaces).isEmpty, action: save) {
            VStack(alignment: .leading, spacing: 12) {
                TextField("What is it?", text: $name).font(.title3).submitLabel(.done).rtCard(22)
                if event == nil { RtGrid(columns: 3) { ForEach(ideas, id: \.self) { i in RtChip(title: i, on: name == i) { name = i; Keyboard.hide() } } } }
            }
            RtFromTo(from: $start, mins: $mins, most: 960)
            let list = hit
            if !list.isEmpty {
                VStack(alignment: .leading, spacing: 10) {
                    RtHeading(text: "Instead of")
                    RtRows {
                        ForEach(list) { b in
                            RtTick(title: b.title, side: b.at, on: replaced(b)) { if b.key != block?.key { touched[b.key] = !replaced(b) } }
                                .padding(.horizontal, 16)
                        }
                    }
                    Text("Ticked ones stay quiet and don't count as missed.").font(.footnote).foregroundStyle(.secondary)
                }
            }
        }
        .onAppear(perform: prepare)
    }

    private func prepare() {
        guard !ready else { return }
        ready = true
        if let e = event {
            name = e.name
            mins = e.mins
            start = RTime.moment(day, e.at) ?? Date()
            for b in hit { touched[b.key] = e.covers.contains(b.key) }
        } else if let b = block {
            start = RTime.moment(day, b.at) ?? Date()
            mins = max(15, (b.mins + 14) / 15 * 15)
        } else {
            let m = (rtMinutes(Date()) + 14) / 15 * 15
            start = RTime.moment(day, day == RTime.today() ? RTime.hhmm(m) : "12:00") ?? Date()
        }
    }

    private func save() {
        var e = event ?? RoutineEvent(name: name, at: at, mins: mins)
        e.name = name
        e.at = at
        e.mins = mins
        e.covers = hit.filter { replaced($0) }.map { $0.key }
        store.saveEvent(day, e)
        done()
    }
}

struct RtEndDay: View {
    let day: String
    let block: RBlock
    let done: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @State private var reason = "rest"
    @State private var note = ""
    @State private var keep = true

    var body: some View {
        RtForm(title: day == RTime.today() ? "Nothing more today" : "Nothing that day", button: "Stop the day here", action: {
            store.endDay(day, from: block, reason: reason, note: note, keep: keep)
            Haptic.done()
            done()
        }) {
            RtReasons(reason: $reason, note: $note)
            VStack(alignment: .leading, spacing: 10) {
                Toggle("Still remind me to eat and sleep", isOn: $keep).tint(.green)
                Text("Nothing else rings, and the gym doesn't count as missed. Take it back from Your day any time.")
                    .font(.footnote).foregroundStyle(.secondary)
            }
        }
    }
}
