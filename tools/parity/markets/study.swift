import Foundation

func checkStudy() {
    func c(_ t: String) -> (String, MktTool?, String) { let r = MktCommand.read(t); return (r.items.map(\.symbol).joined(separator: ","), r.tool, r.left) }
    func says(_ t: String, _ s: String, _ u: MktTool?, _ left: String = "") { let r = c(t); ok("typed: \(t)", r.0 == s && r.1 == u && r.2 == left, r) }
    says("AAPL US Equity BETA <GO>", "AAPL", .beta); says("beta of apple", "AAPL", .beta); says("tcs vs infosys", "TCS,INFY", .compare)
    says("TCS INFY WIPRO", "TCS,INFY,WIPRO", .compare); says("COMP tcs infy", "TCS,INFY", .compare); says("Apple", "AAPL", nil)
    says("nifty months", "Nifty 50", .months); says("eco", "", .calendar); says("IPO", "", .issues); says("reliance industries fa", "RELIANCE", .accounts)
    says("m&m hp", "M&M", .past); says("compare apple, microsoft and nvidia", "AAPL,MSFT,NVDA", .compare); says("nifty straddle", "Nifty 50", .ideas)
    says("zzz beta", "", .beta, "zzz"); says("", "", nil); says("find shares", "", .screen); says("worst drop of tesla", "TSLA", .drops)
    says("open interest bank nifty", "Nifty Bank", .crowd)
    var seen: Set<String> = []
    for u in MktTool.allCases { for x in u.codes { ok("code \(x) once", seen.insert(x).inserted, x) } }
    ok("every tool has a name, a line, an icon", MktTool.allCases.allSatisfy { !$0.name.isEmpty && !$0.sub.isEmpty && !$0.icon.isEmpty && !$0.words.isEmpty }, "")

    let d = MktSums.drops([100, 90, 80, 100, 110, 99, 104.5])
    ok("two drops", d.count == 2, d); near("deepest", d.first?.percent, -20); ok("its days", d.first?.top == 0 && d.first?.bottom == 2 && d.first?.back == 3, d)
    near("second", d.last?.percent, -10); ok("still under", d.last?.back == nil && d.last?.top == 4 && d.last?.bottom == 5, d)
    ok("deepest is the same as the one drop", MktSums.drop([100, 90, 80, 100, 110, 99, 104.5])?.percent == d.first?.percent, "")
    ok("nothing from nothing", MktSums.drops([]).isEmpty && MktSums.drops([1]).isEmpty, "")

    near("step of 24000", MktRecipe.step(24_000), 500); near("step of 100", MktRecipe.step(100), 2); near("step of 1500", MktRecipe.step(1500), 25)
    let s = MktIdea(legs: MktRecipe.straddle.legs(now: 100, step: 5, days: 365, swing: 20, rate: 5), lot: 10)
    near("straddle costs a call and a put", s.cost, -(10.45 + 5.57) * 10, 0.01); ok("no cap up", s.best == nil, s.best as Any); near("worst at the strike", s.worst, -160.2, 0.01)
    near("evens low", s.evens.first, 100 - 16.02, 0.01); near("evens high", s.evens.last, 100 + 16.02, 0.01)
    for r in MktRecipe.allCases {
        let i = MktIdea(legs: r.legs(now: 1234, step: 20, days: 30, swing: 25, rate: 6))
        ok("\(r.rawValue) can lose and is priced", (i.worst ?? -1) < 0 && i.legs.allSatisfy { $0.paid > 0 }, i.worst as Any)
        ok("\(r.rawValue) can win", (i.best ?? 1) > 0, i.best as Any)
    }
    let own = MktRecipe.call.legs(now: 100, step: 5, days: 30, swing: 20, rate: 5) { _, _ in (7, 33) }
    ok("the chain's price goes first", own.first?.paid == 7 && own.first?.swing == 33, own)

    var a = MktAlert(item: MktCompanies.start[4], value: 100)
    func q(_ p: Double) -> MktQuote { MktQuote(price: p, stamp: MktStamp(at: Date(), feed: .live, source: "")) }
    ok("over: not yet, then due", !a.due(q(99.9)) && a.due(q(100)) && !a.due(nil), a); a.rang = Date(); ok("rings once", !a.due(q(120)), a)
    a.rang = nil; a.over = false; ok("under", a.due(q(99)) && !a.due(q(101)), a)
    ok("an alert survives saving", (try? JSONDecoder().decode(MktAlert.self, from: JSONEncoder().encode(a))) == a, a)

    let ones = [Double](repeating: 2, count: 21), twos: [Double] = [Double](repeating: 2, count: 10) + [Double](repeating: 6, count: 10) + [10]
    let gap = MktSums.gap(twos, ones)
    near("usual ratio", gap?.usual, 45.0 / 21); near("its spread", gap?.spread, 1.195229, 1e-5); near("far from usual", gap?.now, 2.390457, 1e-5); near("ratio today", gap?.ratio.last, 5)
    ok("no gap out of too little", MktSums.gap(ones, ones) == nil && MktSums.gap(Array(twos.prefix(20)), Array(ones.prefix(20))) == nil && MktSums.gap(twos, Array(ones.prefix(20))) == nil && MktSums.gap(twos, [0] + ones.dropFirst()) == nil)

    func one(_ sector: String?, _ quarter: Double?, _ month: Double?, day: Double? = nil, swing: Double? = nil) -> MktTraits {
        var i = MktCompanies.start[4]; i.sector = sector
        return MktTraits(item: i, price: 100, day: day, month: month, quarter: quarter, swing: swing)
    }
    near("three ordinary days in one", one(nil, nil, nil, day: -3, swing: 252.0.squareRoot()).odd, 3)
    ok("no ordinary day known", one(nil, nil, nil, day: 1).odd == nil && one(nil, nil, nil, swing: 20).odd == nil && one(nil, nil, nil, day: 1, swing: 0).odd == nil)

    func fills(_ what: String, _ sizes: [Double], _ box: MktTree.Box) {
        let b = MktTree.lay(sizes, box), all = sizes.reduce(0) { $0 + max($1, 0) }, e = 1e-6
        ok("\(what): one box each", b.count == sizes.count, b.count)
        ok("\(what): as large as its number", zip(sizes, b).allSatisfy { s, r in abs(r.w * r.h - max(s, 0) / all * box.w * box.h) < e }, b)
        ok("\(what): inside", b.allSatisfy { $0.x >= box.x - e && $0.y >= box.y - e && $0.x + $0.w <= box.x + box.w + e && $0.y + $0.h <= box.y + box.h + e }, b)
        var over = 0
        for n in b.indices { for m in b.indices where m > n && min(b[n].x + b[n].w, b[m].x + b[m].w) - max(b[n].x, b[m].x) > e && min(b[n].y + b[n].h, b[m].y + b[m].h) - max(b[n].y, b[m].y) > e { over += 1 } }
        ok("\(what): none over another", over == 0, over)
    }
    let seven: [Double] = [6, 6, 4, 3, 2, 2, 1], frame = MktTree.Box(x: 0, y: 0, w: 6, h: 4)
    fills("seven", seven, frame); fills("moved and tall", seven, MktTree.Box(x: 10, y: 20, w: 300, h: 700)); fills("one", [5], frame); fills("alike", [Double](repeating: 1, count: 50), frame)
    fills("one giant", [1000, 1, 1, 0.001], frame); fills("with nothing in it", [3, 1, 0, -2], frame)
    let first = MktTree.lay(seven, frame); ok("the first two share a side", first[0] == MktTree.Box(x: 0, y: 0, w: 3, h: 2) && first[1] == MktTree.Box(x: 0, y: 2, w: 3, h: 2), first)
    ok("no room, no boxes", MktTree.lay([1, 2], MktTree.Box(x: 0, y: 0, w: 0, h: 5)).allSatisfy { $0.w * $0.h == 0 } && MktTree.lay([], frame).isEmpty && MktTree.lay([0, 0], frame).allSatisfy { $0.w == 0 })

    let force = MktStrength.of([one("A", 10, 4), one("A", 20, 2), one("B", 0, 0)])
    ok("strongest first", force.map(\.name) == ["A", "B"] && force.map(\.count) == [2, 1], force); near("ahead", force.first?.long, 5); near("and lately", force.first?.short, 1); near("behind", force.last?.long, -10); near("and lately", force.last?.short, -2)
    ok("no strength without days", MktStrength.of([]).isEmpty && MktStrength.of([one("A", nil, 1)]).isEmpty); ok("no industry told", MktStrength.of([one(nil, 1, 1)]).first?.name == "Other")
    for (l, s, w) in [(1.0, 1.0, "Ahead, still gaining"), (1, -1, "Ahead, losing pace"), (-1, 1, "Behind, catching up"), (-1, -1, "Behind, falling back")] { ok(w, MktStrength(name: "", long: l, short: s, count: 1).place == w) }

    let rates = MktRates.money(Data(#"{"amount":1.0,"base":"USD","rates":{"2026-01-05":{"INR":90,"EUR":0.9,"XXX":5},"2026-01-02":{"INR":89.5,"EUR":0},"2026-01-06":{},"soon":{"INR":1}}}"#.utf8))
    ok("currencies, oldest first", rates == [MktMoneyDay(day: "2026-01-02", per: ["USD": 1, "INR": 89.5]), MktMoneyDay(day: "2026-01-05", per: ["USD": 1, "INR": 90, "EUR": 0.9])], rates)
    ok("no currencies in rubbish", MktRates.money(Data("x".utf8)).isEmpty && MktRates.money(Data("{}".utf8)).isEmpty)
    let asked = MktRates.money(from: "2025-12-20")?.url; ok("asks for them", asked?.host == "api.frankfurter.dev" && asked?.path == "/v1/2025-12-20.." && asked?.query?.hasPrefix("base=USD&symbols=INR%2CEUR") == true, asked as Any)

    var c = [100.0]; for n in 1...30 { c.append(c[n - 1] * (n % 3 == 0 ? 0.98 : 1.01)) }
    let calm = [Double](repeating: 100, count: 31)
    let three = MktSums.mix([c, c, c], [30, 30, 40]); near("the same thing three times: parts are the weights", three?.parts.last, 40, 1e-6); near("and it swings like one", three?.swing, MktSums.mix([c], [100])?.swing ?? 0, 1e-9)
    let idle = MktSums.mix([c, calm], [50, 50]); near("cash brings no swing", idle?.parts.last, 0); near("half the swing", idle?.swing, (MktSums.mix([c], [100])?.swing ?? 0) / 2, 1e-9)
    ok("a mix that never moves", MktSums.mix([calm], [100])?.swing == 0 && MktSums.mix([calm], [100])?.parts == [0]); ok("a mix needs like with like", MktSums.mix([c, Array(c.dropLast())], [50, 50]) == nil && MktSums.mix([c], [50, 50]) == nil && MktSums.mix([], []) == nil)
    ok("an index of other days is left out", MktSums.mix([c], [100], index: Array(c.dropLast()))?.beta == nil)
}
