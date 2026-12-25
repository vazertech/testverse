import Foundation

enum MktPlot {
    struct Scale: Equatable {
        var lo: Double, hi: Double
        var height: Double
        var head = 14.0, foot = 14.0

        private var room: Double { max(height - head - foot, 1) }
        func y(_ v: Double) -> Double { head + room * (1 - (v - lo) / (hi - lo)) }
        func value(_ y: Double) -> Double { lo + (hi - lo) * (1 - (y - head) / room) }
        func shows(_ v: Double) -> Bool { v >= lo && v <= hi }
        var point: Double { (hi - lo) / room }
    }

    static func scale(_ lows: [Double], _ highs: [Double], also: [Double] = [], height: Double, head: Double = 14, foot: Double = 14) -> Scale {
        var lo = lows.min() ?? 0, hi = highs.max() ?? 1
        if hi - lo < 1e-9 { let d = max(abs(hi) * 0.01, 0.01); lo -= d; hi += d }
        let reach = (hi - lo) * 0.6, a = lo - reach, b = hi + reach
        for v in also where v >= a && v <= b { lo = min(lo, v); hi = max(hi, v) }
        return Scale(lo: lo, hi: hi, height: height, head: head, foot: foot)
    }

    static func round(_ x: Double) -> Double {
        guard x > 0, x.isFinite else { return 1 }
        let e = pow(10, floor(log10(x))), m = x / e
        return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e
    }
    static func steps(_ lo: Double, _ hi: Double, most: Int = 5) -> [Double] {
        guard hi > lo, most > 0 else { return [] }
        var s = round((hi - lo) / Double(most))
        while (hi - lo) / s > Double(most) + 0.5 { s = round(s * 2.1) }
        var out: [Double] = [], v = (lo / s).rounded(.up) * s
        while v <= hi + s * 1e-6 { out.append(clean(v)); v += s }
        return out
    }
    static func clean(_ v: Double) -> Double { (v * 1e6).rounded() / 1e6 }

    struct Row: Equatable {
        var count: Int
        var width: Double
        var pad = 0.0
        func x(_ i: Int) -> Double { count > 1 ? pad + (width - 2 * pad) * Double(i) / Double(count - 1) : width / 2 }
        func index(_ x: Double) -> Int {
            guard count > 1, width > 2 * pad else { return 0 }
            let k = (x - pad) / (width - 2 * pad) * Double(count - 1)
            return min(max(Int(min(max(k, 0), Double(count)).rounded()), 0), count - 1)
        }
    }

    static func tick(_ i: MktItem) -> Double {
        if let t = i.tick, t > 0 { return t }
        if i.kind == .currency { return 0.0025 }
        return i.market == .us ? 0.01 : 0.05
    }
    static func nudge(_ i: MktItem, _ price: Double) -> Double { max(round(price * 0.0005), tick(i)) }
    static func grain(_ i: MktItem, _ s: Scale) -> Double { max(round(s.point), tick(i)) }
    static func snap(_ v: Double, _ step: Double) -> Double { step > 0 ? clean((v / step).rounded() * step) : v }
    static func fit(_ v: Double, _ i: MktItem) -> Double { max(snap(v, tick(i)), tick(i)) }
    static func moved(_ v: Double, _ up: Bool, _ i: MktItem, _ price: Double) -> Double {
        let s = nudge(i, price), k = v / s
        let next = up ? (k + 1e-6).rounded(.down) + 1 : (k - 1e-6).rounded(.up) - 1
        return max(clean(next * s), tick(i))
    }
    static func over(_ v: Double, _ price: Double) -> Bool? { abs(v - price) < 1e-9 ? nil : v > price }
    static func away(_ v: Double, _ price: Double) -> Double { price > 0 ? (v / price - 1) * 100 : 0 }
    static func start(_ i: MktItem, _ price: Double, _ s: Scale) -> Double {
        let v = snap(price + (s.hi - s.lo) * 0.25, max(round((s.hi - s.lo) * 0.02), tick(i)))
        return v > price ? v : moved(price, true, i, price)
    }
    static func grab(_ y: Double, _ lines: [Double], within: Double = 22) -> Int? {
        lines.indices.filter { abs(lines[$0] - y) <= within }.min { abs(lines[$0] - y) < abs(lines[$1] - y) }
    }

    static func average(_ v: [Double], _ n: Int) -> [Double?] {
        guard n > 0 else { return v.map { _ in nil } }
        var out: [Double?] = [], sum = 0.0
        out.reserveCapacity(v.count)
        for i in v.indices {
            sum += v[i]
            if i >= n { sum -= v[i - n] }
            out.append(i >= n - 1 ? sum / Double(n) : nil)
        }
        return out
    }
    static func beside(_ bars: [MktBar], _ other: [MktBar]) -> [Double] {
        guard let first = bars.first, !other.isEmpty else { return [] }
        var out: [Double] = [], k = 0
        for b in bars {
            while k + 1 < other.count, other[k + 1].end <= b.end { k += 1 }
            out.append(other[k].close)
        }
        guard let a = out.first, a > 0, other[0].end <= bars[bars.count - 1].end else { return [] }
        return out.map { $0 / a * first.close }
    }

    struct Candle: Equatable {
        var bar: MktBar
        var from: Int, to: Int
    }
    static func candles(_ bars: [MktBar], most: Int) -> [Candle] {
        guard !bars.isEmpty, most > 0 else { return [] }
        let size = (bars.count + most - 1) / most
        var out: [Candle] = [], to = bars.count - 1
        while to >= 0 {
            let from = max(0, to - size + 1)
            var b = bars[from]
            for x in bars[from...to] {
                b.high = max(b.high, x.high); b.low = min(b.low, x.low)
                b.close = x.close; b.end = x.end
            }
            b.volume = bars[from...to].reduce(0) { $0 + $1.volume }
            out.append(Candle(bar: b, from: from, to: to))
            to = from - 1
        }
        return out.reversed()
    }

    static func marks(_ bars: [MktBar], _ span: MktSpan, _ cal: Calendar, most: Int = 5) -> [Int] {
        let unit: Set<Calendar.Component>
        switch span {
        case .day: unit = [.day, .hour]
        case .week: unit = [.year, .month, .day]
        case .month: unit = [.yearForWeekOfYear, .weekOfYear]
        case .year: unit = [.year, .month]
        case .five, .all: unit = [.year]
        }
        guard bars.count > 1, most > 0 else { return [] }
        var out: [Int] = [], last = cal.dateComponents(unit, from: bars[0].start)
        for i in 1..<bars.count {
            let c = cal.dateComponents(unit, from: bars[i].start)
            if c != last { out.append(i); last = c }
        }
        let by = (out.count + most - 1) / most
        return by > 1 ? stride(from: by - 1, to: out.count, by: by).map { out[$0] } : out
    }

    static func fold(_ y: Double, full: Double, small: Double) -> (height: Double, how: Double) {
        guard full > small else { return (full, 0) }
        let d = min(max(y, 0), full - small)
        return (full - d, d / (full - small))
    }
    static func rest(_ y: Double, full: Double, small: Double, reach: Double) -> Double? {
        let end = full - small
        guard end > 0, reach >= end, y > 0.5, y < end - 0.5 else { return nil }
        return y < end / 2 ? 0 : end
    }
    static func apart(_ y: [Double], fixed: Int? = nil, gap: Double) -> [Double] {
        let order = y.indices.sorted { (y[$0], $0) < (y[$1], $1) }
        guard order.count > 1 else { return y }
        let k = fixed.flatMap { f in order.firstIndex(of: f) } ?? order.count / 2
        var out = y
        for j in stride(from: k - 1, through: 0, by: -1) { out[order[j]] = min(y[order[j]], out[order[j + 1]] - gap) }
        for j in stride(from: k + 1, to: order.count, by: 1) { out[order[j]] = max(y[order[j]], out[order[j - 1]] + gap) }
        return out
    }
    static func names(_ y: [Double], tall: Double = 13) -> [Double?] {
        var out = [Double?](repeating: nil, count: y.count), used: [Double] = []
        for i in y.indices.sorted(by: { (y[$0], $0) < (y[$1], $1) }) {
            let spots = [y[i] - 3, y[i] + 3 + tall]
            guard let s = spots.first(where: { s in s >= tall && !used.contains { abs($0 - s) < tall } }) else { continue }
            out[i] = s
            used.append(s)
        }
        return out
    }
    static func ramp(_ x: Double, _ a: Double, _ b: Double) -> Double { b > a ? min(max((x - a) / (b - a), 0), 1) : (x < a ? 0 : 1) }
    static func mix(_ a: Double, _ b: Double, _ t: Double) -> Double { a + (b - a) * t }
}
