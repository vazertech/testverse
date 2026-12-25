import Foundation

struct MktClose: Equatable {
    var day: String
    var close: Double
}

enum MktSums {
    static let yearDays = 252.0

    static func closes(_ b: [MktBar], _ m: Mkt) -> [MktClose] { b.map { MktClose(day: MktClock.key($0.start, m), close: $0.close) } }

    static func moves(_ c: [Double]) -> [Double] {
        guard c.count > 1 else { return [] }
        return (1..<c.count).map { (i: Int) -> Double in
            let a = c[i - 1]
            return a > 0 ? (c[i] / a - 1) * 100 : 0
        }
    }
    static func mean(_ x: [Double]) -> Double? { x.isEmpty ? nil : x.reduce(0, +) / Double(x.count) }
    static func spread(_ x: [Double]) -> Double? {
        guard x.count > 1, let a = mean(x) else { return nil }
        return (x.reduce(0) { $0 + ($1 - a) * ($1 - a) } / Double(x.count - 1)).squareRoot()
    }
    static func cut(_ x: [Double], _ part: Double) -> Double? {
        guard !x.isEmpty else { return nil }
        let s = x.sorted(), at = max(0, min(1, part)) * Double(s.count - 1), i = Int(at)
        return i + 1 < s.count ? s[i] + (s[i + 1] - s[i]) * (at - Double(i)) : s[i]
    }
    static func rank(_ v: Double, in x: [Double]) -> Double? { x.isEmpty ? nil : Double(x.filter { $0 < v }.count) / Double(x.count) * 100 }

    static func swing(_ c: [Double], _ n: Int? = nil) -> Double? {
        let use = n.map { Array(c.suffix($0 + 1)) } ?? c
        guard use.count > 2, use.allSatisfy({ $0 > 0 }), n == nil || use.count == n! + 1 else { return nil }
        return spread((1..<use.count).map { log(use[$0] / use[$0 - 1]) }).map { $0 * yearDays.squareRoot() * 100 }
    }
    static func swings(_ c: [Double], _ n: Int) -> [Double?] { c.indices.map { $0 >= n ? swing(Array(c[($0 - n)...$0]), n) : nil } }

    struct Drop: Equatable { var percent: Double; var top: Int; var bottom: Int; var back: Int? }
    static func drop(_ c: [Double]) -> Drop? {
        guard c.count > 1 else { return nil }
        var top = 0, worst = Drop(percent: 0, top: 0, bottom: 0, back: nil)
        for i in c.indices {
            if c[i] >= c[top] { top = i }
            let d = c[top] > 0 ? (c[i] / c[top] - 1) * 100 : 0
            if d < worst.percent { worst = Drop(percent: d, top: top, bottom: i, back: nil) }
        }
        if worst.percent < 0 { worst.back = c.indices.first { $0 > worst.bottom && c[$0] >= c[worst.top] } }
        return worst
    }
    static func under(_ c: [Double]) -> [Double] {
        var top = -Double.infinity
        return c.map { top = max(top, $0); return top > 0 ? ($0 / top - 1) * 100 : 0 }
    }

    static func shared(_ all: [[MktClose]]) -> (days: [String], closes: [[Double]]) {
        guard let first = all.first else { return ([], []) }
        let maps = all.map { Dictionary($0.map { ($0.day, $0.close) }, uniquingKeysWith: { _, b in b }) }
        let days = first.map(\.day).filter { d in maps.allSatisfy { $0[d] != nil } }
        return (days, maps.map { m in days.map { m[$0]! } })
    }
    static func weekly(_ c: [MktClose]) -> [MktClose] {
        var out: [MktClose] = [], last = Int.min
        for x in c {
            guard let n = number(x.day) else { continue }
            let w = (n + 3) / 7
            if w == last { out[out.count - 1] = MktClose(day: out[out.count - 1].day, close: x.close) }
            else { out.append(MktClose(day: monday(w), close: x.close)); last = w }
        }
        return out
    }
    static func number(_ day: String) -> Int? {
        let p = day.split(separator: "-").compactMap { Int($0) }
        guard p.count == 3 else { return nil }
        let y = p[1] <= 2 ? p[0] - 1 : p[0], era = y / 400, yoe = y - era * 400
        let doy = (153 * (p[1] + (p[1] > 2 ? -3 : 9)) + 2) / 5 + p[2] - 1
        return era * 146_097 + yoe * 365 + yoe / 4 - yoe / 100 + doy - 719_468
    }
    static func text(_ n: Int) -> String {
        let z = n + 719_468, era = z / 146_097, doe = z - era * 146_097
        let yoe = (doe - doe / 1460 + doe / 36_524 - doe / 146_096) / 365, doy = doe - (365 * yoe + yoe / 4 - yoe / 100), mp = (5 * doy + 2) / 153
        let m = mp < 10 ? mp + 3 : mp - 9
        return String(format: "%04d-%02d-%02d", yoe + era * 400 + (m <= 2 ? 1 : 0), m, doy - (153 * mp + 2) / 5 + 1)
    }
    private static func monday(_ w: Int) -> String { text(w * 7 - 3) }

    static func together(_ x: [Double], _ y: [Double]) -> Double? {
        guard x.count == y.count, x.count > 2, let a = mean(x), let b = mean(y) else { return nil }
        var sxy = 0.0, sxx = 0.0, syy = 0.0
        for i in x.indices { sxy += (x[i] - a) * (y[i] - b); sxx += (x[i] - a) * (x[i] - a); syy += (y[i] - b) * (y[i] - b) }
        return sxx > 0 && syy > 0 ? max(-1, min(1, sxy / (sxx * syy).squareRoot())) : nil
    }
    struct Beta: Equatable {
        var raw: Double
        var settled: Double
        var start: Double
        var fit: Double
        var count: Int
    }
    static func beta(_ y: [Double], _ x: [Double]) -> Beta? {
        guard let r = together(x, y), let a = mean(x), let b = mean(y), let sx = spread(x), let sy = spread(y), sx > 0 else { return nil }
        let slope = r * sy / sx
        return Beta(raw: slope, settled: slope * 2 / 3 + 1.0 / 3, start: b - slope * a, fit: r * r * 100, count: x.count)
    }

    struct Season: Equatable {
        var years: [(year: Int, months: [Double?])]
        var average: [Double?]
        var up: [Double?]
        static func == (a: Season, b: Season) -> Bool { a.average == b.average && a.up == b.up && a.years.map(\.year) == b.years.map(\.year) }
    }
    static func season(_ c: [MktClose], whole: Bool = false) -> Season {
        var ends: [(key: String, close: Double)] = []
        for x in c {
            let k = String(x.day.prefix(7))
            if ends.last?.key == k { ends[ends.count - 1].close = x.close } else { ends.append((k, x.close)) }
        }
        if !whole, !ends.isEmpty { ends.removeLast() }
        var by: [Int: [Double?]] = [:]
        for i in ends.indices.dropFirst() {
            let p = ends[i].key.split(separator: "-").compactMap { Int($0) }
            guard p.count == 2, ends[i - 1].close > 0 else { continue }
            by[p[0], default: Array(repeating: nil, count: 12)][p[1] - 1] = (ends[i].close / ends[i - 1].close - 1) * 100
        }
        let years = by.keys.sorted(by: >).map { (year: $0, months: by[$0]!) }
        let cols = (0..<12).map { m in years.compactMap { $0.months[m] } }
        return Season(years: years, average: cols.map { mean($0) }, up: cols.map { $0.isEmpty ? nil : Double($0.filter { $0 > 0 }.count) / Double($0.count) * 100 })
    }

    static func join(_ b: [MktBar], _ m: Mkt, by key: (String) -> String) -> [(key: String, bar: MktBar)] {
        var out: [(key: String, bar: MktBar)] = []
        for x in b {
            let k = key(MktClock.key(x.start, m))
            if out.last?.key == k {
                var o = out[out.count - 1].bar
                o.end = x.end; o.high = max(o.high, x.high); o.low = min(o.low, x.low); o.close = x.close; o.volume += x.volume
                out[out.count - 1].bar = o
            } else { out.append((k, x)) }
        }
        return out
    }
    static func week(_ day: String) -> String { number(day).map { monday(($0 + 3) / 7) } ?? day }

    struct Mix: Equatable {
        var moves: [Double]
        var swing: Double?
        var bad: Double?
        var awful: Double?
        var beta: Beta?
        var parts: [Double]
    }
    static func mix(_ closes: [[Double]], _ weights: [Double], index: [Double]? = nil) -> Mix? {
        guard closes.count == weights.count, let n = closes.first?.count, n > 20, closes.allSatisfy({ $0.count == n }) else { return nil }
        let each = closes.map { moves($0) }
        let all = (0..<(n - 1)).map { i in each.indices.reduce(0.0) { $0 + each[$1][i] * weights[$1] / 100 } }
        guard let sd = spread(all) else { return nil }
        let line = cut(all, 0.05) ?? 0, tail = all.filter { $0 <= line }
        let parts: [Double] = each.indices.map { k in
            guard sd > 0, let r = together(each[k], all), let own = spread(each[k]) else { return 0 }
            return weights[k] / 100 * r * own / sd * 100
        }
        return Mix(moves: all, swing: sd * yearDays.squareRoot(), bad: max(0, -line), awful: mean(tail).map { max(0, -$0) },
                   beta: index.flatMap { $0.count == n ? beta(all, moves($0)) : nil }, parts: parts)
    }
}

enum MktOption {
    static func bell(_ x: Double) -> Double { exp(-x * x / 2) / (2 * Double.pi).squareRoot() }
    static func below(_ x: Double) -> Double { erfc(-x / 2.0.squareRoot()) / 2 }

    struct Worth: Equatable {
        var price: Double
        var delta: Double
        var gamma: Double
        var theta: Double
        var vega: Double
        var chance: Double
    }
    static func worth(call: Bool, now s: Double, strike k: Double, days: Double, swing: Double, rate: Double, pays: Double = 0) -> Worth? {
        guard s > 0, k > 0 else { return nil }
        let t = days / 365, v = swing / 100, r = rate / 100, q = pays / 100, w = call ? 1.0 : -1.0
        guard t > 0, v > 0 else {
            let p = max(0, w * (s - k))
            return Worth(price: p, delta: p > 0 ? w : 0, gamma: 0, theta: 0, vega: 0, chance: p > 0 ? 100 : 0)
        }
        let sq = v * t.squareRoot(), d1 = (log(s / k) + (r - q + v * v / 2) * t) / sq, d2 = d1 - sq
        let dr = exp(-r * t), dq = exp(-q * t)
        return Worth(price: max(0, w * (s * dq * below(w * d1) - k * dr * below(w * d2))),
                     delta: w * dq * below(w * d1), gamma: dq * bell(d1) / (s * sq),
                     theta: (-s * dq * bell(d1) * v / (2 * t.squareRoot()) - w * r * k * dr * below(w * d2) + w * q * s * dq * below(w * d1)) / 365,
                     vega: s * dq * bell(d1) * t.squareRoot() / 100, chance: below(w * d2) * 100)
    }
    static func swing(call: Bool, price: Double, now s: Double, strike k: Double, days: Double, rate: Double, pays: Double = 0) -> Double? {
        guard days > 0, price > 0 else { return nil }
        func p(_ v: Double) -> Double { worth(call: call, now: s, strike: k, days: days, swing: v, rate: rate, pays: pays)?.price ?? 0 }
        var lo = 0.1, hi = 500.0
        guard price > p(lo) + 1e-9, price < p(hi) else { return nil }
        for _ in 0..<80 { let mid = (lo + hi) / 2; if p(mid) < price { lo = mid } else { hi = mid } }
        return (lo + hi) / 2
    }
}

struct MktLeg: Codable, Equatable, Identifiable {
    enum Kind: String, Codable { case call, put, share }
    var id = UUID()
    var kind: Kind
    var strike: Double = 0
    var count: Double
    var paid: Double
    var swing: Double = 15

    func end(_ s: Double) -> Double {
        switch kind {
        case .share: count * (s - paid)
        case .call: count * (max(0, s - strike) - paid)
        case .put: count * (max(0, strike - s) - paid)
        }
    }
    func on(_ s: Double, days: Double, rate: Double, more: Double = 0) -> Double {
        guard kind != .share else { return end(s) }
        return count * ((MktOption.worth(call: kind == .call, now: s, strike: strike, days: days, swing: max(0.1, swing + more), rate: rate)?.price ?? 0) - paid)
    }
}

struct MktIdea: Equatable {
    var legs: [MktLeg]
    var lot: Double = 1

    func end(_ s: Double) -> Double { legs.reduce(0) { $0 + $1.end(s) } * lot }
    func on(_ s: Double, days: Double, rate: Double, more: Double = 0) -> Double { days <= 0 ? end(s) : legs.reduce(0) { $0 + $1.on(s, days: days, rate: rate, more: more) } * lot }
    var cost: Double { legs.filter { $0.kind != .share }.reduce(0) { $0 - $1.count * $1.paid } * lot }
    private var kinks: [Double] { Array(Set(legs.filter { $0.kind != .share }.map(\.strike))).sorted() }
    private var climb: Double { legs.reduce(0) { $0 + ($1.kind == .put ? 0 : $1.count) } * lot }
    var best: Double? { climb > 1e-9 ? nil : ([0] + kinks).map(end).max() }
    var worst: Double? { climb < -1e-9 ? nil : ([0] + kinks).map(end).min() }
    var evens: [Double] {
        var out: [Double] = []
        func add(_ x: Double) { if x > 0, !out.contains(where: { abs($0 - x) < 1e-6 }) { out.append(x) } }
        let p = [0] + kinks
        for (a, b) in zip(p, p.dropFirst()) {
            let x = end(a), y = end(b)
            if abs(x) < 1e-9, abs(y) > 1e-9 { add(a) } else if x * y < 0 { add(a + (b - a) * x / (x - y)) }
        }
        if let l = p.last {
            let y = end(l)
            if abs(y) < 1e-9 { if abs(climb) > 1e-9 || p.count > 1 && abs(end(p[p.count - 2])) > 1e-9 { add(l) } }
            else if abs(climb) > 1e-9, -y / climb > 0 { add(l - y / climb) }
        }
        return out.sorted()
    }
    func chance(now: Double, days: Double, swing: Double, rate: Double) -> Double? {
        guard now > 0, days > 0, swing > 0 else { return nil }
        func under(_ x: Double) -> Double { x <= 0 ? 0 : 100 - (MktOption.worth(call: true, now: now, strike: x, days: days, swing: swing, rate: rate)?.chance ?? 0) }
        let e = evens, marks = [0] + e
        var sum = 0.0
        for (i, a) in marks.enumerated() {
            let b = i + 1 < marks.count ? marks[i + 1] : nil
            let mid = b.map { (a + $0) / 2 } ?? max(a, kinks.last ?? 0) * 1.5 + 1
            if end(mid) > 0 { sum += (b.map(under) ?? 100) - under(a) }
        }
        return sum
    }
}

struct MktCrowd: Equatable {
    var ratio: Double?
    var pain: Double?
    var move: Double?
    var tilt: Double?
    var calls: Double, puts: Double
    var topCall: Double?, topPut: Double?

    static func of(_ c: MktChain) -> MktCrowd {
        let rows = c.rows.sorted { $0.strike < $1.strike }
        func oi(_ s: MktOptionSide?) -> Double { s?.openInterest ?? 0 }
        let calls = rows.reduce(0) { $0 + oi($1.call) }, puts = rows.reduce(0) { $0 + oi($1.put) }
        func pays(_ s: Double) -> Double { rows.reduce(0) { $0 + oi($1.call) * max(0, s - $1.strike) + oi($1.put) * max(0, $1.strike - s) } }
        let pain = calls + puts > 0 ? rows.map(\.strike).min { pays($0) < pays($1) } : nil
        var move: Double?, tilt: Double?
        if let now = c.now, now > 0 {
            func near(_ x: Double, _ has: (MktStrike) -> Bool) -> MktStrike? { rows.filter(has).min { abs($0.strike - x) < abs($1.strike - x) } }
            if let r = near(now, { $0.call?.price != nil && $0.put?.price != nil }), let a = r.call?.price, let b = r.put?.price { move = (a + b) / now * 100 }
            if let p = near(now * 0.95, { ($0.put?.swing ?? 0) > 0 }), let u = near(now * 1.05, { ($0.call?.swing ?? 0) > 0 }), p.strike < now, u.strike > now,
               let a = p.put?.swing, let b = u.call?.swing { tilt = a - b }
        }
        return MktCrowd(ratio: calls > 0 ? puts / calls : nil, pain: pain, move: move, tilt: tilt, calls: calls, puts: puts,
                        topCall: rows.filter { oi($0.call) > 0 }.max { oi($0.call) < oi($1.call) }?.strike,
                        topPut: rows.filter { oi($0.put) > 0 }.max { oi($0.put) < oi($1.put) }?.strike)
    }
}

struct MktBond: Codable, Equatable {
    var pays = 7.0
    var years = 10.0
    var times = 2.0

    struct Worth: Equatable {
        var clean: Double
        var owed: Double
        var full: Double { clean + owed }
        var length: Double
        var bend: Double
        var point: Double
    }
    func worth(_ yield: Double) -> Worth? {
        guard years > 0, times > 0, yield > -100 * times else { return nil }
        let c = pays / times, y = yield / 100 / times, n = Int((years * times - 1e-9).rounded(.up)), w = years * times - Double(n - 1)
        var p = 0.0, d1 = 0.0, d2 = 0.0
        for k in 0..<n {
            let t = Double(k) + w, cash = c + (k == n - 1 ? 100 : 0), v = cash * pow(1 + y, -t)
            p += v; d1 += t * v / (1 + y); d2 += t * (t + 1) * v / ((1 + y) * (1 + y))
        }
        guard p > 0 else { return nil }
        let owed = c * (1 - w)
        return Worth(clean: p - owed, owed: owed, length: d1 / p / times, bend: d2 / p / (times * times), point: d1 / times / 10_000)
    }
    func yield(_ clean: Double) -> Double? {
        var lo = -50.0, hi = 200.0
        guard clean > 0, let a = worth(lo)?.clean, let b = worth(hi)?.clean, clean < a, clean > b else { return nil }
        for _ in 0..<90 { let m = (lo + hi) / 2; if (worth(m)?.clean ?? 0) > clean { lo = m } else { hi = m } }
        return (lo + hi) / 2
    }
}

enum MktCurve {
    static func at(_ years: Double, _ p: [(years: Double, rate: Double)]) -> Double? {
        let s = p.sorted { $0.years < $1.years }
        guard let f = s.first, let l = s.last, years >= f.years - 1e-9, years <= l.years + 1e-9 else { return nil }
        for (a, b) in zip(s, s.dropFirst()) where years <= b.years { return b.years > a.years ? a.rate + (b.rate - a.rate) * (years - a.years) / (b.years - a.years) : a.rate }
        return l.rate
    }
    static func ahead(_ a: Double, _ b: Double, _ p: [(years: Double, rate: Double)]) -> Double? {
        guard b > a, a >= 0, let far = at(b, p) else { return nil }
        if a == 0 { return far }
        guard let near = at(a, p) else { return nil }
        return (pow(pow(1 + far / 100, b) / pow(1 + near / 100, a), 1 / (b - a)) - 1) * 100
    }
    static func bill(_ yield: Double, days: Double, year: Double = 365) -> Double { 100 / (1 + yield / 100 * days / year) }
    static func discount(_ d: Double, days: Double) -> Double { 365 * d / 100 / (360 - d / 100 * days) * 100 }
}

enum MktMoney {
    static func later(_ spot: Double, home: Double, away: Double, days: Double, homeYear: Double = 365, awayYear: Double = 360) -> Double {
        spot * (1 + home / 100 * days / homeYear) / (1 + away / 100 * days / awayYear)
    }
    static func cross(_ a: String, _ b: String, _ perDollar: [String: Double]) -> Double? {
        guard let x = perDollar[a], let y = perDollar[b], x > 0 else { return nil }
        return y / x
    }
}

struct MktGuess: Codable, Equatable {
    var cash = 100.0
    var grows = 10.0
    var years = 10
    var after = 3.0
    var asks = 11.0
    var debt = 0.0
    var shares = 1.0

    func worth(_ g: Double? = nil) -> Double? {
        guard asks > after, shares > 0, years > 0 else { return nil }
        var c = cash, sum = 0.0
        for y in 1...years { c *= 1 + (g ?? grows) / 100; sum += c / pow(1 + asks / 100, Double(y)) }
        sum += c * (1 + after / 100) / ((asks - after) / 100) / pow(1 + asks / 100, Double(years))
        return (sum - debt) / shares
    }
    func needs(_ price: Double) -> Double? {
        guard cash > 0 else { return nil }
        var lo = -50.0, hi = 100.0
        guard let a = worth(lo), let b = worth(hi), price > a, price < b else { return nil }
        for _ in 0..<80 { let m = (lo + hi) / 2; if (worth(m) ?? 0) < price { lo = m } else { hi = m } }
        return (lo + hi) / 2
    }
}

struct MktTraits: Equatable, Identifiable {
    var item: MktItem
    var price: Double
    var day: Double?, week: Double?, month: Double?, quarter: Double?, year: Double?
    var top: Double?
    var low: Double?
    var rsi: Double?
    var fifty: Double?, long: Double?
    var swing: Double?
    var busy: Double?
    var id: String { item.id }

    static func of(_ i: MktItem, _ b: [MktBar]) -> MktTraits? {
        guard let l = b.last, l.close > 0 else { return nil }
        let c = b.map(\.close)
        func back(_ n: Int) -> Double? { c.count > n && c[c.count - 1 - n] > 0 ? (l.close / c[c.count - 1 - n] - 1) * 100 : nil }
        func last(_ k: MktTerm.Kind, _ n: Int) -> Double? { MktSeries.make(k, n, b).last.flatMap { $0 } }
        func over(_ n: Int) -> Double? { c.count >= n ? MktSums.mean(Array(c.suffix(n))).map { (l.close / $0 - 1) * 100 } : nil }
        let y = b.suffix(252), v = b.dropLast().suffix(20).map(\.volume)
        let hi = y.map(\.high).max() ?? 0, lo = y.map(\.low).min() ?? 0
        return MktTraits(item: i, price: l.close, day: back(1), week: back(5), month: back(21), quarter: back(63), year: back(252),
                         top: y.count > 200 && hi > 0 ? (l.close / hi - 1) * 100 : nil, low: y.count > 200 && lo > 0 ? (l.close / lo - 1) * 100 : nil,
                         rsi: c.count > 15 ? last(.rsi, 14) : nil, fifty: over(50), long: over(200), swing: MktSums.swing(c, 60),
                         busy: v.count == 20 ? MktSums.mean(v).flatMap { $0 > 0 ? l.volume / $0 : nil } : nil)
    }
}

struct MktSieve: Codable, Equatable, Identifiable {
    enum Field: String, Codable, CaseIterable, Identifiable {
        case day, week, month, quarter, year, top, low, rsi, fifty, long, swing, busy
        var id: String { rawValue }
        var name: String {
            switch self {
            case .day: "Move today"; case .week: "Move in a week"; case .month: "Move in a month"; case .quarter: "Move in 3 months"; case .year: "Move in a year"
            case .top: "Under its year's high"; case .low: "Over its year's low"; case .rsi: "RSI, 14 days"; case .fifty: "Against its 50-day average"
            case .long: "Against its 200-day average"; case .swing: "Yearly swing"; case .busy: "Volume against usual"
            }
        }
        var why: String {
            switch self {
            case .day, .week, .month, .quarter, .year: "How far the price moved in that time, from close to close."
            case .top: "0% is the highest price of the past year. -20% means a fifth below it."
            case .low: "0% is the lowest price of the past year."
            case .rsi: "0 to 100: how much of the last 14 days' movement was up. Over 70 is a strong run, under 30 a strong fall. Alone it says little about what comes next."
            case .fifty: "Above 0 means the price is over its average of the last 50 trading days."
            case .long: "Above 0 means the price is over its average of the last 200 trading days, the most used line for a long trend."
            case .swing: "How much the price moves in a usual year, worked out from the last 60 days. 15% is calm for one share, 50% is rough."
            case .busy: "2 means twice as many shares changed hands as on an average day of the past month."
            }
        }
        var steps: [Double] {
            switch self {
            case .rsi: Array(stride(from: 10, through: 90, by: 5)); case .swing: Array(stride(from: 5, through: 100, by: 5))
            case .busy: [0.5, 1, 1.5, 2, 3, 5]; case .top: Array(stride(from: -60, through: 0, by: 5)); case .low: Array(stride(from: 0, through: 200, by: 10))
            case .day: Array(stride(from: -10, through: 10, by: 1)); case .week, .month: Array(stride(from: -30, through: 30, by: 2.5))
            default: Array(stride(from: -60, through: 100, by: 5))
            }
        }
        var start: Double { switch self { case .rsi: 50; case .swing: 25; case .busy: 1.5; case .top: -10; case .low: 20; default: 0 } }
        func text(_ v: Double) -> String { switch self { case .rsi: String(format: "%.0f", v); case .busy: String(format: "%.1f times", v); default: MktSay.change(v) } }
        func of(_ t: MktTraits) -> Double? {
            switch self {
            case .day: t.day; case .week: t.week; case .month: t.month; case .quarter: t.quarter; case .year: t.year; case .top: t.top
            case .low: t.low; case .rsi: t.rsi; case .fifty: t.fifty; case .long: t.long; case .swing: t.swing; case .busy: t.busy
            }
        }
    }
    var id = UUID()
    var field: Field
    var over = true
    var value: Double

    func takes(_ t: MktTraits) -> Bool { field.of(t).map { over ? $0 >= value : $0 <= value } ?? false }
}
