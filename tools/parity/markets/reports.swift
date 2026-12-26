import Foundation

func checkReports() {
    let now = day("2026-12-25").addingTimeInterval(36000)

    let f = MktReports.finnhub(d("""
    {"earningsCalendar":[
     {"date":"2027-01-28","epsActual":null,"epsEstimate":2.5,"hour":"amc","quarter":1,"revenueActual":null,"revenueEstimate":130000000000,"symbol":"AAPL","year":2027},
     {"date":"2027-01-14","epsActual":5.5,"epsEstimate":5.0,"hour":"bmo","quarter":4,"revenueActual":46000000000,"revenueEstimate":45000000000,"symbol":"JPM","year":2026},
     {"date":"2027-01-14","epsActual":1,"epsEstimate":1,"hour":"","quarter":4,"symbol":"ZZZZ","year":2026},
     {"date":"soon","symbol":"AAPL"}]}
    """), keep: ["AAPL", "JPM"])
    ok("results: two known companies, first day first", f.map(\.symbol) == ["us:JPM", "us:AAPL"], f.map(\.symbol))
    ok("results: when", f.first?.when == "before the open" && f.last?.when == "after the close", f)
    ok("results: quarter", f.last?.quarter == "Q1 2027", f)
    ok("results: above", f.first?.words == "10% above what was expected", f.first?.words ?? "nil")
    ok("results: nothing before they are out", f.last?.words == nil, f)
    ok("results: a loss smaller than expected is above", MktReport(symbol: "us:X", day: "2027-01-01", expected: -2, actual: -1, source: "").words == "50% above what was expected", "")
    ok("results: rubbish", MktReports.finnhub(d("[]"), keep: ["AAPL"]).isEmpty, "")
    ok("results: address", MktReports.dates(from: "2026-12-25", to: "2027-01-25") != nil, "")

    func dates(_ s: String, _ want: [String]) { let g = MktReports.days(in: s); ok("dates: \(s)", g == want, g) }
    dates("on 14/01/2027, inter alia", ["2027-01-14"])
    dates("on 14.01.2027.", ["2027-01-14"])
    dates("held on Thursday, January 14, 2027 at 3.30 pm", ["2027-01-14"])
    dates("held on Thursday, 14th January, 2027", ["2027-01-14"])
    dates("quarter ended 31st December 2026 on 22 Jan 2027", ["2026-12-31", "2027-01-22"])
    dates("14-Jan-2027", ["2027-01-14"])
    dates("may consider 12 things", [])
    dates("45/13/2027", [])
    dates("14 Aug 2025", ["2025-08-14"])

    let say = "a meeting of the Board of Directors of the Company is scheduled on 14/01/2027, inter alia, to consider and approve the financial results for the quarter ended 31/12/2026"
    let n = MktReports.notice(say, symbol: "india:TCS", link: "https://x.in/a.pdf", now: now)
    ok("notice: the day", n?.day == "2027-01-14" && n?.source == "BSE" && n?.market == .india && n?.ticker == "TCS", n as Any)
    ok("notice: the end of the quarter is not the day", MktReports.notice("meeting of the Board on January 20, 2027 for results of the quarter ended December 31, 2026", symbol: "a", link: nil, now: now)?.day == "2027-01-20", "")
    ok("notice: an outcome is no date", MktReports.notice("Outcome of Board Meeting on 14/01/2027: results", symbol: "a", link: nil, now: now) == nil, "")
    ok("notice: other meetings are no date", MktReports.notice("meeting of the Board on 14/01/2027 to consider raising funds", symbol: "a", link: nil, now: now) == nil, "")
    ok("notice: a past day is no date", MktReports.notice("meeting of the Board on 14/12/2026 for results", symbol: "a", link: nil, now: now) == nil, "")
    let from = MktReports.notices([MktFeedItem(title: "Infosys Ltd (500209)", link: "https://x.in/b.pdf", text: say, date: ""), MktFeedItem(title: "Small Unknown Ltd (1)", link: "https://x.in/c.pdf", text: say, date: "")], now: now)
    ok("notices: known companies only", from.map(\.symbol) == ["india:INFY"], from)

    let apple = MktCompanies.us.first { $0.symbol == "AAPL" }!
    let s = MktReports.submissions(d("""
    {"filings":{"recent":{"accessionNumber":["0000320193-27-000001","0000320193-27-000002","0000320193-27-000003","0000320193-27-000004"],
     "filingDate":["2027-01-28","2027-01-27","2027-01-26","2027-01-25"],"acceptanceDateTime":["2027-01-28T21:30:00.000Z","2027-01-27T21:30:00.000Z","2027-01-26T21:30:00.000Z","2027-01-25T21:30:00.000Z"],
     "form":["8-K","4","10-Q/A","8-K"],"items":["2.02,9.01","","","9.01"],"primaryDocument":["a.htm","b.xml","c.htm","d.htm"]}}}
    """), apple)
    ok("papers: names", s.map(\.title) == ["Apple: results", "Apple: quarterly report, corrected", "Apple: news for investors"], s.map(\.title))
    ok("papers: link", s.first?.link == "https://www.sec.gov/Archives/edgar/data/320193/000032019327000001/a.htm", s.first?.link ?? "nil")
    ok("papers: time and kind", s.first?.dayOnly == false && s.first?.kind == .filing && s.first?.symbols == ["us:AAPL"], s.first as Any)
    ok("papers: address", MktReports.papers(320193)?.url.absoluteString == "https://data.sec.gov/submissions/CIK0000320193.json", "")
    ok("papers: rubbish", MktReports.submissions(d("{}"), apple).isEmpty, "")

    let y = MktReports.income(d("""
    {"status":"success","data":{"units_in":"crore","income_statement":[{"category":"revenue","history":[{"value":"1200.5","period":"Mar 2026","change":"5"},{"value":1100,"period":"Mar 2025"}]},{"category":"other","history":[]},{"category":"net_profit","history":[{"value":-20,"period":"Mar 2026"}]}]}}
    """))
    ok("figures: lines", y.map(\.name) == ["Sales", "Profit"] && y.first?.unit == "crore", y)
    ok("figures: values", y.first?.values.map(\.value) == [1200.5, 1100] && y.last?.values.first?.value == -20, y)
    let a = MktReports.actions(d("""
    {"data":[{"name":"Dividend","expiry_date":"14 Aug 2025","amount":12.5,"ratio":null},{"name":"Bonus","expiry_date":"2026-01-05","amount":null,"ratio":"1:1"},{"name":"Split","expiry_date":"?"}]}
    """))
    ok("actions", a.map(\.name) == ["Bonus", "Dividend"] && a.first?.detail == "1:1" && a.last?.day == "2025-08-14", a)
    let ms = Int(now.timeIntervalSince1970 * 1000) - 3_600_000
    let u = MktReports.news(d("""
    {"data":{"NSE_EQ|INE467B01029":[{"heading":"TCS wins a made-up order","summary":"Not kept","article_link":"https://economictimes.indiatimes.com/a","published_time":\(ms)},{"heading":"No link","published_time":\(ms)}]}}
    """), names: ["NSE_EQ|INE467B01029": "india:TCS"], now: now)
    ok("upstox news", u.count == 1 && u.first?.symbols == ["india:TCS"] && u.first?.source == "Economic Times", u)
    let k = MktReports.alpaca(d("""
    {"news":[{"headline":"Apple &amp; a made-up deal","url":"https://www.benzinga.com/x","created_at":"2026-12-24T15:00:00Z","source":"benzinga","symbols":["AAPL","ZZZZ"],"summary":"Not kept"},{"headline":"old","url":"http://a","created_at":"2026-12-24T15:00:00Z"}]}
    """), now: now)
    ok("alpaca news", k.count == 1 && k.first?.title == "Apple & a made-up deal" && k.first?.symbols == ["us:AAPL"] && k.first?.source == "Benzinga", k)
    ok("the papers' own text is not kept", !"\(u)\(k)".contains("Not kept"), "")
}
