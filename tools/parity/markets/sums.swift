import Foundation

func checkSums() {
    let S = MktSums.self
    ok("day number 1970", S.number("1970-01-01") == 0); ok("day number leap", S.number("2024-03-01")! - S.number("2024-02-28")! == 2)
    ok("day text back", ["2024-02-29", "2026-12-25", "1999-12-31", "2000-01-01"].allSatisfy { S.text(S.number($0)!) == $0 })
    ok("week starts Monday", S.week("2026-12-25") == "2026-12-21" && S.week("2026-12-21") == "2026-12-21" && S.week("2026-12-20") == "2026-12-14", S.week("2026-12-25"))

    near("moves", S.moves([100, 110, 99])[1], -10); near("spread", S.spread([2, 4, 4, 4, 5, 5, 7, 9]), 2.13809, 1e-4)
    near("cut", S.cut([1, 2, 3, 4], 0.5), 2.5); near("cut low", S.cut([4, 3, 2, 1, 0], 0.05), 0.2); near("rank", S.rank(3, in: [1, 2, 3, 4]), 50)
    let zig = [100, 100 * exp(0.01), 100, 100 * exp(0.01), 100]
    near("swing", S.swing(zig), 18.3303, 1e-3); near("swing of 4", S.swing([50] + zig, 4), 18.3303, 1e-3); ok("swing too short", S.swing(zig, 9) == nil)
    ok("swings start late", S.swings(zig, 4).prefix(4).allSatisfy { $0 == nil } && S.swings(zig, 4)[4] != nil)
    let d = S.drop([100, 120, 90, 100, 121, 115])!
    ok("drop", d == .init(percent: -25, top: 1, bottom: 2, back: 4), d); ok("drop not back", S.drop([100, 80, 90])!.back == nil); ok("no drop", S.drop([1, 2, 3])!.percent == 0)
    near("under", S.under([100, 120, 90])[2], -25)

    let x = [1.0, 2, 3, 4, 5], y = [2.0, 4, 5, 4, 5]
    near("together", S.together(x, y), 0.774597, 1e-5); near("opposite", S.together(x, x.map { -$0 }), -1); ok("flat has none", S.together(x, [1, 1, 1, 1, 1]) == nil)
    let b = S.beta(y, x)!
    near("beta", b.raw, 0.6); near("beta start", b.start, 2.2); near("beta fit", b.fit, 60); near("beta settled", b.settled, 0.7333, 1e-3)
    let both = S.shared([[.init(day: "a", close: 1), .init(day: "b", close: 2), .init(day: "c", close: 3)], [.init(day: "b", close: 9), .init(day: "c", close: 8), .init(day: "d", close: 7)]])
    ok("shared days", both.days == ["b", "c"] && both.closes == [[2, 3], [9, 8]], both)
    let w = S.weekly([.init(day: "2026-12-17", close: 1), .init(day: "2026-12-18", close: 2), .init(day: "2026-12-21", close: 3), .init(day: "2026-12-24", close: 4)])
    ok("weekly", w == [.init(day: "2026-12-14", close: 2), .init(day: "2026-12-21", close: 4)], w)

    let months: [MktClose] = [.init(day: "2024-12-31", close: 100), .init(day: "2025-01-15", close: 105), .init(day: "2025-01-31", close: 110), .init(day: "2025-02-28", close: 99),
                              .init(day: "2025-12-31", close: 100), .init(day: "2026-01-30", close: 90), .init(day: "2026-02-10", close: 95)]
    let s = S.season(months)
    near("January average", s.average[0], 0); near("January up", s.up[0], 50); near("February 2025", s.years.last?.months[1] ?? nil, -10)
    ok("the running month is left out", s.years.first!.year == 2026 && s.years.first!.months[1] == nil); near("kept when asked", S.season(months, whole: true).years.first!.months[1] ?? nil, 5.5556, 1e-3)

    let j = S.join(bars([(10, 12, 9, 11), (11, 15, 10, 14), (14, 14, 8, 9)], from: "2026-06-04"), .india, by: S.week)
    ok("joined weeks", j.count == 2 && j[0].bar.open == 10 && j[0].bar.high == 15 && j[0].bar.low == 9 && j[0].bar.close == 14 && j[1].key == "2026-06-08", j.map(\.key))

    var walkA: [Double] = [100]
    for i in 0..<200 {
        let step: Double = (Double((i * 37) % 21) - 10) / 1000
        walkA.append(walkA[i] * (1 + step))
    }
    let one = S.mix([walkA], [100], index: walkA)!, half = S.mix([walkA], [50])!
    near("mix of one: beta", one.beta?.raw, 1); near("mix of one: part", one.parts[0], 100); near("half the swing", half.swing! / one.swing!, 0.5)
    near("bad day", one.bad, -S.cut(S.moves(walkA), 0.05)!); ok("the worst days are worse", one.awful! >= one.bad!)
    let two = S.mix([walkA, walkA.map { 10_000 / $0 }], [70, 30])!; near("parts add up", two.parts.reduce(0, +), 100)
    ok("mix needs days", S.mix([[1, 2, 3]], [100]) == nil)

    let c = MktOption.worth(call: true, now: 100, strike: 100, days: 365, swing: 20, rate: 5)!, p = MktOption.worth(call: false, now: 100, strike: 100, days: 365, swing: 20, rate: 5)!
    near("call", c.price, 10.45058, 1e-4); near("put", p.price, 5.57353, 1e-4); near("call and put agree", c.price - p.price, 100 - 100 * exp(-0.05), 1e-9)
    near("call delta", c.delta, 0.63683, 1e-4); near("put delta", p.delta, -0.36317, 1e-4); near("gamma", c.gamma, 0.018762, 1e-5); near("vega", c.vega, 0.37524, 1e-4)
    near("call theta", c.theta, -0.0175727, 1e-5); near("put theta", p.theta, -0.0045421, 1e-5)
    near("call with a dividend", MktOption.worth(call: true, now: 105, strike: 100, days: 90, swing: 25, rate: 6, pays: 2)!.price, 8.54959, 1e-4)
    near("put with a dividend", MktOption.worth(call: false, now: 105, strike: 100, days: 90, swing: 25, rate: 6, pays: 2)!.price, 2.59756, 1e-4)
    near("swing found again", MktOption.swing(call: true, price: 8.549590775825166, now: 105, strike: 100, days: 90, rate: 6, pays: 2), 25, 1e-4)
    ok("no swing gives less than its floor", MktOption.swing(call: true, price: 1, now: 120, strike: 100, days: 30, rate: 5) == nil); near("last day", MktOption.worth(call: false, now: 90, strike: 100, days: 0, swing: 20, rate: 5)!.price, 10)

    let call = MktIdea(legs: [.init(kind: .call, strike: 100, count: 1, paid: 5)], lot: 75)
    ok("call: no top", call.best == nil); near("call: worst", call.worst, -375); near("call: money out", call.cost, -375); ok("call: even", call.evens == [105], call.evens); near("call at 120", call.end(120), 1125)
    let spread = MktIdea(legs: [.init(kind: .call, strike: 100, count: 1, paid: 5), .init(kind: .call, strike: 110, count: -1, paid: 2)])
    near("spread best", spread.best, 7); near("spread worst", spread.worst, -3); ok("spread even", spread.evens == [103], spread.evens)
    let sold = MktIdea(legs: [.init(kind: .call, strike: 100, count: -1, paid: 6), .init(kind: .put, strike: 100, count: -1, paid: 4)])
    near("sold both: best", sold.best, 10); ok("sold both: no floor", sold.worst == nil); ok("sold both: evens", sold.evens == [90, 110], sold.evens)
    let covered = MktIdea(legs: [.init(kind: .share, count: 1, paid: 100), .init(kind: .call, strike: 110, count: -1, paid: 3)])
    near("covered best", covered.best, 13); near("covered worst", covered.worst, -97); ok("covered even", covered.evens == [97], covered.evens); near("covered: premium only", covered.cost, 3)
    let put = MktIdea(legs: [.init(kind: .put, strike: 100, count: 1, paid: 4)]); near("put best", put.best, 96); near("put worst", put.worst, -4); ok("put even", put.evens == [96])
    near("call chance", call.chance(now: 100, days: 30, swing: 20, rate: 5), MktOption.worth(call: true, now: 100, strike: 105, days: 30, swing: 20, rate: 5)!.chance, 1e-6)
    let bought = MktIdea(legs: sold.legs.map { var l = $0; l.count = 1; return l })
    near("both sides make 100", sold.chance(now: 100, days: 30, swing: 20, rate: 5)! + bought.chance(now: 100, days: 30, swing: 20, rate: 5)!, 100, 1e-6)
    near("before the last day", MktIdea(legs: [.init(kind: .call, strike: 100, count: 2, paid: 10, swing: 20)]).on(100, days: 365, rate: 5), 0.90117, 1e-4)

    func side(_ price: Double, _ open: Double, _ swing: Double) -> MktOptionSide { var o = MktOptionSide(key: ""); o.price = price; o.openInterest = open; o.swing = swing; return o }
    var chain = MktChain(expiry: "2026-12-29", now: 101, rows: [], stamp: MktStamp(at: Date(), feed: .live, source: ""))
    chain.rows = [MktStrike(strike: 95, call: side(8, 10, 22), put: side(1, 60, 24)), MktStrike(strike: 100, call: side(4, 40, 20), put: side(3, 30, 20)), MktStrike(strike: 105, call: side(1.5, 50, 18), put: side(6, 10, 19))]
    let crowd = MktCrowd.of(chain)
    near("puts for a call", crowd.ratio, 1); ok("where the open contracts sit", crowd.topCall == 105 && crowd.topPut == 95); near("expected move", crowd.move, 7 / 101 * 100); near("tilt", crowd.tilt, 6)
    near("least paid", crowd.pain, 100)

    let bond = MktBond(pays: 7, years: 10, times: 2).worth(7.5)!
    near("bond price", bond.clean, 96.52595, 1e-4); near("bond length", bond.length, 7.03709, 1e-4); near("bond bend", bond.bend, 63.3632, 1e-2); near("bond point", bond.point, 0.0679262, 1e-6)
    near("at its own rate it is 100", MktBond().worth(7)!.clean, 100, 1e-9); near("bond yield back", MktBond().yield(96.5259489470477), 7.5, 1e-6)
    let part = MktBond(pays: 7, years: 9.75, times: 2).worth(7.5)!; near("between payments", part.full, 98.31915, 1e-4); near("interest owed", part.owed, 1.75)
    let curve = [(years: 1.0, rate: 4.0), (2, 4.0), (5, 4.5), (10, 5.0)]
    near("between two", MktCurve.at(3.5, curve), 4.25); ok("nothing outside", MktCurve.at(30, curve) == nil && MktCurve.at(0.5, curve) == nil); near("held for later", MktCurve.ahead(2, 5, curve), 4.834668, 1e-5)
    near("bill", MktCurve.bill(5.25, days: 91), 98.70801, 1e-4); near("bank discount", MktCurve.discount(3.6, days: 91), 3.68352, 1e-4)
    near("rupee in 90 days", MktMoney.later(85, home: 6.5, away: 4.25, days: 90), 85.45438, 1e-4); near("cross", MktMoney.cross("EUR", "INR", ["EUR": 0.85, "INR": 85]), 100)
    let g = MktGuess(cash: 100, grows: 0, years: 5, after: 0, asks: 10, debt: 0, shares: 10)
    near("for ever", g.worth(), 100, 1e-9); near("less its debt", { var h = g; h.debt = 200; return h.worth() }(), 80, 1e-9); near("growth in the price", g.needs(g.worth(8)!), 8, 1e-6)
    ok("a guess that never ends", { var h = g; h.after = 12; return h.worth() == nil }())

    let up = (0..<260).map { i -> (Double, Double, Double, Double) in let v = 100 + Double(i); return (v, v + 1, v - 1, v) }
    let t = MktTraits.of(Markets_item, bars(up, from: "2025-06-02"))!
    near("a day", t.day, (359.0 / 358 - 1) * 100, 1e-9); near("a year", t.year, (359.0 / 107 - 1) * 100, 1e-9); near("under the top", t.top, (359.0 / 360 - 1) * 100, 1e-9); near("only up", t.rsi, 100)
    near("over its 50", t.fifty, (359 / 334.5 - 1) * 100, 1e-9)
    ok("sieve", MktSieve(field: .rsi, over: true, value: 70).takes(t) && !MktSieve(field: .rsi, over: false, value: 30).takes(t)); ok("unknown does not pass", !MktSieve(field: .busy, over: true, value: 0).takes(MktTraits.of(Markets_item, bars(Array(up.prefix(10))))!))
}
let Markets_item = MktItem(market: .india, kind: .share, symbol: "TEST", name: "Test", exchange: "NSE", key: "TEST")
