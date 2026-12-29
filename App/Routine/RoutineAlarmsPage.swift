import SwiftUI

struct RtMoves: View {
    let before: [RBlock]
    let after: [RBlock]
    let except: String

    private struct Line: Identifiable { let id: String; let title: String; let what: String }

    private var lines: [Line] {
        before.filter { $0.of.isEmpty && $0.id != except }.compactMap { b in
            guard let x = after.first(where: { $0.id == b.id }) else { return Line(id: b.id, title: b.title, what: "no room left") }
            var parts: [String] = []
            if x.at != b.at { parts.append(b.at + " → " + x.at) }
            let rest = after.first { $0.of == b.id }
            if let rest, !before.contains(where: { $0.of == b.id }) {
                parts.append("goes on at " + rest.at)
            } else if x.mins != b.mins {
                parts.append(Routine.span(x.mins) + (x.mins < b.mins ? ", shorter" : ", longer"))
            }
            return parts.isEmpty ? nil : Line(id: b.id, title: b.title, what: parts.joined(separator: ", "))
        }
    }

    var body: some View {
        let list = lines
        if !list.isEmpty {
            VStack(alignment: .leading, spacing: 10) {
                RtHeading(text: "Moves along")
                ForEach(list) { l in
                    HStack(alignment: .firstTextBaseline) {
                        Text(l.title)
                        Spacer(minLength: 8)
                        Text(l.what).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary).multilineTextAlignment(.trailing)
                    }
                }
            }
        }
    }
}

struct RtAlarms: View {
    var close = false
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var alarms = RoutineAlarms.shared
    @ObservedObject private var sync = RoutineSync.shared
    @State private var day = RTime.today()
    @State private var all = false
    @State private var kept: Set<String> = []
    @State private var edit: RBlock?
    @State private var adding = false
    @State private var resetting = false

    private var tomorrow: String { RTime.add(RTime.today(), 1) }

    private var list: [RBlock] {
        store.blocks(day).filter { b in
            b.of.isEmpty && b.kind != "event" && (all || b.ring || kept.contains(b.id))
        }
    }

    private var changed: Bool {
        let d = store.dayData(day), s = store.settings
        return !d.moves.isEmpty || !(d.mins ?? [:]).isEmpty || !(d.pauses ?? [:]).isEmpty || d.shift != 0
            || !s.times.isEmpty || !(s.mins ?? [:]).isEmpty
    }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 26) {
                head
                how
                VStack(alignment: .leading, spacing: 12) {
                    RtPick(options: [(RTime.today(), "Today"), (tomorrow, "Tomorrow")], value: Binding(get: { day }, set: { day = $0; kept = [] }))
                    ForEach(list) { b in row(b) }
                    quiet(all ? "Only what rings" : "Show the whole day") { withAnimation { all.toggle() } }
                }
                if alarms.missed > 0 && alarms.state.isEmpty {
                    Text(alarms.missed == 1 ? "The iPhone didn't take one alarm. It comes as a notice." : "The iPhone didn't take \(alarms.missed) alarms. They come as notices.")
                        .font(.footnote).foregroundStyle(Skin.c(.orange))
                }
                if alarms.state == "off" {
                    Text("Alarms are off for Kosmos, so these come as notices. Turn them on in Settings, Kosmos, Alarms.")
                        .font(.footnote).foregroundStyle(.secondary)
                }
                if changed { quiet("Back to the usual times") { resetting = true } }
            }
            .padding(.horizontal, 20).padding(.top, 8).padding(.bottom, 40)
        }
        .background(Paper.page)
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            if close {
                ToolbarItem(placement: .topBarLeading) {
                    Button { MooLink.shared.tab = "moo" } label: { Image(systemName: "xmark") }.accessibilityLabel("Close")
                }
            }
            ToolbarItem(placement: .topBarTrailing) {
                Button { adding = true } label: { Image(systemName: "plus") }.accessibilityLabel("Add an activity")
            }
        }
        .sheet(item: $edit) { b in
            NavigationStack {
                if let x = extra(b) { RtExtraEdit(day: day, extra: x, fresh: false) { edit = nil } } else { RtAlarmEdit(day: day, block: b) { edit = nil } }
            }
            .presentationDragIndicator(.visible)
        }
        .sheet(isPresented: $adding) {
            NavigationStack { RtAlarmAdd(day: day) { adding = false } }.presentationDragIndicator(.visible)
        }
        .confirmationDialog("Back to the usual times", isPresented: $resetting, titleVisibility: .visible) {
            Button(day == RTime.today() ? "Just today" : "Just tomorrow") { store.resetTimes(day, every: false) }
            Button("Every day", role: .destructive) { store.resetTimes(day, every: true) }
        } message: { Text("The times and lengths you changed. Your own activities, events and answers stay.") }
        .modifier(RtMaybeStatus(full: close, plain: edit == nil && !adding))
    }

    private func extra(_ b: RBlock) -> RoutineExtra? { (store.settings.extra ?? []).first { $0.id == b.id } }

    private var head: some View {
        let next = alarms.rings().first
        return VStack(alignment: .leading, spacing: 4) {
            Text("Alarms").font(.title2.weight(.semibold))
            if !alarms.enabled {
                Text("All off").font(.subheadline).foregroundStyle(.secondary)
            } else if let n = next {
                Text("Next: " + n.block.title + " at " + RTime.hhmm(rtMinutes(n.at))).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
                if alarms.count > 0 {
                    Text("\(alarms.count) set on this iPhone, today and tomorrow").font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
                }
            }
        }
    }

    private var how: some View {
        VStack(spacing: 0) {
            NavigationLink { RtRinging() } label: { link("bell.and.waves.left.and.right", "How it rings", RtRinging.line(store.settings.ringSet)) }
            NavigationLink { RtTimerPage() } label: {
                link("desktopcomputer", "Break timer on my PC", sync.pcs.isEmpty ? "Not connected" : sync.pcs.map { $0.name }.joined(separator: ", "))
            }
        }
        .buttonStyle(.plain)
        .padding(.vertical, 6)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(RtFill.card))
    }

    private func link(_ icon: String, _ title: String, _ sub: String) -> some View {
        HStack(spacing: 14) {
            Image(systemName: icon).font(.body).frame(width: 26)
            VStack(alignment: .leading, spacing: 2) {
                Text(title)
                Text(sub).font(.subheadline).foregroundStyle(.secondary).lineLimit(1)
            }
            Spacer(minLength: 8)
            Image(systemName: "chevron.right").font(.footnote.weight(.semibold)).foregroundStyle(.tertiary)
        }
        .padding(.horizontal, 16).padding(.vertical, 12)
        .contentShape(Rectangle())
    }

    private func row(_ b: RBlock) -> some View {
        HStack(spacing: 12) {
            Button { edit = b } label: {
                VStack(alignment: .leading, spacing: 2) {
                    Text(b.at).font(.title2.weight(.medium).monospacedDigit())
                    Text(b.title + ", " + Routine.span(b.mins)).font(.subheadline).foregroundStyle(.secondary).lineLimit(1)
                    if store.dayData(day).silenced(b), store.answers(day)[b.key] == nil && !store.settled(day, b) {
                        Text("Silenced today").font(.caption).foregroundStyle(.secondary)
                    } else if !Routine.aloud(b) && b.ring {
                        Text("Only vibrates").font(.caption).foregroundStyle(.secondary)
                    }
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .opacity(b.ring ? 1 : 0.5)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityHint("Changes its time and length")
            Toggle(b.title + (Routine.aloud(b) ? " rings" : " reminds you"), isOn: Binding(get: { b.ring }, set: { on in ring(b, on) })).labelsHidden().tint(Skin.on)
        }
        .padding(.vertical, 7)
    }

    private func ring(_ b: RBlock, _ on: Bool) {
        kept.insert(b.id)
        if var x = extra(b) { x.ring = on; store.saveExtra(day, x) } else { store.setRing(b.id, on) }
    }

    private func quiet(_ t: String, _ go: @escaping () -> Void) -> some View {
        Button(action: go) {
            Text(t).font(.subheadline).foregroundStyle(Color.secondary).padding(.vertical, 8).contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

struct RtRinging: View {
    @ObservedObject private var store = RoutineStore.shared
    @State private var trying = ""

    private var mine: RoutineRinging { store.settings.ringSet }
    static func secs(_ n: Int) -> String { n == 0 ? "Until I stop it" : n < 60 ? "\(n) s" : "\(n / 60) min" }
    static func line(_ r: RoutineRinging) -> String {
        let one = r.secs == 0 ? "Until you stop it" : "For " + secs(r.secs)
        return r.times == 0 ? one + ", once" : one + ", again every \(r.every) min"
    }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 28) {
                Text("How it rings").font(.title2.weight(.semibold))
                group("Rings for") {
                    ForEach(RoutineAlarms.lengths, id: \.self) { n in RtChip(title: Self.secs(n), on: mine.secs == n) { change { $0.secs = n } } }
                }
                group("Again every") {
                    ForEach([5, 10, 15], id: \.self) { n in RtChip(title: "\(n) min", on: mine.every == n) { change { $0.every = n } } }
                }
                group("At most") {
                    ForEach([0, 1, 2, 3, 6], id: \.self) { n in
                        RtChip(title: n == 0 ? "Once only" : "\(n) more", on: mine.times == n) { change { $0.times = n } }
                    }
                }
                RtCallRow().rtCard(22)
                RtPlayRow().rtCard(22)
                Text("The button on an alarm starts it, as planned. The iPhone's own slide, or the power button, only makes it quiet: it rings again. Cancel is on the Lock Screen card. While something is on, other alarms wait for its planned end. Bed never rings: it only vibrates, until you say you're in bed.")
                    .font(.subheadline).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                Text("The iPhone has no ring length of its own, so Kosmos plays a tone that goes silent after that long. \"Until I stop it\" uses the phone's own alarm sound.")
                    .font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            .padding(.horizontal, 20).padding(.top, 12).padding(.bottom, 24)
        }
        .background(Paper.page)
        .safeAreaInset(edge: .bottom) {
            VStack(spacing: 8) {
                RtButton(title: "Try it in 10 seconds", strong: false) {
                    Task { trying = await RoutineAlarms.shared.tryIt() ? "Lock the phone now. It rings in 10 seconds." : "Alarms aren't allowed for Kosmos, or this iPhone is below iOS 26." }
                }
                if !trying.isEmpty { Text(trying).font(.footnote).foregroundStyle(.secondary) }
            }
            .padding(.horizontal, 20).padding(.top, 10).padding(.bottom, 12)
            .background(Paper.page)
        }
        .navigationBarTitleDisplayMode(.inline)
    }

    private func group<C: View>(_ title: String, @ViewBuilder _ chips: @escaping () -> C) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            RtHeading(text: title)
            RtGrid(columns: 3) { chips() }
        }
    }

    private func change(_ fn: (inout RoutineRinging) -> Void) {
        var r = mine
        fn(&r)
        store.setRinging(r)
    }
}

struct RtAlarmEdit: View {
    let day: String
    let block: RBlock
    var start = ""
    var long = 0
    var all = false
    let done: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @State private var at = Date()
    @State private var mins = 30
    @State private var ring = true
    @State private var every = false
    @State private var project = ""
    @State private var parts: [RtPart] = []
    @State private var fed = false
    @State private var always = false
    @State private var ready = false

    private var clock: String { RTime.hhmm(rtMinutes(at)) }
    private var whole: Int { store.blocks(day).filter { $0.id == block.id || $0.of == block.id }.map(\.mins).reduce(0, +) }

    private func result() -> RoutinePlan {
        var p = store.plan(day)
        let was = usual()
        if clock != block.at || (every && was?.at != clock) { p.move(block.id, to: clock, every: every) }
        if mins != whole || (every && was?.mins != mins) { p.length(block.id, mins, every: every) }
        return p
    }

    private func usual() -> RBlock? {
        var p = store.plan(day)
        p.data = RoutineDay()
        return p.blocks().first { $0.id == block.id }
    }

    private func elsewhere(_ p: RoutinePlan) -> String {
        guard every else { return "" }
        let names = ["gym": "gym days", "rest": "rest days", "sunday": "Sundays"]
        let hits = ["gym", "rest", "sunday"].filter { $0 != store.type(day) }.compactMap { t -> String? in
            let other = RoutinePlan(day: day, type: t, settings: p.settings, data: RoutineDay())
            guard let c = other.clashes().first(where: { $0.0.id == block.id || $0.1.id == block.id }) else { return nil }
            return "On " + (names[t] ?? t) + " it overlaps " + (c.0.id == block.id ? c.1.title : c.0.title) + "."
        }
        return hits.joined(separator: " ")
    }

    var body: some View {
        let p = result(), note = elsewhere(p)
        let end = p.blocks().filter { $0.id == block.id || $0.of == block.id }.map(\.end).max() ?? RTime.rel(clock) + mins
        return RtForm(title: block.title, button: "Save", action: save) {
            VStack(alignment: .leading, spacing: 12) {
                RtFromTo(from: $at, mins: $mins, side: end == RTime.rel(clock) + mins ? "" : ", with a pause, until " + RTime.clock(end))
                RtPick(options: [(false, day == RTime.today() ? "Just today" : "Just that day"), (true, "Every day")], value: $every)
            }
            if all && block.kind == "work" {
                RtRows { RtProject(day: day, block: block, project: $project) { project = $0 }.padding(.horizontal, 16).frame(minHeight: 50) }
            }
            if all && block.kind == "meal" {
                RtPlate(parts: parts, todayOnly: store.changedByRule(day, block), rules: store.rules(day)) { new, all in withAnimation { parts = new }; fed = true; if all { always = true } }
            }
            RtRows { Toggle(Routine.aloud(block) ? "Rings" : "Vibrates to remind you", isOn: $ring).tint(Skin.on).padding(.horizontal, 16).frame(minHeight: 50) }
            RtMoves(before: store.blocks(day), after: p.blocks(), except: block.id)
            if !note.isEmpty { Text(note).font(.footnote).foregroundStyle(.secondary) }
        }
        .onAppear {
            guard !ready else { return }
            ready = true
            at = RTime.moment(day, start.isEmpty ? block.at : start) ?? Date()
            mins = long > 0 ? long : whole
            ring = block.ring
            project = block.project
            parts = store.parts(day, block)
        }
    }

    private func save() {
        let was = usual(), now = whole
        if clock != block.at || (every && was?.at != clock) { store.move(day, block, to: clock, every: every, push: true) }
        if mins != now || (every && was?.mins != mins) { store.length(day, block, mins, every: every) }
        if ring != block.ring { store.setRing(block.id, ring) }
        if fed { store.setParts(day, block, parts, every: always) }
        if project != block.project { store.setProject(day, block, project, every: false) }
        Haptic.done()
        done()
    }
}

struct RtAlarmAdd: View {
    let day: String
    let done: () -> Void
    private let columns = [GridItem(.flexible(), spacing: 10), GridItem(.flexible(), spacing: 10)]

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                Text("Add an activity").font(.title2.weight(.semibold))
                LazyVGrid(columns: columns, spacing: 10) {
                    ForEach(Routine.presets, id: \.name) { p in
                        NavigationLink {
                            RtExtraEdit(day: day, extra: RoutineExtra(name: p.name, at: p.at, mins: p.mins), fresh: true, done: done)
                        } label: { tile(p.icon, p.name, p.at + ", " + Routine.span(p.mins)) }
                        .buttonStyle(.plain)
                    }
                }
                NavigationLink {
                    RtExtraEdit(day: day, extra: RoutineExtra(name: "", at: "18:00", mins: 30), fresh: true, done: done)
                } label: { tile("plus", "Something else", "Your own name and time") }
                .buttonStyle(.plain)
            }
            .padding(.horizontal, 20).padding(.top, 12).padding(.bottom, 24)
        }
        .background(Paper.page)
        .navigationBarTitleDisplayMode(.inline)
    }

    private func tile(_ icon: String, _ title: String, _ sub: String) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            Image(systemName: icon).font(.title3).frame(height: 24, alignment: .leading)
            VStack(alignment: .leading, spacing: 2) {
                Text(title).font(.body.weight(.semibold)).lineLimit(1).minimumScaleFactor(0.8)
                Text(sub).font(.footnote.monospacedDigit()).foregroundStyle(.secondary).lineLimit(1)
            }
        }
        .foregroundStyle(Color.primary)
        .rtCard(20)
        .contentShape(Rectangle())
    }
}

struct RtExtraEdit: View {
    let day: String
    let extra: RoutineExtra
    let fresh: Bool
    let done: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @State private var name = ""
    @State private var at = Date()
    @State private var mins = 30
    @State private var ring = true
    @State private var days: Set<String> = []
    @State private var once = false
    @State private var ready = false
    @State private var removing = false
    private let week = [("mon", "Mon"), ("tue", "Tue"), ("wed", "Wed"), ("thu", "Thu"), ("fri", "Fri"), ("sat", "Sat"), ("sun", "Sun")]

    private var made: RoutineExtra {
        var e = extra
        e.name = name.trimmingCharacters(in: .whitespaces)
        e.at = RTime.hhmm(rtMinutes(at))
        e.mins = mins
        e.ring = ring
        e.only = once ? (extra.only.isEmpty ? day : extra.only) : ""
        e.days = once || days.count == 7 ? [] : week.map { $0.0 }.filter { days.contains($0) }
        return e
    }

    var body: some View {
        let e = made
        var p = store.plan(day)
        p.setExtra(e)
        let after = p.blocks(), tip = RoutineTips.extra(e.name)
        return RtForm(title: fresh ? "Add it" : "Change it", button: fresh ? "Add" : "Save", ready: !e.name.isEmpty && (once || !days.isEmpty), action: {
            store.saveExtra(day, made)
            done()
        }) {
            TextField("What is it?", text: $name).font(.title3).submitLabel(.done).rtCard(22)
            VStack(alignment: .leading, spacing: 12) {
                RtFromTo(from: $at, mins: $mins)
                RtPick(options: [(true, day == RTime.today() ? "Just today" : "Just that day"), (false, "On these days")], value: $once)
                if !once {
                    HStack(spacing: 6) {
                        ForEach(week, id: \.0) { w in
                            Button { if days.contains(w.0) { days.remove(w.0) } else { days.insert(w.0) }; Haptic.tap() } label: {
                                Text(w.1.prefix(1)).font(.subheadline.weight(.semibold)).foregroundStyle(days.contains(w.0) ? Paper.page : Color.primary)
                                    .frame(maxWidth: .infinity, minHeight: 42)
                                    .background(Circle().fill(days.contains(w.0) ? Color.primary : RtFill.chip)).contentShape(Circle())
                            }
                            .buttonStyle(.plain).accessibilityLabel(w.1).accessibilityAddTraits(days.contains(w.0) ? .isSelected : [])
                        }
                    }
                }
            }
            RtRows { Toggle("Rings", isOn: $ring).tint(Skin.on).padding(.horizontal, 16).frame(minHeight: 50) }
            if let t = tip {
                VStack(alignment: .leading, spacing: 6) {
                    Text(t.line).fixedSize(horizontal: false, vertical: true)
                    if let u = URL(string: t.url) { Link(t.source, destination: u).font(.footnote).foregroundStyle(Color.secondary) }
                }
                .rtCard(18)
            }
            RtMoves(before: store.blocks(day), after: after, except: e.id)
            if !fresh {
                Button { removing = true } label: { Text("Delete it").font(.subheadline).foregroundStyle(Skin.c(.red)).padding(.vertical, 6).contentShape(Rectangle()) }
                    .buttonStyle(.plain)
            }
        }
        .confirmationDialog("Delete " + extra.name + "?", isPresented: $removing, titleVisibility: .visible) {
            Button("Delete", role: .destructive) { store.removeExtra(day, extra.id); done() }
        }
        .onAppear {
            guard !ready else { return }
            ready = true
            name = extra.name
            at = RTime.moment(day, extra.at) ?? Date()
            mins = extra.mins
            ring = extra.ring
            once = !extra.only.isEmpty
            days = Set(extra.days.isEmpty ? week.map { $0.0 } : extra.days)
        }
    }
}

struct RtWhy: View {
    let day: String
    let block: RBlock
    var start = ""
    var pick = -1
    var answer: (() -> Void)?
    let done: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @State private var reason = ""
    @State private var note = ""
    @State private var add = -1
    @State private var own = Date()
    @State private var ready = false

    private var due: Bool { day == RTime.today() && block.start <= RTime.nowRel() }
    private var again: String? { RoutineAlarms.shared.again(day, block).map { RTime.hhmm(rtMinutes($0)) } }
    private var words: String { note.trimmingCharacters(in: .whitespacesAndNewlines) }
    private var silenceable: Bool {
        day == RTime.today() && store.dayData(day).alarmEnabled(block) && store.answers(day)[block.key] == nil && !store.settled(day, block)
    }

    private var to: String {
        if add <= 0 { return RTime.hhmm(rtMinutes(own)) }
        let from = day == RTime.today() ? max(RTime.nowRel(), block.start) : block.start
        return RTime.clock(min(1435, (from + add + 4) / 5 * 5))
    }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 26) {
                VStack(alignment: .leading, spacing: 4) {
                    Text(block.title).font(.title2.weight(.semibold))
                    Text("Planned " + block.at + (due && add < 0 ? again.map { ", rings again at " + $0 } ?? "" : ""))
                        .font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
                }
                VStack(alignment: .leading, spacing: 12) {
                    RtHeading(text: due ? "When will you start?" : "When instead?")
                    RtGrid {
                        ForEach([10, 30, 60], id: \.self) { n in
                            RtChip(title: due ? "In " + Routine.span(n) : Routine.span(n) + " later", on: add == n) { add = add == n && due ? -1 : n }
                        }
                        RtChip(title: "Pick a time", on: add == 0) {
                            if add != 0 { own = RTime.moment(day, later) ?? Date(); add = 0 } else if due { add = -1 }
                        }
                    }
                    if add == 0 { RtRows { RtTimeRow(title: "At", at: $own) } }
                }
                if add >= 0 { RtMoves(before: store.blocks(day), after: after, except: block.key) }
                VStack(alignment: .leading, spacing: 12) {
                    RtHeading(text: "Why, if you want to say")
                    RtGrid {
                        ForEach(Routine.lateFor(block.kind).filter { $0.id != "other" }, id: \.id) { r in
                            RtChip(title: r.name, on: reason == r.id) { reason = reason == r.id ? "" : r.id }
                        }
                    }
                    TextField("Doing something else? What is it?", text: $note, axis: .vertical).rtCard(18)
                }
                if silenceable {
                    RtLink(title: Routine.aloud(block) ? "Silence this alarm" : "Stop these reminders", sub: "Today only. It stays on the plan.") {
                        store.silence(day, block)
                        Haptic.done()
                        done()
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
                RtButton(title: add >= 0 ? "Move to " + to : reason.isEmpty && words.isEmpty ? "OK" : "Save", action: save)
                RtButton(title: "Not today", strong: false) { store.cancel(day, block, reason: why, note: words); Haptic.done(); done() }
            }
            .padding(.horizontal, 20).padding(.top, 10).padding(.bottom, 12)
            .background(Paper.page)
        }
        .navigationTitle("Later").v2Bar()
        .navigationBarTitleDisplayMode(.inline)
        .onAppear {
            guard !ready else { return }
            ready = true
            reason = start
            if pick > 0 { add = pick } else if !due { add = 30 }
        }
        .toolbar {
            if let answer {
                ToolbarItem(placement: .topBarTrailing) { Button(store.step(day, block).title, action: answer) }
            }
        }
    }

    private var later: String {
        if add > 0 { return to }
        let from = day == RTime.today() ? max(RTime.nowRel(), block.start) : block.start
        return RTime.clock(min(1435, (from + 34) / 5 * 5))
    }

    private var after: [RBlock] {
        var p = store.plan(day)
        p.move(block.key, to: to)
        return p.blocks()
    }

    private var why: String { reason.isEmpty && !words.isEmpty ? "other" : reason }

    private func save() {
        if add >= 0 { store.delay(day, block, to: to, reason: why, note: words) } else { store.explain(day, block, reason: why, note: words) }
        done()
    }
}
