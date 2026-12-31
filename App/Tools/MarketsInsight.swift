import Foundation

struct MktWhy: Equatable, Identifiable {
    enum Side: Int { case good, bad, mixed }
    var id: String
    var side: Side
    var title: String
    var text: String
    var source: String
    var weight = 2
    var proof: MktMeasure.Proof = .open
    var basis: String? = nil
}

struct MktInsight: Equatable {
    struct Fact: Equatable, Identifiable {
        var name: String, value: String, means: String
        var id: String { name }
    }
    enum Lean { case few, good, bad, even }

    var points: [MktWhy] = []
    var facts: [Fact] = []
    var watch: [String] = []
    var missing: [String] = []
    var asked = 0
    var rated: MktRated? = nil
    var market = Mkt.us
    var raw: [String: MktRaw] = [:]
    var lids: [String] = []
    var skip: Set<String> = []

    var rating: MktRating? { rated.map { MktRating.of($0, market, raw, lids: lids, skip: skip) } }

    var known: Int { asked - missing.count }
    var good: [MktWhy] { side(.good) }
    var bad: [MktWhy] { side(.bad) }
    var mixed: [MktWhy] { side(.mixed) }
    var isEmpty: Bool { points.isEmpty && facts.isEmpty }
    private func side(_ s: MktWhy.Side) -> [MktWhy] {
        points.enumerated().filter { $0.element.side == s }.sorted { ($1.element.weight, $0.offset) < ($0.element.weight, $1.offset) }.map(\.element)
    }

    var lean: Lean {
        guard good.count + bad.count >= 3 else { return .few }
        let g = good.reduce(0) { $0 + $1.weight }, b = bad.reduce(0) { $0 + $1.weight }
        if Double(g) >= Double(b) * 1.5, g - b >= 2 { return .good }
        if Double(b) >= Double(g) * 1.5, b - g >= 2 { return .bad }
        return .even
    }
    var headline: String {
        switch lean {
        case .few: return "Too little is known yet"
        case .good: return "More speaks for it than against it"
        case .bad: return "More speaks against it than for it"
        case .even: return "The reasons are about even"
        }
    }
    var lead: String {
        let g = good.first.map { "For it: \(MktInsight.small($0.title))." }, b = bad.first.map { "Against it: \(MktInsight.small($0.title))." }
        return [g, b].compactMap { $0 }.joined(separator: " ")
    }
    var count: String { "\(good.count) for, \(bad.count) against" }
    var basis: String { "\(known) of \(asked) checks known" }

    private static func small(_ s: String) -> String {
        guard let f = s.first, s.dropFirst().first?.isLowercase ?? false else { return s }
        return f.lowercased() + s.dropFirst()
    }

    fileprivate mutating func need<T>(_ what: String, _ v: T?) -> T? {
        asked += 1
        if v == nil { missing.append(what) }
        return v
    }
    fileprivate mutating func add(_ s: MktWhy.Side, _ id: String, _ title: String, _ text: String, _ source: String, _ w: Int = 2, _ p: MktMeasure.Proof = .open, _ basis: String? = nil) {
        points.append(MktWhy(id: id, side: s, title: title, text: text, source: source, weight: w, proof: p, basis: basis))
    }
    fileprivate mutating func mark(_ id: String, _ v: Double, _ said: String) { raw[id] = MktRaw(v: v, said: said) }
    fileprivate mutating func fact(_ n: String, _ v: String, _ m: String) { facts.append(Fact(name: n, value: v, means: m)) }
}

enum MktReason {
    static func years(pe: Double, growth g: Double) -> Int? {
        guard pe > 0 else { return nil }
        var sum = 0.0, each = 1.0
        for n in 1...60 { each *= 1 + g / 100; sum += each; if sum >= pe { return n } }
        return nil
    }
    static func pace(_ p: [MktBookPoint], _ n: Int) -> Double? {
        guard n > 0, p.count > n, let z = p.last?.value, z > 0 else { return nil }
        let a = p[p.count - 1 - n].value
        return a > 0 ? (pow(z / a, 1 / Double(n)) - 1) * 100 : nil
    }
    static func number(_ s: String?) -> Double? {
        guard let s else { return nil }
        let t = s.replacingOccurrences(of: MktSay.minus, with: "-").filter { $0.isNumber || $0 == "." || $0 == "-" }
        return Double(t)
    }
    enum Ratio: CaseIterable { case pe, pb, roe, debt
        func fits(_ n: String) -> Bool {
            let s = n.lowercased()
            switch self {
            case .pe: return s.contains("price to earn") || s.contains("p/e") || s == "pe" || s.hasPrefix("pe ") || s.contains("price-to-earn")
            case .pb: return s.contains("price to book") || s.contains("p/b") || s == "pb" || s.hasPrefix("pb ") || s.contains("price-to-book")
            case .roe: return s.contains("return on equity") || s == "roe" || s.hasPrefix("roe ")
            case .debt: return s.contains("debt to equity") || s.contains("debt/equity") || s.contains("d/e") || s.contains("debt-to-equity")
            }
        }
    }
    static func ratio(_ r: Ratio, _ all: [(name: String, own: String, sector: String?)]) -> (own: Double, sector: Double?)? {
        all.first { r.fits($0.name) }.flatMap { x in number(x.own).map { ($0, number(x.sector)) } }
    }
    static func pairs(_ a: [MktBar], _ b: [MktBar], _ m: Mkt, _ n: Mkt, most: Int = 250) -> (a: [Double], b: [Double]) {
        let other = Dictionary(b.map { (MktClock.key($0.start, n), $0.close) }, uniquingKeysWith: { _, z in z })
        let both = a.compactMap { x in other[MktClock.key(x.start, m)].map { (x.close, $0) } }.suffix(most + 1)
        return (MktSums.moves(both.map(\.0)), MktSums.moves(both.map(\.1)))
    }
    fileprivate static func p(_ v: Double, _ n: Int = 0) -> String { MktSay.percent(abs(v), n) }
    fileprivate static func x(_ v: Double) -> String { MktSay.trim(String(format: abs(v) >= 10 ? "%.0f" : "%.1f", v)) }
}

private let studies = (
    momentum: "Shares that did best over the past 3 to 12 months tended to stay ahead for some months more, in the US and in most other markets (Jegadeesh and Titman, 1993). The pattern breaks sharply at times.",
    value: "Over long stretches cheap shares did better than dear ones in the US (Fama and French, 1992). For many years after 2007 they did not.",
    quality: "Companies that earn a lot on what they own did better than others over long stretches (Novy-Marx, 2013).",
    cash: "Companies whose profit was not matched by cash did worse in the following year (Sloan, 1996).",
    calm: "Shares that swing the most returned less than calm ones, not more (Ang and others, 2006).",
    count: "Companies that issued many new shares did worse later, those that bought shares back did better (Pontiff and Woodgate, 2008).",
    spread: "Over ten years and more, most funds with a manager returned less than the broad index they are measured against (S&P's SPIVA reports).")

extension MktInsight {
    static func lends(_ sector: String?) -> Bool { sector == "Banks" || sector == "Finance" }

    static func share(_ i: MktItem, traits t: MktTraits?, index x: MktTraits?, books b: MktBooks?, ratios r: [(name: String, own: String, sector: String?)] = [],
                      owners o: [MktOwner] = [], next: MktReport? = nil, last: MktReport? = nil, bond: MktRate? = nil, prices: String = "Daily prices") -> MktInsight {
        var s = MktInsight()
        let m = i.market, lender = lends(i.sector)
        let from = b?.source ?? "Accounts"
        s.rated = lender ? .lender : .share
        s.market = m
        let years = b?.years(.sales) ?? [], gains = b?.years(.profit) ?? []

        let sales = years.isEmpty ? nil : MktBooks.grew(years, years.count - 1), profit = gains.isEmpty ? nil : MktBooks.grew(gains, gains.count - 1)
        let pace = MktReason.pace(years, 3)
        if let p = pace { s.mark("pace", p, "\(MktSay.change(p, 0)) a year") }
        if let g = s.need("Sales growth", sales) {
            s.mark("sales", g, MktSay.change(g, 0))
            let long = pace.map { " Over three years it was \(MktSay.change($0, 0)) a year." } ?? ""
            s.fact("Sales growth", MktSay.change(g, 0), "The last full year against the year before." + long)
            if g >= 12 { s.add(.good, "sales", "Sales grew \(MktReason.p(g)) in a year", "More customers or higher prices." + long, from, g >= 20 ? 3 : 2) }
            else if g < 0 { s.add(.bad, "sales", "Sales fell \(MktReason.p(g)) in a year", "Profit can be held up by cutting costs for a while, but not for long." + long, from, 3) }
            else if g < 4 { s.add(.bad, "sales", "Sales hardly grow", "\(MktSay.change(g, 0)) in a year, about as much as prices rise in general." + long, from, 1) }
        }
        let made = gains.last?.value, before = gains.count > 1 ? gains[gains.count - 2].value : nil
        if let v = made, v <= 0 {
            s.asked += 1
            s.mark("profit", -100, "A loss")
            s.add(.bad, "profit", "It lost money last year", "\(MktSay.big(v, m)). Someone has to pay for that: savings, loans or new shares.", from, 3)
        } else if let v = made, let b = before, b <= 0 {
            s.asked += 1
            s.mark("profit", 20, "From a loss to a profit")
            s.add(.good, "profit", "It turned a loss into a profit", "\(MktSay.big(v, m)) after \(MktSay.big(b, m)) the year before. One year is not a habit yet.", from)
        } else if let g = s.need("Profit growth", profit) {
            s.mark("profit", g, MktSay.change(g, 0))
            if let q = sales, g > q + 3, g > 5 { s.add(.good, "profit", "Profit grows faster than sales", "\(MktSay.change(g, 0)) against \(MktSay.change(q, 0)). More of each sale stays with the owners.", from) }
            else if let q = sales, q > 0, g < 0 { s.add(.bad, "profit", "Profit fell while sales rose", "\(MktSay.change(g, 0)) against \(MktSay.change(q, 0)). Costs grow faster than the business.", from, 3) }
            else if g < -5 { s.add(.bad, "profit", "Profit fell \(MktReason.p(g)) in a year", "Look for the reason: one bad item, or the business itself.", from) }
        }

        let quarters = b?.quarters(.sales) ?? []
        if let q = quarters.isEmpty ? nil : MktBooks.grew(quarters, quarters.count - 1), let g = sales {
            s.mark("quarter", q - g, "\(MktSay.change(q, 0)) against \(MktSay.change(g, 0))")
            if q > g + 6 { s.add(.good, "quarter", "The last quarter was faster than the year", "Sales \(MktSay.change(q, 0)) against the same quarter a year before; the last full year was \(MktSay.change(g, 0)).", from) }
            if q < g - 6 { s.add(.bad, "quarter", "It is slowing down", "Sales \(MktSay.change(q, 0)) in the last quarter against the same one a year before; the last full year was \(MktSay.change(g, 0)).", from) }
        }

        if let n = s.need("Profit margin", b?.ratio(.profit, .sales)) {
            s.mark("margin", n, MktSay.percent(n, 0))
            s.fact("Profit margin", MktSay.percent(n, 0), "What stays of every \(m.sign)100 of sales after all costs.")
            if n >= 18, !lender { s.add(.good, "margin", "It keeps \(MktReason.p(n)) of its sales", "A margin this wide usually means customers can't easily go elsewhere. It also draws rivals.", from, 1) }
            else if n > 0, n < 4, !lender { s.add(.bad, "margin", "It keeps only \(MktReason.p(n)) of its sales", "A small rise in costs can wipe the profit out.", from, 1) }
        }
        if let o = b?.ratio(.profit, .assets) {
            s.mark(lender ? "lent" : "assets", o, MktSay.percent(o, 1))
            s.fact(lender ? "Profit on everything it lends" : "Profit on everything it owns", MktSay.percent(o, 1), lender ? "About 1% is usual for a sound bank." : "Loans included, so debt can't dress it up.")
        }
        if lender, let c = b?.ratio(.equity, .assets) {
            s.mark("cushion", c, MktSay.percent(c, 1))
            s.fact("Owners' money against its loans", MktSay.percent(c, 1), "What takes the losses first. Sound banks hold about 8% or more.")
            if c >= 12 { s.add(.good, "cushion", "It has a thick cushion", "The owners' money is \(MktSay.percent(c, 1)) of all it has lent or invested. Losses eat that first.", from) }
            if c < 5 { s.add(.bad, "cushion", "Its cushion is thin", "The owners' money is only \(MktSay.percent(c, 1)) of all it has lent or invested. A few bad loans in every 100 would use it up.", from, 3) }
        }
        let fair = MktReason.ratio(.roe, r)
        let equity = b?.recent(.equity)
        if let e = s.need("Return on the owners' money", fair?.own ?? (equity.map { $0 > 0 } == true ? b?.ratio(.profit, .equity) : nil)) {
            s.mark("equity", e, MktSay.percent(e, 0))
            s.fact("Return on equity", MktSay.percent(e, 0), "Yearly profit on the owners' money." + (fair?.sector.map { " Its industry: \(MktSay.percent($0, 0))." } ?? ""))
            if e >= 18 { s.add(.good, "equity", "It earns \(MktReason.p(e)) on the owners' money", (fair?.sector.map { e > $0 ? "More than its industry's \(MktReason.p($0)). " : "Its industry earns \(MktReason.p($0)). " } ?? "") + "High returns that last are what long-term owners look for. Heavy debt can flatter this figure.", fair == nil ? from : "Upstox", 2, .some, studies.quality) }
            else if e > 0, e < 8 { s.add(.bad, "equity", "It earns only \(MktReason.p(e)) on the owners' money", "Less than many safe loans pay. The business has to improve for the shares to be worth it.", fair == nil ? from : "Upstox", 2, .some, studies.quality) }
        }

        if !lender {
            if let c = s.need("Cash from the business", b?.recent(.cashIn)), let p = b?.recent(.profit) {
                if c >= 0, p <= 0 { s.mark("cash", 70, "Cash comes in despite the loss") }
                if c < 0 { s.mark("cash", 0, "Cash goes out") }
                if c < 0, p <= 0 { s.lids.append("burn") }
                if c < 0 { s.add(.bad, "cash", "The business uses up cash", "\(MktSay.big(c, m)) went out in a year. It lives on savings, loans or new shares.", from, 3, .some, studies.cash) }
                else if p > 0 {
                    let k = c / p * 100
                    s.mark("cash", k, MktSay.percent(k, 0))
                    s.fact("Cash against profit", MktSay.percent(k, 0), "Cash the business brought in for every 100 of profit. Near or above 100 is healthy.")
                    if k >= 100 { s.add(.good, "cash", "The profit is there in cash", "\(MktSay.percent(k, 0)) of it came in as money.", from, 2, .some, studies.cash) }
                    else if k < 60 { s.add(.bad, "cash", "Much of the profit is not cash", "Only \(MktSay.percent(k, 0)) of it came in as money. The rest is unpaid bills, stock or bookkeeping.", from, 3, .some, studies.cash) }
                }
            }
            let own = MktReason.ratio(.debt, r)?.own, sum = equity.flatMap { e in e > 0 ? b?.recent(.debt).map { $0 / e } : nil }
            if own == nil, let e = equity, e <= 0 {
                if (made ?? 0) <= 0 { s.lids.append("hole") }
                if let d = b?.recent(.debt), let c = b?.recent(.cashIn), c > 0 { s.mark("repay", d / c, "\(MktReason.x(d / c)) years") }
            }
            if let d = s.need("Debt", own ?? sum) {
                s.mark("debt", d, "\(MktReason.x(d)) for every 1")
                s.fact("Debt to equity", MktReason.x(d), "Loans for every 1 of the owners' money.")
                if d >= 1.5 { s.add(.bad, "debt", "It owes a lot", "Loans are \(MktReason.x(d)) times the owners' money. In a bad year the lenders come first.", own == nil ? from : "Upstox") }
                else if d <= 0.3 { s.add(.good, "debt", "It has little debt", "Loans are \(MktReason.x(d)) times the owners' money, so a bad year is easier to get through.", own == nil ? from : "Upstox", 1) }
            }
        }

        let listed = MktReason.ratio(.pe, r)
        let pe = listed?.own ?? t.flatMap { t in b?.recent(.perShare).flatMap { $0 > 0 ? t.price / $0 : nil } }
        if (pe ?? 0) <= 0, let v = made, v <= 0 {
            s.mark("pe", 100, "No profit to pay for")
            s.mark("pays", 99, "No profit")
        }
        if let e = s.need("Price against profit", pe), e > 0 {
            let said = listed == nil ? from : "Upstox"
            s.fact("Price to earnings", MktReason.x(e), "The price in years of today's profit." + (listed?.sector.map { " Its industry: \(MktReason.x($0))." } ?? ""))
            if let k = listed?.sector, k > 0 {
                let d = (e / k - 1) * 100
                s.mark("price", d, "\(MktReason.x(e)) against \(MktReason.x(k)) years of profit")
                if d >= 20 { s.add(.bad, "price", "It costs \(MktReason.p(d)) more than its industry", "\(MktReason.x(e)) years of profit against \(MktReason.x(k)). It has to do better than the others just to earn that.", said, d >= 60 ? 3 : 2, .some, studies.value) }
                if d <= -20 { s.add(.good, "price", "It costs \(MktReason.p(d)) less than its industry", "\(MktReason.x(e)) years of profit against \(MktReason.x(k)). Check why: a low price often has a reason.", said, 2, .some, studies.value) }
            } else if e >= 40 { s.add(.bad, "price", "It costs \(MktReason.x(e)) years of profit", "Much good news is already paid for. A small disappointment can move the price a lot.", said, e >= 70 ? 3 : 2, .some, studies.value) }
            else if e <= 14 { s.add(.good, "price", "It costs only \(MktReason.x(e)) years of profit", "Cheap against most shares. Check why: buyers may expect the profit to fall.", said, 2, .some, studies.value) }
            if listed?.sector.map({ $0 > 0 }) != true { s.mark("pe", e, "\(MktReason.x(e)) years of profit") }
            let gone = MktReason.pace(gains, 3) ?? profit
            if let g = gone, g <= -50 { s.mark("pays", 99, "Profit fell by half or more") }
            if let g = gone, g > -50 {
                let calm = min(g, 25), span = MktReason.years(pe: e, growth: calm)
                s.mark("pays", Double(span ?? 99), span.map { "\($0) years" } ?? "More than 60 years")
                if let n = span {
                    let at = "If profit kept growing \(MktReason.p(calm)) a year\(g > 25 ? " (it was \(MktReason.p(g)), which rarely lasts)" : ""), it would take \(n) years of profit to add up to today's price."
                    if n >= 20 { s.add(.bad, "pays", "The price asks for more than its past growth", at, said + ", own sum", 2) }
                    else if n <= 11 { s.add(.good, "pays", "Its growth can carry the price", at, said + ", own sum", 2) }
                    s.fact("Years to earn its price back", "\(n)", "At the profit growth of the past years, at most 25% a year.")
                }
            }
            if let y = bond, e > 0 {
                let earns = 100 / e
                s.fact("Profit on the price", MktSay.percent(earns, 1), "What the company earns a year on today's price. \(y.name) pays \(y.text).")
                if earns < y.value - 1.5 { s.add(.mixed, "bond", "A safe bond pays more today", "The company earns \(MktSay.percent(earns, 1)) a year on this price, \(y.name) pays \(y.text). The share only makes sense if the profit grows.", y.source, 1) }
            }
        }
        if let q = b?.recent(.dividend), q > 0, let p = t?.price, p > 0 {
            s.fact("Dividend", MktSay.percent(q / p * 100, 1), "Paid out over a year, on today's price.")
        }
        if m == .us, let n = b?.years(.shares), n.count > 1, let g = MktBooks.grew(n, n.count - 1) {
            s.mark("count", g, MktSay.change(g, 1))
            if g <= -1.5 { s.add(.good, "count", "It buys its own shares back", "\(MktReason.p(g, 1)) fewer than a year before, so each share owns a larger part.", from, 1, .some, studies.count) }
            if g >= 3 { s.add(.bad, "count", "It keeps making new shares", "\(MktReason.p(g, 1)) more than a year before, so each share owns a smaller part.", from, 2, .some, studies.count) }
        }

        func moved(_ w: String...) -> Double? {
            let d = o.filter { x in w.contains { x.name.lowercased().contains($0) } }.compactMap { x in x.before.map { x.part - $0 } }
            return d.isEmpty ? nil : d.reduce(0, +)
        }
        if let d = moved("founders") { s.mark("founders", d, "\(MktSay.change(d, 1)) in a quarter") }
        if let d = moved("abroad", "mutual") { s.mark("big", d, "\(MktSay.change(d, 1)) in a quarter") }
        for w in o {
            guard let was = w.before, abs(w.part - was) >= 0.75 else { continue }
            let up = w.part > was, how = "\(MktSay.percent(was)) to \(MktSay.percent(w.part)) in a quarter, \(w.day)."
            let n = w.name.lowercased()
            if n.contains("founders") { s.add(up ? .good : .bad, "own.\(w.name)", up ? "The founders bought more" : "The founders sold some", how + (up ? " They know it best." : " People sell for many reasons; a sale each quarter means more."), "Upstox", up ? 1 : 2) }
            else if n.contains("abroad") || n.contains("mutual") { s.add(up ? .good : .bad, "own.\(w.name)", "\(w.name) \(up ? "bought more" : "sold some")", how, "Upstox", 1) }
        }
        if let f = o.first(where: { $0.name.lowercased().contains("founders") }) { s.fact("Founders own", MktSay.percent(f.part, 0), "Owners who hold a lot lose with you when it goes wrong.") }

        s.price(i, t, x, prices)

        if let l = last, let a = l.actual, let e = l.expected, e != 0 {
            let g = (a - e) / abs(e) * 100
            s.mark("beat", g, MktSay.change(g, 0))
            if abs(g) >= 3 { s.add(g > 0 ? .good : .bad, "beat", "The last results were \(MktReason.p(g)) \(g > 0 ? "better" : "worse") than expected", "\(MktSay.money(a, m)) a share against \(MktSay.money(e, m)), on \(MktStamp.day(l.day)).", l.source, 1) }
        }
        if let n = next { s.watch.append("Results on \(MktStamp.day(n.day)). The price often jumps that day, up or down.") }
        else { s.watch.append("The next results. Sales and cash say more than the profit in the headline.") }
        if s.bad.contains(where: { ["price", "pays"].contains($0.id) }) { s.watch.append("Growth. At this price, one slow quarter matters more than usual.") }
        if s.bad.contains(where: { ["debt", "cash"].contains($0.id) }) { s.watch.append("Cash and loans in the next accounts.") }
        return s
    }

    fileprivate mutating func price(_ i: MktItem, _ t: MktTraits?, _ x: MktTraits?, _ from: String) {
        let main = x?.item.name ?? "the main index", self_ = x?.item.id == i.id
        if let y = need("One year of prices", t?.year) {
            mark("year", y, MktSay.change(y, 0))
            fact("Past year", MktSay.change(y, 0), self_ || x?.year == nil ? "From close to close." : "\(main) in the same time: \(MktSay.change(x!.year!, 0)).")
            if !self_, let z = x?.year {
                let d = y - z
                mark("ahead", d, "\(MktSay.change(y, 0)) against \(MktSay.change(z, 0))")
                if d >= 10 { add(.good, "ahead", "It did \(MktReason.p(d)) better than \(main)", "\(MktSay.change(y, 0)) against \(MktSay.change(z, 0)) in a year.", from, 2, .some, studies.momentum) }
                if d <= -10 { add(.bad, "ahead", "It did \(MktReason.p(d)) worse than \(main)", "\(MktSay.change(y, 0)) against \(MktSay.change(z, 0)) in a year. Buyers see a problem, or have lost interest.", from, 2, .some, studies.momentum) }
            }
        }
        if let l = t?.long { mark("long", l, MktSay.change(l, 0)) }
        if let f = t?.top { mark("top", f, "\(MktReason.p(f)) under") }
        if let l = t?.long, let f = t?.top {
            fact("Under its year's high", MktSay.percent(f, 0), "0% is the highest price of the past year.")
            if l < -5, f <= -25 { add(.bad, "fall", "The price is still falling", "\(MktReason.p(f)) under its year's high and \(MktReason.p(l)) under its average of 200 days. A cheap price can get cheaper.", from, 2, .weak) }
            else if l > 5, f > -10 { add(.good, "rise", "The price is in a rise", "\(MktReason.p(l)) above its average of 200 days.", from, 1, .weak) }
        }
        if let w = need("Yearly swing", t?.swing) {
            mark("swing", w, MktSay.percent(w, 0))
            fact("Yearly swing", MktSay.percent(w, 0), "How far the price usually moves in a year, up or down.")
            if i.kind == .share, w >= 45 { add(.bad, "swing", "The price is wild", "It swings about \(MktReason.p(w)) a year. A fall by half would not be unusual.", from, 2, .some, studies.calm) }
            else if w <= (i.kind == .share ? 20 : 14) { add(.good, "swing", "The price is calm", "It swings about \(MktReason.p(w)) a year" + (i.kind == .share ? ", little for one share." : "."), from, 1, .some, studies.calm) }
        }
        if let q = t?.rsi {
            if q >= 75 { add(.mixed, "hot", "It rose fast in the last weeks", "RSI is \(Int(q.rounded())). After such a run a pause is common, but strong shares can stay there for long.", from, 1, .weak) }
            if q <= 25 { add(.mixed, "hot", "It fell fast in the last weeks", "RSI is \(Int(q.rounded())). A bounce is common, and so is another fall.", from, 1, .weak) }
        }
    }
}

extension MktItem {
    var fear: Bool { kind == .index && (symbol + name).uppercased().contains("VIX") }
}

enum MktBasket: String, CaseIterable {
    case broad, industry, gold, silver, bonds, cash, abroad, geared, other

    static func of(_ i: MktItem) -> MktBasket {
        let s = i.symbol.uppercased(), n = " " + i.name.lowercased() + " "
        if known[s] != nil { return known[s]! }
        func has(_ w: String...) -> Bool { w.contains { n.contains($0) } }
        if has("2x", "3x", "-1x", "ultra", "leverag", "inverse", " bear ", " bull ") { return .geared }
        if has("gold") && !has("miner", "goldman") { return .gold }
        if has("silver") { return .silver }
        if has("liquid", "overnight", "money market", "t-bill", "1-3 month", "0-3 month") { return .cash }
        if has("bond", "gilt", "treasury", "g-sec", "gsec", "sdl") { return .bonds }
        if i.market == .india, has("nasdaq", "s&p 500", "hang seng", "fang", "msci") { return .abroad }
        if has("bank", "pharma", "health", "auto", "energy", "tech", "infra", "metal", "fmcg", "realty", "semiconductor", "financ", "psu", "consum", "utilit", "nifty it", "defence") { return .industry }
        if has("nifty 50", "nifty 100", "nifty 200", "nifty 500", "sensex", "s&p 500", "total market", "total stock", "russell", "dow 30", "next 50", "midcap", "smallcap", "nasdaq 100") { return .broad }
        return .other
    }
    private static let known: [String: MktBasket] = [
        "SPY": .broad, "VOO": .broad, "IVV": .broad, "VTI": .broad, "QQQ": .broad, "QQQM": .broad, "DIA": .broad, "IWM": .broad, "RSP": .broad, "SCHD": .broad, "VT": .broad,
        "EFA": .broad, "VEA": .broad, "EEM": .broad, "VWO": .broad, "INDA": .broad, "VUG": .broad, "VTV": .broad, "VIG": .broad, "VXUS": .broad,
        "XLE": .industry, "XLF": .industry, "XLK": .industry, "XLV": .industry, "XLI": .industry, "XLP": .industry, "XLU": .industry, "XLY": .industry, "SMH": .industry, "SOXX": .industry, "VNQ": .industry, "IBB": .industry,
        "GLD": .gold, "IAU": .gold, "GLDM": .gold, "SLV": .silver, "TLT": .bonds, "IEF": .bonds, "AGG": .bonds, "BND": .bonds, "LQD": .bonds, "HYG": .bonds, "SHY": .bonds, "BIL": .cash, "SGOV": .cash,
        "TQQQ": .geared, "SQQQ": .geared, "SOXL": .geared, "SOXS": .geared, "SPXL": .geared, "UPRO": .geared, "SPXS": .geared, "TSLL": .geared, "NVDL": .geared,
        "NIFTYBEES": .broad, "JUNIORBEES": .broad, "SETFNIF50": .broad, "MID150BEES": .broad, "SENSEXBEES": .broad,
        "BANKBEES": .industry, "ITBEES": .industry, "PHARMABEES": .industry, "AUTOBEES": .industry, "PSUBNKBEES": .industry, "INFRABEES": .industry, "CPSEETF": .industry,
        "GOLDBEES": .gold, "SETFGOLD": .gold, "GOLDIETF": .gold, "HDFCGOLD": .gold, "SILVERBEES": .silver, "SILVERIETF": .silver, "LIQUIDBEES": .cash, "LIQUIDCASE": .cash, "MON100": .abroad, "MAFANG": .abroad, "MASPTOP50": .abroad,
    ]
    var word: String {
        switch self {
        case .broad: "Many companies"; case .industry: "One industry"; case .gold: "Gold"; case .silver: "Silver"; case .bonds: "Bonds"; case .cash: "Short loans"
        case .abroad: "Shares abroad"; case .geared: "Multiplied daily moves"; case .other: "A basket"
        }
    }
    var says: String {
        switch self {
        case .broad: "Follows a list of many companies, the largest with the most weight."
        case .industry: "Follows the companies of one industry."
        case .gold: "Holds gold and follows its price."
        case .silver: "Holds silver and follows its price. It moves more than gold."
        case .bonds: "Holds loans to governments or companies. Its price falls when rates rise."
        case .cash: "Holds loans of days or weeks. The price hardly moves; it earns about the short rate."
        case .abroad: "Follows shares of another country, so the currency moves it too."
        case .geared: "Multiplies the move of each single day, or turns it around."
        case .other: "What it holds is on the page of the company that runs it."
        }
    }
}

extension MktInsight {
    static func fund(_ i: MktItem, traits t: MktTraits?, index x: MktTraits?, worth w: MktIndexWorth?, beta: MktSums.Beta? = nil, safe: MktRate? = nil, about a: MktFundFacts? = nil, prices: String = "Daily prices") -> MktInsight {
        var s = MktInsight()
        let kind = MktBasket.of(i), fund = i.kind == .fund
        if !i.fear { s.rated = fund ? .fund : .index }
        s.market = i.market
        s.mark("kind", MktGuide.kind(kind), kind.word)
        if kind == .geared { s.lids.append("geared") }
        if kind == .abroad, i.market == .india { s.lids.append("extra") }
        if ![.broad, .industry, .other].contains(kind) { s.skip.insert("worth") }
        if ![.broad, .industry, .other, .abroad].contains(kind) { s.skip.insert("ahead") }
        s.fact("What it is", kind.word, kind.says)
        let how = "How such funds work"
        switch kind {
        case .broad:
            s.add(.good, "kind", "Many companies at once", "One failure hardly matters, and nobody has to pick the winners.", how, 3, .strong, studies.spread)
            s.add(.bad, "drop", "It falls with the whole market", "In 2008 and 2009 such lists lost about half, and it took years to come back. Money needed within a few years is at risk.", how, 1, .strong)
        case .industry:
            s.add(.bad, "kind", "Everything depends on one industry", "If it has a bad decade, nothing else in here makes up for it.", how, 2, .some)
            s.add(.good, "drop", "One industry without picking one company", "A mistake at a single company hurts less than owning that share alone.", how, 1)
        case .gold, .silver:
            s.add(.good, "kind", "It often moves on its own", "It has at times risen when shares fell, so a small part can calm a mix. That does not hold in every fall.", how, 2, .some)
            s.add(.bad, "drop", "It earns nothing by itself", "No profit, no interest. The return is only what the next buyer pays, and there were stretches of over ten years without a gain.", how, 2, .strong)
        case .bonds:
            s.add(.good, "kind", "It pays interest", "The income is fairly steady, and good bonds have often held up when shares fell. In 2022 both fell together.", how, 2, .some)
            s.add(.bad, "drop", "It loses when rates rise", "The longer the loans run, the harder it falls.", how, 2, .strong)
        case .cash:
            s.add(.good, "kind", "The price hardly moves", "Useful for money that waits.", how, 2, .strong)
            s.add(.bad, "drop", "It won't grow much", "It earns about the short rate, which often only just keeps up with prices.", how, 2, .strong)
        case .abroad:
            s.add(.good, "kind", "Companies from outside India", "It doesn't depend on one country, and it gains when the rupee falls.", how, 2, .some)
            s.add(.bad, "drop", "It can cost more than what it holds", "Indian funds may only invest so much abroad. When they are full, buyers pay extra, and that extra can vanish. On 14 October 2026 six such funds cost 5% to 112% more than they held. Compare the price with the fund's value (iNAV) first.", how, 3, .some)
        case .geared:
            s.add(.bad, "kind", "Made for one day, not for keeping", "It resets daily. When the price goes up and down it loses, even if the index ends where it began.", how, 3, .strong)
        case .other: break
        }

        if i.market == .india, !s.skip.contains("worth"), let p = s.need("What its companies cost", w?.pe), let w {
            s.mark("worth", p.below, "Cheaper on \(MktReason.p(p.below)) of the days")
            let since = w.from.isEmpty ? "" : " since \(MktStamp.day(w.from))"
            s.fact("Price to earnings", MktReason.x(p.now), "\(w.index), middle\(since): \(MktReason.x(p.middle)).")
            if p.below >= 80 { s.add(.bad, "worth", "Its companies are dear now", "\(MktReason.x(p.now)) years of profit. It was cheaper on \(MktReason.p(p.below)) of the days\(since).", "NSE", 2, .some, studies.value) }
            else if p.below <= 25 { s.add(.good, "worth", "Its companies cost less than usual", "\(MktReason.x(p.now)) years of profit. It was dearer on \(MktReason.p(100 - p.below)) of the days\(since), a short record.", "NSE", 2, .some, studies.value) }
            else { s.add(.mixed, "worth", "Its companies cost about as usual", "\(MktReason.x(p.now)) years of profit, the middle\(since) is \(MktReason.x(p.middle)).", "NSE", 1, .some) }
            if let y = w.pays {
                s.fact("Dividends of its companies", MktSay.percent(y.now, 1), "A year, on today's prices.")
                if let r = safe { s.add(.mixed, "income", "Not for income", "Its companies pay \(MktSay.percent(y.now, 1)) a year, \(r.name) \(r.text). The rest has to come from growth.", "NSE, \(r.source)", 1) }
            }
        }
        s.price(i, t, x, prices)
        if let b = beta, x?.item.id != i.id, b.count >= 60 {
            let main = x?.item.name ?? "the main index"
            s.mark("own", b.fit, MktSay.percent(b.fit, 0))
            s.fact("Moves with \(main)", MktSay.percent(b.fit, 0), "How much of its daily moves the main index explains.")
            if b.fit <= 25, kind != .geared, kind != .cash { s.add(.good, "own", "It goes its own way", "Only \(MktReason.p(b.fit)) of its moves come from \(main), so it spreads the risk of a mix.", prices, 2, .some) }
            else if b.fit >= 85, kind != .broad, fund { s.add(.mixed, "own", "It moves almost like \(main)", "\(MktReason.p(b.fit)) of its moves are the same, so next to a broad fund it adds little.", prices, 1, .some) }
        }
        if fund {
            let day = a.map { "Fund facts, \(MktStamp.day($0.asof))" } ?? ""
            if let c = s.need("Its yearly cost, on the fund's own page", a?.cost) {
                let ten = (1 - pow(1 - c / 100, 10)) * 100
                s.mark("cost", c, MktSay.percent(c, 2))
                s.fact("Yearly cost", MktSay.percent(c, 2), "Taken out of the fund each year. Over ten years about \(MktReason.p(ten, ten < 10 ? 1 : 0)) of the money.")
                if c <= 0.12 { s.add(.good, "cost", "It costs almost nothing", "\(MktSay.percent(c, 2)) a year. Of all figures about a fund, a low cost has said the most about how it does later.", day, 3, .strong, studies.spread) }
                else if c >= 0.6 { s.add(.bad, "cost", "It is dear to keep", "\(MktSay.percent(c, 2)) a year, about \(MktReason.p(ten, ten < 10 ? 1 : 0)) of the money over ten years. Look for a cheaper fund on the same list.", day, c >= 0.9 ? 3 : 2, .strong, studies.spread) }
            }
            if let g = s.need("How closely it follows its index", a?.gap) {
                s.mark("gap", g, "\(MktSay.percent(g, 2)) behind in a year")
                if g >= 0.6, g > (a?.cost ?? 0) { s.add(.bad, "gap", "It falls behind its own list", "\(MktSay.percent(g, 2)) in a year, more than its cost explains.", day, 1, .some) }
            }
            if let z = a?.size {
                let k = MktGuide.size(z, i.market)
                s.mark("size", k, MktSay.big(z, i.market))
                s.fact("Size", MktSay.big(z, i.market), "All the money in it." + (a?.since.map { " It has run since \($0)." } ?? ""))
                if k < 1.2 { s.add(.bad, "size", "It is a small fund", "\(MktSay.big(z, i.market)). Small ones are harder to sell at a fair price, and more often closed.", day, 2, .some) }
            } else { s.missing.append("Its size"); s.asked += 1 }
            if let p = a?.top10, [.broad, .industry, .abroad, .other].contains(kind) {
                s.mark("ten", p, MktSay.percent(p, 0))
                s.fact("Its ten largest", MktSay.percent(p, 0), a?.holdings.map { "Of its money, out of \($0) holdings." } ?? "Of its money.")
                if p >= 35, kind == .broad { s.add(.bad, "ten", "Ten names carry \(MktReason.p(p)) of it", "It looks spread, but a bad year for its largest companies is a bad year for the fund.", day, 1, .some) }
            }
            s.watch.append("The yearly cost. Between two funds on the same index, the cheaper and larger one is usually the better copy.")
        }
        switch kind {
        case .bonds, .cash: s.watch.append("The central bank's rate.")
        case .gold, .silver: s.watch.append("Interest rates and the dollar. Gold often does well when both fall.")
        case .broad, .industry: s.watch.append("The profits of its largest companies: they carry most of the weight.")
        default: break
        }
        return s
    }
}

extension MktInsight {
    static func issue(_ i: MktIPO, _ sheet: MktSheet?, _ mood: MktMood, banks: MktMood = .init(), view: MktMeasure.View, now: Date, price: Double? = nil) -> MktInsight {
        var s = MktInsight()
        let v = sheet?.values ?? [:], m = i.market, day = view == .day, state = i.now(now), paper = (sheet?.from ?? [:]).isEmpty ? "Prospectus, entered here" : "Prospectus, entered here or read by Claude"
        func add(_ side: MktWhy.Side, _ id: String, _ title: String, _ text: String, _ from: String, _ w: Int = 2) {
            let k = MktMeasure.named(id)
            s.add(side, id, title, text, from, w, k?.proof ?? .open, k?.figure)
        }
        func over(_ a: Double?, _ b: Double?) -> Double? { a.flatMap { a in b.flatMap { $0 > 0 ? a / $0 : nil } } }
        let sales = v["sales"], profit = v["profit"]

        s.rated = day ? .day : .years
        s.market = m
        if i.board.small { s.lids.append("small"); s.skip = ["demand", "qib"] }
        if i.kind == .shell { s.lids.append("shell") }
        else if !day, m == .us, let p = i.price ?? i.low, p < 8 { s.lids.append("cheap") }
        if v["flags"].map({ $0 > 0 }) == true { s.lids.append("flags") }
        if banks.count >= MktMood.enough, let u = banks.under { s.mark("banks", u, "\(MktReason.p(u)) of \(banks.priced)") }
        let near = v["pe"].flatMap { p in v["peers"].flatMap { q in p > 0 && q > 0 ? (p / q - 1) * 100 : nil } }
        if let d = near { s.mark("pe", d, "\(MktReason.x(v["pe"]!)) against \(MktReason.x(v["peers"]!)) years of profit") }

        if i.kind == .shell { add(.bad, "shell", "There is no business yet", "A shell that will buy some company later. You pay for a promise, and the costs come off first.", i.source, 3) }
        if v["flags"].map({ $0 > 0 }) == true { add(.bad, "flags", "There is something to read first", sheet?.notes["flagged"] ?? "The auditor, a related party or a court case. The prospectus has the details.", paper, 3) }

        if day {
            let early = state == .upcoming || state == .filed
            if m == .india, !i.board.small {
                if let d = early ? i.demand : s.need("Total subscription", i.demand) {
                    s.fact("Subscription", MktSay.times(d), "Shares asked for, for each one on offer.")
                    if !early, state != .open || d >= 5 { s.mark("demand", d, MktSay.times(d)) }
                    if d >= 100 { add(.good, "demand", "Very many people want it", "\(MktSay.times(d)) the shares on offer. It also means that most small bids get nothing.", i.source, 3) }
                    else if d >= 10 { add(.good, "demand", "Demand is strong", "\(MktSay.times(d)) the shares on offer.", i.source, 3) }
                    else if d >= 5 { add(.good, "demand", "Demand is fair", "\(MktSay.times(d)) the shares on offer.", i.source, 1) }
                    else if state == .open { add(.mixed, "demand", "Demand is thin so far", "\(MktSay.times(d)) the shares on offer. Big funds usually bid on the last day.", i.source, 1) }
                    else { add(.bad, "demand", d < 1 ? "Fewer bids than shares" : "Demand was thin", "\(MktSay.times(d)) the shares on offer.", i.source, 3) }
                }
                if let q = early ? v["qib"] : s.need("Bids of the big funds", v["qib"]) {
                    if !early, state != .open || q >= 5 { s.mark("qib", q, MktSay.times(q)) }
                    if q >= 20 { add(.good, "qib", "Big funds bid \(MktSay.times(q)) their part", "They do their own research before they bid.", paper) }
                    else if q < 2, state != .open { add(.bad, "qib", "Big funds held back", "\(MktSay.times(q)) their part. They had the time and the people to look closely.", paper, 3) }
                    if let n = v["nii"], n > 30, q < 10 { add(.bad, "nii", "The rush comes from borrowed money", "Large personal bids are \(MktSay.times(n)), big funds only \(MktSay.times(q)). That group often sells on day one.", paper) }
                }
                if let r = v["retail"], r > 1.5 { s.fact("Chance of a lot", "About 1 in \(MktReason.x(r))", "At \(MktSay.times(r)) retail bids, if most people ask for one lot.") }
            }
            if m == .us, i.kind != .shell, let r = early ? i.revision : s.need("Price against the range", i.revision) {
                s.mark("against", r, r == 0 ? "Inside the range" : MktSay.change(r, 0))
                if r > 0 { add(.good, "against", "The banks raised the price", "\(MktReason.p(r)) above the first range, because big investors wanted more.", i.source, 3) }
                else if r < 0 { add(.bad, "against", "The banks had to cut the price", "\(MktReason.p(r)) below the first range. Big investors did not want it for more.", i.source, 3) }
                else { add(.mixed, "against", "Priced as planned", "Inside the first range.", i.source, 1) }
            }
            if let g = s.need("How the last issues did", mood.count >= MktMood.enough ? mood.gain : nil) {
                s.mark("mood", g, MktSay.change(g, 0))
                if let u = mood.under { s.mark("under", u, MktSay.percent(u, 0)) }
                s.fact("The last \(mood.count) issues", MktSay.change(g, 0), "Average first day." + (mood.under.map { " \(MktReason.p($0)) of them are below their price now." } ?? ""))
                if g >= 12 { add(.good, "mood", "New issues do well at the moment", "The last \(mood.count) rose \(MktReason.p(g)) on average on the first day.", "This app's list") }
                else if g <= 2 { add(.bad, "mood", "New issues do badly at the moment", "The last \(mood.count) made \(MktSay.change(g, 0)) on average on the first day.", "This app's list") }
            }
            if i.board.small {
                add(.bad, "size", "A small-company board", "Fewer checks, few buyers and sellers, and a smallest bid of \(i.ticket.map { MktSay.money($0, m, whole: true) } ?? "over ₹2 lakh"). It can be hard to get out.", i.source, 3)
            }
            if m == .us, let p = over(i.offered, i.shares) {
                s.mark("float", p * 100, MktSay.percent(p * 100, 0))
                if p <= 0.1 { add(.good, "float", "Few shares are sold", "\(MktSay.percent(p * 100)) of the company. That can lift the first day, and weigh on the price when more shares come.", i.source, 1) }
                if p > 0.4 { add(.mixed, "float", "Many shares are sold", "\(MktSay.percent(p * 100)) of the company, so scarcity won't lift the price.", i.source, 1) }
            }
            if let g = v["general"] { s.mark("use", g, MktSay.percent(g, 0)) }
            if let g = v["general"], g >= 25 { add(.bad, "use", "The plan for the money is vague", "\(MktReason.p(g)) is for general purposes.", paper, 1) }
        } else if i.kind != .shell {
            if let p = s.need("Profit of the last year", profit) {
                let part = over(p, sales).map { $0 * 100 }
                if let k = part ?? (p <= 0 ? -50 : nil) { s.mark("margin", k, p <= 0 ? "A loss" : MktSay.percent(k, 0)) }
                if p <= 0 { s.mark("pe", 100, "No profit to pay for") }
                s.fact("Profit", MktSay.big(p, m), part.map { p > 0 ? "\(MktSay.percent($0)) of its sales, last full year." : "A loss, last full year." } ?? "Last full year.")
                if p <= 0 { add(.bad, "margin", "It loses money", "\(MktSay.big(p, m)) in the last full year. The new money may only pay for more of that.", paper, 3) }
                else if let k = part, k >= 12 { add(.good, "margin", "It keeps \(MktReason.p(k)) of its sales", "The business earns money before the new money comes in.", paper) }
                else { add(.good, "margin", "It earns money", part.map { "\(MktSay.percent($0)) of its sales, a thin margin." } ?? "\(MktSay.big(p, m)) in the last full year.", paper, 1) }
            }
            if let x = s.need("Sales of the last year", sales) {
                s.fact("Sales", MktSay.big(x, m), "Last full year.")
                if x > 0 { s.mark("sales", log10(x / 1e6), MktSay.big(x, m)) }
                if m == .us, x < 100e6 { add(.bad, "sales", "Still a small business", "Sales of \(MktSay.big(x, m)). Few companies this size make up for the risk.", paper, 3) }
                else if m == .us { add(.good, "sales", "Real sales", "\(MktSay.big(x, m)) in the last full year.", paper, 1) }
            }
            if let g = s.need("Sales growth", over(sales, v["salesBefore"]).map { ($0 - 1) * 100 }) {
                s.fact("Sales growth", MktSay.change(g, 0), "Last full year against the year before.")
                s.mark("growth", g, MktSay.change(g, 0))
                if g >= 20 { add(.good, "growth", "Sales grew \(MktReason.p(g))", "In one year. Look at three: the year before an issue often looks best.", paper, 1) }
                if g < 0 { add(.bad, "growth", "Sales are shrinking", "\(MktSay.change(g, 0)) in the last full year, just before the issue.", paper, 3) }
            }
            if let p = s.need("Price against similar companies", v["pe"]) {
                if let q = v["peers"], q > 0, p > 0 {
                    let d = (p / q - 1) * 100
                    s.fact("Price to earnings", MktReason.x(p), "Similar companies: \(MktReason.x(q)). The company chose them itself.")
                    if d >= 15 { add(.bad, "pe", "It costs \(MktReason.p(d)) more than similar companies", "\(MktReason.x(p)) years of profit against \(MktReason.x(q)). You can buy those on any day, without a draw.", paper, d >= 50 ? 3 : 2) }
                    else if d <= -15 { add(.good, "pe", "It costs \(MktReason.p(d)) less than similar companies", "\(MktReason.x(p)) years of profit against \(MktReason.x(q)). Some room is left for buyers.", paper) }
                    else { add(.mixed, "pe", "Priced like similar companies", "\(MktReason.x(p)) years of profit against \(MktReason.x(q)). No discount for the risk of a new name.", paper, 1) }
                } else if p > 0 { s.fact("Price to earnings", MktReason.x(p), "The price in years of last year's profit.") }
            }
            if let c = MktFacts.value(i, sheet), let k = over(c, sales) {
                s.mark("ps", k, "\(MktSay.times(k)) its sales")
                s.fact("Price to sales", MktSay.times(k), "Market value \(MktSay.big(c, m)).")
                let big = m == .us && (sales ?? 0) >= 100e6
                if k >= (big ? 40 : 20) { add(.bad, "ps", "The price needs years of perfect growth", "\(MktSay.times(k)) its yearly sales.", paper, 3) }
                else if big, k < 5 { add(.good, "ps", "The price is modest against its sales", "\(MktSay.times(k)) its yearly sales.", paper, 1) }
            }
            if let c = s.need("Cash from the business", v["cashflow"]), let p = profit {
                if c < 0 { s.mark("cash", 0, "Cash goes out") }
                else if p > 0 { s.mark("cash", c / p * 100, MktSay.percent(c / p * 100, 0)) }
                else { s.mark("cash", 70, "Cash comes in despite the loss") }
                if c < 0, p <= 0 { s.lids.append("burn") }
                if c < 0 { add(.bad, "cash", p > 0 ? "It shows a profit but loses cash" : "It burns cash", "\(MktSay.big(c, m)) from its business in the last full year.", paper, 3) }
                else if p > 0, c / p < 0.5 { add(.bad, "cash", "Much of the profit is not cash", "Only \(MktReason.p(c / p * 100)) of it came in as money.", paper) }
                else if p > 0, c / p >= 0.8 { add(.good, "cash", "The profit is there in cash", "\(MktReason.p(c / p * 100)) of it came in as money.", paper) }
            }
            if let e = v["equity"], let d = s.need("Debt", v["debt"]) {
                if e <= 0 { s.lids.append("hole") }
                s.mark("debt", e > 0 ? d / e : 99, e > 0 ? "\(MktReason.x(d / e)) for every 1" : "Owes more than it owns")
                if e <= 0 { add(.bad, "debt", "It owes more than it owns", "The new money first has to fill that hole.", paper, 3) }
                else if d / e >= 1.5 { add(.bad, "debt", "It owes a lot", "Loans are \(MktReason.x(d / e)) times the owners' money. Check how much of the new money pays them back.", paper) }
                else if d / e <= 0.4 { add(.good, "debt", "It has little debt", "Loans are \(MktReason.x(d / e)) times the owners' money.", paper, 1) }
            } else if v["equity"] == nil { _ = s.need("Debt", nil as Double?) }
            if let f = s.need("Who gets the money", v["fresh"]) {
                s.mark("fresh", f, MktSay.percent(f, 0))
                s.fact("New money", MktReason.p(f), "This part goes to the company, the rest to owners who sell.")
                if f <= 10 { add(.bad, "fresh", "The money goes to owners who sell", "\(f < 1 ? "None" : "Only \(MktReason.p(f))") of it goes to the company. Ask why they leave at this price.", paper, 1) }
                if f >= 75 { add(.good, "fresh", "The money goes to the company", "\(MktReason.p(f)) is for the business, not for owners who leave.", paper, 1) }
            }
            if m == .india {
                if let a = v["ownAfter"] {
                    s.mark("stay", a, MktSay.percent(a, 0))
                    if let b = v["ownBefore"], b - a >= 20 { add(.bad, "owners", "The founders let go of a lot", "From \(MktReason.p(b)) to \(MktReason.p(a)).", paper) }
                    else if a >= 55 { add(.good, "owners", "The founders keep \(MktReason.p(a))", "They lose with you if it goes wrong.", paper, 1) }
                }
                if let p = v["pledge"] { s.mark("pledge", p, p > 0 ? MktSay.percent(p, 0) : "None") }
                if let p = v["pledge"], p > 0 { add(.bad, "pledge", "The founders borrowed against their shares", "\(MktSay.percent(p)) is pledged. If the price falls, the lender may sell them.", paper) }
            } else {
                if let b = v["backed"] { s.mark("backed", b > 0 ? 1 : 0, b > 0 ? "Yes" : "No") }
                if let b = v["backed"], b <= 0 { add(.bad, "backed", "No experienced investor is on board", "No venture or private equity firm owns a part.", paper, 1) }
                if v["dual"].map({ $0 > 0 }) == true { add(.mixed, "dual", "You get little say", "Some owners hold shares with more votes.", paper, 1) }
            }
            if let y = v["founded"], let e = (i.lists ?? i.opens ?? i.files).flatMap({ Double($0.prefix(4)) }), e >= y {
                s.mark("age", e - y, "\(Int(e - y)) years")
                if e - y >= 12 { add(.good, "age", "It has been around for \(Int(e - y)) years", "There is a record that can be checked.", paper, 1) }
                if e - y < 5 { add(.bad, "age", "It is only \(Int(e - y)) years old", "It hasn't been through a bad time yet.", paper, 1) }
            }
            if banks.count >= MktMood.enough, let u = banks.under {
                if u >= 60 { add(.bad, "banks", "Its bankers' earlier issues did badly", "\(MktReason.p(u)) of \(banks.priced) are below their issue price now.", "This app's list") }
                if u <= 30 { add(.good, "banks", "Its bankers' earlier issues held up", "Only \(MktReason.p(u)) of \(banks.priced) are below their issue price now.", "This app's list", 1) }
            }
            if mood.count >= MktMood.enough, let g = mood.gain { s.mark("mood", g, "First days \(MktSay.change(g, 0))") }
            if mood.count >= MktMood.enough, let g = mood.gain, g >= 30 { add(.bad, "mood", "It lists in a hot market", "The last \(mood.count) rose \(MktReason.p(g)) on day one. Busy times also bring weak companies.", "This app's list", 1) }
            if m == .us, state == .listed, let g = i.dayGain, g < 0 { add(.bad, "first", "It fell on its first day", "\(MktSay.change(g, 0)). As a group, such issues did worse later too.", i.source, 1) }
        }

        if let g = i.since(price) { s.fact("Since the issue price", MktSay.change(g, 0), "Now \(MktSay.money(price!, m)), issued at \(MktSay.money(i.issue ?? 0, m)).") }
        if let z = i.size { s.fact("Size of the issue", MktSay.big(z, m), i.board.small ? "On a small-company board." : i.board.word) }

        let today = MktClock.key(now, m)
        for d in i.days() where d.day >= today && s.watch.count < 2 {
            let on = MktStamp.day(d.day)
            switch d.name {
            case "Closes": s.watch.append("\(on), the last day of bids. The figure of the big funds that evening says the most.")
            case "Listing", "First day of trading": s.watch.append("\(on), \(d.guess ? "the expected" : "the") first day of trading.")
            case let n where n.contains("anchor"): s.watch.append("\(on): big early buyers may sell. The price often feels it.")
            case let n where n.contains("owners"): s.watch.append("Around \(on), early owners may sell.")
            default: continue
            }
        }
        if !day { s.watch.append("The first results after the listing: do sales still grow without the show for buyers?") }
        return s
    }
}
