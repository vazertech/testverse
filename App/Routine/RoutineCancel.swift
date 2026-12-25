import SwiftUI

struct RtCancel: View {
    let day: String
    let block: RBlock
    var start = ""
    var picked: RtOther?
    let done: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @State private var reason = ""
    @State private var picking = false
    @State private var other = RtOther()
    @State private var note = ""
    @State private var ready = false

    private var mine: RoutineEvent? { store.offTheDay(day, block) ? (store.dayData(day).events ?? []).first { $0.id == block.id } : nil }
    private var gone: RoutineAnswer? { store.answers(day)[block.key].flatMap { RtDone.off($0) ? $0 : nil } }
    private var said: Bool { picking || reason != (gone?.reason ?? "") || words != (gone?.note ?? "") }
    private var isToday: Bool { day == RTime.today() }
    private var words: String { note.trimmingCharacters(in: .whitespacesAndNewlines) }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 24) {
                VStack(alignment: .leading, spacing: 4) {
                    Text(gone == nil ? "Cancel " + RoutineStore.low(block.title) : block.bare + " is cancelled").font(.title2.weight(.semibold)).fixedSize(horizontal: false, vertical: true)
                    Text(block.at + " to " + block.endClock).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
                }
                if let e = mine {
                    Text("It leaves the day, and what it replaced comes back.").foregroundStyle(.secondary)
                    RtRows {
                        NavigationLink { RtEventForm(day: day, event: e, done: done) } label: { line("Change it instead", "Its name or time") }
                        endLink
                    }
                    .buttonStyle(.plain)
                } else {
                    VStack(alignment: .leading, spacing: 12) {
                        RtHeading(text: gone == nil ? "Why?" : "Why? Only if you like.")
                        RtWhyNot(day: day, block: block, reason: Binding(get: { picking ? "" : reason }, set: { reason = $0; picking = false }),
                                 picking: Binding(get: { picking }, set: { on in withAnimation { picking = on }; if on { reason = "" } }))
                    }
                    if picking { RtInstead(block: block, over: store.phase(day, block) == .over, other: $other, day: day, titled: false) } else {
                        TextField("Add a note", text: $note, axis: .vertical).lineLimit(1...5).rtCard(18)
                        RtRows {
                            NavigationLink { RtEventForm(day: day, block: block, done: done) } label: { line("Put an event in its place", "With its own time and length") }
                            endLink
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.horizontal, 20).padding(.top, 12).padding(.bottom, 24)
        }
        .scrollDismissesKeyboard(.interactively)
        .background(Paper.page)
        .safeAreaInset(edge: .bottom) {
            RtDuo {
                RtButton(title: picking ? "Save" : gone != nil ? (said ? "Save" : "OK") : mine == nil ? "Mark as cancelled" : "Take it off the day", sub: picking ? other.words : "", action: save)
                    .disabled(picking && other.isEmpty)
                if let a = gone, !picking {
                    RtButton(title: "Undo", strong: false) {
                        withAnimation { store.undo(a) }
                        Haptic.tap()
                        done()
                    }
                }
            }
            .padding(.horizontal, 20).padding(.top, 10).padding(.bottom, 12)
            .background(Paper.page)
        }
        .navigationBarTitleDisplayMode(.inline)
        .onAppear {
            guard !ready else { return }
            ready = true
            if start == "else" { picking = true; other = picked ?? RtOther() } else { reason = start.isEmpty ? gone?.reason ?? "" : start }
            note = gone?.note ?? ""
        }
    }

    private var endLink: some View {
        NavigationLink { RtEndDay(day: day, block: block, done: done) } label: {
            line(isToday ? "Nothing more today" : "Nothing that day", "No work, gym or game alarms")
        }
    }

    private func line(_ title: String, _ sub: String) -> some View {
        HStack(spacing: 12) {
            VStack(alignment: .leading, spacing: 2) {
                Text(title).foregroundStyle(Color.primary)
                Text(sub).font(.subheadline).foregroundStyle(Color.secondary)
            }
            Spacer(minLength: 8)
            Image(systemName: "chevron.right").font(.footnote.weight(.semibold)).foregroundStyle(.tertiary)
        }
        .padding(.horizontal, 16).padding(.vertical, 10)
        .contentShape(Rectangle())
    }

    private func save() {
        if gone != nil && !said { done(); return }
        let was = store.answers(day)[block.key], settled = was != nil && gone == nil && was?.choice != "going" && store.onNow(day, block) == nil
        if mine != nil { store.removeEvent(day, block.id); Haptic.done() } else if picking {
            let ahead = store.onNow(day, block) == nil && block.start > RTime.nowRel()
            if settled || !isToday || ahead {
                store.recordOther(day, block, other, from: settled ? store.startedAt(day, block) : nil,
                                  to: settled ? store.dayData(day).finished?[block.id] : nil)
                Haptic.done()
            } else { store.instead(day, block, other) }
        } else {
            let ran = reason == "overran" ? RtWhyNot.ran(day, block) : ""
            store.record(day, block, Routine.cancelChoice(block.kind), from: nil, to: nil,
                         note: [ran, words].filter { !$0.isEmpty }.joined(separator: ". "), reason: reason)
        }
        done()
    }
}

struct RtWhyNot: View {
    let day: String
    let block: RBlock
    @Binding var reason: String
    var picking: Binding<Bool>?
    @ObservedObject private var store = RoutineStore.shared

    var body: some View {
        RtGrid {
            let ran = Self.ran(day, block)
            if !ran.isEmpty { RtChip(title: ran, on: reason == "overran") { reason = reason == "overran" ? "" : "overran" } }
            if let picking { RtChip(title: store.phase(day, block) == .over ? "Did something else" : "Doing something else", on: picking.wrappedValue) { picking.wrappedValue.toggle() } }
            ForEach(Routine.lateFor(block.kind).filter { $0.id != "other" && $0.id != "overran" }, id: \.id) { r in
                RtChip(title: r.name, on: reason == r.id) { reason = reason == r.id ? "" : r.id }
            }
        }
    }

    @MainActor static func ran(_ day: String, _ b: RBlock) -> String {
        let s = RoutineStore.shared, ans = s.answers(day)
        func name(_ t: String) -> String {
            let n = t.components(separatedBy: " · ")[0].components(separatedBy: ": ")[0]
            return (n == "Free" ? "Free time" : n) + " ran over"
        }
        if day == RTime.today(), b.start <= RTime.nowRel() + 60, let o = s.on().first(where: { $0.block.key != b.key && $0.block.start <= b.start }) {
            return name(o.instead.isEmpty ? o.block.title : o.instead)
        }
        let before = s.blocks(day).last { x in
            guard x.start < b.start, x.key != b.key, x.kind != "wake", !RoutinePlan.isSmall(x), !s.isOff(x, day) else { return false }
            guard let a = ans[x.key] else { return true }
            return !RtDone.off(a)
        }
        return before.map { name($0.title) } ?? ""
    }
}
