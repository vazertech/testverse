import SwiftUI

extension RoutineStore {
    func ticked(_ day: String, _ b: RBlock) -> Bool {
        guard let list = dayData(day).ahead, list.contains(b.key) else { return false }
        return answers(day)[b.key] == nil && !begun(day, b)
    }

    func settled(_ day: String, _ b: RBlock) -> Bool { begun(day, b) || ticked(day, b) }

    private func cur(_ day: String, _ now: Date) -> Int {
        let today = RTime.today(now)
        return day == today ? RTime.nowRel(now) : day < today ? 2880 : -1
    }

    func canTick(_ day: String, _ b: RBlock, _ now: Date = Date()) -> Bool {
        guard b.of.isEmpty, answers(day)[b.key] == nil, !isOff(b, day), !begun(day, b), dayData(day).finished?[b.id] == nil else { return false }
        if b.kind == "meal" && food(day, b).isEmpty { return false }
        return Routine.canTick(b, cur: cur(day, now))
    }

    func missed(_ day: String, _ b: RBlock, _ now: Date = Date()) -> Bool {
        Routine.planEnd(blocks(day), b.key) <= cur(day, now)
    }

    func tick(_ day: String, _ b: RBlock) { tick(day, [b.key: !ticked(day, b)]) }

    func tick(_ day: String, _ marks: [String: Bool]) {
        let now = Date(), list = blocks(day)
        let at: Int = day == RTime.today(now) ? RTime.nowRel(now) : -1
        let due: [String] = list.filter { $0.of.isEmpty && $0.start <= at && marks[$0.key] == true }.map { $0.key }
        setAhead(day, marks)
        fileAhead(now)
        Haptic.done()
        Task { for k in due { await RoutineSync.shared.hush(day, k) } }
    }

    func fileAhead(_ now: Date = Date()) {
        for day in aheadDays where day <= RTime.today(now) {
            let list = blocks(day)
            for b in list where b.of.isEmpty && ticked(day, b) && !isOff(b, day) && missed(day, b, now) {
                guard let choice = Routine.planned(b.kind) else { continue }
                let words = detail(day, b).note
                var at = b.at
                if b.kind == "meal", let s = dayData(day).started?[b.id], RTime.rel(s) >= b.start - 60 { at = s }
                let when = at
                quietly {
                    record(day, b, choice, from: nil, to: nil, project: b.project, items: usualItems(day, b), note: words, at: when, open: b.kind == "meal")
                }
            }
            if day < RTime.today(now), let left = dayData(day).ahead {
                setAhead(day, Dictionary(uniqueKeysWithValues: left.map { ($0, false) }))
            }
        }
    }
}

enum RtTickWord {
    static func menu(_ b: RBlock, on: Bool, late: Bool = false) -> String {
        if !Routine.aloud(b) { return on ? "Remind me" : "Don't remind me" }
        return on ? "Let it ring" : late ? "Went to plan" : "Goes to plan, don't ring"
    }
    static func swipe(_ b: RBlock, on: Bool) -> String {
        if !Routine.aloud(b) { return on ? "Remind me" : "Don't remind" }
        return on ? "Let it ring" : "Goes to plan"
    }
}

struct RtAheadTick: View {
    let title: String
    let on: Bool
    let action: () -> Void
    var body: some View {
        Button(action: action) {
            Image(systemName: on ? "checkmark.circle.fill" : "circle").font(.title3)
                .foregroundStyle(on ? Color.primary : Color.secondary.opacity(0.45))
                .frame(width: 28, height: 28).contentShape(Rectangle().inset(by: -9))
        }
        .buttonStyle(.plain)
        .accessibilityLabel(title + " goes to plan")
        .accessibilityAddTraits(on ? .isSelected : [])
    }
}

struct RtTickOff: View {
    let day: String
    let done: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @State private var marks: [String: Bool] = [:]
    @State private var list: [RBlock] = []
    @State private var over: Set<String> = []

    private static let says = "Doesn't ring, and counts as done once its time is over. Untick it to let it ring."
    private static let night = " For Bed only the reminders stop: in the morning you say when you went."

    private static let food = " A meal only gets its time: add what you ate when you like."

    private func on(_ b: RBlock) -> Bool { marks[b.key] ?? store.ticked(day, b) }
    private var changes: [String: Bool] { marks.filter { m in list.contains { $0.key == m.key && store.ticked(day, $0) != m.value } } }

    var body: some View {
        let missed = list.filter { over.contains($0.key) }, next = list.filter { !over.contains($0.key) }
        RtForm(title: "Tick off as planned", button: "Save", ready: !changes.isEmpty, action: {
            store.tick(day, changes)
            done()
        }) {
            if list.isEmpty { Text("Nothing left to tick on this day.").foregroundStyle(.secondary) }
            group("Not answered", "Counts as done at its planned time." + (missed.contains { $0.kind == "meal" } ? Self.food : ""), missed)
            group("Still to come", Self.says + (next.contains { $0.kind == "bed" } ? Self.night : ""), next)
        }
        .onAppear {
            guard list.isEmpty else { return }
            list = store.blocks(day).filter { store.canTick(day, $0) }
            over = Set(list.filter { store.missed(day, $0) }.map { $0.key })
        }
    }

    @ViewBuilder private func group(_ title: String, _ says: String, _ all: [RBlock]) -> some View {
        if !all.isEmpty {
            let full = all.allSatisfy { on($0) }
            VStack(alignment: .leading, spacing: 6) {
                HStack {
                    RtHeading(text: title)
                    Spacer(minLength: 8)
                    RtChip(title: full ? "None" : "All", on: false) { for b in all { marks[b.key] = !full } }
                }
                ForEach(all) { b in RtTick(title: b.bare, side: b.at, on: on(b)) { marks[b.key] = !on(b) } }
                Text(says).font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true).padding(.top, 4)
            }
        }
    }
}
