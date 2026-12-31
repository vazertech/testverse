import Foundation

enum MktNSE {
    static let source = "NSE"
    static let feed = MktFeed.delayed(minutes: 3)
    static let oldest = "2021-12-27", oldestIndex = "2024-10-07"

    enum Ask: Equatable {
        case quote(String), indices
        case days(String, months: Int, to: String?), index(String, months: Int, to: String?)
        case actions(String), find(String), worth(String)

        var path: String { switch self { case .quote, .indices: "/cmmkt/mcp"; default: "/bhavcopy/cm/mcp" } }
        var tool: String {
            switch self {
            case .quote: "cm_get_stock_quote"
            case .indices: "cm_get_live_indices"
            case .days: "get_stock_history"
            case .index: "get_index_history"
            case .actions: "get_corporate_actions"
            case .find: "search_symbols"
            case .worth: "get_index_valuation"
            }
        }
        var with: [String: Any] {
            func span(_ n: Int, _ to: String?) -> [String: Any] { to.map { ["months": n, "endDate": $0] } ?? ["months": n] }
            switch self {
            case .quote(let s), .actions(let s): return ["symbol": s]
            case .indices: return ["group": "all"]
            case .days(let s, let n, let to): return span(min(n, 3), to).merging(["symbol": s]) { a, _ in a }
            case .index(let s, let n, let to): return span(min(n, 12), to).merging(["indexName": s]) { a, _ in a }
            case .find(let q): return ["query": String(q.prefix(40))]
            case .worth(let s): return ["indexName": s, "months": 60, "date": "today"]
            }
        }
        var body: Data? {
            try? JSONSerialization.data(withJSONObject: ["jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": ["name": tool, "arguments": with] as [String: Any]] as [String: Any], options: [.sortedKeys])
        }
    }

    static func has(_ i: MktItem) -> Bool {
        i.market == .india && i.exchange != "BSE" && !i.symbol.isEmpty && [.share, .fund, .index].contains(i.kind)
    }

    static func inner(_ d: Data) -> [String: Any]? {
        var raw = d
        if MktRead.json(raw) == nil, let t = String(data: d, encoding: .utf8) {
            guard let line = t.split(whereSeparator: \.isNewline).first(where: { $0.hasPrefix("data:") }) else { return nil }
            raw = Data(line.dropFirst(5).utf8)
        }
        guard let r = MktRead.json(raw)?["result"] as? [String: Any], (r["isError"] as? Bool) != true,
              let t = MktRead.str((r["content"] as? [[String: Any]])?.first?["text"]) else { return nil }
        return MktRead.json(Data(t.utf8))
    }

    static func quote(_ d: Data) -> MktQuote? {
        guard let s = inner(d)?["stock"] as? [String: Any], let p = MktRead.above(s["lastTradedPrice"]), let at = clock(s["latestTimestamp"]) else { return nil }
        return MktQuote(price: p, before: MktRead.above(s["preClosePrice"]), open: MktRead.above(s["openPrice"]), high: MktRead.above(s["highPrice"]), low: MktRead.above(s["lowPrice"]),
                        volume: MktRead.above(s["volume"]), yearHigh: MktRead.above(s["fiftyTwoWeekHigh"]), yearLow: MktRead.above(s["fiftyTwoWeekLow"]),
                        stamp: MktStamp(at: at, feed: feed, source: source))
    }
    static func indices(_ d: Data) -> [String: MktQuote] {
        guard let j = inner(d), let groups = j["indices"] as? [String: Any] else { return [:] }
        let all = clock(j["nseTimestamp"])
        var out: [String: MktQuote] = [:]
        for rows in groups.values {
            for r in (rows as? [[String: Any]]) ?? [] {
                guard let n = MktRead.str(r["indexName"]), let p = MktRead.above(r["last"]), let at = clock(r["timeVal"]) ?? all else { continue }
                out[n.uppercased()] = MktQuote(price: p, before: MktRead.above(r["previousClose"]), open: MktRead.above(r["open"]), high: MktRead.above(r["high"]), low: MktRead.above(r["low"]),
                                               stamp: MktStamp(at: at, feed: feed, source: source))
            }
        }
        return out
    }
    static func clock(_ v: Any?) -> Date? {
        guard let s = MktRead.str(v) else { return nil }
        let p = s.split(separator: " ").map(String.init)
        guard p.count == 2 else { return nil }
        let t = p[1].split(separator: ":").compactMap { Int($0) }
        guard t.count >= 2, (0..<24).contains(t[0]), (0..<60).contains(t[1]), let day = plain(p[0]), let d = MktClock.date(day, t[0] * 60 + t[1], .india) else { return nil }
        return d.addingTimeInterval(t.count > 2 ? Double(t[2]) : 0)
    }
    private static func plain(_ s: String) -> String? {
        let p = s.split(separator: "-").map(String.init)
        guard p.count == 3 else { return nil }
        if p[0].count == 4 { return s }
        let names = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
        guard let m = names.firstIndex(of: String(p[1].lowercased().prefix(3))), let d = Int(p[0]), p[2].count == 4 else { return nil }
        return "\(p[2])-" + String(format: "%02d-%02d", m + 1, d)
    }

    static func follows(_ i: MktItem) -> String? {
        if i.kind == .index { return has(i) && !i.symbol.uppercased().contains("VIX") ? i.symbol : nil }
        return copies[i.symbol.uppercased()]
    }
    private static let copies: [String: String] = [
        "NIFTYBEES": "Nifty 50", "SETFNIF50": "Nifty 50", "SBINIFTY50": "Nifty 50", "NIFTYIETF": "Nifty 50", "HDFCNIFTY": "Nifty 50", "UTINIFTETF": "Nifty 50", "NIFTY1": "Nifty 50",
        "BANKBEES": "Nifty Bank", "SETFNIFBK": "Nifty Bank", "BANKIETF": "Nifty Bank", "HDFCNIFBAN": "Nifty Bank",
        "JUNIORBEES": "Nifty Next 50", "SETFNN50": "Nifty Next 50", "NEXT50IETF": "Nifty Next 50",
        "ITBEES": "Nifty IT", "ITIETF": "Nifty IT", "PHARMABEES": "Nifty Pharma", "AUTOBEES": "Nifty Auto", "PSUBNKBEES": "Nifty PSU Bank", "INFRABEES": "Nifty Infrastructure",
        "MID150BEES": "Nifty Midcap 150", "CPSEETF": "Nifty CPSE",
    ]
    static func worth(_ d: Data) -> MktIndexWorth? {
        guard let j = inner(d), let name = MktRead.str(j["index"]), let day = MktRead.str(j["date"]) else { return nil }
        func part(_ k: String) -> MktIndexWorth.Part? {
            guard let p = j[k] as? [String: Any], let now = MktRead.above(p["current"]), let mid = MktRead.above(p["median"]), let below = MktRead.num(p["percentile"]) else { return nil }
            return .init(now: now, middle: mid, below: below)
        }
        let w = MktIndexWorth(index: name, day: day, from: MktRead.str(j["window_from"]) ?? "", pe: part("pe"), pb: part("pb"), pays: part("div_yield_pct"))
        return w.pe == nil && w.pb == nil ? nil : w
    }

    static func ends(_ today: String, months: Int, step: Int, oldest: String) -> [String?] {
        var out: [String?] = [nil], at = today, n = step
        while n < months {
            at = less(at, step); n += step
            if at < oldest { break }
            out.append(at)
        }
        return out
    }
    static func less(_ key: String, _ months: Int) -> String {
        let p = key.split(separator: "-").compactMap { Int($0) }
        guard p.count == 3 else { return key }
        let all = p[0] * 12 + p[1] - 1 - months, y = all / 12, m = all % 12 + 1
        let long = [31, (y % 4 == 0 && y % 100 != 0) || y % 400 == 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]
        return String(format: "%04d-%02d-%02d", y, m, min(p[2], long))
    }

    static func days(_ d: Data) -> [MktBar]? {
        guard let j = inner(d) else { return nil }
        var by: [String: (main: Bool, bar: MktBar)] = [:]
        for r in (j["data"] as? [[String: Any]]) ?? [] {
            guard let day = MktRead.str(r["date"]), let o = MktRead.num(r["open"]), let h = MktRead.num(r["high"]), let l = MktRead.num(r["low"]), let c = MktRead.num(r["close"]),
                  let b = MktRead.day(day, .india, o, h, l, c, MktRead.num(r["volume"]) ?? 0) else { continue }
            let main = MktRead.str(r["series"]).map { $0 == "EQ" } ?? true
            if let old = by[day], old.main, !main { continue }
            by[day] = (main, b)
        }
        return MktRead.tidy(by.values.map(\.bar))
    }

    static func cuts(_ d: Data) -> [(day: String, part: Double)]? {
        guard let j = inner(d) else { return nil }
        return ((j["actions"] as? [[String: Any]]) ?? []).compactMap { a in
            guard let day = MktRead.str(a["exDate"]), let f = MktRead.above(a["adjustmentFactor"]), abs(f - 1) > 1e-9 else { return nil }
            return (day, f)
        }
    }
    static func level(_ bars: [MktBar], _ cuts: [(day: String, part: Double)]) -> [MktBar] {
        guard !cuts.isEmpty else { return bars }
        return bars.map { b in
            let k = MktClock.key(b.start, .india)
            let f = cuts.reduce(1.0) { $1.day > k ? $0 * $1.part : $0 }
            return f == 1 ? b : MktBar(start: b.start, end: b.end, open: b.open * f, high: b.high * f, low: b.low * f, close: b.close * f, volume: b.volume / f)
        }
    }

    static func items(_ d: Data, now: Date) -> [MktItem] {
        let since = MktClock.key(now.addingTimeInterval(-31 * 86_400), .india)
        return ((inner(d)?["results"] as? [[String: Any]]) ?? []).compactMap { r in
            guard let s = MktRead.str(r["symbol"]), let last = MktRead.str(r["last_date"]), last >= since else { return nil }
            let c = MktCompanies.find(.india, s), fund = s.hasSuffix("BEES") || s.contains("ETF")
            return MktItem(market: .india, kind: fund ? .fund : .share, symbol: s, name: c?.name ?? s, exchange: "NSE", key: s, sector: c?.sector)
        }
    }
}

struct MktIndexWorth: Equatable {
    struct Part: Equatable {
        var now: Double, middle: Double
        var below: Double
    }
    var index: String
    var day: String, from: String
    var pe: Part?, pb: Part?, pays: Part?
}

enum MktAlpha {
    static let source = "Alpha Vantage"
    static func results() -> MktAsk? { MktAsk(.alpha, "/query", [("function", "EARNINGS_CALENDAR"), ("horizon", "3month")]) }
    static func issues() -> MktAsk? { MktAsk(.alpha, "/query", [("function", "IPO_CALENDAR")]) }

    static func refusal(_ d: Data) -> String? {
        guard let t = String(data: d.prefix(400), encoding: .utf8)?.trimmingCharacters(in: .whitespacesAndNewlines), t.hasPrefix("symbol,") else {
            let says = (MktRead.json(d)?.values.compactMap { $0 as? String }.joined(separator: " ") ?? "").lowercased()
            return says.contains("rate limit") || says.contains("requests per day") ? "Alpha Vantage's 25 readings of today are used up" : "Alpha Vantage does not accept this key"
        }
        return nil
    }
    static func table(_ d: Data) -> [[String: String]] {
        let lines = String(decoding: d, as: UTF8.self).split(whereSeparator: \.isNewline).map { cells(String($0)) }
        guard let head = lines.first else { return [] }
        return lines.dropFirst().map { l in Dictionary(zip(head, l).filter { !$0.1.isEmpty }, uniquingKeysWith: { a, _ in a }) }
    }
    private static func cells(_ s: String) -> [String] {
        var out = [""], quoted = false
        for c in s {
            if c == "\"" { quoted.toggle() } else if c == ",", !quoted { out.append("") } else { out[out.count - 1].append(c) }
        }
        return out.map { $0.trimmingCharacters(in: .whitespaces) }
    }

    static func results(_ d: Data, keep: Set<String>) -> [MktReport] {
        table(d).compactMap { r -> MktReport? in
            guard let s = r["symbol"], keep.contains(s), let day = r["reportDate"], MktClock.date(day, 0, .us) != nil else { return nil }
            var o = MktReport(symbol: "us:" + s, day: day, source: source)
            switch (r["timeOfTheDay"] ?? "").lowercased() { case "pre-market": o.when = "before the open"; case "post-market": o.when = "after the close"; default: break }
            if r["currency"] == nil || r["currency"] == "USD" { o.expected = MktRead.num(r["estimate"]) }
            return o
        }.sorted { ($0.day, $0.symbol) < ($1.day, $1.symbol) }
    }
    static func issues(_ d: Data, _ now: Date) -> [MktIPO] {
        table(d).compactMap { r -> MktIPO? in
            guard let s = r["symbol"], let name = r["name"], let day = r["ipoDate"], MktClock.date(day, 0, .us) != nil else { return nil }
            let place = (r["exchange"] ?? "").uppercased(), shell = MktIPORead.shell(name)
            var o = MktIPO(id: "us:\(s)", market: .us, name: MktIPORead.tidy(name), symbol: s, state: .upcoming,
                           board: place.contains("NASDAQ") ? .nasdaq : place.contains("NYSE") ? .nyse : .other, source: source, seen: now)
            o.kind = shell ? .shell : .shares
            o.sector = shell ? nil : MktIPORead.sector(nil, name)
            o.low = MktRead.above(r["priceRangeLow"]); o.high = MktRead.above(r["priceRangeHigh"]) ?? o.low
            o.lists = day; o.least = 1
            return o
        }
    }
}

extension MktReports {
    static func usual(_ d: Data, _ c: MktCompany, now: Date) -> MktReport? {
        guard let r = (MktRead.json(d)?["filings"] as? [String: Any])?["recent"] as? [String: Any],
              let form = r["form"] as? [String], let day = r["filingDate"] as? [String], let items = r["items"] as? [String] else { return nil }
        let today = MktClock.key(now, .us), last = MktClock.key(now.addingTimeInterval(100 * 86_400), .us)
        var next: String?
        for i in 0..<min(form.count, day.count, items.count) where form[i] == "8-K" && items[i].split(separator: ",").contains(where: { $0.trimmingCharacters(in: .whitespaces) == "2.02" }) {
            guard let then = MktClock.date(day[i], 720, .us) else { continue }
            let k = MktClock.key(then.addingTimeInterval(364 * 86_400), .us)
            if k >= today, k <= last, next.map({ k < $0 }) ?? true { next = k }
        }
        return next.map { MktReport(symbol: c.id, day: $0, when: "about then, by last year's date", source: "SEC") }
    }
}
