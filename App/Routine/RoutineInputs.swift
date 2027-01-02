import SwiftUI
import UIKit

@MainActor final class RtInputs: NSObject, UIAdaptivePresentationControllerDelegate {
    static let shared = RtInputs()
    private static let key = "routine.inputs"
    private var window: UIWindow?
    private var state: RtInputsState?
    private var looking: Task<Void, Never>?
    private var again = false

    func begin() {
        let c = NotificationCenter.default
        c.addObserver(self, selector: #selector(front), name: UIApplication.didBecomeActiveNotification, object: nil)
        c.addObserver(self, selector: #selector(back), name: UIApplication.willResignActiveNotification, object: nil)
    }
    @objc private func front() { look() }
    @objc private func back() { state?.keep(leaving: false) }

    private var mark: RtInputsRule.Mark? {
        get { UserDefaults.standard.string(forKey: Self.key).flatMap { RtInputsRule.Mark($0) } }
        set { UserDefaults.standard.set(newValue?.text, forKey: Self.key) }
    }
    private func block(_ m: RtInputsRule.Mark) -> RBlock? {
        let store = RoutineStore.shared
        guard let b = store.blocks(m.day).first(where: { $0.id == m.block }), RtInputsRule.due(m, kind: b.kind, long: RtNextRule.asks(b, cur: RTime.nowRel()), now: Date()) else { return nil }
        let said = store.answers(m.day)[b.key]?.choice
        return (b.kind == "wake" ? said == "up" : store.onNow(m.day, b) != nil || RtInputsRule.allDay(b, choice: said, day: m.day, now: Date())) ? b : nil
    }

    private func asked(_ day: String, _ id: String) -> RBlock? {
        guard let b = RoutineStore.shared.blocks(day).first(where: { $0.id == id }), RtInputsRule.asks(b),
              b.items.isEmpty || !RtInputsState.items(b).isEmpty else { return nil }
        return b
    }

    func want(_ day: String, _ id: String) {
        again = false
        guard asked(day, id) != nil else { mark = nil; return }
        mark = RtInputsRule.Mark(day: day, block: id, at: Date())
        if UIApplication.shared.applicationState == .active { look() }
    }

    func reopen(_ day: String, _ id: String) -> Bool {
        let store = RoutineStore.shared
        guard let b = asked(day, id), !GymRoom.opens(day, b),
              store.onNow(day, b) != nil || RtInputsRule.allDay(b, choice: store.answers(day)[b.key]?.choice, day: day, now: Date()) else { return false }
        mark = RtInputsRule.Mark(day: day, block: id, at: Date())
        again = true
        look()
        return true
    }

    func takes(_ day: String, _ id: String) -> Bool {
        if let s = state, s.day == day, s.id == id { return true }
        guard let m = mark, m.day == day, m.block == id, block(m) != nil else { return reopen(day, id) }
        look()
        return true
    }

    private func look() {
        guard mark != nil else { return }
        looking?.cancel()
        looking = Task { [weak self] in
            for _ in 0..<16 {
                guard let self, !Task.isCancelled, !self.show() else { return }
                try? await Task.sleep(nanoseconds: 250_000_000)
            }
        }
    }

    private func show() -> Bool {
        guard let m = mark else { return true }
        guard let b = block(m) else { mark = nil; return true }
        guard let scene = UIApplication.shared.connectedScenes.compactMap({ $0 as? UIWindowScene }).first(where: { $0.activationState == .foregroundActive }) else { return false }
        mark = nil
        if GymRoom.opens(m.day, b) { GymStart.openGymPage(); return true }
        put(RtInputsState(m.day, b, again: again), in: scene)
        again = false
        return true
    }

    func put(_ s: RtInputsState, in scene: UIWindowScene) {
        state?.keep(leaving: true)
        window?.isHidden = true
        let w = UIWindow(windowScene: scene), under = UIViewController()
        under.view.backgroundColor = .clear
        w.windowLevel = .normal + 1
        w.backgroundColor = .clear
        w.rootViewController = under
        w.makeKeyAndVisible()
        window = w
        state = s
        let page = UIHostingController(rootView: RtInputsPage(state: s) { [weak self] in self?.close() })
        page.modalPresentationStyle = .pageSheet
        page.sheetPresentationController?.detents = s.long ? [.large()] : [.medium(), .large()]
        page.sheetPresentationController?.prefersGrabberVisible = true
        page.presentationController?.delegate = self
        under.present(page, animated: true)
    }

    func close() {
        looking?.cancel()
        guard let w = window else { return }
        state?.keep(leaving: true)
        w.rootViewController?.dismiss(animated: true) { [weak self] in self?.gone(w) }
    }

    func presentationControllerDidDismiss(_ c: UIPresentationController) {
        state?.keep(leaving: true)
        if let window { gone(window) }
    }

    private func gone(_ w: UIWindow) {
        guard w === window else { return }
        window = nil
        state = nil
        w.isHidden = true
        w.windowScene?.windows.first { $0 !== w && $0.windowLevel == .normal && !$0.isHidden }?.makeKey()
    }

    static func after(_ work: @escaping @MainActor () async -> Void) {
        final class Hold { var id = UIBackgroundTaskIdentifier.invalid }
        let hold = Hold()
        func end() {
            if hold.id != .invalid { UIApplication.shared.endBackgroundTask(hold.id); hold.id = .invalid }
        }
        hold.id = UIApplication.shared.beginBackgroundTask { end() }
        Task { @MainActor in
            await work()
            end()
        }
    }
}

@MainActor final class RtInputsState: ObservableObject {
    let day: String, id: String, kind: String
    private let store = RoutineStore.shared
    private let was: RBlock

    @Published private(set) var otherwise = false
    @Published var other = RtOther()
    @Published var eaten = RtEaten()
    @Published private(set) var menu: [RtPart] = []
    @Published private(set) var project = ""
    @Published private(set) var picked: [String] = []
    @Published var own = ""
    @Published private(set) var listed: Set<String> = []
    @Published var began: Date?
    @Published var stars: Int? = 5 { didSet { touched = true } }
    @Published var bed: Date? { didSet { touched = true } }
    @Published var woke = Date() { didSet { touched = true } }
    @Published var quick: Bool? { didSet { touched = true } }
    @Published var move = true { didSet { touched = true } }
    let asksBed: Bool
    let recent: [String]
    let next: RtNextWork?
    let planned: [String]
    private var touched = false
    private let free: Bool

    init(_ day: String, _ b: RBlock, again: Bool = false) {
        let store = RoutineStore.shared
        self.day = day
        id = b.id
        kind = b.kind
        was = b
        let night = store.answers(RTime.add(day, -1))["bed"]
        asksBed = b.kind == "wake" && night?.choice != "bed"
        free = day == RTime.today() && store.dayData(day).shift == 0 && !store.blocks(day).contains { $0.kind != "wake" && store.startedAt(day, $0) != nil }
        recent = Self.recent(day, b)
        next = day == RTime.today() && RtNextRule.asks(b, cur: RTime.nowRel()) ? RtNextWork(RTime.add(day, 1)) : nil
        planned = b.kind == "work" ? store.tasks(day)[b.work] ?? [] : []
        let a = store.answers(day)[b.key]
        switch b.kind {
        case "wake":
            stars = a?.rating ?? 5
            if !asksBed, let at = night?.at { bed = RTime.moment(RTime.add(day, -1), at) }
            woke = a.flatMap { RTime.moment(day, $0.at) } ?? Date()
        case "meal":
            menu = store.menu(day, b)
            otherwise = a?.choice == "other" || store.parts(day, b).isEmpty
            if a?.choice == "other" { eaten = RtEaten.read(a?.note ?? "") }
        default:
            project = b.project
            listed = Set(store.usualItems(day, b))
            if let o = store.insteadOn(day, b) { other = o; otherwise = true }
            own = store.noteOn(day, b)
        }
        if again && b.kind != "wake" { began = (store.startedAt(day, b) ?? (b.kind == "meal" ? a?.at : nil)).flatMap { RTime.moment(day, $0) } }
        touched = false
    }

    var block: RBlock { store.blocks(day).first { $0.id == id } ?? was }
    private var given: RoutineAnswer? { store.answers(day)[was.key] }
    var over: Bool { kind == "meal" && store.onNow(day, block) == nil }
    var question: String { next == nil ? RtInputsRule.question(was, over: over) : "What will you work on tomorrow?" }
    var line: String {
        if kind == "wake" { return "Up at " + clock }
        if began != nil { return was.bare }
        let at = store.startedAt(day, block) ?? given?.at ?? block.at
        return was.bare + (kind == "meal" ? " at " : ", started ") + at
    }
    var long: Bool { kind == "wake" || kind == "meal" || kind == "work" || !was.items.isEmpty }
    var turns: Bool { kind != "wake" && was.items.isEmpty && !(kind == "meal" && store.parts(day, was).isEmpty) }

    func turn(_ on: Bool) {
        guard on != otherwise else { return }
        if on { keep(leaving: false) } else if kind == "meal" {
            if given?.choice == "other" { store.unsay(day, block) }
            menu = store.menu(day, block)
        } else if store.insteadOn(day, block) != nil { store.notInstead(day, block) }
        otherwise = on
    }

    func took(_ new: [RtPart], _ every: Bool) {
        let have = new.filter(\.have)
        menu = new
        if every { store.setUsual(block, new) }
        if have.isEmpty { store.unsay(day, block) } else { store.setParts(day, block, have, every: false) }
    }

    func use(_ p: String) {
        guard p != project else { return }
        project = p
        store.setProject(day, block, project, every: false)
    }

    func pick(_ line: String) {
        if let i = picked.firstIndex(of: line) { picked.remove(at: i) } else { picked.append(line) }
    }
    func offer(_ lines: [String]) {
        let s = RtInputsRule.split(RtInputsRule.join(picked, own), lines + picked)
        if s.picked != picked { picked = s.picked; own = s.own }
    }

    func list(_ item: String) {
        if listed.contains(item) { listed.remove(item) } else { listed.insert(item) }
        store.setListed(day, block, items.filter { listed.contains($0) })
    }
    var items: [String] { Self.items(was) }
    static func items(_ b: RBlock) -> [String] {
        let s = RoutineStore.shared.settings
        return b.items == "morning" ? s.morning : b.items == "night" ? s.night : []
    }

    var clock: String { RTime.hhmm(rtMinutes(woke)) }
    private var bedClock: String? { bed.map { RTime.hhmm(rtMinutes($0)) } }
    private var settle: Int { Routine.settle(stars ?? 5) }
    var slept: Int? { bedClock.flatMap { Routine.slept(bed: $0, woke: clock, asleep: settle) } }
    var late: Int {
        guard kind == "wake", free else { return 0 }
        let by = RTime.rel(clock) - was.start
        return by > 20 && by < 600 ? by : 0
    }
    var asksQuick: Bool { late > 0 && store.dayData(day).late?.short != true }
    var short: Bool { asksQuick && (quick ?? (bedClock.flatMap { store.sleepGuess(day, bed: $0, woke: clock) } == 1)) }
    private var plan: RoutineLate { RoutineLate(wake: RTime.hhmm(rtMinutes(woke) / 5 * 5)) }
    var shortLine: String { store.lateLine(day, plan) }

    private func keepNight() {
        guard let a = given, a.choice == "up" else { return }
        let night = RTime.add(day, -1), by = late, quickly = short, then = plan
        if let t = bedClock, store.answers(night)["bed"].map({ $0.choice != "bed" || $0.at != t }) ?? true,
           let b = store.blocks(night).first(where: { $0.id == "bed" }) {
            store.answer(night, b, "bed", at: t, filed: true)
        }
        if by > 0 {
            if quickly { store.lateStart(day, then) } else if move { store.shift(day, by: by) }
        }
        store.answer(day, block, "up", rating: stars ?? 5, items: a.items, note: a.note, at: clock, asleep: bedClock == nil ? nil : settle, filed: true)
    }

    func save() { touched = true }

    func keep(leaving: Bool) {
        next?.keep()
        if kind == "wake" {
            if leaving && touched { keepNight(); touched = false }
            return
        }
        if let a = given, a.choice == Routine.cancelChoice(kind) || a.choice == "none", !a.isInstead { return }
        if let t = began.map({ RTime.hhmm(rtMinutes($0)) }), RTime.rel(t) <= RTime.nowRel() {
            let s = store.startedAt(day, block)
            if kind == "meal" && s == nil {
                if let a = given, a.at != t { store.answer(day, block, a.choice, note: a.note, at: t, reason: a.reason ?? "", filed: true, open: a.isOpen) }
            } else if t != s { store.began(day, block, at: t) }
        }
        if kind == "meal" {
            guard otherwise, !eaten.isEmpty, let a = given, !(a.choice == "other" && a.note == eaten.text) else { return }
            store.answer(day, block, "other", note: eaten.text, at: a.at, filed: true)
            if leaving { RtFoods.remember(eaten) }
        } else if otherwise {
            guard !other.isEmpty, store.insteadOn(day, block)?.words != other.words else { return }
            store.instead(day, block, other, at: store.startedAt(day, block))
        } else if was.items.isEmpty { store.setNote(day, block, RtInputsRule.join(picked, own)) }
    }

    private static func recent(_ day: String, _ b: RBlock) -> [String] {
        guard ["game", "call", "brk", "gym"].contains(b.kind) else { return [] }
        let store = RoutineStore.shared
        var out: [String] = []
        for i in 1...21 {
            let d = RTime.add(day, -i), said = store.answers(d)
            for x in store.blocks(d) where x.kind == b.kind {
                guard let a = said[x.key], !a.isInstead, !a.note.isEmpty else { continue }
                for t in a.note.components(separatedBy: RtInputsRule.sep).map(RtInputsRule.short) where t.count <= 24 && !t.isEmpty && !out.contains(t) { out.append(t) }
            }
        }
        if b.kind == "brk" { out += ["Walk", "Stretch", "Rest", "Phone"].filter { !out.contains($0) } }
        return Array(out.prefix(b.kind == "brk" ? 6 : 4))
    }
}

struct RtInputsPage: View {
    @ObservedObject var state: RtInputsState
    var made: [String]?
    let close: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var pulse = PulseStore.shared
    @State private var asking = false
    @State private var name = ""
    @State private var nowToo = false

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 26) {
                VStack(alignment: .leading, spacing: 6) {
                    Text(state.line).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
                    Text(state.question).font(.largeTitle.weight(.semibold)).fixedSize(horizontal: false, vertical: true)
                        .accessibilityAddTraits(.isHeader)
                }
                if let next = state.next {
                    RtNextView(next: next, made: made)
                    RtRows { RtFold(title: "Right now", on: nowToo) { nowToo.toggle() } }
                    if nowToo { usual }
                } else { usual }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.horizontal, 20).padding(.top, 30).padding(.bottom, 24)
        }
        .scrollDismissesKeyboard(.interactively)
        .background(Paper.page.ignoresSafeArea())
        .safeAreaInset(edge: .bottom) {
            VStack(spacing: 10) {
                if state.kind == "meal" && state.otherwise { RtEatenLine(eaten: state.eaten) }
                RtButton(title: "Save") { Keyboard.hide(); state.save(); Haptic.done(); close() }
            }
            .padding(.horizontal, 20).padding(.top, 10).padding(.bottom, 8).background(Paper.page.ignoresSafeArea())
        }
        .alert("Project", isPresented: $asking) {
            TextField("Name", text: $name)
            Button("Use") { let p = String(name.trimmingCharacters(in: .whitespaces).prefix(60)); name = ""; if !p.isEmpty { state.use(p) } }
            Button("Cancel", role: .cancel) { name = "" }
        }
        .onAppear { state.offer(lines) }
        .onChange(of: lines) { _, l in state.offer(l) }
    }

    @ViewBuilder private var usual: some View {
        if state.turns {
            RtPick(options: [(false, state.kind == "meal" ? "From the plan" : "As planned"), (true, "Something else")],
                   value: Binding(get: { state.otherwise }, set: { state.turn($0) }))
        }
        inputs
        if let t = state.began {
            RtRows { RtTimeRow(title: state.kind == "meal" ? "Ate at" : "Started", at: Binding(get: { state.began ?? t }, set: { state.began = $0 })) }
        }
    }

    @ViewBuilder private var inputs: some View {
        if state.kind == "wake" { morning } else if state.kind == "meal" {
            if state.otherwise {
                RtFoodPicker(eaten: $state.eaten, plan: store.food(state.day, state.block), meals: store.foodSuggestions(state.day), rules: store.rules(state.day), title: "")
            } else {
                RtPlate(parts: state.menu, title: state.over ? "Tick what you had" : "Tick what you have", picks: true, todayOnly: store.changedByRule(state.day, state.block), rules: store.rules(state.day)) { new, every in
                    withAnimation { state.took(new, every) }
                }
            }
        } else if !state.items.isEmpty { list } else if state.otherwise {
            RtInstead(block: state.block, over: false, other: $state.other, day: state.day, titled: false)
        } else {
            if state.kind == "work" { work } else if !state.recent.isEmpty { chips }
            note
        }
    }

    private var tasks: [String] {
        let open = (made ?? (pulse.lists?.today ?? []).filter { !$0.done }.map(\.text)).map(RtInputsRule.short).filter { !$0.isEmpty }
        return state.kind == "work" ? Array(open.filter { !state.planned.contains($0) }.prefix(8)) : []
    }
    private var lines: [String] { state.planned + tasks + state.recent }
    private var projects: [String] {
        let s = store.settings
        return Array(Set((s.projects + [s.focusProject, state.project]).filter { !$0.isEmpty })).sorted()
    }

    @ViewBuilder private var work: some View {
        if ["focus", "mixed"].contains(state.block.work) {
            VStack(alignment: .leading, spacing: 10) {
                RtHeading(text: "Project")
                RtGrid {
                    ForEach(projects, id: \.self) { p in RtChip(title: p, on: state.project == p) { state.use(p) } }
                    RtChip(title: projects.isEmpty ? "Add a project" : "Another", on: false) { asking = true }
                }
            }
        }
        if !state.planned.isEmpty { ticks("Planned", state.planned) }
        let list = tasks + state.picked.filter { !tasks.contains($0) && !state.planned.contains($0) }
        if !list.isEmpty { ticks("From today's tasks", list) }
    }

    private func ticks(_ title: String, _ list: [String]) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            RtHeading(text: title)
            RtRows { ForEach(list, id: \.self) { t in RtTick(title: t, on: state.picked.contains(t)) { state.pick(t) }.padding(.horizontal, 16) } }
        }
    }

    private var chips: some View {
        RtGrid { ForEach(state.recent + state.picked.filter { !state.recent.contains($0) }, id: \.self) { t in RtChip(title: t, on: state.picked.contains(t)) { state.pick(t) } } }
    }

    private var note: some View {
        TextField(lines.isEmpty ? "Type it here" : "Or in your own words", text: $state.own, axis: .vertical).lineLimit(2...6).rtCard(22)
    }

    private var list: some View {
        RtRows { ForEach(state.items, id: \.self) { i in RtTick(title: i, on: state.listed.contains(i)) { state.list(i) }.padding(.horizontal, 16) } }
    }

    @ViewBuilder private var morning: some View {
        SleepStars(value: $state.stars)
        if state.asksBed { RtBedAsk(night: RTime.add(state.day, -1), at: $state.bed) }
        VStack(alignment: .leading, spacing: 10) {
            RtRows {
                if !state.asksBed { RtTimeRow(title: "Went to bed", at: Binding(get: { state.bed ?? Date() }, set: { state.bed = $0 })) }
                RtTimeRow(title: "Woke up", at: $state.woke)
                if state.asksQuick {
                    Toggle("Quick face wash, then work", isOn: Binding(get: { state.short }, set: { state.quick = $0 })).tint(Skin.on).padding(.horizontal, 16).frame(minHeight: 50)
                }
                if state.late > 0 && !state.short {
                    Toggle("Move today by " + Routine.span(state.late), isOn: $state.move).tint(Skin.on).padding(.horizontal, 16).frame(minHeight: 50)
                }
            }
            Text([state.slept.map { "Slept about " + Routine.span($0) + "." }, state.short ? state.shortLine : nil].compactMap { $0 }.joined(separator: " "))
                .font(.footnote.monospacedDigit()).foregroundStyle(.secondary).padding(.horizontal, 4)
        }
    }
}
