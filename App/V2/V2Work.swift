import SwiftUI

struct V2WorkMade {
    var offers: [String: [WorkOffer]] = [:]
    var slide: CGFloat = 0
    var card: CGFloat = 0
    var item = ""
}

enum WorkDays {
    private static let long: DateFormatter = {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_GB")
        f.dateFormat = "EEEE"
        return f
    }()
    static func name(_ day: String) -> String {
        let today = RTime.today()
        if day == today { return "today" }
        if day == RTime.add(today, 1) { return "tomorrow" }
        if day > today && day < RTime.add(today, 7), let d = RTime.date(day) { return long.string(from: d) }
        return V2HealthDay.full(day)
    }
    static func cap(_ s: String) -> String { s.prefix(1).uppercased() + s.dropFirst() }
    static func when(_ s: WorkSlot, from day: String) -> String { s.day == day ? s.at : name(s.day) + " at " + s.at }
}

struct V2Work: View {
    private struct Spot: Equatable { let day: String; let id: String }
    private struct Up: Identifiable {
        let what: String
        var item = ""
        var id: String { what + item }
    }
    private enum Stand { case on, waits, ahead, over, off }

    private struct Sight {
        let stand: Stand
        let tag: String
        let items: [WorkItem]
        let did: [WorkItem]
        let hours: Int
        let offers: [WorkOffer]
        let next: [WorkSlot]
        var open: Bool { stand == .on || stand == .waits || stand == .ahead }
    }

    private let start: Spot
    private let made: V2WorkMade?
    private let close: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var pulse = PulseStore.shared
    @State private var trail: [Spot] = []
    @State private var now = Date()
    @State private var up: Up?
    @State private var other: RtInputsState?
    @State private var line = ""
    @State private var allNext = false
    @FocusState private var typing: Bool
    private static let tick = Timer.publish(every: 30, on: .main, in: .common).autoconnect()

    init(day: String, id: String, made: V2WorkMade? = nil, close: @escaping () -> Void) {
        start = Spot(day: day, id: id)
        self.made = made
        self.close = close
        if let i = made?.item, !i.isEmpty { _up = State(initialValue: Up(what: "item", item: i)) }
    }

    private var day: String { (trail.last ?? start).day }
    private var block: RBlock? { store.workPiece(day, (trail.last ?? start).id) }

    var body: some View {
        Group {
            if let b = block {
                page(b, sight(b))
            } else {
                V2OpenedPage("Work", backIcon: "xmark", back: back) { V2Empty(title: "This slot is gone", text: "The day was changed.") }
            }
        }
        .onReceive(Self.tick) { t in now = t }
        .sheet(item: $up, onDismiss: shut) { u in sheet(u) }
        .onAppear { StatusBar.light() }
    }

    private func sight(_ b: RBlock) -> Sight {
        let tag = WorkRule.tag(day, b.key), s = stand(b)
        return Sight(stand: s, tag: tag, items: store.carried(tag), did: store.doneIn(tag), hours: store.hours(b.work, made: made?.offers),
                     offers: made.map { store.offers(b.work, made: $0.offers[b.work] ?? []) } ?? store.offers(b.work),
                     next: coming(b, tag))
    }

    private func stand(_ b: RBlock) -> Stand {
        if day == RTime.today(now), store.onNow(day, b, now) != nil { return .on }
        if let a = store.answers(day)[b.key], a.choice != "going" { return RtDone.off(a) ? .off : .over }
        if store.isOff(b, day) { return .off }
        let today = RTime.today(now)
        if day != today { return day < today ? .over : .ahead }
        if store.dayData(day).finished?[b.id] != nil || store.missed(day, b, now) { return .over }
        return b.start <= RTime.nowRel(now) ? .waits : .ahead
    }

    private func coming(_ b: RBlock, _ tag: String) -> [WorkSlot] {
        store.workBoard.slots.filter { s in
            s.work == b.work && s.id != tag && (s.day > day || (s.day == day && RTime.rel(s.at) > b.start))
        }
    }

    private func back() { if trail.isEmpty { close() } else { withAnimation(.snappy(duration: 0.25)) { _ = trail.removeLast() } } }

    private func page(_ b: RBlock, _ s: Sight) -> some View {
        V2OpenedPage(Routine.workNames[b.work] ?? b.bare, sub: sub(b, s), backIcon: trail.isEmpty ? "xmark" : "chevron.left", back: back,
                     trailing: { tools(b, s) }) {
            card(b, s)
            squares(b, s).padding(.top, 2)
            rows(b, s)
            if s.open && s.hours > 0 { through(b, s).padding(.top, 18) }
            nexts(b, s)
            deck(b, s)
            if ["focus", "mixed"].contains(b.work) && s.stand != .off { project(b) }
            dones(s)
        }
        .scrollDismissesKeyboard(.interactively)
        .id(s.tag)
    }

    private func sub(_ b: RBlock, _ s: Sight) -> String {
        var w = b.at + " to " + b.endClock
        if day != RTime.today(now) { w = WorkDays.cap(WorkDays.name(day)) + ", " + w }
        switch s.stand {
        case .on: if let t = store.startedAt(day, b) { w += ", on since " + t }
        case .waits: w += ", waits for you"
        case .over: if let r = store.ranLine(day, b) { w = r }
        case .off: w += ", called off"
        case .ahead: break
        }
        return w
    }

    private func tools(_ b: RBlock, _ s: Sight) -> some View {
        HStack(spacing: 10) {
            if s.stand != .off { V2TopButton("plus", "Add work", main: true) { typing = true } }
            Menu { menu(b, s) } label: { V2TopButton.face("ellipsis") }.accessibilityLabel("More")
        }
    }

    @ViewBuilder private func menu(_ b: RBlock, _ s: Sight) -> some View {
        Button { up = Up(what: "plan") } label: { Label("Plan the work", systemImage: "list.bullet") }
        if s.open && !RtNextRule.asks(b, cur: 0) {
            Menu {
                ForEach(WorkRule.kinds, id: \.self) { k in
                    Button { turn(b, k) } label: {
                        if k == b.work { Label(Routine.workNames[k] ?? k, systemImage: "checkmark") } else { Text(Routine.workNames[k] ?? k) }
                    }
                }
            } label: { Label("Turn into", systemImage: "arrow.triangle.2.circlepath") }
        }
        if let a = taken(b, s) { Button { back(a) } label: { Label("On again", systemImage: "arrow.uturn.backward") } }
        if day <= RTime.today(now) && s.stand != .off && s.stand != .ahead {
            Button { elsewhere(b) } label: { Label(s.stand == .on ? "Doing something else" : "Did something else", systemImage: "arrow.triangle.swap") }
        }
        Button { up = Up(what: "details") } label: { Label("Times and details", systemImage: "clock") }
        if s.open { Button(role: .destructive) { drop(b) } label: { Label("Cancel this slot", systemImage: "xmark") } }
    }

    private func turn(_ b: RBlock, _ k: String) {
        guard k != b.work else { return }
        let own = store.plannedWork(day)[b.key] == k
        Haptic.tap()
        withAnimation(Mo.spring) { store.setWorks(day, [b.key: own ? nil : k]) }
    }

    private func elsewhere(_ b: RBlock) {
        let s = RtInputsState(day, b)
        s.turn(true)
        other = s
        up = Up(what: "else")
    }

    private func drop(_ b: RBlock) {
        Haptic.done()
        if withAnimation(Mo.spring, { store.drop(day, b) }) { up = Up(what: "cancel") }
    }

    private func taken(_ b: RBlock, _ s: Sight) -> RoutineAnswer? { s.stand == .off ? store.answers(day)[b.key] : nil }
    private func back(_ a: RoutineAnswer) { Haptic.tap(); withAnimation(Mo.spring) { store.undo(a) } }

    private func begin(_ b: RBlock) {
        guard store.step(day, b, now).direct else { up = Up(what: "details"); return }
        Haptic.done()
        withAnimation(Mo.spring) { store.start(day, id: b.id) }
        now = Date()
        let d = day
        Task { await RoutineSync.shared.hush(d, b.key) }
    }

    private func card(_ b: RBlock, _ s: Sight) -> some View {
        MoCard(label(s), side: s.open ? s.items.first.map { WorkRule.about(WorkRule.need($0, store.work)) } ?? "" : "") {
            words(b, s)
            controls(b, s)
        }
    }

    private func label(_ s: Sight) -> String {
        switch s.stand {
        case .on: return s.items.isEmpty ? "Nothing up now" : "Up now"
        case .waits, .ahead: return s.items.isEmpty ? "Still empty" : "First up"
        case .over: return "This slot is over"
        case .off: return "Called off"
        }
    }

    @ViewBuilder private func words(_ b: RBlock, _ s: Sight) -> some View {
        if s.open, let i = s.items.first {
            Button { V2.haptic(); up = Up(what: "item", item: i.id) } label: { MoWords(i.title, size: Self.size(i.title)).contentShape(Rectangle()) }
                .buttonStyle(.plain)
                .contextMenu { ways(i, s) }
                .accessibilityHint("Opens it")
            if let n = i.note, !n.isEmpty { Text(n).font(.system(size: 16)).foregroundStyle(Skin.mut).lineLimit(3).padding(.top, 8) }
        } else {
            MoWords(empty(b, s))
        }
    }

    static func size(_ t: String) -> CGFloat { t.count > 90 ? 21 : t.count > 48 ? 24 : 28 }

    private func empty(_ b: RBlock, _ s: Sight) -> [MoWords.Part] {
        let name = RoutineStore.low(Routine.workNames[b.work] ?? b.bare), after = s.next.first { !store.carried($0.id).isEmpty }
        switch s.stand {
        case .over:
            if s.did.isEmpty {
                if let n = store.answers(day)[b.key]?.note, !n.isEmpty { return [.init(n), .init("Nothing ticked. Tick what is done.", dim: true)] }
                return [.init("What did you do here?"), .init("Tick it below, or write it down.", dim: true)]
            }
            return [.init("\(s.did.count) done here."), .init(after.map { "What was left is in the slot " + Self.at($0, day) + "." } ?? "Nothing was left.", dim: true)]
        case .off:
            return [.init("No " + name + " here."), .init(after.map { "Its work is in the slot " + Self.at($0, day) + "." } ?? "", dim: true)]
        default:
            if !s.did.isEmpty { return [.init("All done here."), .init(s.offers.isEmpty ? "Add something, or enjoy the rest." : "Take the next one from below.", dim: true)] }
            return [.init("No " + name + " left."), .init("Add some, or give this slot to other work.", dim: true)]
        }
    }
    private static func at(_ s: WorkSlot, _ day: String) -> String { s.day == day ? "at " + s.at : WorkDays.when(s, from: day) }

    @ViewBuilder private func controls(_ b: RBlock, _ s: Sight) -> some View {
        switch s.stand {
        case .on:
            if let i = s.items.first {
                HStack(spacing: 10) {
                    MoSlide(title: "Slide when done", hold: made?.slide ?? 0) { done(i, s) }.id(i.id)
                    MoRound("forward.end.fill", "Later") { later(i, s) }
                }
                .padding(.top, 20)
            } else { give(b) }
        case .waits:
            MoPill(store.startWord(b), main: true) { begin(b) }.padding(.top, 20)
        case .ahead:
            if s.items.isEmpty { give(b) } else if day == RTime.today(now) {
                MoPill(store.startWord(b) + " now") { begin(b) }.padding(.top, 20)
            }
        case .over:
            if store.canTick(day, b, now) { MoPill("I worked on it", main: true) { Haptic.done(); withAnimation(Mo.spring) { store.tick(day, b) } }.padding(.top, 20) }
        case .off: if let a = taken(b, s) { MoPill("On again") { back(a) }.padding(.top, 20) }
        }
    }

    @ViewBuilder private func give(_ b: RBlock) -> some View {
        let most = WorkRule.loads(store.needs(day, made: made?.offers), store.workSlots(day)).filter { $0.work != b.work }.max { $0.short < $1.short }
        if let most, most.short >= 15, !RtNextRule.asks(b, cur: 0) {
            MoPill("Turn into " + RoutineStore.low(Routine.workNames[most.work] ?? most.work)) { turn(b, most.work) }.padding(.top, 20)
        }
    }

    private func done(_ i: WorkItem, _ s: Sight) { withAnimation(Mo.spring) { store.setDone(i.id, true, in: s.tag) } }
    private func later(_ i: WorkItem, _ s: Sight) { withAnimation(Mo.spring) { store.later(i.id, s.tag) } }

    @ViewBuilder private func ways(_ i: WorkItem, _ s: Sight) -> some View {
        Button { done(i, s) } label: { Label("Done", systemImage: "checkmark") }
        if s.open && s.items.first?.id != i.id {
            Button { withAnimation(Mo.spring) { store.first(i.id, s.tag) } } label: { Label("Do it first", systemImage: "arrow.up.to.line") }
        }
        if s.open { Button { later(i, s) } label: { Label("Later", systemImage: "forward.end") } }
        Button { up = Up(what: "item", item: i.id) } label: { Label("Change", systemImage: "pencil") }
        Button(role: .destructive) { withAnimation(Mo.spring) { store.dropWork(i.id) } } label: { Label("Remove", systemImage: "trash") }
    }

    private func squares(_ b: RBlock, _ s: Sight) -> some View {
        let all = s.did.count + s.items.count
        return HStack(spacing: 2) {
            MoCard("This slot", tall: true) {
                MoNumber(all == 0 ? "0" : "\(s.did.count) of \(all)", size: 38)
                Spacer(minLength: 18)
                MoPieces(done: s.did.count, all: all)
            }
            .accessibilityElement(children: .combine)
            Button { V2.haptic(); up = Up(what: "plan") } label: {
                MoCard("Work left", tall: true) {
                    MoNumber(MoColumns.hours(s.hours), size: 38)
                    Spacer(minLength: 14)
                    MoColumns(columns: small, pick: b.work, height: 34, words: false).allowsHitTesting(false)
                }
                .contentShape(Rectangle())
            }
            .buttonStyle(PressStyle())
            .accessibilityHint("Opens the plan")
        }
        .fixedSize(horizontal: false, vertical: true)
    }

    private var small: [MoColumns.Column] {
        let d = day < RTime.today(now) ? RTime.today(now) : day
        return WorkRule.loads(store.needs(d, made: made?.offers), store.workSlots(d)).map { l in
            MoColumns.Column(id: l.work, name: Routine.workNames[l.work] ?? l.work, need: l.need, have: l.have)
        }
    }

    private func rows(_ b: RBlock, _ s: Sight) -> some View {
        let list: [WorkItem] = s.open ? Array(s.items.dropFirst()) : s.stand == .over ? Array(store.work.filter { $0.work == b.work && $0.done == nil }.prefix(6)) : []
        let name = s.stand == .over ? "Was it one of these?" : list.isEmpty ? "Add to this slot" : "Then"
        return Group {
            if s.stand != .off {
                V2Section(name, count: s.open && !list.isEmpty ? Routine.span(list.map { WorkRule.need($0, store.work) }.reduce(0, +)) : "") {
                    ForEach(list) { i in row(i, b, s) }
                    V2WorkField(hint: s.stand == .over ? "Or write what it was" : "Add " + RoutineStore.low(Routine.workNames[b.work] ?? "work"), text: $line, typing: $typing) {
                        withAnimation(Mo.spring) { _ = store.addWork(line, b.work, from: day, tag: s.tag) }
                        line = ""
                    }
                }
            }
        }
    }

    private func row(_ i: WorkItem, _ b: RBlock, _ s: Sight) -> some View {
        V2WorkRow(item: i, sub: under(i, b, s), side: Routine.span(WorkRule.need(i, store.work)), tick: { done(i, s) }, open: { up = Up(what: "item", item: i.id) },
                  later: s.open ? { later(i, s) } : nil)
            .contextMenu { ways(i, s) }
    }

    private func under(_ i: WorkItem, _ b: RBlock, _ s: Sight) -> String {
        var w: [String] = []
        if let p = i.pulse { w.append(p) }
        if s.open {
            let end = store.workBoard.laid[b.work]?.ends[i.id]
            if let end, end != s.tag, let n = s.next.first(where: { $0.id == end }) { w.append("goes on until the slot " + Self.at(n, day)) }
            if end == nil { w.append("longer than the next two weeks") }
        }
        if let n = i.note, !n.isEmpty { w.append(n) }
        return WorkDays.cap(w.joined(separator: ", "))
    }

    private func through(_ b: RBlock, _ s: Sight) -> some View {
        var parts: [MoWords.Part] = [.init("More than two weeks", dim: true), .init("at this pace.")]
        if let end = store.clear(b.work, made: made?.offers) {
            let when: String = end.day == RTime.today(now) ? "today at " + end.at : WorkDays.name(end.day) + "."
            parts = [.init("Through", dim: true), .init(when)]
        }
        return MoCard("All " + RoutineStore.low(Routine.workNames[b.work] ?? "work"), side: MoColumns.hours(s.hours) + " left") {
            MoWords(parts)
            MoDays(days: week(b.work, s.hours)).padding(.top, 20)
        }
    }

    private func week(_ kind: String, _ hours: Int) -> [MoDays.Day] {
        let today = RTime.today(now), slots = store.workBoard.slots.filter { $0.work == kind }
        var left = hours, out: [MoDays.Day] = []
        for n in 0..<7 {
            let d = RTime.add(today, n), room = slots.filter { $0.day == d }.map(\.mins).reduce(0, +), used = min(left, room)
            left -= used
            out.append(MoDays.Day(id: d, letter: V2HealthDay.letters[V2HealthDay.weekday(d)], used: used, room: room, end: used > 0 && left == 0))
        }
        return out
    }

    @ViewBuilder private func nexts(_ b: RBlock, _ s: Sight) -> some View {
        let list = Array(s.next.prefix(allNext ? 12 : 2))
        if !list.isEmpty {
            V2Section("Next slots", link: s.next.count > 2 ? (allNext ? "Less" : "More") : "", go: { withAnimation(.snappy(duration: 0.25)) { allNext.toggle() } }) {
                ForEach(list) { n in
                    let has = store.carried(n.id)
                    V2Row(has.first?.title ?? "Nothing yet", sub: WorkDays.cap(WorkDays.name(n.day)) + (has.count > 1 ? ", and \(has.count - 1) more" : ""),
                          lead: .time(n.at), last: n.id == list.last?.id, action: { withAnimation(.snappy(duration: 0.25)) { allNext = false; trail.append(Spot(day: n.day, id: n.key)) } })
                }
            }
        }
    }

    @ViewBuilder private func deck(_ b: RBlock, _ s: Sight) -> some View {
        if !s.offers.isEmpty && s.stand != .off && s.stand != .over {
            let from = WorkOffer.from(b.work, s.offers)
            MoCard(from, side: "\(s.offers.count)") {
                MoDeck(cards: Array(s.offers.prefix(24)), under: from, hold: made?.card ?? 0) { o in
                    withAnimation(Mo.spring) { _ = store.addWork(o.title, b.work, from: day, tag: s.tag, pulse: o.pulse, line: o.ref) }
                }
            }
            .padding(.top, 18)
        }
    }

    private func project(_ b: RBlock) -> some View {
        RtProject(day: day, block: b, project: Binding(get: { b.project }, set: { _ in })) { p in store.setProject(day, b, p, every: false) }
            .font(.system(size: 17, weight: .medium))
            .frame(minHeight: 56)
            .padding(.horizontal, V2.side).padding(.top, 14)
    }

    @ViewBuilder private func dones(_ s: Sight) -> some View {
        if !s.did.isEmpty {
            V2Section("Done here", count: "\(s.did.count)") {
                ForEach(s.did) { i in
                    V2WorkRow(item: i, sub: i.pulse ?? "", side: "", tick: { withAnimation(Mo.spring) { store.setDone(i.id, false, in: s.tag) } }, open: { up = Up(what: "item", item: i.id) })
                }
            }
        }
    }

    @ViewBuilder private func sheet(_ u: Up) -> some View {
        switch u.what {
        case "item": V2WorkItem(id: u.item, tag: block.map { WorkRule.tag(day, $0.key) } ?? "") { up = nil }
        case "plan": V2WorkPlan(day: day < RTime.today() ? RTime.today() : day, made: made) { up = nil }
        case "else": if let other { RtInputsPage(state: other, alone: false) { up = nil } }
        case "cancel": if let b = block { NavigationStack { RtCancel(day: day, block: b) { up = nil } }.presentationDragIndicator(.visible) }
        default: if let b = block { BlockSheet(day: day, block: b) }
        }
    }

    private func shut() {
        StatusBar.light()
        now = Date()
        guard let s = other else { return }
        s.keep(leaving: true)
        other = nil
        if let b = block, store.insteadOn(day, b) != nil { close() }
    }
}

struct V2WorkRow: View {
    let item: WorkItem
    var sub = ""
    var side = ""
    let tick: () -> Void
    let open: () -> Void
    var later: (() -> Void)?
    var laterWord = "Later"

    private var did: Bool { item.done != nil }

    var body: some View {
        HStack(spacing: 0) {
            Button { Haptic.done(); tick() } label: {
                V2Check(state: did ? .done : .open).frame(width: 42, height: 56, alignment: .leading).contentShape(Rectangle())
            }
            .buttonStyle(PressStyle())
            Button { V2.haptic(); open() } label: {
                HStack(spacing: 10) {
                    VStack(alignment: .leading, spacing: 2) {
                        Text(item.title).font(.system(size: 17, weight: .medium)).lineLimit(2).foregroundStyle(did ? Skin.mut : Skin.ink)
                        if !sub.isEmpty { Text(sub).font(.system(size: 15)).foregroundStyle(Skin.mut).lineLimit(2) }
                    }
                    .multilineTextAlignment(.leading)
                    Spacer(minLength: 0)
                    if !side.isEmpty { Text(side).font(.system(size: 15)).monospacedDigit().foregroundStyle(Skin.mut) }
                }
                .padding(.vertical, 11)
                .frame(minHeight: 62)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
        }
        .overlay(alignment: .bottom) { Rectangle().fill(Skin.hair).frame(height: 1).padding(.leading, 42) }
        .padding(.horizontal, V2.side)
        .background(Skin.page)
        .modifier(PulseDrag(right: tick, left: later, rightIcon: did ? "arrow.uturn.backward" : "checkmark", leftIcon: "forward.end.fill",
                            rightWord: did ? "Not done" : "Done", leftWord: laterWord))
        .accessibilityActions { if let later { Button(laterWord) { later() } } }
        .transition(.opacity)
    }
}

struct V2WorkField: View {
    let hint: String
    @Binding var text: String
    var typing: FocusState<Bool>.Binding
    let add: () -> Void

    private var ready: Bool { !text.trimmingCharacters(in: .whitespaces).isEmpty }

    var body: some View {
        HStack(spacing: 0) {
            Image(systemName: "plus").font(.system(size: 15, weight: .semibold)).frame(width: 26, height: 26)
                .background(RoundedRectangle(cornerRadius: 7, style: .continuous).fill(Skin.soft))
                .frame(width: 42, alignment: .leading)
            TextField(hint, text: $text).font(.system(size: 17)).focused(typing).submitLabel(.next).onSubmit { go() }
            if ready {
                Button { go() } label: {
                    Text("Add").font(.system(size: 16, weight: .medium)).foregroundStyle(Skin.act).frame(minWidth: 44, minHeight: 44).contentShape(Rectangle())
                }
                .buttonStyle(.plain)
            }
        }
        .frame(minHeight: 62)
        .padding(.horizontal, V2.side)
        .contentShape(Rectangle())
        .onTapGesture { typing.wrappedValue = true }
    }

    private func go() {
        guard ready else { typing.wrappedValue = false; return }
        V2.haptic()
        add()
        typing.wrappedValue = true
    }
}

struct V2WorkItem: View {
    let id: String
    let tag: String
    let close: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var pulse = PulseStore.shared
    @State private var title: String
    @State private var note: String
    @State private var mins: Int
    @State private var said: Bool
    @State private var kind: String
    @State private var tall: CGFloat = 540

    @MainActor init(id: String, tag: String = "", close: @escaping () -> Void) {
        let store = RoutineStore.shared, i = store.item(id)
        self.id = id
        self.tag = tag
        self.close = close
        _title = State(initialValue: i?.title ?? "")
        _note = State(initialValue: i?.note ?? "")
        _mins = State(initialValue: i.map { WorkRule.need($0, store.work) } ?? 30)
        _said = State(initialValue: i?.mins != nil)
        _kind = State(initialValue: i?.work ?? "assigned")
    }

    private var item: WorkItem? { store.item(id) }
    private var did: Bool { item?.done != nil }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 0) {
                TextField("What is it?", text: $title, axis: .vertical).font(.system(size: 24, weight: .semibold)).lineLimit(1...5)
                    .padding(.horizontal, V2.side).padding(.top, 30).padding(.bottom, 18)
                MoCard("Needs about", side: said ? "" : "a guess") { MoRuler(steps: WorkRule.steps, value: $mins) }
                V2Segments(options: [("assigned", "Assigned"), ("team", "Team"), ("focus", "Focus"), ("mixed", "Mixed")], pick: $kind).padding(.top, 14)
                if !did { place }
                TextField("A note for it", text: $note, axis: .vertical).font(.system(size: 17)).lineLimit(1...6)
                    .padding(.horizontal, V2.side).padding(.vertical, 18)
                buttons
                if let p = item?.pulse, PulseStore.canMarkDoneOnPulse(p, state: state(p)) {
                    V2Row("Mark done on Pulse", sub: p, lead: .icon("checkmark.circle"), last: true, action: { PulseStore.shared.markDoneOnPulse(p) }).padding(.top, 10)
                }
                Button(role: .destructive) { withAnimation(Mo.spring) { store.dropWork(id) }; close() } label: {
                    Text("Remove").font(.system(size: 16, weight: .medium)).foregroundStyle(Skin.mut).frame(maxWidth: .infinity, minHeight: 52).contentShape(Rectangle())
                }
                .buttonStyle(.plain)
            }
            .padding(.bottom, 20)
            .onGeometryChange(for: CGFloat.self) { $0.size.height.rounded(.up) } action: { tall = $0 }
        }
        .scrollDismissesKeyboard(.interactively)
        .background(Skin.page.ignoresSafeArea())
        .foregroundStyle(Skin.ink)
        .presentationDetents([.height(tall), .large])
        .presentationDragIndicator(.visible)
        .onChange(of: mins) { _, _ in said = true }
        .onChange(of: kind) { _, _ in keep() }
        .onDisappear { keep() }
        .onReceive(NotificationCenter.default.publisher(for: UIApplication.willResignActiveNotification)) { _ in keep() }
    }

    private func state(_ key: String) -> String { pulse.stats?.mine.first { $0.key == key }?.state ?? "" }

    private var place: some View {
        let slots = store.workBoard.slots.filter { $0.work == kind }
        let here = slots.first { store.workBoard.items($0.id).contains(id) }, day = RTime.today()
        return Menu {
            Button { put(nil) } label: { Text("Where it fits") }
            ForEach(Array(slots.prefix(8))) { s in
                Button { put(s.id) } label: {
                    if s.id == here?.id { Label(WorkDays.cap(WorkDays.when(s, from: "")), systemImage: "checkmark") } else { Text(WorkDays.cap(WorkDays.when(s, from: ""))) }
                }
            }
        } label: {
            HStack {
                Text("When").foregroundStyle(Skin.ink)
                Spacer(minLength: 8)
                Text(here.map { WorkDays.cap($0.day == day ? "today at " + $0.at : WorkDays.when($0, from: "")) } ?? "Not in the next two weeks").foregroundStyle(Skin.mut)
                Image(systemName: "chevron.up.chevron.down").font(.system(size: 13)).foregroundStyle(Skin.mut)
            }
            .font(.system(size: 17, weight: .medium))
            .frame(minHeight: 56)
            .contentShape(Rectangle())
        }
        .padding(.horizontal, V2.side).padding(.top, 8)
    }

    private func put(_ slot: String?) {
        V2.haptic()
        keep()
        store.changeWork(id) { $0.pin = slot; $0.after = nil }
    }

    private var buttons: some View {
        HStack(spacing: 8) {
            if did {
                V2Button("Not done after all", .gray) { leave { store.setDone(id, false, in: item?.done ?? tag) } }
            } else {
                if !tag.isEmpty && store.workBoard.items(tag).contains(id) { V2Button("Later", .gray) { leave { store.later(id, tag) } } }
                V2Button("It's done", .red) { Haptic.done(); leave { store.setDone(id, true, in: tag) } }      // "Done" alone reads as "close"
            }
        }
        .padding(.horizontal, V2.side)
    }

    private func leave(_ act: () -> Void) {
        keep()
        withAnimation(Mo.spring) { act() }
        close()
    }

    private func keep() {
        let t = title.trimmingCharacters(in: .whitespacesAndNewlines), n = note.trimmingCharacters(in: .whitespacesAndNewlines)
        let m: Int? = said ? mins : nil, k = kind
        store.changeWork(id) { x in
            if !t.isEmpty { x.title = String(t.prefix(200)) }
            x.note = n.isEmpty ? nil : String(n.prefix(300))
            x.mins = m
            if x.work != k { x.work = k; x.pin = nil; x.after = nil }
        }
    }
}
