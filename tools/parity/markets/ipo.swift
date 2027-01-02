import Foundation

private func at(_ k: String, _ h: Int, _ m: Int = 0, _ z: Mkt = .india) -> Date { MktClock.date(k, h * 60 + m, z)! }

func checkIPO() {
    let now = at("2026-12-23", 11)
    let list = """
    {"status":"success","data":[
     {"id":"tileworks-limited-ipo","symbol":"TILEWORKS","name":"Tileworks Limited IPO","status":"open","isin":"INE000A01011","issue_type":"regular","issue_size":420.5,"industry":"Ceramic tiles","minimum_price":95,"maximum_price":100,"bidding_start_date":"2026-12-22","bidding_end_date":"2026-12-24","total_subscription":"1.27"},
     {"id":"smallpipe-limited-ipo","name":"Smallpipe Limited","status":"upcoming","issue_type":"sme","issue_size":32,"minimum_price":0,"maximum_price":0,"bidding_start_date":"2026-12-29","bidding_end_date":"2026-12-31","total_subscription":"0"},
     {"name":"No slug"}],
     "meta_data":{"page":{"page_number":1,"total_pages":3,"records":30,"total_records":71}}}
    """
    let got = MktIPORead.upstox(list: d(list), now)
    ok("two issues, three pages", got.issues.count == 2 && got.pages == 3, "\(got.issues.count) \(got.pages)")
    guard let tile = got.issues.first, let pipe = got.issues.last else { return }
    ok("name without IPO and Limited", tile.name == "Tileworks", tile.name)
    near("crore to rupees", tile.size, 420.5e7)
    near("demand from text", tile.demand, 1.27)
    ok("its sector", tile.sector == "Building", tile.sector ?? "nil")
    ok("no price yet is not zero", pipe.high == nil && pipe.priceText == "Not announced", pipe.priceText)
    ok("no demand before the opening", pipe.demand == nil)
    ok("a small one, exchange not named", pipe.board == .sme && pipe.board.small)
    ok("price range in words", tile.priceText == "₹95.00 to 100" || tile.priceText == "₹95.00 to 100.00", tile.priceText)
    ok("junk is no list", MktIPORead.upstox(list: d("<html>"), now).issues.isEmpty)

    let detail = """
    {"status":"success","data":{"id":"tileworks-limited-ipo","symbol":"TILEWORKS","name":"Tileworks Limited IPO","status":"open","issue_type":"regular","issue_size":420.5,"minimum_price":95,"maximum_price":100,"bidding_start_date":"2026-12-22","bidding_end_date":"2026-12-24","total_subscription":"2.5","face_value":10,"tick_size":1,"lot_size":148,"minimum_quantity":148,"listing_price":null,"listing_exchange":"NSE,BSE",
      "rhp_url":"https://example.com/rhp.pdf","drhp_url":"javascript:alert(1)","timeline":{"allotment_date":"2026-12-28","refund_initiation_date":"2026-12-29","listing_date":"2026-12-30"},"registrar_info":{"name":"Regis","website":"www.example.com"}}}
    """
    let full = MktIPORead.upstox(one: d(detail), now)
    let tiles = full.map { tile.with($0) } ?? tile
    ok("details added to the list entry", tiles.lot == 148 && tiles.allots == "2026-12-28" && tiles.isin == "INE000A01011", tiles)
    ok("only web links", tiles.papers.map(\.name) == ["Final prospectus (RHP)"], tiles.papers)
    ok("registrar's page", tiles.registrarSite == "https://www.example.com", tiles.registrarSite ?? "nil")

    ok("open while bids run", tiles.now(now) == .open)
    ok("not yet at 09:59", tiles.now(at("2026-12-22", 9, 59)) == .upcoming)
    ok("open at ten", tiles.now(at("2026-12-22", 10)) == .open)
    ok("closed from 17:00 on the last day", tiles.now(at("2026-12-24", 17)) == .closed)
    ok("allotted the day after", tiles.now(at("2026-12-29", 9)) == .allotted)
    ok("not listed at 09:59", tiles.now(at("2026-12-30", 9, 59)) == .allotted)
    ok("listed at ten", tiles.now(at("2026-12-30", 10)) == .listed)
    var off = tiles; off.state = .withdrawn
    ok("called off stays off", off.now(at("2027-01-30", 10)) == .withdrawn)

    let days = tile.days()
    func one(_ n: String, _ l: [MktIPODay]) -> MktIPODay? { l.first { $0.name == n } }
    ok("allotment worked out", one("Allotment", days)?.day == "2026-12-28" && one("Allotment", days)?.guess == true, days)
    ok("listing worked out", one("Listing", days)?.day == "2026-12-30" && one("Listing", days)?.guess == true, days)
    ok("announced dates are not guesses", one("Listing", tiles.days())?.guess == false)
    ok("anchor shares after 30 days", one("Half of the anchor shares free", days)?.day == "2027-01-27", days)
    ok("the rest after 90 days", one("Rest of the anchor shares free", days)?.day == "2027-03-28", days)
    ok("no anchor dates for a small issue", !pipe.days().contains { $0.name.contains("anchor") })

    func bid(_ w: MktBidder, _ i: MktIPO) -> String { i.bid(w).map { "\(Int($0.shares))-\($0.most.map { "\(Int($0))" } ?? "")" } ?? "none" }
    near("one lot in money", tiles.ticket, 14_800)
    ok("retail 1 to 13 lots", bid(.retail, tiles) == "148-1924", bid(.retail, tiles))
    ok("small NII 14 to 67 lots", bid(.small, tiles) == "2072-9916", bid(.small, tiles))
    ok("big NII from 68 lots", bid(.big, tiles) == "10064-", bid(.big, tiles))
    ok("funds have no size", tiles.bid(.funds) == nil)
    var sme = pipe; sme.high = 100; sme.lot = 1200; sme.least = 2400
    ok("small issue, retail: two lots only", bid(.retail, sme) == "2400-2400", bid(.retail, sme))
    ok("small issue, small NII from three lots", bid(.small, sme) == "3600-9600", bid(.small, sme))
    ok("no price, no bid", pipe.bid(.retail) == nil)
    var exact = tiles; exact.high = 100; exact.lot = 100; exact.least = 100
    ok("exactly 2 lakh is still retail", bid(.retail, exact) == "100-2000" && bid(.small, exact) == "2100-10000", bid(.small, exact))
    ok("the rules in force", MktIPOBook.on("2026-12-24").retailMost == 200_000)

    let mass = """
    {"results":[
     {"ticker":"HLIO","issuer_name":"Heliotrope Bio Inc.","ipo_status":"history","final_issue_price":18,"lowest_offer_price":15,"highest_offer_price":17,"listing_date":"2026-12-10","announced_date":"2026-11-12","primary_exchange":"XNAS","security_description":"Common Stock","total_offer_size":180000000,"max_shares_offered":10000000,"shares_outstanding":100000000,"lot_size":100,"currency_code":"USD"},
     {"ticker":"BRQU","issuer_name":"Barque Acquisition Corp. II","ipo_status":"new","final_issue_price":10,"listing_date":"2026-12-28","primary_exchange":"XNYS","security_description":"Units"},
     {"ticker":"KITE","issuer_name":"Kitefin Holdings Ltd","ipo_status":"pending","lowest_offer_price":20,"highest_offer_price":22,"listing_date":"2026-12-29","primary_exchange":"XNYS","security_description":"American Depositary Shares"},
     {"issuer_name":"Rumour Mill Inc","ipo_status":"rumor"},
     {"ticker":"GONE","issuer_name":"Gone Foods Inc","ipo_status":"withdrawn"}]}
    """
    let us = MktIPORead.massive(d(mass), now)
    ok("five US issues", us.count == 5, us.count)
    let helio = us[0], barque = us[1], kite = us[2]
    ok("listed, Nasdaq, health", helio.state == .listed && helio.board == .nasdaq && helio.sector == "Health", helio)
    near("18 against 15 to 17", helio.revision, (18.0 / 17 - 1) * 100)
    ok("an empty shell has no sector", barque.kind == .shell && barque.sector == nil && barque.state == .priced, barque)
    ok("a foreign company", kite.kind == .foreign && kite.now(now) == .upcoming)
    ok("rumour and withdrawn", us[3].state == .rumour && us[4].state == .withdrawn)
    let late = helio.days().last
    ok("180 days in the US", late?.day == "2027-06-08" && late?.guess == true, late as Any)
    ok("US issues have no Indian bids", helio.bid(.retail) == nil)

    let fin = """
    {"ipoCalendar":[{"symbol":"HLIO","date":"2026-12-10","exchange":"NASDAQ Global","name":"Heliotrope Bio Inc","status":"priced","price":"18.00","numberOfShares":10000000,"totalSharesValue":180000000},
     {"symbol":"KITE","date":"2026-12-29","exchange":"NYSE","name":"Kitefin Holdings Ltd","status":"expected","price":"24.00-26.00","numberOfShares":5000000,"totalSharesValue":130000000},
     {"symbol":"","date":"2026-12-20","exchange":"","name":"Papergate Software Inc","status":"filed","price":"","numberOfShares":0,"totalSharesValue":50000000}]}
    """
    let cal = MktIPORead.finnhub(d(fin), now)
    ok("text price and range", cal[0].price == 18 && cal[1].low == 24 && cal[1].high == 26 && cal[2].high == nil, cal)
    ok("a filing has no listing day", cal[2].files == "2026-12-20" && cal[2].lists == nil && cal[2].symbol == nil)

    let edgar = """
    {"hits":{"total":{"value":3},"hits":[
     {"_source":{"ciks":["0002111009"],"display_names":["Barque Acquisition Corp. II  (BRQU, BRQU-UN)  (CIK 0002111009)"],"form":"S-1","file_date":"2026-11-20","sics":["6770"],"adsh":"0001213900-26-111111"}},
     {"_source":{"ciks":["0002222222"],"display_names":["Papergate Software Inc  (CIK 0002222222)"],"form":"S-1/A","file_date":"2026-12-21","sics":["7372"],"adsh":"0001213900-26-222223"}},
     {"_source":{"ciks":["0002222222"],"display_names":["Papergate Software Inc  (CIK 0002222222)"],"form":"S-1","file_date":"2026-12-01","sics":["7372"],"adsh":"0001213900-26-222222"}}]}}
    """
    let filed = MktIPORead.edgar(d(edgar), now)
    ok("one entry a company, newest paper", filed.count == 2 && filed[0].name == "Papergate Software Inc" && filed[0].files == "2026-12-21", filed)
    ok("its page at the regulator", filed[0].papers.first?.link == "https://www.sec.gov/Archives/edgar/data/2222222/000121390026222223/0001213900-26-222223-index.htm", filed[0].papers)
    ok("software is technology", filed[0].sector == "Technology")

    let book = MktIPORead.merge(MktIPORead.merge(us, cal), filed)
    ok("nobody twice", book.count == 6, book.map(\.name))
    ok("the better source keeps its place", book.first { $0.symbol == "KITE" }?.source == "Massive")
    ok("its price range stays", book.first { $0.symbol == "KITE" }?.high == 22)
    ok("a paper does not undo a price", book.first { $0.symbol == "BRQU" }?.state == .priced)
    ok("the paper is added", book.first { $0.symbol == "BRQU" }?.papers.count == 1)
    var moved = kite; moved.low = 24; moved.high = 26
    let after = MktIPORead.merge(book, [moved]).first { $0.symbol == "KITE" }!
    ok("the first range is kept", after.high == 26 && after.firstHigh == 22 && after.firstLow == 20, after)
    var set = moved; set.price = 27; set.state = .priced
    near("the final price against the first range", MktIPORead.merge([after], [set])[0].revision, (27.0 / 22 - 1) * 100)
    ok("twice the same list changes nothing", MktIPORead.merge(book, us).count == book.count)

    let all = [tiles, sme] + book
    var f = MktIPOFilter()
    func names(_ f: MktIPOFilter, _ s: [String: MktSheet] = [:]) -> [String] { f.find(all, s, now: now).issues.map(\.name) }
    ok("all but rumours", names(f).count == 7, names(f))
    f.part = .now; ok("open: bids running or priced", Set(names(f)) == ["Tileworks", "Barque Acquisition Corp. II"], names(f))
    f.part = .coming; ok("upcoming", Set(names(f)) == ["Smallpipe", "Kitefin Holdings"], names(f))
    f.part = .listed; ok("listed", names(f) == ["Heliotrope Bio Inc."], names(f))
    f.part = .all; f.market = .india; ok("India only", Set(names(f)) == ["Tileworks", "Smallpipe"], names(f))
    f.boards = [.sme]; ok("SME only", names(f) == ["Smallpipe"]); ok("one kind of filter on", f.count == 1, f.count)
    f.clear(); ok("clearing keeps the market", f.market == .india && f.count == 0)
    f.demands = [.few]
    let found = f.find(all, [:], now: now)
    ok("demand 1 to 10; the unknown one is counted", found.issues.map(\.name) == ["Tileworks"] && found.unknown == 1, found.unknown)
    f = MktIPOFilter(); f.kinds = [.shell]; ok("shells", names(f) == ["Barque Acquisition Corp. II"])
    f = MktIPOFilter(); f.against = [.above]; ok("above the range", names(f) == ["Heliotrope Bio Inc."], names(f))
    f = MktIPOFilter(); f.sizes = [.middle]; f.market = .india; ok("250 to 1,000 crore", names(f) == ["Tileworks"], names(f))
    f = MktIPOFilter(); f.words = "kite"; ok("by name", names(f) == ["Kitefin Holdings"], names(f))
    f = MktIPOFilter(); f.fresh = true
    ok("new money, from his own notes", names(f, [tiles.id: MktSheet(values: ["fresh": 80])]) == ["Tileworks"], names(f, [tiles.id: MktSheet(values: ["fresh": 80])]))
    f = MktIPOFilter(); f.sort = .closing
    ok("nearest date first", Array(names(f).prefix(1)) == ["Tileworks"], names(f))
    f.sort = .size; ok("largest first, both countries in one order", names(f).first == "Heliotrope Bio Inc.", names(f))
    f.sort = .name; ok("by name", names(f) == names(f).sorted())
    f.sort = .demand; ok("no figure goes last", names(f).first == "Tileworks")
    for s in MktIPOFilter.Sort.allCases { f.sort = s; ok("sort \(s.rawValue) loses nobody", names(f).count == 7, names(f).count) }
    ok("sorting fits the market", !MktIPOFilter.Sort.offered(.us).contains(.demand) && !MktIPOFilter.Sort.offered(.india).contains(.against))
    ok("sizes in words", MktIPOFilter.Size.middle.word(.india) == "₹250 crore to 1,000 crore", MktIPOFilter.Size.middle.word(.india))

    let ids = Set(MktField.all.map(\.id))
    ok("no score twice", Set(MktMeasure.all.map(\.id)).count == MktMeasure.all.count)
    for m in MktMeasure.all {
        ok("\(m.id): why it matters", m.why.count > 30 && !m.how.isEmpty, m.why)
        ok("\(m.id): its fields exist", m.fields.allSatisfy(ids.contains), m.fields)
        ok("\(m.id): a source", !m.sources.isEmpty || m.proof == .open || m.proof == .misleading, m.id)
        ok("\(m.id): tells nobody what to do", !["should buy", "should apply", "avoid this", "good buy", "we recommend"].contains { m.why.lowercased().contains($0) })
        ok("\(m.id): in a view", !m.views.isEmpty)
    }
    let order: [MktMeasure.Proof] = [.strong, .some, .weak, .misleading, .open]
    for v in MktMeasure.View.allCases {
        let l = MktMeasure.of(tiles, v).map { order.firstIndex(of: $0.proof) ?? 9 }
        ok("best proven first, \(v)", l == l.sorted() && !l.isEmpty, l)
    }
    ok("India sees no US score", !MktMeasure.of(tiles).contains { $0.id == "against" } && !MktMeasure.of(helio).contains { $0.id == "demand" })

    var s = MktSheet(); s.values = ["pe": 40, "peers": 32, "sales": 800e7, "salesBefore": 640e7, "profit": 60e7, "cashflow": 45e7, "equity": 300e7, "debt": 150e7, "fresh": 70, "ownBefore": 82.5, "ownAfter": 61, "founded": 2004]
    func say(_ id: String, _ i: MktIPO = tiles, _ s: MktSheet? = s, _ mood: MktMood = .init()) -> MktReading { MktFacts.read(MktMeasure.named(id)!, i, s, mood) }
    ok("P/E with its peers", say("pe").text == "40×" && say("pe").note == "Similar companies 32×, so 25% more", say("pe"))
    ok("margin", say("margin").text == "7.5%", say("margin"))
    ok("growth", say("growth").text == "+25%", say("growth"))
    ok("return worked out", say("ronw").text == "20%" || say("ronw").text == "20.0%", say("ronw"))
    ok("debt to equity", say("debt").text == "0.5×", say("debt"))
    ok("cash against profit", say("cash").text == "75%", say("cash"))
    ok("age", say("age").text == "22 years", say("age"))
    ok("new money", say("fresh").text == "70% new" && say("fresh").note == "30% goes to owners who sell", say("fresh"))
    ok("owners after", say("owners").text == "61%" || say("owners").text == "61.0%", say("owners"))
    ok("typed is marked typed", say("pe").typed && !say("demand").typed)
    ok("nothing typed, nothing claimed", MktMeasure.of(tiles).filter { !$0.fields.isEmpty }.allSatisfy { !MktFacts.read($0, tiles, nil, .init()).known })
    ok("a loss is a loss", say("margin", tiles, MktSheet(values: ["profit": -5e7])).text == "Loss")
    ok("no P/E without a profit", say("pe", tiles, MktSheet(values: ["pe": -3])).text == "No profit")
    ok("demand and what happened to others", say("demand").text == "2.5×" && say("demand").past?.contains("median") == true, say("demand"))
    ok("small issues have no such record", say("demand", { var x = sme; x.demand = 40; return x }()).past == nil)
    ok("US price above the range", say("against", helio).text == "+6%", say("against", helio))
    ok("part free to trade", say("float", helio).text == "10%" || say("float", helio).text == "10.0%", say("float", helio))
    ok("grey premium is never a number", say("grey").text == nil)
    ok("not a SPAC", say("shell", helio).text == "No" && say("shell", barque).text == "Yes")

    func old(_ n: Int, _ price: Double, _ first: Double) -> MktIPO {
        var i = MktIPO(id: "india:old\(n)", market: .india, name: "Old \(n)", state: .listed, board: .main, source: "Upstox", seen: now)
        i.price = price; i.first = first; i.lists = "2026-1\(n % 2 + 1)-0\(n + 1)"; return i
    }
    let past = [old(0, 100, 120), old(1, 100, 90), old(2, 200, 220), old(3, 50, 55), old(4, 100, 110)]
    let mood = MktMood.of(past, .india, prices: ["india:old0": 90, "india:old1": 80, "india:old2": 230, "india:old3": 60], now: now)
    near("average first day", mood.gain, (20.0 - 10 + 10 + 10 + 10) / 5)
    near("half below their price", mood.under, 50)
    ok("in words", mood.text == "+8%" && mood.priced == 4, mood)
    ok("four are too few", MktMood.of(Array(past.prefix(4)), .india, prices: [:], now: now).text == nil)
    ok("only what listed before", MktMood.of(past, .india, prices: [:], now: now, before: "2026-12-01").count == 3, MktMood.of(past, .india, prices: [:], now: now, before: "2026-12-01").count)
    var sheets: [String: MktSheet] = [:]
    sheets["india:old0"] = MktSheet(notes: ["banks": "Alpha Capital Ltd, Beta"]); sheets["india:old1"] = MktSheet(notes: ["banks": "Gamma"]); sheets[tiles.id] = MktSheet(notes: ["banks": "alpha capital"])
    let bank = MktFacts.banks(tiles, past, sheets, prices: [:], now: now)
    ok("the same lead banker", bank.count == 1 && abs((bank.gain ?? 0) - 20) < 0.001, bank)

    let mu = MktSay.minus
    let say2: [(String, String, String)] = [
        ("Indian commas", MktSay.price(124310.5, .india), "1,24,310.50"), ("US commas", MktSay.price(124310.5, .us), "124,310.50"),
        ("rupees", MktSay.money(14800, .india), "₹14,800"), ("less than nothing", MktSay.money(-14820.25, .india), mu + "₹14,820.25"),
        ("crore", MktSay.big(420.5e7, .india), "₹420 crore"), ("lakh", MktSay.big(3.2e5, .india), "₹3.2 lakh"), ("billion", MktSay.big(1.24e9, .us), "$1.24B"),
        ("up", MktSay.change(1.239), "+1.24%"), ("down", MktSay.change(-0.6), mu + "0.60%"), ("flat has no sign", MktSay.change(-0.001), "0.00%"),
    ]
    for (n, a, b) in say2 { ok(n, a == b, "\(a), want \(b)") }

    func rate(_ id: String, _ g: MktRate.Group, _ v: Double, _ day: String) -> MktRate {
        MktRate(id: id, name: id, market: .india, group: g, value: v, day: day, source: "Test")
    }
    var rbook = MktRateBook()
    rbook.add([rate("in.91", .bills, 5.35, "2026-12-23"), rate("in.91", .bills, 5.33, "2026-12-24"),
              rate("fx.usdinr", .currency, 92.80, "2026-12-23"), rate("fx.usdinr", .currency, 92.89, "2026-12-24"),
              rate("in.call", .overnight, 6.15, "2026-12-23"), rate("in.call", .overnight, 6.15, "2026-12-24")])
    let say3: [(String, String, String)] = [
        ("points up", MktSay.move(67.06, .india), "+67.06"), ("points down", MktSay.move(-1204.5, .india), mu + "1,204.50"), ("no move", MktSay.move(0, .us), "0.00"),
        ("option price", MktSay.fixed(105, .india), "105.00"), ("small option price", MktSay.fixed(0.5, .india), "0.50"),
        ("a rate", rate("x", .bills, 5.33, "2026-12-24").text, "5.33%"), ("a dollar", rate("x", .currency, 92.89, "2026-12-24").text, "92.89"),
        ("a rate moves in points", rbook.moved(rbook.newest["in.91"]!) ?? "none", mu + "0.02 pt"),
        ("the dollar in per cent", rbook.moved(rbook.newest["fx.usdinr"]!) ?? "none", "+0.10%"),
        ("a rate that stood still", rbook.moved(rbook.newest["in.call"]!) ?? "none", "No change"),
    ]
    for (n, a, b) in say3 { ok(n, a == b, "\(a), want \(b)") }

    ok("headline with the whole name", MktIPORead.names("Sample Foods issue asked for 3.4 times", "Sample Foods Limited"), "missed")
    ok("headline with only half the name", !MktIPORead.names("Foods makers rise", "Sample Foods Limited"), "matched")
    ok("a name inside a longer word", !MktIPORead.names("Metalsmiths gain", "Metals Ltd"), "matched")

    let ist = MktMade.ipos(MktMade.now).filter { $0.market == .india }
    func worked(_ a: String, _ b: String) -> Int {
        var k = a, n = 0
        while k < b { k = MktClock.later(k, 1, .india)!; if MktClock.session(k, .india) != nil { n += 1 } }
        return n
    }
    ok("a weekend and Christmas are not counted", worked("2026-12-24", "2026-12-30") == 3)
    for i in ist {
        ok("dates of \(i.name)", worked(i.closes!, i.allots!) == 1 && worked(i.closes!, i.lists!) == 3 && [i.opens!, i.closes!, i.allots!, i.lists!].allSatisfy { MktClock.session($0, .india) != nil }, "\(i.closes ?? "?") \(i.allots ?? "?") \(i.lists ?? "?")")
    }
}
