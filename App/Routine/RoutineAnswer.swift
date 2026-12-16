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
    @State private var typed = ""
    @State private var asking = false
    @State private var when = Date()
    @State private var shiftDay = true
    @State private var writing = false
    @State private var other = RtOther()
    @State private var more = ""
    @State private var sheet: String?
    @State private var ready = false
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
                    if writing && block.kind != "meal" { RtInstead(block: block, over: on == nil && phase == .over, other: $other) } else {
                    if let on { RtOnFace(on: on, titled: !on.instead.isEmpty).rtCard(26) }
                    if let a = given, on == nil || block.kind == "meal" { answered(a) }
                    if writing && !open {
                        RtFoodPicker(eaten: $eaten, plan: store.food(day, block), meals: Array(store.settings.meals.values).sorted())
                    }
                    if detailed { noteField }
                    if rates { howItWent }
                    if block.kind == "meal" && !writing && (given == nil || given?.choice == "planned") { eats }
                    if open {
                        if let e = store.covering(block, day) { instead(e) } else if writing && block.kind == "meal" {
                            if asksTime { RtTimePicker(title: "When", at: $when) }
                            RtFoodPicker(eaten: $eaten, plan: store.food(day, block), meals: Array(store.settings.meals.values).sorted())
                        } else if lastNight { RtBedAsk(night: day, at: $bedAt) } else if block.kind == "wake" && !ahead {
                            questions; morningAfter; tip
                        } else { tip; questions; morningAfter }
                    }
                    }
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(.horizontal, 20).padding(.top, 6).padding(.bottom, 24)
            }
            .scrollDismissesKeyboard(.interactively)
            .background(Paper.page)
            .safeAreaInset(edge: .bottom) {
                if on != nil || writing || (open && store.covering(block, day) == nil) { buttons } else if rates || noted {
                    RtButton(title: noted ? "Save" : "OK") { saveNote(); close() }.padding(.horizontal, 20).padding(.top, 10).padding(.bottom, 8).background(Paper.page)
                }
            }
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button { close() } label: { Image(systemName: "xmark") }.accessibilityLabel("Close")
                }
                ToolbarItem(placement: .topBarTrailing) {
                    if open && on == nil { Button { sheet = "time" } label: { Image(systemName: "clock") }.accessibilityLabel("Change the time") }
                }
            }
            .sheet(item: Binding(get: { sheet.map { Named(name: $0) } }, set: { sheet = $0?.name })) { s in
                if s.name == "time" {
                    NavigationStack { RtTimeSheet(day: day, block: block) { finish() } }.presentationDetents([.medium, .large])
                        .presentationDragIndicator(.visible)
                } else if s.name == "why" {
                    NavigationStack { RtWhy(day: day, block: block) { finish() } }.presentationDragIndicator(.visible)
                } else {
                    NavigationStack { RtCancel(day: day, block: block) { finish() } }.presentationDragIndicator(.visible)
                }
            }
            .alert("Project", isPresented: $asking) {
                TextField("Name", text: $typed)
                Button("Use") { let p = typed.trimmingCharacters(in: .whitespaces); typed = ""; if !p.isEmpty { use(p) } }
                Button("Cancel", role: .cancel) { typed = "" }
            }
            .onAppear(perform: prepare)
            .onDisappear { saveStars(); saveNote() }
        }
        .modifier(RtMaybeStatus(full: full, plain: sheet != "cancel" && sheet != "why"))
    }

    private func prepare() {
        guard !ready else { return }
        ready = true
        if let plate { eaten = plate; writing = true }
        if let picking { other = picking; writing = true }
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
            Text(fresh.at + " to " + fresh.endClock).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
            Text(block.title).font(.largeTitle.weight(.semibold)).fixedSize(horizontal: false, vertical: true)
            if block.kind == "bed", day == RTime.today(), let s = store.sleepDelayed() {
                Text("Sleep delayed by " + Routine.span(max(0, RTime.nowRel() - RTime.rel(s.since)))).font(.title3).foregroundStyle(Color.orange)
            } else if on == nil, given == nil, let l = store.startedLine(day, block) {
                Text(l).font(.title3.monospacedDigit()).foregroundStyle(.secondary)
            } else if store.isLate(day, block) {
                Text(Routine.span(max(1, RTime.nowRel() - block.start)) + " late").font(.title3.monospacedDigit()).foregroundStyle(Color.orange)
            }
        }
    }

    private var eats: some View {
        let parts = store.parts(day, block), usual = store.usualFood(block)
        return RtPlate(parts: parts, usual: store.food(day, block) == usual ? nil : RoutineStore.foodKeys(block).flatMap { RtPlan.parts(store.settings.meals[$0] ?? "", meal: $0) }) { new, every in
            withAnimation { store.setParts(day, block, new, every: every) }
        }
    }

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
        VStack(alignment: .leading, spacing: 12) {
            Text(block.rate == "focus" ? "How focused were you?" : "How was the workout?").font(.body.weight(.medium))
            Stars(value: $rating)
        }
    }

    private func saveStars() {
        guard rates, let n = rating, n != given?.rating else { return }
        store.rate(day, block, n)
    }

    private func answered(_ a: RoutineAnswer) -> some View {
        let ran = store.ranLine(day, block)
        return VStack(alignment: .leading, spacing: 8) {
            HStack {
                Text(rates ? Routine.answerName(block.kind, a.choice) : RoutinePage.short(a, block)).font(.title3.weight(.medium))
                Spacer(minLength: 8)
                if ran == nil { Text(a.at).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary) }
            }
            if let ran { Text(ran).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary) }
            if a.block == "bed", let l = store.dayData(RTime.add(day, 1)).late {
                Text("Up at " + l.wake + (l.short ? ", quick face wash, then work" : "")).font(.subheadline).foregroundStyle(.secondary)
            }
            if a.block == "wake", let n = store.slept(day), let b = bed {
                Text("Slept " + Routine.span(n)).font(.subheadline.weight(.medium))
                Text(RoutineStore.nightLine(bed: b, woke: a.at, asleep: a.asleep ?? 0)).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
            }
            let ticked = a.items.filter { $0 != RoutineAnswer.workMark }
            if !ticked.isEmpty { Text(ticked.joined(separator: ", ")).font(.subheadline).foregroundStyle(.secondary) }
            if let r = a.reason, !r.isEmpty { Text(Routine.lateName(r)).font(.subheadline).foregroundStyle(.secondary) }
            if !a.note.isEmpty && (block.kind == "meal" || !RoutineStore.hasDetails(block)) { Text(a.note).font(.subheadline).foregroundStyle(.secondary) }
            if RoutineStore.hasDetails(block) && a.choice != "tomorrow" && begun {
                RtChip(title: a.isInstead ? "Change what it was" : "I did something else", on: false) { write() }.padding(.top, 4)
            }
            Button(a.block == "wake" ? "Change it" : "Take it back") {
                if a.block == "wake" { when = RTime.moment(day, a.at) ?? when; rating = a.rating; asleepMins = a.asleep; fixBed = true }
                if !a.isInstead { saveNote() }
                store.undo(a)
                Haptic.tap()
            }
            .font(.subheadline.weight(.medium)).foregroundStyle(Color.primary).padding(.top, 4)
        }
        .rtCard()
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
            VStack(alignment: .leading, spacing: 8) {
                Text("How did you sleep?").font(.body.weight(.medium))
                SleepStars(value: Binding(get: { stars }, set: { rating = $0 }))
            }
            if asksBed { RtBedAsk(night: night, at: $bedAt) }
            if let b = bed { nightCard(b) }
        } else if begun && phase == .over && !block.rate.isEmpty {
            VStack(alignment: .leading, spacing: 12) {
                Text(block.rate == "focus" ? "How focused were you?" : "How was the workout?")
                    .font(.body.weight(.medium))
                Stars(value: $rating)
            }
        }
        if !ahead && !block.items.isEmpty {
            VStack(alignment: .leading, spacing: 0) {
                ForEach(block.items == "morning" ? store.settings.morning : store.settings.night, id: \.self) { item in
                    RtTick(title: item, on: picked.contains(item)) {
                        if picked.contains(item) { picked.remove(item) } else { picked.insert(item) }
                    }
                }
            }
        }
        if block.work == "focus" || block.work == "mixed" { projectRow }
        if asksTime {
            RtTimePicker(title: block.kind == "wake" ? "Woke up at" : block.kind == "bed" ? "In bed at" : "When",
                         at: Binding(get: { when }, set: { when = $0; moved = true }))
        }
        if asksQuick {
            Toggle("Quick face wash, then work", isOn: Binding(get: { quickDay }, set: { quick = $0 })).tint(.green)
            if quickDay { Text(store.lateLine(day, RoutineLate(wake: fives(when)))).font(.subheadline).foregroundStyle(.secondary) }
        }
        if wokeLate > 20 && !quickDay { Toggle("Move today by " + Routine.span(wokeLate), isOn: $shiftDay).tint(.green) }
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

    private var projects: [String] {
        let all = store.settings.projects + [block.project, store.settings.focusProject, project]
        return Array(Set(all.filter { !$0.isEmpty })).sorted()
    }

    private var projectRow: some View {
        Menu {
            ForEach(projects, id: \.self) { p in
                Button { use(p) } label: { if p == project { Label(p, systemImage: "checkmark") } else { Text(p) } }
            }
            Button { asking = true } label: { Label("Another project", systemImage: "plus") }
            if block.work == "focus" && !project.isEmpty && project != store.settings.focusProject {
                Button { store.setProject(day, block, project, every: true); Haptic.done() } label: { Label("Use " + project + " every day", systemImage: "repeat") }
            }
        } label: {
            HStack {
                Text("Project").foregroundStyle(Color.primary)
                Spacer(minLength: 8)
                Text(project.isEmpty ? "Pick one" : project).foregroundStyle(Color.secondary)
                Image(systemName: "chevron.up.chevron.down").font(.footnote).foregroundStyle(Color.secondary)
            }
            .contentShape(Rectangle())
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

    private var buttons: some View {
        VStack(spacing: 10) {
            if let on, !writing {
                let over = on.end <= Date(), own = RoutineStore.hasDetails(block)
                if noted { RtButton(title: "Save details") { saveNote(); Haptic.done(); typing = false } } else if over { RtButton(title: "Done", action: finished) }
                HStack(spacing: 10) {
                    if store.canAdd(on) { RtButton(title: "+15 min", strong: false) { store.more(day, id: block.id) } }
                    if own {
                        RtButton(title: on.instead.isEmpty ? "Doing something else" : "Change what it is", strong: false) { write() }
                    } else { RtButton(title: "Ate something else", strong: false) { write() } }
                }
                HStack(spacing: 0) {
                    if !over { quiet("End it now", finished) }
                    if own && !on.instead.isEmpty {
                        quiet("Back to " + RoutineStore.low(block.title)) { withAnimation { store.notInstead(day, block) }; more = ""; note = store.noteOn(day, block); Haptic.tap() }
                    } else if open { quiet("Not started yet") { store.unstart(day, block); Haptic.tap() } }
                }
            } else if writing {
                if block.kind == "meal" { RtEatenLine(eaten: eaten) }
                RtButton(title: "Save", sub: block.kind == "meal" ? "" : other.words) { if block.kind == "meal" { pick("other") } else { saveOther() } }
                    .disabled(block.kind == "meal" ? eaten.isEmpty : other.isEmpty)
                quiet("Back") { withAnimation { writing = false }; typing = false }
            } else {
                if ahead {
                    RtButton(title: "Change the time") { sheet = "time" }
                    if day == RTime.today(), let c = choices.first { RtButton(title: c.1, strong: false) { press(c.0) } }
                } else {
                    if let c = choices.first { RtButton(title: c.1) { press(c.0) }.disabled(lastNight && bedAt == nil) }
                    let more = Array(choices.dropFirst())
                    if !more.isEmpty {
                        HStack(spacing: 10) {
                            ForEach(more, id: \.0) { c in RtButton(title: c.1, strong: false) { press(c.0) } }
                        }
                    }
                    if canWait {
                        RtButton(title: "Not yet", strong: false, sub: again.map { "Rings again at " + $0 } ?? "Another time, or why") {
                            store.stop(day, id: block.id)
                            quietPC()
                            sheet = "why"
                        }
                    }
                }
                if given == nil { quiet(block.kind == "event" ? "Cancel or change it" : "Cancel") { sheet = "cancel" } }
            }
        }
        .padding(.horizontal, 20).padding(.top, 10).padding(.bottom, 8)
        .background(Paper.page)
    }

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
        default: pick(c)
        }
    }

    private func quietPC() { Task { await RoutineSync.shared.hush(day, block.key) } }

    private func quiet(_ t: String, _ go: @escaping () -> Void) -> some View {
        Button(action: go) {
            Text(t).font(.subheadline).foregroundStyle(Color.secondary).padding(.horizontal, 24).padding(.vertical, 9).contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }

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
        var at = asksTime && (block.kind != "bed" || moved) ? clock : phase == .start ? pressed : nil
        if lastNight {
            guard let b = bedAt else { return }
            at = RTime.hhmm(rtMinutes(b))
        }
        let star = block.rate == "sleep" ? stars : rating, next = RTime.add(day, 1), settle = bed == nil ? nil : asleep
        let late = wokeLate, short = quickDay, push = choice == "bed" && wakeLater ? pushed : nil
        var text = String(note.trimmingCharacters(in: .whitespacesAndNewlines).prefix(300))
        if block.kind == "meal", let g = given { at = g.at }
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
        return VStack(alignment: .leading, spacing: 12) {
            Text("When did you go to bed?").font(.body.weight(.medium))
            FlowRow(spacing: 8) {
                ForEach(times, id: \.self) { t in RtChip(title: t, on: !own && mine == t) { own = false; at = RTime.moment(night, t) } }
                RtChip(title: "Another time", on: own) { own = true; at = at ?? RTime.moment(night, times[0]) }
            }
            if own { RtTimePicker(title: "Went to bed at", at: Binding(get: { at ?? Date() }, set: { at = $0 })) }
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
            if store.askWhat == "why" && store.answers(day)[b.key] == nil {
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

struct RtTimeSheet: View {
    let day: String
    let block: RBlock
    let done: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @State private var to = Date()
    @State private var every = false
    @State private var push = true
    @State private var ready = false

    private var after: [RBlock] {
        var p = store.plan(day)
        p.move(block.id, to: RTime.hhmm(rtMinutes(to)), every: every)
        return p.blocks()
    }

    var body: some View {
        RtForm(title: "Change the time", button: "Move to " + RTime.hhmm(rtMinutes(to)), action: {
            store.move(day, block, to: RTime.hhmm(rtMinutes(to)), every: every, push: push)
            Haptic.done()
            done()
        }) {
            RtTimePicker(title: block.title, at: $to).rtCard(18)
            if block.kind != "event" {
                FlowRow(spacing: 8) {
                    RtChip(title: day == RTime.today() ? "Just today" : "Just that day", on: !every) { every = false }
                    RtChip(title: "Every day", on: every) { every = true }
                }
            }
            Toggle("Move what comes after it too", isOn: $push).tint(.green)
            if push { RtMoves(before: store.blocks(day), after: after, except: block.id) }
        }
        .onAppear {
            guard !ready else { return }
            ready = true
            to = RTime.moment(day, block.at) ?? Date()
        }
    }
}

struct RtCancel: View {
    let day: String
    let block: RBlock
    let done: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @State private var reason = ""

    private var mine: RoutineEvent? { (store.dayData(day).events ?? []).first { $0.id == block.id } }
    private var isToday: Bool { day == RTime.today() }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 12) {
                VStack(alignment: .leading, spacing: 4) {
                    Text("What's happening instead?").font(.title2.weight(.semibold))
                    Text(block.title + ", " + block.at).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
                }
                .padding(.bottom, mine == nil ? 4 : 12)
                if mine == nil {
                    FlowRow(spacing: 8) {
                        ForEach(Routine.lateFor(block.kind).filter { $0.id != "other" }, id: \.id) { r in
                            RtChip(title: r.name, on: reason == r.id) { reason = reason == r.id ? "" : r.id }
                        }
                    }
                    .padding(.bottom, 14)
                }
                Button { store.cancel(day, block, reason: reason); Haptic.done(); done() } label: {
                    card(mine == nil ? "Just skip it" : "It's off", mine == nil ? "The rest of the day stays as it is." : "Removes it. What it replaced comes back.")
                }
                .buttonStyle(.plain)
                if let e = mine {
                    NavigationLink { RtEventForm(day: day, event: e, done: done) } label: { card("Change it", "Its name, time or length.") }.buttonStyle(.plain)
                } else {
                    NavigationLink { RtEventForm(day: day, block: block, done: done) } label: { card("Something else came up", "Add what it is and how long it takes.") }.buttonStyle(.plain)
                }
                NavigationLink { RtEndDay(day: day, block: block, done: done) } label: {
                    card(isToday ? "Nothing more today" : "Nothing that day", "No work, gym or game alarms. Say why.")
                }
                .buttonStyle(.plain)
            }
            .padding(.horizontal, 20).padding(.top, 12).padding(.bottom, 24)
        }
        .background(Paper.page)
        .navigationBarTitleDisplayMode(.inline)
    }

    private func card(_ title: String, _ sub: String) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(title).font(.body.weight(.semibold)).foregroundStyle(Color.primary)
            Text(sub).font(.subheadline).foregroundStyle(Color.secondary).multilineTextAlignment(.leading)
        }
        .rtCard()
        .contentShape(Rectangle())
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
    private let lengths = [30, 60, 90, 120, 180]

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
                TextField("What is it?", text: $name).font(.title3).submitLabel(.done).rtCard(18)
                FlowRow(spacing: 8) { ForEach(ideas, id: \.self) { i in RtChip(title: i, on: name == i) { name = i; Keyboard.hide() } } }
            }
            RtTimePicker(title: "Starts", at: $start)
            VStack(alignment: .leading, spacing: 12) {
                Stepper(value: $mins, in: 15...960, step: 15) {
                    HStack(spacing: 6) {
                        Text("Takes " + Routine.span(mins))
                        Text("until " + RTime.clock(RTime.rel(at) + mins)).foregroundStyle(.secondary)
                    }
                    .monospacedDigit()
                }
                FlowRow(spacing: 8) { ForEach(lengths, id: \.self) { n in RtChip(title: Routine.span(n), on: mins == n) { mins = n } } }
            }
            let list = hit
            if !list.isEmpty {
                VStack(alignment: .leading, spacing: 2) {
                    RtHeading(text: "Instead of").padding(.bottom, 4)
                    ForEach(list) { b in
                        RtTick(title: b.title, side: b.at, on: replaced(b)) { if b.key != block?.key { touched[b.key] = !replaced(b) } }
                    }
                    Text("Ticked ones stay quiet and don't count as missed.").font(.footnote).foregroundStyle(.secondary).padding(.top, 4)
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
