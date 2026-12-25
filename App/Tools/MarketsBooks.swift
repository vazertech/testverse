import Foundation

enum MktBookLine: String, Codable, CaseIterable, Identifiable {
    case sales, running, profit, cashIn, spent, assets, equity, debt, cash, perShare, dividend, shares
    var id: String { rawValue }

    enum Group: String, CaseIterable { case earned = "Earned", cash = "Cash", owned = "Owned and owed", share = "Per share" }
    var group: Group {
        switch self {
        case .sales, .running, .profit: return .earned
        case .cashIn, .spent: return .cash
        case .assets, .equity, .debt, .cash: return .owned
        case .perShare, .dividend, .shares: return .share
        }
    }
    var still: Bool { [.assets, .equity, .debt, .cash, .shares].contains(self) }
    var each: Bool { self == .perShare || self == .dividend }
    var name: String {
        switch self {
        case .sales: return "Sales"
        case .running: return "Profit from running the business"
        case .profit: return "Profit"
        case .cashIn: return "Cash from the business"
        case .spent: return "Spent on equipment"
        case .assets: return "Everything it owns"
        case .equity: return "Owners' part"
        case .debt: return "Long loans"
        case .cash: return "Cash in hand"
        case .perShare: return "Profit per share"
        case .dividend: return "Dividend per share"
        case .shares: return "Number of shares"
        }
    }
    var why: String {
        switch self {
        case .sales: return "All money from customers before any cost. The first line of the accounts, and the hardest one to dress up."
        case .running: return "Sales less the costs of the business itself, before interest and tax. It shows whether the work pays, apart from loans and one-off items."
        case .profit: return "What is left for the owners after every cost, interest and tax. One sale of a building or a fine can move it a lot, so look at several years."
        case .cashIn: return "Cash the business really brought in. When profit grows for years and this does not, people look closer."
        case .spent: return "Money put into buildings, machines and computers. Taken off the line above, it leaves the free cash."
        case .assets: return "The value in the books of everything the company has. Banks are large here because loans to customers count."
        case .equity: return "What would be left for the owners after all debts, at book value. Buying back shares makes it smaller, sometimes below zero."
        case .debt: return "Loans that run longer than a year. Set it beside the cash and the yearly profit to see how heavy it is."
        case .cash: return "Money it can use at once. Short investments are often counted elsewhere, so a rich company can look poorer here."
        case .perShare: return "Profit divided by the number of shares, counting shares that may still be made. The figure most headlines quote."
        case .dividend: return "Cash paid to owners for each share in the period."
        case .shares: return "How many pieces the company is cut into. Fewer over time means it bought shares back; more means owners were watered down."
        }
    }
    var used: String {
        switch self {
        case .sales, .profit, .perShare: return "Very widely. Reported every quarter and compared with a year before."
        case .running, .cashIn, .debt: return "Widely, mostly by people who read the accounts themselves."
        case .spent, .equity, .cash: return "Often, as a part of other figures."
        case .assets: return "Mostly for banks and insurers."
        case .dividend, .shares: return "Often, by long-term owners."
        }
    }
}

struct MktBookPoint: Codable, Equatable, Identifiable {
    var end: String
    var value: Double
    var days: Int
    var filed: String?
    var id: String { end }
}

struct MktBooks: Codable, Equatable {
    var item: String
    var source: String
    var years: [String: [MktBookPoint]] = [:]
    var quarters: [String: [MktBookPoint]] = [:]
    var read: Date?

    func years(_ l: MktBookLine) -> [MktBookPoint] { years[l.rawValue] ?? [] }
    func quarters(_ l: MktBookLine) -> [MktBookPoint] { quarters[l.rawValue] ?? [] }
    var lines: [MktBookLine] { MktBookLine.allCases.filter { !years($0).isEmpty || !quarters($0).isEmpty } }
    var isEmpty: Bool { lines.isEmpty }
    var filed: String? { (Array(years.values) + Array(quarters.values)).flatMap { $0 }.compactMap(\.filed).max() }

    func recent(_ l: MktBookLine) -> Double? {
        if l.still { return [quarters(l).last, years(l).last].compactMap { $0 }.max { $0.end < $1.end }?.value }
        let q = quarters(l).suffix(4)
        if q.count == 4, let a = q.first, let z = q.last, let from = MktSums.number(a.end), let to = MktSums.number(z.end), (255...290).contains(to - from) {
            if let y = years(l).last, y.end >= z.end { return y.value }
            return q.reduce(0) { $0 + $1.value }
        }
        return years(l).last?.value
    }
    var free: Double? {
        guard let a = recent(.cashIn) else { return nil }
        return a - (recent(.spent) ?? 0)
    }
    static func grew(_ p: [MktBookPoint], _ n: Int) -> Double? {
        guard p.indices.contains(n), let at = MktSums.number(p[n].end) else { return nil }
        for o in p[..<n].reversed() {
            guard let was = MktSums.number(o.end) else { continue }
            if (350...380).contains(at - was) { return o.value > 0 ? (p[n].value / o.value - 1) * 100 : nil }
        }
        return nil
    }
    func ratio(_ a: MktBookLine, _ b: MktBookLine) -> Double? {
        guard let x = recent(a), let y = recent(b), y > 0 else { return nil }
        return x / y * 100
    }
}

enum MktSEC {
    static func tags(_ l: MktBookLine) -> [String] {
        switch l {
        case .sales: return ["RevenueFromContractWithCustomerExcludingAssessedTax", "Revenues", "RevenuesNetOfInterestExpense", "RevenueFromContractWithCustomerIncludingAssessedTax"]
        case .running: return ["OperatingIncomeLoss"]
        case .profit: return ["NetIncomeLoss", "ProfitLoss"]
        case .cashIn: return ["NetCashProvidedByUsedInOperatingActivities"]
        case .spent: return ["PaymentsToAcquirePropertyPlantAndEquipment", "PaymentsToAcquireProductiveAssets"]
        case .assets: return ["Assets"]
        case .equity: return ["StockholdersEquity", "StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest"]
        case .debt: return ["LongTermDebtNoncurrent", "LongTermDebt", "LongTermDebtAndCapitalLeaseObligations"]
        case .cash: return ["CashAndCashEquivalentsAtCarryingValue", "CashAndDueFromBanks", "CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents"]
        case .perShare: return ["EarningsPerShareDiluted"]
        case .dividend: return ["CommonStockDividendsPerShareDeclared", "CommonStockDividendsPerShareCashPaid"]
        case .shares: return ["WeightedAverageNumberOfDilutedSharesOutstanding", "CommonStockSharesOutstanding"]
        }
    }
    static func ask(_ cik: Int, _ tag: String) -> MktAsk? {
        MktAsk(.secData, "/api/xbrl/companyconcept/CIK" + String(format: "%010d", cik) + "/us-gaap/\(tag).json")
    }

    struct Fact: Equatable { var start: String?; var end: String; var value: Double; var filed: String }

    static func facts(_ d: Data) -> [Fact] {
        guard let j = MktRead.json(d), let units = j["units"] as? [String: Any] else { return [] }
        let want = ["USD", "USD/shares", "shares"]
        guard let rows = want.compactMap({ units[$0] as? [[String: Any]] }).first else { return [] }
        var out: [Fact] = []
        for r in rows {
            guard let end = MktRead.str(r["end"]), let v = MktRead.num(r["val"]), let f = MktRead.str(r["filed"]), MktSums.number(end) != nil else { continue }
            out.append(Fact(start: MktRead.str(r["start"]), end: end, value: v, filed: f))
        }
        return out
    }

    static func sort(_ all: [Fact], _ l: MktBookLine) -> (years: [MktBookPoint], quarters: [MktBookPoint]) {
        if l.still && l != .shares || all.allSatisfy({ $0.start == nil }) { return still(all) }
        struct Span: Hashable { let from: Int, to: Int }
        var best: [Span: Fact] = [:]
        for f in all {
            guard let s = f.start.flatMap(MktSums.number), let e = MktSums.number(f.end), e > s else { continue }
            let k = Span(from: s, to: e)
            if let b = best[k], b.filed >= f.filed { continue }
            best[k] = f
        }
        var years: [Int: MktBookPoint] = [:], quarters: [Int: MktBookPoint] = [:]
        for (k, f) in best {
            let n = k.to - k.from + 1
            if (350...380).contains(n) { years[k.to] = MktBookPoint(end: f.end, value: f.value, days: n, filed: f.filed) }
            if (80...100).contains(n) { quarters[k.to] = MktBookPoint(end: f.end, value: f.value, days: n, filed: f.filed) }
        }
        if !l.each && l != .shares {
            for (_, run) in Dictionary(grouping: best, by: { $0.key.from }) {
                let r = run.sorted { $0.key.to < $1.key.to }
                for n in r.indices.dropFirst() {
                    let a = r[n - 1], b = r[n], days = b.key.to - a.key.to
                    if (80...100).contains(days), quarters[b.key.to] == nil {
                        quarters[b.key.to] = MktBookPoint(end: b.value.end, value: b.value.value - a.value.value, days: days, filed: b.value.filed)
                    }
                }
            }
        }
        return (years.sorted { $0.key < $1.key }.map(\.value), quarters.sorted { $0.key < $1.key }.map(\.value))
    }

    private static func still(_ all: [Fact]) -> (years: [MktBookPoint], quarters: [MktBookPoint]) {
        var best: [Int: Fact] = [:]
        for f in all { if let e = MktSums.number(f.end) { if let b = best[e], b.filed >= f.filed { continue }; best[e] = f } }
        let q = best.sorted { $0.key < $1.key }
        let points = q.map { MktBookPoint(end: $0.value.end, value: $0.value.value, days: 0, filed: $0.value.filed) }
        guard let last = q.last?.key else { return ([], []) }
        var years: [MktBookPoint] = []
        for (n, x) in q.enumerated() {
            let gap = last - x.key, off = gap % 365
            if gap == 0 || (gap >= 350 && (off <= 12 || off >= 353)) { years.append(points[n]) }
        }
        return (years, points)
    }

    static func better(_ a: [Fact], _ b: [Fact]) -> [Fact] {
        (b.map(\.end).max() ?? "") > (a.map(\.end).max() ?? "") ? b : a
    }
    static func fresh(_ f: [Fact], _ now: Date) -> Bool {
        guard let e = f.map(\.end).max().flatMap(MktSums.number), let n = MktSums.number(MktClock.key(now, .us)) else { return false }
        return n - e < 220
    }
}

struct MktOwner: Codable, Equatable, Identifiable {
    var name: String
    var part: Double
    var before: Double?
    var day: String
    var id: String { name }
}

extension MktUpstox {
    static func statement(_ isin: String, _ what: String, quarterly: Bool = false) -> MktAsk? {
        var q = [("type", "consolidated")]
        if what == "income-statement" { q.append(("time_period", quarterly ? "quarterly" : "yearly")) }
        if !quarterly { q.append(("fs", "true")) }
        return MktAsk(.upstox, "/v2/fundamentals/\(isin)/\(what)", q)
    }
    static func owners(_ isin: String) -> MktAsk? { MktAsk(.upstox, "/v2/fundamentals/\(isin)/share-holdings") }

    static func ended(_ s: String?) -> String? {
        let p = (s ?? "").split(separator: " ")
        guard p.count == 2, let y = Int(p[1]), (1990...2100).contains(y),
              let m = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"].firstIndex(of: p[0].lowercased().prefix(3).description) else { return nil }
        let leap = y % 4 == 0 && (y % 100 != 0 || y % 400 == 0)
        let last = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m]
        return String(format: "%04d-%02d-%02d", y, m + 1, last)
    }
    private static func points(_ v: Any?, _ key: String = "value", days: Int, times: Double) -> [MktBookPoint] {
        var out: [MktBookPoint] = []
        for h in v as? [[String: Any]] ?? [] {
            guard let end = ended(MktRead.str(h["period"])), let x = MktRead.num(h[key]) else { continue }
            out.append(MktBookPoint(end: end, value: x * times, days: days, filed: nil))
        }
        return out.sorted { $0.end < $1.end }
    }
    private static func full(_ d: [String: Any], _ name: String) -> Any? {
        (d["full_statement"] as? [[String: Any]])?.first { (MktRead.str($0["particular"]) ?? "").lowercased() == name.lowercased() }?["history"]
    }
    static func books(_ d: Data, into b: inout MktBooks) {
        guard let j = MktRead.json(d), let x = j["data"] as? [String: Any], (MktRead.str(x["units_in"]) ?? "crore").lowercased() == "crore" else { return }
        let crore = 1e7, quarter = MktRead.str(x["time_period"]) == "quarterly"
        func put(_ l: MktBookLine, _ p: [MktBookPoint]) {
            guard !p.isEmpty else { return }
            if quarter { b.quarters[l.rawValue] = p } else { b.years[l.rawValue] = p }
        }
        for c in x["income_statement"] as? [[String: Any]] ?? [] {
            let l: MktBookLine? = ["revenue": .sales, "operating_profit": .running, "net_profit": .profit][MktRead.str(c["category"]) ?? ""]
            if let l { put(l, points(c["history"], days: quarter ? 91 : 365, times: crore)) }
        }
        if !quarter, x["income_statement"] != nil { put(.perShare, points(full(x, "EPS - Diluted"), days: 365, times: 1)) }
        for c in x["cash_flow"] as? [[String: Any]] ?? [] where MktRead.str(c["category"]) == "operating" { put(.cashIn, points(c["history"], days: 365, times: crore)) }
        if x["cash_flow"] != nil { put(.cash, points(full(x, "Cash (End of the year)"), days: 0, times: crore)) }
        if let h = x["history"] {
            let has = points(h, "total_asset", days: 0, times: crore), owes = points(h, "total_liability", days: 0, times: crore)
            put(.assets, has)
            var own: [MktBookPoint] = []
            for a in has { if let o = owes.first(where: { $0.end == a.end }) { own.append(MktBookPoint(end: a.end, value: a.value - o.value, days: 0, filed: nil)) } }
            put(.equity, own)
        }
    }
    static func owners(_ d: Data) -> [MktOwner] {
        let names = ["promoters": "Founders and their group", "fii": "Funds from abroad", "mutual_funds": "Mutual funds", "other_dii": "Other Indian institutions", "retail_and_other": "The public and others"]
        var out: [MktOwner] = []
        for c in MktRead.json(d)?["data"] as? [[String: Any]] ?? [] {
            guard let k = MktRead.str(c["category"]) else { continue }
            var h: [(end: String, says: String, value: Double)] = []
            for x in c["history"] as? [[String: Any]] ?? [] { if let s = MktRead.str(x["period"]), let e = ended(s), let v = MktRead.num(x["value"]) { h.append((e, s, v)) } }
            h.sort { $0.end > $1.end }
            if let n = h.first { out.append(MktOwner(name: names[k] ?? k.replacingOccurrences(of: "_", with: " ").capitalized, part: n.value, before: h.count > 1 ? h[1].value : nil, day: n.says)) }
        }
        return out.sorted { $0.part > $1.part }
    }
}

extension MktBooks {
    static func made(_ i: MktItem, _ now: Date) -> MktBooks {
        var seed: UInt64 = 7
        for u in i.symbol.unicodeScalars { seed = seed &* 31 &+ UInt64(u.value) }
        func roll() -> Double { seed = seed &* 6364136223846793005 &+ 1442695040888963407; return Double(seed >> 40) / Double(1 << 24) }
        let size = (i.market == .india ? 4e11 : 3e10) * (0.6 + roll()), margin = 0.10 + roll() * 0.14, up = 1.01 + roll() * 0.03, count = size / (i.market == .india ? 220 : 24)
        var b = MktBooks(item: i.id, source: "Made up")
        let today = MktClock.key(now, i.market), year = Int(today.prefix(4)) ?? 2026
        var ends: [String] = []
        for y in (year - 7)...year { for e in ["03-31", "06-30", "09-30", "12-31"] where "\(y)-\(e)" < today { ends.append("\(y)-\(e)") } }
        ends = Array(ends.suffix(28))
        while let l = ends.last, !l.hasSuffix("09-30") { ends.removeLast() }
        var sales = size
        func add(_ l: MktBookLine, _ end: String, _ v: Double) { b.quarters[l.rawValue, default: []].append(MktBookPoint(end: end, value: v, days: l.still ? 0 : 91, filed: nil)) }
        for (n, e) in ends.enumerated() {
            sales *= up * (0.97 + roll() * 0.06)
            let profit = sales * margin * (0.85 + roll() * 0.3), many = count * pow(0.996, Double(n))
            add(.sales, e, sales); add(.running, e, profit * 1.3); add(.profit, e, profit); add(.cashIn, e, profit * (1 + roll() * 0.4)); add(.spent, e, sales * 0.05)
            add(.assets, e, sales * 7); add(.equity, e, sales * 3); add(.debt, e, sales * 1.4); add(.cash, e, sales * (0.6 + roll() * 0.3))
            add(.perShare, e, profit / many); add(.dividend, e, profit * 0.25 / many); add(.shares, e, many)
        }
        let close = i.market == .india ? "03-31" : "12-31"
        for l in MktBookLine.allCases {
            let q = b.quarters(l)
            for n in q.indices where n >= 3 && q[n].end.hasSuffix(close) {
                let v: Double = l.still ? q[n].value : q[(n - 3)...n].reduce(0) { $0 + $1.value }
                b.years[l.rawValue, default: []].append(MktBookPoint(end: q[n].end, value: v, days: l.still ? 0 : 365, filed: nil))
            }
        }
        b.read = now
        return b
    }
    static let owners: [MktOwner] = [
        MktOwner(name: "Founders and their group", part: 49.8, before: 50.1, day: "Sep 2026"), MktOwner(name: "Funds from abroad", part: 19.6, before: 20.4, day: "Sep 2026"),
        MktOwner(name: "Mutual funds", part: 10.9, before: 10.1, day: "Sep 2026"), MktOwner(name: "The public and others", part: 10.4, before: 10.3, day: "Sep 2026"),
        MktOwner(name: "Other Indian institutions", part: 9.3, before: 9.1, day: "Sep 2026")]
}

extension MktBooks {
    var count: Double? {
        if let n = recent(.shares), n > 0 { return n }
        guard let p = years(.profit).last, let e = years(.perShare).last, p.end == e.end, e.value != 0, p.value / e.value > 0 else { return nil }
        return p.value / e.value
    }
    func guess() -> (guess: MktGuess, missing: [String])? {
        guard let f = free, let n = count else { return nil }
        var g = MktGuess(), gone: [String] = []
        g.cash = f; g.shares = n; g.debt = (recent(.debt) ?? 0) - (recent(.cash) ?? 0)
        if recent(.spent) == nil { gone.append("the spending on equipment, so the cash is too high") }
        if recent(.debt) == nil { gone.append("the long loans, so the debt is too low") }
        if recent(.cash) == nil { gone.append("the cash it holds, so the debt is too high") }
        return (g, gone)
    }
}
