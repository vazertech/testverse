import Combine
import SwiftUI

extension View {
    func rtCard(_ radius: CGFloat = 22) -> some View {
        frame(maxWidth: .infinity, alignment: .leading)
            .padding(16)
            .background(RoundedRectangle(cornerRadius: Skin.r(radius), style: .continuous).fill(RtFill.card))
    }

    func rtStatus(_ plain: Bool) -> some View { modifier(RtStatus(plain: plain)) }
}

enum RtFill {
    static let card = tone(0.045, 0.11)
    static let chip = tone(0.06, 0.16)
    private static func tone(_ light: CGFloat, _ dark: CGFloat) -> Color {
        Color(uiColor: UIColor { t in t.userInterfaceStyle == .dark ? UIColor(white: 1, alpha: dark) : UIColor(white: 0, alpha: light) })
    }
}

struct RtStatus: ViewModifier {
    let plain: Bool
    @Environment(\.colorScheme) private var scheme
    func body(content: Content) -> some View {
        content
            .onAppear { set(plain) }
            .onChange(of: plain) { _, on in set(on) }
            .onChange(of: scheme) { _, _ in set(plain) }
            .onDisappear { Skin.v2 ? StatusBar.back() : set(false) }
    }
    private func set(_ on: Bool) {
        UIApplication.shared.statusBarStyle = on && scheme == .light ? .darkContent : .lightContent
    }
}

struct RtTimePicker: View {
    let title: String
    @Binding var at: Date
    var body: some View {
        DatePicker(title, selection: $at, displayedComponents: .hourAndMinute).environment(\.locale, Locale(identifier: "en_GB"))
    }
}

struct RtButton: View {
    let title: String
    var strong = true
    var sub = ""
    let action: () -> Void
    @Environment(\.isEnabled) private var enabled

    var body: some View {
        Button(action: action) {
            VStack(spacing: 1) {
                Text(title).font(.body.weight(.semibold)).lineLimit(1).minimumScaleFactor(0.8)
                if !sub.isEmpty { Text(sub).font(.caption).opacity(0.65) }
            }
            .foregroundStyle(!enabled ? Color.secondary : strong ? Skin.onMain : Color.primary)
            .padding(.horizontal, 14)
            .frame(maxWidth: .infinity, minHeight: 52)
            .background(Pill().fill(strong && enabled ? Skin.main : RtFill.chip))
            .contentShape(Pill())
        }
        .buttonStyle(.plain)
    }
}

struct RtChip: View {
    let title: String
    let on: Bool
    let action: () -> Void
    @Environment(\.rtWide) private var wide
    var body: some View {
        Button { action(); Haptic.tap() } label: {
            Text(title).font(.subheadline.weight(.medium)).lineLimit(1).minimumScaleFactor(wide ? 0.7 : 1)
                .foregroundStyle(on ? Paper.page : Color.primary)
                .padding(.horizontal, wide ? 8 : 14)
                .frame(maxWidth: wide ? .infinity : nil).frame(height: wide ? 46 : 38)
                .background(RoundedRectangle(cornerRadius: wide ? 15 : 19, style: .continuous).fill(on ? Color.primary : RtFill.chip))
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(on ? .isSelected : [])
    }
}

struct RtTick: View {
    let title: String
    var side = ""
    let on: Bool
    let action: () -> Void
    var body: some View {
        Button { action(); Haptic.tap() } label: {
            HStack(spacing: 12) {
                Image(systemName: on ? "checkmark.circle.fill" : "circle").font(.title3)
                    .foregroundStyle(on ? Color.primary : Color.secondary.opacity(0.5))
                Text(title).foregroundStyle(Color.primary)
                Spacer(minLength: 8)
                if !side.isEmpty { Text(side).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary) }
            }
            .padding(.vertical, 9)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

struct RtReasons: View {
    @Binding var reason: String
    @Binding var note: String
    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            RtGrid(columns: 3) {
                ForEach(Routine.offReasons, id: \.0) { r in RtChip(title: r.1, on: reason == r.0) { reason = r.0 } }
            }
            TextField("Add a note", text: $note, axis: .vertical).rtCard(18)
        }
    }
}

struct RtHeading: View {
    let text: String
    var body: some View { Text(text).font(.subheadline.weight(.semibold)).foregroundStyle(.secondary) }
}

func rtMinutes(_ d: Date) -> Int {
    let c = Calendar.current.dateComponents([.hour, .minute], from: d)
    return (c.hour ?? 0) * 60 + (c.minute ?? 0)
}

struct RtForm<Content: View>: View {
    let title: String
    let button: String
    var sub = ""
    var ready = true
    let action: () -> Void
    @ViewBuilder let content: () -> Content
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 24) {
                VStack(alignment: .leading, spacing: 4) {
                    Text(title).font(.title2.weight(.semibold)).fixedSize(horizontal: false, vertical: true)
                    if !sub.isEmpty { Text(sub).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary) }
                }
                content()
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.horizontal, 20).padding(.top, 12).padding(.bottom, 24)
        }
        .scrollDismissesKeyboard(.interactively)
        .background(Paper.page)
        .safeAreaInset(edge: .bottom) {
            RtButton(title: button, action: action).disabled(!ready)
                .padding(.horizontal, 20).padding(.top, 10).padding(.bottom, 12)
                .background(Paper.page)
        }
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct RoutinePage: View {
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var alarms = RoutineAlarms.shared
    @ObservedObject private var look = Look.shared
    @State private var open: RBlock?
    @State private var sheet: String?
    @State private var year: V2Days.Ask?
    @State private var act: Act?
    @State private var day = RTime.today()
    @State private var now = Date()
    static var held: [String: CGFloat] = [:]
    @AppStorage("routine.back") private var backOn = ""
    @AppStorage("routine.swiped") private var swiped = 0
    private let tick = Timer.publish(every: 30, on: .main, in: .common).autoconnect()

    private var isToday: Bool { day == RTime.today(now) }
    private struct Act: Identifiable { let what: String; let block: RBlock; var id: String { what + block.id } }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 24) {
                    head
                    if !store.rules(day).isEmpty {
                        Button { sheet = "weekRules" } label: {
                            VStack(alignment: .leading, spacing: 6) {
                                Label("Weekday rules", systemImage: "calendar.badge.checkmark").font(.subheadline.weight(.semibold))
                                ForEach(store.rules(day)) { rule in Text(rule.label).fixedSize(horizontal: false, vertical: true) }
                            }.frame(maxWidth: .infinity, alignment: .leading).rtCard(16)
                        }.buttonStyle(.plain)
                    }
                    if let off = store.dayData(day).off { offCard(off) }
                    yesterdayCard
                    if isToday { nowCard }
                    tickLine
                    timeline
                    if swiped < 3 { Text("Swipe an activity right to start it now, left to cancel it. Tap it for the rest.").font(.footnote).foregroundStyle(.secondary) }
                    alarmNote
                }
                .padding(.horizontal, 20).padding(.top, 4).padding(.bottom, 40)
            }
            .background(Paper.page)
            .safeAreaInset(edge: .top, spacing: 0) {
                V2GoalLine(day: day) { sheet = "goal" }.padding(.horizontal, 20).padding(.bottom, 4)
                    .background(Paper.page.ignoresSafeArea(edges: .top))
            }
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button { MooLink.shared.tab = "moo" } label: { Image(systemName: "xmark") }.accessibilityLabel("Close")
                }
                ToolbarItem(placement: .topBarTrailing) {
                    Button { sheet = "alarms" } label: { Image(systemName: "bell") }.accessibilityLabel("Alarms")
                }
                ToolbarItem(placement: .topBarTrailing) {
                    Button { sheet = "event" } label: { Image(systemName: "plus") }.accessibilityLabel("Add an event")
                }
                ToolbarItem(placement: .topBarTrailing) { menu }
            }
            .fullScreenCover(item: $year) { a in V2Days(back: { year = nil }, pick: { d in year = nil; day = d }, ask: a) }
            .sheet(item: $open) { b in BlockSheet(day: day, block: b) }
            .sheet(item: $act) { a in
                NavigationStack {
                    switch a.what {
                    case "gymDate": GymDestination(day:day,block:a.block) { act = nil }
                    case "why": RtWhy(day: day, block: a.block) { act = nil }
                    case "edit": RtEdit(day: day, block: a.block) { act = nil }
                    default: RtCancel(day: day, block: a.block) { act = nil }
                    }
                }
                .presentationDragIndicator(.visible)
            }
            .sheet(item: Binding(get: { sheet.map { Named(name: $0) } }, set: { sheet = $0?.name })) { s in
                Group {
                switch s.name {
                case "calendar": NavigationStack { ConnectionsView() }
                case "weekRules": NavigationStack { RtWeekRules(day: day, close: true) }
                case "gymDays": NavigationStack { GymDaysEditor() }
                case "planDate": NavigationStack { PlanDate(day: $day) }
                case "event": NavigationStack { RtEventForm(day: day) { sheet = nil } }
                case "now": NavigationStack { RtEventForm(day: day, starts: true) { sheet = nil; now = Date() } }
                case "off": NavigationStack { OffSheet(day: day) }
                case "late": NavigationStack { LateSheet(day: day) }.presentationDetents([.medium, .large])
                case "sunday": NavigationStack { SundaySheet(day: day) }.presentationDetents([.medium, .large])
                case "week": NavigationStack { RoutineWeek() }
                case "goal": NavigationStack { YearAimForm(day) { sheet = nil } }
                case "ticks": NavigationStack { RtTickOff(day: day) { sheet = nil } }
                case "work": NavigationStack { RtNextPage(day: day) { sheet = nil } }
                case "alarms": NavigationStack { RtAlarms() }
                case "timer": NavigationStack { RtTimerPage() }
                default: NavigationStack { RoutineSettingsView() }
                }
                }
                .presentationDragIndicator(.visible)
            }
            .rtStatus(open == nil && act == nil && (sheet == nil || sheet == "late" || sheet == "sunday"))
            .onReceive(tick) { now = $0 }
            .task { RoutineAlarms.shared.reschedule(); await store.flush() }
        }
    }

    private var head: some View {
        VStack(alignment: .leading, spacing: 18) {
            HStack(alignment: .center) {
                VStack(alignment: .leading, spacing: 2) {
                    Text(dayName).font(.largeTitle.weight(.semibold))
                    Text((dayName == weekday ? "" : weekday + ", ") + date).font(.subheadline).foregroundStyle(.secondary)
                }
                Spacer(minLength: 8)
                if !isToday { RtChip(title: "Today", on: false) { withAnimation(.snappy(duration: 0.2)) { day = RTime.today(now) } } }
                RtChip(title: "Your year", on: false) { year = V2Days.Ask() }
            }
            RtWeekStrip(day: $day, today: RTime.today(now), tone: look.accent.color)
        }
    }

    private var date: String { RTime.date(day)?.formatted(.dateTime.day().month(.wide)) ?? day }
    private var weekday: String { RTime.date(day)?.formatted(.dateTime.weekday(.wide)) ?? day }
    private var dayName: String {
        let t = RTime.today(now)
        return day == t ? "Today" : day == RTime.add(t, 1) ? "Tomorrow" : day == RTime.add(t, -1) ? "Yesterday" : weekday
    }

    private func offCard(_ off: RoutineOff) -> some View {
        HStack(alignment: .center, spacing: 12) {
            VStack(alignment: .leading, spacing: 3) {
                Text(Self.offLine(off)).font(.body.weight(.semibold))
                if !off.note.isEmpty { Text(off.note).font(.subheadline).foregroundStyle(.secondary) }
            }
            Spacer(minLength: 8)
            RtChip(title: "I'm back", on: true) { store.back(day) }
        }
        .rtCard()
    }

    @ViewBuilder private var yesterdayCard: some View {
        if isToday, backOn != day, store.dayData(day).off == nil, let y = store.dayData(RTime.add(day, -1)).off {
            VStack(alignment: .leading, spacing: 14) {
                Text("You were off yesterday (" + Routine.reasonName(y.reason).lowercased() + "). Today?")
                RtGrid(columns: 3) {
                    RtChip(title: "I'm back", on: true) { backOn = day }
                    RtChip(title: "Still off", on: false) { store.setOff([day], reason: y.reason, note: y.note, from: "", keep: y.keep) }
                    RtChip(title: "Half day", on: false) { store.setOff([day], reason: y.reason, note: y.note, from: "14:10", keep: true) }
                }
            }
            .rtCard()
        }
    }

    @ViewBuilder private var nowCard: some View {
        let late = store.sleepDelayed(now), run = store.on(now)
        let wait: [RBlock] = Array(store.toAnswer(now).filter { (late == nil || $0.id != "bed") && store.phase(day, $0, now) == .start }.reversed())
        let coming: RBlock? = run.isEmpty && late == nil && wait.isEmpty ? store.next(now) : nil
        let night: RoutineAnswer? = run.isEmpty && late == nil && wait.isEmpty ? store.inBed(now) : nil
        if !run.isEmpty || late != nil || !wait.isEmpty || coming != nil || night != nil {
            VStack(alignment: .leading, spacing: 16) {
                if let b = wait.first, let o = run.first, late == nil {
                    waitTop(b)
                    ForEach(run) { x in alsoOn(x, till: x.id == o.id) }
                    ForEach(Array(wait.dropFirst())) { w in alsoWaits(w, sinceLine(w)) }
                } else if let o = run.first {
                    onTop(o)
                    ForEach(Array(run.dropFirst())) { x in alsoOn(x) }
                    if let late { alsoWaits(late.bed, "Sleep delayed, since " + late.since) }
                    ForEach(wait) { w in alsoWaits(w, sinceLine(w)) }
                } else if let late {
                    sleepTop(late.bed, late.since)
                    ForEach(wait) { w in alsoWaits(w, sinceLine(w)) }
                } else if let b = wait.first {
                    waitTop(b)
                    ForEach(Array(wait.dropFirst())) { w in alsoWaits(w, sinceLine(w)) }
                } else if let night { goodNight(night) } else if let b = coming { nextTop(b) }
                RtClock(now: now)
            }
            .rtCard(26)
        }
    }

    @ViewBuilder private func onTop(_ o: RoutineOn) -> some View {
        Button { show(o.block) } label: { RtOnFace(on: o, compact: true) }.buttonStyle(.plain)
        RtDuo {
            if let n = o.then, store.step(day, n, now).direct {
                RtButton(title: store.startWord(n), strong: o.long(now) || n.start - RTime.nowRel(now) <= Routine.onTime) { go(n) }
            } else if let n = o.then, n.kind == "bed", n.start - RTime.nowRel(now) <= 60 { RtButton(title: store.startWord(n), strong: o.long(now)) { go(n) } }
            RtButton(title: "Something else", strong: false) { sheet = "now" }
        }
    }

    @ViewBuilder private func waitTop(_ b: RBlock) -> some View {
        Button { show(b) } label: { RtNowTop(word: sinceLine(b), tone: Skin.c(.orange), title: b.title, sub: about(b)) }.buttonStyle(.plain)
        RtDuo {
            RtButton(title: store.step(day, b, now).title) { go(b) }
            RtButton(title: "Cancel", strong: false) { drop(b) }
        }
    }

    @ViewBuilder private func nextTop(_ b: RBlock) -> some View {
        let soon = b.start - RTime.nowRel(now), on = soon <= 0
        Button { show(b) } label: {
            RtNowTop(word: on ? "Now, until " + b.endClock : soon <= 90 ? "Next, in " + Routine.span(soon) : "Next", tone: on ? look.accent.color : Color.secondary,
                     title: b.title, time: on ? "" : b.at, sub: about(b))
        }
        .buttonStyle(.plain)
        if on {
            RtDuo {
                RtButton(title: store.step(day, b, now).title) { go(b) }
                RtButton(title: "Cancel", strong: false) { drop(b) }
            }
        } else if b.kind == "wake" {
            RtButton(title: "I'm up already", strong: false) { go(b) }                               // 0.87; 1.14: one tap
        } else if soon <= (b.kind == "bed" ? 60 : 90) {
            RtButton(title: store.startWord(b) + (b.kind == "bed" ? "" : " now"), strong: false) { go(b) }
        }
    }

    private func about(_ b: RBlock) -> String {
        if b.kind == "meal" { let m = store.plateText(day, b); if !m.isEmpty { return RtPlan.text(RtPlan.parts(m)) } }
        let work = store.aboutWork(day, b)
        return work.isEmpty ? store.tip(b, day)?.line ?? "" : work
    }

    private func alsoOn(_ x: RoutineOn, till: Bool = false) -> some View {
        also(x.title, till ? "On since " + RTime.clock(x.from) + ", until you start the next" : x.line, false, chip: "", act: {}, open: { show(x.block) })
    }

    private func alsoWaits(_ w: RBlock, _ line: String) -> some View {
        also(w.title, line, true, chip: store.step(day, w, now).title, act: { go(w) }, open: { show(w) })
    }

    private func also(_ title: String, _ line: String, _ due: Bool, chip: String, act: @escaping () -> Void, open: @escaping () -> Void) -> some View {
        HStack(spacing: 12) {
            Button(action: open) {
                VStack(alignment: .leading, spacing: 2) {
                    Text(title).font(.body.weight(.medium)).foregroundStyle(Color.primary)
                    Text(line).font(.subheadline.monospacedDigit()).foregroundStyle(due ? Skin.c(.orange) : Color.secondary)
                }
                .multilineTextAlignment(.leading)
                .frame(maxWidth: .infinity, alignment: .leading)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            if !chip.isEmpty { RtChip(title: chip, on: false, action: act) }
        }
    }

    private func show(_ b: RBlock) {
        if GymRoom.opens(day, b) { GymStart.openGymPage() } else if !RtInputs.shared.reopen(day, b.id) { open = b }
    }

    private func drop(_ b: RBlock) {
        let whole = store.blocks(day).first { $0.id == b.key } ?? b
        Haptic.done()
        let ask = withAnimation { store.drop(day, whole) }
        now = Date()
        if ask { act = Act(what: "cancel", block: whole) }
    }

    private func go(_ b: RBlock) {
        guard store.step(day, b, now).direct else { open = b; return }
        store.start(day, id: b.id)
        RtInputs.shared.want(day, b.id)
        now = Date()
        Haptic.done()
        Task { await RoutineSync.shared.hush(day, b.key) }
    }

    private func sinceLine(_ b: RBlock) -> String {
        store.phase(day, b, now) == .over ? "Waiting since " + b.at : store.isLate(day, b, now) ? "Delayed, since " + b.at : "Now, since " + b.at
    }

    @ViewBuilder private func sleepTop(_ b: RBlock, _ since: String) -> some View {
        Button { open = b } label: {
            RtNowTop(word: b.start > RTime.nowRel(now) ? "Sleep delayed to " + b.at : "Sleep delayed", tone: Skin.c(.orange), title: "Awake since " + since,
                     sub: store.sleepLine(day, now))
        }
        .buttonStyle(.plain)
        RtDuo {
            RtButton(title: "Going to bed") { open = b }
            RtButton(title: "Not now", strong: false) { act = Act(what: "why", block: b) }
        }
    }

    private func goodNight(_ a: RoutineAnswer) -> some View {
        let short = store.dayData(RTime.add(day, 1)).late?.short == true
        let up: String = store.wakeTime(after: day).map { "Up at " + $0 + (short ? ", then a quick face wash and work." : ".") } ?? ""
        return RtNowTop(word: "Good night", tone: Color.secondary, title: "In bed since " + a.at, sub: up)
    }

    private struct Part: Identifiable { let id: String; let list: [RBlock] }

    private var parts: [Part] {
        let all = store.blocks(day)
        let cuts: [(String, Int, Int)] = [("Morning", 0, 360), ("Afternoon", 360, 660), ("Evening", 660, 900), ("Night", 900, 1440)]
        return cuts.map { c in Part(id: c.0, list: all.filter { $0.start >= c.1 && $0.start < c.2 }) }.filter { !$0.list.isEmpty }
    }

    private var tickable: [RBlock] { store.blocks(day).filter { store.canTick(day, $0, now) } }

    @ViewBuilder private var tickLine: some View {
        let missed = tickable.filter { store.missed(day, $0, now) }.count
        if missed > 0 { RtLink(title: "\(missed) not logged", tone: Color.secondary) { sheet = "ticks" } }
    }

    private var timeline: some View {
        let ans = store.answers(day), run = isToday ? store.on(now) : [], cur = RTime.nowRel(now)
        let mark: String? = isToday && run.isEmpty ? store.blocks(day).first { $0.start > cur }?.id : nil
        return VStack(alignment: .leading, spacing: 26) {
            ForEach(parts) { p in
                VStack(alignment: .leading, spacing: 2) {
                    RtHeading(text: p.id).padding(.bottom, 6)
                    ForEach(p.list) { b in
                        if b.id == mark { nowLine }
                        row(b, ans[b.key], run.first { $0.id == b.id })
                    }
                }
            }
        }
    }

    private var nowLine: some View {
        HStack(spacing: 12) {
            Text(RTime.hhmm(rtMinutes(now))).font(.footnote.weight(.semibold).monospacedDigit()).frame(width: 44, alignment: .leading)
            Capsule().frame(height: 2)
        }
        .foregroundStyle(look.accent.color)
        .padding(.vertical, 4)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("Now")
    }

    private enum Right { case start, log, edit }
    private static let rights: [Right: (word: String, icon: String)] = [
        .start: ("Start", "play.fill"), .log: ("Log it", "checkmark"), .edit: ("Edit", "square.and.pencil"),
    ]

    private func right(_ b: RBlock, _ a: RoutineAnswer?, _ on: RoutineOn?, _ off: Bool) -> Right {
        guard a == nil, on == nil, !off, b.of.isEmpty else { return .edit }
        if isToday && !store.begun(day, b) && store.phase(day, b, now) == .start && (b.kind != "bed" || b.start - RTime.nowRel(now) <= 180) { return .start }
        return store.canTick(day, b, now) && store.missed(day, b, now) ? .log : .edit
    }

    private func swipe(_ b: RBlock, _ r: Right) {
        swiped += 1
        switch r {
        case .start: withAnimation { go(b) }
        case .log: withAnimation { store.tick(day, b) }
        case .edit:
            if store.answers(day)[b.key]?.isOpen == true, RtInputs.shared.reopen(day, b.id) { return }
            act = Act(what: "edit", block: b)
        }
    }

    private func row(_ b: RBlock, _ a: RoutineAnswer?, _ on: RoutineOn?) -> some View {
        let off = a == nil && store.isOff(b, day)
        let cur = RTime.nowRel(now)
        let ended = a != nil || store.dayData(day).finished?[b.id] != nil
        let due = isToday && !off && !ended && on == nil && !store.ticked(day, b) && b.start <= cur && store.phase(day, b, now) == .start && cur < max(b.end, b.start + 120)
        let here = on != nil || due
        let gone = off || a.map { RtDone.off($0) } ?? false
        let unsaid = isToday && on == nil && a?.isOpen == true
        let past = on == nil && !due && !unsaid && (off || ended || (isToday ? b.end <= cur : day < RTime.today(now)))
        let r = right(b, a, on, off), cue = Self.rights[r] ?? ("", "")
        return HStack(spacing: 12) {
            Text(b.at).font(.subheadline.monospacedDigit())
                .foregroundStyle(on != nil ? look.accent.color : due ? Skin.c(.orange) : Color.secondary)
                .frame(width: 44, alignment: .leading)
            sign(b, on != nil, due, gone, ended && !unsaid, past)
            VStack(alignment: .leading, spacing: 2) {
                HStack(spacing: 6) {
                    Text(ended || on != nil ? b.bare : b.title).font(here ? Font.body.weight(.semibold) : Font.body).strikethrough(gone).lineLimit(1)
                        .foregroundStyle(past ? Color.secondary : Color.primary)
                    if !b.ring && !past && on == nil { Image(systemName: "bell.slash").font(.caption).foregroundStyle(.tertiary).accessibilityLabel("Doesn't ring") }
                }
                let sub = on.map(onLine) ?? subLine(b, a, off, due)
                if !sub.isEmpty {
                    Text(sub).font(.subheadline.monospacedDigit()).foregroundStyle(due ? Skin.c(.orange) : unsaid ? look.accent.color : Color.secondary)
                        .lineLimit(b.rate == "sleep" ? 2 : 1).multilineTextAlignment(.leading)
                }
            }
            Spacer(minLength: 4)
            trail(b, on, ended)
        }
        .frame(minHeight: past ? 38 : 44)
        .padding(.vertical, past ? 5 : 8)
        .padding(.horizontal, 20)
        .background { if on != nil { RoundedRectangle(cornerRadius: Skin.r(20), style: .continuous).fill(look.accent.color.opacity(0.10)).padding(.horizontal, Skin.v2 ? 0 : 8) } }
        .background(Paper.page)
        .contentShape(Rectangle())
        .onTapGesture { show(b) }
        .contextMenu {
            if let on {
                Button { if !RtInputs.shared.reopen(day, b.id) { open = b } } label: { Label(b.kind == "meal" ? "Change what you eat" : "Change details", systemImage: "square.and.pencil") }
                Button { sheet = "now" } label: { Label("Something else now", systemImage: "arrow.triangle.swap") }
                if store.canAdd(on) { Button { store.more(day, id: b.id) } label: { Label("15 min more", systemImage: "plus") } }
                if a == nil || a?.choice == "going" {
                    Button { store.unstart(day, b) } label: { Label("Not started yet", systemImage: "arrow.uturn.backward") }
                }
                Button(role: .destructive) { drop(b) } label: { Label("Cancel", systemImage: "xmark.circle") }
            } else if a == nil && !off && b.of.isEmpty {
                if r == .start { Button { go(b) } label: { Label(store.step(day, b, now).title, systemImage: "play") } }
                Button { show(b) } label: { Label("Open", systemImage: "checkmark.circle") }
                if b.kind == "gym" {
                    Button { act = Act(what:"gymDate",block:b) } label: { Label("Move gym",systemImage:"calendar") }
                } else if day >= RTime.today(), b.end + 15 < 1440, !Routine.fixed.contains(b.kind) {
                    Button { store.move(day,b,to:RTime.clock(b.start + 15),every:false,push:true) } label: {
                        Label("Move 15 minutes later",systemImage:"clock.arrow.circlepath")
                    }
                }
                if store.canTick(day, b, now) {
                    let set = store.ticked(day, b), late = store.missed(day, b, now)
                    Button { store.tick(day, b) } label: {
                        Label(RtTickWord.menu(b, on: set, late: late), systemImage: set ? "bell" : "bell.slash")
                    }
                }
                Button { act = Act(what: "edit", block: b) } label: { Label("Edit", systemImage: "square.and.pencil") }
                if isToday { Button { act = Act(what: "why", block: b) } label: { Label("Later", systemImage: "clock.arrow.circlepath") } }
                Button(role: .destructive) { drop(b) } label: { Label("Cancel", systemImage: "xmark.circle") }
            } else if let a {
                if RtInputsRule.allDay(b, choice: a.choice, day: day, now: now) {
                    Button { show(b) } label: { Label(a.isOpen ? "Add what you ate" : "Change what you ate", systemImage: "fork.knife") }
                }
                Button { act = Act(what: "edit", block: b) } label: { Label("Edit", systemImage: "square.and.pencil") }
            }
        }
        .modifier(PulseDrag(right: { swipe(b, r) }, left: gone ? nil : { swiped += 1; drop(b) }, rightIcon: cue.icon, leftIcon: "xmark",
                            rightWord: cue.word, leftWord: "Cancel", hold: Self.held[b.id] ?? 0))
        .padding(.horizontal, -20)
        .accessibilityElement(children: .combine)
        .accessibilityAddTraits(.isButton)
        .accessibilityAction { show(b) }
        .accessibilityAction(named: Text(cue.word)) { swipe(b, r) }
        .accessibilityAction(named: Text("Cancel")) { if !gone { drop(b) } }
    }

    private func sign(_ b: RBlock, _ on: Bool, _ due: Bool, _ gone: Bool, _ ended: Bool, _ past: Bool) -> some View {
        let name = gone ? "xmark" : ended && !on ? "checkmark" : Routine.icon(b)
        let tone: Color = on ? Color.white : due ? Skin.c(.orange) : past ? Color.secondary : Color.primary
        return Image(systemName: name).font(.system(size: past ? 12 : 14, weight: .semibold)).foregroundStyle(tone)
            .frame(width: past ? 28 : 34, height: past ? 28 : 34)
            .background(Circle().fill(on ? look.accent.color : due ? Skin.c(.orange).opacity(0.14) : RtFill.chip))
            .frame(width: 34)
            .accessibilityHidden(true)
    }

    private func onLine(_ o: RoutineOn) -> String {
        if !o.open.isEmpty { return o.line }
        let left = o.last - RTime.nowRel(now)
        return "Since " + RTime.clock(o.from) + (left > 0 ? ", " + Routine.span(left) + " left" : "")
    }

    @ViewBuilder private func trail(_ b: RBlock, _ on: RoutineOn?, _ ended: Bool) -> some View {
        if let on {
            RtRing(part: RtOnFace.part(on, now), tone: look.accent.color).frame(width: 28, height: 28)
        } else if !ended && store.canTick(day, b, now) {
            RtAheadTick(title: b.bare, on: store.ticked(day, b)) { store.tick(day, b) }
        }
    }

    private func subLine(_ b: RBlock, _ a: RoutineAnswer?, _ off: Bool, _ due: Bool) -> String {
        if let a {
            if a.choice == "bed" { return "In bed at " + a.at }
            if store.partly(day, b) { return store.food(day, b) + (store.ranLine(day, b).map { ", " + $0 } ?? "") }
            let slept = b.kind == "wake" ? store.slept(day).map { ", " + Routine.span($0) } ?? "" : ""
            return Self.short(a, b) + slept + (store.ranLine(day, b).map { ", " + $0 } ?? "")
        }
        if let l = store.ranLine(day, b) { return l }
        if let e = store.covering(b, day) { return "Instead: " + e.name }
        if off { return "" }
        var parts: [String] = []
        if store.canTick(day, b, now) && store.missed(day, b, now) && !store.ticked(day, b) { parts.append("Not logged") }
        if store.ticked(day, b) { parts.append(b.kind == "bed" ? "No reminders" : "Goes to plan") }
        if let l = store.startedLine(day, b) { parts.append(l) } else if due {
            parts.append(b.start >= RTime.nowRel(now) - 1 ? "Starts now" : Routine.notYet(b.kind))
        }
        if !b.project.isEmpty { parts.append(b.project) }
        let work = store.aboutWork(day, b)
        if !work.isEmpty { parts.append(work) }
        if b.kind == "meal" { let m = store.plateText(day, b); if !m.isEmpty { parts.append(m) } }
        if !due && work.isEmpty && !["meal", "wake", "bed"].contains(b.kind) { parts.append(Routine.span(b.mins)) }
        if b.cut > 0 { parts.append("\(b.cut) min less today") }
        if store.dayData(day).due(b) == nil, let d = (store.dayData(day).delays ?? []).last(where: { $0.block == b.id }) {
            parts.append("from " + d.from + (d.reason.isEmpty ? "" : ", " + Routine.lateName(d.reason).lowercased()))
        }
        return parts.joined(separator: ", ")
    }

    @ViewBuilder private var alarmNote: some View {
        if alarms.state == "off" {
            Text("Alarms are off for Kosmos, so these come as notices. Turn them on in Settings, Kosmos, Alarms.")
                .font(.footnote).foregroundStyle(.secondary)
        } else if alarms.state == "old" {
            Text("Real alarms need iOS 26. On this phone they come as notices.").font(.footnote).foregroundStyle(.secondary)
        }
    }

    private var menu: some View {
        Menu {
            Button { year = V2Days.Ask() } label: { Label("Your year", systemImage: "circle.grid.3x3.fill") }
            Button { sheet = "calendar" } label: { Label("Calendar and shortcuts", systemImage: "calendar.badge.clock") }
            if day >= RTime.today() { Button { sheet = "work" } label: { Label("Plan the work", systemImage: "list.bullet") } }
            Button { sheet = "planDate" } label: { Label("Plan a date", systemImage: "calendar") }
            Button { sheet = "weekRules" } label: { Label("Weekday rules", systemImage: "calendar.badge.checkmark") }
            Button { sheet = "gymDays" } label: { Label("Gym days", systemImage: "dumbbell") }
            if !tickable.isEmpty { Button { sheet = "ticks" } label: { Label("Tick off as planned", systemImage: "checklist") } }
            Button { sheet = "timer" } label: { Label("Break timer on my PC", systemImage: "desktopcomputer") }
            if isToday { Button { sheet = "late" } label: { Label("Woke up late", systemImage: "alarm") } }
            if store.type(day) == "sunday" { Button { sheet = "sunday" } label: { Label("Move Sunday's work", systemImage: "clock.arrow.2.circlepath") } }
            Button { sheet = "off" } label: { Label("Day off", systemImage: "moon.zzz") }
            Button { sheet = "week" } label: { Label("Last 7 days", systemImage: "chart.bar") }
            Button { sheet = "settings" } label: { Label("Settings", systemImage: "slider.horizontal.3") }
        } label: { Image(systemName: "ellipsis") }
        .accessibilityLabel("More")
    }

    static func offLine(_ off: RoutineOff) -> String {
        "Off" + (off.from.isEmpty ? "" : " from " + off.from) + ", " + Routine.reasonName(off.reason).lowercased()
    }

    static func short(_ a: RoutineAnswer, _ b: RBlock) -> String {
        if b.rate == "sleep", let n = a.rating { return String(repeating: "★", count: n) + "  " + Routine.sleepStar(n) }
        if a.isOpen { return "Add what you ate" }
        if b.kind == "meal" && a.choice == "other" && !a.note.isEmpty { return a.note }
        if RtDone.off(a), !RtDone.why(a).isEmpty {
            let w = RtDone.why(a), more = a.note.isEmpty || w == a.note ? "" : ", " + a.note
            return Routine.answerName(b.kind, a.choice) + ", " + RoutineStore.low(w) + more
        }
        if a.isInstead { return "Instead: " + a.note }
        let name = Routine.answerName(b.kind, a.choice) + (a.note.isEmpty ? "" : ", " + a.note)
        return a.rating.map { name + "  " + String(repeating: "★", count: $0) } ?? name
    }
}

private struct Named: Identifiable { let name: String; var id: String { name } }

struct OffSheet: View {
    let day: String
    @ObservedObject private var store = RoutineStore.shared
    @Environment(\.dismiss) private var dismiss
    @State private var reason = "unwell"
    @State private var note = ""
    @State private var when = "day"
    @State private var from = Date()
    @State private var first = Date()
    @State private var count = 1
    @State private var keep = true

    var body: some View {
        RtForm(title: "Day off", button: "Mark as off", action: save) {
            RtReasons(reason: $reason, note: $note)
            VStack(alignment: .leading, spacing: 14) {
                RtHeading(text: "When")
                RtPick(options: day == RTime.today() ? [("day", "Today"), ("now", "From a time"), ("ahead", "Days ahead")] : [("day", "That day"), ("ahead", "Days ahead")],
                       value: $when)
                if when == "now" { RtTimePicker(title: "From", at: $from) }
                if when == "ahead" {
                    DatePicker("First day", selection: $first, in: Date()..., displayedComponents: .date)
                    Stepper("\(count) day\(count == 1 ? "" : "s")", value: $count, in: 1...31)
                }
            }
            VStack(alignment: .leading, spacing: 10) {
                Toggle("Still remind me to eat and sleep", isOn: $keep).tint(Skin.on)
                Text("Nothing else rings, and the gym doesn't count as missed.").font(.footnote).foregroundStyle(.secondary)
            }
        }
    }

    private func save() {
        var days = [day]
        if when == "ahead" {
            let s = RTime.iso.string(from: first)
            days = (0..<count).map { RTime.add(s, $0) }
        }
        store.setOff(days, reason: reason, note: note, from: when == "now" ? RTime.hhmm(rtMinutes(from)) : "", keep: keep)
        Haptic.done()
        dismiss()
    }
}

struct LateSheet: View {
    let day: String
    @ObservedObject private var store = RoutineStore.shared
    @Environment(\.dismiss) private var dismiss
    @State private var by = 30
    @State private var quick = false
    private var late: RoutineLate {
        var p = store.plan(day)
        p.lateStart(nil)
        let wake = p.blocks().first { $0.id == "wake" }?.start ?? RTime.rel("09:30")
        return RoutineLate(wake: RTime.clock(wake + by))
    }
    var body: some View {
        RtForm(title: "Woke up late", button: quick ? "Start the day at " + late.wake : "Move the day by " + Routine.span(by), ready: by > 0, action: {
            if quick { store.lateStart(day, late) } else { store.shift(day, by: by) }
            Haptic.done()
            dismiss()
        }) {
            Stepper(Routine.span(by) + " later", value: $by, in: 0...240, step: 15).rtCard(18)
            Toggle("Quick face wash, then work", isOn: $quick).tint(Skin.on)
            Text(quick ? store.lateLine(day, late) : "Everything before the game moves. What no longer fits comes off the last work block. The game, the call and bed stay.")
                .font(.subheadline).foregroundStyle(.secondary)
            if store.dayData(day).shift != 0 || store.dayData(day).late != nil {
                Button("Back to the usual times") {
                    if store.dayData(day).late != nil { store.lateStart(day, nil) }
                    if store.dayData(day).shift != 0 { store.shift(day, by: 0) }
                    dismiss()
                }
                .foregroundStyle(Color.primary)
            }
        }
        .onAppear { by = store.dayData(day).shift > 0 ? store.dayData(day).shift : 30 }
    }
}

struct SundaySheet: View {
    let day: String
    @ObservedObject private var store = RoutineStore.shared
    @Environment(\.dismiss) private var dismiss
    @State private var at = Date()
    var body: some View {
        RtForm(title: "Sunday's work", button: "Start at " + RTime.hhmm(rtMinutes(at)), action: {
            store.sundayStart(day, at: RTime.hhmm(rtMinutes(at))); Haptic.done(); dismiss()
        }) {
            RtTimePicker(title: "Start at", at: $at).rtCard(18)
            Text("The same four hours. It pauses for meals, the game and the call, then goes on.").font(.subheadline).foregroundStyle(.secondary)
        }
    }
}

struct RoutineWeek: View {
    @ObservedObject private var store = RoutineStore.shared
    var body: some View {
        let days = Array(store.week().drop { $0.answered == 0 && $0.off == nil && $0.events == 0 && $0.day != RTime.today() })
        var total: [String: Int] = [:]
        for d in days { for (k, v) in d.work { total[k, default: 0] += v } }
        return ScrollView {
            VStack(alignment: .leading, spacing: 28) {
                Text("Last 7 days").font(.title2.weight(.semibold))
                VStack(alignment: .leading, spacing: 12) {
                    RtHeading(text: "Work you marked done")
                    if total.isEmpty { Text("Nothing yet").foregroundStyle(.secondary) }
                    ForEach(total.sorted { $0.value > $1.value }, id: \.key) { e in
                        HStack { Text(e.key); Spacer(); Text(Routine.span(e.value)).foregroundStyle(.secondary) }
                    }
                }
                let why = Self.reasons(days)
                if !why.isEmpty {
                    VStack(alignment: .leading, spacing: 12) {
                        RtHeading(text: "What held things up")
                        ForEach(why, id: \.0) { r in
                            HStack { Text(Routine.lateName(r.0)); Spacer(); Text(r.1 == 1 ? "once" : "\(r.1) times").foregroundStyle(.secondary) }
                        }
                    }
                }
                VStack(alignment: .leading, spacing: 16) {
                    RtHeading(text: "Days")
                    ForEach(days) { d in dayRow(d) }
                }
            }
            .padding(.horizontal, 20).padding(.top, 12).padding(.bottom, 40)
        }
        .background(Paper.page)
        .navigationBarTitleDisplayMode(.inline)
    }

    static func reasons(_ days: [RoutineStore.WeekDay]) -> [(String, Int)] {
        var n: [String: Int] = [:]
        for d in days { for r in d.late where !r.isEmpty { n[r, default: 0] += 1 } }
        return n.sorted { $0.value == $1.value ? $0.key < $1.key : $0.value > $1.value }.map { ($0.key, $0.value) }
    }

    private func dayRow(_ d: RoutineStore.WeekDay) -> some View {
        let line = Self.line(d)
        return HStack(alignment: .firstTextBaseline) {
            VStack(alignment: .leading, spacing: 2) {
                Text(RTime.date(d.day)?.formatted(.dateTime.weekday(.wide).day()) ?? d.day)
                if !line.isEmpty { Text(line).font(.subheadline).foregroundStyle(.secondary) }
            }
            Spacer(minLength: 8)
            Text("\(d.answered) of \(d.rings)").font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
                .accessibilityLabel("\(d.answered) of \(d.rings) alarms answered")
        }
    }

    static func line(_ d: RoutineStore.WeekDay) -> String {
        var parts: [String] = []
        if let off = d.off { parts.append("Off, " + Routine.reasonName(off.reason).lowercased()) }
        let w = d.work.values.reduce(0, +)
        if w > 0 { parts.append("Work " + Routine.span(w)) }
        if d.events > 0 { parts.append("Events " + Routine.span(d.events)) }
        if let s = d.sleep { parts.append("Sleep " + (d.slept.map { Routine.span($0) + " " } ?? "") + String(repeating: "★", count: s)) }
        if !d.focus.isEmpty { parts.append("Focus " + d.focus.map { String($0) }.joined(separator: ", ")) }
        return parts.joined(separator: " · ")
    }
}

struct RoutineSettingsView: View {
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var alarms = RoutineAlarms.shared

    var body: some View {
        List {
            Section { Toggle("Alarms and notices", isOn: Binding(get: { alarms.enabled }, set: { alarms.enabled = $0 })).tint(Skin.on) }
            Section {
                NavigationLink("Alarms") { RtAlarms() }
                NavigationLink { RtRinging() } label: { LabeledContent("How it rings", value: RtRinging.secs(store.settings.ringSet.secs)) }
                NavigationLink("Gym by location") { RtGymPlace() }
                NavigationLink("Break timer on my PC") { RtTimerPage() }
                NavigationLink { RtFocusProject() } label: { LabeledContent("Focus project", value: store.settings.focusProject.isEmpty ? "None" : store.settings.focusProject) }
                NavigationLink("Meals") { RtMeals() }
                NavigationLink("Weekday rules") { RtWeekRules() }
            }
            Section {
                NavigationLink { RtChecklist(title: "Morning routine", which: "morning") } label: { LabeledContent("Morning routine", value: "\(store.settings.morning.count) steps") }
                NavigationLink { RtChecklist(title: "Night routine", which: "night") } label: { LabeledContent("Night routine", value: "\(store.settings.night.count) steps") }
            }
            Section { NavigationLink { RtOffice() } label: { LabeledContent("Office days", value: store.settings.office.enabled ? "On" : "Off") } }
        }
        .paperList()
        .navigationTitle("Settings").v2Bar()
        .navigationBarTitleDisplayMode(.inline)
    }
}

private struct RtFocusProject: View {
    @ObservedObject private var store = RoutineStore.shared
    @State private var name = ""
    var body: some View {
        List {
            Section { TextField("Project", text: $name).onSubmit(save) } footer: { Text("Already picked on every focus block. You can change it for one day on the block itself.") }
        }
        .paperList()
        .navigationTitle("Focus project").v2Bar()
        .onAppear { name = store.settings.focusProject }
        .onDisappear(perform: save)
    }
    private func save() {
        let p = name.trimmingCharacters(in: .whitespaces)
        guard p != store.settings.focusProject,
              let b = Routine.template("rest", office: store.settings.office).first(where: { $0.work == "focus" }) else { return }
        store.setProject(RTime.today(), b, p, every: true)
    }
}

private struct RtChecklist: View {
    let title: String
    let which: String
    @ObservedObject private var store = RoutineStore.shared
    @State private var new = ""
    private var items: [String] { which == "morning" ? store.settings.morning : store.settings.night }
    var body: some View {
        List {
            Section {
                ForEach(items, id: \.self) { Text($0) }
                    .onDelete { idx in var l = items; l.remove(atOffsets: idx); store.setList(which, l) }
                    .onMove { from, to in var l = items; l.move(fromOffsets: from, toOffset: to); store.setList(which, l) }
                TextField("Add a step", text: $new).onSubmit {
                    let t = new.trimmingCharacters(in: .whitespaces)
                    if !t.isEmpty && !items.contains(t) { store.setList(which, items + [t]) }
                    new = ""
                }
            }
        }
        .paperList()
        .navigationTitle(title).v2Bar()
        .toolbar { EditButton() }
    }
}

private struct RtOffice: View {
    @ObservedObject private var store = RoutineStore.shared
    @State private var office = RoutineOffice()
    @State private var start = Date()
    @State private var end = Date()
    private let week = [("mon", "Mon"), ("tue", "Tue"), ("wed", "Wed"), ("thu", "Thu"), ("fri", "Fri"), ("sat", "Sat")]
    var body: some View {
        List {
            Section { Toggle("I go to the office", isOn: $office.enabled).tint(Skin.on) }
            if office.enabled {
                Section {
                    RtGrid(columns: 3) {
                        ForEach(week, id: \.0) { d in
                            RtChip(title: d.1, on: office.days.contains(d.0)) {
                                if office.days.contains(d.0) { office.days.removeAll { $0 == d.0 } } else { office.days.append(d.0) }
                            }
                        }
                    }
                    RtTimePicker(title: "Starts", at: $start)
                    RtTimePicker(title: "Ends", at: $end)
                    Stepper("Travel " + Routine.span(office.travel) + " each way", value: $office.travel, in: 0...240, step: 15)
                }
            }
        }
        .paperList()
        .navigationTitle("Office days").v2Bar()
        .onAppear {
            office = store.settings.office
            start = RTime.moment(RTime.today(), office.start) ?? Date()
            end = RTime.moment(RTime.today(), office.end) ?? Date()
        }
        .onDisappear {
            var o = office
            o.start = RTime.hhmm(rtMinutes(start))
            o.end = RTime.hhmm(rtMinutes(end))
            if o != store.settings.office { store.setOffice(o) }
        }
    }
}
