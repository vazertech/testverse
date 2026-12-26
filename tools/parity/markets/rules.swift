import Foundation

private func flat(_ p: [Double], from k: String, _ m: Mkt = .india) -> [MktBar] {
    zip(days(p.count, from: k, m), p).map { MktBar(start: $0.open, end: $0.close, open: $1, high: $1 + 0.01, low: $1 - 0.01, close: $1) }
}

func checkRules() {
    let free = MktCosts()
    let dec = flat(Array(repeating: 100, count: 12), from: "2026-12-22")
    let keys = dec.map { MktClock.key($0.end, .india) }
    ok("the days around new year", keys.prefix(9) == ["2026-12-22", "2026-12-23", "2026-12-24", "2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-04"], keys)
    let left = MktSeries.left(dec, .india)
    ok("days left in the month", left.prefix(7).map { $0 ?? -1 } == [6, 5, 4, 3, 2, 1, 0], left)
    ok("the last look of a month", dec.prefix(7).enumerated().map { MktClock.ends(.month, $1.end, dec[$0 + 1].end, .india) } == [false, false, false, false, false, false, true])
    ok("the last look of a half-year", MktClock.ends(.half, dec[6].end, nil, .india) && !MktClock.ends(.half, dec[5].end, nil, .india))
    ok("the last look of a week, before a holiday on Friday", MktClock.ends(.week, dec[2].end, nil, .india) && !MktClock.ends(.week, dec[1].end, nil, .india))

    var turn = MktStart.named("turn")!.rule(.india); turn.symbols = ["A"]
    let t = MktEngine.run(turn, bars: ["A": dec], costs: free, cash: 1000, from: dec[0].start, now: far)
    ok("turn of the month: in on the 31st, out on the 6th", t.trades.first.map { MktClock.key($0.inAt, .india) + " " + MktClock.key($0.outAt ?? far, .india) } == "2026-12-31 2027-01-06", t.trades)

    let throwsOf = { (n: Int) in (0..<2000).map { MktSeries.toss(day("2020-01-01").addingTimeInterval(Double($0) * 86400), n) } }
    let one = throwsOf(1), two = throwsOf(2)
    ok("coin: the same every time", one == throwsOf(1))
    ok("coin: 0 to 100", one.allSatisfy { $0 >= 0 && $0 < 100.0001 })
    near("coin: fair", one.reduce(0, +) / 2000, 50, 2.5)
    near("coin: one in twenty", Double(one.filter { $0 < 5 }.count) / 20, 5, 1.6)
    ok("coin: another number, other throws", zip(one, two).filter { abs($0 - $1) < 1 }.count < 120)

    let w = walk(200, 5), c = w.map(\.close), n = 60, i = 150
    var moves: [Double] = []
    for k in (i - n + 1)...i { moves.append((c[k] / c[k - 1] - 1) * 100) }
    let mean = moves.reduce(0, +) / 60, wide = (moves.reduce(0) { $0 + ($1 - mean) * ($1 - mean) } / 60).squareRoot(), wide1 = wide * (60.0 / 59).squareRoot()
    let climb = ((c[i - 21] / c[i - 21 - 30] - 1) + (c[i - 21] / c[i - 21 - 60] - 1)) / 2 * 100
    let drive = MktSeries.make(.drive, n, w)
    ok("climb score", drive[i].map { abs($0 - climb / (wide * 60.0.squareRoot())) < 0.002 || abs($0 - climb / (wide1 * 60.0.squareRoot())) < 0.002 } == true, "\(String(describing: drive[i]))")
    ok("climb score: needs its days", drive[n + 20] == nil && drive[n + 21] != nil)

    var calm = MktStart.named("calm")!.rule(.india); calm.symbols = ["A"]
    var p = [100.0]; for k in 1..<60 { p.append(p[k - 1] * (k % 2 == 0 ? 1.01 : 0.99)) }
    let saw = flat(p, from: "2026-09-01")
    let s = MktEngine.run(calm, bars: ["A": saw], costs: free, cash: 100_000, from: saw[25].start, now: far)
    if let b = s.trades.first { near("calm sizing: part of the money", b.qty * b.inPrice / 100_000, 0.63, 0.03) } else { ok("calm sizing: bought", false, s) }

    var back = MktRule(id: "b", name: "b", market: .india, symbols: ["A"], enter: [MktCond(left: price(), sign: .above, right: num(0))], size: MktSize(value: 50), look: .month, resize: true)
    let step = flat([100, 100, 100, 100, 100, 100, 100, 100, 100, 200, 200, 200, 200], from: "2026-10-26")
    let at = step.firstIndex { MktClock.key($0.end, .india).hasPrefix("2026-11") }!
    let r = MktEngine.run(back, bars: ["A": step], costs: free, cash: 1000, from: step[0].start, now: far)
    ok("first look at once, then the month's end", MktClock.key(r.trades.first?.inAt ?? far, .india) == MktClock.key(step[1].start, .india), r.trades.first as Any)
    ok("bought for half", r.trades.first?.qty == 5, r.trades)
    ok("nothing to bring back while the price stands", at > 0 && r.trades.count == 1, r.trades.count)
    let twice = flat([100, 100, 200, 200, 200, 200], from: "2026-10-28")
    let r2 = MktEngine.run(back, bars: ["A": twice], costs: free, cash: 1000, from: twice[0].start, now: far)
    let sold = r2.trades.filter { $0.out == .size }, kept = r2.trades.filter { $0.outAt == nil }
    ok("doubled: worth 1500, half is 750, so two of five are sold", sold.count == 1 && sold[0].qty == 2 && sold[0].gain == 200 && kept.first?.qty == 3, r2.trades)
    near("doubled: the account", r2.points.last?.value, 1500)
    ok("a part sale is no trade won", r2.stats()?.trades == 0, r2.stats() as Any)
    back.resize = false
    ok("left alone when not asked", MktEngine.run(back, bars: ["A": twice], costs: free, cash: 1000, from: twice[0].start, now: far).trades.count == 1)

    let z = MktCosts.of(.india, .zerodha), u = MktCosts.of(.india, .upstox)
    near("Zerodha, buying 1 lakh", z.charge(buy: true, qty: 100, price: 1000), 118.74, 0.011)
    near("Zerodha, selling 1 lakh", z.charge(buy: false, qty: 100, price: 1000), 119.08, 0.011)
    near("Upstox, buying 1 lakh", u.charge(buy: true, qty: 100, price: 1000), 142.34, 0.011)
    near("Upstox, selling 1 lakh", u.charge(buy: false, qty: 100, price: 1000), 147.34, 0.011)
    let zi = MktCosts.of(.india, .zerodha, sameDay: true), zf = MktCosts.of(.india, .zerodha, futures: true)
    near("Zerodha, same day, selling 1 lakh", zi.charge(buy: false, qty: 100, price: 1000), 52.34, 0.011)
    near("Zerodha, one Nifty future, buying", zf.charge(buy: true, qty: 65, price: 24_000), 90.33, 0.011)
    let us = MktCosts.of(.us, .usual)
    ok("US: buying is free", us.charge(buy: true, qty: 100, price: 200) == 0)
    near("US: selling 20,000 dollars", us.charge(buy: false, qty: 100, price: 200), 0.43, 0.011)
    ok("every cost set has lines", [z, u, zi, zf].allSatisfy { $0.lines(.india).count >= 6 } && us.lines(.us).count == 4, us.lines(.us))

    ok("nine starting rules", MktStart.all.map(\.id) == ["hold", "trend", "breakout", "dip", "winners", "calm", "turn", "bignews", "coin"])
    for m in Mkt.allCases {
        for s in MktStart.all {
            let r = s.rule(m)
            ok("\(s.id): can be run", r.problems.isEmpty, r.problems)
            ok("\(s.id): its own market", r.market == m && r.id == s.id && !r.symbols.isEmpty)
            ok("\(s.id): stored and read back", (try? JSONDecoder().decode(MktRule.self, from: JSONEncoder().encode(r))) == r)
            let all = r.words.buy + r.words.sell + r.words.size + r.words.place
            ok("\(s.id): words", !r.words.buy.isEmpty && all.allSatisfy { !$0.isEmpty && !$0.contains("  ") && !$0.first!.isLowercase }, all)
        }
    }
    let trend = MktStart.named("trend")!.rule(.india)
    ok("trend in words", trend.words.buy == ["Price above its 210-day average"] && trend.words.sell == ["Price below its 210-day average"] && trend.words.place == ["Once a month"], trend.words)
    let tw = MktStart.named("turn")!.rule(.us).words
    ok("days in words", tw.buy == ["At least 1 trading day left in the month", "At most 1 trading day left in the month"] && tw.sell == ["At least 4 days held"], tw)
    ok("dip in words", MktStart.named("dip")!.rule(.us).words.buy == ["Price above its 200-day average", "2-day RSI below 5"], MktStart.named("dip")!.rule(.us).words)
    ok("hold never sells", MktStart.named("hold")!.rule(.us).words.sell == ["Never"])
    ok("warm-up", MktStart.named("winners")!.rule(.us).warmUp == 272 && trend.warmUp == 211, MktStart.named("winners")!.rule(.us).warmUp)
    var wrong = trend; wrong.enter = []; wrong.size = MktSize(kind: .risk, value: 1); wrong.symbols = []
    ok("what is wrong with a rule", wrong.problems == ["Choose what it trades", "Say when it buys", "Sizing by loss needs a stop"], wrong.problems)

    let now = day("2026-12-24")
    var plan = MktPlan(id: "x", start: "trend", rule: trend, now: now)
    ok("the check years are the last three", MktClock.key(plan.checkFrom, .india) == "2023-01-01" && plan.cash == 1_000_000 && plan.fresh)
    var other = trend; other.enter[0].right.n = 150
    plan.change(to: other, now: now.addingTimeInterval(86400))
    ok("a change before looking costs nothing", plan.fresh && plan.past.count == 1 && plan.savedAt > now)
    ok("the change in words", plan.past[0].words == ["Buy: “Price above its 150-day average” instead of “Price above its 210-day average”"], plan.past[0].words)
    plan.seenCheck = true
    plan.change(to: trend, now: now.addingTimeInterval(2 * 86400))
    ok("a change after looking is counted", !plan.fresh && plan.checkNote?.contains("once") == true, plan.checkNote as Any)
    plan.change(to: trend, now: far)
    ok("no change, no version", plan.past.count == 2)
    let sample = MktSample.days("NIFTYBEES", .india, from: "2021-01-01", to: day("2027-02-01")), run = MktEngine.run(trend, bars: ["NIFTYBEES": sample], index: sample, costs: plan.costs, cash: plan.cash, from: day("2021-12-01"), now: far)
    let parts = MktPlan.Part.allCases.compactMap { plan.stats(run, $0) }
    ok("three stretches, one after the other", parts.count == 3 && parts[0].to <= parts[1].from && parts[1].to <= parts[2].from, parts.map { ($0.from, $0.to) })
    ok("made-up prices: the same each time", sample == MktSample.days("NIFTYBEES", .india, from: "2021-01-01", to: day("2027-02-01")))
    ok("made-up prices: whole bars", sample.allSatisfy { $0.low <= min($0.open, $0.close) && $0.high >= max($0.open, $0.close) && $0.low > 0 })
}

func checkStarts(_ m: Mkt) {
    let end = MktClock.date("2026-12-24", 1439, m)!
    let index = MktSample.days("index", m, from: "2023-06-01", to: end)
    for s in MktStart.all {
        var r = s.rule(m)
        if s.id == "winners" { r.symbols = Array(r.symbols.prefix(14)); r.rank?.keep = 4; r.size.value = 25 }
        if s.id == "bignews" { r.symbols = Array(r.symbols.prefix(14)); r.enter[0].right.value = 1.5; r.enter[1].right.value = 1.2 }
        let b = Dictionary(uniqueKeysWithValues: r.symbols.map { ($0, MktSample.days($0, m, from: "2023-06-01", to: end)) })
        let from = index[300].start, cash = MktPlan.money(m), costs = MktCosts.of(m, MktBroker.of(m)[0])
        func go(_ b: [String: [MktBar]], _ now: Date) -> MktRun { MktEngine.run(r, bars: b, index: index, costs: costs, cash: cash, from: from, now: now) }
        let full = go(b, far)
        ok("\(m) \(s.id): trades at all", !full.trades.isEmpty)
        ok("\(m) \(s.id): never below zero", full.points.allSatisfy { $0.value > 0 })
        for k in stride(from: 320, to: index.count, by: 97) {
            let cut = go(b, index[k].end)
            ok("\(m) \(s.id): stopped at day \(k)", cut.points == Array(full.points.prefix(cut.points.count)) && !cut.points.isEmpty)
            let wild = b.mapValues { $0.enumerated().map { i, x in i <= k ? x : MktBar(start: x.start, end: x.end, open: x.open * 10, high: x.high * 10, low: x.low * 10, close: x.close * 10) } }
            ok("\(m) \(s.id): later prices change nothing before day \(k)", Array(go(wild, far).points.prefix(cut.points.count)) == cut.points)
        }
        let sum = full.trades.reduce(cash + full.interest) { $0 + ($1.gain ?? ((b[$1.symbol]!.last!.close - $1.inPrice) * $1.qty - $1.costs)) }
        near("\(m) \(s.id): the trades add up to the account", full.points.last?.value, sum, 0.02)
        let g = full.months(m)
        near("\(m) \(s.id): the months multiply to the whole", g.reduce(full.points[0].value) { $0 * (1 + $1.gain / 100) }, full.points.last!.value, 0.02)
        if s.id == "hold" { ok("\(m) hold: always in", (full.busy() ?? 0) > 99, full.busy() as Any) }
        if s.id == "turn" { ok("\(m) turn: a fifth of the time", (12...26).contains(full.busy() ?? 0), full.busy() as Any) }
    }
}
