import SwiftUI

enum MarketsStory {
    static let id = "markets"
    private static let seenKey = "markets.story.seen"

    @MainActor static var fresh: Bool { UserDefaults.standard.string(forKey: seenKey) != MktClock.key(Markets.now, .india) }
    @MainActor static func seen() { UserDefaults.standard.set(MktClock.key(Markets.now, .india), forKey: seenKey) }

    @MainActor static func make(_ box: Markets = .shared) -> Story? {
        let now = Markets.now
        var slides: [StorySlide] = []
        for m in Mkt.allCases { if let s = prices(box, m, now) { slides.append(s) } }
        for m in Mkt.allCases { if let s = news(box, m, now) { slides.append(s) } }
        if let s = issues(box, now) { slides.append(s) }
        if let s = results(box, now) { slides.append(s) }
        if let s = rates(box) { slides.append(s) }
        if let s = paper(box) { slides.append(s) }
        guard !slides.isEmpty else { return nil }
        return Story(id: id, title: "Markets", icon: "chart.line.uptrend.xyaxis",
                     colors: [Color(red: 0.06, green: 0.49, blue: 0.35), Color(red: 0.16, green: 0.76, blue: 0.53)],
                     slides: slides, at: now, look: .night, art: .stairs)
    }

    @MainActor private static func prices(_ box: Markets, _ m: Mkt, _ now: Date) -> StorySlide? {
        guard !box.settings.sample || MktMade.shot else { return nil }
        let main = Markets.main(m)
        var all: [MktItem] = [main]
        for i in MktCompanies.start where i.market == m && i.id != main.id && i.kind != .share { all.append(i) }
        for i in box.settings.watch where i.market == m && !all.contains(where: { $0.id == i.id }) { all.append(i) }
        var rows: [StoryRow] = []
        for i in all {
            guard rows.count < 6, let q = box.quote(i), let p = q.percent else { continue }
            rows.append(StoryRow(key: "\(MktSay.change(p))", title: i.name, note: "\(MktSay.price(q.price, m)) · \(q.stamp.words(now: now, m, .shares))", hot: p < 0))
        }
        guard let first = rows.first else { return nil }
        return .list(kicker: "\(m.name) markets", title: "\(first.title) \(first.key)", rows: rows)
    }

    @MainActor private static func news(_ box: Markets, _ m: Mkt, _ now: Date) -> StorySlide? {
        let top = MktNewsRead.top(box.news, m, now: now, most: 4, mine: Set(box.settings.watch.map(\.id)))
        guard !top.isEmpty else { return nil }
        var rows: [StoryRow] = []
        for n in top { rows.append(StoryRow(key: n.source, title: n.title, note: MktWhen.ago(n.at, dayOnly: n.dayOnly))) }
        return .list(kicker: "News", title: "\(m.name) today", rows: rows)
    }

    @MainActor private static func issues(_ box: Markets, _ now: Date) -> StorySlide? {
        let open = box.ipos.filter { $0.state == .open }, next = box.ipos.filter { $0.state == .upcoming }
        guard !open.isEmpty || !next.isEmpty else { return nil }
        var rows: [StoryRow] = []
        for i in (open + next).prefix(5) {
            var note = i.board.word
            if i.state == .open, let c = i.closes { note += " · closes \(MktWhen.day(c, i.market))" }
            if i.state == .upcoming, let o = i.opens { note += " · opens \(MktWhen.day(o, i.market))" }
            rows.append(StoryRow(key: i.state.word, title: i.name, note: note))
        }
        return .list(kicker: "New issues", title: open.isEmpty ? "None open today" : open.count == 1 ? "One open now" : "\(open.count) open now", rows: rows)
    }

    @MainActor private static func results(_ box: Markets, _ now: Date) -> StorySlide? {
        var rows: [StoryRow] = []
        for r in box.reports.sorted(by: { $0.day < $1.day }) where r.day >= MktClock.key(now, r.market) && rows.count < 5 {
            let name = MktCompanies.find(r.market, r.ticker)?.name ?? r.ticker
            rows.append(StoryRow(key: MktWhen.day(r.day, r.market), title: name, note: r.market.name))
        }
        return rows.isEmpty ? nil : .list(kicker: "Results", title: "Next to report", rows: rows)
    }

    @MainActor private static func rates(_ box: Markets) -> StorySlide? {
        var rows: [StoryRow] = []
        for id in ["fx.usdinr", "in.call", "in.t91", "us.sofr", "us.10yr"] {
            guard let r = box.rates.newest[id] else { continue }
            rows.append(StoryRow(key: r.text, title: r.name, note: "\(MktWhen.day(r.day, r.market)) · \(r.source)"))
        }
        return rows.isEmpty ? nil : .list(kicker: "Money markets", title: "Dollar and short rates", rows: rows)
    }

    @MainActor private static func paper(_ box: Markets) -> StorySlide? {
        guard !box.settings.sample || MktMade.shot else { return nil }
        var rows: [StoryRow] = []
        for p in box.settings.plans where p.on && rows.count < 5 {
            guard let run = box.runs[p.id], let s = p.stats(run, .live) else { continue }
            rows.append(StoryRow(key: "\(MktSay.change(s.gain))", title: p.rule.name, note: "\(s.trades) trades since it was saved · dummy money", hot: s.gain < 0))
        }
        return rows.isEmpty ? nil : .list(kicker: "Paper money", title: "Your rules since you saved them", rows: rows)
    }

    @MainActor static func show() {
        guard let s = make() else { return }
        PulseStore.shared.story = StoryOpen(stories: [s], at: 0, start: 0)
        PulseStore.shared.seen(id)
    }
    @MainActor static func enter() {
        Task {
            try? await Task.sleep(nanoseconds: 350_000_000)
            MooRoute.open("money/markets")
        }
    }

    @MainActor private static var last = Date.distantPast
    @MainActor static func wake() {
        guard !MktMade.shot, Date().timeIntervalSince(last) > 60 else { return }
        last = Date()
        Task {
            await Markets.shared.refreshAll()
            await Markets.shared.refreshPrices()
            PulseStore.shared.push()
        }
    }
}

struct MarketsDoor: ViewModifier {
    @ObservedObject private var box = Markets.shared
    func body(content: Content) -> some View {
        content.navigationDestination(isPresented: $box.wanted) { MarketsHome() }
    }
}
