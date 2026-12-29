import SwiftUI

struct RtEdit: View {
    let day: String
    let block: RBlock
    var start: RtRecord.What?
    let done: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @State private var told: Bool?

    var body: some View {
        Group {
            if told ?? Self.told(day, block) { RtRecord(day: day, block: block, start: start, done: done) } else {
                let whole = store.blocks(day).first { $0.id == block.key } ?? block
                if let e = (store.dayData(day).events ?? []).first(where: { $0.id == whole.id }) {
                    RtEventForm(day: day, event: e, done: done)
                } else if let x = (store.settings.extra ?? []).first(where: { $0.id == whole.id }) {
                    RtExtraEdit(day: day, extra: x, fresh: false, done: done)
                } else { RtAlarmEdit(day: day, block: whole, all: true, done: done) }
            }
        }
        .onAppear { if told == nil { told = Self.told(day, block) } }
    }

    @MainActor static func told(_ day: String, _ b: RBlock) -> Bool {
        let s = RoutineStore.shared
        if let a = s.answers(day)[b.key], a.choice != "going" { return true }
        return s.onNow(day, b) != nil || s.phase(day, b) == .over
    }
}

struct RtRecord: View {
    enum What: Hashable { case did, other, not }
    let day: String
    let block: RBlock
    var start: What?
    let done: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @State private var what = What.did
    @State private var on = false
    @State private var from = Date()
    @State private var to = Date()
    @State private var began = false
    @State private var ended = false
    @State private var bed: Date?
    @State private var asleep = 15
    @State private var stars: Int?
    @State private var project = ""
    @State private var parts: [RtPart] = []
    @State private var fed = false
    @State private var every = false
    @State private var ticked: Set<String> = []
    @State private var other = RtOther()
    @State private var reason = ""
    @State private var note = ""
    @State private var ready = false

    private var answer: RoutineAnswer? { store.answers(day)[block.key] }
    private var swapped: RtOther? { block.kind == "meal" && answer?.choice == "other" ? nil : store.insteadOn(day, block) }
    private var words: String { String(note.trimmingCharacters(in: .whitespacesAndNewlines).prefix(300)) }
    private var list: [String] { block.items == "morning" ? store.settings.morning : block.items == "night" ? store.settings.night : [] }
    private var alone: Bool { ["wake", "bed"].contains(block.kind) }
    private var early: Bool { day > RTime.today() || (day == RTime.today() && block.start > RTime.nowRel() && !on) }

    private var options: [(What, String)] {
        var all: [(What, String)]
        switch block.kind {
        case "wake", "bed":
            guard let a = answer, RtDone.off(a) else { return [] }
            return [(.did, block.kind == "bed" ? "Went to bed" : "Got up"), (.not, "Cancelled")]
        case "meal":
            all = [(.did, on ? "Eating" : "Ate"), (.not, on ? "Not eating" : "Didn't eat")]
            if swapped != nil { all.append((.other, "Something else")) }
        case "gym": all = [(.did, on ? "Going" : "Went"), (.other, "Something else"), (.not, on ? "Not going" : "Didn't go")]
        default: all = [(.did, on ? "Doing it" : "Did it"), (.other, "Something else"), (.not, on ? "Not doing it" : "Didn't")]
        }
        return early ? all.filter { $0.0 != .did } : all
    }

    private var complete: Bool {
        let ends = on || early || alone || block.kind == "meal" || took > 0
        if what == .did && asksBed && bed == nil { return false }
        switch what {
        case .did: return ends
        case .other: return ends && !other.isEmpty
        case .not: return true
        }
    }

    var body: some View {
        RtForm(title: block.bare, button: "Save", sub: alone ? "" : "Planned " + block.at + " to " + block.endClock, ready: complete, action: save) {
            if options.count > 1 { RtPick(options: options, value: $what) }
            switch what {
            case .did: did
            case .other:
                RtInstead(block: block, over: !on, other: $other, day: day, titled: false)
                if !on && !early { times }
            case .not: why
            }
            if answer != nil {
                Button { takeBack() } label: {
                    Text("Clear this answer")
                        .font(.subheadline).foregroundStyle(Color.secondary).padding(.vertical, 6).contentShape(Rectangle())
                }
                .buttonStyle(.plain)
            }
        }
        .onAppear(perform: prepare)
    }

    @ViewBuilder private var did: some View {
        times
        if block.kind == "wake" {
            if bed == nil { RtBedAsk(night: RTime.add(day, -1), at: $bed) }
            VStack(alignment: .leading, spacing: 10) {
                RtHeading(text: "How did you sleep?")
                SleepStars(value: $stars)
            }
        }
        if block.kind == "work" {
            RtRows { RtProject(day: day, block: block, project: $project) { project = $0 }.padding(.horizontal, 16).frame(minHeight: 50) }
        }
        if block.kind == "meal" {
            RtPlate(parts: parts, title: on ? "What you eat" : "What you ate", picks: true, todayOnly: store.changedByRule(day, block), rules: store.rules(day)) { new, always in
                withAnimation { parts = new }
                fed = true
                if always { every = true }
            }
        }
        if !on && !list.isEmpty {
            VStack(alignment: .leading, spacing: 10) {
                RtTop(title: "Your list", side: "\(list.filter { ticked.contains($0) }.count) of \(list.count)")
                RtRows {
                    ForEach(list, id: \.self) { i in
                        RtTick(title: i, on: ticked.contains(i)) { if ticked.contains(i) { ticked.remove(i) } else { ticked.insert(i) } }
                            .padding(.horizontal, 16)
                    }
                }
            }
        }
        if !on && RoutineStore.asksStars(block) {
            VStack(alignment: .leading, spacing: 10) {
                RtHeading(text: block.rate == "focus" ? "How focused were you?" : "How was the workout?")
                Stars(value: $stars).rtCard()
            }
        }
        if RoutineStore.hasDetails(block) { details(on ? "What you're on, how it's going" : "How it went, what you got done") }
    }

    private func details(_ hint: String) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            RtHeading(text: "Details")
            TextField(hint, text: $note, axis: .vertical).lineLimit(2...8).rtCard()
        }
    }

    private var asksBed: Bool { block.kind == "bed" && answer?.choice != "bed" }
    private func mine(_ b: Binding<Date>, _ flag: Binding<Bool>) -> Binding<Date> {
        Binding(get: { b.wrappedValue }, set: { b.wrappedValue = $0; flag.wrappedValue = true })
    }

    private var slept: String {
        guard let b = bed, let n = Routine.slept(bed: clock(b), woke: clock(from), asleep: asleep) else { return "" }
        return "Slept " + Routine.span(n)
    }

    @ViewBuilder private var times: some View {
        switch block.kind {
        case "wake":
            VStack(alignment: .leading, spacing: 10) {
                RtTop(title: "The night", side: slept)
                RtRows {
                    if let b = bed { RtTimeRow(title: "Went to bed", at: Binding(get: { b }, set: { bed = $0 })) }
                    RtTimeRow(title: "Woke up", at: $from)
                    if bed != nil {
                        Stepper(value: $asleep, in: 0...180, step: 5) { Text("Fell asleep in " + Routine.span(asleep)).monospacedDigit() }
                            .padding(.horizontal, 16).frame(minHeight: 50)
                    }
                }
            }
        case "bed":
            if asksBed { RtBedAsk(night: day, at: $bed) } else { RtRows { RtTimeRow(title: "Went to bed", at: $from) } }
        case "meal": RtRows { RtTimeRow(title: on ? "Started" : "Ate at", at: $from) }
        default:
            VStack(alignment: .leading, spacing: 10) {
                if !on { RtTop(title: "When", side: !began && !ended ? "The planned time" : took > 0 ? Routine.span(took) : "") }
                RtRows {
                    RtTimeRow(title: "Started", at: mine($from, $began))
                    if !on { RtTimeRow(title: "Finished", at: mine($to, $ended)) }
                }
            }
        }
    }

    private func clock(_ d: Date) -> String { RTime.hhmm(rtMinutes(d)) }
    private var took: Int { RTime.rel(clock(to)) - RTime.rel(clock(from)) }

    private var why: some View {
        VStack(alignment: .leading, spacing: 18) {
            VStack(alignment: .leading, spacing: 10) {
                RtHeading(text: "Why, if you want to say")
                RtWhyNot(day: day, block: block, reason: $reason)
            }
            details("Anything to add")
        }
    }

    private func prepare() {
        guard !ready else { return }
        ready = true
        let a = answer, run = store.onNow(day, block), said = store.startedAt(day, block), end = store.dayData(day).finished?[block.id]
        on = run != nil
        let held = a.flatMap { ["up", "bed", "planned", "other"].contains($0.choice) && (alone || block.kind == "meal") ? $0.at : nil }
        from = RTime.moment(day, said ?? held ?? block.at) ?? Date()
        began = said != nil
        ended = end != nil
        to = RTime.moment(day, end ?? block.endClock) ?? Date()
        stars = a?.rating ?? (block.rate == "sleep" ? 5 : nil)
        project = a.map { $0.project.isEmpty ? block.project : $0.project } ?? block.project
        ticked = Set(a.map { $0.items } ?? store.usualItems(day, block))
        parts = block.kind == "meal" ? store.menu(day, block) : []
        fed = a?.choice == "other"
        note = RoutineStore.hasDetails(block) ? store.noteOn(day, block) : ""
        if block.kind == "wake" {
            if let b = store.answers(RTime.add(day, -1))["bed"], b.choice == "bed" { bed = RTime.moment(RTime.add(day, -1), b.at) }
            asleep = a?.asleep ?? Routine.settle(stars ?? 5)
        }
        if let o = swapped { other = o; what = .other } else if block.kind == "work" && a?.choice == "other" { what = .other }
        if let a, RtDone.off(a) || a.choice == "tomorrow" {
            what = .not
            reason = a.reason ?? ""
            let ran = RtWhyNot.ran(day, block)
            if reason == "overran", !ran.isEmpty, note.hasPrefix(ran) {
                note = String(note.dropFirst(ran.count)).trimmingCharacters(in: CharacterSet(charactersIn: ". "))
            }
        }
        if let start { what = start }
        if early && what == .did && !alone { what = .not }
    }

    private func save() {
        store.quietly { put() }
        Haptic.done()
        done()
    }

    private func put() {
        let s = store, b = s.blocks(day).first { $0.id == block.id } ?? block
        switch what {
        case .other:
            if on { s.instead(day, b, other) } else { s.recordOther(day, b, other, from: early || !began && !ended ? nil : clock(from), to: early || !ended ? nil : clock(to)) }
        case .not:
            let ran = reason == "overran" ? RtWhyNot.ran(day, b) : ""
            s.record(day, b, Routine.cancelChoice(b.kind), from: nil, to: nil,
                     note: [ran, words].filter { !$0.isEmpty }.joined(separator: ". "), reason: reason, at: answer?.at)
        case .did: if on { keepOn(b) } else { wasDone(b) }
        }
    }

    private func keepOn(_ b: RBlock) {
        let s = store, at = clock(from)
        if swapped != nil { s.notInstead(day, b) }
        if s.startedAt(day, b) != at { s.began(day, b, at: at) }
        if fed, b.kind == "meal", !parts.contains(where: { $0.have }) { s.unsay(day, b) } else if fed {
            saveFood(b)
            if b.kind == "meal", let a = answer, a.choice == "other" { s.answer(day, b, "planned", at: a.at, filed: true) }
        }
        if b.kind == "work", !project.isEmpty, project != b.project { s.setProject(day, b, project, every: false) }
        if RoutineStore.hasDetails(b) { s.setNote(day, b, words) }
    }

    private func saveFood(_ b: RBlock) {
        if every { store.setUsual(b, parts) }
        store.setParts(day, b, parts.filter(\.have), every: false)
    }

    private func wasDone(_ b: RBlock) {
        let s = store, at = clock(from), a = answer
        switch b.kind {
        case "wake":
            let night = RTime.add(day, -1)
            let said = s.answers(night)["bed"]
            if let d = bed, let was = s.blocks(night).first(where: { $0.id == "bed" }), said?.choice != "bed" || said?.at != clock(d) {
                s.record(night, was, "bed", from: nil, to: nil, at: clock(d))
            }
            s.record(day, b, "up", from: nil, to: nil, rating: stars, items: a?.items ?? [], at: at, asleep: bed == nil ? nil : asleep)
        case "bed":
            let t = asksBed ? bed.map { clock($0) } ?? at : at
            s.record(day, b, "bed", from: nil, to: nil, at: t)
            let next = RTime.add(day, 1)
            if s.dayData(next).late != nil, s.answers(next)["wake"] == nil { s.lateStart(next, s.lateWake(day, bed: t)) }
        case "meal":
            let some = parts.contains { $0.have }
            if fed && some { saveFood(b) } else if fed { s.unsay(day, b) }
            var end = RTime.clock(min(1439, RTime.rel(at) + b.mins))
            if let e = s.dayData(day).finished?[b.id], RTime.rel(e) > RTime.rel(at) { end = e }
            s.record(day, b, "planned", from: at, to: end, at: at, open: !some)
        default:
            if b.kind == "work", !project.isEmpty, project != b.project { s.setProject(day, b, project, every: false) }
            var choice = "done"
            if let c = a?.choice, c == "long" || c == "over" { choice = c }
            let known = began || ended
            s.record(day, b, choice, from: known ? at : nil, to: ended ? clock(to) : nil, project: b.kind == "work" ? project : "",
                     rating: RoutineStore.asksStars(b) ? stars : nil, items: list.filter { ticked.contains($0) }, note: words,
                     at: ended ? nil : a?.at ?? b.at)
        }
    }

    private func takeBack() {
        if let a = answer { store.undo(a) }
        Haptic.tap()
        done()
    }
}

struct RtProject: View {
    let day: String
    let block: RBlock
    @Binding var project: String
    let pick: (String) -> Void
    @ObservedObject private var store = RoutineStore.shared
    @State private var asking = false
    @State private var typed = ""

    private var all: [String] {
        Array(Set((store.settings.projects + [block.project, store.settings.focusProject, project]).filter { !$0.isEmpty })).sorted()
    }

    var body: some View {
        Menu {
            ForEach(all, id: \.self) { p in
                Button { pick(p); Haptic.tap() } label: { if p == project { Label(p, systemImage: "checkmark") } else { Text(p) } }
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
        .alert("Project", isPresented: $asking) {
            TextField("Name", text: $typed)
            Button("Use") { let p = String(typed.trimmingCharacters(in: .whitespaces).prefix(60)); typed = ""; if !p.isEmpty { pick(p) } }
            Button("Cancel", role: .cancel) { typed = "" }
        }
    }
}

struct RtFromTo: View {
    @Binding var from: Date
    @Binding var mins: Int
    var most = 600
    var side = ""
    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            RtTop(title: "When", side: Routine.span(mins) + side)
            RtRows {
                RtTimeRow(title: "Starts", at: $from)
                RtTimeRow(title: "Ends", at: Binding(get: { from.addingTimeInterval(Double(mins) * 60) }, set: { d in
                    let n = (rtMinutes(d) - rtMinutes(from) + 1440) % 1440
                    mins = n > most ? 5 : max(5, n)
                }))
            }
        }
    }
}

extension RoutineStore {
    func recordOther(_ day: String, _ b: RBlock, _ o: RtOther, from: String?, to: String?) {
        let own = b.kind == "work"
        record(day, b, own ? "other" : Routine.cancelChoice(b.kind), from: from, to: to, project: o.project,
               items: o.isWork ? [RoutineAnswer.workMark] : [], note: o.words, reason: own ? "" : "other", at: from == nil ? answers(day)[b.key]?.at : nil)
        if o.isWork, !o.project.isEmpty, !settings.projects.contains(o.project) { addProject(o.project) }
    }
}
