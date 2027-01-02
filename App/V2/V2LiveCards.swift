import SwiftUI

struct LiveWater: View {
    let have: Double
    let goal: Double
    var hold = 0
    var inset = false
    var tone: V2Button.Tone = .red
    let add: (Int) -> Void
    var undo: (() -> Void)?
    var note = ""
    var open: (() -> Void)?
    @State private var want = 0

    private var asked: Int { want > 0 ? want : hold }

    var body: some View {
        LivePanel(icon: "drop.fill", title: "Water", inset: inset) { if let open { V2Link("Last days", go: open) } } content: {
            HStack(spacing: 8) {
                LiveNumber(Fmt.n(have + Double(asked) / 1000, 2), unit: "of \(Fmt.n(goal, 2)) L")
                Spacer(minLength: 8)
                if let undo {
                    Button { V2.haptic(); undo() } label: {
                        Image(systemName: "arrow.uturn.backward").font(.system(size: 15, weight: .semibold))
                            .frame(width: 44, height: 44)
                            .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(Skin.page))
                            .contentShape(Rectangle())
                    }
                    .buttonStyle(PressStyle())
                    .accessibilityLabel("Take back the last water")
                }
            }
            .frame(minHeight: 48)
            LiveGlasses(have: have, goal: max(goal, 0.25), asked: asked, ask: set).padding(.top, 10)
            Text(line).font(.system(size: 15)).foregroundStyle(Skin.mut).contentTransition(.numericText()).padding(.top, 10)
            HStack(spacing: 8) {
                LiveButton(asked > 0 ? "Add \(asked) ml" : "Add 250 ml", tone) {
                    let ml = asked > 0 ? asked : 250
                    want = 0
                    add(ml)
                }
                if asked > 0 { V2Button("Cancel", .gray) { set(0) } } else { LiveButton("Add 500 ml", .gray) { add(500) } }
            }
            .padding(.top, 14)
            if !note.isEmpty { Text(note).font(.system(size: 14)).foregroundStyle(Skin.mut).padding(.top, 10) }
        }
    }

    private var line: String {
        let left = Int(((goal - have - Double(asked) / 1000) * 4).rounded(.up))
        return left <= 0 ? "That is your goal for today" : left == 1 ? "1 glass to go" : "\(left) glasses to go"
    }

    private func set(_ ml: Int) {
        guard ml != want else { return }
        V2.haptic()
        withAnimation(Live.still ? nil : .snappy(duration: 0.18)) { want = ml }
    }
}

struct LiveNights: View {
    let days: [String]
    let hours: [Double?]
    let goal: Double
    let log: (Double) -> Void
    let open: () -> Void
    @State private var pick: Int
    @State private var asks: Bool
    @State private var want: Double

    init(days: [String], hours: [Double?], goal: Double, asks: Bool = false, pick: Int? = nil, log: @escaping (Double) -> Void,
         open: @escaping () -> Void) {
        self.days = days
        self.hours = hours
        self.goal = goal
        self.log = log
        self.open = open
        let known: [Double] = hours.compactMap { $0 }
        let usual: Double = known.isEmpty ? goal : known.reduce(0, +) / Double(known.count)
        _pick = State(initialValue: pick ?? max(days.count - 1, 0))
        _asks = State(initialValue: asks)
        _want = State(initialValue: (usual * 4).rounded() / 4)
    }

    private var last: Double? { hours.last.flatMap { $0 } }

    var body: some View {
        LivePanel(icon: "moon.fill", title: "Sleep") { V2Link("Last days", go: open) } content: {
            if asks { ruler } else { nights }
        }
    }

    @ViewBuilder private var nights: some View {
        let s = say
        LiveSay(main: s.main, rest: s.rest)
        LiveColumns(name: "The last seven nights", bars: bars, pick: $pick, height: 96, goal: goal)
        if last == nil {
            V2Button("Log last night", .gray) { withAnimation(Live.still ? nil : Live.spring) { asks = true } }.padding(.top, 16)
        }
    }

    private var bars: [LiveColumns.Bar] {
        days.enumerated().map { n, d in
            let h: Double? = hours.indices.contains(n) ? hours[n] : nil
            return LiveColumns.Bar(id: d, name: V2HealthDay.letters[V2HealthDay.weekday(d)], value: h ?? 0,
                                   said: V2HealthDay.name(d) + ", " + (h.map { V2HealthGoal.span($0) } ?? "not logged"),
                                   red: n == days.count - 1 && h != nil)
        }
    }

    private var say: (main: String, rest: String) {
        guard days.indices.contains(pick), hours.indices.contains(pick) else { return ("–", "") }
        let night = pick == days.count - 1 ? "Last night" : V2HealthDay.name(days[pick])
        guard let h = hours[pick] else { return ("Not logged", night) }
        let d: Double = h - goal
        let tail = abs(d) < 0.2 ? "right at your goal" : V2HealthGoal.span(abs(d)) + (d > 0 ? " over your goal" : " under your goal")
        return (V2HealthGoal.span(h), night + ", " + tail)
    }

    @ViewBuilder private var ruler: some View {
        LiveStepper(less: { put(want - 0.25) }, more: { put(want + 0.25) }) { LiveNumber(V2HealthGoal.span(want), size: 48) }.padding(.top, 6)
        V2HealthRuler(value: $want, step: 0.25, range: 0...14, major: 4, gap: 14, label: { Fmt.n($0) + " h" })
            .padding(.top, 12).padding(.horizontal, -V2.side)
        HStack(spacing: 8) {
            LiveButton("Save", done: "Saved") { save() }
            V2Button("Cancel", .gray) { withAnimation(Live.still ? nil : Live.spring) { asks = false } }
        }
        .padding(.top, 12)
    }

    private func put(_ v: Double) { want = min(max(v, 0), 14) }

    private func save() {
        log(want)
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: 700_000_000)
            pick = max(days.count - 1, 0)
            withAnimation(Live.still ? nil : Live.spring) { asks = false }
        }
    }
}

struct LiveStepper<Number: View>: View {
    let less: () -> Void
    let more: () -> Void
    var by = ""
    @ViewBuilder let number: () -> Number

    var body: some View {
        HStack(spacing: 12) {
            V2HealthNudge(icon: "minus", label: by.isEmpty ? "Less" : by + " less", ground: Skin.page, act: less)
            number().frame(maxWidth: .infinity)
            V2HealthNudge(icon: "plus", label: by.isEmpty ? "More" : by + " more", ground: Skin.page, act: more)
        }
    }
}

struct LiveSort: View {
    let list: [MoneyEntry]
    let guess: (MoneyEntry) -> String
    let when: (MoneyEntry) -> String
    var hold: CGFloat = 0
    let take: (MoneyEntry, String) -> Void
    let edit: (MoneyEntry) -> Void
    let all: () -> Void
    @State private var turn = 0

    var body: some View {
        if !list.isEmpty {
            let e = list[turn % list.count], k = guess(e), known = k != "other", kind = MoneyKind.of(k)
            VStack(spacing: 0) {
                HStack(spacing: 8) {
                    Text(list.count == 1 ? "1 needs a kind" : "\(list.count) need a kind").font(.system(size: 15.5, weight: .medium))
                        .contentTransition(.numericText())
                    Spacer(minLength: 8)
                    V2Link("View all", go: all)
                }
                .padding(.horizontal, V2.side).padding(.top, 8).frame(minHeight: 44)
                LiveAsk(icon: known ? kind.icon : "questionmark", title: e.payee.isEmpty ? "No name" : e.payee,
                        line: when(e) + (known ? ", " + RoutineStore.low(kind.name) + "?" : ""),
                        side: (e.income ? "+" : "") + MoneyFmt.rupees(e.amount),
                        yes: LiveWay(known ? kind.name : "Pick a kind", known ? kind.icon : "square.and.pencil") { if known { take(e, k) } else { edit(e) } },
                        no: list.count > 1 ? LiveWay("Next", "arrow.right") { turn += 1 } : nil,
                        bare: true, hold: hold, open: { edit(e) })
            }
            .background(Skin.soft)
        }
    }
}

struct LiveSpent: View {
    let daily: [Double]
    let today: Int?
    let name: (Int) -> String
    @State private var pick: Int

    init(daily: [Double], today: Int?, pick: Int? = nil, name: @escaping (Int) -> String) {
        self.daily = daily
        self.today = today
        self.name = name
        let top: Int = daily.indices.max { daily[$0] < daily[$1] } ?? 0
        _pick = State(initialValue: pick ?? today ?? top)
    }

    private var bars: [LiveColumns.Bar] {
        daily.enumerated().map { n, v in
            LiveColumns.Bar(id: "\(n)", name: n % 7 == 0 ? "\(n + 1)" : "", value: v, said: name(n) + ", " + MoneyFmt.rupees(v.rounded()),
                            red: n == today && v > 0, ahead: today.map { n > $0 } ?? false)
        }
    }

    var body: some View {
        let v: Double = daily.indices.contains(pick) ? daily[pick] : 0
        VStack(alignment: .leading, spacing: 0) {
            LiveSay(main: v <= 0 ? "Nothing" : MoneyFmt.rupees(v.rounded()), rest: pick == today ? "Today" : name(pick))
            LiveColumns(name: "Spent each day", bars: bars, pick: $pick, height: 96)
        }
        .padding(.horizontal, V2.side).padding(.top, 4).padding(.bottom, 8)
    }
}

struct LiveBudget: View {
    let now: Double
    let spent: Double
    let save: (Double) -> Void
    let type: () -> Void
    @Environment(\.dismiss) private var dismiss
    @State private var value: Double

    init(now: Double, spent: Double, save: @escaping (Double) -> Void, type: @escaping () -> Void) {
        self.now = now
        self.spent = spent
        self.save = save
        self.type = type
        let from: Double = now > 0 ? now : max(spent, 20_000)
        _value = State(initialValue: (from / 500).rounded() * 500)
    }

    private var line: String {
        let d: Double = value - spent
        return MoneyFmt.rupees(abs(d).rounded()) + (d < 0 ? " under what is spent already" : " left this month")
    }

    var body: some View {
        VStack(spacing: 0) {
            V2OpenedTop("Monthly budget", sub: MoneyFmt.rupees(spent.rounded()) + " spent so far", backIcon: "xmark", back: { dismiss() }, trailing: { EmptyView() })
            ScrollView {
                VStack(spacing: 0) {
                    HStack(spacing: 12) {
                        V2HealthNudge(icon: "minus", label: "Less") { put(value - 500) }
                        LiveNumber(MoneyFmt.rupees(value), size: 50).frame(maxWidth: .infinity)
                        V2HealthNudge(icon: "plus", label: "More") { put(value + 500) }
                    }
                    .padding(.horizontal, V2.side)
                    Text(line).font(.system(size: 16)).foregroundStyle(Skin.mut).monospacedDigit().contentTransition(.numericText()).padding(.top, 4)
                    V2HealthRuler(value: $value, step: 500, range: 0...1_000_000, label: { MoneyFmt.short($0) }).padding(.top, 20)
                    V2Button("Type it", icon: "keyboard", .gray) { dismiss(); type() }.padding(.horizontal, V2.side).padding(.top, 20)
                }
                .padding(.vertical, 26)
            }
        }
        .background(Skin.page)
        .foregroundStyle(Skin.ink)
        .safeAreaInset(edge: .bottom, spacing: 0) {
            V2HealthFoot(main: "Save", go: { Haptic.done(); save(value); dismiss() }, other: now > 0 ? "Remove" : "Cancel", alt: {
                if now > 0 { save(0) }
                dismiss()
            })
        }
        .presentationDetents([.medium, .large])
    }

    private func put(_ v: Double) { value = min(max(v, 0), 1_000_000) }
}

struct LiveMovers: View {
    struct Mover: Identifiable, Equatable {
        let item: MktItem
        let price: Double
        let pct: Double
        var id: String { item.id }
    }
    let list: [Mover]
    @State private var pick = 0

    private var one: Mover? { list.indices.contains(pick) ? list[pick] : list.first }

    private var bars: [LiveColumns.Bar] {
        list.map { m in
            LiveColumns.Bar(id: m.id, name: list.count <= 7 ? String(m.item.symbol.prefix(5)) : "", value: m.pct,
                            said: m.item.name + ", " + MktSay.change(m.pct, 1), red: m.pct < 0)
        }
    }

    var body: some View {
        if let m = one {
            LivePanel(icon: "chart.bar.fill", title: "Your list today", inset: true) {
                Text("\(list.filter { $0.pct > 0 }.count) up, \(list.filter { $0.pct < 0 }.count) down").font(.system(size: 15)).foregroundStyle(Skin.mut)
            } content: {
                NavigationLink { MarketsDetail(item: m.item) } label: {
                    HStack(spacing: 8) {
                        LiveSay(main: m.item.name, rest: MktSay.count(m.price, m.item) + ", " + MktSay.change(m.pct))
                        V2Go()
                    }
                    .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                LiveColumns(name: "Your list today", bars: bars, pick: $pick, height: 116)
            }
        }
    }
}

struct LiveStep: View {
    let item: Deadline
    let step: DeadlineStep
    var inset = false
    var hold: CGFloat = 0
    let tick: () -> Void
    var open: (() -> Void)?

    var body: some View {
        LiveAsk(icon: "flag.fill", title: step.title, line: "Next step",
                side: step.left.map { DeadlineDetail.leftLine($0) } ?? "",
                yes: LiveWay("Done", "checkmark", go: tick), no: open.map { go in LiveWay("All steps", "list.bullet", go: go) },
                inset: inset, hold: hold, open: open) {
            LiveCount(done: item.stepsDone, all: item.steps.count, word: "done")
        }
    }
}

struct LiveCount: View {
    let done: Int
    let all: Int
    let word: String

    var body: some View {
        HStack(spacing: 12) {
            V2ArtView(art: .steps(done, of: all))
            Text("\(done) of \(all) \(word)").font(.system(size: 15)).foregroundStyle(Skin.mut).monospacedDigit().fixedSize()
                .contentTransition(.numericText())
        }
    }
}

struct LiveTime<Side: View>: View {
    let icon: String
    let title: String
    let main: String
    let rest: String
    let bars: [LiveColumns.Bar]
    @Binding var pick: Int
    var foot = ""
    var inset = false
    var ended: ((Int) -> Void)?
    @ViewBuilder let side: () -> Side

    var body: some View {
        LivePanel(icon: icon, title: title, inset: inset, side: side) {
            LiveSay(main: main, rest: rest)
            LiveColumns(name: title, bars: bars, pick: $pick, height: 104, ended: ended)
            if !foot.isEmpty { Text(foot).font(.system(size: 15)).foregroundStyle(Skin.mut).monospacedDigit().padding(.top, 12) }
        }
    }
}

struct LivePulse: View {
    let item: PulseItem
    var hold: CGFloat = 0
    let move: (String) -> Void
    let open: () -> Void

    static func first(_ list: [PulseItem]) -> PulseItem? {
        func rank(_ i: PulseItem) -> Int { i.overdue ? 0 : i.state == "in_progress" ? 1 : i.due.isEmpty ? 3 : 2 }
        let mine: [PulseItem] = list.filter { $0.state != "in_review" && $0.state != "done" && !$0.state.isEmpty }
        return mine.enumerated().min { a, b in
            let x = rank(a.element), y = rank(b.element)
            return x != y ? x < y : a.element.due != b.element.due ? a.element.due < b.element.due : a.offset < b.offset
        }?.element
    }

    var body: some View {
        let on = item.state == "in_progress"
        LiveAsk(icon: PulseLook.stateIcon(item.state), title: item.title, line: item.key + ", " + PulseLook.stateName(item.state).lowercased(),
                side: item.overdue ? "Late" : "", live: on || item.overdue,
                yes: on ? LiveWay("Send to review", "eye.fill") { move("in_review") } : LiveWay("Start", "play.fill") { move("in_progress") },
                no: LiveWay("Open", "text.bubble", go: open), hold: hold, open: open)
    }
}

struct LiveMail: View {
    let list: [GmailRow]
    let time: (GmailRow) -> String
    var hold: CGFloat = 0
    let done: (GmailRow) -> Void
    let open: (GmailRow) -> Void
    @State private var turn = 0

    var body: some View {
        if !list.isEmpty {
            let r = list[turn % list.count]
            LiveAsk(icon: "envelope.fill", title: r.subject.isEmpty ? "No subject" : r.subject, line: r.from, side: time(r), live: true,
                    yes: LiveWay("Done", "checkmark") { done(r) },
                    no: list.count > 1 ? LiveWay("Next", "arrow.right") { turn += 1 } : nil, hold: hold, open: { open(r) }) {
                if !r.snippet.isEmpty {
                    Text(r.snippet).font(.system(size: 15)).foregroundStyle(Skin.mut).lineLimit(2).multilineTextAlignment(.leading)
                }
            }
        }
    }
}

struct LiveTimerCard: View {
    let icon: String
    let title: String
    let left: Double
    let whole: Double
    let on: Bool
    let held: Bool
    @Binding var set: Double
    let step: Double
    let most: Double
    let nudge: (Double) -> Void
    let start: () -> Void
    let pause: () -> Void
    let stop: () -> Void

    var body: some View {
        LivePanel(icon: icon, title: title, inset: true) {
            if on || held { Text("of " + Fmt.short(whole)).font(.system(size: 15)).foregroundStyle(Skin.mut) }
        } content: {
            LiveStepper(less: { nudge(-step) }, more: { nudge(step) }, by: Fmt.short(step)) {
                Text(Fmt.clock(left)).font(.system(size: 66, weight: .semibold)).kerning(-2).monospacedDigit().lineLimit(1).minimumScaleFactor(0.5)
                    .contentTransition(.numericText(countsDown: true))
                    .animation(Live.still ? nil : .snappy(duration: 0.25), value: Int(left))
            }
            .padding(.top, 4).padding(.bottom, 12)
            if on || held {
                V2Meter(whole > 0 ? left / whole : 0, off: Live.rest, height: 12).frame(height: 74)
            } else {
                V2HealthRuler(value: $set, step: step, range: step...most, major: step < 60 ? 4 : 5, label: { Fmt.short($0) }).padding(.horizontal, -16)
            }
            HStack(spacing: 8) {
                if on { V2Button("Pause", icon: "pause.fill", action: pause) } else { V2Button(held ? "Go on" : "Start", icon: "play.fill", action: start) }
                if on || held { V2Button("Reset", .gray, action: stop) }
            }
            .padding(.top, 14)
        }
    }
}
