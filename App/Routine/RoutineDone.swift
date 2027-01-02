import SwiftUI

struct RtRows<Content: View>: View {
    @ViewBuilder let content: () -> Content
    var body: some View {
        VStack(spacing: 0) { content() }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.vertical, 4)
            .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(RtFill.card))
    }
}

struct RtRow<Content: View>: View {
    let title: String
    @ViewBuilder let value: () -> Content
    var body: some View {
        HStack(alignment: .center, spacing: 12) {
            Text(title).foregroundStyle(.secondary)
            Spacer(minLength: 8)
            value()
        }
        .padding(.horizontal, 16).padding(.vertical, 8)
        .frame(minHeight: 46)
    }
}

struct RtTimeRow: View {
    let title: String
    @Binding var at: Date
    var body: some View {
        RtTimePicker(title: title, at: $at).padding(.horizontal, 16).frame(minHeight: 50)
    }
}

struct RtTop: View {
    let title: String
    var side = ""
    var body: some View {
        HStack(alignment: .firstTextBaseline) {
            RtHeading(text: title)
            Spacer(minLength: 8)
            if !side.isEmpty { Text(side).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary) }
        }
    }
}

struct RtPick<Value: Hashable>: View {
    let options: [(Value, String)]
    @Binding var value: Value
    var body: some View {
        HStack(spacing: 2) {
            ForEach(options, id: \.0) { o in
                Button { withAnimation(.snappy(duration: 0.2)) { value = o.0 }; Haptic.tap() } label: {
                    Text(o.1).font(.subheadline.weight(.semibold)).lineLimit(1).minimumScaleFactor(0.75)
                        .foregroundStyle(value == o.0 ? Paper.page : Color.primary)
                        .padding(.horizontal, 8)
                        .frame(maxWidth: .infinity, minHeight: 40)
                        .background(Pill().fill(value == o.0 ? Color.primary : Color.clear))
                        .contentShape(Pill())
                }
                .buttonStyle(.plain)
                .accessibilityAddTraits(value == o.0 ? .isSelected : [])
            }
        }
        .padding(4)
        .background(Pill().fill(RtFill.chip))
    }
}

struct RtDone: View {
    let day: String
    let block: RBlock
    var asking = false
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var gym = GymBook.shared

    var body: some View {
        if let a = store.answers(day)[block.key] {
            VStack(alignment: .leading, spacing: 22) {
                headline(a)
                let list = facts(a)
                if !list.isEmpty {
                    RtRows { ForEach(list, id: \.name) { f in RtRow(title: f.name) { value(f) } } }
                }
                if let o = instead(a) { insteadCard(o) }
                if block.kind == "meal" && !a.isOpen && (a.choice == "planned" || a.choice == "other") { food(a) }
                if let s = session, block.kind == "gym" { sets(s) }
                if !block.items.isEmpty && !Self.swapped(a, block) && !Self.off(a) { ticks(a) }
                let words = note(a)
                if !words.isEmpty && !asking {
                    VStack(alignment: .leading, spacing: 10) {
                        RtHeading(text: "Details")
                        Text(words).fixedSize(horizontal: false, vertical: true).rtCard()
                    }
                }
            }
        }
    }

    static func off(_ a: RoutineAnswer) -> Bool { (a.choice == "none" || a.choice == "skip") && !a.isInstead }

    static func swapped(_ a: RoutineAnswer, _ b: RBlock) -> Bool {
        b.kind == "meal" ? a.isInstead && a.choice != "other" : a.isInstead || (b.kind == "work" && a.choice == "other")
    }

    static func word(_ a: RoutineAnswer, _ b: RBlock) -> (text: String, icon: String) {
        if swapped(a, b) { return ("Did something else", "arrow.triangle.swap") }
        if a.choice == "tomorrow" { return ("Moved to tomorrow", "arrow.right.circle.fill") }
        if off(a) {
            return (["meal": "Didn't eat", "gym": "Didn't go"][b.kind] ?? "Cancelled", "xmark.circle.fill")
        }
        let good = "checkmark.circle.fill"
        switch b.kind {
        case "wake": return ("Up at " + a.at, good)
        case "bed": return ("In bed at " + a.at, good)
        case "meal": return (a.isOpen ? "Ate at " + a.at : a.choice == "other" ? "Ate something else" : "Ate this", good)
        case "gym": return ("Workout done", good)
        case "game", "call": return (a.choice == "done" ? "Done" : "Done, ran over", good)
        default: return ("Done", good)
        }
    }

    static func why(_ a: RoutineAnswer) -> String {
        guard let r = a.reason, !r.isEmpty, !a.isInstead else { return "" }
        return r == "overran" && !a.note.isEmpty ? a.note : Routine.lateName(r)
    }

    private func headline(_ a: RoutineAnswer) -> some View {
        let w = Self.word(a, block)
        return HStack(spacing: 10) {
            Image(systemName: w.icon).foregroundStyle(Self.off(a) ? Color.secondary : Color.primary)
            Text(w.text).monospacedDigit()
        }
        .font(.title3.weight(.semibold))
        .accessibilityElement(children: .combine)
    }

    private struct Fact { let name: String; let text: String; var stars = 0 }

    private func facts(_ a: RoutineAnswer) -> [Fact] {
        var out: [Fact] = []
        if let s = store.startedAt(day, block), let e = store.dayData(day).finished?[block.id], RTime.rel(e) > RTime.rel(s), block.kind != "wake", block.kind != "bed" {
            out.append(Fact(name: "Time", text: s + " to " + e))
            out.append(Fact(name: "Took", text: Routine.span(RTime.rel(e) - RTime.rel(s))))
            let late = RTime.rel(s) - block.start
            if late > Routine.onTime { out.append(Fact(name: "Started", text: Routine.span(late) + " late")) }
        } else if block.kind == "meal" && !a.isOpen && (a.choice == "planned" || a.choice == "other") {
            out.append(Fact(name: "Ate at", text: a.at))
        }
        switch block.kind {
        case "wake":
            if let n = store.slept(day), let b = store.answers(RTime.add(day, -1))["bed"] {
                out.append(Fact(name: "Slept", text: Routine.span(n)))
                out.append(Fact(name: "Went to bed", text: b.at))
                if let m = a.asleep, m > 0 { out.append(Fact(name: "Asleep about", text: RTime.hhmm((RTime.mins(b.at) ?? 0) + m))) }
            }
            if let n = a.rating {
                out.append(Fact(name: "Sleep", text: "", stars: n))
                out.append(Fact(name: "How it was", text: Routine.sleepStar(n)))
            }
        case "bed":
            if let l = store.dayData(RTime.add(day, 1)).late {
                out.append(Fact(name: "Up next day", text: l.wake))
                if l.short { out.append(Fact(name: "Morning", text: "Quick face wash, then work")) }
            }
        default:
            if !a.project.isEmpty && !Self.swapped(a, block) { out.append(Fact(name: "Project", text: a.project)) }
            if let n = a.rating { out.append(Fact(name: block.rate == "focus" ? "Focus" : "Workout", text: "", stars: n)) }
        }
        let w = Self.why(a)
        if !w.isEmpty { out.append(Fact(name: "Why", text: w)) }
        return out
    }

    @ViewBuilder private func value(_ f: Fact) -> some View {
        if f.stars > 0 { RtStarLine(stars: f.stars) } else {
            Text(f.text).monospacedDigit().multilineTextAlignment(.trailing).fixedSize(horizontal: false, vertical: true)
        }
    }

    private func note(_ a: RoutineAnswer) -> String {
        if a.isInstead || (block.kind == "meal" && a.choice == "other") || (a.reason == "overran" && Self.off(a)) { return "" }
        return a.note
    }

    private func instead(_ a: RoutineAnswer) -> RtOther? { Self.swapped(a, block) ? store.insteadOn(day, block) : nil }

    private func insteadCard(_ o: RtOther) -> some View {
        let more = o.details
        return VStack(alignment: .leading, spacing: 10) {
            RtHeading(text: "What it was")
            VStack(alignment: .leading, spacing: 5) {
                Text(o.with(details: "").words).font(.body.weight(.semibold)).fixedSize(horizontal: false, vertical: true)
                if !more.isEmpty { Text(more).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true) }
            }
            .rtCard()
        }
    }

    private func food(_ a: RoutineAnswer) -> some View {
        let parts = a.choice == "other" ? RtPlan.parts(a.note, meal: block.meal) : store.parts(day, block)
        return VStack(alignment: .leading, spacing: 10) {
            RtTop(title: "What you ate", side: RtPlan.total(parts))
            RtRows {
                ForEach(Array(parts.enumerated()), id: \.offset) { _, p in
                    HStack(alignment: .firstTextBaseline, spacing: 12) {
                        Text(p.head).fixedSize(horizontal: false, vertical: true)
                        Spacer(minLength: 8)
                        Text(p.food == nil ? "Not counted" : "\(Int(p.kcal.rounded())) kcal").font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
                    }
                    .padding(.horizontal, 16).padding(.vertical, 10)
                }
            }
        }
    }

    private func ticks(_ a: RoutineAnswer) -> some View {
        let all = block.items == "morning" ? store.settings.morning : store.settings.night
        let done = Set(a.items), list = all + a.items.filter { !all.contains($0) && $0 != RoutineAnswer.workMark }
        return VStack(alignment: .leading, spacing: 10) {
            RtTop(title: "Your list", side: "\(list.filter { done.contains($0) }.count) of \(list.count)")
            RtRows {
                ForEach(list, id: \.self) { i in
                    HStack(spacing: 12) {
                        Image(systemName: done.contains(i) ? "checkmark" : "minus").font(.footnote.weight(.bold)).frame(width: 18)
                            .foregroundStyle(done.contains(i) ? Color.primary : Color.secondary.opacity(0.5))
                        Text(i).foregroundStyle(done.contains(i) ? Color.primary : Color.secondary)
                        Spacer(minLength: 0)
                    }
                    .padding(.horizontal, 16).padding(.vertical, 8)
                    .accessibilityElement(children: .combine)
                    .accessibilityLabel(i + (done.contains(i) ? ", done" : ", not done"))
                }
            }
        }
    }

    private var session: GymSession? {
        gym.saved.sessions.last { RTime.today($0.start) == day && $0.doneSets > 0 }
            ?? gym.finished.first { RTime.today($0.start) == day && $0.doneSets > 0 }
    }

    private func sets(_ s: GymSession) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            RtTop(title: "Your sets", side: GymText.sums(s))
            RtRows {
                ForEach(s.exercises.filter { $0.doneSets > 0 }) { e in
                    HStack(alignment: .firstTextBaseline, spacing: 12) {
                        Text(e.name).fixedSize(horizontal: false, vertical: true)
                        Spacer(minLength: 8)
                        Text(Self.line(e)).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary).multilineTextAlignment(.trailing)
                    }
                    .padding(.horizontal, 16).padding(.vertical, 8)
                }
            }
        }
    }

    static func line(_ e: GymEx) -> String {
        let did = e.sets.filter { $0.done != nil }, top = did.map(\.kg).max() ?? 0
        let reps = Set(did.map(\.reps)).count == 1 ? "\(did.count) × \(did[0].reps)" : did.map { String($0.reps) }.joined(separator: ", ")
        return reps + (top > 0 ? ", " + GymText.kg(top) + " kg" : "")
    }
}

struct RtStarLine: View {
    let stars: Int
    var body: some View {
        HStack(spacing: 3) {
            ForEach(1...5, id: \.self) { i in
                Image(systemName: i <= stars ? "star.fill" : "star").font(.footnote)
                    .foregroundStyle(i <= stars ? Skin.c(.orange) : Color.secondary.opacity(0.35))
            }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("\(stars) of 5")
    }
}

struct RtPlanned: View {
    let day: String
    let block: RBlock
    @ObservedObject private var store = RoutineStore.shared

    var body: some View {
        RtRows {
            RtRow(title: "Takes") { Text(Routine.span(block.mins)).monospacedDigit() }
            if !block.project.isEmpty { RtRow(title: "Project") { Text(block.project).multilineTextAlignment(.trailing) } }
            RtRow(title: Routine.aloud(block) ? "Rings" : "Vibrates") { Text(store.ticked(day, block) ? (Routine.aloud(block) ? "No, goes to plan" : "No") : block.ring ? "At " + block.at : "No").monospacedDigit() }
        }
    }
}
