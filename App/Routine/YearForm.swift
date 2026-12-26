import SwiftUI

struct YearForm: View {
    let was: YearGoal?
    let year: Int
    let done: () -> Void
    @ObservedObject private var store = YearStore.shared
    @ObservedObject private var plan = RoutineStore.shared
    @State private var g: YearGoal
    @State private var target: String
    @State private var at: Date
    @State private var fresh: RoutineExtra?
    @State private var asking = false
    @FocusState private var typing: Bool

    init(_ was: YearGoal? = nil, year: Int, done: @escaping () -> Void) {
        self.was = was
        self.year = year
        self.done = done
        var g = was ?? YearGoal(year: year, text: "")
        if g.many, g.text == "Up by " + g.at || g.text == "In bed by " + g.at { g.text = "" }
        _g = State(initialValue: g)
        _target = State(initialValue: String(g.target))
        _at = State(initialValue: Self.clock(g.at.isEmpty ? "07:00" : g.at))
    }

    private static func clock(_ t: String) -> Date {
        let m = RTime.mins(t) ?? 420
        return Calendar.current.date(bySettingHour: m / 60, minute: m % 60, second: 0, of: Date()) ?? Date()
    }

    private var routine: [YearStore.Source] { YearStore.routine(plan, keep: was?.source ?? "") }
    private var timed: Bool { g.many && (g.source == "up" || g.source == "bed") }
    private var number: Int { Int(target.filter(\.isNumber)) ?? 0 }
    private var words: String {
        let typed = g.text.trimmingCharacters(in: .whitespacesAndNewlines)
        guard typed.isEmpty, g.many, let s = (YearStore.trackers + routine).first(where: { $0.id == g.source }), !s.words.isEmpty else { return typed }
        return s.words + (timed ? " " + RTime.hhmm(rtMinutes(at)) : "")
    }
    private var ready: Bool { !words.isEmpty && (!g.many || (1...366).contains(number)) }

    var body: some View {
        RtForm(title: was == nil ? "What do you want from \(String(year))?" : "Your resolution", button: was == nil ? "Add" : "Save", ready: ready, action: save) {
            TextField(g.many && !g.source.isEmpty && !words.isEmpty ? words : "Gym, read more, launch the shop", text: $g.text, axis: .vertical)
                .font(.title3).lineLimit(1...3).focused($typing).rtCard(22)
            RtPick(options: [(true, "Many days"), (false, "Once")], value: $g.many)
            if g.many { many } else { once; finished }
            if was != nil {
                RtLink(title: "Remove it", tone: Skin.v2 ? Skin.act : .red) { asking = true }
                    .confirmationDialog("Remove this resolution?", isPresented: $asking, titleVisibility: .visible) {
                        Button("Remove", role: .destructive) { if let was { store.remove(was.id) }; done() }
                    } message: { Text("Your day plan stays as it is.") }
            }
        }
    }

    @ViewBuilder private var many: some View {
        VStack(alignment: .leading, spacing: 10) {
            RtHeading(text: "How many days")
            HStack(spacing: 8) {
                TextField("100", text: $target).keyboardType(.numberPad).font(.title3.weight(.semibold).monospacedDigit())
                    .multilineTextAlignment(.center).focused($typing)
                    .frame(width: 92, height: 46)
                    .background(RoundedRectangle(cornerRadius: 15, style: .continuous).fill(RtFill.card))
                    .accessibilityLabel("How many days")
                ForEach([52, 150, 300], id: \.self) { n in
                    RtChip(title: String(n), on: number == n) { target = String(n); typing = false }.environment(\.rtWide, true)
                }
            }
        }
        VStack(alignment: .leading, spacing: 10) {
            RtHeading(text: "Counted by a tracker")
            RtGrid(columns: 3) { ForEach(YearStore.trackers) { chip($0) } }
            if timed { RtRows { RtTimeRow(title: g.source == "up" ? "Up by" : "In bed by", at: $at) } }
        }
        VStack(alignment: .leading, spacing: 10) {
            RtHeading(text: "Or by your routine")
            RtGrid(columns: 2) {
                ForEach(routine) { chip($0) }
                RtChip(title: "New activity", on: false) { typing = false; fresh = activity }
            }
            Text(says).font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
        }
        .sheet(item: $fresh) { x in
            NavigationStack {
                RtExtraEdit(day: RTime.today(), extra: x, fresh: true) {
                    fresh = nil
                    if (plan.settings.extra ?? []).contains(where: { $0.id == x.id && $0.only.isEmpty }) { g.source = "own:" + x.id }
                }
            }
            .presentationDragIndicator(.visible)
        }
    }

    private func chip(_ s: YearStore.Source) -> some View {
        RtChip(title: s.name, on: g.source == s.id) { pick(g.source == s.id ? "" : s.id) }
    }

    private var says: String {
        guard !g.source.isEmpty else { return "Kosmos counts the days by itself. You can pick this later too." }
        var x = g
        x.at = RTime.hhmm(rtMinutes(at))
        return YearStore.says(x)
    }

    private var activity: RoutineExtra {
        let typed = g.text.trimmingCharacters(in: .whitespacesAndNewlines)
        guard let p = Routine.presets.first(where: { typed.localizedCaseInsensitiveContains($0.name) }) else { return RoutineExtra(name: typed, at: "18:00", mins: 30) }
        return RoutineExtra(name: p.name, at: p.at, mins: p.mins)
    }

    private func pick(_ id: String) {
        typing = false
        guard g.source != id else { return }
        g.source = id
        guard id == "up" || id == "bed" else { return }
        let kind = id == "up" ? "wake" : id
        if let b = plan.blocks(RTime.today()).first(where: { $0.kind == kind }) { at = Self.clock(RTime.hhmm(b.start)) }
    }

    private var once: some View {
        let now = RTime.today(), first = Int(now.prefix(4)) == year ? Int(now.dropFirst(5).prefix(2)) ?? 1 : 1
        let from = min(first, g.by)
        return VStack(alignment: .leading, spacing: 10) {
            RtHeading(text: "Done by the end of")
            RtGrid(columns: 4) {
                ForEach(Array(from...12), id: \.self) { m in RtChip(title: YearRule.short(m), on: g.by == m) { g.by = m; typing = false } }
            }
        }
    }

    @ViewBuilder private var finished: some View {
        let start = RTime.date("\(year)-01-01") ?? Date(), today = RTime.date(RTime.today()) ?? Date()
        let end = min(RTime.date("\(year)-12-31") ?? today, today)
        if was != nil, start <= end {
            RtPick(options: [(false, "Still open"), (true, "Done")],
                   value: Binding(get: { !g.done.isEmpty }, set: { g.done = $0 ? RTime.iso.string(from: end) : "" }))
            if !g.done.isEmpty {
                RtRows {
                    DatePicker("Done on", selection: Binding(get: { RTime.date(g.done) ?? end }, set: { g.done = RTime.iso.string(from: $0) }),
                               in: start...end, displayedComponents: .date)
                        .padding(.horizontal, 16).frame(minHeight: 56)
                }
            }
        }
    }

    private func save() {
        g.text = words
        if g.many { g.target = number; g.done = "" } else { g.source = "" }
        g.at = timed ? RTime.hhmm(rtMinutes(at)) : ""
        store.put(g)
        Haptic.tap()
        done()
    }
}

struct YearAimForm: View {
    let day: String
    let yearly: Bool
    let done: () -> Void
    @State private var month: String
    @State private var year: String
    @FocusState private var typing: Bool

    init(_ day: String, yearly: Bool = false, done: @escaping () -> Void) {
        self.day = day
        self.yearly = yearly
        self.done = done
        let aims = YearStore.shared.aims
        _month = State(initialValue: aims[String(day.prefix(7))] ?? "")
        _year = State(initialValue: YearRule.aim(aims, day, yearly: true).text)
    }

    var body: some View {
        RtForm(title: yearly ? "Your goal for \(day.prefix(4))" : "Your goal", button: "Save", action: save) {
            if !yearly { field(YearRule.name(month: day), "None, the year's shows", $month) }
            field(String(day.prefix(4)), YearRule.best, $year)
            Text(yearly ? "It stays at the top of your day. A month can have its own instead." : "One goal stays at the top of your day: the month's if there is one, else the year's.")
                .font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
        }
    }

    private func field(_ name: String, _ hint: String, _ text: Binding<String>) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            RtHeading(text: name)
            TextField(hint, text: text).font(.title3).submitLabel(.done).focused($typing).rtCard(22).accessibilityLabel("Goal for " + name)
        }
    }

    private func save() {
        if !yearly { YearStore.shared.aim(String(day.prefix(7)), month) }
        YearStore.shared.aim(String(day.prefix(4)), year)
        Haptic.tap()
        done()
    }
}
