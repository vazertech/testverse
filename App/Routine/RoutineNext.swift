import SwiftUI

extension RoutineStore {
    func tasks(_ day: String) -> [String: [String]] { dayData(day).tasks ?? [:] }

    private func shares(_ day: String, _ work: String, asking: String = "") -> (each: [String: [String]], left: [String]) {
        let lines = tasks(day)[work] ?? []
        guard !lines.isEmpty else { return ([:], []) }
        let list = blocks(day).filter { $0.kind == "work" && $0.work == work && $0.of.isEmpty }
        let said = answers(day)
        let slots: [RtNextRule.Slot] = list.map { b in
            let mine = b.key == asking, a = said[b.key], d = detail(day, b)
            if let a, a.choice == "done" { return .said(RtNextRule.parts(a.note)) }
            if !mine && (a != nil || isOff(b, day) || !d.instead.isEmpty) { return .off }
            if !d.note.isEmpty || d.bare == true { return .said(RtNextRule.parts(d.note)) }
            let passed = !mine && day <= RTime.today() && startedAt(day, b) == nil && !ticked(day, b) && missed(day, b)
            return passed ? .off : .open
        }
        let s = RtNextRule.share(lines, slots)
        return (Dictionary(zip(list.map(\.key), s.each), uniquingKeysWith: { a, _ in a }), s.left)
    }

    func plannedNote(_ day: String, _ b: RBlock) -> String {
        guard b.kind == "work", tasks(day)[b.work]?.isEmpty == false else { return "" }
        return RtInputsRule.join(shares(day, b.work, asking: b.key).each[b.key] ?? [], "")
    }
    func leftOver(_ day: String, _ work: String) -> [String] { shares(day, work).left }

    func aboutWork(_ day: String, _ b: RBlock) -> String {
        b.kind == "work" && answers(day)[b.key] == nil ? RtNextRule.parts(noteOn(day, b)).joined(separator: ", ") : ""
    }
}

@MainActor final class RtNextWork: ObservableObject {
    let day: String
    let kinds: [RtNextRule.Kind]
    private let store = RoutineStore.shared
    @Published private(set) var lines: [String: [String]]
    @Published private(set) var open = ""
    @Published var typed = ""

    init?(_ day: String) {
        let store = RoutineStore.shared, said = store.answers(day), today = day == RTime.today()
        kinds = RtNextRule.kinds(store.blocks(day).filter { b in
            !store.isOff(b, day) && said[b.key] == nil && !(today && store.missed(day, b))
        })
        self.day = day
        lines = store.tasks(day)
        guard let first = kinds.first(where: { (lines[$0.work] ?? []).isEmpty }) ?? kinds.first else { return nil }
        open = first.work
    }

    func has(_ work: String, _ t: String) -> Bool { lines[work]?.contains(t) == true }

    func pick(_ work: String, _ t: String) {
        var l = lines[work] ?? []
        if let i = l.firstIndex(of: t) { l.remove(at: i) } else { l.append(t) }
        lines[work] = RtNextRule.tidy(l)
        keep()
    }

    func add() {
        guard !open.isEmpty, !typed.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else { typed = ""; return }
        lines[open] = RtNextRule.tidy((lines[open] ?? []) + [typed])
        typed = ""
        keep()
    }

    func turn(_ work: String) {
        add()
        open = open == work ? "" : work
    }

    func keep() {
        for k in kinds { store.setTasks(day, k.work, (lines[k.work] ?? []) + (k.work == open ? [typed] : [])) }
    }

    private func blocks(_ k: RtNextRule.Kind) -> [RBlock] { store.blocks(day).filter { k.keys.contains($0.id) } }
    func project(_ k: RtNextRule.Kind) -> String { blocks(k).first?.project ?? "" }
    func use(_ k: RtNextRule.Kind, _ p: String) {
        for b in blocks(k) where b.project != p { store.setProject(day, b, p, every: false) }
    }
}

struct RtFold: View {
    let title: String
    var sub = ""
    var side = ""
    let on: Bool
    let action: () -> Void
    var body: some View {
        let says: String = on ? "Open" : sub
        Button { withAnimation(.snappy(duration: 0.2)) { action() }; Haptic.tap() } label: {
            HStack(spacing: 12) {
                VStack(alignment: .leading, spacing: 3) {
                    Text(title).font(.body.weight(.semibold)).foregroundStyle(Color.primary)
                    if !sub.isEmpty { Text(sub).font(.subheadline).foregroundStyle(.secondary).lineLimit(2).multilineTextAlignment(.leading) }
                }
                Spacer(minLength: 8)
                if !side.isEmpty { Text(side).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary).lineLimit(1).fixedSize() }
                Image(systemName: "chevron.down").font(.footnote.weight(.semibold)).foregroundStyle(.tertiary).rotationEffect(.degrees(on ? 180 : 0))
            }
            .padding(.horizontal, 16).padding(.vertical, 8).frame(minHeight: 52)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityValue(says)
    }
}

struct RtNextView: View {
    @ObservedObject var next: RtNextWork
    var made: [String]?
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var pulse = PulseStore.shared
    @FocusState private var typing: Bool

    var body: some View {
        VStack(spacing: 8) { ForEach(next.kinds) { k in card(k) } }
    }

    private func card(_ k: RtNextRule.Kind) -> some View {
        let on = next.open == k.work
        return RtRows {
            head(k, on)
            if on { inside(k) }
        }
    }

    private func head(_ k: RtNextRule.Kind, _ on: Bool) -> some View {
        let has = (next.lines[k.work] ?? []).joined(separator: ", ")
        return RtFold(title: k.name, sub: on ? "" : has, side: k.times.joined(separator: ", "), on: on) { next.turn(k.work) }
    }

    @ViewBuilder private func inside(_ k: RtNextRule.Kind) -> some View {
        ForEach(options(k), id: \.self) { t in RtTick(title: t, on: next.has(k.work, t)) { next.pick(k.work, t) }.padding(.horizontal, 16) }
        HStack(spacing: 12) {
            Image(systemName: "plus.circle").font(.title3).foregroundStyle(Color.secondary.opacity(0.5))
            TextField("Add your own", text: $next.typed).focused($typing).submitLabel(.done)
                .onSubmit { if !next.typed.isEmpty { next.add(); typing = true } }
        }
        .padding(.horizontal, 16).frame(minHeight: 46)
        if ["focus", "mixed"].contains(k.work) && !projects.isEmpty {
            RtGrid { ForEach(projects, id: \.self) { p in RtChip(title: p, on: next.project(k) == p) { next.use(k, p) } } }
                .padding(.horizontal, 12).padding(.top, 6).padding(.bottom, 8)
        }
    }

    private var projects: [String] {
        let s = store.settings
        return Array(Set((s.projects + [s.focusProject]).filter { !$0.isEmpty })).sorted()
    }

    private func options(_ k: RtNextRule.Kind) -> [String] {
        let mine = next.lines[k.work] ?? []
        let others = next.kinds.filter { $0.work != k.work }.flatMap { next.lines[$0.work] ?? [] }
        var all: [String] = next.day > RTime.today() ? store.leftOver(RTime.today(), k.work) : []
        all += made ?? open(k.work)
        let offered: [String] = Array(RtNextRule.tidy(all.filter { !others.contains(RtInputsRule.short($0)) }).prefix(6))
        return offered + mine.filter { !offered.contains($0) }
    }

    private func open(_ work: String) -> [String] {
        let today = (pulse.lists?.today ?? []).filter { !$0.done }.map(\.text)
        if work == "assigned" {
            let all = (pulse.stats?.mine ?? []).filter { PulseStates.open($0.state) }
            let first = all.filter { $0.overdue || $0.hot }, rest = all.filter { !($0.overdue || $0.hot) }
            return (first + rest).map(\.title) + today
        }
        let todos = (pulse.lists?.todos ?? []).filter { !$0.done }.map(\.text)
        return work == "mixed" ? todos + today : today
    }
}

struct RtNextPage: View {
    let day: String
    let done: () -> Void
    private let both: Bool
    @State private var at: String
    @State private var next: RtNextWork?

    init(day: String, done: @escaping () -> Void) {
        let today = RTime.today(), first = RtNextWork(day)
        self.day = day
        self.done = done
        both = day == today && first != nil
        let evening = RTime.nowRel() >= RTime.rel("20:00")
        let d = day == today && (first == nil || evening) ? RTime.add(today, 1) : day
        _at = State(initialValue: d)
        _next = State(initialValue: d == day ? first : RtNextWork(d))
    }

    private var title: String {
        at == RTime.today() ? "What will you work on today?" : at == RTime.add(RTime.today(), 1) ? "What will you work on tomorrow?" : "What will you work on?"
    }

    var body: some View {
        RtForm(title: title, button: "Save", sub: RTime.date(at)?.formatted(.dateTime.weekday(.wide).day().month()) ?? "") {
            Keyboard.hide()
            next?.add()
            Haptic.done()
            done()
        } content: {
            if both {
                RtPick(options: [(RTime.today(), "Today"), (RTime.add(RTime.today(), 1), "Tomorrow")], value: Binding(get: { at }, set: { d in
                    next?.add()
                    at = d
                    next = RtNextWork(d)
                }))
            }
            if let next { RtNextView(next: next).id(at) } else { Text("No work planned that day.").foregroundStyle(.secondary) }
        }
        .onDisappear { next?.keep() }
    }
}
