import Foundation

func checkRating() {
    for k in MktRated.allCases {
        let g = MktGuide.of(k), ids = g.scales.map(\.id)
        near("\(k): the parts make 100", g.parts.reduce(0) { $0 + $1.weight }, 100, 1e-9)
        ok("\(k): each figure once", Set(ids).count == ids.count, ids)
        for p in g.parts { ok("\(k): \(p.id) has a figure", g.scales.contains { $0.part == p.id }) }
        for s in g.scales {
            ok("\(k).\(s.id): belongs to a part", g.parts.contains { $0.id == s.part } && s.weight > 0)
            ok("\(k).\(s.id): goes up step by step", s.line.count >= 2 && s.line.allSatisfy { $0.count == 2 && $0[1] >= 0 && $0[1] <= 10 } && zip(s.line, s.line.dropFirst()).allSatisfy { $0[0] < $1[0] })
            if let o = s.instead { ok("\(k).\(s.id): stands in for one that is there", ids.contains(o)) }
        }
    }
    let line = MktScale(id: "x", part: "x", name: "x", weight: 1, line: [[0, 2], [10, 6], [20, 4]], why: "")
    for (v, p) in [(-5.0, 2.0), (0, 2), (5, 4), (10, 6), (15, 5), (20, 4), (99, 4)] { near("points at \(v)", line.points(v), p, 1e-9) }
    ok("points: nonsense counts as average", line.points(.nan) == 5 && line.points(.infinity) == 5)

    let four = ["worth": 25.0, "kind": 9, "swing": 14, "long": 10, "year": 15].mapValues { MktRaw(v: $0, said: "") }
    let i = MktRating.of(.index, .india, four)
    let rest: Double = 2.7 + 1.6 + 1.05
    near("by hand: all known", i.score, rest + 2.625, 1e-9)
    near("by hand: the shares make 100", i.marks.reduce(0) { $0 + $1.share }, 100, 1e-9)
    ok("by hand: nothing unknown", i.unknown.isEmpty && i.cover > 0.999 && i.sure == "Nearly all figures known")
    var three = four; three["worth"] = nil
    let j = MktRating.of(.index, .india, three), dark: Double = 0.105
    near("by hand: what isn't known counts as average, a little", j.score, (rest + 5 * dark) / (0.65 + dark), 1e-9)
    ok("by hand: and is named", j.unknown == ["Price against its own past"], j.unknown)
    ok("too little: no number", MktRating.of(.index, .india, ["kind": MktRaw(v: 9, said: "")]).score == nil && MktRating.of(.share, .us, [:]).text == "–")
    ok("a lid holds it down", MktRating.of(.index, .india, four, lids: ["small", "flags"]).score == 4)
    let low = ["worth": 100.0, "kind": 0, "swing": 70, "long": -30, "year": -40].mapValues { MktRaw(v: $0, said: "") }
    ok("a lid is only named when it holds something down", MktRating.of(.index, .india, four, lids: ["flags"]).lid?.id == "flags" && MktRating.of(.index, .india, low, lids: ["small"]).lid == nil)
    ok("a figure that says nothing here is not missed", !MktRating.of(.index, .india, three, skip: ["worth"]).parts.contains { $0.id == "price" })
    for (v, w) in [(9.0, "Strong"), (7.46, "Strong"), (7.44, "Good"), (6, "Good"), (5.94, "Average"), (4.5, "Average"), (3, "Weak"), (2.94, "Poor"), (0, "Poor")] { ok("word at \(v)", MktRating.word(v) == w, MktRating.word(v)) }

    checkRated()
    checkFunds()
}

private func checkRated() {
    func item(_ s: String, _ m: Mkt = .us, _ k: MktItem.Kind = .share, name: String? = nil, sector: String? = nil) -> MktItem {
        MktItem(market: m, kind: k, symbol: s, name: name ?? s, exchange: "X", key: s, sector: sector)
    }
    func book(_ y: [MktBookLine: [Double]]) -> MktBooks {
        var b = MktBooks(item: "x", source: "Hand")
        for (l, v) in y { b.years[l.rawValue] = v.enumerated().map { MktBookPoint(end: "\(2025 - v.count + 1 + $0.offset)-12-31", value: $0.element, days: l.still ? 0 : 365, filed: nil) } }
        return b
    }
    func trait(_ i: MktItem, price: Double = 100, year: Double = 0, top: Double = -12, long: Double = 0, swing: Double = 30) -> MktTraits {
        MktTraits(item: i, price: price, day: 0, week: 0, month: 0, quarter: 0, year: year, top: top, low: 10, rsi: 50, fifty: 0, long: long, swing: swing, busy: 1)
    }
    func score(_ n: MktInsight) -> Double { n.rating?.score ?? -1 }
    func every(_ what: String, _ n: MktInsight) {
        guard let k = n.rated else { return }
        let ids = Set(MktRated.allCases.flatMap { MktGuide.of($0).scales.map(\.id) })
        ok("\(what): every figure has a scale", n.raw.keys.allSatisfy { ids.contains($0) }, n.raw.keys.filter { !ids.contains($0) })
        ok("\(what): nothing out of range", n.rating!.marks.allSatisfy { $0.points >= 0 && $0.points <= 10 && !$0.said.isEmpty } && (n.rating!.score ?? 5) <= 10, k)
    }

    let index = trait(item("SPY", .us, .index, name: "S&P 500"), year: 10), one = item("ONE")
    let healthy = book([.sales: [100, 115, 135, 162], .profit: [15, 19, 24, 31], .cashIn: [18, 22, 27, 35], .assets: [130, 150, 170, 195], .equity: [80, 95, 110, 130], .debt: [20, 20, 20, 20], .perShare: [1.5, 1.9, 2.4, 3.1], .shares: [10.2, 10.1, 10, 9.8]])
    let ill = book([.sales: [200, 190, 180, 160], .profit: [20, 12, 6, -9], .cashIn: [15, 5, 2, -14], .assets: [230, 240, 240, 235], .equity: [90, 90, 80, 60], .debt: [90, 100, 110, 130], .perShare: [2, 1.2, 0.6, -0.9], .shares: [10, 11, 12, 14]])
    let plain = book([.sales: [100, 104, 108, 113], .profit: [8, 8.4, 8.7, 9.2], .cashIn: [8, 8, 8.5, 9], .assets: [150, 152, 156, 160], .equity: [70, 72, 75, 78], .debt: [45, 45, 46, 47], .perShare: [4, 4.2, 4.4, 4.6], .shares: [10, 10, 10, 10]])
    let a = MktInsight.share(one, traits: trait(one, price: 40, year: 28, top: -3, long: 12, swing: 18), index: index, books: healthy)
    let z = MktInsight.share(one, traits: trait(one, price: 40, year: -35, top: -55, long: -22, swing: 70), index: index, books: ill)
    let p = MktInsight.share(one, traits: trait(one, price: 100, year: 9, top: -8, long: 3, swing: 26), index: index, books: plain)
    ok("a healthy company is strong", score(a) >= 7.5, (score(a), a.rating!.parts.map { "\($0.id) \($0.score ?? -1)" }))
    ok("a sick one is poor", score(z) >= 0 && score(z) < 2.5, (score(z), z.rating!.parts.map { "\($0.id) \($0.score ?? -1)" }))
    ok("a plain one is in the middle", (4.5..<6.5).contains(score(p)), (score(p), p.rating!.parts.map { "\($0.id) \($0.score ?? -1)" }))
    ok("everything known", a.rating!.unknown.isEmpty && z.rating!.unknown.isEmpty, (a.rating!.unknown, z.rating!.unknown))
    ok("no industry figure: its own price stands in", a.rating!.marks.contains { $0.id == "pe" } && !a.rating!.marks.contains { $0.id == "price" })
    for (w, n) in [("healthy", a), ("sick", z), ("plain", p)] { every(w, n) }

    let bought = book([.sales: [100, 106, 112, 120], .profit: [25, 27, 29, 31], .cashIn: [28, 30, 32, 34], .assets: [110, 112, 115, 118], .equity: [-20, -25, -30, -35], .debt: [80, 85, 90, 95], .perShare: [2.5, 2.8, 3.1, 3.4], .shares: [10, 9.7, 9.4, 9.1]])
    let b = MktInsight.share(one, traits: trait(one, price: 75, year: 8, swing: 18), index: index, books: bought)
    ok("below zero after buybacks is no red flag", b.lids.isEmpty && score(b) >= 6 && b.rating!.marks.contains { $0.id == "repay" }, (score(b), b.lids))
    var sunk = ill; sunk.years[MktBookLine.equity.rawValue] = [MktBookPoint(end: "2025-12-31", value: -10, days: 0, filed: nil)]
    ok("below zero with losses is", MktInsight.share(one, traits: nil, index: nil, books: sunk).lids.contains("hole"))

    let own = [MktOwner(name: "Founders", part: 50.4, before: 50.1, day: "Sep 2026"), MktOwner(name: "Funds from abroad", part: 19, before: 20.4, day: "Sep 2026"), MktOwner(name: "Mutual funds", part: 9, before: 8.7, day: "Sep 2026")]
    let q = MktInsight.share(item("INDIA", .india), traits: trait(item("INDIA", .india), price: 40), index: index, books: healthy, ratios: MktMade.ratios, owners: own)
    ok("India: price against its industry", q.rating!.marks.contains { $0.id == "price" } && !q.rating!.marks.contains { $0.id == "pe" })
    ok("India: owners counted", Set(q.rating!.marks.filter { $0.part == "owners" }.map(\.id)) == ["founders", "big"], q.rating!.marks.map(\.id))
    near("India: funds taken together", q.raw["big"]?.v, -1.1, 1e-9)
    every("India", q)
    let bank = MktInsight.share(item("BANK", .india, sector: "Banks"), traits: trait(item("BANK", .india)), index: index, books: healthy, ratios: MktMade.ratios, owners: own)
    ok("a bank has its own scales", bank.rated == .lender && bank.rating!.marks.contains { $0.id == "lent" } && !bank.rating!.marks.contains { ["debt", "cash", "margin", "assets"].contains($0.id) } && !bank.rating!.unknown.contains("Debt"), bank.rating!.unknown)
    ok("a bank's safety rests on the owners' money, not on a calm price alone", bank.rating!.marks.contains { $0.id == "cushion" && $0.part == "safety" } && !q.rating!.marks.contains { $0.id == "cushion" })
    func safety(_ c: Double?) -> Double { MktRating.of(.lender, .us, ["swing": MktRaw(v: 12, said: "")].merging(c.map { ["cushion": MktRaw(v: $0, said: "")] } ?? [:]) { a, _ in a }, lids: []).parts.first { $0.id == "safety" }!.score! }
    ok("a thin cushion pulls a calm bank down", safety(4) < 5 && safety(12) > 8 && safety(9) < safety(12), [safety(4), safety(9), safety(12)])

    func fund(_ s: String, _ m: Mkt = .us, year: Double = 10, swing: Double = 15) -> MktInsight {
        let i = item(s, m, .fund)
        return .fund(i, traits: trait(i, year: year, top: -3, long: 5, swing: swing), index: index, worth: m == .india ? MktMade.worth : nil, about: MktFundFacts.of(i))
    }
    let broad = fund("VOO"), dear = fund("ARKK", year: -10, swing: 42), metal = fund("GLD"), three = fund("TQQQ", year: 60, swing: 60)
    ok("a cheap broad fund is strong", score(broad) >= 7.5, score(broad))
    ok("a dear fund with few names is below average", score(dear) < 5, (score(dear), dear.rating!.parts.map { "\($0.id) \($0.score ?? -1)" }))
    ok("gold is in the middle", (4.5..<7.5).contains(score(metal)), score(metal))
    ok("a geared fund has a lid", score(three) <= 2, score(three))
    ok("a geared fund with nothing known too", (MktInsight.fund(item("TQQQ", .us, .fund), traits: nil, index: nil, worth: nil).rating?.score ?? 9) <= 2)
    ok("the cost is said", broad.points.contains { $0.id == "cost" && $0.side == .good } && dear.points.contains { $0.id == "cost" && $0.side == .bad } && !broad.missing.contains { $0.contains("cost") }, broad.missing)
    ok("an unknown fund: cost is missing", MktInsight.fund(item("ZZZ", .us, .fund), traits: nil, index: nil, worth: nil).missing.contains { $0.contains("cost") })
    let bees = fund("NIFTYBEES", .india)
    ok("India: price against the past counts", bees.rating!.marks.contains { $0.id == "worth" } && score(bees) >= 7, score(bees))
    ok("India: not for gold", !fund("GOLDBEES", .india).rating!.marks.contains { $0.id == "worth" } && !fund("GOLDBEES", .india).missing.contains { $0.contains("companies cost") })
    for (w, n) in [("broad", broad), ("dear", dear), ("metal", metal), ("geared", three), ("bees", bees)] { every(w, n) }
    ok("India: a fund of foreign shares has a lid", fund("MON100", .india).lids == ["extra"] && score(fund("MON100", .india)) <= 5 && fund("VXUS").lids.isEmpty, score(fund("MON100", .india)))
    let fear = item("India VIX", .india, .index)
    ok("an index of fear has no rating", MktInsight.fund(fear, traits: trait(fear), index: index, worth: nil).rating == nil && fear.fear && !item("NIFTY 50", .india, .index).fear)

    let now = MktClock.date("2026-12-22", 700, .india)!, all = MktMade.ipos(now), mood = MktMood.of(all, .india, prices: [:], now: now)
    func named(_ n: String) -> MktIPO { all.first { $0.name == n }! }
    func see(_ i: MktIPO, _ s: MktSheet? = nil, _ v: MktMeasure.View = .day) -> MktInsight { MktInsight.issue(i, s, mood, view: v, now: now) }
    var done = named("Draft Energy"); done.demand = 120
    var s = MktSheet(); s.values = ["qib": 160, "pe": 20, "peers": 28]
    var poor = MktSheet(); poor.values = ["qib": 0.6, "pe": 60, "peers": 28]
    let hot = see(done, s)
    done.demand = 0.8
    let cold = see(done, poor)
    ok("issue: wanted by all", score(hot) >= 7, (score(hot), hot.rating!.parts.map { "\($0.id) \($0.score ?? -1)" }))
    ok("issue: wanted by few", score(cold) >= 0 && score(cold) < score(hot) - 3, score(cold))
    var open = named("Example Finance"); open.demand = 1.2
    ok("issue: few bids on the first day are not held against it", !see(open).rating!.marks.contains { $0.id == "demand" }, see(open).rating!.marks.map(\.id))
    let small = see(named("Placeholder Pumps"))
    ok("issue: small boards have a lid, and bids don't count", small.lids == ["small"] && !small.rating!.unknown.contains("Total subscription") && score(small) <= 5, score(small))
    ok("issue: an empty shell", score(see(named("Example Acquisition"))) == 2.5 && score(see(named("Example Acquisition"), nil, .years)) == 2.5)
    var low = all.first { $0.market == .us && $0.kind != .shell }!; low.price = 5
    ok("issue: under eight dollars has a lid for the years only", see(low, nil, .years).lids.contains("cheap") && !see(low).lids.contains("cheap"))
    let y = see(named("Sample Foods"), MktMade.sheet, .years)
    ok("issue years: a sound company", score(y) >= 6, (score(y), y.rating!.parts.map { "\($0.id) \($0.score ?? -1)" }))
    var r = MktMade.sheet; r.values["profit"] = -40e7; r.values["cashflow"] = -90e7; r.values["salesBefore"] = 1_600e7; r.values["debt"] = 1_400e7; r.values["fresh"] = 0; r.values["pe"] = nil
    let w = see(named("Sample Foods"), r, .years)
    ok("issue years: a loss that eats cash", w.lids.contains("burn") && score(w) <= 4.5, score(w))
    ok("issue years: without the papers no number", see(named("Sample Foods"), nil, .years).rating!.score == nil)
    for (w, n) in [("hot", hot), ("cold", cold), ("small", small), ("years", y), ("loss", w)] { every("issue \(w)", n) }

    var f = MktIPOFilter(); f.sort = .rating
    let best = f.find(all, [:], rated: { $0.name == "Draft Energy" ? 9 : $0.name == "Sample Foods" ? 4 : nil }, now: now).issues.map(\.name)
    ok("issues: best rating first, unknown last", Array(best.prefix(2)) == ["Draft Energy", "Sample Foods"] && best.count == all.filter { $0.now(now) != .rumour }.count, best)
    var past: [(score: Double, gain: Double)] = []
    for n in 0..<6 { past.append((score: 7, gain: Double(n) * 10)) }
    for n in 0..<4 { past.append((score: 3, gain: Double(n) * 4 - 8)) }
    past.append((score: 5, gain: 1))
    let same: [(score: Double, gain: Double)] = Array(repeating: (score: 8, gain: 1), count: 12)
    let record = MktRecord.of(past)
    ok("record: two groups, the one with a single issue left out", record?.groups.map(\.count) == [6, 4] && record?.count == 11, record as Any)
    near("record: average", record?.groups.first?.gain, 25, 1e-9)
    near("record: part that rose", record?.groups.last?.rose, 25, 1e-9)
    ok("record: too few says nothing", MktRecord.of(Array(past.prefix(9))) == nil && MktRecord.of(same) == nil)
    let kept = MktGiven(hot.rating!, at: now)
    ok("kept rating reads back", (try? JSONDecoder().decode(MktGiven.self, from: JSONEncoder().encode(kept))) == kept && !kept.line.isEmpty, kept.line)
    ok("kept rating says why it is held down", MktGiven(small.rating!, at: now).line.isEmpty == false)

    struct Back: Codable { var guides: [MktGuide]; var lids: [MktLid]; var kinds: [String: Double] }
    let back = try? JSONDecoder().decode(Back.self, from: Data(MktGuide.json().utf8))
    ok("the scales as a file", back?.guides == MktRated.allCases.map { MktGuide.of($0) } && back?.lids == MktLid.all && back?.kinds.count == MktBasket.allCases.count)
}

private func checkFunds() {
    let all = MktFundFacts.all
    ok("funds: the whole table reads", all.count >= 80, all.count)
    ok("funds: each once", Set(all.map { "\($0.market)\($0.symbol)" }).count == all.count)
    for f in all {
        ok("fund \(f.symbol): figures make sense", (f.cost.map { $0 >= 0 && $0 < 3 } ?? true) && (f.top10.map { $0 > 0 && $0 <= 100 } ?? true) && (f.size.map { $0 > 5e7 && $0 < 5e13 } ?? true) && (f.since.map { $0 > 1990 && $0 <= 2026 } ?? true) && !f.name.isEmpty, f)
        let k = MktBasket.of(MktItem(market: f.market, kind: .fund, symbol: f.symbol, name: f.name, exchange: "X", key: f.symbol))
        ok("fund \(f.symbol): its kind is known", k != .other || ["ARKK", "ICICIB22"].contains(f.symbol), f.name)
    }
    near("size: ten billion dollars", MktGuide.size(1e10, .us), 3, 1e-9)
    near("size: ten thousand crore rupees", MktGuide.size(1e11, .india), 3, 1e-9)
}

func printSamples() {
    let index = MktTraits(item: MktItem(market: .us, kind: .index, symbol: "X", name: "X", exchange: "X", key: "X"), price: 100, day: 0, week: 0, month: 0, quarter: 0, year: 10, top: -4, low: 10, rsi: 50, fifty: 0, long: 4, swing: 14, busy: 1)
    var out: [(score: Double, line: String)] = []
    for f in MktFundFacts.all {
        let i = MktItem(market: f.market, kind: .fund, symbol: f.symbol, name: f.name, exchange: "X", key: f.symbol)
        let swing: Double = switch MktBasket.of(i) { case .cash: 1; case .bonds: 6; case .broad: 15; case .gold: 16; case .abroad: 20; case .industry: 24; case .silver: 30; case .geared: 55; case .other: 25 }
        var t = index; t.item = i; t.swing = swing
        let r = MktInsight.fund(i, traits: t, index: index, worth: f.market == .india ? MktMade.worth : nil, about: f).rating!
        out.append((r.score ?? -1, "\(r.text)  \(f.market.rawValue) \(f.symbol)  \(MktBasket.of(i).word)  cover \(Int(r.cover * 100))  " + r.parts.map { "\($0.id) \($0.score.map(MktRating.say) ?? "-")" }.joined(separator: " ") + (r.lid.map { "  lid \($0.id)" } ?? "")))
    }
    for o in out.sorted(by: { $0.score > $1.score }) { print(o.line) }
}

func printVectors() {
    struct Case: Codable { var kind: String, market: String, raw: [String: Double], lids: [String], skip: [String], score: Double?, open: Double?, cover: Double, parts: [String: Double] }
    var seed: UInt64 = 20261231
    func next() -> Double { seed = seed &* 6364136223846793005 &+ 1442695040888963407; return Double(seed >> 33) / Double(UInt64(1) << 31) }
    func round(_ v: Double) -> Double { (v * 10000).rounded() / 10000 }
    var out: [Case] = []
    for k in MktRated.allCases {
        for m in [Mkt.india, .us] {
            for n in 0..<25 {
                let known = 0.35 + 0.65 * Double(n) / 24
                var raw: [String: MktRaw] = [:]
                for s in MktGuide.of(k).scales where next() < known {
                    let a = s.line.first![0], z = s.line.last![0]
                    raw[s.id] = MktRaw(v: round(a + (z - a) * (next() * 1.2 - 0.1)), said: "")
                }
                let lids = MktLid.all.map(\.id).filter { _ in next() < 0.08 }
                let skip = MktGuide.of(k).scales.map(\.id).filter { _ in next() < 0.05 }
                let r = MktRating.of(k, m, raw, lids: lids, skip: Set(skip))
                var parts: [String: Double] = [:]
                for p in r.parts { if let v = p.score { parts[p.id] = round(v) } }
                out.append(Case(kind: k.rawValue, market: m.rawValue, raw: raw.mapValues(\.v), lids: lids, skip: Array(Set(skip)).sorted(), score: r.score.map(round), open: r.open.map(round), cover: round(r.cover), parts: parts))
            }
        }
    }
    let e = JSONEncoder(); e.outputFormatting = [.sortedKeys]
    print(String(decoding: try! e.encode(out), as: UTF8.self))
}

func printFunds() {
    struct Row: Codable { var symbol: String, name: String, market: String, basket: String, cost: Double?, size: Double?, top10: Double?, gap: Double?, asof: String }
    let rows = MktFundFacts.all.map { f -> Row in
        let i = MktItem(market: f.market, kind: .fund, symbol: f.symbol, name: f.name, exchange: "X", key: f.symbol)
        return Row(symbol: f.symbol, name: f.name, market: f.market.rawValue, basket: MktBasket.of(i).rawValue, cost: f.cost, size: f.size, top10: f.top10, gap: f.gap, asof: f.asof)
    }
    let e = JSONEncoder(); e.outputFormatting = [.sortedKeys]
    print("[" + rows.map { String(decoding: try! e.encode($0), as: UTF8.self) }.joined(separator: ",\n") + "]")
}
