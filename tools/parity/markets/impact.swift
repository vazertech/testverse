import Foundation

func checkImpact() {
    let us = Markets_item("AAPL", .us), ind = Markets_item("TCS", .india)
    func at(_ k: String, _ min: Int, _ m: Mkt) -> Date { MktClock.date(k, min, m)! }
    func ev(_ i: MktItem, _ k: String, _ min: Int?, _ when: String? = nil) -> MktEvent {
        MktEvent(kind: .news, item: i, title: "t", source: "s", at: min.map { at(k, $0, i.market) }, day: k, when: when)
    }
    ok("before the open: the same day", ev(us, "2026-12-22", 480).first?.day == "2026-12-22")
    ok("during the day: the same day", ev(us, "2026-12-22", 700).first?.day == "2026-12-22")
    ok("after the close: the next day", ev(us, "2026-12-22", 965).first?.day == "2026-12-23")
    ok("after an early close, a holiday and a weekend", ev(us, "2026-12-24", 800).first?.day == "2026-12-28", ev(us, "2026-12-24", 800).first?.day ?? "nil")
    ok("on a holiday", ev(us, "2026-12-25", 600).first?.day == "2026-12-28")
    ok("on a Saturday, India", ev(ind, "2026-12-19", 600).first?.day == "2026-12-21")
    ok("India after 15:30", ev(ind, "2026-12-22", 931).first?.day == "2026-12-23")
    ok("results after the close", ev(us, "2026-12-22", nil, "after the close").first?.day == "2026-12-23")
    ok("results before the open are certain", ev(us, "2026-12-22", nil, "before the open").first.map { $0.day == "2026-12-22" && $0.sure } == true)
    ok("no hour: not certain", ev(us, "2026-12-22", nil).first.map { $0.day == "2026-12-22" && !$0.sure } == true)
    ok("past the holiday book: nothing", ev(us, "2031-03-03", 600).first == nil)

    var c = [100.0], x = [100.0]
    for k in 1...100 { c.append(c[k - 1] * (k % 2 == 0 ? 0.99 : 1.01)); x.append(x[k - 1] * (k % 2 == 0 ? 0.995 : 1.005)) }
    c.append(c[100] * 1.10); x.append(x[100] * 1.01)
    for k in 1...25 { c.append(c[101] * (1 + Double(k) / 100)); x.append(x[101]) }
    let ses = days(c.count, from: "2026-03-02", .us), d = ses.map { MktClock.key($0.open, .us) }
    func make(_ v: [Double]) -> [MktBar] {
        v.indices.map { (k: Int) -> MktBar in MktBar(start: ses[k].open, end: ses[k].close, open: v[k], high: v[k] * 1.01, low: v[k] * 0.99, close: v[k], volume: k == 101 ? 500 : 100) }
    }
    let b = make(c), i = make(x), late = at("2027-06-01", 600, .us)
    let r = MktImpact.on(d[101], .us, bars: b, index: i, now: late)
    near("the day's move", r?.move, 10)
    near("the index", r?.index, 1)
    near("it moves twice as much as the index", r?.beta, 2, 0.01)
    near("left over", r?.left, 8, 0.02)
    near("an ordinary day", r?.ordinary, 1.0084, 0.002)
    near("ordinary days", r?.days, 7.93, 0.05)
    near("volume", r?.volume, 5)
    ok("really big", r?.size == .big)
    near("a day later", r?.after[1], 1); near("five later", r?.after[5], 5); near("twenty later", r?.after[20], 20)
    ok("it went on", r?.wentOn(5) == true && r?.wentOn(20) == true)

    let wild: [MktBar] = b.enumerated().map { (k: Int, y: MktBar) -> MktBar in k <= 101 ? y : MktBar(start: y.start, end: y.end, open: 9, high: 9, low: 9, close: 9, volume: 9) }
    var w = MktImpact.on(d[101], .us, bars: wild, index: i, now: late); w?.after = [:]
    var q = r; q?.after = [:]
    ok("later prices change nothing", w == q)
    let evening = b[101].end
    let e = MktImpact.on(d[101], .us, bars: b, index: i, now: evening)
    ok("that evening: nothing followed yet", e?.after.isEmpty == true && e?.days == r?.days)
    ok("six days later: 1 and 5, not 20", MktImpact.on(d[101], .us, bars: b, index: i, now: b[107].end)?.after.keys.sorted() == [1, 5])
    var big = b; big[101].close *= 2
    ok("the day is not in its own ordinary day", MktImpact.on(d[101], .us, bars: big, index: i, now: late)?.ordinary == r?.ordinary)

    let noon = b[101].start.addingTimeInterval(7200)
    ok("the day runs, no price", MktImpact.on(d[101], .us, bars: b, index: i, now: noon) == nil)
    let run = MktImpact.on(d[101], .us, bars: b, index: i, now: noon, price: c[100] * 1.05, indexPrice: x[100])
    ok("so far", run?.running == true && run?.volume == nil && run?.after.isEmpty == true)
    near("so far, move", run?.move, 5); near("so far, days", run?.days, 4.96, 0.05)
    ok("an unknown past", MktImpact.on(d[30], .us, bars: b, index: i, now: late)?.size == .unknown)
    ok("no such day", MktImpact.on("2020-01-02", .us, bars: b, index: i, now: late) == nil)
    let sizes: [(Double, MktImpact.Size)] = [(3.0, .big), (-3.2, .big), (2.0, .clear), (-2.9, .clear), (1.9, .small)]
    ok("sizes", sizes.allSatisfy { t in var z = r!; z.days = t.0; return z.size == t.1 })
    ok("words", r?.words.contains("rose 10.0%") == true && r?.words.contains("ordinary days") == true, r?.words ?? "nil")

    func one(_ mv: Double, _ five: Double?) -> MktImpact { var z = MktImpact(day: "2026-01-01", sure: true, before: 100, close: 100 + mv, move: mv, left: mv); if let five { z.after[5] = five }; return z }
    let p = MktPast.of([one(4, 1), one(-2, 1), one(6, 2), one(-8, -1)])
    ok("four of them", p.count == 4 && p.up == 2 && !p.enough && p.on5 == (3, 4) && p.on20 == (0, 0))
    near("average", p.average, 0); near("typical size", p.typical, 5)
    ok("too few to say", MktPast.share(p.on5) == "Too few to say" && MktPast.share((6, 9)) == "6 of 9")

    let sat = "2026-04-18", mon = "2026-04-20"
    ok("a paper of a Saturday", MktImpact.around(sat, .us, bars: b, index: i, now: late)?.day == mon && MktImpact.around(mon, .us, bars: b, index: i, now: late)?.day == mon)
    ok("before the first price", MktImpact.around("2025-01-15", .us, bars: b, index: i, now: late) == nil)

    let told = MktEvents.tell([(ev(us, d[101], 600), r!), (ev(us, d[101], 700), r!)], told: [], now: b[101].end)
    ok("one note per share and day", told.count == 1 && told.first?.key == "us:AAPL|" + d[101], told.map(\.key))
    ok("never twice", MktEvents.tell([(ev(us, d[101], 600), r!)], told: ["us:AAPL|" + d[101]], now: b[101].end).isEmpty)
    ok("nothing old", MktEvents.tell([(ev(us, d[101], 600), r!)], told: [], now: b[105].end).isEmpty)
    var calm = r!; calm.days = 2.9
    ok("only the really big ones", MktEvents.tell([(ev(us, d[101], 600), calm)], told: [], now: b[101].end).isEmpty)

    let now = at("2026-12-23", 1000, .us)
    func news(_ s: [String], _ l: String, _ k: MktNews.Kind = .news, _ day: String = "2026-12-22") -> MktNews { MktNews(title: "h", source: "s", at: at(day, 600, .us), link: l, market: .us, kind: k, symbols: s) }
    let made = MktEvents.of(news: [news(["us:AAPL"], "a"), news(["us:AAPL"], "a"), news(["us:AAPL", "us:MSFT", "us:NVDA"], "b"), news([], "c"), news(["us:AAPL"], "d", .ipo), news(["us:ZZZZ"], "e"), news(["us:AAPL"], "f", .filing), news(["us:AAPL"], "g", .news, "2026-09-01")],
                            reports: [MktReport(symbol: "us:AAPL", day: "2026-12-21", source: "s"), MktReport(symbol: "us:AAPL", day: "2027-01-28", source: "s")], now: now) { $0 == "us:AAPL" ? us : nil }
    ok("one each, no market-wide, unknown, old or future ones", made.map(\.kind) == [.news, .filing, .results], made.map(\.id))

    let jump = MktSeries.make(.jump, 20, b, .us), busy = MktSeries.make(.busy, 20, b, .us)
    near("jump", jump[101], 10 / 1.025978, 0.02); near("busy", busy[101], 5)
    ok("nothing before there are enough days", jump[20] == nil && jump[21] != nil && busy[19] == nil && busy[20] != nil)
    ok("the terms do not look ahead", MktSeries.make(.jump, 20, wild, .us)[...101] == jump[...101] && MktSeries.make(.busy, 20, wild, .us)[...101] == busy[...101])
    let rule = MktStart.named("bignews")!.rule(.us)
    ok("big news days in words", rule.words.buy == ["Day's move above 3 ordinary days", "Volume above 2 times its 20-day usual"], rule.words.buy)
    var solo = rule; solo.symbols = ["A"]
    let run2 = MktEngine.run(solo, bars: ["A": b], index: i, costs: MktCosts(), cash: 100_000, from: b[60].start, now: late)
    ok("bought the morning after the big day, once", run2.trades.count == 1 && run2.trades.first?.inAt == b[102].start, run2.trades.count)
}
func Markets_item(_ s: String, _ m: Mkt) -> MktItem { MktCompanies.find(m, s).map(MktCompanies.item)! }
