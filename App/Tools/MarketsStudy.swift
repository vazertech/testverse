import Foundation

enum MktTool: String, Codable, CaseIterable, Identifiable {
    case share, compare, past, swings, beta, together, months, drops, accounts, worth
    case chain, ideas, crowd
    case map, movers, screen, impact, calendar, news, results, issues, companies
    case curve, money, bond, rates
    case mix, alerts, rules

    enum Group: String, CaseIterable, Identifiable {
        case shares = "Shares", options = "Options", market = "Market", rates = "Rates", mine = "Mine"
        var id: String { rawValue }
    }
    enum Needs { case nothing, one, many }

    var id: String { rawValue }
    var group: Group {
        switch self {
        case .share, .compare, .past, .swings, .beta, .together, .months, .drops, .accounts, .worth: .shares
        case .chain, .ideas, .crowd: .options
        case .map, .movers, .screen, .impact, .calendar, .news, .results, .issues, .companies: .market
        case .curve, .money, .bond, .rates: .rates
        case .mix, .alerts, .rules: .mine
        }
    }
    var needs: Needs {
        switch self {
        case .share, .past, .swings, .beta, .months, .drops, .accounts, .worth, .chain, .ideas, .crowd: .one
        case .compare, .together, .mix: .many
        default: .nothing
        }
    }
    var known: Bool { [.share, .news, .results, .issues, .companies, .rates, .rules].contains(self) }

    var name: String {
        switch self {
        case .share: "Price and chart"; case .compare: "Compare"; case .past: "Past prices"; case .swings: "How much it swings"
        case .beta: "Moves with the index"; case .together: "Moves together"; case .months: "Month by month"; case .drops: "Past drops"
        case .accounts: "Company accounts"; case .worth: "What the price expects"
        case .chain: "Option prices"; case .ideas: "Option ideas"; case .crowd: "Where the options sit"
        case .map: "Market map"; case .movers: "Biggest moves"; case .screen: "Find shares"; case .calendar: "Economy dates"
        case .impact: "News impact"; case .news: "News"; case .results: "Results and dates"; case .issues: "New issues"; case .companies: "Companies"
        case .curve: "Yield curve"; case .money: "Currencies"; case .bond: "Bond sums"; case .rates: "Rates and currency"
        case .mix: "Test a mix"; case .alerts: "Price alerts"; case .rules: "Paper rules"
        }
    }
    var sub: String {
        switch self {
        case .share: "Chart, today's figures, exchange details"
        case .compare: "Several on one chart, all starting at 100"
        case .past: "Every day, week or month in a table"
        case .swings: "Calm or rough, now and before"
        case .beta: "What it does when the index moves 1%"
        case .together: "Which ones rise and fall at the same time"
        case .months: "Every month of every year"
        case .drops: "How deep, and how long to come back"
        case .accounts: "Sales, profit, debt, year by year"
        case .worth: "The growth you would have to believe in"
        case .chain: "All strikes of one ending day"
        case .ideas: "What an option trade can make or lose"
        case .crowd: "Open contracts by strike"
        case .map: "The whole market in one picture"
        case .movers: "Up, down, busiest, near a high or low"
        case .screen: "Set your limits, see who fits"
        case .calendar: "Rate decisions, inflation, jobs, growth"
        case .impact: "What the price did after the news"
        case .news: "Headlines of both markets"
        case .results: "When the big companies report"
        case .issues: "IPOs in India and the US"
        case .companies: "The big ones, by industry"
        case .curve: "Rates from one month to thirty years"
        case .money: "Cross rates, a converter, a later date"
        case .bond: "Price from yield, and back"
        case .rates: "Overnight, bills, bonds, USD/INR"
        case .mix: "Shares together: swing, bad days, who brings the risk"
        case .alerts: "A note when a price is reached"
        case .rules: "Dummy money that follows your rules"
        }
    }
    var icon: String {
        switch self {
        case .share: "chart.xyaxis.line"; case .compare: "arrow.left.arrow.right"; case .past: "tablecells"; case .swings: "waveform.path"
        case .beta: "chart.dots.scatter"; case .together: "circle.grid.3x3"; case .months: "square.grid.4x3.fill"; case .drops: "arrow.down.right"
        case .accounts: "doc.text"; case .worth: "scalemass"; case .chain: "list.bullet.rectangle"; case .ideas: "lightbulb"; case .crowd: "chart.bar"
        case .map: "rectangle.split.3x3"; case .movers: "arrow.up.arrow.down"; case .screen: "line.3.horizontal.decrease"; case .calendar: "calendar.badge.clock"
        case .impact: "bolt"; case .news: "newspaper"; case .results: "calendar"; case .issues: "sparkles.rectangle.stack"; case .companies: "building.2"
        case .curve: "point.topleft.down.to.point.bottomright.curvepath"; case .money: "dollarsign.arrow.circlepath"; case .bond: "function"; case .rates: "percent"
        case .mix: "chart.pie"; case .alerts: "bell"; case .rules: "arrow.triangle.2.circlepath"
        }
    }
    var codes: [String] {
        switch self {
        case .share: ["GP", "DES", "Q", "GIP"]; case .compare: ["COMP"]; case .past: ["HP"]; case .swings: ["HVG", "HVT", "GV"]
        case .beta: ["BETA"]; case .together: ["CORR"]; case .months: ["SEAG"]; case .drops: ["DRAW"]; case .accounts: ["FA"]; case .worth: ["DCF", "WACC"]
        case .chain: ["OMON"]; case .ideas: ["OV", "OVME", "OSA"]; case .crowd: ["SKEW", "OVDV"]
        case .map: ["IMAP"]; case .movers: ["MOST"]; case .screen: ["EQS"]; case .calendar: ["ECO"]; case .news: ["N", "TOP", "CN"]
        case .impact: ["NI", "REAC"]; case .results: ["EVTS", "ERN", "EE"]; case .issues: ["IPO"]; case .companies: ["MEMB"]
        case .curve: ["GC", "FWCV", "YCRV"]; case .money: ["FXC", "WCRS", "FRD"]; case .bond: ["YAS"]; case .rates: ["BTMM", "WB"]
        case .mix: ["PORT"]; case .alerts: ["ALRT"]; case .rules: ["BTST"]
        }
    }
    var words: [String] {
        switch self {
        case .share: ["chart", "price", "quote", "graph"]; case .compare: ["compare", "comparison", "vs", "versus"]
        case .past: ["past prices", "history", "price table", "historical"]; case .swings: ["swing", "swings", "volatility"]
        case .beta: ["beta", "moves with"]; case .together: ["correlation", "together"]; case .months: ["months", "month by month", "seasonality", "seasons"]
        case .drops: ["drop", "drops", "drawdown", "worst drop"]; case .accounts: ["accounts", "financials", "balance sheet", "sales", "profit", "debt"]
        case .worth: ["worth", "value", "valuation", "fair value"]; case .chain: ["options", "option chain", "option prices", "chain"]
        case .ideas: ["option ideas", "straddle", "strangle", "spread", "condor", "payoff"]; case .crowd: ["open interest", "max pain", "skew", "put call"]
        case .map: ["map", "heat map", "heatmap"]; case .movers: ["movers", "gainers", "losers", "biggest moves", "busiest"]
        case .impact: ["impact", "news impact", "reaction", "event"]
        case .screen: ["screener", "screen", "find shares", "filter"]; case .calendar: ["economy", "economic calendar", "economy dates", "inflation", "fed meeting", "rbi meeting"]
        case .news: ["news", "headlines"]; case .results: ["results", "earnings", "dates"]; case .issues: ["ipos", "new issues", "ipo"]
        case .companies: ["companies", "members"]; case .curve: ["curve", "yield curve", "forwards"]
        case .money: ["currency", "currencies", "exchange rate", "convert"]; case .bond: ["bond", "bond sums", "yield to maturity"]; case .rates: ["rates", "overnight", "bills"]
        case .mix: ["mix", "portfolio", "risk"]; case .alerts: ["alert", "alerts", "remind"]; case .rules: ["rules", "paper", "backtest", "back test"]
        }
    }
}

struct MktCommand: Equatable {
    var items: [MktItem] = []
    var tool: MktTool?
    var left = ""

    private static let filler: Set<String> = ["of", "for", "the", "and", "with", "to", "show", "me", "a", "in", "on", "against", "between", "go", "equity", "index", "us", "comdty", "curncy", "govt", "is", "my"]

    private static let book: [String: MktItem] = {
        var b: [String: MktItem] = [:]
        func put(_ s: String, _ i: MktItem) { let k = plain(s); if !k.isEmpty, b[k] == nil { b[k] = i } }
        for i in MktCompanies.start { put(i.symbol, i); put(i.name, i) }
        for c in MktCompanies.all { put(c.symbol, MktCompanies.item(c)) }
        for c in MktCompanies.all { put(c.name, MktCompanies.item(c)); for w in c.words { put(w, MktCompanies.item(c)) } }
        if let n = b["nifty 50"] { put("nifty", n) }
        if let n = b["nifty bank"] { put("bank nifty", n); put("banknifty", n) }
        if let n = b["india vix"] { put("vix", n) }
        if let n = b["spy"] { put("s&p 500", n); put("s&p", n); put("sp500", n) }
        if let n = b["qqq"] { put("nasdaq", n) }
        if let n = b["dia"] { put("dow", n) }
        return b
    }()
    static func plain(_ s: String) -> String {
        s.lowercased().replacingOccurrences(of: "<go>", with: " ").map { ",;|()?!".contains($0) ? " " : String($0) }.joined()
            .split(whereSeparator: \.isWhitespace).joined(separator: " ")
    }

    static func read(_ text: String) -> MktCommand {
        let t = plain(text).split(separator: " ").map(String.init)
        var out = MktCommand(), rest: [String] = [], n = 0
        while n < t.count {
            var hit = 0
            let isCode = !out.items.isEmpty && MktTool.allCases.contains { $0.codes.contains(t[n].uppercased()) }
            if !isCode {
                for e in stride(from: min(t.count, n + 5), to: n, by: -1) {
                    if let i = book[t[n..<e].joined(separator: " ")] {
                        if !out.items.contains(where: { $0.id == i.id }) { out.items.append(i) }
                        hit = e - n; break
                    }
                }
            }
            if hit == 0 { rest.append(t[n]); n += 1 } else { n += hit }
        }
        if let c = rest.firstIndex(where: { r in MktTool.allCases.contains { $0.codes.contains(r.uppercased()) } }) {
            out.tool = MktTool.allCases.first { $0.codes.contains(rest[c].uppercased()) }
            rest.remove(at: c)
        } else {
            let line = " " + rest.joined(separator: " ") + " "
            var best = ""
            for u in MktTool.allCases { for w in u.words where w.count > best.count && line.contains(" \(w) ") { best = w; out.tool = u } }
            if !best.isEmpty { rest = line.replacingOccurrences(of: " \(best) ", with: " ").split(separator: " ").map(String.init) }
        }
        rest.removeAll { filler.contains($0) }
        if out.tool == nil, out.items.count > 1, rest.isEmpty { out.tool = .compare }
        out.left = rest.joined(separator: " ")
        return out
    }
}

extension MktSums {
    static func drops(_ c: [Double], least: Double = 5) -> [Drop] {
        guard var top = c.indices.first else { return [] }
        var low = top, out: [Drop] = []
        func close(_ back: Int?) {
            let p = (c[low] / c[top] - 1) * 100
            if p <= -least { out.append(Drop(percent: p, top: top, bottom: low, back: back)) }
        }
        for n in c.indices.dropFirst() {
            if c[n] >= c[top] { close(n); top = n; low = n } else if c[n] < c[low] { low = n }
        }
        close(nil)
        return out.sorted { $0.percent < $1.percent }
    }
}

enum MktRecipe: String, CaseIterable, Identifiable {
    case call, put, covered, guarded, callSpread, putSpread, straddle, strangle, condor, butterfly
    var id: String { rawValue }
    var name: String {
        switch self {
        case .call: "Buy a call"; case .put: "Buy a put"; case .covered: "Covered call"; case .guarded: "Guarded share"; case .callSpread: "Call spread"
        case .putSpread: "Put spread"; case .straddle: "Straddle"; case .strangle: "Strangle"; case .condor: "Iron condor"; case .butterfly: "Butterfly"
        }
    }
    var wants: String {
        switch self {
        case .call: "Makes money if the price rises by more than the option cost."
        case .put: "Makes money if the price falls by more than the option cost."
        case .covered: "You hold the share and sell a call. The premium is yours; a rise above the strike is not."
        case .guarded: "You hold the share and buy a put. The put stops the loss below its strike."
        case .callSpread: "A call bought, a higher one sold. Cheaper than a call, with a cap on the gain."
        case .putSpread: "A put bought, a lower one sold. Cheaper than a put, with a cap on the gain."
        case .straddle: "A call and a put at the same strike. Needs a big move, either way."
        case .strangle: "A call above and a put below. Cheaper than a straddle, needs a bigger move."
        case .condor: "Makes a little if the price stays between two strikes, loses more if it leaves them."
        case .butterfly: "Makes most if the price ends right at the middle strike."
        }
    }
    static func step(_ now: Double) -> Double {
        guard now > 0 else { return 1 }
        let want: Double = now / 50, p: Double = pow(10, floor(log10(want))), round: [Double] = [1, 2, 2.5, 5, 10]
        var best: Double = p
        for r in round where abs(r * p - want) < abs(best - want) { best = r * p }
        return best
    }
    func legs(now: Double, step s: Double, days: Double, swing: Double, rate: Double, price: (MktLeg.Kind, Double) -> (paid: Double, swing: Double)? = { _, _ in nil }) -> [MktLeg] {
        guard now > 0, s > 0 else { return [] }
        let mid = (now / s).rounded() * s, w = max(s, (now * 0.03 / s).rounded() * s)
        func leg(_ k: MktLeg.Kind, _ strike: Double, _ n: Double) -> MktLeg {
            if k == .share { return MktLeg(kind: .share, count: n, paid: now) }
            if let p = price(k, strike) { return MktLeg(kind: k, strike: strike, count: n, paid: p.paid, swing: p.swing) }
            let v = MktOption.worth(call: k == .call, now: now, strike: strike, days: days, swing: swing, rate: rate)?.price ?? 0
            return MktLeg(kind: k, strike: strike, count: n, paid: (v * 100).rounded() / 100, swing: swing)
        }
        switch self {
        case .call: return [leg(.call, mid, 1)]
        case .put: return [leg(.put, mid, 1)]
        case .covered: return [leg(.share, 0, 1), leg(.call, mid + w, -1)]
        case .guarded: return [leg(.share, 0, 1), leg(.put, mid - w, 1)]
        case .callSpread: return [leg(.call, mid, 1), leg(.call, mid + w, -1)]
        case .putSpread: return [leg(.put, mid, 1), leg(.put, mid - w, -1)]
        case .straddle: return [leg(.call, mid, 1), leg(.put, mid, 1)]
        case .strangle: return [leg(.call, mid + w, 1), leg(.put, mid - w, 1)]
        case .condor: return [leg(.put, mid - 2 * w, 1), leg(.put, mid - w, -1), leg(.call, mid + w, -1), leg(.call, mid + 2 * w, 1)]
        case .butterfly: return [leg(.call, mid - w, 1), leg(.call, mid, -2), leg(.call, mid + w, 1)]
        }
    }
}

struct MktPart: Codable, Equatable, Identifiable {
    var item: MktItem
    var weight: Double
    var id: String { item.id }
}

struct MktAlert: Codable, Equatable, Identifiable {
    var id = UUID()
    var item: MktItem
    var over = true
    var value: Double
    var rang: Date?

    func due(_ q: MktQuote?) -> Bool {
        guard rang == nil, let q, q.price > 0 else { return false }
        return over ? q.price >= value : q.price <= value
    }
    var says: String { "\(item.name) is \(over ? "over" : "under") \(MktSay.price(value, item.market))" }
}

extension MktSums {
    struct Gap: Equatable {
        var ratio: [Double]
        var usual: Double
        var spread: Double
        var now: Double
    }
    static func gap(_ a: [Double], _ b: [Double]) -> Gap? {
        guard a.count == b.count, a.count > 20, b.allSatisfy({ $0 > 0 }) else { return nil }
        let r: [Double] = zip(a, b).map { (x: Double, y: Double) -> Double in x / y }
        guard let m = mean(r), let s = spread(r), s > 0, let l = r.last else { return nil }
        return Gap(ratio: r, usual: m, spread: s, now: (l - m) / s)
    }
}

extension MktTraits {
    var odd: Double? {
        guard let day, let swing, swing > 0 else { return nil }
        return abs(day) / (swing / MktSums.yearDays.squareRoot())
    }
}

enum MktTree {
    struct Box: Equatable { var x: Double, y: Double, w: Double, h: Double }

    static func lay(_ sizes: [Double], _ box: Box) -> [Box] {
        let good = sizes.map { max($0, 0) }, sum = good.reduce(0, +)
        guard sum > 0, box.w > 0, box.h > 0 else { return sizes.map { _ in Box(x: box.x, y: box.y, w: 0, h: 0) } }
        let area = good.map { $0 / sum * box.w * box.h }
        var out: [Box] = [], rest = box, n = 0
        func worst(_ row: ArraySlice<Double>, _ side: Double) -> Double {
            let s = row.reduce(0, +), big = row.max() ?? 0, small = row.min() ?? 0
            guard s > 0, small > 0 else { return .infinity }
            return max(side * side * big / (s * s), s * s / (side * side * small))
        }
        while n < area.count {
            let side = min(rest.w, rest.h)
            guard side > 1e-9, area[n] > 0 else { out.append(Box(x: rest.x, y: rest.y, w: 0, h: 0)); n += 1; continue }
            var e = n + 1
            while e < area.count, area[e] > 0, worst(area[n...e], side) <= worst(area[n..<e], side) { e += 1 }
            let row = area[n..<e], thick = row.reduce(0, +) / side
            var at = 0.0
            for a in row {
                let long = a / thick
                out.append(rest.w >= rest.h ? Box(x: rest.x, y: rest.y + at, w: thick, h: long) : Box(x: rest.x + at, y: rest.y, w: long, h: thick))
                at += long
            }
            if rest.w >= rest.h { rest.x += thick; rest.w -= thick } else { rest.y += thick; rest.h -= thick }
            n = e
        }
        return out
    }
}

struct MktStrength: Equatable, Identifiable {
    var name: String
    var long: Double
    var short: Double
    var count: Int
    var id: String { name }
    var place: String {
        switch (long >= 0, short >= 0) {
        case (true, true): "Ahead, still gaining"; case (true, false): "Ahead, losing pace"
        case (false, true): "Behind, catching up"; case (false, false): "Behind, falling back"
        }
    }
    static func of(_ t: [MktTraits]) -> [MktStrength] {
        func middle(_ x: [MktTraits], _ f: (MktTraits) -> Double?) -> Double? { MktSums.mean(x.compactMap(f)) }
        guard let l = middle(t, \.quarter), let s = middle(t, \.month) else { return [] }
        let by = Dictionary(grouping: t) { $0.item.sector ?? "Other" }
        var out: [MktStrength] = []
        for (k, v) in by {
            guard let a = middle(v, \.quarter), let b = middle(v, \.month) else { continue }
            out.append(MktStrength(name: k, long: a - l, short: b - s, count: v.count))
        }
        return out.sorted { ($0.long + $0.short, $1.name) > ($1.long + $1.short, $0.name) }
    }
}

extension MktTool {
    var about: [(head: String, text: String)] {
        func a(_ x: String, _ y: String, _ z: String) -> [(head: String, text: String)] { [("What it shows", x), ("How it is worked out", y), ("How far to trust it", z)] }
        switch self {
        case .compare: return a("How several prices moved over the same days.", "Each one starts at 100 on the first day they all have. “Ratio” divides the first by the second.",
                                "Facts of the past. Dividends are not in it, so shares that pay a lot look a little worse than they were. A ratio far from its average can stay there.")
        case .past: return a("Each day, week or month with its open, high, low and close.", "Weeks and months are put together from the days.", "As good as the source. Splits are evened out; dividends are not in the price.")
        case .swings: return a("How much the price moves, as a yearly percent.", "The spread of its daily moves over 10, 30 or 90 days, scaled to a year.",
                               "Used everywhere for risk and option prices. Calm and rough times come in stretches, so the recent past says something about the next weeks, not about the direction.")
        case .beta: return a("What this share usually did when the index moved 1%.", "A straight line through its moves and the index's moves of the same weeks.",
                             "Look at the fit first. Under about 20% the index explains little of this share and the number means little. It also changes over the years.")
        case .together: return a("Which prices rise and fall at the same time. 1 is always, 0 is no link, −1 is always opposite.", "Weekly moves, so that India and the US can be compared although they trade at other hours.",
                                 "Useful to see whether a mix is really spread out. In a crash most shares move together, whatever the table says.")
        case .months: return a("The gain of every month in every year.", "From the last close of one month to the last close of the next.",
                               "Weak. With ten or twenty years a good month is often luck. Read it as history, not as a calendar to follow.")
        case .drops: return a("How far the price fell from each top, and how long it took to pass it again.", "From closing prices. Drops under 5% are left out.",
                              "The most honest look at risk: this is what holding it felt like. The deepest drop so far is not a limit.")
        case .accounts: return a("What the company reported: sales, profit, cash, debt.", "Taken from its own yearly and quarterly reports.",
                                 "The best facts there are, but they look back and arrive weeks late. Banks report in another shape, so some lines are empty.")
        case .worth: return a("How fast cash would have to grow to be worth today's price.", "Cash of ten years and after, each made smaller by the return you ask for.",
                              "Used by most analysts, and very easy to bend: one point more or less growth changes the answer a lot. It shows what the price assumes, not what is right.")
        case .chain: return a("Every option of one ending day.", "Prices and open contracts from the exchange, by way of your data source.", "The prices are real, but rarely traded strikes can be old.")
        case .ideas: return a("What an option trade makes or loses at each price, today and on its last day.", "Today's worth comes from the Black-Scholes formula. The last day is plain arithmetic.",
                              "The last-day line is exact before costs. The line for today and the chance are estimates. Selling options can lose far more than it brings in.")
        case .crowd: return a("At which prices the open option contracts sit, and the move that option prices expect.", "Open contracts per strike, and the cost of a call and a put at today's price.",
                              "The expected move is a fair guide to size, not direction. The “most options end worthless” price is popular, with little proof behind it.")
        case .map: return a("The big companies in one picture, by industry. Green rose, red fell.", "Size is the money traded on a usual day, or the same for all.",
                            "A quick look, not the whole market: only the big companies Kosmos knows.")
        case .movers: return a("Who moved most, was traded most, or is near a high or low.", "“Unusual” divides today's move by the share's own ordinary day.",
                               "Good for finding what to read about. A big move alone says nothing about the next one.")
        case .impact: return a("What the price did on the first trading day after a headline, a results day or a company paper, without the part the whole market did.",
                               "The day's move, minus the index's move times how closely the share usually follows it, divided by the share's own ordinary day. An ordinary day comes from the 60 trading days before, never from later ones.",
                               "The news and the move came together. That does not prove one caused the other: other things happen on the same day. Nothing reads or judges the words of a headline.")
        case .screen: return a("The big companies that fit all your limits.", "From daily closing prices.", "A list to start from. It says nothing about price against profit, and it only looks at the big companies.")
        case .calendar: return a("When the numbers and decisions come that move whole markets.", "Dates published by the offices themselves.", "Dates are firm for the year, but can move. Kosmos has no forecasts of the numbers.")
        case .curve: return a("What a government pays a year, by how long it borrows.", "Official daily rates. “Later rates” are what two of them together imply for the time between.",
                              "Exact for its day. When short rates are above long ones, a slowdown has often followed, but not always and not soon.")
        case .money: return a("What each currency costs in another, and which ones rose or fell.", "The European Central Bank's reference rate of the day. The later rate uses the gap between the two countries' interest rates.",
                              "Right for the day, not a rate you can deal at. Banks and cards add their own cut. A later rate is arithmetic, not a forecast.")
        case .bond: return a("What a bond costs at a given yield, or yields at a given price.", "Every payment, made smaller by the yield, added up.",
                             "Exact for plain bonds. It leaves out the risk that the borrower does not pay, tax, and bonds that can be called back early.")
        case .mix: return a("How a mix of shares would have behaved, with weights you make up.", "Daily moves of the past, put back to your weights every day.",
                            "Good for seeing which one brings the risk. The past was one path; a bad day can be worse than any of these. No costs in it.")
        case .alerts: return a("A note when a price is reached.", "Kosmos looks each time it fetches prices: while Markets is open, and when iOS lets it run in the background.",
                               "Do not count on it for speed. iOS decides when it runs, often every 15 minutes to a few hours. For a second-by-second alert use your broker's app.")
        default: return a(sub + ".", "From the sources named on the page.", "See the page.")
        }
    }
}
