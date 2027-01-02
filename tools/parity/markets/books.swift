import Foundation

func checkBooks() {
    typealias P = MktBookPoint
    func p(_ end: String, _ v: Double, _ days: Int = 365) -> P { P(end: end, value: v, days: days, filed: nil) }
    func j(_ s: String) -> Data { Data(s.utf8) }
    func fact(_ s: String?, _ e: String, _ v: Double, _ f: String) -> MktSEC.Fact { MktSEC.Fact(start: s, end: e, value: v, filed: f) }

    let raw = j(#"{"cik":1,"units":{"USD":[{"start":"2025-01-01","end":"2025-03-31","val":10,"filed":"2025-05-01"},{"end":"2025-03-31","val":7,"filed":"2025-05-01"},{"start":"2025-01-01","end":"2025-06-30","filed":"2025-08-01"},{"start":"2025-01-01","end":"soon","val":3,"filed":"2025-08-01"},{"start":"2025-01-01","end":"2025-06-30","val":3}]}}"#)
    let got = MktSEC.facts(raw)
    ok("only whole facts are read", got == [fact("2025-01-01", "2025-03-31", 10, "2025-05-01"), fact(nil, "2025-03-31", 7, "2025-05-01")], got)
    near("per share", MktSEC.facts(j(#"{"units":{"USD/shares":[{"start":"2025-01-01","end":"2025-03-31","val":1.25,"filed":"2025-05-01"}]}}"#)).first?.value, 1.25)
    ok("another currency is left out", MktSEC.facts(j(#"{"units":{"EUR":[{"end":"2025-03-31","val":1,"filed":"2025-05-01"}]}}"#)).isEmpty)
    ok("no facts from rubbish", MktSEC.facts(j("<html>")).isEmpty && MktSEC.facts(j("{}")).isEmpty)
    for l in MktBookLine.allCases { for t in MktSEC.tags(l) { ok("the SEC may be asked for \(t)", MktSEC.ask(320193, t)?.url.absoluteString == "https://data.sec.gov/api/xbrl/companyconcept/CIK0000320193/us-gaap/\(t).json") } }

    var run: [MktSEC.Fact] = [fact("2025-01-01", "2025-12-31", 72, "2026-05-01")]
    for (e, v, f) in [("2025-03-31", 10.0, "2025-05-01"), ("2025-06-30", 25, "2025-08-01"), ("2025-09-30", 45, "2025-11-01"), ("2025-12-31", 70, "2026-02-01")] { run.append(fact("2025-01-01", e, v, f)) }
    run.append(fact("2026-01-01", "2026-03-31", 12, "2026-05-01")); run.append(fact("2026-01-01", "2026-06-30", 30, "2026-08-01"))
    let cash = MktSEC.sort(run, .cashIn)
    ok("quarters filled in", cash.quarters.map(\.value) == [10, 15, 20, 27, 12, 18], cash.quarters)
    ok("their last days", cash.quarters.map(\.end) == ["2025-03-31", "2025-06-30", "2025-09-30", "2025-12-31", "2026-03-31", "2026-06-30"], cash.quarters)
    ok("the later filing counts", cash.years.map(\.value) == [72] && cash.years.first?.filed == "2026-05-01", cash.years)
    ok("the order does not matter", MktSEC.sort(run.reversed(), .cashIn) == cash)
    let told = MktSEC.sort(run + [fact("2025-04-01", "2025-06-30", 14.9, "2025-08-01")], .cashIn)
    near("a quarter told on its own goes first", told.quarters.dropFirst().first?.value, 14.9)
    let hole = MktSEC.sort(run.filter { $0.end != "2025-06-30" }, .cashIn)
    ok("no quarter out of a half year", hole.quarters.map(\.value) == [10, 27, 12, 18], hole.quarters)
    ok("per share is never taken off", MktSEC.sort(run, .perShare).quarters.map(\.value) == [10, 12], MktSEC.sort(run, .perShare).quarters)
    ok("nor are average shares", MktSEC.sort(run, .shares).quarters.map(\.value) == [10, 12] && MktSEC.sort(run, .shares).years.map(\.value) == [72])
    ok("nothing from nothing", MktSEC.sort([], .sales).years.isEmpty && MktSEC.sort([], .assets).quarters.isEmpty)

    let days: [MktSEC.Fact] = [fact(nil, "2023-09-30", 1, "2023-11-01"), fact(nil, "2024-09-28", 2, "2024-11-01"), fact(nil, "2025-06-28", 3, "2025-08-01"), fact(nil, "2025-09-27", 4, "2025-11-01"), fact(nil, "2024-09-28", 2.5, "2025-11-01")]
    let had = MktSEC.sort(days, .assets)
    ok("one day a year", had.years.map(\.value) == [1, 2.5, 4], had.years); ok("every day told", had.quarters.map(\.value) == [1, 2.5, 3, 4] && had.quarters.allSatisfy { $0.days == 0 }, had.quarters)
    ok("shares of one day too", MktSEC.sort(days, .shares).years.map(\.value) == [1, 2.5, 4])

    let old = [fact(nil, "2018-12-31", 1, "2019-02-01")], new = [fact(nil, "2026-09-30", 2, "2026-11-01")]
    ok("the newer tag wins", MktSEC.better(old, new) == new && MktSEC.better(new, old) == new && MktSEC.better([], old) == old && MktSEC.better(old, []) == old)
    ok("the first tag stays when both are as new", MktSEC.better(new, [fact(nil, "2026-09-30", 9, "2026-11-01")]) == new)
    let now = day("2026-12-25", .us)
    ok("fresh", MktSEC.fresh(new, now) && MktSEC.fresh([fact(nil, "2026-05-20", 1, "")], now) && !MktSEC.fresh([fact(nil, "2026-05-18", 1, "")], now) && !MktSEC.fresh(old, now) && !MktSEC.fresh([], now))

    var b = MktBooks(item: "x", source: "test")
    ok("empty", b.isEmpty && b.lines.isEmpty && b.recent(.sales) == nil && b.free == nil && b.guess() == nil && b.filed == nil)
    b.quarters["cashIn"] = cash.quarters; b.years["cashIn"] = cash.years
    near("four quarters in a row", b.recent(.cashIn), 77); ok("last filed", b.filed == "2026-08-01", b.filed as Any); ok("its lines", b.lines == [.cashIn], b.lines)
    b.quarters["cashIn"] = hole.quarters; near("a hole: the last whole year", b.recent(.cashIn), 72)
    b.quarters["cashIn"] = Array(cash.quarters.prefix(4)); b.years["cashIn"] = [p("2025-12-31", 71)]; near("the year itself when it ends as late", b.recent(.cashIn), 71)
    b.quarters["assets"] = [p("2026-06-30", 5, 0)]; b.years["assets"] = [p("2025-12-31", 4, 0)]; near("one day: the newest", b.recent(.assets), 5)
    b.quarters["assets"] = [p("2025-06-30", 5, 0)]; near("one day: the year when newer", b.recent(.assets), 4)

    let g = [p("2023-12-31", -5), p("2024-12-31", 100), p("2025-09-30", 90), p("2025-12-31", 120)]
    near("grew", MktBooks.grew(g, 3), 20); ok("not against a loss, nor without a year before", MktBooks.grew(g, 1) == nil && MktBooks.grew(g, 0) == nil && MktBooks.grew(g, 2) == nil && MktBooks.grew(g, 9) == nil)
    near("grew over 52 weeks", MktBooks.grew([p("2024-09-28", 80), p("2025-09-27", 60)], 1), -25)

    var c = MktBooks(item: "x", source: "test")
    func put(_ l: MktBookLine, _ v: Double, _ end: String = "2025-12-31") { c.years[l.rawValue] = [p(end, v, l.still ? 0 : 365)] }
    put(.cashIn, 100); ok("no shares, no guess", c.guess() == nil)
    put(.profit, 40); put(.perShare, 2); near("shares out of profit", c.count, 20); put(.cash, 20)
    let part = c.guess(); near("cash as it came", part?.guess.cash, 100); near("cash held off the debt", part?.guess.debt, -20); ok("two parts missing", part?.missing.count == 2 && part?.missing.first?.contains("equipment") == true && part?.missing.last?.contains("loans") == true, part?.missing as Any)
    put(.spent, 30); put(.debt, 50); let whole = c.guess()
    near("left after equipment", c.free, 70); near("its cash", whole?.guess.cash, 70); near("debt less cash", whole?.guess.debt, 30); near("its shares", whole?.guess.shares, 20); ok("nothing missing", whole?.missing == [], whole?.missing as Any)
    near("ratio", c.ratio(.profit, .cashIn), 40); ok("no ratio to nothing", c.ratio(.profit, .sales) == nil)
    put(.equity, -10); ok("no ratio to less than nothing", c.ratio(.profit, .equity) == nil)
    put(.profit, -40); put(.perShare, -2); near("shares out of a loss", c.count, 20); put(.perShare, 2); ok("signs that disagree", c.count == nil)
    put(.perShare, 0); ok("no profit per share", c.count == nil); put(.perShare, -2, "2024-12-31"); ok("another year's profit per share", c.count == nil)
    put(.shares, 25); near("shares as told go first", c.count, 25)
    ok("accounts survive saving", (try? JSONDecoder().decode(MktBooks.self, from: JSONEncoder().encode(c))) == c)

    typealias U = MktUpstox
    for (s, e) in [("Mar 2025", "2025-03-31"), ("Feb 2024", "2024-02-29"), ("Feb 2025", "2025-02-28"), ("Feb 2100", "2100-02-28"), ("Dec 2025", "2025-12-31"), ("June 2025", "2025-06-30")] { ok("ended \(s)", U.ended(s) == e, U.ended(s) as Any) }
    for s in ["2025", "Foo 2025", "Mar 25", "Mar 1800", "", "31 Mar 2025"] { ok("no period in “\(s)”", U.ended(s) == nil, U.ended(s) as Any) }
    ok("no period at all", U.ended(nil) == nil)
    func income(_ unit: String, _ time: String) -> Data {
        j(#"{"data":{"type":"consolidated","time_period":"\#(time)","units_in":"\#(unit)","income_statement":[{"category":"revenue","history":[{"value":120,"period":"Mar 2026"},{"value":100,"period":"Mar 2025"}]},{"category":"operating_profit","history":[{"value":30,"period":"Mar 2026"}]},{"category":"net_profit","history":[{"value":20,"period":"Mar 2026"}]},{"category":"other","history":[{"value":1,"period":"Mar 2026"}]}],"full_statement":[{"particular":"EPS - Basic","history":[{"value":9,"period":"Mar 2026"}]},{"particular":"EPS - Diluted","history":[{"value":8,"period":"Mar 2026"}]}]}}"#)
    }
    var u = MktBooks(item: "x", source: "Upstox")
    for unit in ["lakh", "million", "thousand", "rupees"] { U.books(income(unit, "yearly"), into: &u); ok("“\(unit)” is refused", u.isEmpty, u.lines) }
    U.books(income("crore", "yearly"), into: &u)
    ok("crore, oldest first", u.years(.sales) == [p("2025-03-31", 1e9), p("2026-03-31", 1.2e9)], u.years(.sales)); near("per share is not in crore", u.recent(.perShare), 8); near("grew", MktBooks.grew(u.years(.sales), 1), 20)
    near("shares, 20 crore over 8", u.count, 2.5e7); ok("only known lines", u.lines == [.sales, .running, .profit, .perShare], u.lines)
    let before = u.years; U.books(income("Crore", "quarterly"), into: &u)
    ok("quarters beside the years", u.years == before && u.quarters(.sales).map(\.days) == [91, 91] && u.quarters(.perShare).isEmpty, u.quarters)
    U.books(j(#"{"data":{"units_in":"crore","history":[{"total_asset":50,"total_liability":30,"period":"Mar 2026"},{"total_asset":40,"period":"Mar 2025"}]}}"#), into: &u)
    ok("what it has, and what is left for its owners", u.years(.assets).map(\.value) == [4e8, 5e8] && u.years(.equity) == [p("2026-03-31", 2e8, 0)], u.years(.equity))
    U.books(j(#"{"data":{"units_in":"crore","cash_flow":[{"category":"investing","history":[{"value":-9,"period":"Mar 2026"}]},{"category":"operating","history":[{"value":25,"period":"Mar 2026"}]}],"full_statement":[{"particular":"Cash (End of the year)","history":[{"value":6,"period":"Mar 2026"}]}]}}"#), into: &u)
    near("cash that came in", u.recent(.cashIn), 2.5e8); near("cash at the end", u.recent(.cash), 6e7); ok("told what is missing", u.guess()?.missing.count == 2)
    let same = u; U.books(j("no"), into: &u); U.books(j(#"{"data":{"units_in":"crore","income_statement":[{"category":"revenue","history":[]}]}}"#), into: &u); ok("an empty answer changes nothing", u == same)
    let own = U.owners(j(#"{"data":[{"category":"fii","history":[{"period":"Jun 2026","value":21},{"period":"Sep 2026","value":20}]},{"category":"promoters","history":[{"period":"Sep 2026","value":50}]},{"category":"new_kind","history":[{"period":"Sep 2026","value":30}]},{"category":"mutual_funds","history":[]}]}"#))
    ok("owners, largest first", own.map(\.name) == ["Founders and their group", "New Kind", "Funds from abroad"] && own.map(\.part) == [50, 30, 20], own); ok("a quarter earlier", own.last?.before == 21 && own.first?.before == nil && own.last?.day == "Sep 2026", own); ok("no owners in rubbish", U.owners(j("x")).isEmpty)
    let isin = "INE002A01018"
    for w in ["income-statement", "balance-sheet", "cash-flow"] { ok("\(w) may be asked", U.statement(isin, w)?.url.absoluteString.hasPrefix("https://api.upstox.com/v2/fundamentals/\(isin)/\(w)?type=consolidated") == true) }
    ok("by quarter", U.statement(isin, "income-statement", quarterly: true)?.url.query == "type=consolidated&time_period=quarterly"); ok("owners may be asked", U.owners(isin)?.url.path == "/v2/fundamentals/\(isin)/share-holdings")

    for i in [MktCompanies.start[1], MktCompanies.start[4]] {
        for k in ["2026-12-25", "2027-02-01", "2028-02-29", "2026-08-03"] {
            let n = day(k, i.market), m = MktBooks.made(i, n), what = "\(i.symbol) \(k)"
            ok("\(what): every line", m.lines.count == MktBookLine.allCases.count && m == MktBooks.made(i, n), m.lines)
            ok("\(what): nothing from the future", MktBookLine.allCases.allSatisfy { l in (m.years(l) + m.quarters(l)).allSatisfy { $0.end < k && $0.value > 0 } })
            ok("\(what): in order, a quarter apart", zip(m.quarters(.sales), m.quarters(.sales).dropFirst()).allSatisfy { a, b in (89...93).contains((MktSums.number(b.end) ?? 0) - (MktSums.number(a.end) ?? 0)) })
            let q = m.quarters(.sales), y = m.years(.sales).last!, z = q.firstIndex { $0.end == y.end }!
            near("\(what): a year is its four quarters", y.value, q[(z - 3)...z].reduce(0) { $0 + $1.value }, 1); near("\(what): the newest four", m.recent(.sales), q.suffix(4).reduce(0) { $0 + $1.value }, 1)
            ok("\(what): a full start for the guess", m.guess()?.missing == [] && (m.guess()?.guess.cash ?? 0) > 0 && m.guess()?.guess.worth() != nil); ok("\(what): grew", MktBooks.grew(q, q.count - 1) != nil)
        }
    }
    near("made-up owners", MktBooks.owners.reduce(0) { $0 + $1.part }, 100); near("a quarter earlier too", MktBooks.owners.reduce(0) { $0 + ($1.before ?? 0) }, 100)
    checkAsks()
}

func checkAsks() {
    let bad = ["/v2/order/place", "/v3/order/gtt/place", "/v2/orders", "/v2/positions", "/v2/account", "/v2/user/get-funds-and-margin", "/v2/portfolio/long-term-holdings", "/v2/login/authorization/token", "/v2/trades", "/v2/payouts", "/v2/mandates", "/v2/ipos/apply", "/v2/ipos/orders", "/v2/ipos/abc-ipo/apply", "/v2/ipos/apply-abc-ipo", "/"]
    let words = ["order/place", "orders", "positions", "holdings", "portfolio", "funds", "account", "user/profile", "login", "trades", "gtt", "mandate", "../order/place", "%2e%2e/orders", "x/../../v2/orders", "..%2Forders", "ORDERS"]
    for f in MktAsk.From.allCases {
        let a = MktAsk.allowed(f)
        ok("\(f.rawValue): no account page", bad.allSatisfy { MktAsk(f, $0) == nil }, bad.filter { MktAsk(f, $0) != nil })
        for s in a.paths {
            let under = s.hasSuffix("/") ? s : s + "/"
            ok("\(f.rawValue): \(s) itself is no account page", !MktAsk.never.contains { s.lowercased().replacingOccurrences(of: "/v2/fundamentals/", with: "/").contains($0) })
            let open = words.filter { MktAsk(f, under + $0) != nil }; ok("\(f.rawValue): no account page under \(s)", open.isEmpty, open)
            if !s.hasSuffix("/") { ok("\(f.rawValue): \(s) only as a whole word", MktAsk(f, s + "x") == nil) }
            guard !a.host.isEmpty, let u = URL(string: "https://\(a.host)\(under)orders") else { continue }
            ok("\(f.rawValue): the address itself is refused too", !MktAsk.reads(f, u))
        }
        guard let s = a.paths.first, !a.host.isEmpty else { continue }
        for h in ["https://\(a.host).example.com\(s)", "https://\(a.host):8443\(s)", "https://me@\(a.host)\(s)", "http://\(a.host)\(s)"] { ok("\(f.rawValue): \(h) is refused", !MktAsk.reads(f, URL(string: h)!)) }
    }
    ok("no news address outside the list", MktAsk(feed: "https://example.com/feed") == nil && MktAsk(.news, "/v2/news") == nil)
}
