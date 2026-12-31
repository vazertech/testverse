import Foundation

enum MktMade {
    static let source = "Made-up prices"
    static let shot = ProcessInfo.processInfo.environment["MOO_SHOT"] != nil
    static var now: Date { shot ? Date(timeIntervalSince1970: 1_798_102_020) : Date() }

    private static let level: [String: Double] = [
        "NSE_INDEX|Nifty 50": 26_140, "BSE_INDEX|SENSEX": 85_410, "NSE_INDEX|Nifty Bank": 59_020, "NSE_INDEX|India VIX": 11.4,
        "SPY": 690, "QQQ": 620, "DIA": 486, "IWM": 252, "AAPL": 272, "MSFT": 486, "NVDA": 188, "TSLA": 485, "NIFTYBEES": 294, "GOLDBEES": 112]
    private static func target(_ i: MktItem) -> Double {
        level[i.key] ?? Double(80 + MktSample.seed(i.symbol) % (i.market == .india ? 3_900 : 520))
    }

    private static let lock = NSLock()
    private static var kept: [String: [MktBar]] = [:]

    static func days(_ i: MktItem, _ now: Date) -> [MktBar] {
        let id = "\(i.id) \(MktClock.key(now, i.market))"
        lock.lock(); defer { lock.unlock() }
        if let k = kept[id] { return k }
        var b = MktSample.days(i.symbol, i.market, from: "2016-01-01", to: now)
        guard let last = b.last?.close, last > 0 else { return [] }
        let f = target(i) / last
        func r(_ x: Double) -> Double { (x * f * 100).rounded() / 100 }
        for n in b.indices { b[n].open = r(b[n].open); b[n].high = r(b[n].high); b[n].low = r(b[n].low); b[n].close = r(b[n].close) }
        kept[id] = b
        return b
    }

    private static func today(_ i: MktItem, _ now: Date) -> (bars: [MktBar], before: Double)? {
        let all = days(i, now)
        for n in 0..<12 {
            let k = MktClock.key(now.addingTimeInterval(-Double(n) * 86_400), i.market)
            guard let s = MktClock.session(k, i.market, i.board), s.open <= now else { continue }
            guard let before = all.last(where: { $0.end <= s.open })?.close else { return nil }
            var g = MktSample.Dice(s: MktSample.seed(i.symbol + k)), out: [MktBar] = [], t = s.open
            let drift = Double.random(in: -0.0002...0.00026, using: &g), w = i.kind == .index || i.kind == .fund ? 0.0005 : 0.0011
            var p = before * (1 + Double.random(in: -0.003...0.004, using: &g))
            let end = min(now, s.close)
            while t < end {
                let o = p
                p *= 1 + drift + w * Double.random(in: -1...1, using: &g)
                out.append(MktBar(start: t, end: t.addingTimeInterval(300), open: o, high: max(o, p) * (1 + w / 3), low: min(o, p) * (1 - w / 3), close: p, volume: Double.random(in: 2e3...3e4, using: &g)))
                t.addTimeInterval(300)
            }
            if s.close <= now, let c = all.last(where: { $0.end == s.close })?.close, let e = out.last?.close, e > 0 {
                let off = c / e
                for x in out.indices {
                    let f = 1 + (off - 1) * Double(x + 1) / Double(out.count)
                    out[x].open *= f; out[x].high *= f; out[x].low *= f; out[x].close *= f
                }
            }
            return (out, before)
        }
        return nil
    }

    static func line(_ i: MktItem, _ span: MktSpan, _ now: Date) -> [MktBar] {
        let all = days(i, now)
        func last(_ n: Double) -> [MktBar] { all.filter { $0.end >= now.addingTimeInterval(-n * 86_400) } }
        switch span {
        case .day: return today(i, now)?.bars ?? []
        case .week, .month:
            let cuts = span == .week ? 12 : 6
            var out: [MktBar] = []
            for d in last(span == .week ? 8 : 31) {
                var g = MktSample.Dice(s: MktSample.seed(i.symbol + "\(Int(d.start.timeIntervalSince1970))"))
                let step = d.end.timeIntervalSince(d.start) / Double(cuts)
                var p = d.open
                for n in 0..<cuts {
                    let o = p, way = d.open + (d.close - d.open) * Double(n + 1) / Double(cuts)
                    p = n == cuts - 1 ? d.close : min(d.high, max(d.low, way + (d.high - d.low) * 0.3 * Double.random(in: -1...1, using: &g)))
                    let t = d.start.addingTimeInterval(step * Double(n))
                    out.append(MktBar(start: t, end: t.addingTimeInterval(step), open: o, high: max(o, p), low: min(o, p), close: p, volume: d.volume / Double(cuts)))
                }
            }
            if let t = today(i, now)?.bars, let f = t.first { out = out.filter { $0.end <= f.start } + t }
            return out
        case .year: return last(366)
        case .five: return last(1_827)
        case .all: return all
        }
    }

    static func quote(_ i: MktItem, _ now: Date) -> MktQuote? {
        guard let t = today(i, now), let p = t.bars.last else { return nil }
        let year = days(i, now).suffix(250)
        func r(_ x: Double) -> Double { (x * 100).rounded() / 100 }
        var q = MktQuote(price: r(p.close), before: t.before, stamp: MktStamp(at: p.end, feed: .sample, source: source))
        q.open = r(t.bars[0].open); q.high = r(t.bars.map(\.high).max()!); q.low = r(t.bars.map(\.low).min()!)
        if i.kind != .index { q.volume = t.bars.reduce(0) { $0 + $1.volume }.rounded() }
        q.yearHigh = max(year.map(\.high).max() ?? p.high, q.high!); q.yearLow = min(year.map(\.low).min() ?? p.low, q.low!)
        if i.market == .india, i.kind == .share { q.floor = r(t.before * 0.9); q.ceiling = r(t.before * 1.1) }
        return q
    }

    private static func step(_ p: Double) -> Double { p > 40_000 ? 100 : p > 10_000 ? 50 : p > 2_000 ? 20 : p > 400 ? 5 : 2.5 }
    private static func lot(_ i: MktItem) -> Double { i.market == .us ? 100 : i.symbol.contains("Bank") ? 30 : i.symbol == "SENSEX" ? 20 : i.kind == .index ? 65 : 250 }

    static func expiries(_ i: MktItem, _ now: Date) -> (days: [String], lot: Double?) {
        var out: [String] = [], t = now
        while out.count < 6 {
            let k = MktClock.key(t, i.market)
            var c = Calendar(identifier: .gregorian)
            c.timeZone = i.market.zone
            if c.component(.weekday, from: t) == (i.market == .us ? 6 : i.symbol == "SENSEX" ? 5 : 3), MktClock.session(k, i.market, i.board) != nil { out.append(k) }
            t.addTimeInterval(86_400)
        }
        return (out, lot(i))
    }
    static func chain(_ i: MktItem, _ expiry: String, _ now: Date) -> MktChain {
        let p = quote(i, now)?.price ?? target(i), s = step(p), mid = (p / s).rounded() * s
        let end = MktClock.date(expiry, 15 * 60 + 30, i.market) ?? now, years = max(0.002, end.timeIntervalSince(now) / (365 * 86_400))
        var g = MktSample.Dice(s: MktSample.seed(i.symbol + expiry)), rows: [MktStrike] = []
        func n(_ x: Double) -> Double { 0.5 * erfc(-x / 2.0.squareRoot()) }
        for k in -14...14 {
            let strike = mid + Double(k) * s
            guard strike > 0 else { continue }
            let vol = 0.115 + 0.00035 * Double(k * k) + (k < 0 ? 0.004 * Double(-k) / 4 : 0), root = vol * years.squareRoot()
            let d1 = log(p / strike) / root + root / 2, d2 = d1 - root
            let call = max(0.05, p * n(d1) - strike * n(d2)), put = max(0.05, call - p + strike)
            func side(_ v: Double, _ c: Bool) -> MktOptionSide {
                let far = Double(c ? k : -k), round = strike.truncatingRemainder(dividingBy: s * 10) == 0 ? 2.1 : 1.0
                let open = (exp(-pow((far - 3) / 5, 2)) * 9e6 * round * Double.random(in: 0.6...1, using: &g) + 2e4).rounded()
                let q = (v * 20).rounded() / 20
                var o = MktOptionSide(key: "made \(expiry) \(strike) \(c ? "C" : "P")", price: q)
                o.before = (q * Double.random(in: 0.8...1.25, using: &g) * 20).rounded() / 20
                o.volume = (open * Double.random(in: 0.4...2, using: &g)).rounded(); o.openInterest = open; o.openInterestBefore = (open * Double.random(in: 0.7...1.1, using: &g)).rounded()
                o.swing = (vol * 1_000).rounded() / 10; o.delta = ((c ? n(d1) : n(d1) - 1) * 100).rounded() / 100
                return o
            }
            rows.append(MktStrike(strike: strike, call: side(call, true), put: side(put, false)))
        }
        return MktChain(expiry: expiry, now: p, rows: rows, stamp: MktStamp(at: min(now, quote(i, now)?.stamp.at ?? now), feed: .sample, source: source))
    }
    static func futures(_ i: MktItem, _ now: Date) -> [MktItem] {
        guard i.market == .india, i.kind == .index || i.kind == .share else { return [] }
        return expiries(i, now).days.last.map { [MktItem(market: .india, kind: .future, symbol: i.symbol, name: "\(i.name) future", exchange: "NSE", key: "made|\(i.symbol) FUT", lot: lot(i), tick: 0.1, expiry: $0, under: i.key)] } ?? []
    }
    static let deep = MktDeepRead(
        at: Date(timeIntervalSince1970: 1_798_094_000), question: nil,
        summary: "A made-up company that earns well and grows steadily, but its price already asks for that growth. Its cash is real and its loans are small. Two of its five plants depend on one customer. The decision hangs on whether that contract is renewed in March.",
        business: "It sells packed food under its own three brands and makes products for other companies. The brands bring 70% of sales and most of the profit.",
        numbers: [.init(name: "Sales, last full year", value: "₹4,210 crore", means: "Up 14% in a year. Two thirds came from selling more, one third from higher prices.", source: 1),
                  .init(name: "Profit left from ₹100 of sales", value: "₹11.4", means: "Its two nearest rivals keep ₹8 to ₹9, so its brands do carry a better price.", source: 1),
                  .init(name: "Price against profit", value: "46 times", means: "Rivals stand at 31 to 38. One slow year would hurt more here than there.", source: 2)],
        news: [.init(when: "18 December 2026", what: "Its largest customer asked for new bids", why: "That contract brings about a fifth of sales. Losing it would leave two plants half empty.", source: 2),
               .init(when: "4 November 2026", what: "Sales grew 12% in the quarter", why: "Slower than the 16% before, and the first slowdown in six quarters.", source: 1)],
        good: [.init(title: "It keeps more of each sale than its rivals", why: "₹11.4 of every ₹100, against ₹8 to ₹9. It held that for three years while costs rose.", weight: 3, source: 1),
               .init(title: "The profit arrives as cash", why: "Cash from the business was 104% of profit over three years.", weight: 2, source: 1)],
        bad: [.init(title: "A fifth of sales hangs on one customer", why: "The contract ends in March 2027 and is open to other bidders.", weight: 3, source: 2),
              .init(title: "It costs more than its rivals", why: "46 times profit against 31 to 38, while its growth is slowing.", weight: 2, source: 2),
              .init(title: "The founders sold 2% in the autumn", why: "Their first sale in four years. They gave no reason.", weight: 1, source: 3)],
        change: ["The contract in March: renewed, shared or lost.", "Two quarters in a row with sales growth above 15%."],
        check: ["The customer named in note 34 of the yearly report.", "The results on 22 January 2027."],
        unknown: ["What the founders did with the money from their sale."],
        figures: [.init(id: "sales", value: 42_100_000_000, words: nil, source: 1), .init(id: "roce", value: 21, words: nil, source: 1)],
        sources: [MktLink(name: "Yearly report 2026 (made up)", link: "https://example.com/report"), MktLink(name: "Business newspaper (made up)", link: "https://example.com/news"), MktLink(name: "Exchange notice (made up)", link: "https://example.com/notice")],
        cost: 0.21, searches: 7,
        judged: [.init(id: "business", points: 8, why: "It keeps ₹11.4 of every ₹100 of sales, rivals ₹8 to ₹9, and the profit arrives as cash.", source: 1),
                 .init(id: "price", points: 3, why: "46 times profit against 31 to 38 for its rivals.", source: 2),
                 .init(id: "growth", points: 6, why: "Sales up 14% in the year, but only 12% in the last quarter.", source: 1),
                 .init(id: "safety", points: 6.5, why: "Loans are small. A fifth of sales hangs on one customer.", source: 2),
                 .init(id: "trend", points: nil, why: "No dependable source for its price against the index.", source: 0),
                 .init(id: "owners", points: 4, why: "The founders sold 2% in the autumn and gave no reason.", source: 3)])
    static let worth = MktIndexWorth(index: "Nifty 50", day: "2026-12-24", from: "2024-10-07", pe: .init(now: 20.6, middle: 21.7, below: 23), pb: .init(now: 3.1, middle: 3.4, below: 16), pays: .init(now: 1.35, middle: 1.29, below: 74))
    static let ratios: [(name: String, own: String, sector: String?)] = [
        ("Price to earnings", "24.6", "27.1"), ("Price to book", "6.2", "5.4"), ("Return on equity", "26%", "19%"), ("Debt to equity", "0.1", "0.3")]

    static func news(_ now: Date) -> [MktNews] {
        func n(_ title: String, _ min: Double, _ m: Mkt, _ k: MktNews.Kind = .news, _ sector: String? = nil) -> MktNews {
            MktNews(title: title, source: "Sample", at: now.addingTimeInterval(-min * 60), link: "https://example.com/\(MktSample.seed(title))", market: m, kind: k, sector: sector)
        }
        return [
            n("Banks lead a quiet morning as traders wait for the holiday", 12, .india, .news, "Banks"),
            n("Chip makers plan a new plant and ask for power first", 38, .us, .news, "Chips"),
            n("Sample Foods issue asked for 3.4 times by the second day", 55, .india, .ipo, "Everyday goods"),
            n("Regulator asks funds to show costs on one page", 90, .india, .official),
            n("Example Motors reports deliveries for the quarter", 130, .us, .filing, "Cars"),
            n("Oil slips for a third day; refiners gain", 170, .india, .news, "Energy"),
            n("Shops saw more visitors and smaller baskets", 220, .us, .news, "Shops and web"),
            n("Placeholder Robotics files papers to list in New York", 260, .us, .ipo, "Industry"),
            n("Phone companies agree on shared towers in the north", 320, .india, .news, "Telecom and media"),
        ]
    }
    static func reports(_ now: Date) -> [MktReport] {
        func d(_ n: Double, _ m: Mkt) -> String { MktClock.key(now.addingTimeInterval(n * 86_400), m) }
        var out: [MktReport] = []
        for (s, n, w) in [("AAPL", 35.0, "after the close"), ("MSFT", 33, "after the close"), ("NVDA", 4, "after the close"), ("TSLA", 5, "after the close")] {
            out.append(MktReport(symbol: "us:\(s)", day: d(n, .us), when: w, quarter: "Sample", source: "Sample"))
        }
        for (s, n) in [("TCS", 4.0), ("INFY", 6), ("HDFCBANK", 6), ("RELIANCE", 7)] { out.append(MktReport(symbol: "india:\(s)", day: d(n, .india), source: "Sample")) }
        return out.sorted { $0.day < $1.day }
    }
    static func rates(_ now: Date) -> MktRateBook {
        var book = MktRateBook(), g = MktSample.Dice(s: 11)
        func add(_ id: String, _ name: String, _ m: Mkt, _ gr: MktRate.Group, _ v: Double, _ days: Int? = nil, _ w: Double = 0.02) {
            for n in stride(from: 40, through: 1, by: -1) {
                let day = MktClock.key(now.addingTimeInterval(-Double(n) * 86_400), m)
                guard MktClock.session(day, m, .shares) != nil else { continue }
                let x = v + w * Double.random(in: -1...1, using: &g)
                book.add([MktRate(id: id, name: name, market: m, group: gr, value: (x * (gr == .currency ? 10_000 : 100)).rounded() / (gr == .currency ? 10_000 : 100), day: day, source: "Sample", days: days)])
            }
        }
        add("in.call", "Call money", .india, .overnight, 5.32); add("in.market", "Market repo", .india, .overnight, 5.24)
        for (days, rate) in [(91, 5.36), (182, 5.45), (364, 5.52)] { add("in.t\(days)", "India \(days) days", .india, .bills, rate, days) }
        add("us.effr", "Fed funds", .us, .overnight, 3.64, nil, 0.005); add("us.sofr", "SOFR", .us, .overnight, 3.67)
        let curve: [String: Double] = ["1 mo": 3.62, "3 mo": 3.58, "6 mo": 3.55, "1 yr": 3.49, "2 yr": 3.51, "5 yr": 3.72, "10 yr": 4.13, "30 yr": 4.79]
        for t in MktRates.terms {
            add("us.\(t.column.replacingOccurrences(of: " ", with: ""))", "US \(t.name)", .us, t.days < 366 ? .bills : .bonds, curve[t.column] ?? 4, t.days)
        }
        add("fx.usdinr", "US dollar in rupees", .india, .currency, 89.6, nil, 0.25)
        return book
    }

    static func ipos(_ now: Date) -> [MktIPO] {
        func d(_ n: Double, _ m: Mkt = .india) -> String {
            var t = now.addingTimeInterval(n * 86_400)
            while MktClock.session(MktClock.key(t, m), m, .shares) == nil { t.addTimeInterval(n < 0 ? -86_400 : 86_400) }
            return MktClock.key(t, m)
        }
        func india(_ name: String, _ s: MktIPO.State, _ b: MktIPO.Board, _ sector: String, _ cr: Double, _ lo: Double, _ hi: Double, _ least: Double, _ open: Double, demand: Double? = nil, day: Double? = nil) -> MktIPO {
            var o = MktIPO(id: "india:sample-\(name.lowercased().replacingOccurrences(of: " ", with: "-"))", market: .india, name: name, state: s, board: b, source: "Sample", seen: now)
            o.sector = sector; o.size = cr * 1e7; o.low = lo; o.high = hi; o.least = least; o.lot = b.small ? least / 2 : least; o.face = 10; o.tick = 1; o.demand = demand
            let from = d(open), to = MktClock.trading(after: from, 2, .india) ?? from
            o.opens = from; o.closes = to; o.allots = MktClock.trading(after: to, 1, .india); o.lists = MktClock.trading(after: to, 3, .india)
            o.registrar = "Sample Registrar"
            o.papers = [MktLink(name: "Prospectus (sample)", link: "https://example.com/prospectus")]
            if let day { o.price = hi; o.first = hi * (1 + day / 100); o.dayOne = hi * (1 + day / 100 * 1.1) }
            return o
        }
        func us(_ name: String, _ t: String, _ s: MktIPO.State, _ b: MktIPO.Board, _ sector: String, _ mln: Double, _ lo: Double, _ hi: Double, _ list: Double, kind: MktIPO.Kind = .shares, day: Double? = nil) -> MktIPO {
            var o = MktIPO(id: "us:\(t)", market: .us, name: name, symbol: t, state: s, board: b, source: "Sample", seen: now)
            o.kind = kind; o.sector = sector; o.size = mln * 1e6; o.low = lo; o.high = hi; o.lists = d(list, .us); o.shares = mln * 1e6 / hi
            if let day { o.price = hi; o.first = hi * (1 + day / 100); o.dayOne = hi * (1 + day / 100 * 0.9) }
            return o
        }
        return [
            india("Sample Foods", .open, .main, "Everyday goods", 1_240, 312, 329, 45, -1, demand: 3.4),
            india("Example Finance", .open, .main, "Finance", 2_800, 540, 568, 26, 0, demand: 0.7),
            india("Placeholder Pumps", .open, .nseEmerge, "Industry", 46, 118, 124, 2_000, -1, demand: 11.2),
            india("Specimen Health", .upcoming, .main, "Health", 960, 410, 432, 34, 5),
            india("Mockup Metals", .upcoming, .bseSME, "Metals", 38, 86, 91, 2_400, 6),
            india("Draft Energy", .closed, .main, "Energy", 3_150, 225, 237, 63, -5, demand: 28.6),
            india("Pattern Textiles", .listed, .main, "Industry", 710, 168, 177, 84, -16, demand: 41.3, day: 18.4),
            india("Outline Software", .listed, .main, "Technology", 1_520, 690, 726, 20, -23, demand: 63.8, day: 31.2),
            india("Stencil Logistics", .listed, .nseEmerge, "Industry", 52, 70, 74, 3_200, -20, demand: 2.1, day: -7.5),
            india("Template Bank", .listed, .main, "Banks", 4_400, 385, 405, 37, -34, demand: 6.9, day: 2.2),
            india("Model Cement", .listed, .main, "Building", 1_890, 498, 524, 28, -41, demand: 9.4, day: -3.8),
            us("Placeholder Robotics", "PLRX", .upcoming, .nasdaq, "Industry", 420, 18, 20, 7),
            us("Specimen Biotech", "SPBX", .upcoming, .nasdaq, "Health", 150, 14, 16, 12),
            us("Example Acquisition", "EXAQ", .priced, .nyse, "Finance", 200, 10, 10, 1, kind: .shell),
            us("Sample Cloud", "SMCX", .listed, .nyse, "Technology", 880, 24, 27, -9, day: 22.5),
            us("Mockup Foods", "MKFX", .listed, .nasdaq, "Everyday goods", 95, 5, 6, -15, day: -12.0),
        ]
    }
    static var sheet: MktSheet {
        var s = MktSheet()
        s.values = ["qib": 4.1, "nii": 2.8, "retail": 3.2, "anchor": 372e7, "pe": 31.4, "peers": 38.2, "pb": 5.9, "eps": 10.5, "cap": 5_860e7, "float": 24, "sales": 1_420e7, "salesBefore": 1_130e7,
                    "profit": 187e7, "cashflow": 152e7, "debt": 210e7, "cash": 96e7, "equity": 610e7, "ronw": 26.2, "roce": 29.8, "founded": 1998, "fresh": 41, "ownBefore": 78, "ownAfter": 63, "pledge": 0, "general": 12, "backed": 1]
        s.notes = ["use": "A new plant and paying back loans", "banks": "Sample Capital, Example Securities"]
        return s
    }
}
