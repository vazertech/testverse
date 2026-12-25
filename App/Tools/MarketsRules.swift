import Foundation

enum MktBroker: String, Codable, CaseIterable, Identifiable {
    case zerodha, upstox, usual
    var id: String { rawValue }
    static func of(_ m: Mkt) -> [MktBroker] { m == .india ? [.zerodha, .upstox] : [.usual] }
    var word: String { switch self { case .zerodha: "Zerodha's charges"; case .upstox: "Upstox's charges"; case .usual: "No commission" } }
}

extension MktCosts {
    static func of(_ m: Mkt, _ b: MktBroker, futures: Bool = false, sameDay: Bool = false) -> MktCosts {
        var c = MktCosts(asOf: "2026-12-25")
        c.slip = 0.05
        guard m == .india else {
            c.regulatorSell = 0.00206
            c.perShareSell = 0.000195; c.perShareMost = 9.79 // FINRA, from January 2027
            return c
        }
        c.gst = 18
        c.regulator = 0.0001
        let up = b == .upstox
        if futures {
            c.brokerage = up ? 0.05 : 0.03; c.brokerageMost = 20
            c.taxSell = 0.05; c.exchange = 0.00183; c.stamp = 0.002
        } else if sameDay {
            c.brokerage = up ? 0.1 : 0.03; c.brokerageMost = 20
            c.taxSell = 0.025; c.exchange = 0.00307; c.stamp = 0.003
        } else {
            c.brokerageLeast = up ? 20 : 0
            c.taxBuy = 0.1; c.taxSell = 0.1; c.exchange = 0.00307; c.stamp = 0.015
            c.perSale = up ? 20 : 15.34
        }
        return c
    }

    func lines(_ m: Mkt) -> [(name: String, text: String)] {
        var o: [(name: String, text: String)] = []
        func p(_ v: Double) -> String { MktSay.trim(String(format: "%.5f", v)) + "%" }
        if brokerageLeast > 0 { o.append(("Brokerage", MktSay.money(brokerageLeast, m, whole: true) + " an order")) }
        else if brokerage > 0 { o.append(("Brokerage", p(brokerage) + (brokerageMost > 0 ? ", at most " + MktSay.money(brokerageMost, m, whole: true) + " an order" : ""))) }
        else { o.append(("Brokerage", "None")) }
        if taxBuy > 0 { o.append(("Transaction tax", p(taxBuy) + " on both sides")) }
        else if taxSell > 0 { o.append(("Transaction tax", p(taxSell) + " when selling")) }
        if exchange > 0 { o.append(("Exchange", p(exchange))) }
        if regulator > 0 { o.append(("Regulator", p(regulator))) }
        if regulatorSell > 0 { o.append(("Regulator", p(regulatorSell) + " when selling")) }
        if perShareSell > 0 { o.append(("Trading activity fee", "$" + MktSay.trim(String(format: "%.6f", perShareSell)) + " a share sold")) }
        if stamp > 0 { o.append(("Stamp duty", p(stamp) + " when buying")) }
        if gst > 0 { o.append(("GST", p(gst) + " on the fees")) }
        if perSale > 0 { o.append(("Depository", MktSay.money(perSale, m) + " per sale")) }
        o.append(("Worse price than seen", p(slip) + " each way"))
        return o
    }
}

extension MktTerm.Kind {
    var word: String {
        switch self {
        case .number: "a number"
        case .price: "price"
        case .average: "average"
        case .quick: "quick average"
        case .rsi: "RSI"
        case .high: "highest price"
        case .low: "lowest price"
        case .range: "daily range"
        case .change: "change"
        case .stretch: "distance from average"
        case .swing: "daily swing"
        case .drive: "climb score"
        case .jump: "size of the day's move"
        case .busy: "volume against its usual"
        case .left: "trading days left in the month"
        case .coin: "coin throw"
        case .held: "days held"
        }
    }
    var says: String {
        switch self {
        case .number: "A fixed number you choose."
        case .price: "The closing price of the day."
        case .average: "The average of the last closing prices. Longer is slower."
        case .quick: "An average that gives the newest days more weight."
        case .rsi: "0 to 100. Low after a run of falling days, high after a run of rising ones."
        case .high: "The highest price of the days before this one."
        case .low: "The lowest price of the days before this one."
        case .range: "How far the price usually travels in a day."
        case .change: "How much the price moved over that many days."
        case .stretch: "How unusual the price is against its average. Beyond 2 either way is rare."
        case .swing: "How strongly the price moves from day to day."
        case .drive: "The climb over that many days and over half of them, without the newest month, divided by how much it swung on the way."
        case .jump: "The day's change in ordinary days: 3 means three times its usual daily swing of the days before. Below zero is a fall."
        case .busy: "The day's volume against the average of the days before. 2 means twice as busy as usual."
        case .left: "Counted with the exchange's holidays. 0 is the last trading day of the month."
        case .coin: "Pure chance: the same throws every time the test is run."
        case .held: "Trading days since it was bought."
        }
    }
    var days: ClosedRange<Int>? {
        switch self {
        case .average, .quick, .change: 2...300
        case .high, .low: 2...250
        case .rsi, .range, .stretch, .swing, .jump, .busy: 2...100
        case .drive: 40...260
        case .coin: 1...99
        case .number, .price, .left, .held: nil
        }
    }
    var isPrice: Bool { [.price, .average, .quick, .high, .low].contains(self) }
    var counts: Bool { self == .left || self == .held }
    var unit: String { [.change, .swing].contains(self) ? "%" : self == .busy ? "×" : "" }
    static let forEntry: [MktTerm.Kind] = [.price, .average, .quick, .rsi, .change, .stretch, .swing, .jump, .busy, .left, .coin]
    static let forExit: [MktTerm.Kind] = forEntry + [.held]
    static let against: [MktTerm.Kind] = [.average, .quick, .high, .low, .number]
}

extension MktTerm {
    var word: String {
        let s: String
        switch kind {
        case .number: s = MktSay.trim(String(format: "%.2f", value))
        case .average, .quick, .range, .swing: s = "\(n)-day \(kind.word == "daily range" ? "range" : kind.word == "daily swing" ? "swing" : kind.word)"
        case .rsi: s = "\(n)-day RSI"
        case .high: s = "\(n)-day high"
        case .low: s = "\(n)-day low"
        case .change: s = "change over \(n) days"
        case .stretch: s = "distance from its \(n)-day average"
        case .drive: s = "climb score over \(n) days"
        case .jump: s = "day's move against the \(n) days before"
        case .busy: s = "volume against its \(n)-day usual"
        default: s = kind.word
        }
        return of.map { "\($0)'s \(s)" } ?? s
    }
}

extension MktCond {
    var word: String {
        func up(_ s: String) -> String { s.prefix(1).uppercased() + s.dropFirst() }
        if left.kind.counts, right.kind == .number {
            let over = sign == .above || sign == .crossesUp
            let k = Int(over ? right.value.rounded(.down) + 1 : (right.value.rounded(.up) - 1))
            let what = left.kind == .held ? "day\(k == 1 ? "" : "s") held" : "trading day\(k == 1 ? "" : "s") left in the month"
            return (over ? "At least " : "At most ") + "\(k) \(what)"
        }
        if left.kind == .coin, right.kind == .number { return "\(right.word) throws out of 100 say yes" }
        let how = ["above", "below", "climbs over", "drops under"][MktCond.Sign.allCases.firstIndex(of: sign)!]
        if left.of == nil, right.kind == .number {
            if left.kind == .jump { return "Day's move \(how) \(right.word) ordinary days" }
            if left.kind == .busy { return "Volume \(how) \(right.word) times its \(left.n)-day usual" }
        }
        return up(left.word) + " " + how + " " + (right.kind == .number ? right.word + left.kind.unit : (left.of == nil && right.of == nil ? "its " : "") + right.word)
    }
}

extension MktStop {
    var word: String {
        guard kind != .none, value > 0 else { return "No stop" }
        let v = MktSay.trim(String(format: "%.1f", value))
        return (kind == .percent ? "Stop \(v)% away" : "Stop \(v) daily ranges away") + (trails ? ", follows the price" : "")
    }
}

extension MktSize {
    var word: String {
        let v = MktSay.trim(String(format: "%.1f", value))
        switch kind {
        case .share: return value == 100 ? "All of the money" : "\(v)% of the money each"
        case .risk: return "Loses \(v)% if the stop is hit"
        case .swing: return "Sized to swing \(v)% a year"
        }
    }
}

extension MktLook {
    var word: String { switch self { case .close: "Every day"; case .week: "Once a week"; case .month: "Once a month"; case .half: "Twice a year" } }
}

extension MktRule {
    var words: (buy: [String], sell: [String], size: [String], place: [String]) {
        var buy = enter.map(\.word)
        if let r = rank { buy.append("Among the best \(r.keep) by \(r.by.word)") }
        var sell = leave.map(\.word)
        if rank != nil { sell.append("No longer among the best \(rank!.keep)") }
        if stop.kind != .none { sell.append(stop.word) }
        if target > 0 { sell.append("Up \(MktSay.trim(String(format: "%.1f", target)))%") }
        if sell.isEmpty { sell = ["Never"] }
        var s = [size.word]
        if rank == nil, most > 1 { s.append("At most \(most) at once") }
        if resize { s.append("Brought back to size at each look") }
        var p = [look.word]
        if rest > 0 { p.append("Waits \(rest) day\(rest == 1 ? "" : "s") before buying again") }
        if short { p.append("Sells first") }
        return (buy, sell, s, p)
    }

    func changes(from old: MktRule) -> [String] {
        func pick(_ r: MktRule) -> [(String, [String])] {
            let w = r.words
            return [("Buy", w.buy), ("Sell", w.sell), ("Size", w.size), ("When", w.place), ("On", [r.symbols.joined(separator: ", ")])]
        }
        var o: [String] = []
        for ((part, a), (_, b)) in zip(pick(old), pick(self)) where a != b {
            let gone = a.filter { !b.contains($0) }, new = b.filter { !a.contains($0) }
            if part == "On" { o.append("On: \(symbols.count) instead of \(old.symbols.count) instruments") }
            else if gone.isEmpty { o.append("\(part): added “\(new.joined(separator: "”, “"))”") }
            else if new.isEmpty { o.append("\(part): removed “\(gone.joined(separator: "”, “"))”") }
            else { o.append("\(part): “\(new.joined(separator: "”, “"))” instead of “\(gone.joined(separator: "”, “"))”") }
        }
        return o
    }

    var problems: [String] {
        var o: [String] = []
        if symbols.isEmpty { o.append("Choose what it trades") }
        if enter.isEmpty, rank == nil { o.append("Say when it buys") }
        for c in enter + leave {
            for t in [c.left, c.right] { if let d = t.kind.days, !d.contains(t.n) { o.append("\(t.kind.word.prefix(1).uppercased() + t.kind.word.dropFirst()): \(d.lowerBound) to \(d.upperBound) days") } }
        }
        if enter.contains(where: { $0.left.kind == .held }) { o.append("Days held only works for selling") }
        if size.value <= 0 { o.append("The size must be above zero") }
        if size.kind == .risk, stop.kind == .none || stop.value <= 0 { o.append("Sizing by loss needs a stop") }
        if short, kind == .shares { o.append("Only futures can be sold first") }
        return o
    }

    var warmUp: Int {
        var n = 0
        for t in (enter + leave).flatMap({ [$0.left, $0.right] }) + [rank?.by].compactMap({ $0 }) where t.kind != .coin {
            n = max(n, t.n + (t.kind == .drive ? 21 : t.kind == .jump ? 1 : 0))
        }
        if stop.kind == .range { n = max(n, stop.n) }
        if size.kind == .swing { n = max(n, size.n) }
        return n + 1
    }
}

struct MktStart: Identifiable {
    var id: String
    var name: String
    var icon: String
    var says: String
    var from: String
    var proof: MktMeasure.Proof
    var shown: String
    var fails: String
    var note: String? = nil
    var make: (Mkt) -> MktRule

    func rule(_ m: Mkt) -> MktRule { make(m) }
    static func named(_ id: String) -> MktStart? { all.first { $0.id == id } }

    static func fund(_ m: Mkt) -> String { m == .india ? "NIFTYBEES" : "SPY" }
    static func spread(_ m: Mkt) -> [String] {
        m == .india ? ["NIFTYBEES", "JUNIORBEES", "BANKBEES", "ITBEES", "PHARMABEES", "GOLDBEES"] : ["SPY", "QQQ", "IWM", "EFA", "TLT", "GLD", "XLE", "XLF"]
    }

    private static func t(_ k: MktTerm.Kind, _ n: Int = 0) -> MktTerm { MktTerm(kind: k, n: n) }
    private static func v(_ x: Double) -> MktTerm { MktTerm(kind: .number, value: x) }
    private static func c(_ l: MktTerm, _ s: MktCond.Sign, _ r: MktTerm) -> MktCond { MktCond(left: l, sign: s, right: r) }

    static let all: [MktStart] = [
        MktStart(id: "hold", name: "Just hold", icon: "tray.full",
                 says: "Buys the whole-market fund once and keeps it. Every other rule has to beat this one.",
                 from: "The plain benchmark: S&P's yearly count of funds against their index.",
                 proof: .strong, shown: "Over 15 years most paid fund managers end below their index after costs.",
                 fails: "Falls with the market, all the way. In 2008 that was more than half.") { m in
            MktRule(id: "hold", name: "Just hold", market: m, symbols: [fund(m)], enter: [c(t(.price), .above, v(0))])
        },
        MktStart(id: "trend", name: "Ten-month trend", icon: "chart.line.uptrend.xyaxis",
                 says: "Once a month: holds the market while it is above its average of the last ten months, otherwise cash.",
                 from: "Mebane Faber, A Quantitative Approach to Tactical Asset Allocation, 2007.",
                 proof: .some, shown: "Made the big falls smaller in long histories. The gain itself was about the same or lower.",
                 fails: "Sells and buys back dearer when the market moves sideways, and misses quick recoveries.",
                 note: "The original averages ten month-end prices. Ours averages 210 daily ones.") { m in
            MktRule(id: "trend", name: "Ten-month trend", market: m, symbols: [fund(m)], enter: [c(t(.price), .above, t(.average, 210))],
                    leave: [c(t(.price), .below, t(.average, 210))], look: .month)
        },
        MktStart(id: "breakout", name: "Long breakout", icon: "arrow.up.right.square",
                 says: "Buys what closes above its highest price of 55 days, sells below its lowest of 20.",
                 from: "The Turtle traders' second system, taught by Richard Dennis in 1983.",
                 proof: .some, shown: "Following trends paid across many futures markets for decades, much less since about 2010.",
                 fails: "Most trades lose a little; a few long ones have to pay for all of them. Long flat years are normal.",
                 note: "The original added to winners and used borrowed money on futures. Ours does neither, so each trade risks 0.5%.") { m in
            MktRule(id: "breakout", name: "Long breakout", market: m, symbols: spread(m), enter: [c(t(.price), .above, t(.high, 55))],
                    leave: [c(t(.price), .below, t(.low, 20))], size: MktSize(kind: .risk, value: 0.5), most: 6, stop: MktStop(kind: .range, value: 2, n: 20))
        },
        MktStart(id: "dip", name: "Dip buyer", icon: "arrow.down.right.and.arrow.up.left",
                 says: "In a rising market, buys after a sharp two-day drop and sells at the first bounce.",
                 from: "Larry Connors and Cesar Alvarez, Short Term Trading Strategies That Work, 2008.",
                 proof: .weak, shown: "The book's own tests look good. We found no careful test of the years since it came out.",
                 fails: "Wins often and small, then loses big in a crash: it has no stop.") { m in
            MktRule(id: "dip", name: "Dip buyer", market: m, symbols: [fund(m)],
                    enter: [c(t(.price), .above, t(.average, 200)), c(t(.rsi, 2), .below, v(5))], leave: [c(t(.price), .above, t(.average, 5))])
        },
        MktStart(id: "winners", name: "Winners list", icon: "list.number",
                 says: "Twice a year: holds the ten big companies that climbed best for how much they swung.",
                 from: "The idea behind the Nifty and MSCI momentum indices; Jegadeesh and Titman, 1993.",
                 proof: .some, shown: "One of the best studied effects there is, in many countries. Large sudden falls come with it.",
                 fails: "Turns all at once after a crash, when last year's losers jump.",
                 note: "It chooses from today's big companies, and those are big because they did well. That alone makes the past look better than it was.") { m in
            MktRule(id: "winners", name: "Winners list", market: m, symbols: MktCompanies.of(m).map(\.symbol),
                    rank: MktRank(by: t(.drive, 250), keep: 10), size: MktSize(value: 10), look: .half, resize: true)
        },
        MktStart(id: "calm", name: "Calm sizing", icon: "gauge.with.dots.needle.33percent",
                 says: "Always holds the market, but less of it when it swings a lot. Checked once a month.",
                 from: "Moreira and Muir, Volatility-Managed Portfolios, 2017.",
                 proof: .some, shown: "Makes the ride calmer quite reliably. The extra gain in the paper has not held up well since.",
                 fails: "Is small when a crash ends, so it misses part of the way back up.") { m in
            MktRule(id: "calm", name: "Calm sizing", market: m, symbols: [fund(m)], enter: [c(t(.price), .above, v(0))],
                    size: MktSize(kind: .swing, value: 10, n: 20), look: .month, resize: true)
        },
        MktStart(id: "turn", name: "Turn of the month", icon: "calendar",
                 says: "Holds the market only around the turn of each month: the last trading day and the first three.",
                 from: "Lakonishok and Smidt, 1988; McConnell and Xu, 2008.",
                 proof: .weak, shown: "Strong in the data up to 2005. Reported much weaker since it became well known.",
                 fails: "Trades twelve times a year, so costs eat a thin edge.",
                 note: "The studies buy at the evening price. Ours buys at the next opening, because a closed price can no longer be had.") { m in
            MktRule(id: "turn", name: "Turn of the month", market: m, symbols: [fund(m)], enter: [c(t(.left), .above, v(0.5)), c(t(.left), .below, v(1.5))],
                    leave: [c(t(.held), .above, v(3.5))])
        },
        MktStart(id: "bignews", name: "Big news days", icon: "bolt",
                 says: "Buys the morning after a day that rose three ordinary days or more on at least twice the usual volume. Sells after 20 days or at the stop.",
                 from: "The drift after surprising results: Ball and Brown, 1968; Bernard and Thomas, 1989.",
                 proof: .weak, shown: "In the old studies prices went on the same way for weeks. In large shares that has shrunk to little or nothing since the 2000s.",
                 fails: "It buys after the jump, so it buys dear. It may well not beat simply holding.",
                 note: "It follows prices and volume, not headlines, because old headlines are not available. A big day without news counts too.") { m in
            MktRule(id: "bignews", name: "Big news days", market: m, symbols: MktCompanies.of(m).map(\.symbol),
                    enter: [c(t(.jump, 60), .above, v(3)), c(t(.busy, 20), .above, v(2))], leave: [c(t(.held), .above, v(19.5))],
                    size: MktSize(kind: .risk, value: 1), most: 5, stop: MktStop(kind: .range, value: 3, n: 14))
        },
        MktStart(id: "coin", name: "Coin throw", icon: "circle.lefthalf.filled",
                 says: "Buys by pure chance and sells ten days later. It shows how good luck alone can look.",
                 from: "Our own control.",
                 proof: .misleading, shown: "There is nothing behind it. A rule that doesn't beat it has shown nothing.",
                 fails: "Always, in the long run: it pays costs for nothing.") { m in
            MktRule(id: "coin", name: "Coin throw", market: m, symbols: [fund(m)], enter: [c(t(.coin, 1), .below, v(5))], leave: [c(t(.held), .above, v(9.5))])
        },
    ]
}

struct MktPlan: Codable, Equatable, Identifiable {
    struct Version: Codable, Equatable { var at: Date; var rule: MktRule; var words: [String] }
    enum Part: String, CaseIterable, Identifiable {
        case practice, check, live
        var id: String { rawValue }
        var word: String { switch self { case .practice: "Practice years"; case .check: "Check years"; case .live: "Since you saved it" } }
        var short: String { switch self { case .practice: "Practice"; case .check: "Check"; case .live: "Since saved" } }
        var says: String {
            switch self {
            case .practice: "The years a rule may be tuned on. A good result here is easy to get and says little."
            case .check: "Years kept apart. They only count while the rule isn't changed because of them."
            case .live: "Days that hadn't happened when you saved the rule. The only stretch nobody could have tuned it on."
            }
        }
    }
    var id: String
    var start: String?
    var rule: MktRule
    var cash: Double
    var broker: MktBroker
    var madeAt: Date
    var savedAt: Date
    var checkFrom: Date
    var seenCheck = false
    var spent = 0
    var past: [Version] = []
    var on = true
    var idle = 0.0

    static func money(_ m: Mkt) -> Double { m == .india ? 1_000_000 : 100_000 }

    init(id: String, start: String?, rule: MktRule, now: Date, cash: Double? = nil, broker: MktBroker? = nil) {
        self.id = id; self.start = start; self.rule = rule
        self.cash = cash ?? Self.money(rule.market)
        self.broker = broker ?? MktBroker.of(rule.market)[0]
        madeAt = now; savedAt = now
        let y = MktClock.calendar(rule.market).component(.year, from: now)
        checkFrom = MktClock.date("\(y - 3)-01-01", 0, rule.market) ?? now
    }

    var costs: MktCosts { .of(rule.market, broker, futures: rule.kind == .futures, sameDay: rule.hours.flatBy != nil) }

    mutating func change(to new: MktRule, now: Date) {
        guard new != rule else { return }
        past.append(Version(at: savedAt, rule: rule, words: new.changes(from: rule)))
        rule = new
        savedAt = now
        if seenCheck { spent += 1 }
    }

    var fresh: Bool { spent == 0 }
    var checkNote: String? {
        spent == 0 ? nil : "You changed the rule \(spent == 1 ? "once" : "\(spent) times") after seeing these years, so they no longer prove anything new."
    }

    func stats(_ run: MktRun, _ p: Part) -> MktStats? {
        switch p {
        case .practice: return run.stats(to: min(checkFrom, savedAt))
        case .check: return checkFrom < savedAt ? run.stats(from: checkFrom, to: savedAt) : nil
        case .live: return run.stats(from: savedAt)
        }
    }
}

struct MktMonth: Equatable, Identifiable {
    var id: String { key }
    var key: String
    var gain: Double
    var held: Bool
}

extension MktRun {
    func busy(from: Date? = nil, to: Date? = nil) -> Double? {
        let p = points.filter { (from == nil || $0.at >= from!) && (to == nil || $0.at < to!) }
        guard !p.isEmpty else { return nil }
        return Double(p.filter { holds(at: $0.at) }.count) / Double(p.count) * 100
    }
    func holds(at t: Date) -> Bool { trades.contains { $0.inAt < t && ($0.outAt == nil || $0.outAt! > t) } }

    func months(_ m: Mkt) -> [MktMonth] {
        var out: [MktMonth] = [], base = points.first?.value ?? cash
        var i = 0
        let ends = trades.map { ($0.inAt, $0.outAt ?? .distantFuture) }
        while i < points.count {
            let k = String(MktClock.key(points[i].at, m).prefix(7))
            var j = i
            while j + 1 < points.count, MktClock.key(points[j + 1].at, m).hasPrefix(k) { j += 1 }
            let a = points[i].at, b = points[j].at
            out.append(MktMonth(key: k, gain: base > 0 ? (points[j].value / base - 1) * 100 : 0, held: ends.contains { $0.0 < b && $0.1 > a }))
            base = points[j].value
            i = j + 1
        }
        return out
    }
}

enum MktSample {
    struct Dice: RandomNumberGenerator {
        var s: UInt64
        mutating func next() -> UInt64 {
            s &+= 0x9E37_79B9_7F4A_7C15
            var z = s
            z = (z ^ (z >> 30)) &* 0xBF58_476D_1CE4_E5B9
            z = (z ^ (z >> 27)) &* 0x94D0_49BB_1331_11EB
            return z ^ (z >> 31)
        }
    }
    static func seed(_ s: String) -> UInt64 { s.utf8.reduce(0xCBF2_9CE4_8422_2325) { ($0 ^ UInt64($1)) &* 0x100_0000_01B3 } }

    static func days(_ symbol: String, _ m: Mkt, from: String, to end: Date, begin: Double = 100) -> [MktBar] {
        var mine = Dice(s: seed("\(m.rawValue) \(symbol)")), all = Dice(s: seed("\(m.rawValue) everyone"))
        func bell(_ g: inout Dice) -> Double { (0..<6).reduce(0.0) { s, _ in s + Double.random(in: -1...1, using: &g) } / 1.41 }
        var out: [MktBar] = [], p = begin, t = MktClock.date(from, 0, m) ?? end, rough = false
        let climb = Double(seed(symbol) % 7) / 10_000 - 0.0001
        while let s = MktClock.next(after: t, m), s.close <= end {
            if Double.random(in: 0...1, using: &all) < (rough ? 0.02 : 0.006) { rough.toggle() }
            let w = rough ? 0.016 : 0.007
            let move = (rough ? -0.0006 : 0.0006) + climb + w * (0.7 * bell(&all) + 0.6 * bell(&mine)) * 0.8
            let o = p * (1 + w * 0.3 * bell(&mine)), c = max(1, p * (1 + move))
            let hi = max(o, c) * (1 + w * 0.4 * Double.random(in: 0.02...1, using: &mine)), lo = min(o, c) * (1 - w * 0.4 * Double.random(in: 0.02...1, using: &mine))
            func r(_ x: Double) -> Double { (x * 100).rounded() / 100 }
            out.append(MktBar(start: s.open, end: s.close, open: r(o), high: r(hi) + 0.01, low: r(lo), close: r(c), volume: Double.random(in: 1e5...9e5, using: &mine).rounded()))
            p = c; t = s.close
        }
        return out
    }
}
