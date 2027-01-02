import Foundation

func checkFree() {
    func answer(_ inner: String, failed: Bool = false) -> Data {
        try! JSONSerialization.data(withJSONObject: ["jsonrpc": "2.0", "id": 1, "result": ["content": [["type": "text", "text": inner]], "isError": failed] as [String: Any]] as [String: Any])
    }
    func asks(_ q: MktNSE.Ask) -> [String: Any] { (MktRead.json(MktAsk(q)?.body ?? Data())?["params"] as? [String: Any]) ?? [:] }

    let every: [MktNSE.Ask] = [.quote("M&M"), .indices, .days("TCS", months: 3, to: nil), .index("Nifty 50", months: 12, to: "2025-12-24"), .actions("TCS"), .find("TATA")]
    for q in every {
        let a = MktAsk(q)
        ok("NSE \(q.tool): its own host", a?.url.host == "mcp.nseindia.in" && a?.url.scheme == "https" && a?.body != nil && a?.from == .nse)
        ok("NSE \(q.tool): only reads", (q.tool.hasPrefix("get_") || q.tool.hasPrefix("cm_get_") || q.tool.hasPrefix("search_")) && asks(q)["name"] as? String == q.tool)
    }
    ok("a plain read has no body", MktAlpaca.quotes(["SPY"])?.body == nil && MktAlpha.issues()?.body == nil && MktAsk(.nse, "/cmmkt/mcp")?.body == nil)
    ok("another page of that host is refused", MktAsk(.nse, "/orders") == nil && MktAsk(.nse, "/cmmkt/mcp2") == nil && MktAsk(.alpha, "/other") == nil)
    let span = asks(.days("TCS", months: 9, to: "2026-09-25"))["arguments"] as? [String: Any]
    ok("never more than three months at once", span?["months"] as? Int == 3 && span?["endDate"] as? String == "2026-09-25" && span?["symbol"] as? String == "TCS")
    ok("the key never stands in the address a page could show", MktAlpha.results()?.url.absoluteString.contains("apikey") == false)

    let nifty = Markets_nifty(), sensex = MktItem(market: .india, kind: .index, symbol: "SENSEX", name: "Sensex", exchange: "BSE", key: "BSE_INDEX|SENSEX")
    let tcs = MktItem(market: .india, kind: .share, symbol: "TCS", name: "TCS", exchange: "NSE", key: "TCS")
    ok("shares and NSE's indices", MktNSE.has(tcs) && MktNSE.has(nifty) && !MktNSE.has(sensex))
    ok("nothing of the US", !MktNSE.has(MktItem(market: .us, kind: .share, symbol: "AAPL", name: "Apple", exchange: "Nasdaq", key: "AAPL")))

    let q = MktNSE.quote(answer(#"{"stock":{"symbol":"TCS","openPrice":100,"highPrice":106,"lowPrice":99,"preClosePrice":100.0,"lastTradedPrice":105.0,"volume":2000,"fiftyTwoWeekHigh":150,"fiftyTwoWeekLow":80,"latestTimestamp":"2026-12-24 14:10:28"}}"#))
    ok("a price", q?.price == 105 && q?.before == 100 && q?.yearHigh == 150 && q?.volume == 2000)
    near("its change", q?.percent, 5)
    ok("its time is the exchange's", q?.stamp.at == MktClock.date("2026-12-24", 850, .india)!.addingTimeInterval(28))
    ok("shown as late, never as live", q?.stamp.kind(now: MktClock.date("2026-12-24", 851, .india)!, .india) == .delayed)
    ok("the last price of the day is the close", { let s = MktStamp(at: MktNSE.clock("2026-12-24 16:00:28")!, feed: MktNSE.feed, source: "NSE"); return s.kind(now: MktClock.date("2026-12-25", 700, .india)!, .india) == .close }())
    ok("an unknown share has no price", MktNSE.quote(answer(#"{"error":"Symbol 'NOPE' not found"}"#)) == nil)
    ok("a failed answer has no price", MktNSE.quote(answer("java.lang.NullPointerException", failed: true)) == nil && MktNSE.quote(Data("<html>".utf8)) == nil && MktNSE.quote(Data()) == nil)
    ok("a price of nothing is no price", MktNSE.quote(answer(#"{"stock":{"lastTradedPrice":0,"latestTimestamp":"2026-12-24 14:10:28"}}"#)) == nil)
    let line = String(decoding: answer(#"{"stock":{"lastTradedPrice":7,"latestTimestamp":"2026-12-24 14:10:28"}}"#), as: UTF8.self)
    ok("the same answer as a stream", MktNSE.quote(Data("event: message\ndata: \(line)\n\n".utf8))?.price == 7)
    let ix = MktNSE.indices(answer(#"{"nseTimestamp":"24-Dec-2026 15:40:00","indices":{"derivatives":[{"indexName":"NIFTY 50","last":200,"previousClose":160,"open":161,"high":201,"low":159,"timeVal":"24-Dec-2026 15:50"}],"broad":[{"indexName":"INDIA VIX","last":12.5,"previousClose":13}]}}"#))
    ok("indices by name", ix["NIFTY 50"]?.price == 200 && ix["INDIA VIX"]?.before == 13 && ix.count == 2)
    ok("an index's own time, or the list's", ix["NIFTY 50"]?.stamp.at == MktClock.date("2026-12-24", 950, .india) && ix["INDIA VIX"]?.stamp.at == MktClock.date("2026-12-24", 940, .india))
    ok("times that are none", MktNSE.clock("24-Foo-2026 15:40") == nil && MktNSE.clock("2026-12-24") == nil && MktNSE.clock("2026-12-24 25:00:00") == nil && MktNSE.clock(nil) == nil)

    ok("a month's line is one question", MktNSE.ends("2026-12-25", months: 3, step: 3, oldest: MktNSE.oldest) == [nil])
    ok("a year and a half", MktNSE.ends("2026-12-25", months: 15, step: 3, oldest: MktNSE.oldest) == [nil, "2026-09-25", "2026-06-25", "2026-03-25", "2025-12-25"])
    let far = MktNSE.ends("2026-12-25", months: 63, step: 3, oldest: MktNSE.oldest)
    ok("not past the oldest day", far.count == 20 && far.last! == "2022-03-25", "\(far.count) \(far.last! ?? "")")
    ok("an index: a year at a time", MktNSE.ends("2026-12-25", months: 63, step: 12, oldest: MktNSE.oldestIndex) == [nil, "2025-12-25", "2024-12-25"])
    ok("months end where they end", MktNSE.less("2026-05-31", 3) == "2026-02-28" && MktNSE.less("2024-05-31", 3) == "2024-02-29" && MktNSE.less("2026-01-15", 3) == "2025-10-15" && MktNSE.less("2026-12-31", 12) == "2025-12-31")

    func row(_ d: String, _ c: Double, _ s: String = "EQ") -> String { #"{"symbol":"X","series":"\#(s)","open":\#(c),"high":\#(c + 1),"low":\#(c - 1),"close":\#(c),"volume":100,"date":"\#(d)"}"# }
    let b = MktNSE.days(answer(#"{"data":[\#(row("2026-12-22", 100)),\#(row("2026-12-24", 21)),\#(row("2026-12-23", 20)),\#(row("2026-12-23", 55, "BL"))]}"#)) ?? []
    ok("days, oldest first, the ordinary series only", b.map(\.close) == [100, 20, 21], "\(b.map(\.close))")
    ok("a day ends when the market closes", b.last?.end == MktClock.session("2026-12-24", .india)?.close)
    ok("none for that stretch, or no answer", MktNSE.days(answer(#"{"error":"No data"}"#))?.isEmpty == true && MktNSE.days(answer("x", failed: true)) == nil)
    let cuts = MktNSE.cuts(answer(#"{"actions":[{"exDate":"2026-12-23","actionType":"BONUS","adjustmentFactor":0.2},{"exDate":"2026-12-23","actionType":"SPLIT","adjustmentFactor":0.5},{"exDate":"2026-06-01","actionType":"DIVIDEND","adjustmentFactor":1.0},{"exDate":"2026-07-01","actionType":"OTHER","adjustmentFactor":1.0}]}"#)) ?? []
    ok("only what changes the count of shares", cuts.count == 2 && cuts.allSatisfy { $0.day == "2026-12-23" })
    let flat = MktNSE.level(b, cuts)
    near("a bonus and a split on one day", flat[0].close, 10, 1e-9)
    near("its volume goes the other way", flat[0].volume, 1000, 1e-6)
    ok("from that day on nothing changes", flat[1] == b[1] && flat[2] == b[2] && MktNSE.level(b, []) == b)
    ok("no answer about splits is not 'none'", MktNSE.cuts(answer("x", failed: true)) == nil && MktNSE.cuts(answer(#"{"actions":[]}"#))?.isEmpty == true)

    let hits = MktNSE.items(answer(#"{"results":[{"symbol":"TCS","last_date":"2026-12-24"},{"symbol":"OLDCO","last_date":"2024-01-12"},{"symbol":"NIFTYBEES","last_date":"2026-12-24"}]}"#), now: MktClock.date("2026-12-25", 700, .india)!)
    ok("found, without what no longer trades", hits.map(\.symbol) == ["TCS", "NIFTYBEES"] && hits.map(\.kind) == [.share, .fund] && hits[0].id == "india:TCS" && hits[0].name != "TCS", "\(hits.map(\.id))")

    let csv = Data("symbol,name,reportDate,fiscalDateEnding,estimate,currency,timeOfTheDay\r\nAAPL,APPLE INC,2027-01-28,2026-12-31,2.5,USD,post-market\r\nMSFT,\"MICROSOFT, CORP\",2027-01-26,2026-12-31,,USD,\r\nZZZZ,NOBODY,2027-01-26,2026-12-31,1,USD,\r\n".utf8)
    let r = MktAlpha.results(csv, keep: ["AAPL", "MSFT"])
    ok("results dates of known companies", r.map(\.symbol) == ["us:MSFT", "us:AAPL"] && r[1].when == "after the close" && r[1].expected == 2.5 && r[0].expected == nil)
    ok("a comma in a name", MktAlpha.table(csv)[1]["name"] == "MICROSOFT, CORP" && MktAlpha.table(csv)[1]["reportDate"] == "2027-01-26")
    let ipo = MktAlpha.issues(Data("symbol,name,ipoDate,priceRangeLow,priceRangeHigh,currency,exchange\r\nABCD,Abcd Robotics Inc,2027-01-14,14,16,USD,NASDAQ\r\nSPAC,Blue Acquisition Corp,2027-01-15,0,0,USD,NYSE\r\n".utf8), day("2026-12-25"))
    ok("new issues", ipo.count == 2 && ipo[0].low == 14 && ipo[0].high == 16 && ipo[0].board == .nasdaq && ipo[0].lists == "2027-01-14" && ipo[0].kind == .shares)
    ok("a shell company, without a price", ipo[1].kind == .shell && ipo[1].low == nil && ipo[1].high == nil && ipo[1].board == .nyse)
    ok("an empty list is an answer", MktAlpha.refusal(Data("symbol,name,ipoDate\r\n".utf8)) == nil && MktAlpha.issues(Data("symbol,name,ipoDate\r\n".utf8), day("2026-12-25")).isEmpty)
    ok("no is told apart", MktAlpha.refusal(Data(#"{"Information":"our standard API rate limit is 25 requests per day"}"#.utf8))?.contains("used up") == true
        && MktAlpha.refusal(Data(#"{"Error Message":"the parameter apikey is invalid"}"#.utf8))?.contains("key") == true && MktAlpha.refusal(Data()) != nil)

    let apple = MktCompanies.find(.us, "AAPL")!
    func filed(_ rows: [(String, String, String)]) -> Data {
        try! JSONSerialization.data(withJSONObject: ["filings": ["recent": ["form": rows.map(\.0), "filingDate": rows.map(\.1), "items": rows.map(\.2)]]])
    }
    let u = MktReports.usual(filed([("8-K", "2026-10-29", "2.02,9.01"), ("8-K", "2026-04-30", "2.02,9.01"), ("8-K", "2026-02-10", "5.02"), ("8-K", "2026-01-29", "2.02,9.01"), ("10-Q", "2026-01-30", "")]), apple, now: day("2026-12-25", .us))
    ok("the next one, a year after the last, on the same weekday", u?.day == "2027-01-28" && u?.symbol == "us:AAPL", "\(u?.day ?? "none")")
    ok("said to be a guess", u?.when?.contains("last year") == true && u?.source == "SEC")
    ok("nothing to go by, no guess", MktReports.usual(filed([("8-K", "2026-02-10", "5.02")]), apple, now: day("2026-12-25", .us)) == nil && MktReports.usual(Data(), apple, now: day("2026-12-25", .us)) == nil)

    ok("no line within a day is offered", !MktSpan.free.contains(.day) && MktSpan.free.allSatisfy { MktSpan.allCases.contains($0) })
}
private func Markets_nifty() -> MktItem { MktCompanies.start.first { $0.symbol == "Nifty 50" }! }
