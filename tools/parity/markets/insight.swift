import Foundation

func checkInsight() {
    func item(_ s: String, _ m: Mkt = .us, _ k: MktItem.Kind = .share, name: String? = nil, sector: String? = nil) -> MktItem {
        MktItem(market: m, kind: k, symbol: s, name: name ?? s, exchange: "X", key: s, sector: sector)
    }
    func book(_ y: [MktBookLine: [Double]]) -> MktBooks {
        var b = MktBooks(item: "x", source: "Hand")
        for (l, v) in y { b.years[l.rawValue] = v.enumerated().map { MktBookPoint(end: "\(2025 - v.count + 1 + $0.offset)-12-31", value: $0.element, days: l.still ? 0 : 365, filed: nil) } }
        return b
    }
    func trait(_ i: MktItem, price: Double = 100, year: Double? = 0, top: Double? = -12, long: Double? = 0, swing: Double? = 30, rsi: Double? = 50) -> MktTraits {
        MktTraits(item: i, price: price, day: 0, week: 0, month: 0, quarter: 0, year: year, top: top, low: 10, rsi: rsi, fifty: 0, long: long, swing: swing, busy: 1)
    }
    func side(_ n: MktInsight, _ id: String) -> MktWhy.Side? { n.points.first { $0.id == id }?.side }

    ok("years: 10 times profit, no growth", MktReason.years(pe: 10, growth: 0) == 10)
    ok("years: 24.6 times profit at 15%", MktReason.years(pe: 24.6, growth: 15) == 11, MktReason.years(pe: 24.6, growth: 15) as Any)
    ok("years: never at a shrinking profit", MktReason.years(pe: 40, growth: -10) == nil && MktReason.years(pe: -5, growth: 10) == nil)
    let line = [100.0, 110, 121, 133.1].enumerated().map { MktBookPoint(end: "202\($0.offset)-12-31", value: $0.element, days: 365, filed: nil) }
    near("pace: 10% a year", MktReason.pace(line, 3), 10, 1e-6)
    ok("pace: too short", MktReason.pace(line, 4) == nil)
    ok("numbers as sources write them", MktReason.number("1,204.5") == 1204.5 && MktReason.number("26%") == 26 && MktReason.number("\(MktSay.minus)3.1") == -3.1 && MktReason.number("-") == nil && MktReason.number(nil) == nil)
    for (r, names) in [(MktReason.Ratio.pe, ["Price to earnings", "P/E", "PE", "PE ratio"]), (.pb, ["Price to book", "P/B ratio"]), (.roe, ["Return on equity", "ROE"]), (.debt, ["Debt to equity", "D/E", "Debt/Equity"])] {
        for n in names { ok("ratio \(n)", MktReason.Ratio.allCases.filter { $0.fits(n) } == [r], n) }
    }
    near("ratio with its industry", MktReason.ratio(.pe, MktMade.ratios)?.sector, 27.1)

    let index = trait(item("SPY", .us, .index, name: "S&P 500"), year: 10)
    let fine = item("FINE")
    let healthy = book([.sales: [100, 115, 135, 162], .profit: [15, 19, 24, 31], .cashIn: [18, 22, 27, 35], .equity: [80, 95, 110, 130], .debt: [20, 20, 20, 20], .perShare: [1.5, 1.9, 2.4, 3.1], .shares: [10, 10, 9.9, 9.6]])
    let a = MktInsight.share(fine, traits: trait(fine, price: 40, year: 28, top: -3, long: 12, swing: 18), index: index, books: healthy)
    ok("healthy: more for it", a.lean == .good, (a.count, a.headline))
    for id in ["sales", "profit", "cash", "debt", "equity", "price", "ahead", "swing", "count", "rise"] { ok("healthy: \(id)", side(a, id) == .good, side(a, id) as Any) }
    ok("healthy: nothing missing", a.missing.isEmpty, a.missing)
    ok("healthy: growth 20%", a.facts.first { $0.name == "Sales growth" }?.value == "+20%", a.facts.first as Any)
    ok("lead: both sides or one", a.lead.hasPrefix("For it: "))

    let weak = item("WEAK")
    let poor = book([.sales: [200, 190, 180, 160], .profit: [20, 12, 6, -9], .cashIn: [15, 5, 2, -14], .equity: [90, 90, 80, 60], .debt: [90, 100, 110, 130], .perShare: [2, 1.2, 0.6, -0.9], .shares: [10, 11, 12, 14]])
    let z = MktInsight.share(weak, traits: trait(weak, price: 40, year: -35, top: -55, long: -22, swing: 70), index: index, books: poor)
    ok("weak: more against it", z.lean == .bad && z.good.isEmpty, (z.count, z.good.map(\.id)))
    for id in ["sales", "profit", "cash", "debt", "count", "ahead", "fall", "swing"] { ok("weak: \(id)", side(z, id) == .bad, side(z, id) as Any) }
    ok("a loss is known, not missing", !z.missing.contains("Profit growth"), z.missing)
    ok("no price in years of profit after a loss", side(z, "price") == nil && side(z, "pays") == nil)
    ok("heaviest first", z.bad.map(\.weight) == z.bad.map(\.weight).sorted(by: >))

    let back = MktInsight.share(fine, traits: nil, index: nil, books: book([.sales: [90, 100], .profit: [-5, 8]]))
    ok("from loss to profit", side(back, "profit") == .good && !back.missing.contains("Profit growth"))
    let paper = MktInsight.share(fine, traits: nil, index: nil, books: book([.sales: [90, 100], .profit: [9, 10], .cashIn: [9, 4]]))
    ok("profit that is not cash", side(paper, "cash") == .bad)
    let bank = MktInsight.share(item("BANK", sector: "Banks"), traits: nil, index: nil, books: poor)
    ok("a bank's loans are its business", side(bank, "debt") == nil && side(bank, "cash") == nil && !bank.missing.contains("Debt"))

    let tcs = item("TCS", .india), dear: [(name: String, own: String, sector: String?)] = [("P/E", "48", "30"), ("ROE", "6%", "15%")]
    let d = MktInsight.share(tcs, traits: nil, index: nil, books: nil, ratios: dear)
    ok("dearer than its industry", side(d, "price") == .bad && d.points.first { $0.id == "price" }?.title == "It costs 60% more than its industry", d.points.map(\.title))
    ok("a low return", side(d, "equity") == .bad)
    let c = MktInsight.share(tcs, traits: nil, index: nil, books: nil, ratios: [("P/E", "18", "30")])
    ok("cheaper than its industry", side(c, "price") == .good)
    let own = MktInsight.share(tcs, traits: nil, index: nil, books: nil, owners: [MktOwner(name: "Founders and their group", part: 48, before: 52, day: "Sep 2026"), MktOwner(name: "Mutual funds", part: 9.1, before: 9, day: "Sep 2026")])
    ok("founders sold", side(own, "own.Founders and their group") == .bad)
    ok("a tenth of a percent is no reason", own.points.count == 1, own.points.map(\.title))

    let none = MktInsight.share(fine, traits: nil, index: nil, books: nil)
    ok("nothing known, nothing said", none.points.isEmpty && none.lean == .few && none.known == 0 && none.asked >= 8 && none.lead.isEmpty, (none.asked, none.missing))
    let one = MktInsight.share(fine, traits: trait(fine, swing: 60), index: index, books: nil)
    ok("one reason is not a verdict", one.lean == .few, one.count)
    ok("the index is not measured against itself", side(MktInsight.fund(index.item, traits: index, index: index, worth: nil), "ahead") == nil)

    for (s, n, m, k) in [("SPY", "SPDR S&P 500", Mkt.us, MktBasket.broad), ("NIFTYBEES", "Nippon Nifty 50", .india, .broad), ("GOLDBEES", "Nippon Gold", .india, .gold), ("TQQQ", "ProShares UltraPro QQQ", .us, .geared), ("BANKBEES", "Nippon Bank", .india, .industry),
                         ("ABC", "Direxion Daily Semiconductor Bull 3X", .us, .geared), ("AXISGOLD", "Axis Gold ETF", .india, .gold), ("HDFCNIFTY", "HDFC Nifty 50 ETF", .india, .broad), ("X1", "ICICI Pru Nasdaq 100 ETF", .india, .abroad), ("X2", "iShares Core US Treasury Bond", .us, .bonds),
                         ("X3", "Kotak Nifty PSU Bank ETF", .india, .industry), ("X4", "VanEck Gold Miners ETF", .us, .other), ("X5", "SBI Nifty Next 50 ETF", .india, .broad), ("X6", "DSP Liquid ETF", .india, .cash)] {
        ok("basket \(s)", MktBasket.of(item(s, m, .fund, name: n)) == k, MktBasket.of(item(s, m, .fund, name: n)))
    }
    let bees = item("NIFTYBEES", .india, .fund, name: "Nifty 50 fund")
    let f = MktInsight.fund(bees, traits: trait(bees, swing: 12), index: trait(item("NIFTY 50", .india, .index, name: "Nifty 50"), year: 1), worth: MktMade.worth)
    ok("fund: cheaper than usual", side(f, "worth") == .good, f.points.map(\.title))
    ok("fund: cost is asked for", f.missing.contains { $0.contains("cost") } && f.watch.contains { $0.contains("cost") })
    var top = MktMade.worth; top.pe?.below = 91
    ok("fund: dear now", side(MktInsight.fund(bees, traits: nil, index: nil, worth: top), "worth") == .bad)
    ok("geared: never more for it", MktInsight.fund(item("TQQQ", .us, .fund), traits: nil, index: nil, worth: nil).good.isEmpty)
    let gold = item("GLD", .us, .fund)
    ok("goes its own way", side(MktInsight.fund(gold, traits: trait(gold), index: index, worth: nil, beta: .init(raw: 0.1, settled: 0.4, start: 0, fit: 3, count: 250)), "own") == .good)

    let p = bars([(1, 1, 1, 100), (1, 1, 1, 110), (1, 1, 1, 121), (1, 1, 1, 121)]), q = [p[0], p[2], p[3]]
    ok("pairs: only days both have", MktReason.pairs(p, q, .india, .india).a.count == 2)
    near("pairs: over the gap", MktReason.pairs(p, q, .india, .india).a.first, 21, 1e-6)

    checkIssueInsight(side)
    checkWords()
}

private func checkIssueInsight(_ side: (MktInsight, String) -> MktWhy.Side?) {
    let now = MktClock.date("2026-12-22", 700, .india)!, all = MktMade.ipos(now), mood = MktMood.of(all, .india, prices: [:], now: now)
    func named(_ n: String) -> MktIPO { all.first { $0.name == n }! }
    func see(_ i: MktIPO, _ s: MktSheet? = nil, _ v: MktMeasure.View = .day, _ m: MktMood? = nil) -> MktInsight { MktInsight.issue(i, s, m ?? mood, view: v, now: now) }

    let hot = see(named("Outline Software"))
    ok("issue: strong demand", side(hot, "demand") == .good, hot.points.map(\.title))
    ok("issue: thin so far is open, not bad", side(see(named("Example Finance")), "demand") == .mixed, see(named("Example Finance")).points.map(\.title))
    var shut = named("Draft Energy"); shut.demand = 0.8
    ok("issue: fewer bids than shares", side(see(shut), "demand") == .bad)
    let soon = see(named("Specimen Health"))
    ok("issue: demand before the opening is not missing", !soon.missing.contains { $0.contains("subscription") }, soon.missing)
    let small = see(named("Placeholder Pumps"))
    ok("issue: small boards: demand says nothing, the board does", side(small, "demand") == nil && side(small, "size") == .bad)

    var s = MktSheet(); s.values = ["qib": 1.2, "nii": 85, "retail": 12]
    var done = named("Draft Energy"); done.demand = 28
    let rush = see(done, s)
    ok("issue: funds held back, borrowed money rushed", side(rush, "qib") == .bad && side(rush, "nii") == .bad)
    ok("issue: the chance of a lot", rush.facts.contains { $0.name == "Chance of a lot" && $0.value == "About 1 in 12" })

    var us = named("Sample Cloud"); us.firstLow = 20; us.firstHigh = 23; us.price = 27
    ok("US issue: priced over the range", side(see(us), "against") == .good, us.revision as Any)
    us.price = 17
    ok("US issue: price cut", side(see(us), "against") == .bad)
    ok("US issue: empty shell", side(see(named("Example Acquisition"), nil, .years), "shell") == .bad && side(see(named("Example Acquisition")), "shell") == .bad)

    let y = see(named("Sample Foods"), MktMade.sheet, .years)
    for (id, w) in [("margin", MktWhy.Side.good), ("growth", .good), ("pe", .good), ("cash", .good), ("debt", .good), ("owners", .good), ("age", .good)] { ok("issue years: \(id)", side(y, id) == w, side(y, id) as Any) }
    ok("issue years: a lean", y.lean == .good, y.count)
    ok("issue: listing day keeps to its own question", see(named("Sample Foods"), MktMade.sheet).points.allSatisfy { !["pe", "margin", "growth", "cash"].contains($0.id) })
    var r = MktMade.sheet; r.values["profit"] = -40e7; r.values["cashflow"] = -90e7; r.values["salesBefore"] = 1_600e7; r.values["debt"] = 1_400e7; r.values["fresh"] = 0; r.values["pe"] = nil; r.values["ownAfter"] = 40
    let bad = see(named("Sample Foods"), r, .years)
    ok("issue years: weak company", bad.lean == .bad && bad.good.count <= 1, (bad.count, bad.good.map(\.title)))
    let bare = see(named("Sample Foods"), nil, .years)
    ok("issue: without the papers it stays open", bare.lean == .few && bare.missing.count >= 6, (bare.count, bare.missing))
    ok("issue: what comes next", see(named("Sample Foods")).watch.first?.contains("last day of bids") == true, see(named("Sample Foods")).watch)
    let mild = MktMood()
    ok("issue: five listed issues or no word on the mood", side(see(named("Sample Foods"), nil, .day, mild), "mood") == nil)
}

private func checkWords() {
    var dice = SystemRandomNumberGenerator(), texts = Set<String>(), broken: [String] = []
    let now = MktClock.date("2026-12-22", 700, .india)!
    func any(_ r: ClosedRange<Double>) -> Double? { Bool.random(using: &dice) ? Double.random(in: r, using: &dice) : nil }
    func take(_ n: MktInsight) {
        if Set(n.points.map(\.id)).count != n.points.count || Set(n.facts.map(\.name)).count != n.facts.count { broken.append("\(Dictionary(grouping: n.points.map(\.id) + n.facts.map { "f:" + $0.name }, by: { $0 }).filter { $0.value.count > 1 }.keys) \(n.known)/\(n.asked)") }
        if n.known < 0 || n.known > n.asked { broken.append("\(Dictionary(grouping: n.points.map(\.id) + n.facts.map { "f:" + $0.name }, by: { $0 }).filter { $0.value.count > 1 }.keys) \(n.known)/\(n.asked)") }
        for p in n.points { texts.insert(p.title); texts.insert(p.text) }
        for f in n.facts { texts.insert(f.value); texts.insert(f.means) }
        texts.formUnion(n.watch); texts.insert(n.lead); texts.insert(n.headline)
    }
    let issues = MktMade.ipos(now)
    for k in 0..<800 {
        let m: Mkt = k % 2 == 0 ? .india : .us, i = MktItem(market: m, kind: .share, symbol: "S\(k)", name: "S", exchange: "X", key: "S", sector: k % 5 == 0 ? "Banks" : nil)
        let t = MktTraits(item: i, price: any(1...5000) ?? 10, day: 0, week: 0, month: 0, quarter: 0, year: any(-90...300), top: any(-90...0), low: 1, rsi: any(2...98), fifty: 0, long: any(-60...90), swing: any(3...140), busy: 1)
        let x = MktTraits(item: Markets_main(m), price: 1, day: 0, week: 0, month: 0, quarter: 0, year: any(-40...40), top: 0, low: 0, rsi: 50, fifty: 0, long: 0, swing: 12, busy: 1)
        var b = MktBooks(item: "x", source: "Hand")
        for l in MktBookLine.allCases where Bool.random(using: &dice) { b.years[l.rawValue] = (2020...2025).map { MktBookPoint(end: "\($0)-12-31", value: Double.random(in: -5e9...9e10, using: &dice), days: l.still ? 0 : 365, filed: nil) } }
        let r: [(name: String, own: String, sector: String?)] = [("P/E", "\(any(-20...300) ?? 0)", any(1...80).map { "\($0)" }), ("ROE", "\(any(-60...90) ?? 0)%", nil), ("Debt to equity", "\(any(0...9) ?? 0)", nil)].filter { _ in Bool.random(using: &dice) }
        take(.share(i, traits: t, index: x, books: b, ratios: r, owners: [MktOwner(name: "Founders and their group", part: any(0...80) ?? 3, before: any(0...80), day: "Sep 2026")], bond: MktRate(id: "b", name: "US 10 years", market: .us, group: .bonds, value: 4.1, day: "2026-12-21", source: "Treasury")))
        let e = MktItem(market: m, kind: .fund, symbol: "F", name: ["Gold", "Nifty 50", "Bank", "Liquid", "Bond", "Bull 3x", "Nasdaq", "Thing"][k % 8], exchange: "X", key: "F")
        take(.fund(e, traits: t, index: x, worth: Bool.random(using: &dice) ? MktMade.worth : nil, beta: .init(raw: 1, settled: 1, start: 0, fit: any(0...100) ?? 50, count: 200)))
        var s = MktSheet(); for f in MktField.all { if let v = any(-50...4000) { s.values[f.id] = v } }
        var o = issues[k % issues.count]; o.demand = any(0...300)
        for v in [MktMeasure.View.day, .years] { take(.issue(o, s, MktMood.of(issues, m, prices: [:], now: now), view: v, now: now, price: any(1...900))) }
    }
    ok("words: each reason and figure once", broken.isEmpty, Set(broken).prefix(6))
    let never = ["you should", "guarantee", "will rise", "will fall", "buy now", "sell now", "must buy", "nan", "inf ", "optional(", "  ", "\u{2014}", "nil", "--"]
    let wrong = texts.filter { t in never.contains { t.lowercased().contains($0) } }
    ok("words: no order, promise or broken text", wrong.isEmpty, Array(wrong.prefix(5)))
    ok("words: whole sentences", texts.filter { $0.contains(" ") && $0.count > 45 && !$0.hasSuffix(".") && !$0.hasSuffix("?") }.isEmpty, texts.filter { $0.contains(" ") && $0.count > 45 && !$0.hasSuffix(".") }.prefix(5))
    ok("words: short enough to read", texts.allSatisfy { $0.count <= 260 }, texts.filter { $0.count > 260 }.prefix(3))
}
private func Markets_main(_ m: Mkt) -> MktItem { MktItem(market: m, kind: .index, symbol: "MAIN", name: "Main index", exchange: "X", key: "MAIN") }

func checkKnown() {
    let codes = MktCompanies.isins
    ok("codes: enough of them", codes.count >= 50, codes.count)
    ok("codes: no share twice", Set(codes.values).count == codes.count)
    func fits(_ s: String) -> Bool {
        let d = s.dropLast().flatMap { c -> [Int] in c.isNumber ? [c.wholeNumberValue!] : { [$0 / 10, $0 % 10] }(Int(c.asciiValue!) - 55) }
        let sum = d.reversed().enumerated().reduce(0) { r, x in let v = x.offset % 2 == 0 ? x.element * 2 : x.element; return r + v / 10 + v % 10 }
        return s.count == 12 && s.last!.wholeNumberValue == (10 - sum % 10) % 10
    }
    ok("checksum: a known good one and a wrong one", fits("US0378331005") && !fits("US0378331006"))
    for (s, c) in codes { ok("code of \(s)", c.hasPrefix("IN") && fits(c), c) }

    func fund(_ s: String) -> String? { MktNSE.follows(MktItem(market: .india, kind: .fund, symbol: s, name: s, exchange: "NSE", key: s)) }
    ok("what the funds copy", fund("NIFTYBEES") != nil && fund("BANKBEES") != nil && fund("GOLDBEES") == nil, [fund("NIFTYBEES"), fund("BANKBEES"), fund("GOLDBEES")])
    ok("an unreadable valuation is none", MktNSE.worth(Data()) == nil && MktNSE.worth(Data("{}".utf8)) == nil)
}
