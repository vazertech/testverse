import Foundation

func d(_ s: String) -> Data { Data(s.utf8) }

func checkData() {
    let key = "NSE_EQ|INE002A01018"
    let asks: [(String, MktAsk?)] = [
        ("quotes", MktUpstox.quotes([key, "NSE_INDEX|Nifty 50"])), ("search", MktUpstox.search("reliance ind")), ("chain", MktUpstox.chain("NSE_INDEX|Nifty 50", "2026-12-29")),
        ("contracts", MktUpstox.contracts("NSE_INDEX|Nifty 50")), ("days", MktUpstox.days(key, from: "2026-01-01", to: "2026-12-24")), ("minutes", MktUpstox.minutes(key, 5, from: "2026-12-20", to: "2026-12-24")),
        ("today", MktUpstox.today(key, 1)), ("ratios", MktUpstox.ratios("INE002A01018")), ("actions", MktUpstox.actions("INE002A01018")), ("news", MktUpstox.news([key])),
        ("us quotes", MktAlpaca.quotes(["AAPL", "BRK.B"])), ("us bars", MktAlpaca.bars(["AAPL"], "1Day", from: "2026-01-01")), ("us news", MktAlpaca.news(["AAPL"])), ("us chain", MktAlpaca.chain("AAPL", "2026-12-31")),
        ("us contracts", MktAlpaca.contracts("AAPL", from: "2026-12-25", to: "2027-01-30")), ("us share", MktAlpaca.share("AAPL")),
        ("curve", MktRates.curve(2026)), ("bills", MktRates.bills(2026)), ("fed", MktRates.fed), ("rupee", MktRates.rupee(from: "2026-01-01"))]
    for (n, a) in asks { ok("may ask: \(n)", a != nil) }
    ok("the bar in a name is packed", MktUpstox.days(key, from: "2026-01-01", to: "2026-12-24")?.url.absoluteString == "https://api.upstox.com/v3/historical-candle/NSE_EQ%7CINE002A01018/days/1/2026-12-24/2026-01-01", MktUpstox.days(key, from: "2026-01-01", to: "2026-12-24")?.url.absoluteString ?? "nil")
    ok("spaces are packed", MktUpstox.chain("NSE_INDEX|Nifty 50", "2026-12-29")?.url.absoluteString == "https://api.upstox.com/v2/option/chain?instrument_key=NSE_INDEX%7CNifty%2050&expiry_date=2026-12-29")
    for p in ["/v2/order/place", "/v2/order/details", "/v3/order/place", "/v2/portfolio/short-term-positions", "/v2/portfolio/long-term-holdings", "/v2/user/profile", "/v2/user/get-funds-and-margin", "/v2/charges/brokerage",
              "/v2/ipos/apply-ipo", "/v2/ipos/get-ipo-orders", "/v2/login/authorization/token", "/v2/market-quote/../order/place", "/v2/iposx", "/v2/trade/profit-loss/data"] {
        ok("refused: \(p)", MktAsk(.upstox, p) == nil)
    }
    for p in ["/v2/orders", "/v2/positions", "/v2/account", "/v2/assets/../orders", "/v2/watchlists"] { ok("refused: \(p)", MktAsk(.alpacaList, p) == nil) }
    let id = "PKABCDEFGH1234567890", secret = String(repeating: "a", count: 40)
    ok("a pasted key loses what is not seen", MktRead.key(" \u{200B}PK12\n 34\u{FEFF}\t") == "PK1234", MktRead.key(" \u{200B}PK12\n 34\u{FEFF}\t"))
    ok("a right pair stays", MktAlpaca.pair([id, secret]) == [id, secret] && MktAlpaca.pair(["", ""]) == ["", ""])
    ok("a swapped pair is put right", MktAlpaca.pair([secret + " ", id]) == [id, secret])
    ok("a pair with two likely ids is left alone", MktAlpaca.pair(["PK" + secret, id]) == ["PK" + secret, id])
    ok("refused by the prices, known to the paper account", MktAlpaca.why(id: id, secret: secret, code: 403, list: 200).hasPrefix("Your paper keys are right"))
    ok("a paper id is never called a live one", !MktAlpaca.why(id: id, secret: secret, code: 401, list: 401).contains("live") && MktAlpaca.why(id: id, secret: secret, code: 401, list: 401).contains("40 characters"))
    ok("a live id is named", MktAlpaca.why(id: "AK123", secret: secret, code: 401, list: 401).contains("live account"))
    ok("the web address instead of a key", MktAlpaca.why(id: "https://paper-api.alpaca.markets/v2", secret: secret, code: 401, list: 401).contains("web address"))
    ok("no key in what is said", !MktAlpaca.why(id: id, secret: secret, code: 401, list: 401).contains(id) && !MktAlpaca.why(id: id, secret: secret, code: 401, list: 401).contains(secret))
    ok("not allowed is not a wrong key", MktAlpaca.refusal(403) != MktAlpaca.refusal(401))
    ok("a feed not on the list is refused", MktAsk(feed: "https://example.com/rss") == nil)
    for f in MktFeedList.all { ok("feed \(f.name)", MktAsk(feed: f.address) != nil && f.address.hasPrefix("https://")) }
    let ask = MktUpstox.quotes([key])!
    ok("another host is refused", !MktAsk.reads(.upstox, URL(string: ask.url.absoluteString.replacingOccurrences(of: "api.upstox.com", with: "api-hft.upstox.com"))!))
    ok("plain http is refused", !MktAsk.reads(.upstox, URL(string: ask.url.absoluteString.replacingOccurrences(of: "https", with: "http"))!))

    ok("an issue whose name holds a blocked word may be read", MktAsk(.upstox, "/v2/ipos/abc-holdings-limited-ipo") != nil)
    for p in ["/v2/ipos/orders", "/v2/ipos/apply-ipo", "/v2/ipos/cancel-ipo", "/v2/ipos/cancel-ipo-order", "/v2/ipos/orders/abc-ipo"] { ok("refused: \(p)", MktAsk(.upstox, p) == nil) }
    ok("new US issues may be read", MktAsk(.massive, "/vX/reference/ipos", [("limit", "1000")]) != nil && MktAsk(.massive, "/v3/reference/tickers") == nil)
    ok("a company's filings may be read", MktAsk(.secData, "/submissions/CIK0002115436.json") != nil && MktAsk(.secSearch, "/LATEST/search-index", [("forms", "S-1,F-1")]) != nil)
    let bills = MktRates.bills("Date,\"4 WEEKS BANK DISCOUNT\",\"4 WEEKS COUPON EQUIVALENT\",\"13 WEEKS COUPON EQUIVALENT\"\n12/23/2026,4.14,4.21,4.40\n")
    ok("bills use the yearly return", bills.map(\.value) == [4.21, 4.40] && bills.map(\.id) == ["us.bill4", "us.bill13"] && bills.first?.day == "2026-12-23")

    near("text is a number", MktRead.num("1,23,456.50"), 123456.5); near("percent", MktRead.num("4.39%"), 4.39)
    ok("nothing is not zero", MktRead.num(nil) == nil && MktRead.num("-") == nil && MktRead.num(NSNull()) == nil && MktRead.above(0) == nil)
    let t = 1_798_108_200.0
    near("time with a zone", MktRead.time("2026-12-24T15:30:00+05:30")?.timeIntervalSince1970, MktClock.date("2026-12-24", 930, .india)!.timeIntervalSince1970)
    ok("the same moment in Greenwich", MktRead.time("2026-12-24T10:00:00Z") == MktRead.time("2026-12-24T15:30:00+05:30"))
    near("nanoseconds", MktRead.time("2026-12-24T10:00:00.250000001Z")?.timeIntervalSince1970, MktRead.time("2026-12-24T10:00:00Z")!.timeIntervalSince1970 + 0.25, 0.001)
    ok("leap day", MktRead.time("2028-02-29T00:00:00Z").map { MktClock.key($0.addingTimeInterval(3600), .india) } == "2028-02-29")
    ok("not a time", MktRead.time("yesterday") == nil && MktRead.time("2026-13-01T00:00:00Z") == nil)
    _ = t

    let q = MktUpstox.quotes(d(#"{"status":"success","data":{"NSE_EQ:RELIANCE":{"ohlc":{"open":1400,"high":1425.5,"low":1395,"close":1420,"volume":5000000},"depth":{"buy":[{"quantity":10,"price":1419.9,"orders":1}],"sell":[{"quantity":5,"price":1420.1,"orders":1}]},"timestamp":"2026-12-24T14:32:05.000+05:30","instrument_token":"NSE_EQ|INE002A01018","last_price":1420,"volume":5000000,"net_change":20,"oi":0,"lower_circuit_limit":1260,"upper_circuit_limit":1540,"last_trade_time":"1798102920000","prev_close_price":1400,"year_high":1600,"year_low":1200},"X:BAD":{"instrument_token":"X|1","last_price":0}}}"#))
    ok("one good price", q.count == 1, q.count)
    let r = q[key]
    near("price", r?.price, 1420); near("change", r?.change, 20); near("percent change", r?.percent, 1.42857, 0.0001); near("place in the year", r?.inYear, 0.55); near("lower limit", r?.floor, 1260); near("bid", r?.bid, 1419.9)
    ok("time of the last trade", r?.stamp.at == Date(timeIntervalSince1970: 1798102920)); ok("no open interest on a share", r?.openInterest == nil)
    ok("never called live", r.map { $0.stamp.kind(now: $0.stamp.at.addingTimeInterval(5), .india, .shares) != .live } == true)
    let noPrev = MktUpstox.quotes(d(#"{"data":{"a":{"instrument_token":"k","last_price":"95","net_change":-5,"timestamp":"2026-12-24T14:32:05+05:30"}}}"#))["k"]
    near("yesterday from the change", noPrev?.before, 100)

    let day = MktUpstox.bars(d(#"{"data":{"candles":[["2026-12-24T00:00:00+05:30",102,105,101,104,1000,0],["2026-12-23T00:00:00+05:30",100,103,99,102,900,0],["2026-12-23T00:00:00+05:30",100,103,99,102.5,950,0],["2026-12-22T00:00:00+05:30",0,0,0,0,0,0]]}}"#), minutes: nil)
    ok("days: oldest first, one each, empty ones out", day.map(\.close) == [102.5, 104], day.map(\.close))
    ok("a day ends when its market closes", day.last?.end == MktClock.session("2026-12-24", .india, .shares)?.close)
    let mins = MktUpstox.bars(d(#"{"data":{"candles":[["2026-12-24T09:20:00+05:30",101,102,100,101.5,10,0],["2026-12-24T09:15:00+05:30",100,102,99,101,20,0]]}}"#), minutes: 5)
    ok("minutes", mins.count == 2 && mins[0].end == mins[1].start && mins[0].volume == 20)

    let found = MktUpstox.items(d(#"{"data":[{"segment":"NSE_EQ","name":"RELIANCE INDUSTRIES LTD","exchange":"NSE","isin":"INE002A01018","instrument_type":"EQ","instrument_key":"NSE_EQ|INE002A01018","lot_size":1,"tick_size":10.0,"trading_symbol":"RELIANCE"},{"segment":"NSE_FO","name":"NIFTY","exchange":"NSE","instrument_type":"CE","instrument_key":"NSE_FO|40001","lot_size":65,"freeze_quantity":1800,"tick_size":5,"trading_symbol":"NIFTY 26000 CE 29 DEC 26","expiry":1798568999000,"strike_price":26000,"underlying_key":"NSE_INDEX|Nifty 50","weekly":false},{"segment":"MCX_FO","instrument_type":"FUT","instrument_key":"MCX_FO|1","trading_symbol":"GOLD"},{"segment":"NCD_FO","instrument_type":"FUT","instrument_key":"NCD_FO|2","trading_symbol":"USDINR FUT","name":"USDINR","lot_size":1,"tick_size":0.25}]}"#))
    ok("what was found", found.map(\.kind) == [.share, .option, .future], found.map(\.kind))
    near("tick in rupees", found.first?.tick, 0.1); near("lot", found[1].lot, 65); ok("expiry", found[1].expiry == "2026-12-29", found[1].expiry ?? "nil"); ok("a call", found[1].call == true); ok("currency futures trade on NSE", found[2].exchange == "NSE")

    let chain = MktUpstox.chain(d(#"{"data":[{"expiry":"2026-12-29","strike_price":26100,"underlying_spot_price":26040.5,"call_options":{"instrument_key":"NSE_FO|3","market_data":{"ltp":60,"oi":3000,"prev_oi":2000}},"put_options":{"instrument_key":"NSE_FO|4","market_data":{"ltp":120,"oi":1000}}},{"expiry":"2026-12-29","strike_price":26000,"underlying_spot_price":26040.5,"call_options":{"instrument_key":"NSE_FO|1","market_data":{"ltp":110.5,"oi":1000,"bid_price":110,"ask_price":111},"option_greeks":{"iv":11.2,"delta":0.55}},"put_options":{"instrument_key":"NSE_FO|2","market_data":{"ltp":70,"oi":5000}}}]}"#), now: Date())
    ok("strikes in order", chain?.rows.map(\.strike) == [26000, 26100]); near("middle strike", chain?.middle, 26000); near("puts for each call", chain?.ratio, 1.5); near("swing", chain?.rows.first?.call?.swing, 11.2)
    ok("around the price", chain?.around(0).map(\.strike) == [26000])
    ok("no chain, no crash", MktUpstox.chain(d(#"{"data":[]}"#), now: Date()) == nil && MktUpstox.quotes(d("not json")).isEmpty)
    ok("a refused key is told plainly", MktUpstox.refusal(d(#"{"status":"error","errors":[{"error_code":"UDAPI100050"}]}"#), 401).contains("one year"))

    let us = MktAlpaca.quotes(d(#"{"AAPL":{"latestTrade":{"p":250.1,"t":"2026-12-23T19:59:58.123456789Z","s":5},"latestQuote":{"ap":250.2,"bp":250.0},"dailyBar":{"o":248,"h":251,"l":247,"c":250.1,"v":12345,"t":"2026-12-23T05:00:00Z"},"prevDailyBar":{"c":245.2,"o":1,"h":1,"l":1,"v":1,"t":"2026-12-22T05:00:00Z"}},"NEW":{"latestTrade":null}}"#))
    near("us price", us["AAPL"]?.price, 250.1); near("us change", us["AAPL"]?.percent, 1.99837, 0.001); ok("a share without a trade is left out", us["NEW"] == nil)
    ok("us names its one exchange", us["AAPL"]?.stamp.source.contains("IEX") == true)
    let ub = MktAlpaca.bars(d(#"{"bars":{"AAPL":[{"t":"2026-12-22T05:00:00Z","o":1,"h":3,"l":1,"c":2,"v":5},{"t":"2026-12-24T05:00:00Z","o":2,"h":3,"l":2,"c":3,"v":5}]},"next_page_token":"abc"}"#), minutes: nil)
    ok("us days", ub.bars["AAPL"]?.count == 2 && ub.next == "abc")
    ok("Christmas Eve closes early in New York", ub.bars["AAPL"]?.last?.end == MktClock.date("2026-12-24", 780, .us))
    let c = MktAlpaca.contract("BRKB261231P00492500")
    ok("contract name", c?.under == "BRKB" && c?.expiry == "2026-12-31" && c?.call == false && c?.strike == 492.5); ok("not a contract", MktAlpaca.contract("AAPL") == nil)
    let list = MktAlpaca.contracts(d(#"{"option_contracts":[{"symbol":"AAPL261231C00250000","expiration_date":"2026-12-31","open_interest":"1200"},{"symbol":"AAPL270115P00250000","expiration_date":"2027-01-15"}],"next_page_token":null}"#))
    ok("expiries", list.expiries == ["2026-12-31", "2027-01-15"] && list.next == nil)
    let uc = MktAlpaca.chain([d(#"{"snapshots":{"AAPL261231C00250000":{"latestQuote":{"ap":3.2,"bp":3.0},"latestTrade":{"p":3.1,"t":"2026-12-23T20:00:00Z"},"impliedVolatility":0.25,"greeks":{"delta":0.5}},"AAPL270115P00250000":{"latestTrade":{"p":9,"t":"2026-12-23T20:00:00Z"}}}}"#)], expiry: "2026-12-31", now: 250, open: list.open, at: Date())
    ok("only the chosen expiry", uc.rows.count == 1); near("open interest from the list", uc.rows.first?.call?.openInterest, 1200); near("swing in percent", uc.rows.first?.call?.swing, 25); ok("an indication is late, never live", uc.stamp.feed == .delayed(minutes: 15))

    let curve = MktRates.curve("Date,\"1 Mo\",\"1.5 Month\",\"3 Mo\",\"10 Yr\"\r\n12/23/2026,4.35,4.42,4.30,4.61\r\n12/22/2026,4.36,,4.31,N/A\r\n")
    ok("the curve", curve.count == 5 && curve.first?.day == "2026-12-22" && curve.last?.name == "US 10 years" && curve.last?.value == 4.61, curve.map(\.id))
    let fed = MktRates.fed(d(#"{"refRates":[{"effectiveDate":"2026-12-23","type":"EFFR","percentRate":4.14},{"effectiveDate":"2026-12-23","type":"SOFRAI","average30day":4.2},{"effectiveDate":"2026-12-23","type":"SOFR","percentRate":4.2}]}"#))
    ok("new york fed", fed.map(\.name) == ["Fed funds", "SOFR"], fed.map(\.name))
    let fx = MktRates.rupee(d(#"{"base":"USD","rates":{"2026-12-24":{"INR":92.89},"2026-12-23":{"INR":92.5}}}"#))
    var book = MktRateBook(); book.add(fx); book.add([fx[0]])
    near("an older day never replaces a newer one", book.newest["fx.usdinr"]?.value, 92.89); near("change since the day before", book.change("fx.usdinr"), 0.39); ok("currency is not a percent", book.newest["fx.usdinr"]?.text == "92.89")
    let cell = { (s: [String]) in "<table><tr>" + s.map { "<td><p>\($0)</p></td>" }.joined() + "</tr></table>" }
    let ops = MktRates.reserveBank(title: "Money Market Operations as on December 23, 2026", html: cell(["A. Overnight Segment (I+II+III+IV)", "6,00,000.00", "6.03", "4.80-8.25", "I. Call Money", "13,000.58", "6.15", "4.80-6.30", "II. Triparty Repo", "4,90,000.25", "6.00", "5.60-6.17", "III. Market Repo", "1,75,000.38", "6.08", "5.00-6.25",
        "IV. Repo in Corporate Bond", "8,700.20", "7.02", "6.10-8.25", "3. MSF<sup>#</sup>", "Wed, 23/12/2026", "1", "Thu, 24/12/2026", "58.00", "6.25", "4. SDF<sup>&Delta;#</sup>", "Wed, 23/12/2026", "1", "Thu, 24/12/2026", "1,28,000.00", "5.75", "5. Net liquidity injected", "-1,27,000"]), at: Date())
    ok("reserve bank, overnight", ops.map { "\($0.id) \($0.value)" } == ["in.call 6.15", "in.triparty 6.0", "in.market 6.08", "in.msf 6.25", "in.sdf 5.75"] && ops.first?.day == "2026-12-23", ops.map { "\($0.id) \($0.value)" })
    let tb = MktRates.reserveBank(title: "Treasury Bills: Full Auction Result", html: cell(["III.", "Cut-off price (₹) / Yield", "98.5001", "-", "97.1", "(YTM: 6.1077%)", "-", "(YTM: 6.2%)", "IV.", "Total"]), at: MktClock.date("2026-12-23", 900, .india)!)
    ok("treasury bills, a dash stays empty", tb.map { "\($0.id) \($0.value) \($0.day)" } == ["in.t91 6.1077 2026-12-23", "in.t364 6.2 2026-12-23"], tb.map(\.id))
    ok("another release gives no rates", MktRates.reserveBank(title: "Reserve Bank announces a holiday", html: cell(["3.5"]), at: Date()).isEmpty)

    func when(_ s: String, _ z: Int = 330) -> String { MktText.date(s, zone: z).map { "\(MktClock.key($0.at, .india)) \(MktClock.minute($0.at, .india))\($0.dayOnly ? " day" : "")" } ?? "nil" }
    ok("date with a zone", when("Fri, 25 Dec 2026 00:26:49 +0530") == "2026-12-25 26", when("Fri, 25 Dec 2026 00:26:49 +0530")); ok("date in Greenwich", when("Thu, 24 Dec 2026 10:00:00 GMT") == "2026-12-24 930")
    ok("date of the exchange", when("25-Dec-2026 00:47:46") == "2026-12-25 47"); ok("a day without a time", when("24 Dec, 2026 +0530") == "2026-12-24 0 day", when("24 Dec, 2026 +0530")); ok("date without a zone", when("Thu, 24 Dec 2026 09:00:00") == "2026-12-24 540")
    ok("New York time", when("Thu, 24 Dec 2026 09:00:00 EST") == "2026-12-24 1170"); ok("no date", when("soon") == "nil")
    ok("plain text", MktText.plain(" <b>L&amp;T</b> wins &#8377;500 crore&nbsp;order ") == "L&T wins ₹500 crore order", MktText.plain(" <b>L&amp;T</b> wins &#8377;500 crore&nbsp;order ")); ok("a lone & stays", MktText.plain("M&M & Co") == "M&M & Co")
    ok("a word is a word", MktText.holds("TCS shares rise", "TCS") && !MktText.holds("BELOW", "BEL") && MktText.holds("Buy M&M?", "M&M") && !MktText.holds("Switch", "ITC"))
    let now = MktClock.date("2026-12-25", 600, .india)!
    let et = MktFeedList.all[0], bse = MktFeedList.all.first { $0.name == "BSE" }!, cnbc = MktFeedList.all.first { $0.name == "CNBC" }!
    let feed = MktFeedReader.read(d("\u{feff}\n<?xml version=\"1.0\"?><rss><channel><title>Own name</title><item><title><![CDATA[ TCS and Infosys rise as rupee falls ]]></title><link>https://a.example/1</link><description>&lt;img src='x'&gt; long text</description><pubDate>Fri, 25 Dec 2026 08:00:00 +0530</pubDate></item><item><title>Fusion Homes IPO opens Monday</title><link>https://a.example/2</link><pubDate>Fri, 25 Dec 2026 07:00:00 +0530</pubDate></item><item><title>Steel makers seek duty</title><link>https://a.example/3</link><pubDate>Fri, 25 Dec 2026 06:00:00 +0530</pubDate></item><item><title>No date</title><link>https://a.example/4</link></item><item><title>Script</title><link>javascript:alert(1)</link><pubDate>Fri, 25 Dec 2026 06:00:00 +0530</pubDate></item></channel></rss>"))
    ok("items read", feed.count == 5 && feed[0].title == "TCS and Infosys rise as rupee falls", feed.count)
    let n = MktNewsRead.stories(feed, et, now: now)
    ok("stories: no date or no web link, left out", n.count == 3, n.count)
    ok("companies found", n[0].symbols == ["india:TCS", "india:INFY"] && n[0].sector == "Technology", n[0].symbols); ok("an IPO is one", n[1].kind == .ipo); ok("industry by its words", n[2].sector == "Metals")
    let papers = MktNewsRead.stories([MktFeedItem(title: "Fusion CX Ltd (544995)", link: "https://b.example/1.pdf", text: "Board Meeting Intimation for To Consider And Approve The Un-Audited Financial Results", date: "25-Dec-2026 00:47:46"),
                                      MktFeedItem(title: "Some Fund (1)", link: "https://b.example/2.pdf", text: "NAV as on 24-12-2026", date: "25-Dec-2026 00:47:46"),
                                      MktFeedItem(title: "Tata Steel Ltd (500470)", link: "https://b.example/3.pdf", text: "Receipt of Order from a customer", date: "25-Dec-2026 00:47:46")], bse, now: now)
    ok("filings in our words", papers.map(\.title) == ["Fusion CX Ltd: board meeting on results", "Tata Steel Ltd: new order"] && papers[1].symbols == ["india:TATASTEEL"], papers.map(\.title))
    let a = MktNews(title: "Nifty ends at record high as banks lead gains", source: "Mint", at: now, link: "https://c/1", market: .india, kind: .news, sector: "Banks")
    let b = MktNews(title: "Nifty ends at record high; banks lead the gains", source: "BusinessLine", at: now.addingTimeInterval(-600), link: "https://c/2", market: .india, kind: .news, sector: "Banks")
    let merged = MktNewsRead.merge(n + [a, b, n[0]])
    ok("one story, two sources", merged.count == 4 && merged.first?.also == ["BusinessLine"], merged.map(\.title))
    let top = MktNewsRead.top(merged, .india, now: now)
    ok("the story most carry comes first", top.first?.title == a.title && top.count == 3, top.map(\.title)); ok("no US story from India's feed", MktNewsRead.top(merged, .us, now: now).isEmpty)
    ok("an old story is not today's", MktNewsRead.top(merged, .india, now: now.addingTimeInterval(3 * 86400)).isEmpty)
    var f = MktNewsFilter(); f.sectors = ["Banks"]; ok("by industry", merged.filter { f.keep($0, watched: []) }.count == 1)
    f = MktNewsFilter(); f.watching = true; ok("about what he watches", merged.filter { f.keep($0, watched: ["india:INFY"]) }.count == 1); f = MktNewsFilter(); f.sources = ["BusinessLine"]; ok("a merged source still counts", merged.filter { f.keep($0, watched: []) }.count == 1)
    f = MktNewsFilter(); f.words = "steel "; ok("by word", merged.filter { f.keep($0, watched: []) }.count == 1)
    ok("Apple is Apple", MktNewsRead.companies(in: "Apple and Target up", .us) == ["us:AAPL"]); _ = cnbc

    ok("every company once", Set(MktCompanies.all.map(\.id)).count == MktCompanies.all.count); ok("every industry is on the list", MktCompanies.all.allSatisfy { MktSector.all.contains($0.sector) } && MktSector.words.allSatisfy { MktSector.all.contains($0.sector) })
    ok("the first list", MktCompanies.start.count == 11 && Set(MktCompanies.start.map(\.id)).count == 11, MktCompanies.start.count); ok("all US companies have their number", MktCompanies.us.allSatisfy { $0.cik != nil } && Set(MktCompanies.us.compactMap(\.cik)).count == MktCompanies.us.count)
}
