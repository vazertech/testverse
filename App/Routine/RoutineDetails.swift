import SwiftUI

struct RtOther: Equatable {
    var work = ""
    var project = ""
    var pick = ""
    var typed = ""

    private var own: String { typed.trimmingCharacters(in: .whitespacesAndNewlines) }
    var isWork: Bool { !work.isEmpty }
    var isEmpty: Bool { work.isEmpty && pick.isEmpty && own.isEmpty }
    var words: String {
        let what = work.isEmpty ? pick : work + (project.isEmpty ? "" : " · " + project)
        return String([what, own].filter { !$0.isEmpty }.joined(separator: ": ").prefix(300))
    }

    static func read(_ words: String, work: Bool, project: String) -> RtOther {
        let heads = work ? RtInstead.kinds.map { $0 + (project.isEmpty ? "" : " · " + project) } : RtInstead.rest
        guard let i = heads.firstIndex(where: { words == $0 || words.hasPrefix($0 + ": ") }) else { return RtOther(typed: words) }
        let own = String(words.dropFirst(heads[i].count + 2))
        return work ? RtOther(work: RtInstead.kinds[i], project: project, typed: own) : RtOther(pick: heads[i], typed: own)
    }

    private var cut: Range<String.Index>? { work.isEmpty && pick.isEmpty ? typed.range(of: ": ") : nil }
    var details: String { work.isEmpty && pick.isEmpty ? cut.map { String(typed[$0.upperBound...]) } ?? "" : typed }
    func with(details t: String) -> RtOther {
        var o = self
        if work.isEmpty && pick.isEmpty {
            let name = cut.map { String(typed[..<$0.lowerBound]) } ?? typed
            o.typed = t.isEmpty ? name : name + ": " + t
        } else { o.typed = t }
        return o
    }
}

struct RtInstead: View {
    let block: RBlock
    let over: Bool
    @Binding var other: RtOther
    var day = RTime.today()
    var titled = true
    @ObservedObject private var store = RoutineStore.shared
    @State private var asking = false
    @State private var name = ""
    @State private var eaten = RtEaten()
    @FocusState private var typing: Bool

    static let rest = ["A call", "A meeting", "Rest", food, "Outside", "Family", "Gaming", "Gym"]
    static let food = "Food"
    private var eating: Bool { other.work.isEmpty && other.pick == Self.food }
    static let kinds: [String] = ["assigned", "team", "focus", "mixed"].compactMap { Routine.workNames[$0] }
    private var projects: [String] {
        let s = store.settings
        return Array(Set((s.projects + [s.focusProject, block.project, other.project]).filter { !$0.isEmpty })).sorted()
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 22) {
            if titled { Text(over ? "What did you do instead?" : "What are you doing instead?").font(.title3.weight(.semibold)).fixedSize(horizontal: false, vertical: true) }
            VStack(alignment: .leading, spacing: 10) {
                RtHeading(text: "Other work")
                RtGrid {
                    ForEach(Self.kinds.filter { $0 != Routine.workNames[block.work] || $0 == other.work }, id: \.self) { k in
                        RtChip(title: k, on: other.work == k) { other.work = other.work == k ? "" : k; other.pick = ""; if other.work.isEmpty { other.project = "" } }
                    }
                }
            }
            if other.isWork {
                VStack(alignment: .leading, spacing: 10) {
                    RtHeading(text: "Project")
                    RtGrid {
                        ForEach(projects, id: \.self) { p in RtChip(title: p, on: other.project == p) { other.project = other.project == p ? "" : p } }
                        RtChip(title: projects.isEmpty ? "Add a project" : "Another", on: false) { asking = true }
                    }
                }
            }
            VStack(alignment: .leading, spacing: 10) {
                RtHeading(text: "Not work")
                RtGrid(columns: 4) {
                    ForEach(Self.rest, id: \.self) { r in RtChip(title: r, on: other.pick == r) { other.pick = other.pick == r ? "" : r; other.work = ""; other.project = "" } }
                }
            }
            if eating {
                RtFoodPicker(eaten: $eaten, plan: "", meals: store.foodSuggestions(day), rules: store.rules(day))
            } else {
                TextField(other.work.isEmpty && other.pick.isEmpty ? "Or type what it " + (over ? "was" : "is") : "Add details", text: $other.typed, axis: .vertical)
                    .focused($typing).lineLimit(1...5).rtCard(18)
            }
        }
        .onAppear { if eating { eaten = RtEaten.read(other.typed) } }
        .onChange(of: other.pick) { was, p in
            if p == Self.food { eaten = RtEaten.read(other.typed) } else if was == Self.food, other.typed == eaten.text { other.typed = "" }
        }
        .onChange(of: eaten.text) { _, t in if eating { other.typed = t } }
        .alert("Project", isPresented: $asking) {
            TextField("Name", text: $name)
            Button("Use") { let p = String(name.trimmingCharacters(in: .whitespaces).prefix(60)); name = ""; if !p.isEmpty { other.project = p } }
            Button("Cancel", role: .cancel) { name = "" }
        }
    }
}

extension RoutineStore {
    static func hasDetails(_ b: RBlock) -> Bool { !["wake", "meal", "bed"].contains(b.kind) }
    func detail(_ day: String, _ b: RBlock) -> RoutineDetail { dayData(day).details?[b.key] ?? RoutineDetail() }
    func insteadOn(_ day: String, _ b: RBlock) -> RtOther? {
        if let a = answers(day)[b.key], a.isInstead { return RtOther.read(a.note, work: a.items.contains(RoutineAnswer.workMark), project: a.project) }
        let d = detail(day, b)
        return d.instead.isEmpty ? nil : RtOther.read(d.instead, work: d.work, project: d.project)
    }
    func noteOn(_ day: String, _ b: RBlock) -> String {
        if let a = answers(day)[b.key], a.choice != "going", !a.isInstead { return a.note }
        let d = detail(day, b)
        return d.note.isEmpty && d.bare != true ? plannedNote(day, b) : d.note
    }

    func setNote(_ day: String, _ b: RBlock, _ text: String) {
        let t = String(text.trimmingCharacters(in: .whitespacesAndNewlines).prefix(300))
        guard t != noteOn(day, b) else { return }
        var d = detail(day, b)
        d.note = t
        d.bare = t.isEmpty && !plannedNote(day, b).isEmpty ? true : nil
        setDetail(day, b, d)
        if let a = answers(day)[b.key], a.choice != "going", !a.isInstead {
            answer(day, b, a.choice, project: a.project, rating: a.rating, items: a.items, note: t, at: a.at, reason: a.reason ?? "", filed: true)
        }
    }

    func instead(_ day: String, _ b: RBlock, _ o: RtOther, at: String? = nil) {
        let a = answers(day)[b.key]
        if b.kind != "work", onNow(day, b) != nil {
            var d = detail(day, b)
            d.instead = o.words; d.work = o.isWork; d.project = o.project
            setDetail(day, b, d)
        } else {
            let kept = a.flatMap { $0.choice == "going" ? nil : $0.at }
            insteadOf(day, b, o.words, work: o.isWork, project: o.project, at: kept ?? at)
        }
        if o.isWork, !o.project.isEmpty, !settings.projects.contains(o.project) { addProject(o.project) }
    }

    func insteadOf(_ day: String, _ b: RBlock, _ words: String, work: Bool, project: String, at: String?) {
        let own = b.kind == "work"
        answer(day, b, own ? "other" : b.kind == "event" ? "none" : Routine.cancelChoice(b.kind), project: project,
               items: work ? [RoutineAnswer.workMark] : [], note: words, at: at, reason: own ? "" : "other")
    }

    func notInstead(_ day: String, _ b: RBlock) {
        var d = detail(day, b)
        d.instead = ""; d.work = false; d.project = ""
        setDetail(day, b, d)
        if let a = answers(day)[b.key], a.isInstead { undo(a) }
    }
}
