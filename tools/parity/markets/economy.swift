import Foundation

func checkEconomy() {
    func data(_ s: String) -> Data { Data(s.utf8) }
    func noon(_ key: String, _ m: Mkt = .india) -> Date { MktClock.date(key, 720, m)! }

    let bls = data(#"{"status":"REQUEST_SUCCEEDED","Results":{"series":[{"seriesID":"X","data":[{"year":"2026","period":"M13","value":"999"},{"year":"2026","period":"M02","value":"206.0"},{"year":"2026","period":"M01","value":"-"},{"year":"2025","period":"M12","value":"203.0"},{"year":"2025","period":"M02","value":"200.0"},{"year":"2025","period":"M01","value":"199.0"}]}]}}"#)
    let l = MktEconRead.levels(bls)
    ok("economy: the year's average and empty months are left out", Set(l.map(\.time)) == ["2025-01", "2025-02", "2025-12", "2026-02"], "\(l.map(\.time))")
    let y = MktEconRead.quoted(.usPrices, l)
    ok("economy: a yearly change needs the same month a year before", y.map(\.time) == ["2026-02"], "\(y.map(\.time))")
    near("economy: 206 against 200 is 3 percent", y.last?.value, 3)
    let jobs = [MktEconPoint(time: "2026-01", value: 159_000), MktEconPoint(time: "2026-02", value: 159_120), MktEconPoint(time: "2026-04", value: 159_300)]
    let h = MktEconRead.quoted(.usHired, jobs)
    ok("economy: jobs against the month before, a missing month stays missing", h.map(\.time) == ["2026-02"], "\(h.map(\.time))")
    near("economy: 120 thousand jobs", h.last?.value, 120)
    near("economy: people without work is the number itself", MktEconRead.quoted(.usJobless, [MktEconPoint(time: "2026-11", value: 4.4)]).last?.value, 4.4)
    ok("economy: a broken answer gives nothing", MktEconRead.levels(data("<html>")).isEmpty, "")
    ok("economy: the month before January is December", MktEconRead.month("2026-01", minus: 1) == "2025-12", MktEconRead.month("2026-01", minus: 1))
    ok("economy: a year before", MktEconRead.month("2026-03", minus: 12) == "2025-03", MktEconRead.month("2026-03", minus: 12))

    let early = MktEconRead.wanted([], now: noon("2026-12-11")), late = MktEconRead.wanted([], now: noon("2026-12-14"))
    ok("economy: India's November prices are not asked before the 12th", !early.contains("2026-11") && early.contains("2026-10"), "\(early)")
    ok("economy: and are asked after it", late.contains("2026-11"), "\(late)")
    ok("economy: nothing before January 2026", late.allSatisfy { $0 >= "2026-01" }, "\(late)")
    let rest = MktEconRead.wanted([MktEconPoint(time: "2026-10", value: 1)], now: noon("2026-12-14"))
    ok("economy: a month already held is not asked again", !rest.contains("2026-10") && rest.contains("2026-11"), "\(rest)")

    ok("economy: every address is allowed", MktEconRead.labour.allSatisfy { MktEconRead.ask(labour: $0.series) != nil } && MktEconRead.askGrowth != nil && MktEconRead.askIndiaGrowth != nil && MktEconRead.ask(indiaPrices: "2026-11") != nil, "")
    ok("economy: and nothing else there", MktAsk(.labour, "/publicAPI/v2/register") == nil && MktAsk(.mospi, "/api/users/login") == nil && MktAsk(.oecd, "/public/rest/dataflow") == nil, "")

    let all = MktDue.all
    ok("economy: dates are in order", zip(all, all.dropFirst()).allSatisfy { $0.day <= $1.day }, "")
    ok("economy: every date has its own id", Set(all.map(\.id)).count == all.count, "\(all.count)")
    let weekend = all.filter { e in
        var c = Calendar(identifier: .gregorian)
        c.timeZone = TimeZone(identifier: e.market == .india ? "Asia/Kolkata" : "America/New_York")!
        let w = c.component(.weekday, from: noon(e.day, e.market))
        return w == 1 || w == 7
    }
    ok("economy: no date falls on a weekend", weekend.isEmpty, "\(weekend.map(\.id))")
    func utc(_ e: MktDue?) -> String {
        guard let d = e?.at else { return "none" }
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX"); f.timeZone = TimeZone(identifier: "UTC"); f.dateFormat = "HH:mm"
        return f.string(from: d)
    }
    let winter = all.first { $0.market == .us && $0.kind == .prices && $0.day.hasPrefix("2027-01") }
    let summer = all.first { $0.market == .us && $0.kind == .prices && $0.day.hasPrefix("2027-07") }
    ok("economy: 8:30 in New York is 13:30 UTC in winter", utc(winter) == "13:30", utc(winter))
    ok("economy: and 12:30 UTC in summer", utc(summer) == "12:30", utc(summer))

    func event(_ d: String) -> MktDue { MktDue(market: .us, kind: .jobs, name: "Jobs", day: d, minutes: nil, about: "", source: MktDue.labour) }
    let now = noon("2026-12-25", .us)
    for (d, says) in [("2026-12-25", "Today"), ("2026-12-26", "Tomorrow"), ("2027-01-03", "In 9 days"), ("2027-01-10", "In 2 weeks"), ("2027-03-10", "In 2 months")] {
        ok("economy: \(d) reads \(says)", event(d).leftSays(now) == says, event(d).leftSays(now))
    }
    let ahead = MktDue.ahead(now)
    ok("economy: no past dates in the list ahead", !ahead.isEmpty && ahead.allSatisfy { $0.day >= "2026-12-25" }, "\(ahead.count)")
    ok("economy: the list says where it ends", MktDue.until(.us) != nil && MktDue.until(.india) != nil, "")

    var b = MktEconBook()
    b.add(.usPay, [MktEconPoint(time: "2026-10", value: 3.7), MktEconPoint(time: "2026-09", value: 3.8)])
    b.add(.usPay, [MktEconPoint(time: "2026-10", value: 3.6), MktEconPoint(time: "2026-11", value: 3.5)])
    ok("economy: months in order, a corrected month replaces the old one", b.line(.usPay).map(\.value) == [3.8, 3.6, 3.5], "\(b.line(.usPay).map(\.value))")
    let made = MktEconRead.made(now)
    ok("economy: the pictures have every figure", MktFigure.allCases.allSatisfy { made.line($0).count > 1 }, "")

    for (v, says) in [(119.0, "+119,000"), (-4.0, "−4,000"), (1250.0, "+1,250,000"), (0.0, "0")] {
        ok("economy: \(v) thousand jobs reads \(says)", MktFigure.usHired.text(v) == says, MktFigure.usHired.text(v))
    }
    ok("economy: a percentage has one decimal", MktFigure.usPrices.text(2.74) == "2.7%" && MktFigure.usGrowth.text(-0.3) == "−0.3%", "")
    for f in MktFigure.allCases { ok("economy: \(f.name) names its office and link", !f.source.isEmpty && f.link.hasPrefix("https://"), f.link) }

    let prices = data(#"{"data":[{"year":"2026","month":"November","state":"Kerala","sector":"Combined","division":"CPI (General)","inflation":"9.9"},{"year":"2026","month":"November","state":"All India","sector":"Rural","division":"CPI (General)","inflation":"8.8"},{"year":"2026","month":"November","state":"All India","sector":"Combined","division":"Food and beverages","inflation":"7.7"},{"year":"2026","month":"November","state":"All India","sector":"Combined","division":"CPI (General)","inflation":"4.85"}]}"#)
    ok("economy: India's inflation is the one for the whole country", MktEconRead.indiaPrices(prices)?.time == "2026-11", "\(String(describing: MktEconRead.indiaPrices(prices)))")
    near("economy: and not a state's, a village's or a food figure", MktEconRead.indiaPrices(prices)?.value, 4.85)
    ok("economy: a month without figures gives nothing", MktEconRead.indiaPrices(data(#"{"data":[]}"#)) == nil, "")
    let gdp = data(#"{"data":[{"year":"2026-27","quarter":"Q1","constant_price":"7.8"},{"year":"2025-26","quarter":"Q4","constant_price":"7.4"},{"year":"2025-26","quarter":"Q9","constant_price":"1"},{"year":"2026-27","quarter":"Q2","constant_price":null}]}"#)
    let g = MktEconRead.indiaGrowth(gdp)
    ok("economy: India's first quarter is April to June, its last January to March", g.map(\.time) == ["2026-Q1", "2026-Q2"], "\(g.map(\.time))")
    ok("economy: and the numbers stay with their quarters", g.map(\.value) == [7.4, 7.8], "\(g.map(\.value))")

    let csv = data("DATAFLOW,REF_AREA,TRANSFORMATION,TIME_PERIOD,OBS_VALUE\r\nX,USA,GY,2026-Q3,2.3\r\nX,CAN,GY,2026-Q3,1.1\r\nX,USA,G1,2026-Q3,0.6\r\nX,USA,GY,2026-Q2,2.1\r\nX,USA,GY,2026-Q1,\r\n")
    let o = MktEconRead.growth(csv)
    ok("economy: US growth is only the US and only against a year before", o.map(\.time) == ["2026-Q2", "2026-Q3"] && o.map(\.value) == [2.1, 2.3], "\(o)")
    ok("economy: a table without the columns gives nothing", MktEconRead.growth(data("a,b\n1,2")).isEmpty, "")

    for k in [MktDue.Kind.rate, .prices] {
        let p = MktDue.past(k)
        ok("economy: past \(k.rawValue) days are in order, once each", p.count > 10 && zip(p, p.dropFirst()).allSatisfy { $0 < $1 }, "\(p)")
        ok("economy: past \(k.rawValue) days are days the exchange was open", p.allSatisfy { MktClock.session($0, .us) != nil }, "\(p.filter { MktClock.session($0, .us) == nil })")
        ok("economy: past \(k.rawValue) days are over", p.allSatisfy { $0 < "2026-12-25" }, "")
    }
    ok("economy: no made-up past days for the rest", MktDue.past(.growth).isEmpty && MktDue.past(.budget).isEmpty, "")
}
