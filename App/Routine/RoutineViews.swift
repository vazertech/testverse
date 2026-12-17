import Combine
import SwiftUI

extension View {
    func rtCard(_ radius: CGFloat = 22) -> some View {
        frame(maxWidth: .infinity, alignment: .leading)
            .padding(16)
            .background(RoundedRectangle(cornerRadius: radius, style: .continuous).fill(RtFill.card))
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
            .onDisappear { set(false) }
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
    var tall = false
    let action: () -> Void
    @Environment(\.isEnabled) private var enabled

    var body: some View {
        Button(action: action) {
            VStack(spacing: 1) {
                Text(title).font(.body.weight(.semibold)).lineLimit(1).minimumScaleFactor(0.8)
                if !sub.isEmpty { Text(sub).font(.caption).opacity(0.65) }
            }
            .foregroundStyle(!enabled ? Color.secondary : strong ? Paper.page : Color.primary)
            .padding(.horizontal, 14)
            .frame(maxWidth: .infinity, minHeight: strong || tall ? 54 : 48)
            .background(Capsule().fill(strong && enabled ? Color.primary : RtFill.chip))
            .contentShape(Capsule())
        }
        .buttonStyle(.plain)
    }
}

struct RtChip: View {
    let title: String
    let on: Bool
    let action: () -> Void
    var body: some View {
        Button { action(); Haptic.tap() } label: {
            Text(title).font(.subheadline.weight(.medium))
                .foregroundStyle(on ? Paper.page : Color.primary)
                .padding(.horizontal, 14).frame(height: 38)
                .background(Capsule().fill(on ? Color.primary : RtFill.chip))
                .contentShape(Capsule())
        }
        .buttonStyle(.plain)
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
            FlowRow(spacing: 8) {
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
    @State private var act: Act?
    @State private var day = RTime.today()
    @State private var now = Date()
    @AppStorage("routine.back") private var backOn = ""
    @AppStorage("routine.swiped") private var swiped = 0
    private let tick = Timer.publish(every: 30, on: .main, in: .common).autoconnect()

    private var isToday: Bool { day == RTime.today(now) }
    private struct Act: Identifiable { let what: String; let block: RBlock; var id: String { what + block.id } }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 28) {
                    head
                    if let off = store.dayData(day).off { offCard(off) }
                    yesterdayCard
                    if isToday { nowCard }
                    tickLine
                    timeline
                    if swiped < 3 { Text("Swipe an activity right to edit it, left to cancel it.").font(.footnote).foregroundStyle(.secondary) }
                    alarmNote
                }
                .padding(.horizontal, 20).padding(.top, 4).padding(.bottom, 40)
            }
            .background(Paper.page)
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button { MooLink.shared.tab = "moo" } label: { Image(systemName: "xmark") }.accessibilityLabel("Close")
                }
                ToolbarItem(placement: .topBarTrailing) {
                    Button { sheet = "event" } label: { Image(systemName: "plus") }.accessibilityLabel("Add an event")
                }
                ToolbarItem(placement: .topBarTrailing) { menu }
            }
            .sheet(item: $open) { b in BlockSheet(day: day, block: b) }
            .sheet(item: $act) { a in
                NavigationStack {
                    switch a.what {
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
                case "event": NavigationStack { RtEventForm(day: day) { sheet = nil } }
                case "off": NavigationStack { OffSheet(day: day) }
                case "late": NavigationStack { LateSheet(day: day) }.presentationDetents([.medium, .large])
                case "sunday": NavigationStack { SundaySheet(day: day) }.presentationDetents([.medium, .large])
                case "week": NavigationStack { RoutineWeek() }
                case "ticks": NavigationStack { RtTickOff(day: day) { sheet = nil } }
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

    private var typeName: String {
        ["gym": "Gym day", "rest": "Rest day", "sunday": "Sunday, half day", "office": "Office day"][store.type(day)] ?? "Your day"
    }

    private var head: some View {
        HStack(alignment: .top) {
            VStack(alignment: .leading, spacing: 3) {
                Text(RTime.date(day)?.formatted(.dateTime.weekday(.wide).day().month()) ?? day).font(.title2.weight(.semibold))
                Text(isToday ? "Today, " + typeName.lowercased() : typeName).font(.subheadline).foregroundStyle(.secondary)
            }
            Spacer(minLength: 8)
            arrow("chevron.left", "The day before") { day = RTime.add(day, -1) }
            arrow("chevron.right", "The next day") { day = RTime.add(day, 1) }
        }
    }

    private func arrow(_ icon: String, _ says: String, _ go: @escaping () -> Void) -> some View {
        Button { go(); Haptic.tap() } label: {
            Image(systemName: icon).font(.subheadline.weight(.semibold)).frame(width: 38, height: 38)
                .background(Circle().fill(RtFill.chip)).contentShape(Circle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel(says)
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
                FlowRow(spacing: 8) {
                    RtChip(title: "I'm back", on: true) { backOn = day }
                    RtChip(title: "Still off", on: false) { store.setOff([day], reason: y.reason, note: y.note, from: "", keep: y.keep) }
                    RtChip(title: "Half day", on: false) { store.setOff([day], reason: y.reason, note: y.note, from: "14:10", keep: true) }
                }
            }
            .rtCard()
        }
    }

    @ViewBuilder private var nowCard: some View {
        let late = store.sleepDelayed(now), rings = store.toAnswer(now), run = store.on(now)
        let wait = late == nil ? rings : rings.filter { $0.id != "bed" }
        if let o = run.first { onCard(o, Array(run.dropFirst())) }
        if let late {
            sleepCard(late.bed, late.since)
            if !wait.isEmpty { VStack(alignment: .leading, spacing: 14) { ForEach(wait) { waiting($0) } }.rtCard(26) }
        } else if !run.isEmpty {
            if !wait.isEmpty { VStack(alignment: .leading, spacing: 18) { ForEach(wait) { waiting($0) } }.rtCard(26) }
        } else if let a = store.inBed(now), wait.isEmpty {
            goodNight(a)
        } else if let b = wait.first ?? store.next(now) {
            let due = !wait.isEmpty, on = b.start <= RTime.nowRel(now), soon = b.start - RTime.nowRel(now)
            VStack(alignment: .leading, spacing: 14) {
                VStack(alignment: .leading, spacing: 5) {
                    Text(due ? sinceLine(b) : on ? "Now, until " + b.endClock : "Next, at " + b.at + (soon <= 90 ? ", in " + Routine.span(soon) : ""))
                        .font(.subheadline.weight(.medium).monospacedDigit())
                        .foregroundStyle(due ? Color.orange : Color.secondary)
                    Text(b.title).font(.title3.weight(.semibold))
                    if b.kind == "meal", !store.food(day, b).isEmpty {
                        Text(RtPlan.text(store.parts(day, b))).fixedSize(horizontal: false, vertical: true)
                    }
                    if let t = store.tip(b, day) { Text(t.line).foregroundStyle(.secondary) }
                }
                if due || on { RtButton(title: store.step(day, b, now).title) { go(b) } } else if b.kind == "wake" {
                    RtButton(title: "I'm up already", strong: false) { open = b }                    // 0.87
                } else if soon <= 60 && store.step(day, b, now).direct {
                    RtButton(title: store.step(day, b, now).title + " now", strong: false) { go(b) }
                }
                if due { later(b) }
                ForEach(Array(wait.dropFirst())) { w in waiting(w).padding(.top, 6) }
                RtClock(now: now)
            }
            .rtCard(26)
        }
    }

    private func onCard(_ o: RoutineOn, _ others: [RoutineOn]) -> some View {
        VStack(alignment: .leading, spacing: 16) {
            Button { open = o.block } label: { RtOnFace(on: o).contentShape(Rectangle()) }.buttonStyle(.plain)
            if let t = store.tip(o.block, day), o.instead.isEmpty { Text(t.line).foregroundStyle(.secondary) }
            HStack(spacing: 10) {
                if o.over(now) { RtButton(title: "Done") { finish(o) } } else {
                    RtButton(title: o.block.kind == "meal" ? "Change food" : "Add details") { open = o.block }
                }
                if store.canAdd(o) { RtButton(title: "+15 min", strong: false, tall: true) { store.more(day, id: o.block.id) } }
            }
            ForEach(others) { x in
                HStack(spacing: 12) {
                    RtRing(part: RtOnFace.part(x, now), tone: look.accent.color)
                    Text(x.title).font(.body.weight(.medium))
                    Spacer(minLength: 8)
                    if x.over(now) { RtChip(title: "Done", on: false) { finish(x) } } else { RtChip(title: "Details", on: false) { open = x.block } }
                }
            }
            Text(store.thenLine(o)).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
            RtClock(now: now)
        }
        .rtCard(26)
    }

    private func finish(_ o: RoutineOn) {
        store.finish(day, o.block)
        now = Date()
        if RoutineStore.asksStars(o.block), store.answers(day)[o.block.key]?.choice == "done" { open = o.block }
    }

    private func go(_ b: RBlock) {
        guard store.step(day, b, now).direct else { open = b; return }
        store.start(day, id: b.id)
        now = Date()
        Haptic.done()
        Task { await RoutineSync.shared.hush(day, b.key) }
    }

    private func sinceLine(_ b: RBlock) -> String {
        store.phase(day, b, now) == .over ? "Waiting since " + b.at : store.isLate(day, b, now) ? "Delayed, since " + b.at : "Now, since " + b.at
    }

    private func waiting(_ w: RBlock) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack {
                Text(w.title).font(.body.weight(.medium))
                Spacer()
                Text("since " + w.at).font(.subheadline.monospacedDigit()).foregroundStyle(Color.orange)
            }
            HStack(spacing: 8) {
                RtChip(title: store.step(day, w, now).title, on: true) { go(w) }
                RtChip(title: "Delay", on: false) { act = Act(what: "why", block: w) }
                RtChip(title: "Cancel", on: false) { act = Act(what: "cancel", block: w) }
            }
        }
    }

    private func sleepCard(_ b: RBlock, _ since: String) -> some View {
        let cur: Int = RTime.nowRel(now)
        let up: String = store.lateWake(day, bed: RTime.clock(cur))?.wake ?? store.wakeTime(after: day) ?? ""
        let left: Int = RTime.moment(RTime.add(day, 1), up).map { Int($0.timeIntervalSince(now) / 60) / 5 * 5 } ?? 0
        return VStack(alignment: .leading, spacing: 14) {
            VStack(alignment: .leading, spacing: 5) {
                Text("Since " + since + ", " + Routine.span(max(0, cur - RTime.rel(since)))).font(.subheadline.weight(.medium).monospacedDigit())
                    .foregroundStyle(Color.orange)
                Text(b.start > cur ? "Sleep delayed to " + b.at : "Sleep delayed").font(.title3.weight(.semibold))
                if left > 0 { Text("Go now and you get " + Routine.span(left) + ", up at " + up + ".").foregroundStyle(.secondary) }
            }
            RtButton(title: "Going to bed") { open = b }
            later(b)
        }
        .rtCard(26)
    }

    private func goodNight(_ a: RoutineAnswer) -> some View {
        let short = store.dayData(RTime.add(day, 1)).late?.short == true
        return VStack(alignment: .leading, spacing: 5) {
            Text("In bed since " + a.at).font(.subheadline.weight(.medium).monospacedDigit()).foregroundStyle(.secondary)
            Text("Good night").font(.title3.weight(.semibold))
            if let up = store.wakeTime(after: day) {
                Text("Up at " + up + (short ? ", then a quick face wash and work." : ".")).foregroundStyle(.secondary)
            }
        }
        .rtCard(26)
    }

    private func later(_ b: RBlock) -> some View {
        HStack(spacing: 10) {
            RtButton(title: "Delay", strong: false) { act = Act(what: "why", block: b) }
            RtButton(title: "Cancel", strong: false) { act = Act(what: "cancel", block: b) }
        }
    }

    private struct Part: Identifiable { let id: String; let list: [RBlock] }

    private var parts: [Part] {
        let all = store.blocks(day)
        let cuts: [(String, Int, Int)] = [("Morning", 0, 360), ("Afternoon", 360, 660), ("Evening", 660, 900), ("Night", 900, 1440)]
        return cuts.map { c in Part(id: c.0, list: all.filter { $0.start >= c.1 && $0.start < c.2 }) }.filter { !$0.list.isEmpty }
    }

    @ViewBuilder private var tickLine: some View {
        let list = store.blocks(day).filter { store.canTick(day, $0, now) }
        if !list.isEmpty {
            let missed = list.filter { store.missed(day, $0, now) }.count
            Button { sheet = "ticks" } label: {
                HStack(spacing: 14) {
                    Image(systemName: "checklist").font(.body).frame(width: 26)
                    VStack(alignment: .leading, spacing: 2) {
                        Text("Tick off as planned")
                        Text(missed > 0 ? "\(missed) not answered" : "Away from the phone? These won't ring.")
                            .font(.subheadline).foregroundStyle(missed > 0 ? Color.orange : Color.secondary)
                    }
                    Spacer(minLength: 8)
                    Image(systemName: "chevron.right").font(.footnote.weight(.semibold)).foregroundStyle(.tertiary)
                }
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .rtCard(22)
        }
    }

    private var timeline: some View {
        let ans = store.answers(day), run = isToday ? store.on(now) : []
        return VStack(alignment: .leading, spacing: 26) {
            ForEach(parts) { p in
                VStack(alignment: .leading, spacing: 4) {
                    RtHeading(text: p.id).padding(.bottom, 4)
                    ForEach(p.list) { b in row(b, ans[b.key], run.first { $0.id == b.id }) }
                }
            }
        }
    }

    private func swipe(_ what: String, _ b: RBlock) {
        swiped += 1
        act = Act(what: what, block: what == "cancel" ? store.blocks(day).first { $0.id == b.key } ?? b : b)
    }

    private func row(_ b: RBlock, _ a: RoutineAnswer?, _ on: RoutineOn?) -> some View {
        let off = a == nil && store.isOff(b, day)
        let cur = RTime.nowRel(now)
        let ended = a != nil || store.dayData(day).finished?[b.id] != nil
        let due = isToday && !off && !ended && on == nil && !store.ticked(day, b) && b.start <= cur && store.phase(day, b, now) == .start && cur < max(b.end, b.start + 120)
        let here = on != nil || due
        let quiet = off || (ended && on == nil)
        let gone = off || a.map { RtDone.off($0) } ?? false
        return HStack(alignment: .firstTextBaseline, spacing: 14) {
            Text(b.at).font(.subheadline.monospacedDigit())
                .foregroundStyle(on != nil ? look.accent.color : due ? Color.orange : Color.secondary)
                .frame(width: 46, alignment: .leading)
            VStack(alignment: .leading, spacing: 2) {
                Text(ended || on != nil ? b.bare : b.title).font(here ? Font.body.weight(.semibold) : Font.body).strikethrough(off)
                let sub = on.map(onLine) ?? subLine(b, a, off, due)
                if !sub.isEmpty { Text(sub).font(.subheadline).foregroundStyle(due ? Color.orange : Color.secondary).lineLimit(b.rate == "sleep" ? 2 : 1).multilineTextAlignment(.leading) }
            }
            Spacer(minLength: 8)
            trail(b, a, on, ended)
        }
        .padding(.vertical, 9)
        .opacity(quiet ? 0.6 : 1)
        .padding(.horizontal, 20)
        .background(Paper.page)
        .contentShape(Rectangle())
        .onTapGesture { open = b }
        .contextMenu {
            if let on {
                Button { open = b } label: { Label(b.kind == "meal" ? "Change what you eat" : "Add details", systemImage: "square.and.pencil") }
                Button { finish(on) } label: { Label(on.over(now) ? "Done" : "End it now", systemImage: "checkmark") }
                if store.canAdd(on) { Button { store.more(day, id: b.id) } label: { Label("15 min more", systemImage: "plus") } }
                if a == nil || a?.choice == "going" {
                    Button { store.unstart(day, b) } label: { Label("Not started yet", systemImage: "arrow.uturn.backward") }
                }
            } else if a == nil && !off && b.of.isEmpty {
                if isToday && store.step(day, b, now).direct && !store.begun(day, b) {
                    Button { go(b) } label: { Label(store.step(day, b, now).title, systemImage: "play") }
                }
                Button { open = b } label: { Label("Open", systemImage: "checkmark.circle") }
                if store.canTick(day, b, now) {
                    let set = store.ticked(day, b), past = store.missed(day, b, now)
                    Button { store.tick(day, b) } label: {
                        Label(set ? "Let it ring" : past ? "Went to plan" : "Goes to plan, don't ring", systemImage: set ? "bell" : "bell.slash")
                    }
                }
                Button { act = Act(what: "edit", block: b) } label: { Label("Edit", systemImage: "square.and.pencil") }
                if isToday { Button { act = Act(what: "why", block: b) } label: { Label("Delay", systemImage: "clock.arrow.circlepath") } }
                Button { act = Act(what: "cancel", block: b) } label: { Label("Cancel", systemImage: "xmark.circle") }
            } else if a != nil {
                Button { act = Act(what: "edit", block: b) } label: { Label("Edit", systemImage: "square.and.pencil") }
            }
        }
        .modifier(PulseDrag(right: { swipe("edit", b) }, left: gone ? nil : { swipe("cancel", b) }, rightIcon: "square.and.pencil", leftIcon: "xmark"))
        .padding(.horizontal, -20)
        .accessibilityElement(children: .combine)
        .accessibilityAddTraits(.isButton)
        .accessibilityAction { open = b }
        .accessibilityAction(named: Text("Edit")) { swipe("edit", b) }
        .accessibilityAction(named: Text("Cancel")) { if !gone { swipe("cancel", b) } }
    }

    private func onLine(_ o: RoutineOn) -> String {
        if !o.open.isEmpty { return o.line }
        let left = o.until - RTime.nowRel(now)
        return "Started " + RTime.clock(o.from) + (left > 0 ? ", " + Routine.span(left) + " left" : left == 0 ? ", time's up" : ", " + Routine.span(-left) + " over")
    }

    @ViewBuilder private func trail(_ b: RBlock, _ a: RoutineAnswer?, _ on: RoutineOn?, _ ended: Bool) -> some View {
        if let on {
            RtRing(part: RtOnFace.part(on, now), tone: !on.over(now) ? look.accent.color : Color.orange)
        } else if ended {
            Image(systemName: a?.choice == "none" || a?.choice == "skip" ? "xmark" : "checkmark").font(.footnote.weight(.semibold))
        } else {
            HStack(spacing: 6) {
                if !b.ring { Image(systemName: "bell.slash").font(.footnote).accessibilityLabel("Doesn't ring") }
                Text(Routine.span(b.mins)).font(.footnote.monospacedDigit())
                if store.canTick(day, b, now) { RtAheadTick(title: b.bare, on: store.ticked(day, b)) { store.tick(day, b) } }
            }
            .foregroundStyle(.tertiary)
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
        if store.ticked(day, b) { parts.append(b.kind == "bed" ? "Doesn't ring" : "Goes to plan") }          // 0.99
        if let l = store.startedLine(day, b) { parts.append(l) } else if due {
            parts.append(b.start >= RTime.nowRel(now) - 1 ? "Starts now" : Routine.notYet(b.kind))
        }
        if !b.project.isEmpty { parts.append(b.project) }
        if b.kind == "meal" { let m = store.food(day, b); if !m.isEmpty { parts.append(m) } }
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
            Button { sheet = "alarms" } label: { Label("Alarms", systemImage: "bell") }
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
                FlowRow(spacing: 8) {
                    RtChip(title: day == RTime.today() ? "Today" : "That day", on: when == "day") { when = "day" }
                    if day == RTime.today() { RtChip(title: "From a time", on: when == "now") { when = "now" } }
                    RtChip(title: "Days ahead", on: when == "ahead") { when = "ahead" }
                }
                if when == "now" { RtTimePicker(title: "From", at: $from) }
                if when == "ahead" {
                    DatePicker("First day", selection: $first, in: Date()..., displayedComponents: .date)
                    Stepper("\(count) day\(count == 1 ? "" : "s")", value: $count, in: 1...31)
                }
            }
            VStack(alignment: .leading, spacing: 10) {
                Toggle("Still remind me to eat and sleep", isOn: $keep).tint(.green)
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
            Toggle("Quick face wash, then work", isOn: $quick).tint(.green)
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
            Section { Toggle("Alarms and notices", isOn: Binding(get: { alarms.enabled }, set: { alarms.enabled = $0 })).tint(.green) }
            Section {
                NavigationLink("Alarms") { RtAlarms() }
                NavigationLink { RtRinging() } label: { LabeledContent("How it rings", value: RtRinging.secs(store.settings.ringSet.secs)) }
                NavigationLink("Gym by location") { RtGymPlace() }
                NavigationLink("Break timer on my PC") { RtTimerPage() }
                NavigationLink { RtFocusProject() } label: { LabeledContent("Focus project", value: store.settings.focusProject.isEmpty ? "None" : store.settings.focusProject) }
                NavigationLink("Meals") { RtMeals() }
            }
            Section {
                NavigationLink { RtChecklist(title: "Morning routine", which: "morning") } label: { LabeledContent("Morning routine", value: "\(store.settings.morning.count) steps") }
                NavigationLink { RtChecklist(title: "Night routine", which: "night") } label: { LabeledContent("Night routine", value: "\(store.settings.night.count) steps") }
            }
            Section { NavigationLink { RtOffice() } label: { LabeledContent("Office days", value: store.settings.office.enabled ? "On" : "Off") } }
        }
        .paperList()
        .navigationTitle("Settings")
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
        .navigationTitle("Focus project")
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
        .navigationTitle(title)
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
            Section { Toggle("I go to the office", isOn: $office.enabled).tint(.green) }
            if office.enabled {
                Section {
                    FlowRow(spacing: 8) {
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
        .navigationTitle("Office days")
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
