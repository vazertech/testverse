#if targetEnvironment(simulator)
import SwiftUI

struct TaleShot: View {
    @State private var ready = false
    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Text("Activity").font(.system(size: 26, weight: .semibold)).padding(.horizontal, 20).padding(.top, 8).padding(.bottom, 10)
            if ready { StoryCircles() } else { Color.clear.frame(height: 100) }
            TaleTiles(tiles: [.init(name: "Steps", value: "6,240"), .init(name: "Water", value: "1.5 L")]).padding(.top, 14)
            TaleTitle(text: "Today")
            TaleRow(name: "Lunch", small: "13:30")
            TaleRow(name: "Project A", small: "14:15", last: true)
            Spacer(minLength: 0)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        .background(StoryInk.page)
        .foregroundStyle(StoryInk.ink)
        .task { await run() }
    }

    private func run() async {
        StoryInk.forced = true
        let name = String(Shots.name.dropFirst(4))
        TaleRead.startFull = name.hasSuffix("full")
        Self.fill()
        await StoryDay.shared.readLines()
        StoryDay.shared.make()
        ready = true
        try? await Task.sleep(nanoseconds: 300_000_000)
        guard name != "row" else { return }
        let ends = ["mid", "open", "full", "read"], end = ends.first { name.hasSuffix($0) } ?? ""
        let what = String(name.dropLast(end.count))
        var rings = StoryDay.shared.rings
        rings.append(StoryRing(id: "daily", label: "Daily", icon: "newspaper.fill", tales: Self.hers()))
        rings.append(StoryRing(id: "wait", label: "Reminders", icon: "bell.fill"))
        rings.append(StoryRing(id: "picture", label: "Saved", icon: "photo.fill", tales: [Self.picture()]))
        let at = ["market": "k.markets", "dollar": "k.markets", "share": "k.watch", "news": "k.news", "topic": "k.topics", "money": "k.money", "morning": "k.morning",
                  "workout": "k.workout", "work": "k.work", "pulse": "k.pulse", "hers": "daily", "wait": "wait", "picture": "picture", "side": "k.news", "down": "k.money"][what] ?? "k.markets"
        StoryStage.open(rings, at: at, tale: what == "dollar" ? "k.dollar" : nil, from: CGRect(x: 26, y: 128, width: 60, height: 60))
        try? await Task.sleep(nanoseconds: 1_500_000_000)
        guard let s = StoryStage.now else { return }
        switch end {
        case "mid": s.pose(pull: 0.5)
        case "open", "full": s.pose(pull: 1)
        case "read": s.pose(read: 0.62)
        default: s.pose(pull: what == "side" || what == "down" ? nil : 0, side: what == "side" ? 0.42 : nil, down: what == "down" ? 250 : nil)
        }
    }

    @MainActor static func fill() {
        let box = Markets.shared
        var s = MktSettings(); s.sample = true
        box.settings = s
        box.sample(true)
        func n(_ t: String, _ source: String, _ min: Double, _ m: Mkt, _ sym: [String], _ sector: String?, _ also: [String] = []) -> MktNews {
            MktNews(title: t, source: source, at: Markets.now.addingTimeInterval(-min * 60), link: "https://example.com/\(Int(min))", market: m, kind: .news, symbols: sym, sector: sector, also: also)
        }
        StoryDay.made.news = [
            n("Banks lead a quiet morning as traders wait for the holiday", "Sample Times", 12, .india, [], "Banks", ["Sample Post"]),
            n("Reliance plans a new battery plant and asks for power first", "Sample Post", 38, .india, ["india:RELIANCE", "india:TCS"], "Energy", ["Sample Times", "Sample Wire"]),
            n("Oil slips for a third day and refiners gain", "Sample Wire", 170, .india, [], "Energy"),
            n("Apple opens a second design office", "Sample Wire", 95, .us, ["us:AAPL"], "Technology"),
        ]
        let now = Date()
        StoryTopics.shared.pretend([
            StoryTopics.Item(topic: "Design", title: "A small studio redraws the city's signs", source: "Sample Post", link: "https://example.com/a", at: Markets.now.addingTimeInterval(-7200)),
            StoryTopics.Item(topic: "Design", title: "Why the new maps use fewer colours", source: "Sample Wire", link: "https://example.com/b", at: Markets.now.addingTimeInterval(-9200)),
        ])

        var b = MoneyBook()
        let cal = Calendar.current, start = MoneyMath.monthStart(now), days = cal.component(.day, from: now)
        func pay(_ v: Double, _ day: Int, _ kind: String, _ who: String, income: Bool = false) {
            guard day <= days, let at = cal.date(byAdding: .hour, value: (day - 1) * 24 + 1, to: start), at <= now else { return }
            b.entries.append(MoneyEntry(amount: v, income: income, category: kind, payee: who, at: at))
        }
        pay(90_000, 1, "salary", "Sample Co", income: true)
        pay(18_000, 1, "rent", "Sample Homes")
        for d in stride(from: 1, through: 31, by: 2) { pay(Double(240 + (d * 137) % 900), d, d % 3 == 0 ? "travel" : "food", "Sample Shop \(d)") }
        pay(2_400, 3, "shopping", "Sample Store"); pay(1_150, 6, "bills", "Sample Power")
        b.budget = 45_000
        StoryDay.made.money = b

        let day = Board.dayF, today = day.string(from: now)
        func item(_ k: String, _ t: String, _ state: String, _ n: Int) -> PulseItem { PulseItem(key: k, title: t, state: state, priority: "medium", due: RTime.add(today, n), who: "") }
        var p = PulseStats()
        p.mine = [item("AB-12", "Check the new sign-up page", "in_progress", 0), item("AB-31", "Answer the open questions on the form", "todo", 0), item("CD-7", "Write the release notes", "todo", 1),
                  item("CD-9", "Go through the test list", "todo", 3), item("AB-40", "Plan the next month", "backlog", 11), item("AB-2", "Send the numbers", "in_progress", -2)]
        p.mineTotal = p.mine.count
        p.review = [item("CD-3", "Smaller pictures", "in_review", 2)]; p.reviewTotal = 1
        p.open = p.mine + p.review; p.openTotal = p.open.count
        p.projects = ["AB": "Project A", "CD": "Project B"]
        p.feed = [PulseEvent(who: "Person A", what: "finished", key: "CD-3", title: "Smaller pictures", at: now.addingTimeInterval(-3000))]
        StoryDay.made.pulse = p

        Shots.clean()
        let r = RoutineStore.shared, t = RTime.today()
        for n in 1...7 {
            let d = RTime.add(t, -n)
            if let bed = r.blocks(d).first(where: { $0.id == "bed" }) { r.answer(d, bed, "bed", at: ["01:05", "00:50", "01:30", "00:40", "01:10", "00:55", "01:20"][n - 1]) }
        }
        for n in 0..<7 {
            let d = RTime.add(t, -n)
            if let up = r.blocks(d).first(where: { $0.id == "wake" }) { r.answer(d, up, "up", rating: n == 0 ? 4 : 5, at: ["08:20", "08:35", "08:10", "07:40", "08:50", "08:15", "08:05"][n], asleep: 15) }
        }

        var g = GymSaved()
        g.sessions = [9.0, 7, 5, 2, 0.1].enumerated().map { i, ago -> GymSession in
            let from = now.addingTimeInterval(-ago * 86_400), d = GymPlan.days[i % GymPlan.days.count]
            let ex = d.slots.prefix(6).enumerated().compactMap { k, s -> GymEx? in
                guard let l = GymLibrary.byID[s.lib] else { return nil }
                var e = GymEx(lib: s.lib, name: l.title, part: s.part, sets: (0..<s.sets).map { GymSet(kg: Double(20 + k * 5 + i), reps: s.lo, done: from.addingTimeInterval(Double($0) * 180)) }, rest: s.rest)
                if k == 1 { e.up = 2.5 }
                return e
            }
            var x = GymSession(start: from, parts: ["legs", "chest", "back"], place: "Gym", minutes: 60, intensity: "steady", exercises: ex)
            x.day = d.id; x.end = from.addingTimeInterval(3300)
            return x
        }
        GymBook.shared.pretend(g)
    }

    @MainActor static func hers() -> [Tale] {
        let l: [[String: Any]] = [["id": "s1", "topic": "Cycling", "text": "The long river path opens again on Saturday. It was closed for two months while the bridge was painted. The city also added lamps along the last stretch, so it can be used in the evening.",
          "source": "Sample Post", "time": "2026-12-24 08:10", "link": "https://example.com/c"],
         ["id": "s2", "kicker": "Work, last seven days", "text": "31.5 hours", "values": [5.5, 6, 4, 7, 3, 0, 6], "unit": "h", "labels": ["Fr", "Sa", "Su", "Mo", "Tu", "We", "Th"]]]
        return l.enumerated().compactMap { StoryBridge.hers("daily", "Daily", $0, $1) }
    }
    @MainActor static func picture() -> Tale {
        let size = CGSize(width: 402, height: 874), u = FileManager.default.temporaryDirectory.appendingPathComponent("tale.png")
        let i = UIGraphicsImageRenderer(size: size).image { c in
            let g = CGGradient(colorsSpace: nil, colors: [UIColor(red: 0.98, green: 0.78, blue: 0.55, alpha: 1).cgColor, UIColor(red: 0.2, green: 0.3, blue: 0.42, alpha: 1).cgColor] as CFArray, locations: [0, 1])!
            c.cgContext.drawLinearGradient(g, start: .zero, end: CGPoint(x: 0, y: 874), options: [])
            UIColor(white: 0.12, alpha: 1).setFill()
            UIBezierPath(ovalIn: CGRect(x: -120, y: 640, width: 700, height: 500)).fill()
        }
        try? i.pngData()?.write(to: u)
        return Tale(id: "p1", title: "Saved picture", head: .words(""), page: { _ in AnyView(EmptyView()) }, picture: u, mark: "1")
    }
}
#endif
