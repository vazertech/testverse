import Foundation

struct MktEvent: Codable, Equatable, Identifiable {
    enum Kind: String, Codable, CaseIterable {
        case news = "News", results = "Results", filing = "Filings"
        var one: String { switch self { case .news: "News"; case .results: "Results"; case .filing: "Company paper" } }
    }
    var kind: Kind
    var item: MktItem
    var title: String
    var source: String
    var link: String? = nil
    var at: Date? = nil
    var day: String
    var when: String? = nil
    var id: String { "\(kind.rawValue)|\(item.id)|\(link ?? title)|\(day)" }

    var first: (day: String, sure: Bool)? {
        let m = item.market
        func next(_ k: String) -> String? { MktClock.date(k, 1439, m).flatMap { MktClock.next(after: $0, m) }.map { MktClock.key($0.open, m) } }
        guard let noon = MktClock.date(day, 720, m), MktClock.knows(noon, m) else { return nil }
        if let at {
            let k = MktClock.key(at, m)
            if let s = MktClock.session(k, m), at < s.close { return (k, true) }
            return next(k).map { ($0, true) }
        }
        let w = (when ?? "").lowercased()
        if w.contains("after") { return next(day).map { ($0, true) } }
        guard MktClock.session(day, m) != nil else { return next(day).map { ($0, true) } }
        return (day, w.contains("before") || w.contains("during"))
    }
}

struct MktImpact: Equatable {
    enum Size: String, CaseIterable {
        case big = "Really big", clear = "Clear", small = "Small", unknown = "Not known yet"
    }
    static let swingDays = 60, volumeDays = 20, betaDays = 250
    static let later = [1, 5, 20]
    static let note = "The news and the move came together. That does not prove one caused the other."

    var day: String
    var sure: Bool
    var running = false
    var before: Double
    var close: Double
    var high: Double? = nil, low: Double? = nil
    var move: Double
    var index: Double? = nil
    var beta: Double? = nil
    var left: Double
    var ordinary: Double? = nil
    var days: Double? = nil
    var volume: Double? = nil
    var after: [Int: Double] = [:]

    var size: Size {
        guard let d = days.map(abs) else { return .unknown }
        return d >= 3 ? .big : d >= 2 ? .clear : .small
    }

    static func of(_ e: MktEvent, bars: [MktBar], index: [MktBar] = [], now: Date, price: Double? = nil, indexPrice: Double? = nil) -> MktImpact? {
        guard let f = e.first else { return nil }
        return on(f.day, sure: f.sure, e.item.market, bars: bars, index: index, now: now, price: price, indexPrice: indexPrice)
    }

    static func on(_ day: String, sure: Bool = true, _ m: Mkt, bars: [MktBar], index: [MktBar] = [], now: Date, price: Double? = nil, indexPrice: Double? = nil) -> MktImpact? {
        guard let dawn = MktClock.date(day, 0, m) else { return nil }
        func near(_ b: [MktBar]) -> [MktBar] {
            let n = b.firstIndex { $0.start >= dawn } ?? b.count
            return b[max(0, n - betaDays - 10)..<min(b.count, n + 30)].filter { $0.close > 0 && $0.end <= now }
        }
        let all = near(bars), keys = all.map { MktClock.key($0.start, m) }
        let n: Int, running: Bool
        if let k = keys.firstIndex(of: day) { n = k; running = false } else {
            guard price != nil, let s = MktClock.session(day, m), s.open <= now, MktClock.key(now, m) == day, let last = keys.last, last < day else { return nil }
            n = all.count; running = true
        }
        guard n > 0 else { return nil }
        let was = all[n - 1].close, close = running ? price! : all[n].close
        guard was > 0, close > 0 else { return nil }
        let move: Double = (close / was - 1) * 100
        var out = MktImpact(day: day, sure: sure, running: running, before: was, close: close, move: move, left: move)
        if !running { out.high = all[n].high; out.low = all[n].low }

        let iall = near(index), ikeys = iall.map { MktClock.key($0.start, m) }
        if let p = ikeys.firstIndex(of: keys[n - 1]), iall[p].close > 0 {
            var end: Double? = nil
            if running { end = indexPrice } else if p + 1 < iall.count, ikeys[p + 1] == day { end = iall[p + 1].close }
            if let end { out.index = (end / iall[p].close - 1) * 100 }
            let s = all[max(0, n - betaDays - 1)..<n].map { MktClose(day: MktClock.key($0.start, m), close: $0.close) }
            let x = iall[0...p].suffix(betaDays + 1).map { MktClose(day: MktClock.key($0.start, m), close: $0.close) }
            let pair = MktSums.shared([Array(s), Array(x)]).closes
            if pair.count == 2, pair[0].count > swingDays { out.beta = MktSums.beta(MktSums.moves(pair[0]), MktSums.moves(pair[1]))?.raw }
        }
        if let i = out.index { out.left = move - (out.beta ?? 1) * i }

        let past = all[..<n].map(\.close)
        if let y = MktSums.swing(past, swingDays), y > 0 {
            let o: Double = y / MktSums.yearDays.squareRoot()
            out.ordinary = o; out.days = out.left / o
        }
        if !running, n >= volumeDays {
            let v = all[(n - volumeDays)..<n].map(\.volume)
            if let u = MktSums.mean(v), u > 0, all[n].volume > 0 { out.volume = all[n].volume / u }
        }
        if !running { for k in later where n + k < all.count { out.after[k] = (all[n + k].close / close - 1) * 100 } }
        return out
    }

    static func around(_ day: String, _ m: Mkt, bars: [MktBar], index: [MktBar] = [], now: Date) -> MktImpact? {
        guard let dawn = MktClock.date(day, 0, m), let b = bars.first(where: { $0.start >= dawn }), b.start.timeIntervalSince(dawn) < 7 * 86_400 else { return nil }
        return on(MktClock.key(b.start, m), sure: false, m, bars: bars, index: index, now: now)
    }

    func wentOn(_ k: Int) -> Bool? { after[k].map { $0 * move > 0 } }

    var words: String {
        let way = move >= 0 ? "rose" : "fell"
        var s = "It \(way) \(String(format: "%.1f", abs(move)))%\(running ? " so far" : "")"
        if let i = index { s += " while the index moved \(MktSay.change(i, 1))" }
        guard let d = days else { return s + ". Too few days before it to say how unusual that is." }
        return s + ". What is left is \(String(format: "%.1f", abs(d))) ordinary days."
    }
}

struct MktPast: Equatable {
    static let few = 8
    var count: Int
    var average: Double?
    var typical: Double?
    var up: Int
    var on5: (yes: Int, of: Int), on20: (yes: Int, of: Int)
    var enough: Bool { count >= Self.few }

    static func of(_ x: [MktImpact]) -> MktPast {
        let a = x.filter { !$0.running }
        func kept(_ k: Int) -> (yes: Int, of: Int) { let w = a.compactMap { $0.wentOn(k) }; return (w.filter { $0 }.count, w.count) }
        return MktPast(count: a.count, average: MktSums.mean(a.map(\.move)), typical: MktSums.cut(a.map { abs($0.move) }, 0.5),
                       up: a.filter { $0.move > 0 }.count, on5: kept(5), on20: kept(20))
    }
    static func == (a: MktPast, b: MktPast) -> Bool {
        a.count == b.count && a.average == b.average && a.typical == b.typical && a.up == b.up && a.on5 == b.on5 && a.on20 == b.on20
    }
    static func share(_ p: (yes: Int, of: Int)) -> String { p.of < few ? "Too few to say" : "\(p.yes) of \(p.of)" }
}

enum MktEvents {
    static let old = 45

    static func of(news: [MktNews], reports: [MktReport], now: Date, item: (String) -> MktItem?) -> [MktEvent] {
        var out: [MktEvent] = [], seen = Set<String>()
        for n in news where n.kind != .ipo && n.at <= now && now.timeIntervalSince(n.at) < Double(old) * 86_400 {
            guard n.symbols.count <= 2 else { continue }
            for s in n.symbols {
                guard let i = item(s) else { continue }
                let e = MktEvent(kind: n.kind == .filing ? .filing : .news, item: i, title: n.title, source: n.source, link: n.link,
                                 at: n.dayOnly ? nil : n.at, day: MktClock.key(n.at, i.market))
                if seen.insert(e.id).inserted { out.append(e) }
            }
        }
        for r in reports {
            guard let i = item(r.symbol), r.day <= MktClock.key(now, i.market) else { continue }
            let title = "Results" + (r.quarter.map { " for \($0)" } ?? "") + (r.words.map { ": " + $0.prefix(1).lowercased() + String($0.dropFirst()) } ?? "")
            let e = MktEvent(kind: .results, item: i, title: title, source: r.source, link: r.link, day: r.day, when: r.when)
            if seen.insert(e.id).inserted { out.append(e) }
        }
        return out
    }

    static func tell(_ x: [(event: MktEvent, impact: MktImpact)], told: Set<String>, now: Date) -> [(key: String, event: MktEvent, impact: MktImpact)] {
        var out: [(key: String, event: MktEvent, impact: MktImpact)] = [], had = told
        for p in x where p.impact.size == .big {
            guard let end = MktClock.date(p.impact.day, 1439, p.event.item.market), now.timeIntervalSince(end) < 3 * 86_400 else { continue }
            let key = "\(p.event.item.id)|\(p.impact.day)"
            if had.insert(key).inserted { out.append((key: key, event: p.event, impact: p.impact)) }
        }
        return out
    }

    static func made(_ i: MktItem, bars: [MktBar], index: [MktBar], now: Date) -> [MktEvent] {
        let m = i.market, keys = bars.suffix(old).map { MktClock.key($0.start, m) }
        let found = keys.compactMap { k in MktImpact.on(k, m, bars: bars, index: index, now: now) }.sorted { abs($0.days ?? 0) > abs($1.days ?? 0) }.prefix(2)
        return found.enumerated().map { n, x in
            MktEvent(kind: n == 0 ? .results : .news, item: i, title: n == 0 ? "Made-up results of \(i.name)" : "A made-up headline about \(i.name)",
                     source: "Example", day: x.day, when: "before the open")
        }
    }
}
