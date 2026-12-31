import Foundation

enum MktRated: String, Codable, CaseIterable {
    case share, lender, fund, index, day, years

    var odds: String {
        switch self {
        case .share, .lender: return "Of all US shares from 1926 to 2016, 58 of 100 did worse than safe government bills. A few very large winners made nearly all the gains."
        case .fund: return "Of India's funds that pick large companies, 74 of 100 did worse than their index over the ten years to June 2026. Even among the cheapest fifth of US share funds, 38 of 100 closed or fell behind within five years."
        case .index: return "The broad lists of India and the US have come back from every fall so far, but the Nasdaq needed 15 years after 2000."
        case .day: return "In the US, 31 of 100 new issues in 2026 stood still or fell on their first day. In India, issues with 1 to 5 bids for each share fell 2% in the middle case (2021 to 2023)."
        case .years: return "Of US issues from 1975 to 2021, 60 of 100 were below their first price after three years. In India, 71 of 108 issues of the year to March 2026 stood below their issue price at its end."
        }
    }
    var from: (name: String, link: String)? {
        switch self {
        case .share, .lender: return ("Bessembinder, Do stocks outperform Treasury bills?", "https://wpcarey.asu.edu/department-finance/faculty-research/do-stocks-outperform-treasury-bills")
        case .fund: return ("SPIVA India, read by freefincal", "https://freefincal.com/spiva-india-scorecards-the-data-that-kills-the-dogma-of-active-outperformance/")
        case .index: return nil
        case .day: return ("SEBI, study of 144 issues", "https://www.sebi.gov.in/sebi_data/attachdocs/sep-2024/1725270963087.pdf")
        case .years: return ("Jay Ritter, long-run returns of new issues", "https://site.warrington.ufl.edu/ritter/files/IPOs-long-run-returns-on-IPOs.pdf")
        }
    }
}

struct MktRaw: Equatable {
    var v: Double
    var said: String
}

struct MktScale: Codable, Equatable, Identifiable {
    var id: String
    var part: String
    var name: String
    var weight: Double
    var line: [[Double]]
    var market: Mkt? = nil
    var extra = false
    var instead: String? = nil
    var why: String

    func points(_ v: Double) -> Double {
        guard let a = line.first, let z = line.last, v.isFinite else { return 5 }
        if v <= a[0] { return a[1] }
        for (p, q) in zip(line, line.dropFirst()) where v <= q[0] {
            return q[0] > p[0] ? p[1] + (q[1] - p[1]) * (v - p[0]) / (q[0] - p[0]) : q[1]
        }
        return z[1]
    }
}

struct MktLid: Codable, Equatable, Identifiable {
    var id: String
    var most: Double
    var why: String

    static let all: [MktLid] = [
        MktLid(id: "geared", most: 2, why: "it is made for one day, not for keeping"),
        MktLid(id: "shell", most: 2.5, why: "there is no business yet"),
        MktLid(id: "cheap", most: 3.5, why: "US issues under $8 a share lost about half their money in three years"),
        MktLid(id: "flags", most: 4, why: "there is something to read first: the auditor, a related party or a court case"),
        MktLid(id: "hole", most: 4, why: "it owes more than it owns"),
        MktLid(id: "burn", most: 4.5, why: "it loses money and uses up cash"),
        MktLid(id: "extra", most: 5, why: "Indian funds of foreign shares can cost far more than what they hold"),
        MktLid(id: "small", most: 5, why: "it is on a small-company board, with fewer checks and few buyers"),
    ]
    static func named(_ id: String) -> MktLid? { all.first { $0.id == id } }
}

struct MktRating: Equatable {
    struct Mark: Equatable, Identifiable {
        var id: String, name: String, part: String, said: String, why: String
        var points: Double
        var share: Double
    }
    struct Part: Equatable, Identifiable {
        var id: String, name: String, says: String
        var weight: Double
        var score: Double?
        var known: Int, of: Int
    }

    var kind: MktRated
    var score: Double?
    var open: Double?
    var lid: MktLid?
    var cover: Double
    var parts: [Part]
    var marks: [Mark]
    var unknown: [String]

    static let least = 3
    static let part = 0.5
    static let doubt = 0.3

    var known: Bool { score != nil }
    var text: String { score.map(MktRating.say) ?? "–" }
    static func say(_ v: Double) -> String { String(format: "%.1f", v) }
    var word: String { score.map(MktRating.word) ?? "Not enough known yet" }
    static func word(_ v: Double) -> String {
        switch (v * 10).rounded() / 10 {
        case 7.5...: return "Strong"
        case 6..<7.5: return "Good"
        case 4.5..<6: return "Average"
        case 3..<4.5: return "Weak"
        default: return "Poor"
        }
    }
    var sure: String {
        if score == nil { return "\(marks.count) of \(marks.count + unknown.count) figures known" }
        return cover >= 0.85 ? "Nearly all figures known" : cover >= 0.6 ? "Most figures known" : "Many figures missing"
    }
    var short: String {
        let known = parts.filter { $0.score != nil }.sorted { $0.score! > $1.score! }
        guard score != nil, let a = known.first, let z = known.last, a.id != z.id, a.score! - z.score! >= 1 else { return "" }
        return "Best: \(a.name.lowercased()), \(MktRating.say(a.score!)). Weakest: \(z.name.lowercased()), \(MktRating.say(z.score!))."
    }
    var spoken: String { score == nil ? "No rating yet" : "Rated \(text) out of 10, \(word.lowercased())" }

    static func of(_ k: MktRated, _ m: Mkt, _ raw: [String: MktRaw], lids: [String] = [], skip: Set<String> = []) -> MktRating {
        let g = MktGuide.of(k)
        var marks: [Mark] = [], unknown: [String] = [], parts: [Part] = [], sum = 0.0, have = 0.0, all = 0.0
        for p in g.parts {
            let mine = g.scales.filter { $0.part == p.id && ($0.market == nil || $0.market == m) && !skip.contains($0.id) }
            let subs = Set(mine.compactMap { s in s.instead.flatMap { o in raw[o] == nil && raw[s.id] != nil ? o : nil } })
            let hit = mine.filter { s in raw[s.id] != nil && (s.instead.map { raw[$0] == nil } ?? true) }
            let lost = mine.filter { s in raw[s.id] == nil && !s.extra && s.instead == nil && !subs.contains(s.id) }
            let full = (hit + lost).reduce(0) { $0 + $1.weight }
            guard full > 0 else { continue }
            all += p.weight
            var got = 0.0, w = 0.0
            for s in hit {
                let v = raw[s.id]!, q = s.points(v.v), part = p.weight * s.weight / full
                got += q * s.weight; w += s.weight
                sum += q * part; have += part
                marks.append(Mark(id: s.id, name: s.name, part: p.id, said: v.said, why: s.why, points: q, share: part))
            }
            unknown += lost.map(\.name)
            parts.append(Part(id: p.id, name: p.name, says: p.says, weight: p.weight, score: w > 0 ? got / w : nil, known: hit.count, of: hit.count + lost.count))
        }
        guard all > 0 else { return MktRating(kind: k, cover: 0, parts: [], marks: [], unknown: []) }
        for i in marks.indices { marks[i].share *= 100 / all }
        for i in parts.indices { parts[i].weight *= 100 / all }
        let cover = have / all
        var r = MktRating(kind: k, cover: cover, parts: parts, marks: marks, unknown: unknown)
        let lid = lids.compactMap(MktLid.named).min { $0.most < $1.most }
        if marks.count >= least, cover >= part - 1e-9 {
            let dark = (all - have) * doubt, v = (sum + 5 * dark) / (have + dark)
            r.open = v
            r.lid = lid.flatMap { v > $0.most ? $0 : nil }
            r.score = min(v, lid?.most ?? 10)
        } else if let l = lid, l.most <= 2.5 {
            r.score = l.most; r.lid = l
        }
        return r
    }

    static let how = "Each figure that is known gets 0 to 10 points on a fixed scale. The parts carry the weight shown. A figure that isn't known counts as average, with little weight, and with too few figures there is no rating. A red flag puts a lid on the total."
    static let limits = "Half a point more or less means little. The figures are from the past, and the weights are our choice, based on what studies found. A high rating can still lose money. It is the same for everyone and knows nothing about your money: general information, not advice."
}

struct MktGiven: Codable, Equatable {
    var score: Double?
    var short: String
    var sure: String
    var lid: String?
    var at: Date
    var table = false

    init(_ r: MktRating, at: Date, table: Bool = false) {
        score = r.score; short = r.short; sure = r.sure; lid = r.lid.map { "Held down: \($0.why)." }; self.at = at; self.table = table
    }
    var line: String { lid ?? (short.isEmpty ? sure : short) }
}

struct MktRecord: Equatable {
    struct Group: Equatable, Identifiable {
        var id: String { name }
        var name: String, count: Int, gain: Double, rose: Double
    }
    var groups: [Group]
    var count: Int
    static let enough = 10, few = 3

    static func of(_ all: [(score: Double, gain: Double)]) -> MktRecord? {
        guard all.count >= enough else { return nil }
        let kinds: [(String, (Double) -> Bool)] = [("Rated 6 or more", { $0 >= 5.95 }), ("Rated 4.5 to 6", { $0 >= 4.45 && $0 < 5.95 }), ("Rated under 4.5", { $0 < 4.45 })]
        let groups = kinds.compactMap { k -> Group? in
            let g = all.filter { k.1($0.score) }.map(\.gain)
            guard g.count >= few else { return nil }
            return Group(name: k.0, count: g.count, gain: g.reduce(0, +) / Double(g.count), rose: Double(g.filter { $0 > 0 }.count) / Double(g.count) * 100)
        }
        return groups.count >= 2 ? MktRecord(groups: groups, count: all.count) : nil
    }
}

struct MktGuide: Codable, Equatable {
    struct Part: Codable, Equatable {
        var id: String, name: String, says: String
        var weight: Double
    }
    var kind: MktRated
    var parts: [Part]
    var scales: [MktScale]

    static let set = "2026-12-31"

    static func of(_ k: MktRated) -> MktGuide { all[k]! }
    private static let all: [MktRated: MktGuide] = Dictionary(uniqueKeysWithValues: MktRated.allCases.map { ($0, make($0)) })

    private static func make(_ k: MktRated) -> MktGuide {
        switch k {
        case .share: return MktGuide(kind: k, parts: company, scales: shares)
        case .lender: return MktGuide(kind: k, parts: bank, scales: [lent, cushion] + shares.filter { !["assets", "margin", "cash", "debt", "repay"].contains($0.id) })
        case .fund: return MktGuide(kind: k, parts: [
            Part(id: "cost", name: "Cost", says: "What it takes each year, how large it is and how closely it follows its list.", weight: 35),
            Part(id: "spread", name: "Spread", says: "How many things have to go wrong at once.", weight: 30),
            Part(id: "calm", name: "Calm", says: "How far the price swings.", weight: 15),
            Part(id: "price", name: "Price", says: "What its companies cost against their own past.", weight: 10),
            Part(id: "trend", name: "Trend", says: "How the price has moved lately. It counts little: past gains of funds rarely repeat.", weight: 10),
        ], scales: funds)
        case .index: return MktGuide(kind: k, parts: [
            Part(id: "price", name: "Price", says: "What its companies cost against their own past.", weight: 35),
            Part(id: "spread", name: "Spread", says: "How many companies and industries carry it.", weight: 30),
            Part(id: "calm", name: "Calm", says: "How far it swings.", weight: 20),
            Part(id: "trend", name: "Trend", says: "How it has moved lately.", weight: 15),
        ], scales: funds.filter { $0.part != "cost" && $0.id != "ahead" }.map { (s: MktScale) -> MktScale in
            var s = s
            if s.id == "worth" { s.market = nil }
            return s
        } + [MktScale(id: "year", part: "trend", name: "Past year", weight: 1, line: [[-40, 1], [-15, 3], [0, 5], [15, 7], [40, 8]], why: "Rising markets have more often than not kept rising for some months, but the pattern breaks sharply.")])
        case .day: return MktGuide(kind: k, parts: [
            Part(id: "demand", name: "Demand", says: "How badly big and small buyers want it. It says the most about the first day.", weight: 45),
            Part(id: "mood", name: "Mood", says: "How the last issues did on their first day.", weight: 25),
            Part(id: "deal", name: "Deal", says: "The price against similar companies, and what is sold.", weight: 30),
        ], scales: day)
        case .years: return MktGuide(kind: k, parts: [
            Part(id: "business", name: "Business", says: "Whether it earns money, in cash, and grows.", weight: 30),
            Part(id: "price", name: "Price", says: "What you pay for each part of the business.", weight: 30),
            Part(id: "safety", name: "Safety", says: "What it owes, and how hot the market is.", weight: 20),
            Part(id: "owners", name: "Owners", says: "Who gets the money, who stays and who brings it to the market.", weight: 20),
        ], scales: years)
        }
    }

    private static let company = [
        Part(id: "business", name: "Business", says: "What it earns on the owners' money, and whether the profit is there in cash.", weight: 30),
        Part(id: "price", name: "Price", says: "What you pay for the profit.", weight: 20),
        Part(id: "growth", name: "Growth", says: "Whether sales and profit rise. It counts little: past growth alone has said little about later returns.", weight: 10),
        Part(id: "safety", name: "Safety", says: "What it owes, and how wild the price is.", weight: 15),
        Part(id: "trend", name: "Trend", says: "How the price and the last results went.", weight: 15),
        Part(id: "owners", name: "Owners", says: "Whether the people who know it buy or sell, and whether your part shrinks.", weight: 10),
    ]

    private static let bank = company.map { (p: Part) -> Part in
        switch p.id {
        case "business": return Part(id: p.id, name: p.name, says: "What it earns on its loans and on the owners' money.", weight: p.weight)
        case "safety": return Part(id: p.id, name: p.name, says: "What takes a loss first, and how wild the price is. Bad loans aren't in this rating: read them in its results.", weight: p.weight)
        default: return p
        }
    }

    private static let cushion = MktScale(id: "cushion", part: "safety", name: "Owners' money against its loans", weight: 3, line: [[3, 0], [5, 2.5], [7, 5], [9, 6.5], [12, 8], [16, 9], [25, 9.5]],
                                          why: "The owners' money for every 100 it has lent or invested. Losses eat this first, so a thin cushion can end a bank in one bad year.")

    private static let lent = MktScale(id: "lent", part: "business", name: "Profit on everything it lends", weight: 3, line: [[-1, 0], [0, 1], [0.5, 3], [1, 5.5], [1.5, 8], [2.5, 9.5]],
                                       why: "Yearly profit on all its loans and investments. About 1% is usual for a sound bank.")

    private static let shares: [MktScale] = [
        MktScale(id: "assets", part: "business", name: "Profit on everything it owns", weight: 3, line: [[-10, 0], [0, 1], [3, 3.5], [6, 5.5], [10, 7.5], [16, 9], [25, 10]],
                 why: "Yearly profit on all it owns, loans included. Companies that earn a lot on what they own did better over long stretches, and debt can't dress this figure up."),
        MktScale(id: "equity", part: "business", name: "Return on equity", weight: 2, line: [[-20, 0], [0, 1], [8, 3.5], [12, 5], [18, 7.5], [25, 9], [40, 10]],
                 why: "Yearly profit on the owners' money. Much debt or many bought-back shares can lift it."),
        MktScale(id: "cash", part: "business", name: "Cash against profit", weight: 3, line: [[0, 0], [60, 3], [80, 5.5], [100, 8], [130, 9.5]],
                 why: "Cash for every 100 of profit. Profit that isn't matched by cash often doesn't last."),
        MktScale(id: "margin", part: "business", name: "Profit margin", weight: 2, line: [[-20, 0], [0, 1.5], [4, 3.5], [10, 5.5], [18, 7.5], [30, 9.5]],
                 why: "What stays of every 100 of sales. A wide margin gives room for a bad year."),
        MktScale(id: "price", part: "price", name: "Price against its industry", weight: 3, line: [[-50, 9], [-20, 7.5], [0, 5.5], [20, 3.5], [60, 1], [100, 0]],
                 why: "Its price in years of profit against the others in its industry. Over long stretches cheap shares did better than dear ones."),
        MktScale(id: "pe", part: "price", name: "Price against profit", weight: 3, line: [[4, 7], [10, 8.5], [14, 7.5], [20, 6], [28, 4.5], [40, 2.5], [70, 0.5], [100, 0]], instead: "price",
                 why: "The price in years of profit. Used when the figure of its industry isn't known."),
        MktScale(id: "pays", part: "price", name: "Years to earn its price back", weight: 2, line: [[8, 9.5], [11, 8], [15, 6], [20, 3.5], [30, 1], [40, 0]],
                 why: "If profit kept growing as in the past years, at most 25% a year. A fast grower may cost more."),
        MktScale(id: "sales", part: "growth", name: "Sales, last year", weight: 2, line: [[-10, 0], [0, 2.5], [5, 4.5], [12, 7], [20, 8.5], [35, 10]],
                 why: "Without more sales, profit can't rise for long."),
        MktScale(id: "pace", part: "growth", name: "Sales, three years", weight: 2, line: [[-10, 0], [0, 2.5], [5, 4.5], [12, 7], [20, 8.5], [35, 10]], extra: true,
                 why: "A year. One good year is luck, three are a habit."),
        MktScale(id: "profit", part: "growth", name: "Profit, last year", weight: 2, line: [[-100, 0], [-30, 1], [-5, 3], [0, 4], [8, 5.5], [15, 7], [30, 8.5], [50, 9.5]],
                 why: "Against the year before. A loss gets no points."),
        MktScale(id: "quarter", part: "growth", name: "Last quarter against the year", weight: 1, line: [[-30, 0], [-10, 3], [0, 5.5], [10, 8], [30, 10]], extra: true,
                 why: "Points of sales growth, faster or slower than the full year. It shows a turn first."),
        MktScale(id: "debt", part: "safety", name: "Debt", weight: 3, line: [[0, 9.5], [0.3, 8.5], [0.7, 6.5], [1.5, 3], [3, 0.5], [5, 0]],
                 why: "Loans for every 1 of the owners' money. In a bad year the lenders come first."),
        MktScale(id: "repay", part: "safety", name: "Years of cash to pay its loans", weight: 3, line: [[0, 9.5], [1, 8.5], [3, 6], [5, 4], [8, 2], [12, 0]], instead: "debt",
                 why: "Used when the owners' money is below zero, which happens to sound companies that bought back many shares."),
        MktScale(id: "swing", part: "safety", name: "Yearly swing", weight: 2, line: [[12, 10], [20, 8.5], [30, 6], [45, 3], [70, 0]],
                 why: "Shares that swing the most returned less than calm ones, not more."),
        MktScale(id: "ahead", part: "trend", name: "Against the main index", weight: 3, line: [[-50, 0], [-10, 3.5], [0, 5], [10, 6.8], [30, 9], [50, 9.5]],
                 why: "Points better or worse in a year. Winners of the past year tended to stay ahead for some months, with sharp breaks."),
        MktScale(id: "top", part: "trend", name: "Under its year's high", weight: 1, line: [[-60, 0], [-40, 1.5], [-25, 3], [-10, 6], [-3, 8.5], [0, 9]], extra: true,
                 why: "Shares near their high did a little better in the months after."),
        MktScale(id: "long", part: "trend", name: "Against its 200-day average", weight: 1, line: [[-30, 0], [-10, 2.5], [0, 5], [10, 7.5], [25, 8.5], [60, 6]], extra: true,
                 why: "Whether the price rises or falls over a longer stretch."),
        MktScale(id: "beat", part: "trend", name: "Last results against what was expected", weight: 1, line: [[-30, 1], [-3, 3.5], [0, 5.5], [5, 7], [20, 9]], extra: true,
                 why: "After a surprise the price often keeps moving the same way for some weeks."),
        MktScale(id: "count", part: "owners", name: "Number of shares", weight: 2, line: [[-4, 10], [-1.5, 8], [0, 6], [3, 3], [8, 0]], market: .us,
                 why: "More shares make your part smaller. Companies that made many new ones did worse later."),
        MktScale(id: "founders", part: "owners", name: "Founders' part", weight: 1, line: [[-5, 0], [-1, 2.5], [0, 5.5], [1, 7.5], [3, 9]], market: .india,
                 why: "Points up or down in a quarter. They know the company best."),
        MktScale(id: "big", part: "owners", name: "Big funds' part", weight: 1, line: [[-4, 0], [-1, 3], [0, 5.5], [1, 7], [3, 9]], market: .india,
                 why: "Points up or down in a quarter, funds from India and abroad together."),
    ]

    private static let funds: [MktScale] = [
        MktScale(id: "cost", part: "cost", name: "Yearly cost", weight: 3, line: [[0, 10], [0.05, 9.5], [0.1, 9], [0.2, 7.5], [0.5, 5], [1, 2], [1.5, 0]],
                 why: "Taken out each year, in good and bad ones. Of all figures, low cost has said the most about how a fund does later."),
        MktScale(id: "gap", part: "cost", name: "How closely it follows its list", weight: 1, line: [[0, 10], [0.1, 8.5], [0.3, 6.5], [0.6, 4], [1, 2], [2, 0]],
                 why: "Points it fell behind its list in a year."),
        MktScale(id: "size", part: "cost", name: "Size", weight: 1, line: [[0, 1], [1, 3], [2, 5.5], [3, 8], [4, 9.5]],
                 why: "Small funds are harder to sell at a fair price and get closed more often. Each step on the scale is ten times larger."),
        MktScale(id: "kind", part: "spread", name: "What it holds", weight: 3, line: [[0, 0], [10, 10]],
                 why: "Many companies spread the risk best. One industry, one metal or multiplied moves spread it least."),
        MktScale(id: "ten", part: "spread", name: "Its ten largest", weight: 1, line: [[10, 10], [25, 8.5], [40, 6.5], [60, 4], [100, 1]], extra: true,
                 why: "The part of the money that sits in the ten largest holdings."),
        MktScale(id: "own", part: "spread", name: "Moves with the main index", weight: 1, line: [[0, 8], [25, 7.5], [60, 6], [85, 5], [100, 5]], extra: true,
                 why: "What goes its own way calms a mix."),
        MktScale(id: "swing", part: "calm", name: "Yearly swing", weight: 1, line: [[2, 10], [8, 9], [14, 8], [20, 6], [30, 3.5], [45, 1], [70, 0]],
                 why: "How far the price usually moves in a year. A calm fund is easier to keep in a bad year."),
        MktScale(id: "worth", part: "price", name: "Price against its own past", weight: 1, line: [[0, 9], [25, 7.5], [50, 6], [80, 3.5], [100, 1.5]], market: .india,
                 why: "On how many of the past days its companies were cheaper than now. It says something about ten years, little about one."),
        MktScale(id: "ahead", part: "trend", name: "Against the main index", weight: 1, line: [[-50, 1], [-10, 4], [0, 5], [10, 6], [30, 7.5]],
                 why: "Points better or worse in a year."),
        MktScale(id: "long", part: "trend", name: "Against its 200-day average", weight: 1, line: [[-30, 1], [-10, 3], [0, 5], [10, 7], [25, 8], [60, 6]],
                 why: "Whether the price rises or falls over a longer stretch."),
    ]

    private static let day: [MktScale] = [
        MktScale(id: "demand", part: "demand", name: "Total subscription", weight: 3, line: [[0, 0], [1, 2], [2, 3.2], [5, 5], [10, 6.5], [30, 8], [100, 9.5], [300, 10]], market: .india,
                 why: "Shares asked for, for each one on offer. In India the most wanted issues rose most on the first day."),
        MktScale(id: "qib", part: "demand", name: "Bids of the big funds", weight: 3, line: [[0, 0], [1, 1.5], [2, 3], [5, 5], [20, 7.5], [50, 9], [100, 10]], market: .india,
                 why: "They do their own research before they bid."),
        MktScale(id: "against", part: "demand", name: "Price against the range", weight: 3, line: [[-15, 0], [-1, 2], [0, 5], [5, 7.5], [15, 9.5], [30, 10]], market: .us,
                 why: "Banks raise the price when big investors want more. First days were best above the range and worst below it."),
        MktScale(id: "mood", part: "mood", name: "First days of the last issues", weight: 2, line: [[-10, 0], [-5, 1], [0, 2.5], [5, 4.5], [12, 6.5], [20, 8], [40, 9.5]],
                 why: "Good first days come in waves."),
        MktScale(id: "under", part: "mood", name: "Last issues now under their price", weight: 1, line: [[0, 9], [30, 7], [50, 5], [70, 3], [100, 0.5]], extra: true,
                 why: "When most new names sink after the listing, buyers get careful."),
        MktScale(id: "pe", part: "deal", name: "Price against similar companies", weight: 2, line: [[-40, 9.5], [-15, 7.5], [0, 5.5], [15, 4], [50, 1.5], [100, 0]], market: .india,
                 why: "Years of profit against the companies it names as similar. A discount leaves room for a rise."),
        MktScale(id: "float", part: "deal", name: "Part of the company sold", weight: 1, line: [[5, 7.5], [10, 7], [20, 5.5], [40, 4], [60, 3.5]], market: .us, extra: true,
                 why: "Few shares can lift the first day."),
        MktScale(id: "use", part: "deal", name: "Money without a clear plan", weight: 1, line: [[0, 7], [15, 6], [25, 4], [60, 1.5], [100, 0.5]], extra: true,
                 why: "The part for general purposes. A clear plan is the better sign."),
        MktScale(id: "banks", part: "deal", name: "Its bankers' earlier issues", weight: 1, line: [[0, 9], [30, 7], [50, 5], [60, 3.5], [90, 0]], extra: true,
                 why: "How many of them are under their issue price now."),
    ]

    private static let years: [MktScale] = [
        MktScale(id: "margin", part: "business", name: "Profit margin", weight: 3, line: [[-50, 0], [0, 1.5], [5, 4], [12, 6.5], [20, 8], [30, 9.5]],
                 why: "New companies that already earned money did better in the years after than those that didn't."),
        MktScale(id: "sales", part: "business", name: "Size of its sales", weight: 2, line: [[1, 1], [1.7, 2.5], [2, 4.5], [2.7, 7], [3, 8]], market: .us,
                 why: "In the US, issues with sales under $100 million did worst over three years. Each step on the scale is ten times larger."),
        MktScale(id: "growth", part: "business", name: "Sales growth", weight: 1, line: [[-20, 0], [0, 2.5], [10, 5], [20, 6.5], [40, 8], [100, 7]],
                 why: "The year before an issue often looks best, so very fast growth counts no extra."),
        MktScale(id: "cash", part: "business", name: "Cash against profit", weight: 2, line: [[0, 0], [50, 3], [80, 6], [100, 8], [130, 9.5]],
                 why: "Companies often dress up profit before they list. Cash is harder to dress up."),
        MktScale(id: "age", part: "business", name: "Age", weight: 1, line: [[0, 1.5], [5, 4], [12, 6.5], [25, 8]], extra: true,
                 why: "Older companies did better after listing: there is a record to check."),
        MktScale(id: "pe", part: "price", name: "Price against similar companies", weight: 3, line: [[-40, 9.5], [-15, 7.5], [0, 5], [15, 3.5], [50, 1], [100, 0]],
                 why: "Years of profit against the companies it names as similar. A loss gets no points."),
        MktScale(id: "ps", part: "price", name: "Price against sales", weight: 2, line: [[1, 9], [3, 7.5], [6, 6], [10, 4.5], [20, 2.5], [40, 0]],
                 why: "The market value in years of sales. Very dear issues did worst."),
        MktScale(id: "debt", part: "safety", name: "Debt", weight: 2, line: [[0, 9], [0.4, 7.5], [0.8, 6], [1.5, 3], [3, 0.5], [5, 0]],
                 why: "Loans for every 1 of the owners' money, before the new money comes in."),
        MktScale(id: "mood", part: "safety", name: "Heat of the market", weight: 1, line: [[0, 6.5], [12, 5.5], [30, 3], [60, 1]],
                 why: "The average first day of the last issues. Companies that listed in hot times did worst later."),
        MktScale(id: "fresh", part: "owners", name: "Money that goes to the company", weight: 1, line: [[0, 3.5], [10, 4], [50, 6], [75, 7], [100, 7.5]],
                 why: "The rest goes to owners who sell. It is a small sign, not proof."),
        MktScale(id: "stay", part: "owners", name: "Founders' part after", weight: 1, line: [[10, 2], [40, 4.5], [55, 6.5], [70, 7.5]], market: .india, extra: true,
                 why: "They lose with you if it goes wrong."),
        MktScale(id: "pledge", part: "owners", name: "Founders' shares pledged", weight: 1, line: [[0, 6.5], [5, 4], [25, 1.5], [50, 0]], market: .india, extra: true,
                 why: "If the price falls, the lender may sell them."),
        MktScale(id: "backed", part: "owners", name: "Experienced investors on board", weight: 1, line: [[0, 3.5], [1, 6.5]], market: .us, extra: true,
                 why: "Issues backed by venture or private equity firms did better than the others."),
        MktScale(id: "banks", part: "owners", name: "Its bankers' earlier issues", weight: 1, line: [[0, 9], [30, 7], [50, 5], [60, 3.5], [90, 0]], extra: true,
                 why: "How many of them are under their issue price now."),
    ]

    static func kind(_ b: MktBasket) -> Double {
        switch b {
        case .broad: 9
        case .abroad, .bonds, .cash: 7
        case .gold: 6
        case .other: 5
        case .industry, .silver: 4
        case .geared: 0
        }
    }
    static func size(_ v: Double, _ m: Mkt) -> Double { v > 0 ? max(0, log10(v / (m == .us ? 1e7 : 1e8))) : 0 }

    func steps(_ m: Mkt) -> String {
        let own: Set<String> = ["kind", "own", "mood", "banks", "under", "top", "long", "swing", "backed"]
        let tens = m == .us ? "$ million" : "\u{20B9} crore"
        func number(_ v: Double) -> String { v == v.rounded() ? String(Int(v)) : String(format: "%g", v) }
        return parts.map { p in
            let some = scales.filter { $0.part == p.id && ($0.market == nil || $0.market == m) && !own.contains($0.id) }.map { s -> String in
                let sold = s.id == "sales" && kind == .years, ten = s.id == "size" || sold
                let line = s.line.map { a in (ten ? number(((sold ? 1 : 10) * pow(10, a[0])).rounded()) : number(a[0])) + " = " + number(a[1]) }.joined(separator: ", ")
                return "  \(s.name)\(ten ? " in \(tens)" : ""): \(line)"
            }
            return "- \(p.id) (\(Int(p.weight))% of the whole). \(p.says)" + (some.isEmpty ? "" : "\n" + some.joined(separator: "\n"))
        }.joined(separator: "\n")
    }

    private struct File: Codable {
        var what: String, set: String, least: Int, part: Double, doubt: Double
        var lids: [MktLid], kinds: [String: Double], guides: [MktGuide]
    }
    static func json() -> String {
        let e = JSONEncoder()
        e.outputFormatting = [.prettyPrinted, .sortedKeys, .withoutEscapingSlashes]
        let f = File(what: "The rating scales of Kosmos, written out by the app's own code. Change them there, not here.", set: set, least: MktRating.least, part: MktRating.part, doubt: MktRating.doubt,
                     lids: MktLid.all, kinds: Dictionary(uniqueKeysWithValues: MktBasket.allCases.map { ($0.rawValue, kind($0)) }), guides: MktRated.allCases.map { of($0) })
        return (try? e.encode(f)).flatMap { String(data: $0, encoding: .utf8) } ?? ""
    }
}
