import SwiftUI

struct V2WorkPlan: View {
    private struct Open: Identifiable { let id: String }

    private struct Sketch {
        var slots: [WorkSlot] = []
        var base: [String: String] = [:]
        var fixed: Set<String> = []
        var need: [String: Int] = [:]
        var turns: [WorkRule.Turn] = []
        var loads: [WorkRule.Load] = []
        func turned(_ s: WorkSlot) -> Bool { !fixed.contains(s.id) && base[s.key] != nil && base[s.key] != s.work }
    }

    private let made: V2WorkMade?
    private let close: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var pulse = PulseStore.shared
    @State private var day: String
    @State private var hand: [String: String] = [:]
    @State private var auto = true
    @State private var kind = "assigned"
    @State private var line = ""
    @State private var pool: [WorkOffer] = []
    @State private var added: [String: String] = [:]
    @State private var allItems = false
    @State private var allOffers = false
    @State private var item: Open?
    @FocusState private var typing: Bool

    @MainActor init(day: String, kind: String? = nil, made: V2WorkMade? = nil, close: @escaping () -> Void) {
        self.made = made
        self.close = close
        _day = State(initialValue: day)
        let s = Self.start(day)
        _hand = State(initialValue: s.hand)
        _auto = State(initialValue: s.auto)
        let need = RoutineStore.shared.needs(day, made: made?.offers)
        let k = kind ?? WorkRule.kinds.max { (need[$0] ?? 0) < (need[$1] ?? 0) } ?? "assigned"
        _kind = State(initialValue: k)
        _pool = State(initialValue: Self.offers(k, made))
    }

    @MainActor private static func start(_ day: String) -> (hand: [String: String], auto: Bool) {
        let store = RoutineStore.shared
        let d = store.dayData(day), base = store.plannedWork(day)
        return ((d.works ?? [:]).filter { base[$0.key] != nil && base[$0.key] != $0.value }, d.worksSet != true)
    }
    @MainActor private static func offers(_ kind: String, _ made: V2WorkMade?) -> [WorkOffer] {
        if let made { return RoutineStore.shared.offers(kind, made: made.offers[kind] ?? []) }
        return RoutineStore.shared.offers(kind)
    }

    private func sketch() -> Sketch {
        var s = Sketch()
        s.base = store.plannedWork(day)
        s.need = store.needs(day, made: made?.offers)
        let plain = store.workSlots(day)
        s.fixed = Set(plain.filter(\.fixed).map(\.id))
        let held: [WorkSlot] = plain.map { slot in
            var x = slot
            guard !x.fixed else { return x }
            x.work = s.base[x.key] ?? x.work
            if let k = hand[x.key] { x.work = k; x.fixed = true }
            return x
        }
        s.turns = WorkRule.turns(s.need, held)
        s.slots = auto ? WorkRule.turned(held, s.turns) : held
        s.loads = WorkRule.loads(s.need, s.slots)
        return s
    }

    private var today: String { RTime.today() }
    private var word: String { WorkDays.cap(WorkDays.name(day)) }
    private var choice: Bool { (day == today || day == RTime.add(today, 1)) && !store.workSlots(today).isEmpty }

    var body: some View {
        let s = sketch()
        V2OpenedPage("Plan the work", sub: word + Self.total(s), backIcon: "xmark", back: close,
                     trailing: { V2TopButton("plus", "Add work", main: true) { typing = true } }) {
            if choice {
                V2Segments(options: [(today, "Today"), (RTime.add(today, 1), "Tomorrow")], pick: Binding(get: { day }, set: { go($0) })).padding(.top, 14)
            }
            balance(s).padding(.top, choice ? 14 : 0)
            lists(s)
        }
        .scrollDismissesKeyboard(.interactively)
        .safeAreaInset(edge: .bottom) {
            if !typing {
                V2Button("Done", .red) { Haptic.done(); keep(true); close() }.padding(.horizontal, V2.side).padding(.vertical, 8).background(Skin.page.ignoresSafeArea())
            }
        }
        .sheet(item: $item, onDismiss: { StatusBar.light() }) { i in V2WorkItem(id: i.id) { item = nil } }
        .onAppear { StatusBar.light() }
        .onChange(of: kind) { _, k in
            pool = Self.offers(k, made)
            added = [:]
            allItems = false
            allOffers = false
        }
    }

    private static func total(_ s: Sketch) -> String {
        let m = s.slots.map(\.mins).reduce(0, +)
        return m == 0 ? "" : ", " + Routine.span(m) + " of work slots"
    }

    private func go(_ d: String) {
        guard d != day else { return }
        withAnimation(Mo.spring) {
            day = d
            let s = Self.start(d)
            hand = s.hand
            auto = s.auto
        }
    }

    private func keep(_ done: Bool) {
        let s = sketch()
        var new: [String: String?] = [:]
        for x in s.slots where !s.fixed.contains(x.id) {
            let own: String? = s.base[x.key] == x.work ? nil : x.work
            new.updateValue(own, forKey: x.key)
        }
        store.setWorks(day, new, set: done && (day <= today || RTime.nowRel() >= RTime.rel(WorkRule.evening)))
    }

    private func balance(_ s: Sketch) -> some View {
        let all = s.need.values.reduce(0, +)
        return MoCard("Work and slots", side: all == 0 ? "" : MoColumns.hours(all) + " to do") {
            MoWords(said(s), size: 25)
            if !s.slots.isEmpty {
                MoColumns(columns: s.loads.map { l in MoColumns.Column(id: l.work, name: Self.short[l.work] ?? l.work, need: l.need, have: l.have) }, pick: kind) { k in kind = k }
                    .padding(.top, 22)
                MoSlots(slots: s.slots.map { x in MoSlots.Slot(id: x.id, at: x.at, work: x.work, turned: s.turned(x), fixed: s.fixed.contains(x.id)) }) { id, k in turn(id, k, s) }
                    .padding(.top, 22)
                change(s)
            }
        }
    }
    static let short = ["assigned": "Assigned", "team": "Team", "focus": "Focus", "mixed": "Mixed"]

    private func said(_ s: Sketch) -> [MoWords.Part] {
        if s.slots.isEmpty { return [.init("No work " + WorkDays.name(day) + "."), .init("What you add waits for the next slot.", dim: true)] }
        if s.need.values.reduce(0, +) == 0 { return [.init("Nothing to do yet."), .init("Add work, and the slots follow.", dim: true)] }
        let moved = s.slots.filter { s.turned($0) }
        if let first = moved.first {
            let names = Set(moved.map(\.work)), name = Routine.workNames[first.work] ?? first.work
            if names.count == 1 {
                let times = moved.map(\.at).joined(separator: " and ")
                return [.init(name + " has the most to do."), .init(times + (moved.count == 1 ? " turns into it." : " turn into it."), dim: true)]
            }
            return [.init("\(moved.count) slots turned."), .init("The rest stays as planned.", dim: true)]
        }
        if let most = s.loads.max(by: { $0.short < $1.short }), most.short >= 15 {
            let name = Routine.workNames[most.work] ?? most.work
            return [.init(name + " doesn't fit."), .init(Routine.span(WorkPlanRound.near(most.short)) + " of it goes on to later days.", dim: true)]
        }
        return [.init("It all fits."), .init("Nothing has to move.", dim: true)]
    }

    @ViewBuilder private func change(_ s: Sketch) -> some View {
        let moved = s.slots.contains { s.turned($0) }
        if moved {
            MoPill("Keep as planned") { set([:]) }.padding(.top, 20)
        } else if !auto && !s.turns.isEmpty {
            MoPill("Balance it") { set(Dictionary(s.turns.compactMap { t in s.slots.first { $0.id == t.slot }.map { ($0.key, t.to) } }, uniquingKeysWith: { a, _ in a })) }
                .padding(.top, 20)
        }
    }
    private func set(_ new: [String: String]) {
        withAnimation(Mo.spring) { hand = new; auto = false }
        var all: [String: String?] = [:]
        for k in store.plannedWork(day).keys { all.updateValue(new[k], forKey: k) }
        store.setWorks(day, all)
    }

    private func turn(_ id: String, _ k: String, _ s: Sketch) {
        guard let x = s.slots.first(where: { $0.id == id }), x.work != k else { return }
        V2.haptic()
        let own: String? = s.base[x.key] == k ? nil : k
        withAnimation(Mo.spring) { hand[x.key] = k; store.setWorks(day, [x.key: own]) }
    }

    private func lists(_ s: Sketch) -> some View {
        let mine = store.work.filter { $0.work == kind && $0.done == nil }, few = allItems ? mine : Array(mine.prefix(7))
        let slots = store.workBoard.slots.filter { $0.day != day } + s.slots
        let laid = WorkRule.lay(kind, store.work, slots), need = s.need[kind] ?? 0
        return VStack(alignment: .leading, spacing: 0) {
            V2Names(names: WorkRule.kinds.map { k in (k, Self.short[k] ?? k) }, pick: $kind, count: need == 0 ? "" : MoColumns.hours(need)).padding(.top, 20)
            ForEach(few) { i in row(i, slots, laid) }
            if mine.count > few.count { V2Link("All \(mine.count)") { withAnimation(.snappy(duration: 0.25)) { allItems = true } }.padding(.leading, 8) }
            V2WorkField(hint: "Add " + RoutineStore.low(Routine.workNames[kind] ?? "work"), text: $line, typing: $typing) {
                withAnimation(Mo.spring) { _ = store.addWork(line, kind, from: day) }
                line = ""
            }
            offered
            finished
        }
    }

    private func row(_ i: WorkItem, _ slots: [WorkSlot], _ laid: WorkRule.Laid) -> some View {
        let at = slots.filter { laid.each[$0.id]?.contains(i.id) == true }.min { ($0.day, RTime.rel($0.at)) < ($1.day, RTime.rel($1.at)) }
        var w: [String] = [at.map { WorkDays.cap(WorkDays.when($0, from: day)) } ?? "Not in the next two weeks"]
        if let p = i.pulse { w.append(p) }
        return V2WorkRow(item: i, sub: w.joined(separator: ", "), side: Routine.span(WorkRule.need(i, store.work)),
                         tick: { withAnimation(Mo.spring) { store.setDone(i.id, true) } }, open: { item = Open(id: i.id) }, later: { after(i.id) }, laterWord: "Day after")
            .contextMenu {
                Button { withAnimation(Mo.spring) { up(i.id) } } label: { Label("Put it first", systemImage: "arrow.up.to.line") }
                Button { after(i.id) } label: { Label("Day after", systemImage: "forward.end") }
                Button { item = Open(id: i.id) } label: { Label("Change", systemImage: "pencil") }
                Button(role: .destructive) { withAnimation(Mo.spring) { store.dropWork(i.id) } } label: { Label("Remove", systemImage: "trash") }
            }
    }

    private func after(_ id: String) { withAnimation(Mo.spring) { store.changeWork(id) { $0.from = RTime.add(day, 1); $0.pin = nil; $0.after = nil } } }

    @ViewBuilder private var finished: some View {
        let did = store.doneToday(kind)
        if !did.isEmpty {
            V2Section("Done today", count: "\(did.count)") {
                ForEach(did) { i in
                    V2WorkRow(item: i, sub: i.pulse ?? "", tick: { withAnimation(Mo.spring) { store.setDone(i.id, false) } }, open: { item = Open(id: i.id) })
                }
            }
        }
    }

    private func up(_ id: String) {
        store.setWork { l in
            guard let n = l.firstIndex(where: { $0.id == id }) else { return }
            var x = l.remove(at: n)
            x.pin = nil; x.after = nil
            l.insert(x, at: 0)
        }
    }

    @ViewBuilder private var offered: some View {
        if !pool.isEmpty {
            let few = allOffers ? pool : Array(pool.prefix(6))
            let from = WorkOffer.from(kind, pool)
            V2Section(from, count: "\(pool.count)") {
                ForEach(few) { o in
                    V2Row(o.title, sub: o.line == from ? "" : o.line) { V2WorkAdd(on: added[o.id] != nil) { add(o) } }
                }
                if pool.count > few.count { V2Link("All \(pool.count)") { withAnimation(.snappy(duration: 0.25)) { allOffers = true } }.padding(.leading, 8) }
            }
        }
    }

    private func add(_ o: WorkOffer) {
        withAnimation(Mo.spring) {
            if let i = added[o.id] {
                store.dropWork(i)
                added[o.id] = nil
            } else {
                added[o.id] = store.addWork(o.title, kind, from: day, pulse: o.pulse, line: o.ref)
            }
        }
    }
}

enum WorkPlanRound {
    static func near(_ mins: Int) -> Int { mins < 60 ? mins : (mins + 7) / 15 * 15 }
}

struct V2WorkAdd: View {
    let on: Bool
    let tap: () -> Void

    var body: some View {
        Button { Haptic.tap(); tap() } label: {
            HStack(spacing: 5) {
                if on { Image(systemName: "checkmark").font(.system(size: 12, weight: .semibold)).transition(.scale.combined(with: .opacity)) }
                Text(on ? "Added" : "Add").font(.system(size: 15, weight: .semibold)).contentTransition(.opacity)
            }
            .foregroundStyle(on ? Skin.page : Skin.ink)
            .padding(.horizontal, 14).frame(height: 36)
            .background(Capsule().fill(on ? Skin.ink : Skin.soft2))
            .contentShape(Capsule())
        }
        .buttonStyle(PressStyle())
    }
}

struct V2WorkCard: View {
    let day: String
    let now: Date
    var made: V2WorkMade?
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var pulse = PulseStore.shared

    private enum Face { case on(RBlock, [WorkItem]), night([WorkRule.Load]), next(RBlock, [WorkItem]), none }

    private var face: Face {
        let b = store.on(now).first { $0.block.kind == "work" && !$0.block.work.isEmpty && $0.instead.isEmpty }?.block
        let plans = b.map { RtNextRule.asks($0, cur: RTime.nowRel(now)) } ?? (RTime.nowRel(now) >= RTime.rel(WorkRule.evening))
        if plans, store.dayData(RTime.add(day, 1)).worksSet != true {
            let d = RTime.add(day, 1), slots = store.workSlots(d)
            if !slots.isEmpty { return .night(WorkRule.loads(store.needs(d, made: made?.offers), slots)) }
        }
        if let b { return .on(b, store.carried(WorkRule.tag(day, b.key))) }
        guard let s = store.workBoard.slots.first(where: { $0.day == day }), let n = store.blocks(day).first(where: { $0.id == s.key }) else { return .none }
        let items = store.carried(s.id)
        return items.isEmpty ? .none : .next(n, items)
    }

    var body: some View {
        switch face {
        case .on(let b, let items): on(b, items)
        case .night(let loads): night(loads)
        case .next(let b, let items): next(b, items)
        case .none: EmptyView()
        }
    }

    private func name(_ b: RBlock) -> String { Routine.workNames[b.work] ?? b.bare }
    private func open(_ b: RBlock) { _ = RtInputs.shared.openWork(day, b.id) }
    private func more(_ items: [WorkItem]) -> String { items.count > 1 ? "\(items.count - 1) more" : "" }

    private func on(_ b: RBlock, _ items: [WorkItem]) -> some View {
        let tag = WorkRule.tag(day, b.key)
        return MoCard((items.isEmpty ? name(b) : "Up now") + (b.project.isEmpty ? "" : ", " + b.project), side: more(items)) {
            Button { V2.haptic(); open(b) } label: {
                MoWords(items.first?.title ?? "What are you working on?", size: items.first.map { V2Work.size($0.title) - 2 } ?? 26).contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityHint("Opens this slot's work")
            if let i = items.first {
                HStack(spacing: 10) {
                    MoSlide(title: "Slide when done") { store.setDone(i.id, true, in: tag) }.id(i.id)
                    MoRound("forward.end.fill", "Later") { withAnimation(Mo.spring) { store.later(i.id, tag) } }
                }
                .padding(.top, 18)
            } else {
                MoPill("Add work", main: true) { open(b) }.padding(.top, 18)
            }
        }
    }

    private func night(_ loads: [WorkRule.Load]) -> some View {
        let most = loads.max { $0.short < $1.short }, need = loads.map(\.need).reduce(0, +), have = loads.map(\.have).reduce(0, +)
        var parts: [MoWords.Part] = [.init("What will you work on tomorrow?")]
        if let most, most.short >= 15 { parts.append(.init((Routine.workNames[most.work] ?? most.work) + " needs more room.", dim: true)) }
        return MoCard("Tomorrow", side: MoColumns.hours(need) + " to do, " + MoColumns.hours(have) + " of slots") {
            MoWords(parts, size: 26)
            MoColumns(columns: loads.map { l in MoColumns.Column(id: l.work, name: l.work, need: l.need, have: l.have) }, height: 44, words: false)
                .allowsHitTesting(false).padding(.top, 18)
            MoPill("Plan tomorrow", main: true) { RtInputs.shared.openPlan(RTime.add(day, 1)) }.padding(.top, 18)
        }
    }

    private func next(_ b: RBlock, _ items: [WorkItem]) -> some View {
        Button { V2.haptic(); open(b) } label: {
            MoCard(name(b) + " at " + b.at, side: more(items)) { MoWords(items[0].title, size: 24) }.contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
        .accessibilityHint("Opens this slot's work")
    }
}
