import SwiftUI

struct RoutinePage: View {
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var alarms = RoutineAlarms.shared
    @ObservedObject private var look = Look.shared
    @State private var open: RBlock?
    @State private var sheet: String?
    @State private var day = RTime.today()

    var body: some View {
        NavigationStack {
            List {
                head
                let wait = day == RTime.today() ? store.toAnswer() : []
                if !wait.isEmpty {
                    Section("To answer") {
                        ForEach(wait) { b in row(b, due: true) }
                    }
                }
                if let y = yesterdayOff, day == RTime.today(), store.dayData(day).off == nil {
                    Section {
                        Text("Yesterday was off (" + Routine.reasonName(y.reason) + "). Today?")
                        HStack {
                            Button("I'm back") { store.back(day); Haptic.done() }.buttonStyle(.borderedProminent)
                            Button("Still off") { store.setOff([day], reason: y.reason, note: y.note, from: "", keep: y.keep) }
                            Button("Half day") { store.setOff([day], reason: y.reason, note: y.note, from: "14:10", keep: true) }
                        }.buttonStyle(.bordered)
                    }
                }
                Section {
                    ForEach(store.blocks(day)) { b in row(b, due: false) }
                }
                if alarms.state == "off" {
                    Section { Text("Alarms are off for Kosmos: they come as notices instead. Turn them on in Settings › Kosmos › Alarms.").font(.footnote) }
                } else if alarms.state == "old" {
                    Section { Text("Alarms need iOS 26: they come as notices on this phone.").font(.footnote) }
                }
            }
            .paperList()
            .navigationTitle(title)
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button { MooLink.shared.tab = "moo" } label: { Image(systemName: "xmark") }.accessibilityLabel("Close")
                }
                ToolbarItem(placement: .topBarTrailing) { menu }
            }
            .sheet(item: $open) { b in BlockSheet(day: day, block: b).presentationDetents([.medium, .large]) }
            .sheet(item: Binding(get: { sheet.map { Named(name: $0) } }, set: { sheet = $0?.name })) { s in
                switch s.name {
                case "off": OffSheet(day: day).presentationDetents([.large])
                case "late": LateSheet(day: day).presentationDetents([.medium])
                case "sunday": SundaySheet(day: day).presentationDetents([.medium])
                case "week": NavigationStack { RoutineWeek() }
                default: NavigationStack { RoutineSettingsView() }
                }
            }
            .task { RoutineAlarms.shared.reschedule(); await store.flush() }
        }
    }

    private var title: String {
        let t = ["gym": "Gym day", "rest": "Rest day", "sunday": "Sunday · half day", "office": "Office day"][store.type(day)] ?? "Your day"
        return day == RTime.today() ? t : t + " · " + (RTime.date(day)?.formatted(.dateTime.weekday(.abbreviated).day()) ?? day)
    }

    private var yesterdayOff: RoutineOff? { store.dayData(RTime.add(RTime.today(), -1)).off }

    @ViewBuilder private var head: some View {
        Section {
            HStack {
                Button { day = RTime.add(day, -1) } label: { Image(systemName: "chevron.left") }.buttonStyle(.borderless)
                Spacer()
                Text(RTime.date(day)?.formatted(.dateTime.weekday(.wide).day().month()) ?? day).font(.headline)
                Spacer()
                Button { day = RTime.add(day, 1) } label: { Image(systemName: "chevron.right") }.buttonStyle(.borderless)
            }
            if let off = store.dayData(day).off {
                HStack {
                    Label(Self.offLine(off), systemImage: "moon.zzz.fill")
                    Spacer()
                    Button("I'm back") { store.back(day); Haptic.done() }.buttonStyle(.bordered)
                }
                if !off.note.isEmpty { Text(off.note).font(.footnote).foregroundStyle(.secondary) }
            }
        }
    }

    private var menu: some View {
        Menu {
            Button { sheet = "off" } label: { Label("Day off…", systemImage: "moon.zzz") }
            if day == RTime.today() { Button { sheet = "late" } label: { Label("Woke up late…", systemImage: "alarm") } }
            if store.type(day) == "sunday" { Button { sheet = "sunday" } label: { Label("Start Sunday's work at…", systemImage: "clock.arrow.2.circlepath") } }
            Button { sheet = "week" } label: { Label("This week", systemImage: "chart.bar") }
            Button { sheet = "settings" } label: { Label("Routine settings", systemImage: "slider.horizontal.3") }
        } label: { Image(systemName: "ellipsis.circle") }
    }

    private func row(_ b: RBlock, due: Bool) -> some View {
        let a = store.answers(day)[b.key], off = store.isOff(b, day)
        return Button { open = b } label: {
            HStack(alignment: .firstTextBaseline, spacing: 12) {
                Text(b.at).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary).frame(width: 46, alignment: .leading)
                VStack(alignment: .leading, spacing: 2) {
                    HStack(spacing: 6) {
                        Text(b.title).strikethrough(off).foregroundStyle(off ? Color.secondary : Color.primary)
                        if b.ring { Image(systemName: "alarm.fill").font(.caption2).foregroundStyle(.orange) }
                    }
                    let sub = subLine(b)
                    if !sub.isEmpty { Text(sub).font(.caption).foregroundStyle(.secondary).lineLimit(1) }
                }
                Spacer(minLength: 4)
                if let a { Text(Self.short(a, b)).font(.caption).foregroundStyle(look.accent.color) }
                else if due { Text("ring").font(.caption).foregroundStyle(.orange) }
                else { Text(b.endClock).font(.caption.monospacedDigit()).foregroundStyle(.tertiary) }
            }
        }
        .foregroundStyle(.primary)
    }

    private func subLine(_ b: RBlock) -> String {
        var parts: [String] = []
        if !b.project.isEmpty { parts.append(b.project) }
        if b.kind == "meal", let m = store.settings.meals[b.meal], !m.isEmpty { parts.append(m) }
        if b.cut > 0 { parts.append("\(b.cut) min cut") }
        return parts.joined(separator: " · ")
    }

    static func offLine(_ off: RoutineOff) -> String {
        let from = off.from.isEmpty ? "" : " from " + off.from
        return "Off · " + Routine.reasonName(off.reason) + from
    }

    static func short(_ a: RoutineAnswer, _ b: RBlock) -> String {
        let name = Routine.choices[b.kind]?.first(where: { $0.0 == a.choice })?.1 ?? a.choice
        return a.rating.map { name + " · " + String(repeating: "★", count: $0) } ?? name
    }
}

private struct Named: Identifiable { let name: String; var id: String { name } }

struct Stars: View {
    @Binding var value: Int?
    var body: some View {
        HStack(spacing: 10) {
            ForEach(1...5, id: \.self) { i in
                Button { value = value == i ? nil : i; Haptic.tap() } label: {
                    Image(systemName: (value ?? 0) >= i ? "star.fill" : "star").font(.title3)
                        .foregroundStyle((value ?? 0) >= i ? Color.orange : Color.secondary)
                }.buttonStyle(.borderless)
            }
        }
    }
}

struct BlockSheet: View {
    let day: String
    let block: RBlock
    @ObservedObject private var store = RoutineStore.shared
    @Environment(\.dismiss) private var dismiss
    @State private var rating: Int?
    @State private var picked: Set<String> = []
    @State private var note = ""
    @State private var project = ""
    @State private var typed = ""
    @State private var when = Date()
    @State private var late = false
    @State private var moveTo = Date()
    @State private var every = false
    @State private var push = true
    @State private var moving = false
    @State private var shiftDay = true

    private var planned: Date? { RTime.moment(day, block.at) }
    private var lateBy: Int { planned.map { Int(Date().timeIntervalSince($0) / 60) - block.mins } ?? 0 }

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    LabeledContent(block.title, value: "\(block.at)–\(block.endClock)")
                    if block.kind == "meal", let m = store.settings.meals[block.meal], !m.isEmpty { Text(m).foregroundStyle(.secondary) }
                }
                if let a = store.answers(day)[block.key] {
                    Section("Answered") {
                        LabeledContent(RoutinePage.short(a, block), value: a.at)
                        if !a.items.isEmpty { Text(a.items.joined(separator: " · ")).font(.footnote) }
                        if !a.note.isEmpty { Text(a.note).font(.footnote) }
                        Button("Take it back", role: .destructive) { store.undo(a) }
                    }
                }
                extra
                if lateBy > 20 || late {
                    Section {
                        Toggle("It happened at another time", isOn: $late)
                        if late { DatePicker("At", selection: $when, displayedComponents: .hourAndMinute) }
                    }
                }
                Section { answers }
                Section {
                    Button(moving ? "Hide" : "Change time…") { withAnimation { moving.toggle() } }
                    if moving {
                        DatePicker("New time", selection: $moveTo, displayedComponents: .hourAndMinute)
                        Toggle("Every day", isOn: $every)
                        Toggle("Push the next blocks", isOn: $push)
                        Button("Move it") {
                            store.move(day, block, to: RTime.hhmm(minutes(moveTo)), every: every, push: push)
                            Haptic.done(); dismiss()
                        }
                    }
                }
            }
            .paperList()
            .navigationTitle(block.title)
            .navigationBarTitleDisplayMode(.inline)
            .onAppear {
                project = block.project
                picked = Set(block.items == "morning" ? store.settings.morning : block.items == "night" ? store.settings.night : [])
                when = planned ?? Date()
                moveTo = planned ?? Date()
                if block.kind == "wake" { when = Date() }
            }
        }
    }

    private var projectChoices: [String] {
        let all = store.settings.projects + [block.project, store.settings.focusProject, project]
        return Array(Set(all.filter { !$0.isEmpty })).sorted()
    }

    private func minutes(_ d: Date) -> Int {
        let c = Calendar.current.dateComponents([.hour, .minute], from: d)
        return (c.hour ?? 0) * 60 + (c.minute ?? 0)
    }

    @ViewBuilder private var extra: some View {
        if !block.rate.isEmpty {
            Section(block.rate == "sleep" ? "How well did you sleep?" : block.rate == "focus" ? "How focused were you?" : "How was the workout?") {
                Stars(value: $rating)
            }
        }
        if block.kind == "wake" && lateBy > 20 - block.mins && day == RTime.today() {
            Section { Toggle("Move today's plan by \(max(0, lateBy + block.mins)) min", isOn: $shiftDay) }
        }
        if !block.items.isEmpty {
            let list = block.items == "morning" ? store.settings.morning : store.settings.night
            Section(block.items == "morning" ? "Morning routine" : "Night routine") {
                ForEach(list, id: \.self) { item in
                    Button { if picked.contains(item) { picked.remove(item) } else { picked.insert(item) }; Haptic.tap() } label: {
                        HStack {
                            Image(systemName: picked.contains(item) ? "checkmark.circle.fill" : "circle")
                                .foregroundStyle(picked.contains(item) ? Color.accentColor : .secondary)
                            Text(item).foregroundStyle(.primary)
                        }
                    }
                }
            }
        }
        if block.kind == "work" && (block.work == "focus" || block.work == "mixed") {
            Section("Project") {
                Picker("Project", selection: $project) {
                    Text("None").tag("")
                    ForEach(projectChoices, id: \.self) { Text($0).tag($0) }
                }
                HStack {
                    TextField("Another project", text: $typed)
                    Button("Use") { project = typed.trimmingCharacters(in: .whitespaces); typed = "" }.disabled(typed.trimmingCharacters(in: .whitespaces).isEmpty)
                }
                if project != block.project {
                    Button("Use \(project.isEmpty ? "none" : project) today only") { store.setProject(day, block, project, every: false); Haptic.tap() }
                    Button("Use \(project.isEmpty ? "none" : project) every day") { store.setProject(day, block, project, every: true); Haptic.tap() }
                }
            }
        }
        if ["meal", "work", "game", "call"].contains(block.kind) {
            Section(block.kind == "meal" ? "What you ate (for something else)" : "Note") { TextField("Optional", text: $note, axis: .vertical) }
        }
    }

    @ViewBuilder private var answers: some View {
        ForEach(Routine.choices[block.kind] ?? [], id: \.0) { c in
            Button(c.1) { pick(c.0) }
                .disabled(block.kind == "meal" && c.0 == "other" && note.trimmingCharacters(in: .whitespaces).isEmpty)
        }
    }

    private func pick(_ choice: String) {
        let at = late || block.kind == "wake" ? RTime.hhmm(minutes(when)) : nil
        if block.kind == "wake" && shiftDay && lateBy > 20 - block.mins && day == RTime.today() {
            store.shift(day, by: max(0, lateBy + block.mins))
        }
        store.answer(day, block, choice, project: project, rating: rating, items: Array(picked).sorted(), note: note, at: at)
        if block.kind == "gym" && (choice == "going" || choice == "done") { Haptic.done() }
        dismiss()
        if MooLink.shared.tab == "routineask" { MooLink.shared.tab = "moo" }
    }
}

struct RoutineAsk: View {
    @ObservedObject private var store = RoutineStore.shared
    var body: some View {
        let day = store.askDay ?? RTime.today()
        if let id = store.askBlock, let b = store.blocks(day).first(where: { $0.id == id }) {
            BlockSheet(day: day, block: b)
        } else {
            RoutinePage()
        }
    }
}

struct OffSheet: View {
    let day: String
    @ObservedObject private var store = RoutineStore.shared
    @Environment(\.dismiss) private var dismiss
    @State private var reason = "unwell"
    @State private var note = ""
    @State private var when = "today"
    @State private var from = Date()
    @State private var first = Date()
    @State private var count = 1
    @State private var keep = true

    var body: some View {
        NavigationStack {
            Form {
                Section("Why") {
                    LazyVGrid(columns: [GridItem(.adaptive(minimum: 92), spacing: 10)], spacing: 10) {
                        ForEach(Routine.offReasons, id: \.0) { r in
                            Button { reason = r.0; Haptic.tap() } label: {
                                VStack(spacing: 6) {
                                    Image(systemName: r.2).font(.title2)
                                    Text(r.1).font(.footnote)
                                }
                                .frame(maxWidth: .infinity, minHeight: 64)
                                .background(RoundedRectangle(cornerRadius: 14).fill(reason == r.0 ? Color.accentColor.opacity(0.16) : Color.secondary.opacity(0.08)))
                            }.buttonStyle(.plain)
                        }
                    }
                    TextField("A note (optional)", text: $note, axis: .vertical)
                }
                Section("When") {
                    Picker("When", selection: $when) {
                        Text("Today").tag("today"); Text("From now").tag("now"); Text("Days ahead").tag("ahead")
                    }.pickerStyle(.segmented)
                    if when == "now" { DatePicker("From", selection: $from, displayedComponents: .hourAndMinute) }
                    if when == "ahead" {
                        DatePicker("First day", selection: $first, in: Date()..., displayedComponents: .date)
                        Stepper("\(count) day\(count == 1 ? "" : "s")", value: $count, in: 1...31)
                    }
                    Toggle("Keep the meal, wake and bed alarms", isOn: $keep)
                }
                Section { Text("No work blocks or work alarms, and no work counted. The gym is skipped without counting as missed. Next morning it asks whether you're back.").font(.footnote).foregroundStyle(.secondary) }
                Section {
                    Button("Mark as off") {
                        var days = [day]
                        if when == "ahead" { let s = RTime.iso.string(from: first); days = (0..<count).map { RTime.add(s, $0) } }
                        let f = when == "now" ? RTime.hhmm(Calendar.current.component(.hour, from: from) * 60 + Calendar.current.component(.minute, from: from)) : ""
                        store.setOff(days, reason: reason, note: note, from: f, keep: keep)
                        Haptic.done(); dismiss()
                    }
                }
            }
            .paperList()
            .navigationTitle("Day off")
            .navigationBarTitleDisplayMode(.inline)
        }
    }
}

struct LateSheet: View {
    let day: String
    @ObservedObject private var store = RoutineStore.shared
    @Environment(\.dismiss) private var dismiss
    @State private var by = 30
    var body: some View {
        NavigationStack {
            Form {
                Section { Stepper("Move the day by \(by) min", value: $by, in: 0...240, step: 15) }
                Section { Text("Everything before the game moves later; what no longer fits comes off the last work block. The game, the call and bed stay.").font(.footnote).foregroundStyle(.secondary) }
                Button("Move the day") { store.shift(day, by: by); Haptic.done(); dismiss() }
                if store.dayData(day).shift != 0 { Button("Back to the usual times") { store.shift(day, by: 0); dismiss() } }
            }
            .paperList()
            .navigationTitle("Woke up late")
            .navigationBarTitleDisplayMode(.inline)
            .onAppear { by = max(0, store.dayData(day).shift) == 0 ? 30 : store.dayData(day).shift }
        }
    }
}

struct SundaySheet: View {
    let day: String
    @ObservedObject private var store = RoutineStore.shared
    @Environment(\.dismiss) private var dismiss
    @State private var at = Date()
    var body: some View {
        NavigationStack {
            Form {
                DatePicker("Start at", selection: $at, displayedComponents: .hourAndMinute)
                Text("Same 4 hours of work and its break. It pauses for the snack, the game and the call, and goes on after them.").font(.footnote).foregroundStyle(.secondary)
                Button("Start then") {
                    let c = Calendar.current.dateComponents([.hour, .minute], from: at)
                    store.sundayStart(day, at: RTime.hhmm((c.hour ?? 0) * 60 + (c.minute ?? 0)))
                    Haptic.done(); dismiss()
                }
            }
            .paperList()
            .navigationTitle("Sunday's work")
            .navigationBarTitleDisplayMode(.inline)
        }
    }
}

struct RoutineWeek: View {
    @ObservedObject private var store = RoutineStore.shared
    var body: some View {
        let days = store.week()
        var total: [String: Int] = [:]
        for d in days { for (k, v) in d.work { total[k, default: 0] += v } }
        return List {
            Section("Work this week") {
                if total.isEmpty { Text("Nothing marked done yet.").foregroundStyle(.secondary) }
                ForEach(total.sorted { $0.value > $1.value }, id: \.key) { e in
                    LabeledContent(e.key, value: String(format: "%.1f h", Double(e.value) / 60))
                }
            }
            Section("Days") {
                ForEach(days) { d in
                    VStack(alignment: .leading, spacing: 3) {
                        HStack {
                            Text(RTime.date(d.day)?.formatted(.dateTime.weekday(.abbreviated).day()) ?? d.day).font(.headline)
                            Text(d.off.map { "Off · " + Routine.reasonName($0.reason) } ?? d.type).font(.subheadline).foregroundStyle(.secondary)
                            Spacer()
                            Text("\(d.answered)/\(d.rings) alarms").font(.caption).foregroundStyle(.secondary)
                        }
                        Text(Self.line(d)).font(.caption).foregroundStyle(.secondary)
                    }
                }
            }
        }
        .paperList()
        .navigationTitle("This week")
        .navigationBarTitleDisplayMode(.inline)
    }
}

extension RoutineWeek {
    static func line(_ d: RoutineStore.WeekDay) -> String {
        var parts: [String] = []
        let w = d.work.values.reduce(0, +)
        if w > 0 { parts.append(String(format: "Work %.1f h", Double(w) / 60)) }
        if let s = d.sleep { parts.append("Sleep " + String(repeating: "★", count: s)) }
        if !d.focus.isEmpty { parts.append("Focus " + d.focus.map { String($0) }.joined(separator: ", ")) }
        return parts.joined(separator: " · ")
    }
}

struct RoutineSettingsView: View {
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var alarms = RoutineAlarms.shared
    @State private var newMorning = ""
    @State private var newNight = ""
    @State private var office = RoutineOffice()
    @State private var focus = ""
    @State private var meals: [String: String] = [:]

    var body: some View {
        Form {
            Section { Toggle("Alarms and notices", isOn: Binding(get: { alarms.enabled }, set: { alarms.enabled = $0 })) }
            Section("Focus work's project") {
                TextField("Project", text: $focus).onSubmit { save() }
                Text("Pre-selected on every Focus block; change it on a block for that day only.").font(.footnote).foregroundStyle(.secondary)
            }
            list("Morning routine", "morning", store.settings.morning, $newMorning)
            list("Night routine", "night", store.settings.night, $newNight)
            Section("Meals (what Ate as planned logs)") {
                ForEach(["breakfast", "lunch", "snack", "shake", "dinner", "late"], id: \.self) { m in
                    TextField(m.capitalized, text: Binding(get: { meals[m] ?? "" }, set: { meals[m] = $0 }), axis: .vertical)
                }
            }
            Section("Rings like an alarm") {
                ForEach(["wake", "breakfast", "lunch", "snack", "dinner", "gym", "bed"], id: \.self) { id in
                    Toggle(id.capitalized, isOn: Binding(get: { store.settings.ring[id] ?? true }, set: { store.setRing(id, $0) }))
                }
            }
            Section("Office days") {
                Toggle("I go to the office", isOn: $office.enabled)
                if office.enabled {
                    HStack {
                        ForEach(["mon", "tue", "wed", "thu", "fri", "sat"], id: \.self) { d in
                            Button(String(d.prefix(1)).uppercased()) {
                                if office.days.contains(d) { office.days.removeAll { $0 == d } } else { office.days.append(d) }
                            }
                            .buttonStyle(.bordered).tint(office.days.contains(d) ? .accentColor : .secondary)
                        }
                    }
                    TextField("Starts (HH:MM)", text: $office.start)
                    TextField("Ends (HH:MM)", text: $office.end)
                    Stepper("Travel \(office.travel) min each way", value: $office.travel, in: 0...240, step: 15)
                }
                Button("Save office days") { save() }
            }
        }
        .paperList()
        .navigationTitle("Routine settings")
        .navigationBarTitleDisplayMode(.inline)
        .onAppear { office = store.settings.office; focus = store.settings.focusProject; meals = store.settings.meals }
        .onDisappear { save() }
    }

    private func save() {
        for (m, t) in meals where t != (store.settings.meals[m] ?? "") { store.setMeal(m, t) }
        if office != store.settings.office, RTime.mins(office.start) != nil, RTime.mins(office.end) != nil { store.setOffice(office) }
        if focus != store.settings.focusProject, let b = Routine.template("rest", office: store.settings.office).first(where: { $0.work == "focus" }) {
            store.setProject(RTime.today(), b, focus, every: true)
        }
    }

    private func list(_ title: String, _ which: String, _ items: [String], _ new: Binding<String>) -> some View {
        Section(title) {
            ForEach(items, id: \.self) { Text($0) }
                .onDelete { idx in var l = items; l.remove(atOffsets: idx); store.setList(which, l) }
                .onMove { from, to in var l = items; l.move(fromOffsets: from, toOffset: to); store.setList(which, l) }
            HStack {
                TextField("Add a step", text: new)
                Button("Add") { store.setList(which, items + [new.wrappedValue]); new.wrappedValue = "" }
                    .disabled(new.wrappedValue.trimmingCharacters(in: .whitespaces).isEmpty)
            }
        }
    }
}
