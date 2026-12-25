import SwiftUI

struct V2TodayMade {
    var lists: PulseLists?
    var deadlines: [Deadline] = []
    var game: GameBoard?
    var days: [Today] = []
}

struct V2Today: View {
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var alarms = RoutineAlarms.shared
    @ObservedObject private var pulse = PulseStore.shared
    @ObservedObject private var dates = Deadlines.shared
    @ObservedObject private var gym = GymBook.shared
    @ObservedObject private var food = V2HealthBook.shared
    @Environment(\.scenePhase) private var phase
    @AppStorage("routine.back") private var backOn = ""
    @AppStorage("routine.swiped") private var swiped = 0
    @State private var picked: String?
    @State private var now = Date()
    @State private var up: Up?
    @State private var protein = false
    @State private var doneOpen = false
    @State private var allTodos = false
    @State private var line = ""
    @State private var past = false
    @State private var game: GameBoard?
    @State private var days: [Today] = []
    @FocusState private var typing: Bool
    private let at: String
    private let made: V2TodayMade?
    private static let tick = Timer.publish(every: 30, on: .main, in: .common).autoconnect()

    init(day: String? = nil, at: String = "", made: V2TodayMade? = nil) {
        _picked = State(initialValue: day)
        _game = State(initialValue: made?.game)
        _days = State(initialValue: made?.days ?? [])
        self.at = at
        self.made = made
    }

    private var today: String { RTime.today(now) }
    private var day: String { picked ?? today }
    private var isToday: Bool { day == today }

    private struct Up: Identifiable {
        let what: String
        let day: String
        var block: RBlock?
        var id: String { what + day + (block?.id ?? "") }
    }

    private struct Press {
        let title: String
        let go: () -> Void
    }

    private struct Beside: Identifiable {
        let id: String
        let title: String
        let line: String
        var press: Press?
        let open: () -> Void
    }

    private struct Head {
        var word = ""
        var title = ""
        var sub = ""
        var from: Date?
        var to: Date?
        var tail = ""
        var block: RBlock?
        var main: Press?
        var other: Press?
        var beside: [Beside] = []
    }

    private enum Right { case start, log, edit }

    private struct Stand {
        var a: RoutineAnswer?
        var on: RoutineOn?
        var off = false
        var ended = false
        var due = false
        var gone = false
        var right = Right.edit
    }

    private struct Line: Identifiable {
        let block: RBlock
        let stand: Stand
        var id: String { block.id }
    }

    private struct Plan {
        var head = Head()
        var stands: [String: Stand] = [:]
        var coming: [Line] = []
        var gone: [Line] = []
        var pieces: [V2Ribbon.Piece] = []
        var marks: [Bool] = []
        var count = 0
        var since = ""
        var first = ""
        var last = ""
        var answered: Int { marks.count }
    }

    private func plan() -> Plan {
        let all = store.blocks(day), said = store.answers(day), cur = RTime.nowRel(now)
        let run: [RoutineOn] = isToday ? store.on(now) : []
        var p = Plan()
        if isToday { p.head = head(run) }
        var red: Set<String> = Set(p.head.beside.map(\.id))
        if let b = p.head.block { red.insert(b.id) }
        for b in all {
            let s = stand(b, said[b.key], run.first { $0.id == b.id })
            let over = isToday ? b.end <= cur : day < today
            p.stands[b.id] = s
            if s.on == nil && !red.contains(b.id) {
                let row = Line(block: b, stand: s)
                if s.off || s.ended || (over && !s.due) { p.gone.append(row) } else { p.coming.append(row) }
            }
            p.pieces.append(V2Ribbon.Piece(minutes: Double(b.mins), state: piece(b, s, red.contains(b.id), cur)))
            guard b.of.isEmpty, s.a != nil || !s.off else { continue }
            p.count += 1
            if s.ended && s.on == nil {
                if p.marks.isEmpty { p.since = b.at }
                p.marks.append(!s.gone)
            }
        }
        p.first = all.first?.at ?? ""
        p.last = all.last?.at ?? ""
        return p
    }

    private func piece(_ b: RBlock, _ s: Stand, _ red: Bool, _ cur: Int) -> V2Ribbon.State {
        if let on = s.on { return .now(RtOnFace.part(on, now)) }
        if s.gone { return .off }
        if s.ended { return .done }
        if red && b.start <= cur { return .now(Double(cur - b.start) / Double(max(1, b.mins))) }
        return .later
    }

    private func stand(_ b: RBlock, _ a: RoutineAnswer?, _ on: RoutineOn?) -> Stand {
        let cur = RTime.nowRel(now)
        var s = Stand(a: a, on: on)
        s.off = a == nil && store.isOff(b, day)
        s.ended = a != nil || store.dayData(day).finished?[b.id] != nil
        s.gone = s.off
        if let a, RtDone.off(a) { s.gone = true }
        if isToday && !s.off && !s.ended && on == nil && b.start <= cur && cur < max(b.end, b.start + 120) {
            s.due = !store.ticked(day, b) && store.phase(day, b, now) == .start
        }
        s.right = right(b, s)
        return s
    }

    private func right(_ b: RBlock, _ s: Stand) -> Right {
        guard s.a == nil, s.on == nil, !s.off, b.of.isEmpty else { return .edit }
        if isToday && !store.begun(day, b) && store.phase(day, b, now) == .start {
            if b.kind != "bed" || b.start - RTime.nowRel(now) <= 180 { return .start }
        }
        return store.canTick(day, b, now) && store.missed(day, b, now) ? .log : .edit
    }

    private func head(_ run: [RoutineOn]) -> Head {
        let late = store.sleepDelayed(now)
        let asked: [RBlock] = store.toAnswer(now).filter { b in (late == nil || b.id != "bed") && store.phase(day, b, now) == .start }
        let wait: [RBlock] = Array(asked.reversed())
        var h: Head
        if let b = wait.first, let o = run.first, late == nil {
            h = asks(b)
            h.beside = run.map { x in alsoOn(x, till: x.id == o.id) }
            h.beside += wait.dropFirst().map { w in alsoWaits(w, since(w)) }
        } else if let o = run.first {
            h = isOn(o)
            h.beside = run.dropFirst().map { x in alsoOn(x, till: false) }
            if let late { h.beside.append(alsoWaits(late.bed, "Sleep delayed, since " + late.since)) }
            h.beside += wait.map { w in alsoWaits(w, since(w)) }
        } else if let late {
            h = sleepLate(late.bed, late.since)
            h.beside = wait.map { w in alsoWaits(w, since(w)) }
        } else if let b = wait.first {
            h = asks(b)
            h.beside = wait.dropFirst().map { w in alsoWaits(w, since(w)) }
        } else if let a = store.inBed(now) {
            h = goodNight(a)
        } else if let b = store.next(now) {
            h = comes(b)
        } else {
            h = nothing
        }
        return h
    }

    private func isOn(_ o: RoutineOn) -> Head {
        let from = RTime.clock(o.from)
        var h = Head()
        h.word = (o.open.isEmpty ? "Now" : RtOnFace.word(o)) + ", since " + from
        h.title = RoutineStore.head(o.title)
        h.sub = onLine(o)
        h.from = o.start
        h.tail = "since " + from
        h.block = o.block
        if let n = o.then {
            let bed = n.kind == "bed" && n.start - RTime.nowRel(now) <= 60
            if bed || store.step(day, n, now).direct { h.main = Press(title: store.startWord(n)) { go(n) } }
        }
        h.other = Press(title: "Something else") { put("now") }
        return h
    }

    private func onLine(_ o: RoutineOn) -> String {
        if !o.open.isEmpty { return o.line }
        var w: [String] = []
        if !o.note.isEmpty { w.append(o.note) }
        let by = o.from - (o.due ?? o.block.start)
        if by > Routine.onTime { w.append(Routine.span(by) + " late") }
        if !o.long(now) { w.append("until " + RTime.clock(o.last)) }
        return Self.cap(w.joined(separator: ", "))
    }

    private func asks(_ b: RBlock) -> Head {
        var h = Head()
        h.word = since(b)
        h.title = RoutineStore.head(b.title)
        h.sub = about(b)
        h.from = RTime.moment(day, b.at)
        h.tail = "since " + b.at
        h.block = b
        h.main = Press(title: store.step(day, b, now).title) { go(b) }
        h.other = Press(title: "Cancel") { drop(b) }
        return h
    }

    private func comes(_ b: RBlock) -> Head {
        let soon = b.start - RTime.nowRel(now), bed = b.kind == "bed"
        if soon <= 0 {
            var h = asks(b)
            h.word = "Now, until " + b.endClock
            return h
        }
        var h = Head()
        h.word = "Next, at " + b.at
        h.title = RoutineStore.head(b.title)
        h.sub = about(b)
        h.to = RTime.moment(day, b.at)
        h.tail = "at " + b.at
        h.block = b
        if b.kind == "wake" {
            h.main = Press(title: "I'm up already") { go(b) }
        } else if soon <= (bed ? 60 : 90) {
            h.main = Press(title: store.startWord(b) + (bed ? "" : " now")) { go(b) }
        }
        return h
    }

    private func sleepLate(_ b: RBlock, _ since: String) -> Head {
        var h = Head()
        h.word = b.start > RTime.nowRel(now) ? "Sleep delayed to " + b.at : "Sleep delayed, since " + since
        h.title = "Awake"
        h.sub = store.sleepLine(day, now)
        h.from = RTime.moment(day, since)
        h.tail = "since " + since
        h.block = b
        h.main = Press(title: "Going to bed") { put("open", b) }
        h.other = Press(title: "Not now") { put("why", b) }
        return h
    }

    private func goodNight(_ a: RoutineAnswer) -> Head {
        let short = store.dayData(RTime.add(day, 1)).late?.short == true
        var h = Head()
        h.word = "Good night"
        h.title = "In bed"
        h.sub = "Since " + a.at + "."
        if let t = store.wakeTime(after: day) { h.sub += " Up at " + t + (short ? ", then a quick face wash and work." : ".") }
        h.tail = "since " + a.at
        return h
    }

    private var nothing: Head {
        var h = Head()
        if let off = store.dayData(day).off {
            h.word = "Off today"
            h.title = Routine.reasonName(off.reason)
        } else {
            h.word = "Today"
            h.title = "Nothing left"
        }
        if let t = store.wakeTime(after: day) { h.sub = "Up at " + t + " tomorrow" }
        return h
    }

    private func alsoOn(_ x: RoutineOn, till: Bool) -> Beside {
        Beside(id: x.id, title: x.title, line: till ? "On since " + RTime.clock(x.from) + ", until you start the next" : x.line) { show(x.block) }
    }

    private func alsoWaits(_ w: RBlock, _ line: String) -> Beside {
        Beside(id: w.id, title: w.title, line: line, press: Press(title: store.step(day, w, now).title) { go(w) }) { show(w) }
    }

    private func about(_ b: RBlock) -> String {
        if b.kind == "meal", !store.food(day, b).isEmpty { return RtPlan.text(store.parts(day, b)) }
        return store.tip(b, day)?.line ?? ""
    }

    private func since(_ b: RBlock) -> String {
        if store.phase(day, b, now) == .over { return "Waiting since " + b.at }
        return (store.isLate(day, b, now) ? "Delayed, since " : "Now, since ") + b.at
    }

    private func put(_ what: String, _ b: RBlock? = nil) { up = Up(what: what, day: day, block: b) }

    private func pick(_ d: String) {
        withAnimation(.snappy(duration: 0.2)) {
            picked = d == today ? nil : d
            doneOpen = false
        }
        past = false
    }

    private func show(_ b: RBlock) {
        if GymRoom.opens(day, b) { GymStart.openGymPage() } else { put("open", b) }
    }

    private func go(_ b: RBlock) {
        guard store.step(day, b, now).direct else { put("open", b); return }
        let d = day
        store.start(d, id: b.id)
        now = Date()
        Haptic.done()
        Task { await RoutineSync.shared.hush(d, b.key) }
    }

    private func drop(_ b: RBlock) {
        let whole = store.blocks(day).first { $0.id == b.key } ?? b
        Haptic.done()
        let ask = withAnimation { store.drop(day, whole) }
        now = Date()
        if ask { put("cancel", whole) }
    }

    private func swipe(_ b: RBlock, _ r: Right) {
        swiped += 1
        switch r {
        case .start: withAnimation { go(b) }
        case .log: withAnimation { store.tick(day, b) }
        case .edit: put("edit", b)
        }
    }

    var body: some View {
        let p = plan()
        clocked(framed(p))
            .sheet(item: $up, onDismiss: { clock() }) { u in shown(u) }
            .fullScreenCover(isPresented: $protein, onDismiss: { clockSoon() }) { V2Targets(back: { protein = false }, goal: .protein) }
            .onReceive(Self.tick) { t in now = t }
            .onReceive(NotificationCenter.default.publisher(for: .mooBoard)) { _ in look() }
            .onChange(of: phase) { _, new in if new == .active { now = Date() } }
            .task { await load() }
    }

    private func framed(_ p: Plan) -> some View {
        ScrollViewReader { roll in
            V2TabPage(name, note: note, refresh: { await refresh() }, trailing: { top }, content: { page(p) })
                .overlay(alignment: .top) { if red { bar(p).transition(.opacity) } }
                .coordinateSpace(.named("v2today"))
                .task {
                    guard !at.isEmpty else { return }
                    try? await Task.sleep(nanoseconds: 500_000_000)
                    roll.scrollTo(at, anchor: .top)
                }
        }
    }

    private var name: String {
        if isToday { return "Today" }
        if day == RTime.add(today, 1) { return "Tomorrow" }
        if day == RTime.add(today, -1) { return "Yesterday" }
        return V2HealthDay.full(day)
    }
    private var note: String { name == V2HealthDay.full(day) ? "" : V2HealthDay.full(day) }

    private func load() async {
        guard made == nil else { return }
        RoutineAlarms.shared.reschedule()
        food.look()
        look()
        await store.flush()
    }

    private func refresh() async {
        guard made == nil else { return }
        await store.flush()
        await pulse.look(numbers: true)
        food.look()
        look()
        now = Date()
    }

    private func look() {
        guard made == nil else { return }
        game = GameBoard.saved()
        let link = MooLink.shared, kept = DayStore.all(), key = Board.dayF.string(from: Date())
        days = (0..<14).compactMap { i -> Today? in
            let d = RTime.add(key, -i), r = kept[d]
            let live = i == 0 && link.today?.day == d
            let pc: Today? = live ? link.today : r?.today.day == d ? r?.today : nil
            let from: [Laptop] = i == 0 ? link.laptops : r?.laptops ?? []
            let laps: [Today] = from.compactMap(\.today).filter { $0.day == d && $0.active > 0 }
            return Today.joined(pc, laps)
        }
    }

    private var top: some View {
        HStack(spacing: 10) {
            if !isToday { V2TopButton("arrow.uturn.backward", "Back to today") { pick(today) } }
            V2TopButton("bell.fill", "Alarms") { put("alarms") }
            Menu { adds } label: { V2TopButton.face("plus", main: true) }
                .accessibilityLabel("Add")
        }
    }

    @ViewBuilder private var adds: some View {
        if isToday { Button { put("now") } label: { Label("Something else now", systemImage: "arrow.triangle.swap") } }
        Button { put("event") } label: { Label("An event", systemImage: "calendar.badge.plus") }
        Button { put("add") } label: { Label("An activity with an alarm", systemImage: "alarm") }
        Button { MooRoute.open("deadlines/new") } label: { Label("A deadline", systemImage: "flag") }
        if pulse.hasKey { Button { pulse.editing = TodoDraft() } label: { Label("A to-do", systemImage: "checkmark.square") } }
        if MooLink.shared.paired { Button { V2Web.open("updates", "sheet/task") } label: { Label("A task for Moo", systemImage: "bubble.left") } }
    }

    @ViewBuilder private func page(_ p: Plan) -> some View {
        strip
        band
        if isToday {
            hero(p)
            V2HighlightsSection()
            next(p).id("next")
            deadlines
            list.id("list")
            insights.id("insights")
            V2NotesSection()
        } else {
            summary(p)
            next(p).id("next")
        }
        more
    }

    private var strip: some View {
        V2DayStrip(days: week, picked: day, pick: { pick($0) })
            .simultaneousGesture(DragGesture(minimumDistance: 24).onEnded { v in
                let x = v.translation.width, y = v.translation.height
                guard abs(x) > 50, abs(x) > abs(y) * 1.5 else { return }
                V2.haptic()
                pick(RTime.add(day, x < 0 ? 7 : -7))
            })
    }

    private var week: [V2DayStrip.Day] {
        let monday = V2HealthDay.monday(day)
        return (0..<7).map { i -> V2DayStrip.Day in
            let d = RTime.add(monday, i)
            return V2DayStrip.Day(id: d, letter: V2HealthDay.letters[i], number: String(Int(d.suffix(2)) ?? 0), part: part(d), today: d == today)
        }
    }

    private func part(_ d: String) -> Double {
        guard d <= today else { return 0 }
        let said = store.answers(d), over = store.dayData(d).finished ?? [:]
        var n = 0, all = 0
        for b in store.blocks(d) where b.of.isEmpty {
            let told = said[b.key] != nil
            if !told && store.isOff(b, d) { continue }
            all += 1
            if told || over[b.id] != nil { n += 1 }
        }
        return all > 0 ? Double(n) / Double(all) : 0
    }

    @ViewBuilder private var band: some View {
        if let off = store.dayData(day).off {
            V2Notice(icon: "moon.zzz.fill", title: RoutinePage.offLine(off), sub: off.note, button: "I'm back") { store.back(day) }
        } else if isToday, backOn != day, let y = store.dayData(RTime.add(day, -1)).off {
            VStack(alignment: .leading, spacing: 12) {
                Text("You were off yesterday (" + Routine.reasonName(y.reason).lowercased() + "). Today?").font(.system(size: 16, weight: .semibold))
                    .fixedSize(horizontal: false, vertical: true)
                HStack(spacing: 8) {
                    V2Button("I'm back", .gray) { backOn = day }
                    V2Button("Still off", .gray) { store.setOff([day], reason: y.reason, note: y.note, from: "", keep: y.keep) }
                    V2Button("Half day", .gray) { store.setOff([day], reason: y.reason, note: y.note, from: "14:10", keep: true) }
                }
            }
            .padding(.horizontal, V2.side)
            .padding(.vertical, 14)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(Skin.soft)
        }
    }

    private func hero(_ p: Plan) -> some View {
        let h = p.head
        return VStack(alignment: .leading, spacing: 0) {
            words(h, p)
            if h.main != nil || h.other != nil { presses(h).padding(.top, 16) }
            ForEach(h.beside) { b in beside(b) }
            V2Ribbon(pieces: p.pieces).padding(.top, 18)
            ends(p).padding(.top, 8)
        }
        .foregroundStyle(.white)
        .padding(.horizontal, V2.side)
        .padding(.top, 16)
        .padding(.bottom, 18)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Skin.red)
        .onGeometryChange(for: Bool.self) { $0.frame(in: .named("v2today")).maxY < 64 } action: { on in
            if on != past { withAnimation(.easeOut(duration: 0.15)) { past = on } }
        }
    }

    private func words(_ h: Head, _ p: Plan) -> some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack(alignment: .firstTextBaseline, spacing: 8) {
                Text(h.word).font(.system(size: 16, weight: .medium))
                Spacer(minLength: 8)
                if h.from != nil || h.to != nil {
                    TimelineView(.everyMinute) { c in Text(Self.gap(h.from, h.to, c.date)).font(.system(size: 16, weight: .semibold)).monospacedDigit() }
                }
            }
            .lineLimit(1)
            Text(h.title).font(.system(size: 40, weight: .semibold)).kerning(-1.4)
                .lineLimit(2).minimumScaleFactor(0.6).padding(.top, 2)
            if !h.sub.isEmpty { Text(h.sub).font(.system(size: 17)).lineLimit(3).padding(.top, 4) }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Skin.red)
        .contentShape(Rectangle())
        .onTapGesture { if let b = h.block { show(b) } }
        .contextMenu { if let b = h.block { menu(b, p.stands[b.id] ?? Stand()) } }
        .accessibilityElement(children: .combine)
        .accessibilityAddTraits(h.block == nil ? [] : .isButton)
        .accessibilityAction { if let b = h.block { show(b) } }
    }

    private static func gap(_ from: Date?, _ to: Date?, _ now: Date) -> String {
        if let from {
            let m = Int(now.timeIntervalSince(from) / 60)
            return m < 1 ? "Just now" : Routine.span(m)
        }
        guard let to else { return "" }
        let m = Int((to.timeIntervalSince(now) / 60).rounded(.up))
        return m < 1 ? "Now" : "In " + Routine.span(m)
    }

    private func presses(_ h: Head) -> some View {
        HStack(spacing: 8) {
            if let m = h.main { V2Button(m.title, .white) { m.go() } }
            if let o = h.other { V2Button(o.title, .black) { o.go() } }
        }
    }

    private func beside(_ b: Beside) -> some View {
        HStack(spacing: 12) {
            Button { V2.haptic(); b.open() } label: {
                VStack(alignment: .leading, spacing: 1) {
                    Text(b.title).font(.system(size: 16, weight: .semibold)).lineLimit(1)
                    Text(b.line).font(.system(size: 15)).lineLimit(2)
                }
                .multilineTextAlignment(.leading)
                .frame(maxWidth: .infinity, minHeight: 44, alignment: .leading)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            if let press = b.press {
                Button { V2.haptic(); press.go() } label: {
                    Text(press.title).font(.system(size: 15, weight: .semibold)).lineLimit(1)
                        .padding(.horizontal, 14)
                        .frame(height: 44)
                        .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(Color.white.opacity(0.2)))
                        .contentShape(Rectangle())
                }
                .buttonStyle(PressStyle())
            }
        }
        .padding(.top, 12)
    }

    private func ends(_ p: Plan) -> some View {
        ZStack {
            Text("\(p.answered) of \(p.count) done")
            HStack { Text(p.first); Spacer(); Text(p.last) }
        }
        .font(.system(size: 14))
        .monospacedDigit()
    }

    private func bar(_ p: Plan) -> some View {
        let h = p.head, press = h.main ?? h.other
        let title: Text = Text(h.title).fontWeight(.semibold)
        let full: Text = h.tail.isEmpty ? title : title + Text(" " + h.tail)
        return VStack(spacing: 0) {
            HStack(spacing: 12) {
                full.font(.system(size: 19)).lineLimit(1).minimumScaleFactor(0.8)
                Spacer(minLength: 0)
                if let press {
                    Button { V2.haptic(); press.go() } label: {
                        Text(press.title).font(.system(size: 16, weight: .semibold)).lineLimit(1).foregroundStyle(Color.black)
                            .padding(.horizontal, 15)
                            .frame(height: 40)
                            .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(Color.white))
                            .frame(minHeight: 44)
                            .contentShape(Rectangle())
                    }
                    .buttonStyle(PressStyle())
                }
            }
            .padding(.horizontal, V2.side)
            .frame(height: 56)
            V2Ribbon(pieces: p.pieces, height: 5, gap: 2)
        }
        .foregroundStyle(.white)
        .background(Skin.red.ignoresSafeArea(edges: .top))
        .contentShape(Rectangle())
        .onTapGesture { NotificationCenter.default.post(name: .v2Top, object: nil) }
    }

    private func summary(_ p: Plan) -> some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack(alignment: .firstTextBaseline, spacing: 6) {
                Text(day < today ? "\(p.answered)" : "\(p.count)").font(.system(size: 34, weight: .semibold)).kerning(-0.8).monospacedDigit()
                Text(day < today ? "of \(p.count) done" : p.count == 1 ? "activity" : "activities").font(.system(size: 18, weight: .medium))
            }
            V2ArtView(art: .steps(p.answered, of: p.count)).padding(.top, 10)
            HStack { Text(p.first); Spacer(); Text(p.last) }
                .font(.system(size: 14)).monospacedDigit().foregroundStyle(Skin.mut).padding(.top, 8)
        }
        .padding(.horizontal, V2.side)
        .padding(.top, 14)
        .padding(.bottom, 16)
        .background(Skin.soft)
    }

    private func next(_ p: Plan) -> some View {
        let old = day < today
        return V2Section(isToday ? "Next" : old ? "What was on" : "Planned") {
            comingRows(p)
            if isToday && swiped < 3 && !p.coming.isEmpty { hint }
            missedRow
            if old { goneRows(p) } else if !p.gone.isEmpty {
                doneBand(p)
                if doneOpen { goneRows(p) }
            }
        }
    }

    @ViewBuilder private func comingRows(_ p: Plan) -> some View {
        ForEach(Array(p.coming.enumerated()), id: \.element.id) { i, l in
            live(l, nextFace(l, first: i == 0, last: i == p.coming.count - 1))
        }
        if isToday && p.coming.isEmpty {
            let t = store.wakeTime(after: day)
            V2Row("Tomorrow", sub: t.map { "Up at " + $0 } ?? "", lead: .icon("sunrise.fill"), last: true, action: { pick(RTime.add(today, 1)) })
        }
    }

    private var hint: some View {
        VStack(alignment: .leading, spacing: 1) {
            Text("Swipe a row").font(.system(size: 16, weight: .semibold))
            Text("Right starts it, left cancels it").font(.system(size: 15)).foregroundStyle(Skin.mut)
        }
        .padding(.horizontal, V2.side)
        .padding(.vertical, 12)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Skin.soft)
        .padding(.vertical, 6)
    }

    private var tickable: [RBlock] { store.blocks(day).filter { store.canTick(day, $0, now) } }

    @ViewBuilder private var missedRow: some View {
        let n = tickable.filter { store.missed(day, $0, now) }.count
        if n > 0 { V2Row("\(n) not logged", sub: "Tick what went to plan", lead: .icon("checklist"), last: true, action: { put("ticks") }) }
    }

    private func live(_ l: Line, _ face: some View) -> some View {
        let b = l.block, s = l.stand
        let word = s.right == .start ? "Start" : s.right == .log ? "Log it" : "Edit"
        let icon = s.right == .start ? "play.fill" : s.right == .log ? "checkmark" : "square.and.pencil"
        let left: (() -> Void)? = s.gone ? nil : { swiped += 1; drop(b) }
        return face
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(Skin.page)
            .contentShape(Rectangle())
            .onTapGesture { V2.haptic(); show(b) }
            .contextMenu { menu(b, s) }
            .modifier(PulseDrag(right: { swipe(b, s.right) }, left: left, rightIcon: icon, leftIcon: "xmark",
                                rightWord: word, leftWord: "Cancel", hold: RoutinePage.held[b.id] ?? 0))
            .accessibilityElement(children: .combine)
            .accessibilityAddTraits(.isButton)
            .accessibilityAction { show(b) }
            .accessibilityAction(named: Text(word)) { swipe(b, s.right) }
            .accessibilityAction(named: Text("Cancel")) { if let left { left() } }
    }

    private func nextFace(_ l: Line, first: Bool, last: Bool) -> some View {
        let b = l.block, s = l.stand
        return HStack(spacing: 14) {
            Text(b.at).font(.system(size: 17)).monospacedDigit().foregroundStyle(s.due ? Skin.act : Skin.mut)
                .lineLimit(1).minimumScaleFactor(0.8).frame(width: 50, alignment: .leading)
            VStack(alignment: .leading, spacing: 3) {
                HStack(spacing: 6) {
                    Text(RoutineStore.head(b.title)).font(.system(size: 19, weight: .medium)).lineLimit(1)
                    if !b.ring {
                        Image(systemName: "bell.slash").font(.system(size: 13)).foregroundStyle(Skin.mut).accessibilityLabel("Doesn't ring")
                    }
                }
                subText(b, s, first).font(.system(size: 15)).lineLimit(1)
            }
            Spacer(minLength: 4)
            sign(b)
        }
        .frame(minHeight: 74)
        .overlay(alignment: .bottom) { if !last { Self.hair.padding(.leading, 64) } }
        .padding(.horizontal, V2.side)
    }

    private func sign(_ b: RBlock) -> some View {
        let set = store.ticked(day, b)
        return Image(systemName: set ? "checkmark" : Routine.icon(b)).font(.system(size: 17, weight: .semibold))
            .foregroundStyle(set ? Skin.page : Skin.ink)
            .frame(width: 44, height: 44)
            .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(set ? Skin.ink : Skin.soft))
            .accessibilityHidden(true)
    }

    private static var hair: some View { Rectangle().fill(Skin.hair).frame(height: 1) }

    private func subText(_ b: RBlock, _ s: Stand, _ first: Bool) -> Text {
        let soon = b.start - RTime.nowRel(now)
        guard first, isToday, soon > 0 else {
            return Text(Self.cap(facts(b, s, first: false).joined(separator: ", "))).foregroundStyle(s.due ? Skin.act : Skin.mut)
        }
        let rest = facts(b, s, first: true).joined(separator: ", ")
        let lead: Text = Text("In " + Routine.span(soon)).foregroundStyle(Skin.act)
        return rest.isEmpty ? lead : lead + Text(", " + rest).foregroundStyle(Skin.mut)
    }

    private func facts(_ b: RBlock, _ s: Stand, first: Bool) -> [String] {
        var w: [String] = []
        let after = b.title.components(separatedBy: " · ").dropFirst().joined(separator: ", ")
        if !after.isEmpty { w.append(after) }
        let set = store.ticked(day, b)
        if !set && store.canTick(day, b, now) && store.missed(day, b, now) { w.append("not logged") }
        if set { w.append(b.kind == "bed" ? "doesn't ring" : "goes to plan") }
        if let l = store.startedLine(day, b) {
            w.append(Self.low(l))
        } else if s.due {
            w.append(b.start >= RTime.nowRel(now) - 1 ? "starts now" : Self.low(Routine.notYet(b.kind)))
        }
        if !b.project.isEmpty { w.append(b.project) }
        if b.kind == "meal" {
            let m = store.food(day, b)
            w.append(m.isEmpty ? "not planned yet" : m)
        }
        if b.kind == "bed", let t = store.wakeTime(after: day), let n = Routine.slept(bed: b.at, woke: t, asleep: 0) { w.append(Routine.span(n) + " of sleep") }
        if !s.due && !["meal", "wake", "bed"].contains(b.kind) { w.append((first ? "for " : "") + Routine.span(b.mins)) }
        if b.cut > 0 { w.append("\(b.cut) min less today") }
        if store.dayData(day).due(b) == nil, let d = (store.dayData(day).delays ?? []).last(where: { $0.block == b.id }) {
            w.append("from " + d.from + (d.reason.isEmpty ? "" : ", " + Routine.lateName(d.reason).lowercased()))
        }
        return w
    }

    private static func cap(_ s: String) -> String { s.prefix(1).uppercased() + s.dropFirst() }
    private static func low(_ s: String) -> String { s.prefix(1).lowercased() + s.dropFirst() }

    private func doneBand(_ p: Plan) -> some View {
        let off = p.gone.filter { $0.stand.off }.count
        let none = off == p.gone.count ? "\(off) called off" : "\(p.gone.count) earlier"
        let words = p.marks.isEmpty ? none : "\(p.answered) done since " + p.since
        let marks: [Bool] = Array(p.marks.suffix(8))
        return Button {
            V2.haptic()
            withAnimation(.snappy(duration: 0.25)) { doneOpen.toggle() }
        } label: {
            HStack(spacing: 4) {
                Text(words).font(.system(size: 17, weight: .medium)).lineLimit(1).minimumScaleFactor(0.8)
                Spacer(minLength: 10)
                ForEach(marks.indices, id: \.self) { i in mark(marks[i]) }
                if marks.isEmpty { V2Go() }
            }
            .foregroundStyle(Skin.ink)
            .padding(.horizontal, V2.side)
            .frame(height: 60)
            .background(Skin.soft)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel(words)
        .accessibilityValue(doneOpen ? "Open" : "Closed")
    }

    private func mark(_ done: Bool) -> some View {
        RoundedRectangle(cornerRadius: 5, style: .continuous).fill(done ? Skin.ink : Skin.soft2)
            .frame(width: 18, height: 18)
            .overlay {
                Image(systemName: done ? "checkmark" : "xmark").font(.system(size: 9, weight: .semibold))
                    .foregroundStyle(done ? Skin.page : Skin.ink)
            }
            .accessibilityHidden(true)
    }

    private func goneRows(_ p: Plan) -> some View {
        ForEach(p.gone) { l in live(l, goneFace(l, last: l.id == p.gone.last?.id)) }
    }

    private func goneFace(_ l: Line, last: Bool) -> some View {
        let b = l.block, s = l.stand, sub = goneLine(b, s)
        return HStack(spacing: 14) {
            V2Check(state: s.gone ? .off : s.ended ? .done : .open)
            VStack(alignment: .leading, spacing: 2) {
                Text(RoutineStore.head(s.ended ? b.bare : b.title)).font(.system(size: 17, weight: .medium)).lineLimit(1)
                if !sub.isEmpty { Text(sub).font(.system(size: 15)).foregroundStyle(Skin.mut).lineLimit(2) }
            }
            .multilineTextAlignment(.leading)
            Spacer(minLength: 8)
            Text(b.at).font(.system(size: 16)).monospacedDigit().foregroundStyle(Skin.mut)
        }
        .padding(.vertical, 10)
        .frame(minHeight: 62)
        .overlay(alignment: .bottom) { if !last { Self.hair.padding(.leading, 40) } }
        .padding(.horizontal, V2.side)
    }

    private func goneLine(_ b: RBlock, _ s: Stand) -> String {
        if let a = s.a {
            if a.choice == "bed" { return "In bed at " + a.at }
            let ran: String = store.ranLine(day, b).map { ", " + $0 } ?? ""
            if store.partly(day, b) { return store.food(day, b) + ran }
            let slept: String = b.kind == "wake" ? store.slept(day).map { ", " + Routine.span($0) } ?? "" : ""
            return RoutinePage.short(a, b) + slept + ran
        }
        if let l = store.ranLine(day, b) { return l }
        if let e = store.covering(b, day) { return "Instead: " + e.name }
        return s.off ? "" : Self.cap(facts(b, s, first: false).joined(separator: ", "))
    }

    @ViewBuilder private func menu(_ b: RBlock, _ s: Stand) -> some View {
        if let on = s.on {
            onMenu(b, on, s)
        } else if s.a == nil && !s.off && b.of.isEmpty {
            if s.right == .start { Button { go(b) } label: { Label(store.step(day, b, now).title, systemImage: "play") } }
            Button { show(b) } label: { Label("Open", systemImage: "checkmark.circle") }
            moveMenu(b)
            tickMenu(b)
            Button { put("edit", b) } label: { Label("Edit", systemImage: "square.and.pencil") }
            if isToday { Button { put("why", b) } label: { Label("Later", systemImage: "clock.arrow.circlepath") } }
            Button(role: .destructive) { drop(b) } label: { Label("Cancel", systemImage: "xmark.circle") }
        } else if s.a != nil {
            Button { put("edit", b) } label: { Label("Edit", systemImage: "square.and.pencil") }
        }
    }

    @ViewBuilder private func onMenu(_ b: RBlock, _ on: RoutineOn, _ s: Stand) -> some View {
        Button { put("open", b) } label: { Label(b.kind == "meal" ? "Change what you eat" : "Add details", systemImage: "square.and.pencil") }
        Button { put("now") } label: { Label("Something else now", systemImage: "arrow.triangle.swap") }
        if store.canAdd(on) { Button { store.more(day, id: b.id) } label: { Label("15 min more", systemImage: "plus") } }
        if s.a == nil || s.a?.choice == "going" {
            Button { store.unstart(day, b) } label: { Label("Not started yet", systemImage: "arrow.uturn.backward") }
        }
        Button(role: .destructive) { drop(b) } label: { Label("Cancel", systemImage: "xmark.circle") }
    }

    @ViewBuilder private func moveMenu(_ b: RBlock) -> some View {
        if b.kind == "gym" {
            Button { put("gymDate", b) } label: { Label("Move gym", systemImage: "calendar") }
        } else if day >= today, b.end + 15 < 1440, !Routine.fixed.contains(b.kind) {
            Button { store.move(day, b, to: RTime.clock(b.start + 15), every: false, push: true) } label: {
                Label("Move 15 minutes later", systemImage: "clock.arrow.circlepath")
            }
        }
    }

    @ViewBuilder private func tickMenu(_ b: RBlock) -> some View {
        if store.canTick(day, b, now) {
            let set = store.ticked(day, b), late = store.missed(day, b, now)
            Button { store.tick(day, b) } label: {
                Label(set ? "Let it ring" : late ? "Went to plan" : "Goes to plan, don't ring", systemImage: set ? "bell" : "bell.slash")
            }
        }
    }

    private var deadlines: some View {
        let open: [Deadline] = made?.deadlines ?? dates.open
        let link = open.isEmpty ? "" : open.count > 3 ? "All \(open.count)" : "All"
        return V2Section("Deadlines", link: link, go: { MooRoute.open("deadlines") }) {
            if open.isEmpty {
                V2Row("Add a deadline", sub: "A date you want to meet: the days left show here", lead: .icon("plus"), last: true,
                      action: { MooRoute.open("deadlines/new") })
            } else {
                HStack(spacing: 0) {
                    ForEach(Array(open.prefix(3).enumerated()), id: \.element.id) { i, d in deadline(d, i) }
                }
            }
        }
    }

    private func deadline(_ d: Deadline, _ i: Int) -> some View {
        let n = d.left, hot = n <= 2
        let unit = n == 0 ? "today" : n < 0 ? (n == -1 ? "day past" : "days past") : n == 1 ? "day" : "days"
        let sub = d.steps.isEmpty ? V2HealthDay.full(d.day) : "\(d.stepsDone) of \(d.steps.count) done"
        return Button { V2.haptic(); MooRoute.open("deadlines/" + d.id) } label: {
            VStack(alignment: .leading, spacing: 1) {
                HStack(alignment: .firstTextBaseline, spacing: 4) {
                    Text("\(abs(n))").font(.system(size: 34, weight: .semibold)).kerning(-1.2).monospacedDigit().layoutPriority(1)
                    Text(unit).font(.system(size: 15, weight: .medium)).minimumScaleFactor(0.7)
                }
                .foregroundStyle(hot ? Skin.act : Skin.ink)
                Text(d.title).font(.system(size: 15.5, weight: .semibold)).foregroundStyle(Skin.ink)
                Text(sub).font(.system(size: 14)).foregroundStyle(Skin.mut)
            }
            .lineLimit(1)
            .padding(.leading, i == 0 ? V2.side : 16)
            .padding(.trailing, 8)
            .padding(.top, 10)
            .frame(maxWidth: .infinity, minHeight: 112, maxHeight: 112, alignment: .topLeading)
            .background(i % 2 == 0 ? Skin.soft : Skin.soft2)
            .overlay(alignment: .bottom) {
                if let gone = d.progress ?? d.timeGone { V2Meter(gone, on: hot ? Skin.red : Skin.ink, off: Color.clear, height: 4) }
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
        .accessibilityLabel(d.title + ", " + d.leftText + ", " + sub)
    }

    @ViewBuilder private var list: some View {
        if let l = made?.lists ?? (pulse.hasKey ? pulse.lists : nil) {
            V2Section("Today's list", count: l.today.isEmpty ? "" : "\(l.today.count - l.todayOpen) of \(l.today.count)") {
                lines(l)
                todos(l)
                foot(l)
            }
        } else if pulse.hasKey {
            V2Section("Today's list") {
                V2Row(pulse.problem.isEmpty ? "Loading\u{2026}" : pulse.problem, sub: "Tap to try again", lead: .icon("arrow.clockwise"), last: true,
                      action: { Task { await pulse.look(force: true) } })
            }
        } else {
            V2Section("Today's list") {
                V2Row("Set up Pulse", sub: "Add its address and key: your list and to-dos show here", lead: .icon("checklist"), last: true,
                      action: { MooLink.shared.tab = "setup" })
            }
        }
    }

    @ViewBuilder private func lines(_ l: PulseLists) -> some View {
        if l.today.isEmpty {
            Text("Nothing on today's list yet.").font(.system(size: 16)).foregroundStyle(Skin.mut)
                .padding(.horizontal, V2.side).padding(.vertical, 10)
        } else {
            segments(l.today.count - l.todayOpen, l.today.count)
        }
        if !l.status.isEmpty {
            Text(Self.cap(l.status.replacingOccurrences(of: " · ", with: ", "))).font(.system(size: 15))
                .foregroundStyle(l.late ? Skin.act : Skin.mut).padding(.horizontal, V2.side).padding(.top, 2)
        }
        ForEach(l.today) { x in item(x, "today") }
        addLine
        if !l.posted && l.carry > 0 {
            V2Row("Carry over from yesterday", sub: "\(l.carry) open line" + (l.carry == 1 ? "" : "s"), lead: .icon("arrow.uturn.right"), last: true,
                  action: { pulse.carry() })
        }
    }

    private func segments(_ done: Int, _ all: Int) -> some View {
        HStack(spacing: all > 14 ? 2 : 4) {
            ForEach(0..<all, id: \.self) { i in RoundedRectangle(cornerRadius: 2).fill(i < done ? Skin.ink : Skin.soft2).frame(height: 6) }
        }
        .padding(.horizontal, V2.side)
        .padding(.vertical, 6)
        .accessibilityHidden(true)
    }

    private func item(_ x: PulseLine, _ kind: String) -> some View {
        let new = x.id.hasPrefix("new-"), said = meta(x)
        return HStack(spacing: 0) {
            Button { V2.haptic(); pulse.tick(kind, x.id, !x.done) } label: {
                V2Check(state: x.done ? .done : .open).padding(.leading, V2.side).frame(width: 62, height: 62, alignment: .leading).contentShape(Rectangle())
            }
            .buttonStyle(PressStyle())
            Button {
                V2.haptic()
                if kind == "todo" { pulse.editing = TodoDraft(x) } else { pulse.tick(kind, x.id, !x.done) }
            } label: {
                VStack(alignment: .leading, spacing: 2) {
                    Text(x.text).font(.system(size: 18, weight: .medium)).foregroundStyle(x.done ? Skin.mut : Skin.ink).lineLimit(3)
                    if !said.text.isEmpty { Text(said.text).font(.system(size: 15)).foregroundStyle(said.hot ? Skin.act : Skin.mut).lineLimit(1) }
                }
                .multilineTextAlignment(.leading)
                .padding(.vertical, 10)
                .frame(maxWidth: .infinity, minHeight: 62, alignment: .leading)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .padding(.trailing, V2.side)
        }
        .overlay(alignment: .bottom) { Self.hair.padding(.leading, 62).padding(.trailing, V2.side) }
        .disabled(new)
    }

    private func meta(_ x: PulseLine) -> (text: String, hot: Bool) {
        guard let d = x.due else { return (Self.cap(x.meta), false) }
        let key = Board.dayF.string(from: Date())
        if d == key { return ("Due today", !x.done) }
        return ("Due " + V2HealthDay.full(d), !x.done && d < key)
    }

    private var addLine: some View {
        HStack(spacing: 0) {
            Image(systemName: "plus").font(.system(size: 15, weight: .semibold)).frame(width: 26, height: 26)
                .background(RoundedRectangle(cornerRadius: 7, style: .continuous).fill(Skin.soft))
                .frame(width: 42, alignment: .leading)
            TextField("Add a line to today", text: $line).font(.system(size: 18)).focused($typing).submitLabel(.done).onSubmit { addIt() }
            if !line.trimmingCharacters(in: .whitespaces).isEmpty {
                Button { addIt() } label: {
                    Text("Add").font(.system(size: 16, weight: .medium)).foregroundStyle(Skin.act).frame(minWidth: 44, minHeight: 44).contentShape(Rectangle())
                }
                .buttonStyle(.plain)
            }
        }
        .frame(minHeight: 62)
        .padding(.horizontal, V2.side)
        .contentShape(Rectangle())
        .onTapGesture { typing = true }
    }

    private func addIt() {
        let t = line.trimmingCharacters(in: .whitespacesAndNewlines)
        line = ""
        typing = false
        guard !t.isEmpty else { return }
        V2.haptic()
        pulse.add(t)
    }

    @ViewBuilder private func todos(_ l: PulseLists) -> some View {
        let few = !allTodos && l.todos.count > 6
        let shown: [PulseLine] = few ? Array(l.todos.prefix(5)) : l.todos
        HStack {
            Text("To-dos").font(.system(size: 16, weight: .semibold))
            Spacer()
            Text(l.todosOpen == 0 ? "None open" : "\(l.todosOpen) open").font(.system(size: 15)).foregroundStyle(Skin.mut)
        }
        .padding(.horizontal, V2.side)
        .padding(.top, 14)
        .padding(.bottom, 2)
        ForEach(shown) { x in item(x, "todo") }
        if few {
            V2Row("All \(l.todos.count) to-dos", lead: .icon("chevron.down"), action: { withAnimation(.snappy(duration: 0.25)) { allTodos = true } }) { EmptyView() }
        }
        V2Row("New to-do", lead: .icon("plus"), last: true, action: { pulse.editing = TodoDraft() }) { EmptyView() }
    }

    private func foot(_ l: PulseLists) -> some View {
        let at: String = l.at.map { ", " + RTime.hhmm(rtMinutes($0)) } ?? ""
        let bad = !pulse.problem.isEmpty
        return Button { V2.haptic(); Task { await pulse.look(numbers: true, force: true) } } label: {
            Text(bad ? pulse.problem : "Synced with Pulse" + at).font(.system(size: 14)).foregroundStyle(bad ? Skin.act : Skin.mut)
                .multilineTextAlignment(.leading)
                .frame(maxWidth: .infinity, minHeight: 44, alignment: .leading)
                .padding(.horizontal, V2.side)
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityHint("Reads it again")
    }

    private var insights: some View {
        let tiles: [V2Tiles.Tile] = [levelTile, screenTile, proteinTile, gymTile].compactMap { $0 }
        return VStack(spacing: 0) {
            if !tiles.isEmpty { V2Section("Insights") { V2Tiles(height: 168, tiles: tiles) } }
        }
    }

    private var levelTile: V2Tiles.Tile? {
        guard let g = game else { return nil }
        return V2Tiles.Tile(label: "Level \(g.level)", value: "\(g.xp)", unit: "of \(g.need)", sub: g.isToday ? "\(g.todayXP) today" : "", art: .dial(g.pct),
                            open: { GymStart.openGymPage() })
    }

    private var screenTile: V2Tiles.Tile? {
        let key = Board.dayF.string(from: Date()), before = RTime.add(key, -1)
        guard let t = days.first(where: { $0.day == key }), t.active >= 60 else { return nil }
        var sub = ""
        if let y = days.first(where: { $0.day == before }), y.active >= 60 { sub = "Yesterday " + V2HealthGoal.span(y.active / 3600) }
        return V2Tiles.Tile(label: "Screen time", value: V2HealthGoal.span(t.active / 3600), sub: sub, art: hours(t), open: { put("screen") })
    }

    private func hours(_ t: Today) -> V2Art? {
        var v = [Double](repeating: 0, count: 24)
        for h in t.hours ?? [] where v.indices.contains(h.hour) { v[h.hour] = h.active }
        guard let a = v.firstIndex(where: { $0 > 0 }), let z = v.lastIndex(where: { $0 > 0 }), z > a else { return nil }
        let hour = Calendar.current.component(.hour, from: now)
        return .bars(Array(v[a...z]), lit: hour >= a && hour <= z ? hour - a : nil)
    }

    private var proteinTile: V2Tiles.Tile? {
        let monday = V2HealthDay.monday(today)
        let list: [String] = (0..<7).map { RTime.add(monday, $0) }
        let eaten: [Double] = list.map { $0 <= today ? food.value(.protein, $0) ?? 0 : 0 }
        guard eaten.contains(where: { $0 > 0 }) else { return nil }
        let have: Double = food.value(.protein, today) ?? 0
        let unit: String = food.target(.protein).map { "of " + Fmt.n($0.rounded()) + " g" } ?? "g"
        var sub = ""
        if eaten.filter({ $0 > 0 }).count > 1, let top = eaten.max(), let i = eaten.firstIndex(of: top), let d = RTime.date(list[i]) {
            sub = list[i] == today ? "Best day of the week" : "Best day " + d.formatted(.dateTime.weekday(.wide))
        }
        return V2Tiles.Tile(label: "Protein", value: Fmt.n(have.rounded()), unit: unit, sub: sub, art: .bars(eaten, lit: list.firstIndex(of: today)),
                            open: { protein = true })
    }

    private var gymTile: V2Tiles.Tile? {
        guard gym.weekCount > 0 || !store.gymDays().isEmpty else { return nil }
        let marks: [V2Mark] = gym.thisWeek.map { d in d.on ? .done : d.today ? .today : .none }
        return V2Tiles.Tile(label: "Gym this week", value: "\(gym.weekCount)", unit: "of \(gym.perWeek)", sub: nextGym, art: .week(marks),
                            open: { GymStart.openGymPage() })
    }

    private var nextGym: String {
        if gym.live != nil { return "On now" }
        for i in 0..<8 {
            let d = RTime.add(today, i)
            guard store.type(d) == "gym", !store.gymCancelled(d) else { continue }
            guard let b = store.blocks(d).first(where: { $0.kind == "gym" && $0.of.isEmpty }) else { continue }
            if store.isOff(b, d) || store.answers(d)[b.key] != nil { continue }
            if i == 0 && b.end <= RTime.nowRel(now) { continue }
            let when = i == 0 ? "today" : i == 1 ? "tomorrow" : RTime.weekday(d).capitalized
            return "Next " + when + " at " + b.at
        }
        return ""
    }

    private var more: some View {
        let rules = store.rules(day).map(\.label).joined(separator: ", ")
        return V2Section("More") {
            if !rules.isEmpty {
                V2Row("Weekday rules", sub: rules, lead: .icon("calendar.badge.checkmark"), action: { put("weekRules") })
            }
            Menu { dayMenu } label: {
                V2Row("Change this day", sub: "Day off, woke up late, gym days, plan a date", lead: .icon("slider.horizontal.3"), trailing: { V2Go() })
            }
            V2Row("Last 7 days", sub: "Your work, meals and sleep", lead: .icon("chart.bar.fill"), action: { put("week") })
            moos
            V2Row("Routine settings", sub: "Alarms, how they ring, your usual times", lead: .icon("gearshape.fill"), last: true, action: { put("settings") })
            alarmNote
        }
    }

    @ViewBuilder private var moos: some View {
        if MooLink.shared.paired {
            V2Row("Journal", sub: "Your days, newest first", lead: .icon("book.closed.fill"), action: { V2Web.open("updates", "journal") })
            V2Row("Everything else", sub: "Highlights, journal, tasks", lead: .icon("square.grid.2x2.fill"), action: { V2Web.open("updates") })
        }
    }

    @ViewBuilder private var alarmNote: some View {
        let words = alarms.state == "off" ? "Alarms are off for Kosmos, so these come as notices. Turn them on in Settings, Kosmos, Alarms."
            : alarms.state == "old" ? "Real alarms need iOS 26. On this phone they come as notices." : ""
        if !words.isEmpty {
            Text(words).font(.system(size: 14)).foregroundStyle(Skin.mut).fixedSize(horizontal: false, vertical: true)
                .padding(.horizontal, V2.side).padding(.top, 10)
        }
    }

    @ViewBuilder private var dayMenu: some View {
        Button { put("off") } label: { Label("Day off", systemImage: "moon.zzz") }
        if isToday { Button { put("late") } label: { Label("Woke up late", systemImage: "alarm") } }
        if store.type(day) == "sunday" { Button { put("sunday") } label: { Label("Move Sunday's work", systemImage: "clock.arrow.2.circlepath") } }
        if !tickable.isEmpty { Button { put("ticks") } label: { Label("Tick off as planned", systemImage: "checklist") } }
        Button { put("planDate") } label: { Label("Plan a date", systemImage: "calendar") }
        Button { put("gymDays") } label: { Label("Gym days", systemImage: "dumbbell") }
        Button { put("weekRules") } label: { Label("Weekday rules", systemImage: "calendar.badge.checkmark") }
        Button { put("timer") } label: { Label("Break timer on my PC", systemImage: "desktopcomputer") }
        Button { put("calendar") } label: { Label("Calendar and shortcuts", systemImage: "calendar.badge.clock") }
    }

    @ViewBuilder private func shown(_ u: Up) -> some View {
        if let b = u.block {
            if u.what == "open" {
                BlockSheet(day: u.day, block: b)
            } else {
                NavigationStack { asking(u.what, u.day, b) }.presentationDragIndicator(.visible)
            }
        } else if u.what == "late" {
            NavigationStack { LateSheet(day: u.day) }.presentationDetents([.medium, .large]).presentationDragIndicator(.visible)
        } else if u.what == "sunday" {
            NavigationStack { SundaySheet(day: u.day) }.presentationDetents([.medium, .large]).presentationDragIndicator(.visible)
        } else {
            NavigationStack { dayPage(u.what, u.day) }.presentationDragIndicator(.visible)
        }
    }

    @ViewBuilder private func asking(_ what: String, _ d: String, _ b: RBlock) -> some View {
        switch what {
        case "gymDate": GymDestination(day: d, block: b) { up = nil }
        case "why": RtWhy(day: d, block: b) { up = nil }
        case "edit": RtEdit(day: d, block: b) { up = nil }
        default: RtCancel(day: d, block: b) { up = nil }
        }
    }

    @ViewBuilder private func dayPage(_ what: String, _ d: String) -> some View {
        switch what {
        case "now": RtEventForm(day: d, starts: true) { up = nil; now = Date() }
        case "event": RtEventForm(day: d) { up = nil }
        case "add": RtAlarmAdd(day: d) { up = nil }
        case "ticks": RtTickOff(day: d) { up = nil }
        case "off": OffSheet(day: d)
        case "week": RoutineWeek()
        case "alarms": RtAlarms()
        case "screen": PCStatsView(days: days, focus: Board.dayF.string(from: Date()))
        default: setPage(what, d)
        }
    }

    @ViewBuilder private func setPage(_ what: String, _ d: String) -> some View {
        switch what {
        case "calendar": ConnectionsView()
        case "weekRules": RtWeekRules(day: d, close: true)
        case "gymDays": GymDaysEditor()
        case "planDate": PlanDate(day: Binding(get: { day }, set: { new in pick(new) }))
        case "timer": RtTimerPage()
        default: RoutineSettingsView()
        }
    }

    private var red: Bool { past && isToday }

    private func clock() {
        guard made != nil || TabState.shared.nativePage else { return }
        let sheet = up != nil && up?.what != "late" && up?.what != "sunday"
        if red || sheet { StatusBar.light() } else { StatusBar.back() }
    }

    private func clockSoon() {
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: 80_000_000)
            clock()
        }
    }

    private func clocked(_ page: some View) -> some View {
        page
            .onChange(of: red) { _, _ in clock() }
            .onChange(of: up?.id) { _, _ in clock() }
            .onReceive(TabState.shared.$webOpened) { _ in clockSoon() }
            .onReceive(TabState.shared.$webPage) { _ in clockSoon() }
            .onReceive(MooLink.shared.$tab) { _ in clockSoon() }
            .onReceive(V2Highlights.shared.$show) { id in if id == nil { clockSoon() } }
            .onDisappear { StatusBar.back() }
    }
}
