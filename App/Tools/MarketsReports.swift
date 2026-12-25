import Foundation

struct MktReport: Codable, Equatable, Identifiable {
    var symbol: String
    var day: String
    var when: String? = nil
    var quarter: String? = nil
    var expected: Double? = nil, actual: Double? = nil
    var salesExpected: Double? = nil, salesActual: Double? = nil
    var source: String
    var link: String? = nil
    var id: String { symbol + day }
    var market: Mkt { symbol.hasPrefix("us:") ? .us : .india }
    var ticker: String { String(symbol.drop { $0 != ":" }.dropFirst()) }

    var words: String? {
        guard let a = actual, let e = expected, e != 0 else { return nil }
        let g = (a - e) / abs(e) * 100
        return abs(g) < 0.5 ? "As expected" : "\(MktSay.percent(abs(g), 0)) \(g > 0 ? "above" : "below") what was expected"
    }
}

struct MktYear: Codable, Equatable, Identifiable {
    var name: String
    var unit: String
    var values: [Pair]
    struct Pair: Codable, Equatable { var period: String; var value: Double }
    var id: String { name }
}

struct MktAction: Codable, Equatable, Identifiable {
    var name: String
    var day: String
    var detail: String
    var id: String { name + day + detail }
}

enum MktReports {
    static func dates(from: String, to: String) -> MktAsk? { MktAsk(.finnhub, "/api/v1/calendar/earnings", [("from", from), ("to", to)]) }

    static func finnhub(_ d: Data, keep: Set<String>) -> [MktReport] {
        let rows = (MktRead.json(d)?["earningsCalendar"] as? [[String: Any]]) ?? []
        return rows.compactMap { r -> MktReport? in
            guard let s = MktRead.str(r["symbol"]), keep.contains(s), let day = MktRead.str(r["date"]), MktClock.date(day, 0, .us) != nil else { return nil }
            var o = MktReport(symbol: "us:" + s, day: day, source: "Finnhub")
            switch MktRead.str(r["hour"]) { case "bmo": o.when = "before the open"; case "amc": o.when = "after the close"; case "dmh": o.when = "during the day"; default: break }
            if let q = MktRead.above(r["quarter"]), let y = MktRead.above(r["year"]) { o.quarter = "Q\(Int(q)) \(Int(y))" }
            o.expected = MktRead.num(r["epsEstimate"]); o.actual = MktRead.num(r["epsActual"])
            o.salesExpected = MktRead.above(r["revenueEstimate"]); o.salesActual = MktRead.above(r["revenueActual"])
            return o
        }.sorted { ($0.day, $0.symbol) < ($1.day, $1.symbol) }
    }

    static func notice(_ text: String, symbol: String, link: String?, now: Date) -> MktReport? {
        let t = text.lowercased()
        guard t.contains("meeting"), t.contains("board"), t.contains("result"), !t.contains("outcome of") else { return nil }
        let today = MktClock.key(now, .india), last = MktClock.key(now.addingTimeInterval(75 * 86400), .india)
        guard let day = days(in: text).first(where: { $0 >= today && $0 <= last }) else { return nil }
        return MktReport(symbol: symbol, day: day, source: "BSE", link: link)
    }

    static func notices(_ items: [MktFeedItem], now: Date) -> [MktReport] {
        items.flatMap { i in
            MktNewsRead.companies(in: MktText.plain(i.title), .india).prefix(1).compactMap { notice(MktText.plain(i.text), symbol: $0, link: i.link.hasPrefix("https://") ? i.link : nil, now: now) }
        }
    }

    static func days(in text: String) -> [String] {
        let w = text.split { !($0.isLetter || $0.isNumber || $0 == "/" || $0 == "-" || $0 == ".") }.map { $0.trimmingCharacters(in: CharacterSet(charactersIn: ".-/")) }.filter { !$0.isEmpty }
        func number(_ s: String) -> Int? {
            var s = s.lowercased()
            for e in ["st", "nd", "rd", "th"] where s.hasSuffix(e) { s.removeLast(2); break }
            return s.allSatisfy(\.isNumber) ? Int(s) : nil
        }
        func key(_ y: Int?, _ m: Int?, _ d: Int?) -> String? {
            guard let y, let m, let d, (2000...2100).contains(y), (1...12).contains(m), (1...31).contains(d) else { return nil }
            return String(format: "%04d-%02d-%02d", y, m, d)
        }
        var out: [String] = []
        for i in w.indices {
            let p = w[i].split { "/-.".contains($0) }.map(String.init)
            if p.count == 3 {
                if let k = key(Int(p[2]), Int(p[1]) ?? MktText.month(p[1]), Int(p[0])) { out.append(k) }
                continue
            }
            guard p.count == 1, w[i].first?.isLetter == true, let m = MktText.month(w[i]) else { continue }
            let after = i + 1 < w.count ? number(w[i + 1]) : nil, then = i + 2 < w.count ? number(w[i + 2]) : nil
            if let after, after > 31 { if i > 0, let k = key(after, m, number(w[i - 1])) { out.append(k) } }
            else if let k = key(then, m, after) { out.append(k) }
        }
        return out
    }

    static func papers(_ cik: Int) -> MktAsk? { MktAsk(.secData, "/submissions/CIK" + String(format: "%010d", cik) + ".json") }

    static let forms: [(form: String, word: String)] = [
        ("10-K", "yearly report"), ("10-Q", "quarterly report"), ("20-F", "yearly report"), ("40-F", "yearly report"), ("6-K", "report from abroad"),
        ("S-1", "papers for new shares"), ("F-1", "papers for new shares"), ("424B4", "final price of new shares"), ("DEF 14A", "papers for the yearly meeting"),
        ("SC TO-T", "takeover offer"), ("SC 13D", "someone holds more than 5%"), ("SCHEDULE 13D", "someone holds more than 5%"),
    ]
    static let events: [(item: String, word: String)] = [
        ("2.02", "results"), ("1.01", "a large contract"), ("1.02", "a large contract ended"), ("1.03", "bankruptcy"), ("1.05", "a cyber attack"), ("2.01", "bought or sold a business"),
        ("2.03", "new debt"), ("2.05", "job cuts or closures"), ("2.06", "a write-down"), ("3.01", "may leave the exchange"), ("4.02", "old results are wrong"), ("5.01", "new owners"),
        ("5.02", "people at the top"), ("5.07", "votes of the yearly meeting"), ("7.01", "news for investors"), ("8.01", "other news"),
    ]

    static func submissions(_ d: Data, _ c: MktCompany, most: Int = 12) -> [MktNews] {
        guard let j = MktRead.json(d), let cik = c.cik, let r = (j["filings"] as? [String: Any])?["recent"] as? [String: Any],
              let form = r["form"] as? [String], let number = r["accessionNumber"] as? [String], let file = r["primaryDocument"] as? [String], let day = r["filingDate"] as? [String]
        else { return [] }
        let time = (r["acceptanceDateTime"] as? [String]) ?? [], items = (r["items"] as? [String]) ?? []
        let n = min(form.count, number.count, file.count, day.count)
        var out: [MktNews] = []
        for i in 0..<n where out.count < most {
            let plain = form[i].hasSuffix("/A") ? String(form[i].dropLast(2)) : form[i]
            var word: String
            if plain == "8-K" {
                let has = (i < items.count ? items[i] : "").split(separator: ",").map { $0.trimmingCharacters(in: .whitespaces) }
                word = events.first { e in has.contains(e.item) }?.word ?? "news for investors"
            } else if let f = forms.first(where: { $0.form == plain }) { word = f.word } else { continue }
            if plain != form[i] { word += ", corrected" }
            let exact = i < time.count ? MktRead.time(time[i]) : nil
            guard let at = exact ?? MktClock.date(day[i], 0, .us) else { continue }
            let digits = number[i].filter { $0 != "-" }
            guard !digits.isEmpty, digits.allSatisfy(\.isNumber), let doc = file[i].addingPercentEncoding(withAllowedCharacters: .urlPathAllowed) else { continue }
            let link = "https://www.sec.gov/Archives/edgar/data/\(cik)/\(digits)/" + (doc.isEmpty ? "" : doc)
            out.append(MktNews(title: "\(c.name): \(word)", source: "SEC", at: at, dayOnly: exact == nil, link: link, market: .us, kind: .filing, symbols: [c.id], sector: c.sector))
        }
        return out
    }

    static func income(_ isin: String) -> MktAsk? {
        MktAsk(.upstox, "/v2/fundamentals/\(MktAsk.part(isin))/income-statement", [("type", "consolidated"), ("time_period", "yearly"), ("fs", "true")])
    }
    static func income(_ d: Data) -> [MktYear] {
        guard let j = MktRead.json(d) else { return [] }
        let data = (j["data"] as? [String: Any]) ?? (j["data"] as? [[String: Any]])?.first ?? j
        let unit = MktRead.str(data["units_in"]) ?? "", names = ["revenue": "Sales", "operating_profit": "Profit from the business", "net_profit": "Profit"]
        return ((data["income_statement"] as? [[String: Any]]) ?? []).compactMap { l in
            guard let c = MktRead.str(l["category"]), let name = names[c.lowercased()] else { return nil }
            let v = ((l["history"] as? [[String: Any]]) ?? []).compactMap { h -> MktYear.Pair? in
                guard let p = MktRead.str(h["period"]), let x = MktRead.num(h["value"]) else { return nil }
                return MktYear.Pair(period: p, value: x)
            }
            return v.isEmpty ? nil : MktYear(name: name, unit: unit, values: v)
        }
    }
    static func actions(_ d: Data) -> [MktAction] {
        ((MktRead.json(d)?["data"] as? [[String: Any]]) ?? []).compactMap { r in
            guard let n = MktRead.str(r["name"]), let e = MktRead.str(r["expiry_date"]), let day = days(in: e).first ?? (MktClock.date(e, 0, .india) != nil ? e : nil) else { return nil }
            var detail = ""
            if let a = MktRead.above(r["amount"]) { detail = MktSay.price(a, .india) + " a share" } else if let x = MktRead.str(r["ratio"]) { detail = x }
            return MktAction(name: n, day: day, detail: detail)
        }.sorted { $0.day > $1.day }
    }
    static func news(_ d: Data, names: [String: String], now: Date) -> [MktNews] {
        guard let all = MktRead.json(d)?["data"] as? [String: Any] else { return [] }
        var out: [MktNews] = []
        for (key, v) in all.sorted(by: { $0.key < $1.key }) {
            for r in (v as? [[String: Any]]) ?? [] {
                guard let t = MktRead.str(r["heading"]).map(MktText.plain), !t.isEmpty, let l = MktRead.str(r["article_link"]), let u = URL(string: l), u.scheme == "https",
                      let at = MktRead.millis(r["published_time"]), at < now.addingTimeInterval(3600) else { continue }
                let s = names[key].map { [$0] } ?? MktNewsRead.companies(in: t, .india)
                out.append(MktNews(title: t, source: site(u), at: min(at, now), link: l, market: .india, kind: MktNewsRead.isIPO(t) ? .ipo : .news, symbols: s, sector: MktNewsRead.sector(t, s)))
            }
        }
        return MktNewsRead.merge(out)
    }
    static func site(_ u: URL) -> String {
        let h = (u.host ?? "").lowercased(), known = [("economictimes", "Economic Times"), ("livemint", "Mint"), ("thehindubusinessline", "BusinessLine"), ("upstox", "Upstox"), ("cnbctv18", "CNBC TV18"), ("ndtvprofit", "NDTV Profit"), ("business-standard", "Business Standard"), ("moneycontrol", "Moneycontrol"), ("reuters", "Reuters"), ("financialexpress", "Financial Express")]
        return known.first { h.contains($0.0) }?.1 ?? (h.hasPrefix("www.") ? String(h.dropFirst(4)) : h)
    }

    static func alpaca(_ d: Data, now: Date) -> [MktNews] {
        ((MktRead.json(d)?["news"] as? [[String: Any]]) ?? []).compactMap { r -> MktNews? in
            guard let t = MktRead.str(r["headline"]).map(MktText.plain), !t.isEmpty, let l = MktRead.str(r["url"]), URL(string: l)?.scheme == "https",
                  let at = MktRead.str(r["created_at"]).flatMap(MktRead.time), at < now.addingTimeInterval(3600) else { return nil }
            let known = Set(MktCompanies.us.map(\.symbol)), s = ((r["symbols"] as? [String]) ?? []).filter(known.contains).map { "us:" + $0 }
            return MktNews(title: t, source: (MktRead.str(r["source"]) ?? "Alpaca").capitalized, at: min(at, now), link: l, market: .us, kind: MktNewsRead.isIPO(t) ? .ipo : .news, symbols: s, sector: MktNewsRead.sector(t, s))
        }
    }
}
