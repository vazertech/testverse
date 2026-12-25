import Foundation

struct MktBar: Codable, Equatable {
    var start: Date
    var end: Date
    var open: Double
    var high: Double
    var low: Double
    var close: Double
    var volume: Double = 0
}

struct MktTerm: Codable, Equatable {
    enum Kind: String, Codable, CaseIterable {
        case number
        case price
        case average
        case quick
        case rsi
        case high, low
        case range
        case change
        case stretch
        case swing
        case drive
        case jump
        case busy
        case left
        case coin
        case held
    }
    var kind: Kind
    var n = 0
    var value = 0.0
    var of: String? = nil
}

struct MktCond: Codable, Equatable {
    enum Sign: String, Codable, CaseIterable { case above, below, crossesUp, crossesDown }
    var left: MktTerm
    var sign: Sign
    var right: MktTerm
}

struct MktStop: Codable, Equatable {
    enum Kind: String, Codable, CaseIterable { case none, percent, range }
    var kind: Kind = .none
    var value = 0.0
    var n = 14
    var trails = false
}

struct MktSize: Codable, Equatable {
    enum Kind: String, Codable, CaseIterable { case share, risk, swing }
    var kind: Kind = .share
    var value = 100.0
    var n = 20
}

enum MktLook: String, Codable, CaseIterable { case close, week, month, half }

struct MktRank: Codable, Equatable {
    var by: MktTerm
    var keep = 3
}

struct MktHours: Codable, Equatable {
    var from: Int? = nil
    var to: Int? = nil
    var flatBy: Int? = nil
}

struct MktRule: Codable, Equatable, Identifiable {
    enum Kind: String, Codable, CaseIterable { case shares, futures }
    var id: String
    var name: String
    var market: Mkt
    var symbols: [String]
    var kind: Kind = .shares
    var short = false
    var enter: [MktCond] = []
    var leave: [MktCond] = []
    var rank: MktRank? = nil
    var size = MktSize()
    var most = 1
    var stop = MktStop()
    var target = 0.0
    var look: MktLook = .close
    var resize = false
    var rest = 0
    var hours = MktHours()
    var margin = 20.0
}

struct MktCosts: Codable, Equatable {
    var asOf = ""
    var brokerage = 0.0
    var brokerageMost = 0.0
    var brokerageLeast = 0.0
    var taxBuy = 0.0
    var taxSell = 0.0
    var exchange = 0.0
    var regulator = 0.0
    var stamp = 0.0
    var gst = 0.0
    var perSale = 0.0
    var regulatorSell = 0.0
    var perShareSell = 0.0
    var perShareMost = 0.0
    var slip = 0.0

    func charge(buy: Bool, qty: Double, price: Double) -> Double {
        let v = qty * price
        guard v > 0 else { return 0 }
        var broker = v * brokerage / 100
        if brokerageMost > 0 { broker = min(broker, brokerageMost) }
        broker = max(broker, brokerageLeast)
        let ex = v * exchange / 100, reg = v * regulator / 100
        var c = broker + ex + reg + (broker + ex + reg) * gst / 100
        if buy {
            c += v * (taxBuy + stamp) / 100
        } else {
            var share = qty * perShareSell
            if perShareMost > 0 { share = min(share, perShareMost) }
            c += v * (taxSell + regulatorSell) / 100 + share + perSale
        }
        return (c * 100).rounded() / 100
    }

    func fill(buy: Bool, _ price: Double) -> Double {
        let p = price * (1 + (buy ? slip : -slip) / 100) * 100
        return (buy ? (p - 1e-6).rounded(.up) : (p + 1e-6).rounded(.down)) / 100
    }
}

struct MktTrade: Codable, Equatable, Identifiable {
    enum Out: String, Codable { case rule, stop, target, rank, hours, margin, size }
    var id: String { "\(symbol) \(Int(inAt.timeIntervalSince1970)) \(Int(outAt?.timeIntervalSince1970 ?? 0))" }
    var symbol: String
    var short = false
    var qty: Double
    var inAt: Date
    var inPrice: Double
    var outAt: Date? = nil
    var outPrice: Double? = nil
    var out: Out? = nil
    var costs: Double
    var gain: Double? {
        guard let p = outPrice else { return nil }
        return (short ? inPrice - p : p - inPrice) * qty - costs
    }
}

struct MktPoint: Codable, Equatable {
    var at: Date
    var value: Double
    var index: Double?
}

struct MktStats: Equatable {
    var from: Date
    var to: Date
    var gain: Double
    var worst: Double
    var indexGain: Double?
    var indexWorst: Double?
    var perYear: Double?
    var trades: Int
    var won: Double?
    var costs: Double

    static let enough = 30
    var tooFew: Bool { trades < Self.enough }
}

struct MktRun: Equatable {
    struct Order: Equatable { var symbol: String; var buy: Bool; var opens: Bool; var qty: Double; var why: MktTrade.Out?; var part = false }
    var cash: Double
    var points: [MktPoint] = []
    var trades: [MktTrade] = []
    var waiting: [Order] = []
    var interest = 0.0

    var open: [MktTrade] { trades.filter { $0.outAt == nil } }
    var costs: Double { trades.reduce(0) { $0 + $1.costs } }

    func stats(from: Date? = nil, to: Date? = nil) -> MktStats? {
        let inside = points.indices.filter { (from == nil || points[$0].at >= from!) && (to == nil || points[$0].at < to!) }
        guard let a = inside.first, let b = inside.last else { return nil }
        let base = a > 0 ? a - 1 : a
        let part = Array(points[base...b])
        func fall(_ v: [Double]) -> Double {
            var top = v[0], low = 0.0
            for x in v { top = max(top, x); if top > 0 { low = min(low, (x / top - 1) * 100) } }
            return low
        }
        let vs = part.map(\.value), ix = part.compactMap(\.index)
        let whole = ix.count == part.count && (ix.first ?? 0) > 0
        let gain = (vs.last! / vs[0] - 1) * 100
        let days = part.last!.at.timeIntervalSince(part[0].at) / 86400
        let shut = trades.filter { t in
            guard let o = t.outAt else { return false }
            return o > part[0].at.addingTimeInterval(a > 0 ? 0 : -1) && o <= part.last!.at
        }
        let whole1 = shut.filter { $0.out != .size }
        let wins = whole1.filter { ($0.gain ?? 0) > 0 }.count
        return MktStats(from: points[a].at, to: part.last!.at, gain: gain, worst: fall(vs),
                        indexGain: whole ? (ix.last! / ix[0] - 1) * 100 : nil, indexWorst: whole ? fall(ix) : nil,
                        perYear: days >= 365 && vs.last! > 0 ? (pow(vs.last! / vs[0], 365.25 / days) - 1) * 100 : nil,
                        trades: whole1.count, won: whole1.isEmpty ? nil : Double(wins) / Double(whole1.count) * 100,
                        costs: shut.reduce(0) { $0 + $1.costs })
    }
}

final class MktSeries {
    let bars: [String: [MktBar]]
    private var made: [String: [Double?]] = [:]
    let market: Mkt
    init(_ bars: [String: [MktBar]], _ market: Mkt = .india) { self.bars = bars; self.market = market }

    func value(_ t: MktTerm, _ symbol: String, _ i: Int, held: Int = 0) -> Double? {
        if t.kind == .number { return t.value }
        if t.kind == .held { return Double(held) }
        var s = symbol, k = i
        if let other = t.of, other != symbol {
            guard let mine = bars[symbol], let theirs = bars[other], let j = Self.last(theirs, by: mine[i].end) else { return nil }
            s = other; k = j
        }
        guard k >= 0, let all = series(t, s), k < all.count else { return nil }
        return all[k]
    }

    func holds(_ c: MktCond, _ symbol: String, _ i: Int, held: Int = 0) -> Bool {
        guard let a = value(c.left, symbol, i, held: held), let b = value(c.right, symbol, i, held: held) else { return false }
        switch c.sign {
        case .above: return a > b
        case .below: return a < b
        case .crossesUp, .crossesDown:
            guard i > 0, let a0 = value(c.left, symbol, i - 1, held: held - 1), let b0 = value(c.right, symbol, i - 1, held: held - 1)
            else { return false }
            return c.sign == .crossesUp ? a0 <= b0 && a > b : a0 >= b0 && a < b
        }
    }

    static func last(_ b: [MktBar], by t: Date) -> Int? {
        var lo = 0, hi = b.count
        while lo < hi { let m = (lo + hi) / 2; if b[m].end <= t { lo = m + 1 } else { hi = m } }
        return lo == 0 ? nil : lo - 1
    }

    private func series(_ t: MktTerm, _ s: String) -> [Double?]? {
        guard let b = bars[s] else { return nil }
        let key = "\(s) \(t.kind.rawValue) \(t.n)"
        if let m = made[key] { return m }
        let m = Self.make(t.kind, t.n, b, market)
        made[key] = m
        return m
    }

    static func make(_ kind: MktTerm.Kind, _ n: Int, _ b: [MktBar], _ m: Mkt = .india) -> [Double?] {
        var out = [Double?](repeating: nil, count: b.count)
        if kind == .price { return b.map(\.close) }
        if kind == .coin { return b.map { toss($0.end, n) } }
        if kind == .left { return left(b, m) }
        guard n > 0 else { return out }
        func mean(_ i: Int) -> Double { var s = 0.0; for k in (i - n + 1)...i { s += b[k].close }; return s / Double(n) }
        switch kind {
        case .average:
            for i in b.indices where i >= n - 1 { out[i] = mean(i) }
        case .quick:
            guard b.count >= n else { break }
            var e = mean(n - 1); out[n - 1] = e
            let w = 2 / Double(n + 1)
            for i in b.indices where i >= n { e += (b[i].close - e) * w; out[i] = e }
        case .rsi:
            guard b.count > n else { break }
            var up = 0.0, down = 0.0
            for i in 1...n { let d = b[i].close - b[i - 1].close; if d > 0 { up += d } else { down -= d } }
            up /= Double(n); down /= Double(n)
            func r() -> Double { up + down == 0 ? 50 : 100 * up / (up + down) }
            out[n] = r()
            for i in b.indices where i > n {
                let d = b[i].close - b[i - 1].close
                up = (up * Double(n - 1) + max(d, 0)) / Double(n)
                down = (down * Double(n - 1) + max(-d, 0)) / Double(n)
                out[i] = r()
            }
        case .range:
            guard b.count > n else { break }
            func tr(_ i: Int) -> Double { max(b[i].high - b[i].low, abs(b[i].high - b[i - 1].close), abs(b[i].low - b[i - 1].close)) }
            var a = 0.0
            for i in 1...n { a += tr(i) }
            a /= Double(n); out[n] = a
            for i in b.indices where i > n { a = (a * Double(n - 1) + tr(i)) / Double(n); out[i] = a }
        case .high:
            for i in b.indices where i >= n { out[i] = b[(i - n)..<i].map(\.high).max() }
        case .low:
            for i in b.indices where i >= n { out[i] = b[(i - n)..<i].map(\.low).min() }
        case .change:
            for i in b.indices where i >= n && b[i - n].close > 0 { out[i] = (b[i].close / b[i - n].close - 1) * 100 }
        case .stretch:
            guard n > 1 else { break }
            for i in b.indices where i >= n - 1 {
                let m = mean(i)
                var v = 0.0
                for k in (i - n + 1)...i { v += (b[k].close - m) * (b[k].close - m) }
                let sd = (v / Double(n)).squareRoot()
                out[i] = sd > 0 ? (b[i].close - m) / sd : 0
            }
        case .swing:
            guard n > 1 else { break }
            for i in b.indices where i >= n {
                let r = ((i - n + 1)...i).map { (b[$0].close / b[$0 - 1].close - 1) * 100 }
                let m = r.reduce(0, +) / Double(n)
                out[i] = (r.reduce(0) { $0 + ($1 - m) * ($1 - m) } / Double(n)).squareRoot()
            }
        case .drive:
            let skip = 21, half = max(1, n / 2)
            guard n > 1 else { break }
            let sw = make(.swing, n, b, m)
            for i in b.indices where i >= n + skip {
                guard let s = sw[i], s > 0 else { continue }
                let e = b[i - skip].close, a = e / b[i - skip - half].close - 1, z = e / b[i - skip - n].close - 1
                out[i] = (a + z) / 2 * 100 / (s * Double(n).squareRoot())
            }
        case .jump:
            guard n > 1 else { break }
            for i in b.indices where i > n && b[i - 1].close > 0 {
                var r: [Double] = []
                for k in (i - n)..<i where b[k - 1].close > 0 { r.append((b[k].close / b[k - 1].close - 1) * 100) }
                guard r.count == n else { continue }
                let a: Double = r.reduce(0, +) / Double(n)
                var v = 0.0
                for x in r { v += (x - a) * (x - a) }
                let sd: Double = (v / Double(n - 1)).squareRoot()
                if sd > 0 { out[i] = (b[i].close / b[i - 1].close - 1) * 100 / sd }
            }
        case .busy:
            for i in b.indices where i >= n {
                var s = 0.0
                for k in (i - n)..<i { s += b[k].volume }
                if s > 0 { out[i] = b[i].volume / (s / Double(n)) }
            }
        case .number, .price, .held, .left, .coin: break
        }
        return out
    }

    static func left(_ b: [MktBar], _ m: Mkt) -> [Double?] {
        var out = [Double?](repeating: nil, count: b.count)
        guard !b.isEmpty else { return out }
        let month = b.map { String(MktClock.key($0.end, m).prefix(7)) }
        var n = 0
        for i in b.indices.reversed() {
            if i + 1 < b.count { n = month[i + 1] == month[i] ? n + 1 : 0 }
            if MktClock.knows(b[i].end, m) {
                var c = 0, t = b[i].end
                while let s = MktClock.next(after: t, m), MktClock.key(s.open, m).hasPrefix(month[i]) { c += 1; t = s.close }
                out[i] = Double(c)
            } else if month[i] != month[b.count - 1] { out[i] = Double(n) }
        }
        return out
    }

    static func toss(_ at: Date, _ n: Int) -> Double {
        var z = UInt64(bitPattern: Int64(at.timeIntervalSince1970)) &+ UInt64(bitPattern: Int64(n)) &* 0x9E37_79B9_7F4A_7C15
        z = (z ^ (z >> 30)) &* 0xBF58_476D_1CE4_E5B9
        z = (z ^ (z >> 27)) &* 0x94D0_49BB_1331_11EB
        z ^= z >> 31
        return Double(z >> 11) / Double(1 << 53) * 100
    }
}

enum MktEngine {
    private struct Held { var trade: MktTrade; var stop: Double?; var goal: Double?; var best: Double; var bars = 0; var gap = 0.0 }

    static func run(_ rule: MktRule, bars given: [String: [MktBar]], index: [MktBar] = [], costs: MktCosts, cash begin: Double,
                    from: Date, now: Date, lots: [String: Double] = [:], rest: Double = 0) -> MktRun {
        let bars = given.mapValues { $0.filter { $0.end <= now } }
        let see = MktSeries(bars, rule.market)
        let paid = rule.kind == .shares
        let short = rule.short && !paid
        let dir = short ? -1.0 : 1.0
        var at: [String: [Date: Int]] = [:]
        for s in rule.symbols { at[s] = Dictionary((bars[s] ?? []).enumerated().map { ($1.end, $0) }, uniquingKeysWith: { a, _ in a }) }
        let line = Set(rule.symbols.flatMap { (bars[$0] ?? []).map(\.end) }).sorted()

        var out = MktRun(cash: begin)
        var cash = begin
        var held: [String: Held] = [:]
        var closed: [MktTrade] = []
        var mark: [String: Double] = [:]
        var soldAt: [String: Int] = [:]
        var orders: [MktRun.Order] = []
        var gaps: [String: Double] = [:]
        var units: Double?
        var spare = begin
        let ix = index.filter { $0.end <= now }
        var last: Date?

        func worth() -> Double {
            var v = cash
            for s in rule.symbols {
                guard let h = held[s], let m = mark[s] else { continue }
                v += paid ? h.trade.qty * m : (m - h.trade.inPrice) * h.trade.qty * dir
            }
            return v
        }
        func aside() -> Double {
            paid ? 0 : held.values.reduce(0) { $0 + $1.trade.qty * (mark[$1.trade.symbol] ?? $1.trade.inPrice) } * rule.margin / 100
        }
        func leave(_ s: String, _ price: Double, _ when: Date, _ why: MktTrade.Out, _ step: Int, part: Double? = nil) {
            guard var h = held.removeValue(forKey: s) else { return }
            if let p = part, p < h.trade.qty - 1e-9 {
                var stays = h
                stays.trade.costs *= 1 - p / h.trade.qty
                stays.trade.qty -= p
                h.trade.costs *= p / h.trade.qty
                h.trade.qty = p
                held[s] = stays
            }
            let c = costs.charge(buy: short, qty: h.trade.qty, price: price)
            cash += (paid ? h.trade.qty * price : (price - h.trade.inPrice) * h.trade.qty * dir) - c
            h.trade.costs += c
            h.trade.outAt = when; h.trade.outPrice = price; h.trade.out = why
            closed.append(h.trade)
            if held[s] == nil { soldAt[s] = step }
        }

        func size(_ s: String, _ t: Date, _ price: Double, _ gap: Double, _ value: Double) -> Double? {
            switch rule.size.kind {
            case .share: return value * rule.size.value / 100
            case .risk: return gap > 0 ? value * rule.size.value / 100 / gap * price : value * rule.size.value / 100
            case .swing:
                guard let i = at[s]?[t], let w = see.value(MktTerm(kind: .swing, n: rule.size.n), s, i), w > 0 else { return nil }
                return value * min(1, rule.size.value / (w * 252.0.squareRoot()))
            }
        }

        var began = false
        for (step, t) in line.enumerated() where t >= from {
            if let l = last, rest > 0, cash > 0 {
                let i = cash * rest / 100 * t.timeIntervalSince(l) / (365 * 86400)
                cash += i; out.interest += i
            }

            var later: [MktRun.Order] = []
            for o in orders where !o.opens {
                guard let i = at[o.symbol]?[t], let b = bars[o.symbol]?[i], b.high > b.low else { if !o.part { later.append(o) }; continue }
                leave(o.symbol, costs.fill(buy: short, b.open), b.start, o.why ?? .rule, step, part: o.part ? o.qty : nil)
            }
            for o in orders where o.opens {
                guard let i = at[o.symbol]?[t], let b = bars[o.symbol]?[i], b.high > b.low, (held[o.symbol] != nil) == o.part else { continue }
                let p = costs.fill(buy: !short, b.open), lot = max(lots[o.symbol] ?? 1, 1e-9)
                mark[o.symbol] = b.open
                var q = o.qty
                let room = paid ? cash : (worth() - aside()) / (rule.margin / 100)
                q = min(q, (room / p / lot + 1e-9).rounded(.down) * lot)
                while q > 0, (paid ? q * p : q * p * rule.margin / 100) + costs.charge(buy: !short, qty: q, price: p) > (paid ? cash : worth() - aside()) + 1e-9 { q -= lot }
                guard q > 0 else { continue }
                let c = costs.charge(buy: !short, qty: q, price: p)
                cash -= (paid ? q * p : 0) + c
                if var h = held[o.symbol] {
                    let all = h.trade.qty + q
                    h.trade.inPrice = (h.trade.inPrice * h.trade.qty + p * q) / all
                    h.trade.qty = all
                    h.trade.costs += c
                    held[o.symbol] = h
                    continue
                }
                var h = Held(trade: MktTrade(symbol: o.symbol, short: short, qty: q, inAt: b.start, inPrice: p, costs: c), stop: nil, goal: nil, best: p)
                if let g = gaps[o.symbol], g > 0 { h.gap = g; h.stop = p - g * dir }
                if rule.target > 0 { h.goal = p * (1 + dir * rule.target / 100) }
                held[o.symbol] = h
            }
            orders = later
            if units == nil, step > 0, line[step - 1] >= from, let i = MktSeries.last(ix, by: t), ix[i].open > 0, ix[i].end > line[step - 1] {
                let p = costs.fill(buy: true, ix[i].open)
                let u = begin / (p * (1 + costs.charge(buy: true, qty: begin / p, price: p) / begin))
                units = u; spare = 0
            }

            for s in rule.symbols {
                guard let h = held[s], let i = at[s]?[t], let b = bars[s]?[i] else { continue }
                if let stop = h.stop, short ? b.high >= stop : b.low <= stop {
                    leave(s, costs.fill(buy: short, short ? max(b.open, stop) : min(b.open, stop)), b.end, .stop, step)
                } else if let goal = h.goal, short ? b.low <= goal : b.high >= goal {
                    leave(s, short ? min(b.open, goal) : max(b.open, goal), b.end, .target, step)
                }
            }

            for s in rule.symbols {
                guard let i = at[s]?[t], let b = bars[s]?[i] else { continue }
                mark[s] = b.close
                if var h = held[s] {
                    h.bars += 1
                    h.best = short ? min(h.best, b.close) : max(h.best, b.close)
                    if rule.stop.trails, h.gap > 0, let old = h.stop {
                        h.stop = short ? min(old, h.best + h.gap) : max(old, h.best - h.gap)
                    }
                    held[s] = h
                }
            }
            let value = worth()
            out.points.append(MktPoint(at: t, value: value,
                                       index: ix.isEmpty ? nil : units.flatMap { u in MktSeries.last(ix, by: t).map { u * ix[$0].close + spare } } ?? begin))
            last = t

            func busy(_ s: String) -> Bool { orders.contains { $0.symbol == s } }
            func sell(_ s: String, _ why: MktTrade.Out) {
                guard let h = held[s], !busy(s) else { return }
                orders.append(.init(symbol: s, buy: short, opens: false, qty: h.trade.qty, why: why))
            }
            if !paid, aside() > value { for s in rule.symbols { sell(s, .margin) } }
            let minute = MktClock.minute(t, rule.market)
            if let f = rule.hours.flatBy, minute >= f { for s in rule.symbols { sell(s, .hours) } }
            let first = !began
            began = true
            guard first || MktClock.ends(rule.look, t, step + 1 < line.count ? line[step + 1] : nil, rule.market) else { continue }
            for s in rule.symbols {
                guard let h = held[s], let i = at[s]?[t] else { continue }
                if rule.leave.contains(where: { see.holds($0, s, i, held: h.bars) }) { sell(s, .rule) }
            }

            var want: [(String, Double)] = []
            if let r = rule.rank {
                var list: [(String, Double)] = []
                for s in rule.symbols {
                    guard let i = at[s]?[t], let v = see.value(r.by, s, i), rule.enter.allSatisfy({ see.holds($0, s, i) }) else { continue }
                    list.append((s, v))
                }
                list = Array(list.enumerated().sorted { $0.element.1 != $1.element.1 ? $0.element.1 > $1.element.1 : $0.offset < $1.offset }.map(\.element).prefix(r.keep))
                for s in rule.symbols where held[s] != nil && !list.contains(where: { $0.0 == s }) { sell(s, .rank) }
                want = list
            } else if !rule.enter.isEmpty {
                if let a = rule.hours.from, minute < a { continue }
                if let z = rule.hours.to, minute > z { continue }
                if let f = rule.hours.flatBy, minute >= f { continue }
                for s in rule.symbols {
                    if let i = at[s]?[t], rule.enter.allSatisfy({ see.holds($0, s, i) }) { want.append((s, 0)) }
                }
            }
            if rule.resize {
                for s in rule.symbols {
                    guard let h = held[s], !busy(s), let price = mark[s], price > 0, let m = size(s, t, price, h.gap, value) else { continue }
                    let lot = max(lots[s] ?? 1, 1e-9), q = (m / price / lot + 1e-9).rounded(.down) * lot, more = q - h.trade.qty
                    guard q > 0, abs(more) * price >= value * 0.05 else { continue }
                    orders.append(.init(symbol: s, buy: (more > 0) != short, opens: more > 0, qty: abs(more), why: more > 0 ? nil : .size, part: true))
                }
            }
            var room = (rule.rank?.keep ?? rule.most) - held.keys.filter { s in !orders.contains { $0.symbol == s && !$0.opens && !$0.part } }.count
            for (s, _) in want {
                guard room > 0, held[s] == nil, !busy(s), let price = mark[s], price > 0 else { continue }
                if rule.rest > 0, let was = soldAt[s], step - was < rule.rest { continue }
                var gap = 0.0
                switch rule.stop.kind {
                case .none: break
                case .percent: gap = price * rule.stop.value / 100
                case .range:
                    guard let i = at[s]?[t], let r = see.value(MktTerm(kind: .range, n: rule.stop.n), s, i) else { continue }
                    gap = r * rule.stop.value
                }
                let lot = max(lots[s] ?? 1, 1e-9)
                guard let money = size(s, t, price, gap, value) else { continue }
                let q = (money / price / lot + 1e-9).rounded(.down) * lot
                guard q > 0 else { continue }
                gaps[s] = gap
                orders.append(.init(symbol: s, buy: !short, opens: true, qty: q, why: nil))
                room -= 1
            }
        }
        out.trades = closed + rule.symbols.compactMap { held[$0]?.trade }
        out.waiting = orders
        return out
    }
}
