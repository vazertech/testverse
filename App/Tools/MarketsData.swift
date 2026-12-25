import Foundation

struct MktAsk: Equatable {
    enum From: String, CaseIterable { case nse, alpha, upstox, alpaca, alpacaList, finnhub, massive, secData, secSearch, treasury, newYorkFed, frankfurter, labour, mospi, oecd, news }

    var from: From
    var url: URL
    private(set) var body: Data? = nil

    static func allowed(_ f: From) -> (host: String, paths: [String]) {
        switch f {
        case .nse: return ("mcp.nseindia.in", ["/bhavcopy/cm/mcp", "/cmmkt/mcp"])
        case .alpha: return ("www.alphavantage.co", ["/query"])
        case .upstox: return ("api.upstox.com", ["/v3/market-quote/quotes", "/v3/historical-candle/", "/v2/option/chain", "/v2/option/contract",
                                                  "/v2/instruments/search", "/v2/ipos", "/v2/news", "/v2/fundamentals/", "/v2/market/holidays"])
        case .alpaca: return ("data.alpaca.markets", ["/v2/stocks/snapshots", "/v2/stocks/bars", "/v1beta1/news", "/v1beta1/options/snapshots/"])
        case .alpacaList: return ("paper-api.alpaca.markets", ["/v2/options/contracts", "/v2/assets"])
        case .finnhub: return ("finnhub.io", ["/api/v1/calendar/earnings", "/api/v1/calendar/ipo", "/api/v1/stock/profile2"])
        case .massive: return ("api.massive.com", ["/vX/reference/ipos"])
        case .secData: return ("data.sec.gov", ["/submissions/", "/api/xbrl/companyconcept/"])
        case .secSearch: return ("efts.sec.gov", ["/LATEST/search-index"])
        case .treasury: return ("home.treasury.gov", ["/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/"])
        case .newYorkFed: return ("markets.newyorkfed.org", ["/api/rates/"])
        case .frankfurter: return ("api.frankfurter.dev", ["/v1/"])
        case .labour: return ("api.bls.gov", ["/publicAPI/v1/timeseries/data/"])
        case .mospi: return ("api.mospi.gov.in", ["/api/cpi/getCPIData", "/api/nas/getNASData"])
        case .oecd: return ("sdmx.oecd.org", ["/public/rest/data/"])
        case .news: return ("", [])
        }
    }
    static let never = ["order", "position", "holding", "portfolio", "fund", "payout", "apply", "trade", "user", "login", "account", "gtt", "mandate"]

    init?(_ from: From, _ path: String, _ query: [(String, String)] = []) {
        let a = MktAsk.allowed(from)
        guard !a.host.isEmpty else { return nil }
        var safe = CharacterSet.alphanumerics; safe.insert(charactersIn: "-._~")
        var pathSafe = safe; pathSafe.insert(charactersIn: "/%")
        var c = "https://\(a.host)" + (path.addingPercentEncoding(withAllowedCharacters: pathSafe) ?? "")
        if !query.isEmpty {
            c += "?" + query.map { "\($0.0)=\($0.1.addingPercentEncoding(withAllowedCharacters: safe) ?? "")" }.joined(separator: "&")
        }
        guard let u = URL(string: c), MktAsk.reads(from, u) else { return nil }
        self.from = from; url = u
    }
    init?(_ q: MktNSE.Ask) {
        self.init(.nse, q.path)
        guard let b = q.body else { return nil }
        body = b
    }
    init?(feed address: String) {
        guard MktFeedList.all.contains(where: { $0.address == address }), let u = URL(string: address) else { return nil }
        from = .news; url = u
    }

    static func reads(_ f: From, _ u: URL) -> Bool {
        let a = allowed(f), p = u.path
        guard u.scheme == "https", u.host == a.host, u.user == nil, u.port == nil, !p.split(separator: "/").contains("..") else { return false }
        guard a.paths.contains(where: { $0.hasSuffix("/") ? p.hasPrefix($0) : (p == $0 || p.hasPrefix($0 + "/")) }) else { return false }
        let parts = p.split(separator: "/").map(String.init)
        if f == .upstox, parts.count >= 3, parts[1] == "ipos" {
            let name = parts[2]
            return parts.count == 3 && name.hasSuffix("-ipo") && name.allSatisfy { $0 == "-" || ($0.isASCII && ($0.isLowercase || $0.isNumber)) }
                && !["apply", "cancel", "modify", "get-"].contains { name.hasPrefix($0) }
        }
        let words = p.lowercased().replacingOccurrences(of: "/share-holdings", with: "").replacingOccurrences(of: "/v2/fundamentals/", with: "/")
        return !never.contains { words.contains($0) }
    }

    static func part(_ s: String) -> String {
        var safe = CharacterSet.alphanumerics; safe.insert(charactersIn: "-._~")
        return s.addingPercentEncoding(withAllowedCharacters: safe) ?? ""
    }
}

struct MktItem: Codable, Equatable, Hashable, Identifiable {
    enum Kind: String, Codable, CaseIterable {
        case share, index, fund, future, option, currency
        var word: String { switch self { case .share: "Share"; case .index: "Index"; case .fund: "Fund"; case .future: "Future"; case .option: "Option"; case .currency: "Currency" } }
        var plural: String { switch self { case .share: "Shares"; case .index: "Indices"; case .fund: "Funds"; case .future: "Futures"; case .option: "Options"; case .currency: "Currencies" } }
    }
    var market: Mkt
    var kind: Kind
    var symbol: String
    var name: String
    var exchange: String
    var key: String
    var sector: String? = nil
    var isin: String? = nil
    var lot: Double? = nil
    var tick: Double? = nil
    var most: Double? = nil
    var expiry: String? = nil
    var strike: Double? = nil
    var call: Bool? = nil
    var under: String? = nil
    var weekly: Bool? = nil

    var id: String { "\(market.rawValue):\(key)" }
    var board: MktBoard { switch kind { case .future, .option: .derivatives; case .currency: .currency; default: .shares } }
    var place: String { "\(exchange), \(kind.word.lowercased())" }
}

struct MktQuote: Codable, Equatable {
    var price: Double
    var before: Double?
    var open: Double? = nil, high: Double? = nil, low: Double? = nil
    var volume: Double? = nil
    var yearHigh: Double? = nil, yearLow: Double? = nil
    var floor: Double? = nil, ceiling: Double? = nil
    var openInterest: Double? = nil, openInterestBefore: Double? = nil
    var bid: Double? = nil, ask: Double? = nil
    var stamp: MktStamp

    var change: Double? { before.map { price - $0 } }
    var percent: Double? { before.flatMap { $0 > 0 ? (price / $0 - 1) * 100 : nil } }
    var inYear: Double? {
        guard let h = yearHigh, let l = yearLow, h > l else { return nil }
        return min(1, max(0, (price - l) / (h - l)))
    }
}

struct MktMoneyDay: Codable, Equatable { var day: String; var per: [String: Double] }

struct MktRate: Codable, Equatable, Identifiable {
    enum Group: String, Codable, CaseIterable {
        case overnight, bills, bonds, currency
        var word: String { switch self { case .overnight: "Overnight"; case .bills: "Treasury bills"; case .bonds: "Government bonds"; case .currency: "Currency" } }
    }
    var id: String
    var name: String
    var market: Mkt
    var group: Group
    var value: Double
    var day: String
    var source: String
    var days: Int? = nil

    var text: String { group == .currency ? String(format: "%.2f", value) : String(format: "%.2f%%", value) }
}

struct MktOptionSide: Codable, Equatable {
    var key: String
    var price: Double?
    var before: Double? = nil
    var bid: Double? = nil, ask: Double? = nil
    var volume: Double? = nil
    var openInterest: Double? = nil, openInterestBefore: Double? = nil
    var swing: Double? = nil
    var delta: Double? = nil, theta: Double? = nil, vega: Double? = nil, gamma: Double? = nil
}
struct MktStrike: Codable, Equatable, Identifiable {
    var strike: Double
    var call: MktOptionSide?
    var put: MktOptionSide?
    var id: Double { strike }
}
struct MktChain: Codable, Equatable {
    var expiry: String
    var now: Double?
    var rows: [MktStrike]
    var stamp: MktStamp

    var callsOpen: Double { rows.reduce(0) { $0 + ($1.call?.openInterest ?? 0) } }
    var putsOpen: Double { rows.reduce(0) { $0 + ($1.put?.openInterest ?? 0) } }
    var ratio: Double? { callsOpen > 0 ? putsOpen / callsOpen : nil }
    var middle: Double? { now.flatMap { n in rows.min { abs($0.strike - n) < abs($1.strike - n) }?.strike } }
    func around(_ n: Int) -> [MktStrike] {
        guard let m = middle, let i = rows.firstIndex(where: { $0.strike == m }) else { return rows }
        return Array(rows[max(0, i - n)...min(rows.count - 1, i + n)])
    }
}

enum MktRead {
    static func key(_ s: String) -> String {
        let out = CharacterSet.whitespacesAndNewlines.union(.controlCharacters).union(.illegalCharacters)
        return String(String.UnicodeScalarView(s.unicodeScalars.filter { !out.contains($0) }))
    }
    static func num(_ v: Any?) -> Double? {
        if v is NSNull { return nil }
        if let s = v as? String {
            let t = s.replacingOccurrences(of: ",", with: "").replacingOccurrences(of: "%", with: "").trimmingCharacters(in: .whitespaces)
            guard let d = Double(t), d.isFinite else { return nil }
            return d
        }
        if let n = v as? NSNumber { let d = n.doubleValue; return d.isFinite ? d : nil }
        return nil
    }
    static func above(_ v: Any?) -> Double? { num(v).flatMap { $0 > 0 ? $0 : nil } }
    static func str(_ v: Any?) -> String? {
        if let s = v as? String { let t = s.trimmingCharacters(in: .whitespacesAndNewlines); return t.isEmpty ? nil : t }
        return nil
    }
    static func json(_ d: Data) -> [String: Any]? { (try? JSONSerialization.jsonObject(with: d)) as? [String: Any] }

    static func time(_ s: String) -> Date? {
        let b = Array(s.utf8)
        guard b.count >= 19, b[4] == 45, b[7] == 45, b[13] == 58, b[16] == 58 else { return nil }
        func n(_ i: Int, _ c: Int) -> Int? {
            guard i + c <= b.count else { return nil }
            var v = 0
            for k in i..<(i + c) { guard b[k] >= 48, b[k] <= 57 else { return nil }; v = v * 10 + Int(b[k] - 48) }
            return v
        }
        guard let y = n(0, 4), let m = n(5, 2), let d = n(8, 2), let h = n(11, 2), let mi = n(14, 2), let sec = n(17, 2),
              (1...12).contains(m), (1...31).contains(d) else { return nil }
        var i = 19, part = 0.0, unit = 0.1
        if i < b.count, b[i] == 46 { i += 1; while i < b.count, b[i] >= 48, b[i] <= 57 { part += Double(b[i] - 48) * unit; unit /= 10; i += 1 } }
        var off = 0
        if i < b.count, b[i] == 43 || b[i] == 45 {
            guard let oh = n(i + 1, 2), let om = n(i + (i + 3 < b.count && b[i + 3] == 58 ? 4 : 3), 2) else { return nil }
            off = (oh * 60 + om) * (b[i] == 43 ? 60 : -60)
        }
        let yy = m <= 2 ? y - 1 : y, era = yy / 400, yoe = yy - era * 400
        let doy = (153 * (m + (m > 2 ? -3 : 9)) + 2) / 5 + d - 1
        let days = era * 146097 + yoe * 365 + yoe / 4 - yoe / 100 + doy - 719468
        return Date(timeIntervalSince1970: Double(days * 86400 + h * 3600 + mi * 60 + sec - off) + part)
    }
    static func millis(_ v: Any?) -> Date? { above(v).map { Date(timeIntervalSince1970: $0 / 1000) } }

    static func day(_ key: String, _ m: Mkt, _ o: Double, _ h: Double, _ l: Double, _ c: Double, _ v: Double, _ board: MktBoard = .shares) -> MktBar? {
        let s = MktClock.session(key, m, board)
        guard let a = s?.open ?? MktClock.date(key, m == .india ? 555 : 570, m), let z = s?.close ?? MktClock.date(key, m == .india ? 930 : 960, m) else { return nil }
        return MktBar(start: a, end: z, open: o, high: h, low: l, close: c, volume: v)
    }
    static func sound(_ b: MktBar) -> Bool { b.open > 0 && b.low > 0 && b.close > 0 && b.high >= max(b.open, b.close) - 1e-6 && b.low <= min(b.open, b.close) + 1e-6 }

    static func tidy(_ b: [MktBar]) -> [MktBar] {
        var out: [MktBar] = []
        for x in b.filter(sound).sorted(by: { $0.start < $1.start }) {
            if out.last?.start == x.start { out[out.count - 1] = x } else { out.append(x) }
        }
        return out
    }
}

enum MktUpstox {
    static let source = "Upstox"
    static let feed = MktFeed.unknown

    static func quotes(_ keys: [String]) -> MktAsk? { MktAsk(.upstox, "/v3/market-quote/quotes", [("instrument_key", keys.prefix(500).joined(separator: ","))]) }
    static func search(_ q: String, segments: String = "", page: Int = 1) -> MktAsk? {
        MktAsk(.upstox, "/v2/instruments/search", [("query", String(q.prefix(50)))] + (segments.isEmpty ? [] : [("segments", segments)]) + [("records", "30"), ("page_number", "\(page)")])
    }
    static func chain(_ key: String, _ expiry: String) -> MktAsk? { MktAsk(.upstox, "/v2/option/chain", [("instrument_key", key), ("expiry_date", expiry)]) }
    static func contracts(_ key: String) -> MktAsk? { MktAsk(.upstox, "/v2/option/contract", [("instrument_key", key)]) }
    static func days(_ key: String, from: String, to: String) -> MktAsk? { MktAsk(.upstox, "/v3/historical-candle/\(MktAsk.part(key))/days/1/\(to)/\(from)") }
    static func minutes(_ key: String, _ n: Int, from: String, to: String) -> MktAsk? { MktAsk(.upstox, "/v3/historical-candle/\(MktAsk.part(key))/minutes/\(n)/\(to)/\(from)") }
    static func today(_ key: String, _ n: Int) -> MktAsk? { MktAsk(.upstox, "/v3/historical-candle/intraday/\(MktAsk.part(key))/minutes/\(n)") }
    static func ratios(_ isin: String) -> MktAsk? { MktAsk(.upstox, "/v2/fundamentals/\(MktAsk.part(isin))/key-ratios") }
    static func actions(_ isin: String) -> MktAsk? { MktAsk(.upstox, "/v2/fundamentals/\(MktAsk.part(isin))/corporate-actions") }
    static func news(_ keys: [String]) -> MktAsk? {
        MktAsk(.upstox, "/v2/news", [("category", "instrument_keys"), ("instrument_keys", keys.prefix(30).joined(separator: ",")), ("page_number", "1"), ("page_size", "50")])
    }

    static func refusal(_ d: Data, _ status: Int) -> String {
        let e = ((MktRead.json(d)?["errors"] as? [[String: Any]])?.first).flatMap { MktRead.str($0["error_code"]) ?? MktRead.str($0["errorCode"]) } ?? ""
        switch e {
        case "UDAPI100050", "UDAPI100011": return "Upstox does not know this key. It lasts one year."
        case "UDAPI100067": return "This Upstox key may not read that."
        default: break
        }
        switch status {
        case 401, 403: return "Upstox does not accept this key."
        case 429: return "Upstox asks to wait a little."
        case 500...: return "Upstox is not answering right now."
        default: return "Upstox could not answer (\(status))."
        }
    }

    static func quotes(_ d: Data) -> [String: MktQuote] {
        guard let all = MktRead.json(d)?["data"] as? [String: Any] else { return [:] }
        var out: [String: MktQuote] = [:]
        for v in all.values {
            guard let q = v as? [String: Any], let key = MktRead.str(q["instrument_token"]), let p = MktRead.above(q["last_price"]) else { continue }
            let ohlc = q["ohlc"] as? [String: Any]
            let at = MktRead.millis(q["last_trade_time"]) ?? MktRead.str(q["timestamp"]).flatMap(MktRead.time) ?? .distantPast
            let before = MktRead.above(q["prev_close_price"]) ?? MktRead.num(q["net_change"]).flatMap { p - $0 > 0 ? p - $0 : nil }
            let book = q["depth"] as? [String: Any]
            func top(_ side: String) -> Double? { MktRead.above(((book?[side] as? [[String: Any]])?.first)?["price"]) }
            out[key] = MktQuote(price: p, before: before, open: MktRead.above(ohlc?["open"]), high: MktRead.above(ohlc?["high"]), low: MktRead.above(ohlc?["low"]),
                                volume: MktRead.above(q["volume"]), yearHigh: MktRead.above(q["year_high"]), yearLow: MktRead.above(q["year_low"]),
                                floor: MktRead.above(q["lower_circuit_limit"]), ceiling: MktRead.above(q["upper_circuit_limit"]),
                                openInterest: MktRead.above(q["oi"]), openInterestBefore: MktRead.above(q["previous_oi"]),
                                bid: top("buy"), ask: top("sell"), stamp: MktStamp(at: at, feed: feed, source: source))
        }
        return out
    }

    static func bars(_ d: Data, minutes: Int?, _ board: MktBoard = .shares) -> [MktBar] {
        guard let c = (MktRead.json(d)?["data"] as? [String: Any])?["candles"] as? [[Any]] else { return [] }
        return MktRead.tidy(c.compactMap { r in
            guard r.count >= 6, let s = r[0] as? String, let at = MktRead.time(s), let o = MktRead.num(r[1]), let h = MktRead.num(r[2]),
                  let l = MktRead.num(r[3]), let z = MktRead.num(r[4]) else { return nil }
            let v = MktRead.num(r[5]) ?? 0
            guard let n = minutes else { return MktRead.day(MktClock.key(at, .india), .india, o, h, l, z, v, board) }
            return MktBar(start: at, end: at.addingTimeInterval(Double(n) * 60), open: o, high: h, low: l, close: z, volume: v)
        })
    }

    static func items(_ d: Data) -> [MktItem] { ((MktRead.json(d)?["data"] as? [[String: Any]]) ?? []).compactMap(item) }

    static func item(_ j: [String: Any]) -> MktItem? {
        guard let key = MktRead.str(j["instrument_key"]), let bar = key.firstIndex(of: "|") else { return nil }
        let segment = String(key[..<bar]), type = MktRead.str(j["instrument_type"]) ?? ""
        let exchange = String(segment.prefix(while: { $0 != "_" }))
        let kind: MktItem.Kind
        switch (segment, type) {
        case let (s, "CE") where s.hasSuffix("_FO") && s != "MCX_FO", let (s, "PE") where s.hasSuffix("_FO") && s != "MCX_FO": kind = .option
        case let (s, "FUT") where s.hasSuffix("_FO") && s != "MCX_FO": kind = .future
        case ("NSE_INDEX", _), ("BSE_INDEX", _): kind = .index
        case ("NSE_EQ", _), ("BSE_EQ", _): kind = .share
        default: return nil
        }
        let symbol = MktRead.str(j["trading_symbol"]) ?? String(key[key.index(after: bar)...])
        let expiry = MktRead.str(j["expiry"]).map { String($0.prefix(10)) } ?? MktRead.millis(j["expiry"]).map { MktClock.key($0, .india) }
        return MktItem(market: .india, kind: kind, symbol: symbol, name: MktRead.str(j["name"]) ?? symbol, exchange: exchange == "NCD" || exchange == "BCD" ? "NSE" : exchange,
                       key: key, isin: MktRead.str(j["isin"]), lot: MktRead.above(j["lot_size"]), tick: MktRead.above(j["tick_size"]).map { $0 / 100 },
                       most: MktRead.above(j["freeze_quantity"]), expiry: expiry, strike: MktRead.above(j["strike_price"]),
                       call: type == "CE" ? true : type == "PE" ? false : nil, under: MktRead.str(j["underlying_key"]), weekly: j["weekly"] as? Bool)
    }

    static func chain(_ d: Data, now: Date) -> MktChain? {
        guard let rows = MktRead.json(d)?["data"] as? [[String: Any]], let first = rows.first else { return nil }
        func side(_ v: Any?) -> MktOptionSide? {
            guard let s = v as? [String: Any], let key = MktRead.str(s["instrument_key"]) else { return nil }
            let m = s["market_data"] as? [String: Any], g = s["option_greeks"] as? [String: Any]
            return MktOptionSide(key: key, price: MktRead.above(m?["ltp"]), before: MktRead.above(m?["close_price"]), bid: MktRead.above(m?["bid_price"]), ask: MktRead.above(m?["ask_price"]),
                                 volume: MktRead.num(m?["volume"]), openInterest: MktRead.num(m?["oi"]), openInterestBefore: MktRead.num(m?["prev_oi"]),
                                 swing: MktRead.above(g?["iv"]), delta: MktRead.num(g?["delta"]), theta: MktRead.num(g?["theta"]), vega: MktRead.num(g?["vega"]), gamma: MktRead.num(g?["gamma"]))
        }
        return MktChain(expiry: MktRead.str(first["expiry"]).map { String($0.prefix(10)) } ?? "", now: MktRead.above(first["underlying_spot_price"]),
                        rows: rows.compactMap { r in MktRead.above(r["strike_price"]).map { MktStrike(strike: $0, call: side(r["call_options"]), put: side(r["put_options"])) } }.sorted { $0.strike < $1.strike },
                        stamp: MktStamp(at: now, feed: feed, source: source))
    }

    static func ratios(_ d: Data) -> [(name: String, own: String, sector: String?)] {
        ((MktRead.json(d)?["data"] as? [[String: Any]]) ?? []).compactMap { r in
            guard let n = MktRead.str(r["name"]), let v = MktRead.str(r["company_value"]) else { return nil }
            return (n, v, MktRead.str(r["sector_value"]))
        }
    }
}

enum MktAlpaca {
    static let source = "IEX, through Alpaca"

    static func quotes(_ s: [String]) -> MktAsk? { MktAsk(.alpaca, "/v2/stocks/snapshots", [("symbols", s.joined(separator: ",")), ("feed", "iex")]) }
    static func bars(_ s: [String], _ step: String, from: String, to: String? = nil, page: String? = nil, feed: String = "sip") -> MktAsk? {
        var q = [("symbols", s.joined(separator: ",")), ("timeframe", step), ("start", from)]
        if let to { q.append(("end", to)) }
        q += [("limit", "10000"), ("adjustment", "split"), ("feed", feed), ("sort", "asc")]
        if let page { q.append(("page_token", page)) }
        return MktAsk(.alpaca, "/v2/stocks/bars", q)
    }
    static func news(_ s: [String]) -> MktAsk? {
        var q = [("limit", "50"), ("sort", "desc")]
        if !s.isEmpty { q.append(("symbols", s.joined(separator: ","))) }
        return MktAsk(.alpaca, "/v1beta1/news", q)
    }
    static func chain(_ s: String, _ expiry: String, page: String? = nil) -> MktAsk? {
        var q = [("feed", "indicative"), ("expiration_date", expiry), ("limit", "1000")]
        if let page { q.append(("page_token", page)) }
        return MktAsk(.alpaca, "/v1beta1/options/snapshots/\(MktAsk.part(s))", q)
    }
    static func contracts(_ s: String, from: String, to: String, page: String? = nil) -> MktAsk? {
        var q = [("underlying_symbols", s), ("expiration_date_gte", from), ("expiration_date_lte", to), ("limit", "10000")]
        if let page { q.append(("page_token", page)) }
        return MktAsk(.alpacaList, "/v2/options/contracts", q)
    }
    static func pair(_ typed: [String]) -> [String] {
        let t = typed.map(MktRead.key)
        guard t.count == 2, t[1].count < t[0].count, t[1].hasPrefix("PK") || t[1].hasPrefix("AK"), !t[0].hasPrefix("PK"), !t[0].hasPrefix("AK") else { return t }
        return [t[1], t[0]]
    }
    static func why(id: String, secret: String, code: Int, list: Int) -> String {
        if (200..<300).contains(list) { return "Your paper keys are right, but Alpaca gives them no prices yet (\(code)). They are saved: try again later." }
        if id.lowercased().contains("http") || secret.lowercased().contains("http") { return "That is Alpaca's web address, not a key. Copy the two lines under it." }
        if id.hasPrefix("AK") { return "This key ID starts with AK, so it looks like a live account's. In Alpaca, switch to the paper account and make a new pair there." }
        if id.hasPrefix("PK") { return "The key ID looks like a paper one, so the kind of account is fine. But Alpaca doesn't know it with this secret (\(secret.count) characters). Make a new pair there and copy both." }
        return "This doesn't look like a paper key ID: those start with PK. Make a new pair in Alpaca's paper account and copy both."
    }
    static func share(_ s: String) -> MktAsk? { MktAsk(.alpacaList, "/v2/assets/\(MktAsk.part(s))") }

    static func refusal(_ status: Int) -> String {
        switch status {
        case 401: return "Alpaca does not accept this key pair."
        case 403: return "Alpaca doesn't give this with a free account."
        case 429: return "Alpaca asks to wait a little."
        case 500...: return "Alpaca is not answering right now."
        default: return "Alpaca could not answer (\(status))."
        }
    }

    static func quotes(_ d: Data) -> [String: MktQuote] {
        guard let j = MktRead.json(d) else { return [:] }
        let all = (j["snapshots"] as? [String: Any]) ?? j
        var out: [String: MktQuote] = [:]
        for (s, v) in all {
            guard let q = v as? [String: Any] else { continue }
            let t = q["latestTrade"] as? [String: Any], b = q["latestQuote"] as? [String: Any], day = q["dailyBar"] as? [String: Any], last = q["prevDailyBar"] as? [String: Any]
            guard let p = MktRead.above(t?["p"]), let at = MktRead.str(t?["t"]).flatMap(MktRead.time) else { continue }
            out[s] = MktQuote(price: p, before: MktRead.above(last?["c"]), open: MktRead.above(day?["o"]), high: MktRead.above(day?["h"]), low: MktRead.above(day?["l"]),
                              volume: MktRead.above(day?["v"]), bid: MktRead.above(b?["bp"]), ask: MktRead.above(b?["ap"]), stamp: MktStamp(at: at, feed: .live, source: source))
        }
        return out
    }

    static func bars(_ d: Data, minutes: Int?) -> (bars: [String: [MktBar]], next: String?) {
        guard let j = MktRead.json(d) else { return ([:], nil) }
        var out: [String: [MktBar]] = [:]
        for (s, v) in (j["bars"] as? [String: Any]) ?? [:] {
            out[s] = MktRead.tidy(((v as? [[String: Any]]) ?? []).compactMap { b in
                guard let at = MktRead.str(b["t"]).flatMap(MktRead.time), let o = MktRead.num(b["o"]), let h = MktRead.num(b["h"]), let l = MktRead.num(b["l"]), let c = MktRead.num(b["c"]) else { return nil }
                let vol = MktRead.num(b["v"]) ?? 0
                guard let n = minutes else { return MktRead.day(MktClock.key(at, .us), .us, o, h, l, c, vol) }
                return MktBar(start: at, end: at.addingTimeInterval(Double(n) * 60), open: o, high: h, low: l, close: c, volume: vol)
            })
        }
        return (out, MktRead.str(j["next_page_token"]))
    }

    static func contract(_ s: String) -> (under: String, expiry: String, call: Bool, strike: Double)? {
        guard s.count > 15 else { return nil }
        let tail = s.suffix(15), day = tail.prefix(6), side = tail.dropFirst(6).prefix(1), strike = Double(tail.suffix(8))
        guard Int(day) != nil, side == "C" || side == "P", let k = strike else { return nil }
        let d = Array(day)
        return (String(s.dropLast(15)), "20\(d[0])\(d[1])-\(d[2])\(d[3])-\(d[4])\(d[5])", side == "C", k / 1000)
    }

    static func chain(_ pages: [Data], expiry: String, now price: Double?, open: [String: Double], at: Date) -> MktChain {
        var rows: [Double: MktStrike] = [:], newest = Date.distantPast
        for d in pages {
            for (s, v) in (MktRead.json(d)?["snapshots"] as? [String: Any]) ?? [:] {
                guard let c = contract(s), c.expiry == expiry, let q = v as? [String: Any] else { continue }
                let t = q["latestTrade"] as? [String: Any], b = q["latestQuote"] as? [String: Any], g = q["greeks"] as? [String: Any], last = q["prevDailyBar"] as? [String: Any]
                if let w = MktRead.str(t?["t"]).flatMap(MktRead.time) { newest = max(newest, w) }
                let side = MktOptionSide(key: s, price: MktRead.above(t?["p"]), before: MktRead.above(last?["c"]), bid: MktRead.above(b?["bp"]), ask: MktRead.above(b?["ap"]),
                                         volume: MktRead.num((q["dailyBar"] as? [String: Any])?["v"]), openInterest: open[s], swing: MktRead.above(q["impliedVolatility"]).map { $0 * 100 },
                                         delta: MktRead.num(g?["delta"]), theta: MktRead.num(g?["theta"]), vega: MktRead.num(g?["vega"]), gamma: MktRead.num(g?["gamma"]))
                var r = rows[c.strike] ?? MktStrike(strike: c.strike, call: nil, put: nil)
                if c.call { r.call = side } else { r.put = side }
                rows[c.strike] = r
            }
        }
        return MktChain(expiry: expiry, now: price, rows: rows.values.sorted { $0.strike < $1.strike },
                        stamp: MktStamp(at: newest == .distantPast ? at : newest, feed: .delayed(minutes: 15), source: "Alpaca, indication only"))
    }
    static func contracts(_ d: Data) -> (open: [String: Double], expiries: [String], next: String?) {
        let j = MktRead.json(d), all = (j?["option_contracts"] as? [[String: Any]]) ?? []
        var open: [String: Double] = [:], days = Set<String>()
        for c in all {
            guard let s = MktRead.str(c["symbol"]) else { continue }
            if let o = MktRead.num(c["open_interest"]) { open[s] = o }
            if let e = MktRead.str(c["expiration_date"]) { days.insert(e) }
        }
        return (open, days.sorted(), MktRead.str(j?["next_page_token"]))
    }
}

enum MktRates {
    static func curve(_ year: Int) -> MktAsk? { treasury("daily_treasury_yield_curve", year) }
    static func bills(_ year: Int) -> MktAsk? { treasury("daily_treasury_bill_rates", year) }
    private static func treasury(_ type: String, _ year: Int) -> MktAsk? {
        MktAsk(.treasury, "/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/\(year)/all",
               [("type", type), ("field_tdr_date_value", "\(year)"), ("_format", "csv")])
    }
    static let fed = MktAsk(.newYorkFed, "/api/rates/all/latest.json")
    static func rupee(from: String) -> MktAsk? { MktAsk(.frankfurter, "/v1/\(from)..", [("base", "USD"), ("symbols", "INR")]) }

    static func table(_ text: String) -> [(day: String, row: [String: Double])] {
        let lines = text.split(whereSeparator: \.isNewline).map(String.init)
        guard let head = lines.first.map(cells), head.first?.lowercased() == "date" else { return [] }
        var out: [(String, [String: Double])] = []
        for l in lines.dropFirst() {
            let c = cells(l), d = c.first.map { $0.split(separator: "/").compactMap { Int($0) } } ?? []
            guard d.count == 3 else { continue }
            var row: [String: Double] = [:]
            for (h, v) in zip(head, c).dropFirst() { if let x = Double(v) { row[h.lowercased()] = x } }
            out.append((String(format: "%04d-%02d-%02d", d[2], d[0], d[1]), row))
        }
        return out.sorted { $0.0 < $1.0 }.map { (day: $0.0, row: $0.1) }
    }
    private static func cells(_ l: String) -> [String] {
        l.split(separator: ",", omittingEmptySubsequences: false).map { $0.trimmingCharacters(in: CharacterSet(charactersIn: "\" \u{feff}\r")) }
    }

    static let terms: [(column: String, name: String, days: Int)] = [
        ("1 mo", "1 month", 30), ("3 mo", "3 months", 91), ("6 mo", "6 months", 182), ("1 yr", "1 year", 365), ("2 yr", "2 years", 730),
        ("5 yr", "5 years", 1826), ("10 yr", "10 years", 3652), ("30 yr", "30 years", 10957)]
    static func curve(_ text: String) -> [MktRate] {
        table(text).flatMap { d in
            terms.compactMap { t in
                d.row[t.column].map { MktRate(id: "us.\(t.column.replacingOccurrences(of: " ", with: ""))", name: "US \(t.name)", market: .us, group: t.days < 366 ? .bills : .bonds, value: $0, day: d.day, source: "US Treasury", days: t.days) }
            }
        }
    }

    static func bills(_ text: String) -> [MktRate] {
        table(text).flatMap { d in
            [4, 13, 26, 52].compactMap { w in
                d.row["\(w) weeks coupon equivalent"].map { MktRate(id: "us.bill\(w)", name: "US \(w)-week bill", market: .us, group: .bills, value: $0, day: d.day, source: "US Treasury", days: w * 7) }
            }
        }
    }

    static func fed(_ d: Data) -> [MktRate] {
        let names = ["EFFR": "Fed funds", "SOFR": "SOFR", "OBFR": "Bank overnight"]
        return ((MktRead.json(d)?["refRates"] as? [[String: Any]]) ?? []).compactMap { r in
            guard let t = MktRead.str(r["type"]), let n = names[t], let v = MktRead.num(r["percentRate"]), let day = MktRead.str(r["effectiveDate"]) else { return nil }
            return MktRate(id: "us.\(t.lowercased())", name: n, market: .us, group: .overnight, value: v, day: day, source: "New York Fed", days: 1)
        }.sorted { $0.id < $1.id }
    }

    static func rupee(_ d: Data) -> [MktRate] {
        ((MktRead.json(d)?["rates"] as? [String: Any]) ?? [:]).compactMap { k, v in
            guard k.count == 10, let x = MktRead.above((v as? [String: Any])?["INR"]) else { return nil }
            return MktRate(id: "fx.usdinr", name: "Dollar in rupees", market: .india, group: .currency, value: x, day: k, source: "Central bank rates, Frankfurter")
        }.sorted { $0.day < $1.day }
    }

    static let world: [(code: String, name: String)] = [
        ("USD", "US dollar"), ("INR", "Indian rupee"), ("EUR", "Euro"), ("GBP", "British pound"), ("JPY", "Japanese yen"), ("CNY", "Chinese yuan"), ("SGD", "Singapore dollar"),
        ("AUD", "Australian dollar"), ("CAD", "Canadian dollar"), ("CHF", "Swiss franc"), ("HKD", "Hong Kong dollar"), ("THB", "Thai baht")]
    static func money(from: String) -> MktAsk? {
        MktAsk(.frankfurter, "/v1/\(from)..", [("base", "USD"), ("symbols", world.map(\.code).filter { $0 != "USD" }.joined(separator: ","))])
    }
    static func money(_ d: Data) -> [MktMoneyDay] {
        var out: [MktMoneyDay] = []
        for (day, v) in (MktRead.json(d)?["rates"] as? [String: Any]) ?? [:] {
            guard day.count == 10, let row = v as? [String: Any] else { continue }
            var per: [String: Double] = ["USD": 1]
            for w in world { if let x = MktRead.above(row[w.code]) { per[w.code] = x } }
            if per.count > 1 { out.append(MktMoneyDay(day: day, per: per)) }
        }
        return out.sorted { $0.day < $1.day }
    }

    static func reserveBank(title: String, html: String, at: Date) -> [MktRate] {
        let t = words(html)
        if title.contains("Money Market Operations"), let day = longDay(title) {
            func row(_ label: String, _ column: Int, until stop: String) -> Double? {
                guard let i = t.firstIndex(where: { $0.hasPrefix(label) }) else { return nil }
                let end = t[(i + 1)...].firstIndex { $0.hasPrefix(stop) } ?? t.count
                let n = t[(i + 1)..<end].filter { !$0.contains("/") }.compactMap { MktRead.num($0) }
                return column >= 0 ? (column < n.count ? n[column] : nil) : n.last
            }
            let found: [(String, String, Double?)] = [
                ("call", "Call money", row("I. Call Money", 1, until: "II.")),
                ("triparty", "Triparty repo", row("II. Triparty Repo", 1, until: "III.")),
                ("market", "Market repo", row("III. Market Repo", 1, until: "IV.")),
                ("msf", "RBI lends at (MSF)", row("3. MSF", -1, until: "4. SDF")),
                ("sdf", "RBI borrows at (SDF)", row("4. SDF", -1, until: "5. "))]
            return found.compactMap { id, name, v in
                v.flatMap { $0 > 0 && $0 < 30 ? MktRate(id: "in.\(id)", name: name, market: .india, group: .overnight, value: $0, day: day, source: "Reserve Bank of India", days: 1) : nil }
            }
        }
        if title.contains("Treasury Bills"), title.contains("Full Auction Result"), let i = t.firstIndex(where: { $0.hasPrefix("Cut-off price") }) {
            let cells = t[(i + 1)...].prefix(6).map { $0 }
            guard cells.count == 6 else { return [] }
            return zip([91, 182, 364], cells[3...]).compactMap { days, c in
                guard let a = c.range(of: "YTM:"), let v = MktRead.num(String(c[a.upperBound...]).replacingOccurrences(of: ")", with: "")), v > 0, v < 30 else { return nil }
                return MktRate(id: "in.t\(days)", name: "India \(days) days", market: .india, group: .bills, value: v, day: MktClock.key(at, .india), source: "Reserve Bank of India", days: days)
            }
        }
        return []
    }

    static func words(_ html: String) -> [String] {
        var out: [String] = [], word = "", tag = false
        func close() { let w = MktText.plain(word); if !w.isEmpty { out.append(w) }; word = "" }
        for c in html {
            if c == "<" { close(); tag = true } else if c == ">" { if tag { tag = false } else { word.append(c) } } else if !tag { word.append(c) }
        }
        close()
        return out
    }
    static func longDay(_ s: String) -> String? {
        let w = s.replacingOccurrences(of: ",", with: " ").split(separator: " ").map(String.init)
        guard let i = w.firstIndex(where: { MktText.month($0) != nil && $0.count > 2 }), i + 2 < w.count, let m = MktText.month(w[i]), let d = Int(w[i + 1]), let y = Int(w[i + 2]), y > 2000 else { return nil }
        return String(format: "%04d-%02d-%02d", y, m, d)
    }
}

struct MktRateBook: Codable, Equatable {
    var newest: [String: MktRate] = [:]
    var past: [String: [String: Double]] = [:]

    mutating func add(_ r: [MktRate]) {
        for x in r {
            past[x.id, default: [:]][x.day] = x.value
            if let n = newest[x.id], n.day > x.day { continue }
            newest[x.id] = x
        }
    }
    func list(_ m: Mkt? = nil, _ g: MktRate.Group? = nil) -> [MktRate] {
        newest.values.filter { (m == nil || $0.market == m) && (g == nil || $0.group == g) }.sorted { ($0.group.rawValue, $0.days ?? 0, $0.id) < ($1.group.rawValue, $1.days ?? 0, $1.id) }
    }
    func line(_ id: String) -> [(day: String, value: Double)] { (past[id] ?? [:]).sorted { $0.key < $1.key }.map { (day: $0.key, value: $0.value) } }
    func change(_ id: String) -> Double? { let l = line(id); return l.count > 1 ? l[l.count - 1].value - l[l.count - 2].value : nil }
    func moved(_ r: MktRate) -> String? {
        guard let d = change(r.id) else { return nil }
        if abs(d) < 0.005 { return "No change" }
        if r.group != .currency { return MktSay.move(d, r.market) + " pt" }
        let b = r.value - d
        return b > 0 ? MktSay.change(d / b * 100) : nil
    }
}
