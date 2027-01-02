import Foundation

var bad = 0, good = 0
func ok(_ what: String, _ yes: Bool, _ got: Any = "") { if yes { good += 1 } else { bad += 1; print("WRONG  \(what)  \(got)") } }
func near(_ what: String, _ a: Double?, _ b: Double, _ e: Double = 0.005) { ok(what, a != nil && abs(a! - b) <= e, "got \(a.map { "\($0)" } ?? "nil"), want \(b)") }

func day(_ k: String, _ m: Mkt = .india) -> Date { MktClock.date(k, 0, m)! }
func days(_ n: Int, from k: String, _ m: Mkt = .india) -> [MktClock.Session] {
    var out: [MktClock.Session] = [], d = MktClock.date(k, 1, m)!
    while out.count < n {
        let s = MktClock.session(MktClock.key(d, m), m)
        if let s { out.append(s) }
        d = MktClock.calendar(m).date(byAdding: .day, value: 1, to: d)!
    }
    return out
}
func bars(_ ohlc: [(Double, Double, Double, Double)], from k: String = "2026-06-01", _ m: Mkt = .india) -> [MktBar] {
    zip(days(ohlc.count, from: k, m), ohlc).map { MktBar(start: $0.open, end: $0.close, open: $1.0, high: $1.1, low: $1.2, close: $1.3, volume: 1000) }
}
func price() -> MktTerm { MktTerm(kind: .price) }
func num(_ v: Double) -> MktTerm { MktTerm(kind: .number, value: v) }
let far = Date(timeIntervalSince1970: 4e9)
let part = CommandLine.arguments.dropFirst().first
func wants(_ p: String) -> Bool { part == nil || part == p }

do {
    let b = bars([(100, 101, 99, 100), (100, 101, 98, 99), (99, 100, 97, 98), (98, 103, 98, 102),
                  (103, 106, 102, 105), (105, 105, 99, 100), (101, 102, 100, 101)])
    let c = MktCosts(brokerage: 0.1, taxBuy: 0.1, taxSell: 0.1, stamp: 0.015, gst: 18, perSale: 15.93, slip: 0.05)
    let r = MktRule(id: "t", name: "t", market: .india, symbols: ["A"],
                    enter: [MktCond(left: price(), sign: .above, right: MktTerm(kind: .average, n: 3))],
                    leave: [MktCond(left: price(), sign: .below, right: MktTerm(kind: .average, n: 3))])
    let run = MktEngine.run(r, bars: ["A": b], index: b, costs: c, cash: 100_000, from: b[0].start, now: far)
    ok("hand: one trade", run.trades.count == 1, run.trades)
    if let t = run.trades.first {
        ok("hand: shares", t.qty == 968, t.qty)
        near("hand: bought at", t.inPrice, 103.06); near("hand: sold at", t.outPrice, 100.94)
        near("hand: charges", t.costs, 461.39); near("hand: lost", t.gain, -2513.55)
        ok("hand: on day 5 and day 7", t.inAt == b[4].start && t.outAt == b[6].start)
        ok("hand: sold by the rule", t.out == .rule)
    }
    let want = [100_000, 100_000, 100_000, 100_000, 101_645.47, 96_805.47, 97_486.45]
    ok("hand: a value for each day", run.points.count == 7)
    for (i, w) in want.enumerated() where i < run.points.count { near("hand: value on day \(i + 1)", run.points[i].value, w) }
    let s = run.stats()
    near("hand: result", s?.gain, -2.51355, 1e-4); near("hand: worst drop", s?.worst, -4.76165, 1e-4)
    near("hand: won", s?.won, 0); ok("hand: too few trades to judge", s?.tooFew == true); ok("hand: no yearly figure for a week", s?.perYear == nil)
    near("hand: index after day 2's close", run.points[1].index, 98_720.50, 0.05)
    near("hand: index at the end", run.points[6].index, 100_714.86, 0.05)
}

do {
    let b = bars([(100, 101, 99, 100), (100, 102, 99, 101), (90, 92, 88, 91), (91, 92, 90, 91)])
    var r = MktRule(id: "s", name: "s", market: .india, symbols: ["A"], enter: [MktCond(left: price(), sign: .above, right: num(99.5))])
    r.stop = MktStop(kind: .percent, value: 5)
    var t = MktEngine.run(r, bars: ["A": b], costs: MktCosts(), cash: 10_000, from: b[0].start, now: far).trades
    ok("stop: jumped over fills at the open", t.first?.outPrice == 90 && t.first?.out == .stop, t)
    let c = bars([(100, 101, 99, 100), (100, 112, 94, 101), (101, 102, 100, 101)])
    r.target = 10
    t = MktEngine.run(r, bars: ["A": c], costs: MktCosts(), cash: 10_000, from: c[0].start, now: far).trades
    ok("stop: both in one bar, the stop counts", t.first?.outPrice == 95 && t.first?.out == .stop, t)
    let d = bars([(100, 101, 99, 100), (100, 104, 99, 103), (115, 116, 112, 113)])
    t = MktEngine.run(r, bars: ["A": d], costs: MktCosts(), cash: 10_000, from: d[0].start, now: far).trades
    ok("target: opened beyond it", t.first?.outPrice == 115 && t.first?.out == .target, t)
    let e = bars([(100, 101, 99, 100), (100, 111, 99, 110), (110, 121, 109, 120), (119, 120, 113, 114), (114, 115, 113, 114)])
    r.target = 0; r.stop.trails = true
    t = MktEngine.run(r, bars: ["A": e], costs: MktCosts(), cash: 10_000, from: e[0].start, now: far).trades
    ok("stop: follows the best close", t.first?.outPrice == 115 && t.first?.outAt == e[3].end, t)
    r.size = MktSize(kind: .risk, value: 1)
    t = MktEngine.run(r, bars: ["A": e], costs: MktCosts(), cash: 10_000, from: e[0].start, now: far).trades
    ok("size: by what the stop would lose", t.first?.qty == 20, t)
    r.size = MktSize(); r.stop = MktStop()
    t = MktEngine.run(r, bars: ["A": e], costs: MktCosts(), cash: 10_000, from: e[0].start, now: far, lots: ["A": 75]).trades
    ok("size: whole lots", t.first?.qty == 75 && t.first?.outAt == nil && t.first?.gain == nil, t)
    let l = bars([(100, 101, 99, 100), (105, 105, 105, 105), (106, 108, 105, 107)])
    r.enter = [MktCond(left: price(), sign: .below, right: num(102))]
    ok("locked at a limit: not bought", MktEngine.run(r, bars: ["A": l], costs: MktCosts(), cash: 10_000, from: l[0].start, now: far).trades.isEmpty)
}

do {
    let b = bars([(100, 101, 99, 100), (100, 101, 94, 95), (95, 96, 89, 90), (91, 104, 90, 103), (102, 103, 100, 101)])
    var r = MktRule(id: "f", name: "f", market: .india, symbols: ["N"], kind: .futures, short: true,
                    enter: [MktCond(left: price(), sign: .below, right: num(100.5))], leave: [MktCond(left: price(), sign: .above, right: num(102))])
    r.size = MktSize(kind: .share, value: 200); r.margin = 20
    let run = MktEngine.run(r, bars: ["N": b], costs: MktCosts(), cash: 10_000, from: b[0].start, now: far, lots: ["N": 50])
    ok("futures: sold first", run.trades.first?.qty == 200 && run.trades.first?.short == true, run.trades)
    near("futures: gain while it falls", run.points[2].value, 12_000)
    near("futures: loss when it is bought back", run.trades.first?.gain, -400)
    near("futures: account", run.points.last?.value, 9_600)
    var s = r; s.kind = .shares
    ok("shares are never sold first", MktEngine.run(s, bars: ["N": b], costs: MktCosts(), cash: 10_000, from: b[0].start, now: far).trades.allSatisfy { !$0.short })
    let up = bars([(100, 101, 99, 100), (100, 121, 99, 120), (121, 125, 120, 124), (124, 125, 120, 121)])
    r.leave = []; r.size.value = 400
    let m = MktEngine.run(r, bars: ["N": up], costs: MktCosts(), cash: 10_000, from: up[0].start, now: far)
    ok("futures: margin gone, closed at the next open", m.trades.first?.out == .margin && m.trades.first?.outPrice == 121, m.trades)
}

struct Dice: RandomNumberGenerator { var s: UInt64; mutating func next() -> UInt64 { s = s &* 6364136223846793005 &+ 1442695040888963407; return s ^ (s >> 29) } }
func walk(_ n: Int, _ seed: UInt64) -> [MktBar] {
    var g = Dice(s: seed), p = 500.0
    return days(n, from: "2023-01-02").map { s in
        let o = p * (1 + Double.random(in: -0.01...0.01, using: &g)), c = o * (1 + Double.random(in: -0.02...0.0205, using: &g))
        p = c
        return MktBar(start: s.open, end: s.close, open: o, high: max(o, c) * (1 + Double.random(in: 0.0001...0.01, using: &g)),
                      low: min(o, c) * (1 - Double.random(in: 0.0001...0.01, using: &g)), close: c, volume: 1000)
    }
}
do {
    let n = 700, names = ["A", "B", "C", "D"]
    let all = Dictionary(uniqueKeysWithValues: names.enumerated().map { ($1, walk(n, UInt64($0 + 7))) }), index = walk(n, 99)
    var with = all; with["I"] = index
    let costs = MktCosts(brokerage: 0.03, brokerageMost: 20, taxBuy: 0.1, taxSell: 0.1, exchange: 0.003, regulator: 0.0001, stamp: 0.015, gst: 18, perSale: 15, slip: 0.05)
    func rule(_ id: String, _ make: (inout MktRule) -> Void) -> MktRule { var r = MktRule(id: id, name: id, market: .india, symbols: names); make(&r); return r }
    let rules = [
        rule("trend") { $0.enter = [MktCond(left: MktTerm(kind: .average, n: 20), sign: .crossesUp, right: MktTerm(kind: .average, n: 50))]
            $0.leave = [MktCond(left: MktTerm(kind: .average, n: 20), sign: .crossesDown, right: MktTerm(kind: .average, n: 50))]; $0.most = 4; $0.size.value = 25 },
        rule("breakout") { $0.enter = [MktCond(left: price(), sign: .above, right: MktTerm(kind: .high, n: 20))]
            $0.leave = [MktCond(left: price(), sign: .below, right: MktTerm(kind: .low, n: 10))]
            $0.stop = MktStop(kind: .range, value: 2, n: 20, trails: true); $0.size = MktSize(kind: .risk, value: 1); $0.most = 3; $0.rest = 5 },
        rule("dip") { $0.enter = [MktCond(left: MktTerm(kind: .rsi, n: 2), sign: .below, right: num(10)), MktCond(left: MktTerm(kind: .price, of: "I"), sign: .above, right: MktTerm(kind: .average, n: 100, of: "I"))]
            $0.leave = [MktCond(left: price(), sign: .above, right: MktTerm(kind: .average, n: 5)), MktCond(left: MktTerm(kind: .held), sign: .above, right: num(9))]; $0.most = 2; $0.size.value = 50; $0.target = 6 },
        rule("best") { $0.rank = MktRank(by: MktTerm(kind: .change, n: 120), keep: 2); $0.enter = [MktCond(left: MktTerm(kind: .change, n: 120), sign: .above, right: num(0))]; $0.size.value = 50 },
        rule("odd") { $0.enter = [MktCond(left: MktTerm(kind: .stretch, n: 20), sign: .below, right: num(-1.5)), MktCond(left: MktTerm(kind: .swing, n: 20), sign: .below, right: num(3))]
            $0.leave = [MktCond(left: MktTerm(kind: .stretch, n: 20), sign: .above, right: num(0)), MktCond(left: MktTerm(kind: .quick, n: 10), sign: .crossesDown, right: MktTerm(kind: .quick, n: 30))]; $0.most = 4; $0.size.value = 25 },
        rule("short") { $0.kind = .futures; $0.short = true; $0.enter = [MktCond(left: price(), sign: .below, right: MktTerm(kind: .low, n: 20))]
            $0.leave = [MktCond(left: price(), sign: .above, right: MktTerm(kind: .high, n: 10))]; $0.stop = MktStop(kind: .range, value: 3, n: 14); $0.most = 2; $0.size.value = 50 },
    ]
    let from = index[260].start
    for r in rules where wants("engine") {
        let full = MktEngine.run(r, bars: with, index: index, costs: costs, cash: 500_000, from: from, now: far, rest: 6)
        ok("\(r.id): trades at all", full.trades.count > 4, full.trades.count)
        ok("\(r.id): same again", MktEngine.run(r, bars: with, index: index, costs: costs, cash: 500_000, from: from, now: far, rest: 6) == full)
        for k in stride(from: 270, to: n, by: 37) {
            let cut = MktEngine.run(r, bars: with, index: index, costs: costs, cash: 500_000, from: from, now: index[k].end, rest: 6)
            ok("\(r.id): stopped at day \(k), same values", cut.points == Array(full.points.prefix(cut.points.count)))
            let done = cut.trades.filter { $0.outAt != nil }
            ok("\(r.id): stopped at day \(k), same trades", done == Array(full.trades.prefix(done.count)))
            let wild = with.mapValues { b in b.enumerated().map { i, x in i <= k ? x : MktBar(start: x.start, end: x.end, open: x.open * 10, high: x.high * 10, low: x.low * 10, close: x.close * 10) } }
            let w = MktEngine.run(r, bars: wild, index: index, costs: costs, cash: 500_000, from: from, now: far, rest: 6)
            ok("\(r.id): later prices change nothing before day \(k)", Array(w.points.prefix(cut.points.count)) == cut.points)
        }
        let last = Dictionary(uniqueKeysWithValues: names.map { ($0, all[$0]!.last!.close) })
        let sum = full.trades.reduce(500_000 + full.interest) { s, t in
            s + (t.gain ?? ((t.short ? t.inPrice - last[t.symbol]! : last[t.symbol]! - t.inPrice) * t.qty - t.costs)) }
        near("\(r.id): the trades add up to the account", full.points.last?.value, sum, 0.01)
        ok("\(r.id): each filled at an open, a stop or a target", full.trades.allSatisfy { t in all[t.symbol]!.contains { $0.start == t.inAt } })
        let split = index[480].start
        if let a = full.stats(to: split), let b = full.stats(from: split), let whole = full.stats() {
            near("\(r.id): the two stretches multiply to the whole", (1 + a.gain / 100) * (1 + b.gain / 100), 1 + whole.gain / 100, 1e-9)
            ok("\(r.id): trades split without loss", a.trades + b.trades == whole.trades, "\(a.trades) + \(b.trades) / \(whole.trades)")
        } else { ok("\(r.id): stretches", false) }
    }
    ok("idle money earns only when told to", MktEngine.run(rules[2], bars: with, costs: costs, cash: 500_000, from: from, now: far).interest == 0)
    let back = try! JSONDecoder().decode([MktRule].self, from: JSONEncoder().encode(rules))
    ok("rules keep their settings in a file", back == rules)
}

do {
    let s = MktClock.session("2026-06-01", .india)!
    let b: [MktBar] = (0..<25).map { i in
        let a = s.open.addingTimeInterval(Double(i) * 900), p = 100 + Double(i)
        return MktBar(start: a, end: a.addingTimeInterval(900), open: p, high: p + 1.5, low: p - 0.5, close: p + 1)
    }
    var r = MktRule(id: "i", name: "i", market: .india, symbols: ["A"], enter: [MktCond(left: price(), sign: .above, right: num(0))])
    r.hours = MktHours(from: 10 * 60, to: 14 * 60, flatBy: 15 * 60)
    let t = MktEngine.run(r, bars: ["A": b], costs: MktCosts(), cash: 10_000, from: s.open, now: far).trades
    ok("inside the day: one trade", t.count == 1, t)
    ok("inside the day: in from 10:00", t.first.map { MktClock.minute($0.inAt, .india) } == 600, t)
    ok("inside the day: out at 15:00", t.first?.outAt.map { MktClock.minute($0, .india) } == 900 && t.first?.out == .hours, t)
}

do {
    let c: [Double] = [44, 44.25, 44.5, 43.75, 44.5, 44.25, 44, 45]
    let b = bars(c.map { ($0, $0 + 1, $0 - 1, $0) })
    func v(_ k: MktTerm.Kind, _ n: Int, _ i: Int) -> Double? { MktSeries.make(k, n, b)[i] }
    near("average", v(.average, 4, 3), 44.125); ok("average: not before there are enough", v(.average, 4, 2) == nil)
    near("rsi", v(.rsi, 4, 4), 62.5, 1e-9); near("rsi: smoothed", v(.rsi, 4, 5), 53.5714, 1e-3)
    near("quick average", v(.quick, 3, 3), 44, 1e-9)
    ok("high: only the days before", v(.high, 3, 7) == 45.5, v(.high, 3, 7) as Any); ok("low: only the days before", v(.low, 3, 7) == 43, v(.low, 3, 7) as Any)
    near("change", v(.change, 4, 4), (44.5 / 44 - 1) * 100, 1e-9); near("range", v(.range, 3, 3), 2, 1e-9)
}

do {
    func at(_ k: String, _ h: Int, _ min: Int, _ m: Mkt) -> MktClock.State { MktClock.state(MktClock.date(k, h * 60 + min, m)!, m) }
    ok("India opens at 9:15", !at("2026-06-01", 9, 14, .india).isOpen && at("2026-06-01", 9, 15, .india).isOpen)
    ok("New York opens at 9:30", !at("2026-06-01", 9, 29, .us).isOpen && at("2026-06-01", 9, 30, .us).isOpen && !at("2026-06-01", 16, 0, .us).isOpen)
    ok("Christmas: both shut", !at("2026-12-25", 11, 0, .india).isOpen && !at("2026-12-25", 11, 0, .us).isOpen)
    ok("Christmas by name", at("2026-12-25", 11, 0, .us) == .shut(why: "Christmas", opens: MktClock.date("2026-12-28", 570, .us)), at("2026-12-25", 11, 0, .us))
    ok("weekend", at("2026-06-06", 11, 0, .india) == .shut(why: "Weekend", opens: MktClock.date("2026-06-08", 555, .india)))
    ok("the day before Christmas New York shuts at 13:00", at("2026-12-24", 12, 59, .us).isOpen && !at("2026-12-24", 13, 1, .us).isOpen)
    for m in Mkt.allCases {
        let h = MktHoursBook.of(m)
        for k in Array(h.holidays.keys) + Array(h.early.keys) + h.also.values.flatMap({ $0.keys }) {
            let w = MktClock.calendar(m).component(.weekday, from: MktClock.date(k, 720, m)!)
            ok("\(m.name): \(k) is a weekday", w != 1 && w != 7)
        }
        ok("\(m.name): holidays known through 2027, not after", MktClock.knows(day("2027-12-31", m), m) && !MktClock.knows(day("2028-01-03", m), m))
        ok("\(m.name): about 250 trading days in 2027", (243...253).contains((0..<365).filter {
            MktClock.session(MktClock.key(MktClock.date("2027-01-01", 720, m)!.addingTimeInterval(Double($0) * 86400), m), m) != nil }.count))
    }
    ok("India: auction after 15:30", at("2026-12-24", 15, 35, .india) == .shut(why: "Closing auction", opens: MktClock.date("2026-12-28", 555, .india)), at("2026-12-24", 15, 35, .india))
    ok("India: over at 15:45", at("2026-12-24", 15, 45, .india) == .shut(why: "Closed for today", opens: MktClock.date("2026-12-28", 555, .india)))
    func fo(_ k: String, _ h: Int, _ min: Int) -> Bool { MktClock.state(MktClock.date(k, h * 60 + min, .india)!, .india, .derivatives).isOpen }
    ok("India: futures to 15:45 from 7 December 2026", fo("2026-12-24", 15, 40) && !fo("2026-12-24", 15, 45) && !fo("2026-12-04", 15, 40))
    ok("India: Muhurat on a Sunday", at("2026-11-08", 14, 30, .india).isOpen && !at("2026-11-08", 11, 0, .india).isOpen)
    ok("India: currency shut on its own day", MktClock.session("2026-08-26", .india, .currency) == nil && MktClock.session("2026-08-26", .india) != nil)
    ok("no early close is a holiday", MktHoursBook.us.early.keys.allSatisfy { MktHoursBook.us.holidays[$0] == nil })
    let summer = MktClock.session("2026-07-01", .us)!.open, winter = MktClock.session("2026-12-01", .us)!.open
    ok("New York's clocks change", Int(summer.timeIntervalSince1970) % 86400 == 48600 && Int(winter.timeIntervalSince1970) % 86400 == 52200)
}

do {
    let noon = MktClock.date("2026-06-01", 720, .india)!
    func w(_ f: MktFeed, _ ago: Double, now: Date = noon) -> String { MktStamp(at: now.addingTimeInterval(-ago), feed: f, source: "x").words(now: now, .india) }
    ok("live", w(.live, 3) == "Live, 11:59", w(.live, 3))
    ok("live source gone quiet", w(.live, 300) == "Last seen 11:55", w(.live, 300))
    ok("late", w(.delayed(minutes: 15), 900) == "15 min late, 11:45", w(.delayed(minutes: 15), 900))
    ok("late, even when it is fresh", w(.delayed(minutes: 15), 1).hasPrefix("15 min late"))
    ok("source says nothing", w(.unknown, 1) == "May be late, 11:59", w(.unknown, 1))
    let night = MktClock.date("2026-06-01", 1200, .india)!, shut = MktClock.date("2026-06-01", 930, .india)!
    ok("after the close", MktStamp(at: shut, feed: .live, source: "x").words(now: night, .india) == "Close, 1 Jun")
    ok("after the close, an earlier price is not the close", MktStamp(at: shut.addingTimeInterval(-1800), feed: .live, source: "x").words(now: night, .india) == "Last seen 15:00")
    let auction = MktClock.date("2026-12-24", 937, .india)!, last = MktClock.date("2026-12-24", 929, .india)!, later = MktClock.date("2026-12-24", 1000, .india)!
    ok("no close while the auction runs", MktStamp(at: auction, feed: .live, source: "x").kind(now: auction, .india) == .old)
    ok("the last minute is not the auction's price", MktStamp(at: last, feed: .live, source: "x").words(now: later, .india) == "Last seen 15:29")
    ok("the auction's price is the close", MktStamp(at: auction, feed: .live, source: "x").words(now: later, .india) == "Close, 24 Dec")
    ok("New York has no such wait", MktStamp(at: MktClock.date("2026-12-23", 959, .us)!, feed: .live, source: "x").kind(now: MktClock.date("2026-12-23", 961, .us)!, .us) == .close)
    ok("never live while shut", MktStamp(at: night, feed: .live, source: "x").kind(now: night, .india) != .live)
    ok("sample", w(.sample, 0) == "Sample")
}

if wants("rest") { checkData(); checkIPO(); checkReports(); checkRules(); checkSums(); checkStudy(); checkBooks(); checkEconomy(); checkImpact(); checkPlot(); checkFree(); checkKnown() }
if part == "scales" { print(MktGuide.json()); exit(0) }
if part == "samples" { printSamples(); exit(0) }
if part == "vectors" { printVectors(); exit(0) }
if part == "funds" { printFunds(); exit(0) }
if wants("insight") { checkInsight(); checkDeep(); checkRating() }
for m in Mkt.allCases where wants(m.rawValue) { checkStarts(m) }

print(bad == 0 ? "Markets\(part.map { " " + $0 } ?? ""): all \(good) checks right" : "Markets: \(bad) of \(good + bad) wrong")
exit(bad == 0 ? 0 : 1)
