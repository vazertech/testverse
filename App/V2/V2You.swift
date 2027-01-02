import SwiftUI

struct V2You: View {
    @ObservedObject private var deadlines = Deadlines.shared
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var here = Here.shared
    @ObservedObject private var places = Places.shared
    @ObservedObject private var gym = GymBook.shared
    @ObservedObject private var tabs = TabState.shared
    @Environment(\.scenePhase) private var phase
    @State private var facts = V2YouFacts()
    @State private var showPlaces = false

    var body: some View {
        screen
            .sheet(isPresented: $showPlaces) { V2YouPlaces() }
            .onAppear {
                here.refresh()
                read()
            }
            .onChange(of: phase) { _, p in if p == .active { read() } }
            .onChange(of: tabs.tab) { _, t in if t == "you" { here.refresh(); read() } }
            .onChange(of: link.today) { _, _ in read() }
    }

    private var screen: some View {
        V2TabPage("you", "You", refresh: { await pull() }) {
            V2TopButton("slider.horizontal.3", "Setup") { link.tab = "setup" }
            if paired { V2TopButton("pencil", "Your page", main: true) { V2Web.open("you") } }
        } banner: {
            banner
        } content: {
            nextStep.padding(.bottom, Live.gap)
            tiles
            V2HighlightsSection()
            yours
            screens
            app
        }
    }

    private var paired: Bool { link.paired || facts.tiles != nil }

    private func read() { facts = V2YouFacts.now() }

    private func pull() async {
        await link.refresh()
        if link.on { await link.loadToday() }
        await deadlines.sync()
        here.refresh()
        read()
    }

    private var next: Deadline? {
        let l: [Deadline] = deadlines.open
        return l.first { $0.left >= 0 } ?? l.last
    }

    @ViewBuilder private var nextStep: some View {
        if let d = next, let s = d.next {
            LiveStep(item: d, step: s, tick: { deadlines.toggleStep(d.id, s.id) }, open: { MooRoute.open("deadlines/" + d.id) })
        }
    }

    @ViewBuilder private var banner: some View {
        if let d = next {
            Button { V2.haptic(); MooRoute.open("deadlines/" + d.id) } label: {
                VStack(spacing: 0) {
                    V2BannerRow(icon: "flag.fill", title: d.title, line: Self.words(d)) {
                        Text(d.leftText).font(.system(size: 17, weight: .semibold)).monospacedDigit().lineLimit(1)
                    }
                    if let part = d.progress ?? d.timeGone {
                        V2Meter(part, on: .white, off: .white.opacity(0.3), height: 5).padding(.horizontal, V2.side).padding(.top, 8)
                    }
                }
                .padding(.bottom, 18)
            }
            .buttonStyle(PressStyle())
        } else {
            V2BannerRow(icon: "flag.fill", title: "No deadline", line: "Give something a date to see it here") {
                V2BannerButton("Add") { MooRoute.open("deadlines/new") }
            }
            .padding(.bottom, 10)
        }
    }

    private static func words(_ d: Deadline) -> String {
        let date: String = V2YouDay.date(d.date, days: d.left)
        let pace: String = pace(d)
        let day: String = date.prefix(1).uppercased() + String(date.dropFirst())
        return pace.isEmpty ? day : day + ". " + pace + "."
    }

    private static func pace(_ d: Deadline) -> String {
        guard let done = d.progress else { return "" }
        if done >= 1 { return "Every sub-task is done" }
        guard d.left >= 0, let gone = d.timeGone else { return "\(d.stepsDone) of \(d.steps.count) sub-tasks done" }
        return ((gone - done) * 100).rounded() <= 0 ? "On pace" : "Behind"
    }

    @ViewBuilder private var tiles: some View {
        let l: [V2Tiles.Tile] = facts.tiles ?? Array(known.prefix(4))
        let even: Int = l.count - l.count % 2
        if even > 0 { V2Tiles(height: 146, tiles: Array(l.prefix(even))) }
        if l.count > even { V2Tiles(columns: 1, height: 146, tiles: Array(l.suffix(1))) }
    }

    private var known: [V2Tiles.Tile] { [screenTime, journalTile, pcTile, placeTile, workoutsTile].compactMap { $0 } }

    private var screenTime: V2Tiles.Tile? {
        let day: String = Board.dayF.string(from: Date())
        let pc: Today? = link.today?.day == day ? link.today : nil
        let others: [Today] = link.laptops.compactMap(\.today).filter { $0.day == day }
        guard let t = Today.joined(pc, others), t.active >= 60 else { return nil }
        return V2Tiles.Tile(label: "Screen time", icon: "clock.fill", value: V2YouDay.span(t.active), art: Self.hours(t), open: { openPC() })
    }

    private static func hours(_ t: Today) -> V2Art? {
        let now: Int = Calendar.current.component(.hour, from: Date())
        var by: [Int: Double] = [:]
        for h in t.hours ?? [] { by[h.hour, default: 0] += h.active }
        guard let first = by.filter({ $0.value > 0 }).keys.min(), first <= now else { return nil }
        let from: Int = max(0, min(first, now - 5))
        let l: [Double] = (from...now).map { by[$0] ?? 0 }
        return .bars(l, lit: l.count - 1)
    }

    private var journalTile: V2Tiles.Tile? {
        guard paired, facts.streak > 0 else { return nil }
        return V2Tiles.Tile(label: "Journal", icon: "book.fill", value: facts.streakText, unit: facts.streak == 1 ? "day" : "days in a row",
                            art: .steps(min(7, facts.streak), of: 7), open: { V2Web.open("you", "journal") })
    }

    private var pcTile: V2Tiles.Tile? {
        guard link.paired else { return nil }
        var unit = ""
        var art: V2Art?
        if link.on, let t = link.today, t.day == Board.dayF.string(from: Date()) {
            if let from = t.first { unit = "since " + from }
            let all: Double = t.active + t.away
            if all > 0 { art = .part(t.active / all) }
        } else if !link.on, let seen = link.status?.last_seen, let now = link.relayNow {
            unit = MooLink.ago((now - seen) / 1000)
        }
        return V2Tiles.Tile(label: "PC", icon: "desktopcomputer", value: pcState, unit: unit, art: art, open: { openPC() })
    }

    private var pcState: String {
        guard link.status != nil else { return link.paired ? "Checking" : "Not paired" }
        if link.on { return "Awake" }
        return link.view.note.hasPrefix("The desk phone pressed a key") ? "Off" : "Asleep"
    }

    private var placeTile: V2Tiles.Tile? {
        guard places.permission == "ok", let s = here.spot else { return nil }
        let p: Places.Place? = here.place(at: s.coord)
        let name: String = p?.name ?? s.area
        guard !name.isEmpty else { return nil }
        let since: Date? = p.flatMap { UserDefaults.standard.object(forKey: "moo.place.since." + $0.id) as? Date }
        return V2Tiles.Tile(label: "Place", icon: Places.icon(p?.kindID ?? "other"), value: name, unit: since.map { "since " + V2YouDay.since($0) } ?? "",
                            open: { MooRoute.open("here") })
    }

    private var workoutsTile: V2Tiles.Tile? {
        guard !gym.workoutDays.isEmpty else { return nil }
        let week: [V2Mark] = gym.thisWeek.map { $0.on ? .done : $0.today ? .today : .none }
        return V2Tiles.Tile(label: "Workouts", icon: "dumbbell.fill", value: "\(gym.weekCount)", unit: "of \(gym.perWeek) this week", art: .week(week),
                            open: { GymStart.openGymPage() })
    }

    private func openPC() { TabState.shared.select("pc") }

    private var yours: some View {
        V2Section("Yours") {
            V2Row("Deadlines", lead: .icon("flag.fill"), value: deadlines.open.isEmpty ? "" : "\(deadlines.open.count) open", action: { MooRoute.open("deadlines") })
            if paired { hers }
            if let s = facts.slept { V2Row("Sleep", lead: .icon("moon.fill"), value: s, action: { MooRoute.open("tools/sleep") }) }
            totals
            V2Row("Body and goals", lead: .icon("figure"), action: { MooRoute.open("body") })
            V2Row("Saved reels", lead: .icon("play.rectangle.fill"), action: { MooRoute.open("reels") })
            V2Row("Places", sub: placeNames, lead: .icon("mappin.and.ellipse"), last: true, action: { showPlaces = true })
        }
    }

    @ViewBuilder private var hers: some View {
        V2Row("Journal", lead: .icon("book.fill"), value: facts.streak > 1 ? facts.streakText + " days in a row" : "", action: { V2Web.open("you", "journal") })
        V2Row("Memory", sub: "What she remembers", lead: .icon("brain"), action: { V2Web.open("you", "remembers") })
    }

    @ViewBuilder private var totals: some View {
        if facts.workouts > 0 {
            V2Row("Workouts", sub: facts.workoutsSince, lead: .icon("dumbbell.fill"), value: "\(facts.workouts)", action: { GymStart.openGymPage() })
        }
        if let n = facts.workDone {
            V2Row("Work items", sub: facts.workOpen.map { "\($0) open" } ?? "", lead: .icon("checkmark.square.fill"), value: "\(n) done",
                  action: { MooRoute.open(link.paired ? "pulse/work" : "updates") })
        }
        if facts.screen >= 3600 {
            V2Row("Screen time", sub: facts.screenSince, lead: .icon("clock.fill"), value: "\(Int(facts.screen / 3600)) h", action: { openPC() })
        }
    }

    private var placeNames: String {
        let l: [String] = places.places.map(\.name)
        if l.isEmpty { return "Gym, office, home: say where they are" }
        return l.prefix(3).joined(separator: ", ") + (l.count > 3 ? " and \(l.count - 3) more" : "")
    }

    @ViewBuilder private var screens: some View {
        if paired {
            V2Section("Screens") {
                V2Row("Your PC", lead: .icon("desktopcomputer"), value: facts.tiles == nil ? pcState : "Awake", last: link.laptops.isEmpty, action: { openPC() })
                ForEach(link.laptops) { l in
                    V2Row(l.name, sub: laptopWords(l), lead: .icon("laptopcomputer"), last: l.id == link.laptops.last?.id, action: { openPC() })
                }
            }
        }
    }

    private func laptopWords(_ l: Laptop) -> String {
        guard let t = l.today, let at = t.last else { return "No day from it yet" }
        let day: String = V2YouDay.name(t.day)
        return "Last seen " + (day.isEmpty ? "" : day + " ") + at
    }

    private var app: some View {
        V2Section("App") {
            V2Row("Tools", sub: "\(ToolList.all.count) small helpers", lead: .icon("wrench.adjustable.fill"), action: { MooRoute.open("tools") })
            V2Row("Widgets", sub: "For your Home Screen", lead: .icon("square.grid.2x2.fill"), action: { MooRoute.open("widgets") })
            V2Row("Setup", sub: "Look, keys, permissions", lead: .icon("slider.horizontal.3"), last: !paired, action: { link.tab = "setup" })
            if paired { herPages }
        }
    }

    @ViewBuilder private var herPages: some View {
        V2Row("Moo's settings", sub: "Her voice, notifications, connections", lead: .icon("gearshape.fill"), action: { V2Web.open("you", "settings") })
        V2Row("Profile and everything else", sub: "Your picture, quotes, today's word", lead: .icon("person.fill"), last: true, action: { V2Web.open("you") }, trailing: {
            HStack(spacing: 10) {
                if let me = tabs.me {
                    Image(uiImage: me).resizable().scaledToFill().frame(width: 30, height: 30).clipShape(Circle()).accessibilityHidden(true)
                }
                V2Go()
            }
        })
    }
}

struct V2YouFacts {
    var streak = 0
    var streakMore = false
    var slept: String?
    var workouts = 0
    var workoutsSince = ""
    var workDone: Int?
    var workOpen: Int?
    var screen: Double = 0
    var screenSince = ""
    var tiles: [V2Tiles.Tile]?

    static var made: V2YouFacts?

    var streakText: String { "\(streak)" + (streakMore ? "+" : "") }

    init() {}

    @MainActor static func now() -> V2YouFacts {
        if let made { return made }
        var f = V2YouFacts()
        (f.streak, f.streakMore) = journal()
        if let s = HealthLog.sleepToday { f.slept = V2YouDay.span(s.hours * 3600) + " last night" }
        let all: [String: Any] = YouTotals.forPage
        let gym: [String] = all["gym"] as? [String] ?? []
        f.workouts = gym.count
        if let first = gym.first { f.workoutsSince = "Since " + V2YouDay.long(first) }
        let pulse: [String: Any] = all["pulse"] as? [String: Any] ?? [:]
        f.workDone = pulse["done"] as? Int
        f.workOpen = pulse["open"] as? Int
        let screen: [String: Any] = all["screen"] as? [String: Any] ?? [:]
        f.screen = screen["sec"] as? Double ?? 0
        if let first = screen["since"] as? String, !first.isEmpty { f.screenSince = "Since " + V2YouDay.long(first) }
        return f
    }

    private static func journal() -> (Int, Bool) {
        let today: String = LifeDay.key()
        let yesterday: String = RTime.add(today, -1)
        var days: Set<String> = []
        var whole = false
        if let (d, at) = ApiCache.get("/api/journal/timeline"), LifeDay.key(at) >= yesterday,
           let j = try? JSONSerialization.jsonObject(with: d) as? [String: Any], let counts = j["counts"] as? [[Any]] {
            whole = true
            for c in counts {
                if let day = c.first as? String, c.count > 1, ((c[1] as? NSNumber)?.intValue ?? 0) > 0 { days.insert(day) }
            }
        }
        if let (d, at) = ApiCache.get("/api/journal"), LifeDay.key(at) >= yesterday,
           let j = try? JSONSerialization.jsonObject(with: d) as? [String: Any], let l = j["days"] as? [[String: Any]] {
            for x in l {
                let own: [[String: Any]] = (x["entries"] as? [[String: Any]] ?? []).filter { ($0["kind"] as? String) != "pc" }
                if let day = x["day"] as? String, !own.isEmpty { days.insert(day) }
            }
        }
        var day: String = days.contains(today) ? today : yesterday
        var n = 0
        while days.contains(day) {
            n += 1
            day = RTime.add(day, -1)
        }
        return (n, !whole && n > 0 && n == days.count && n > 6)
    }
}

private enum V2YouDay {
    private static func form(_ s: String) -> DateFormatter {
        let f = DateFormatter()
        f.dateFormat = s
        return f
    }
    private static let clockF = form("HH:mm")
    private static let weekF = form("EEEE")
    private static let shortF = form("EEE")
    private static let dayF = form("d MMM")
    private static let yearF = form("d MMM yyyy")

    private static func short(_ d: Date) -> String {
        (Calendar.current.isDate(d, equalTo: Date(), toGranularity: .year) ? dayF : yearF).string(from: d)
    }

    static func date(_ d: Date, days: Int) -> String { days < 7 ? weekF.string(from: d) : short(d) }

    static func since(_ d: Date) -> String {
        let cal = Calendar.current
        if cal.isDateInToday(d) { return clockF.string(from: d) }
        if cal.isDateInYesterday(d) { return "yesterday" }
        let n: Int = cal.dateComponents([.day], from: d, to: Date()).day ?? 99
        return n < 6 ? shortF.string(from: d) : short(d)
    }

    static func name(_ day: String) -> String {
        guard let d = Deadline.dayF.date(from: day) else { return "" }
        if Calendar.current.isDateInToday(d) { return "" }
        return Calendar.current.isDateInYesterday(d) ? "yesterday" : "on " + short(d)
    }

    static func long(_ day: String) -> String { Deadline.dayF.date(from: day).map { short($0) } ?? day }

    static func span(_ seconds: Double) -> String {
        let m = Int((seconds / 60).rounded())
        if m < 60 { return "\(m) min" }
        return m % 60 == 0 ? "\(m / 60) h" : String(format: "%d h %02d", m / 60, m % 60)
    }
}

private struct V2YouPlaces: View {
    @ObservedObject private var places = Places.shared
    @Environment(\.dismiss) private var dismiss
    @State private var picking = false
    @State private var editing: Places.Place?

    var body: some View {
        NavigationStack {
            page
                .navigationDestination(item: $editing) { p in
                    PlaceForm(place: p).toolbar(.visible, for: .navigationBar).environment(\.topKind, .opened)
                }
        }
        .sheet(isPresented: $picking) { PlacePicker() }
    }

    private var page: some View {
        V2OpenedPage("Places", backIcon: "xmark", back: { dismiss() }, trailing: {
            V2TopButton("plus", "Add a place") { picking = true }
        }, content: {
            if places.places.isEmpty {
                V2Empty(title: "No places yet", text: "Save the gym, the office and home. Coming and going then writes itself into your journal.",
                        button: "Add a place") { picking = true }
            }
            ForEach(places.places) { p in
                V2Row(p.name, sub: kind(p), lead: .icon(Places.icon(p.kindID)), last: p.id == places.places.last?.id, action: { editing = p })
                    .contextMenu {
                        Button(role: .destructive) { places.remove(p) } label: { Label("Remove", systemImage: "trash") }
                    }
            }
            Text(places.status).font(.system(size: 14)).foregroundStyle(Skin.mut).fixedSize(horizontal: false, vertical: true).id(places.auth)
                .padding(.horizontal, V2.side)
                .padding(.top, 16)
        })
    }

    private func kind(_ p: Places.Place) -> String {
        let name: String = Places.kinds.first { $0.id == p.kindID }?.label ?? ""
        return name.lowercased() == p.name.lowercased() ? "" : name
    }
}
