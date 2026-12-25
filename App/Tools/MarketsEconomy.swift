import Foundation

enum MktFigure: String, Codable, CaseIterable, Identifiable {
    case usPrices, usCore, usJobless, usHired, usPay, usGrowth, inPrices, inGrowth

    var id: String { rawValue }
    var market: Mkt { switch self { case .inPrices, .inGrowth: .india; default: .us } }
    var kind: MktDue.Kind {
        switch self {
        case .usPrices, .usCore, .inPrices: .prices
        case .usJobless, .usHired, .usPay: .jobs
        case .usGrowth, .inGrowth: .growth
        }
    }
    var name: String {
        switch self {
        case .usPrices, .inPrices: "Inflation"
        case .usCore: "Inflation without food and energy"
        case .usJobless: "People out of work"
        case .usHired: "Jobs added"
        case .usPay: "Hourly pay"
        case .usGrowth, .inGrowth: "Growth"
        }
    }
    var source: String {
        switch self {
        case .usPrices, .usCore, .usJobless, .usHired, .usPay: "US Bureau of Labor Statistics"
        case .usGrowth: "OECD"
        case .inPrices, .inGrowth: "MoSPI, Government of India"
        }
    }
    var link: String {
        switch self {
        case .usPrices, .usCore: "https://www.bls.gov/cpi/"
        case .usJobless, .usHired, .usPay: "https://www.bls.gov/ces/"
        case .usGrowth: "https://data-explorer.oecd.org/"
        case .inPrices, .inGrowth: "https://www.mospi.gov.in/"
        }
    }
    var says: String {
        switch self {
        case .usPrices, .usCore, .inPrices: "Prices against a year before"
        case .usJobless: "Of everyone working or looking"
        case .usHired: "Against the month before"
        case .usPay: "Against a year before"
        case .usGrowth, .inGrowth: "The economy against the same quarter a year before"
        }
    }
    var why: String {
        switch self {
        case .usPrices, .inPrices: "Central banks set their rate to hold this near a goal: 2% in the US, 4% in India. A higher number than people expected often lifts yields and weighs on share prices the same minute."
        case .usCore: "Food and energy jump around. This shows the slower part, which the Fed watches more closely."
        case .usJobless: "It moves slowly, then quickly when an economy turns. The Fed has to care for jobs as well as prices."
        case .usHired: "The first big number of each month. It is corrected twice, often by a lot."
        case .usPay: "Pay that rises faster than prices keeps spending up, and can keep inflation up as well."
        case .usGrowth, .inGrowth: "It adds up everything made and sold, after inflation. It comes late and is corrected later, so markets have usually moved before it."
        }
    }
    func text(_ v: Double) -> String {
        if self == .usHired {
            let n = Int(v.rounded()), t = abs(n)
            guard n != 0 else { return "0" }
            let s = t >= 1000 ? "\(t / 1000)," + String(format: "%03d", t % 1000) : "\(t)"
            return (n > 0 ? "+" : "−") + s + ",000"
        }
        return (v < 0 ? "−" : "") + String(format: "%.1f%%", abs(v))
    }
}

struct MktEconPoint: Codable, Equatable {
    var time: String
    var value: Double

    var says: String { MktEconPoint.says(time) }
    static let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    static func says(_ t: String) -> String {
        let p = t.split(separator: "-").map(String.init)
        guard p.count == 2 else { return t }
        if p[1].hasPrefix("Q"), let q = Int(p[1].dropFirst()), (1...4).contains(q) {
            let first = months[(q - 1) * 3].prefix(3), last = months[(q - 1) * 3 + 2].prefix(3)
            return "\(first) to \(last) \(p[0])"
        }
        guard let m = Int(p[1]), (1...12).contains(m) else { return t }
        return "\(months[m - 1]) \(p[0])"
    }
}

struct MktEconBook: Codable, Equatable {
    var points: [String: [MktEconPoint]] = [:]
    var read: Date?

    func line(_ f: MktFigure) -> [MktEconPoint] { points[f.rawValue] ?? [] }
    func newest(_ f: MktFigure) -> MktEconPoint? { line(f).last }
    var isEmpty: Bool { points.values.allSatisfy(\.isEmpty) }

    mutating func add(_ f: MktFigure, _ new: [MktEconPoint]) {
        guard !new.isEmpty else { return }
        var all: [String: Double] = [:]
        for p in line(f) { all[p.time] = p.value }
        for p in new { all[p.time] = p.value }
        let sorted = all.keys.sorted()
        points[f.rawValue] = sorted.suffix(60).map { MktEconPoint(time: $0, value: all[$0] ?? 0) }
    }
}

enum MktEconRead {
    static let labour: [(figure: MktFigure, series: String)] = [
        (.usPrices, "CUUR0000SA0"), (.usCore, "CUUR0000SA0L1E"), (.usJobless, "LNS14000000"), (.usHired, "CES0000000001"), (.usPay, "CES0500000003")
    ]
    static func ask(labour series: String) -> MktAsk? { MktAsk(.labour, "/publicAPI/v1/timeseries/data/\(series)") }

    static func levels(_ d: Data) -> [MktEconPoint] {
        guard let j = MktRead.json(d), let r = j["Results"] as? [String: Any], let s = r["series"] as? [[String: Any]], let rows = s.first?["data"] as? [[String: Any]] else { return [] }
        var out: [MktEconPoint] = []
        for row in rows {
            guard let y = MktRead.str(row["year"]), let p = MktRead.str(row["period"]), p.hasPrefix("M"), let m = Int(p.dropFirst()), (1...12).contains(m),
                  let v = MktRead.num(row["value"]) else { continue }
            out.append(MktEconPoint(time: y + String(format: "-%02d", m), value: v))
        }
        return out.sorted { $0.time < $1.time }
    }
    static func quoted(_ f: MktFigure, _ levels: [MktEconPoint]) -> [MktEconPoint] {
        switch f {
        case .usJobless: return levels
        case .usHired: return against(levels, back: 1) { now, then in now - then }
        default: return against(levels, back: 12) { now, then in then > 0 ? (now / then - 1) * 100 : 0 }
        }
    }
    private static func against(_ l: [MktEconPoint], back: Int, _ sum: (Double, Double) -> Double) -> [MktEconPoint] {
        var by: [String: Double] = [:]
        for p in l { by[p.time] = p.value }
        var out: [MktEconPoint] = []
        for p in l {
            guard let then = by[month(p.time, minus: back)] else { continue }
            out.append(MktEconPoint(time: p.time, value: sum(p.value, then)))
        }
        return out
    }
    static func month(_ t: String, minus n: Int) -> String {
        let p = t.split(separator: "-").compactMap { Int($0) }
        guard p.count == 2 else { return t }
        let all = p[0] * 12 + p[1] - 1 - n
        return String(format: "%04d-%02d", all / 12, all % 12 + 1)
    }

    static func ask(indiaPrices time: String) -> MktAsk? {
        let p = time.split(separator: "-").map(String.init)
        guard p.count == 2, let m = Int(p[1]) else { return nil }
        return MktAsk(.mospi, "/api/cpi/getCPIData", [("base_year", "2024"), ("year", p[0]), ("month_code", "\(m)"), ("limit", "10"), ("Format", "JSON")])
    }
    static var askIndiaGrowth: MktAsk? {
        MktAsk(.mospi, "/api/nas/getNASData", [("base_year", "2022-23"), ("series", "Current"), ("frequency_code", "Quarterly"), ("indicator_code", "22"), ("limit", "10"), ("Format", "JSON")])
    }
    static func indiaPrices(_ d: Data) -> MktEconPoint? {
        guard let rows = MktRead.json(d)?["data"] as? [[String: Any]] else { return nil }
        for r in rows {
            guard MktRead.str(r["state"]) == "All India", MktRead.str(r["sector"]) == "Combined", MktRead.str(r["division"]) == "CPI (General)",
                  let y = MktRead.str(r["year"]), let name = MktRead.str(r["month"]), let m = MktEconPoint.months.firstIndex(of: name),
                  let v = MktRead.num(r["inflation"]) else { continue }
            return MktEconPoint(time: y + String(format: "-%02d", m + 1), value: v)
        }
        return nil
    }
    static func indiaGrowth(_ d: Data) -> [MktEconPoint] {
        guard let rows = MktRead.json(d)?["data"] as? [[String: Any]] else { return [] }
        var out: [MktEconPoint] = []
        for r in rows {
            guard let y = MktRead.str(r["year"]).flatMap({ Int($0.prefix(4)) }), let q = MktRead.str(r["quarter"]), let n = Int(q.dropFirst()), (1...4).contains(n),
                  let v = MktRead.num(r["constant_price"]) else { continue }
            out.append(MktEconPoint(time: n == 4 ? "\(y + 1)-Q1" : "\(y)-Q\(n + 1)", value: v))
        }
        return out.sorted { $0.time < $1.time }
    }
    static func wanted(_ held: [MktEconPoint], now: Date) -> [String] {
        let today = MktClock.key(now, .india)
        let this = String(today.prefix(7)), out = (Int(today.suffix(2)) ?? 1) >= 12
        let have = Set(held.map(\.time))
        var list: [String] = []
        for n in 0..<6 {
            let m = month(this, minus: (out ? 1 : 2) + n)
            if m >= "2026-01", !have.contains(m) { list.append(m) }
        }
        return list
    }

    static var askGrowth: MktAsk? {
        MktAsk(.oecd, "/public/rest/data/OECD.SDD.NAD,DSD_NAMAIN1@DF_QNA_EXPENDITURE_GROWTH_OECD,1.1/Q..USA.S1..B1GQ......GY.", [("lastNObservations", "12"), ("format", "csvfile")])
    }
    static func growth(_ d: Data) -> [MktEconPoint] {
        guard let text = String(data: d, encoding: .utf8) else { return [] }
        let lines = text.split(whereSeparator: \.isNewline).map { $0.split(separator: ",", omittingEmptySubsequences: false).map(String.init) }
        guard let head = lines.first, let area = head.firstIndex(of: "REF_AREA"), let how = head.firstIndex(of: "TRANSFORMATION"),
              let time = head.firstIndex(of: "TIME_PERIOD"), let value = head.firstIndex(of: "OBS_VALUE") else { return [] }
        let far = max(area, how, time, value)
        var out: [MktEconPoint] = []
        for l in lines.dropFirst() where l.count > far && l[area] == "USA" && l[how] == "GY" {
            if let v = Double(l[value]) { out.append(MktEconPoint(time: l[time], value: v)) }
        }
        return out.sorted { $0.time < $1.time }
    }

    static func made(_ now: Date) -> MktEconBook {
        var b = MktEconBook()
        let today = String(MktClock.key(now, .us).prefix(7))
        let year = Int(today.prefix(4)) ?? 2026
        let start: [MktFigure: (Double, Double)] = [.usPrices: (2.8, 0.25), .usCore: (3.0, 0.15), .usJobless: (4.3, 0.12), .usHired: (95, 60), .usPay: (3.7, 0.2),
                                                    .usGrowth: (2.1, 0.5), .inPrices: (5.2, 0.7), .inGrowth: (7.7, 0.5)]
        for f in MktFigure.allCases {
            let (mid, wide) = start[f] ?? (2, 0.3)
            var l: [MktEconPoint] = []
            if f.kind == .growth {
                let now3 = year * 4 + ((Int(today.suffix(2)) ?? 1) - 1) / 3
                for n in 0..<10 { let q = now3 - 10 + n; l.append(MktEconPoint(time: "\(q / 4)-Q\(q % 4 + 1)", value: mid + wide * sin(Double(n) * 1.1))) }
            } else {
                for n in 0..<24 { l.append(MktEconPoint(time: month(today, minus: 24 - n), value: mid + wide * sin(Double(n) * 0.55) + wide * 0.4 * cos(Double(n) * 1.7))) }
            }
            b.add(f, l)
        }
        b.read = now
        return b
    }
}

struct MktDue: Equatable, Identifiable {
    enum Kind: String, CaseIterable, Identifiable {
        case rate = "Rate decisions", prices = "Inflation", jobs = "Jobs", growth = "Growth", budget = "Budget"
        var id: String { rawValue }
        var icon: String {
            switch self { case .rate: "percent"; case .prices: "cart"; case .jobs: "person.2"; case .growth: "chart.line.uptrend.xyaxis"; case .budget: "building.columns" }
        }
        var why: String {
            switch self {
            case .rate: "The price of borrowing for a whole country. Shares, bonds and the currency all move on it, and often more on what is said about the next one."
            case .prices: "It steers what the central bank does next, so it can move everything within a minute."
            case .jobs: "Strong hiring means more spending, and also less reason to lower rates. The market can take it either way."
            case .growth: "How fast the economy got bigger. It looks back, so it moves markets less than the monthly numbers."
            case .budget: "Taxes and spending for the year. Single industries can jump or fall on one line in it."
            }
        }
    }
    enum Sure: String { case firm = "Published", loose = "May move", guess = "Expected, not announced" }

    var market: Mkt
    var kind: Kind
    var name: String
    var day: String
    var minutes: Int?
    var about: String
    var sure: Sure = .firm
    var source: MktLink

    var id: String { "\(market.rawValue)-\(kind.rawValue)-\(name)-\(day)" }
    var at: Date? { minutes.flatMap { MktClock.date(day, $0, market) } }

    var weight: Int {
        switch kind { case .rate: 3; case .prices: 3; case .jobs: 3; case .budget: 3; case .growth: name.contains("first") || name.contains("First") ? 2 : 1 }
    }
    var weighs: String { weight == 3 ? "Often moves the whole market" : weight == 2 ? "Sometimes moves the market" : "Seldom moves the market" }

    static let labour = MktLink(name: "BLS release schedule", link: "https://www.bls.gov/schedule/")
    static let fed = MktLink(name: "Fed meeting calendar", link: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm")
    static let bea = MktLink(name: "BEA release schedule", link: "https://www.bea.gov/news/schedule")
    static let rbi = MktLink(name: "Reserve Bank of India", link: "https://www.rbi.org.in/")
    static let mospi = MktLink(name: "MoSPI", link: "https://www.mospi.gov.in/")
    static let budget = MktLink(name: "Union Budget", link: "https://www.indiabudget.gov.in/")

    static let all: [MktDue] = {
        var out: [MktDue] = []
        func add(_ m: Mkt, _ k: Kind, _ n: String, _ day: String, _ min: Int?, _ about: String, _ s: Sure = .firm, _ l: MktLink) {
            out.append(MktDue(market: m, kind: k, name: n, day: day, minutes: min, about: about, sure: s, source: l))
        }
        let half = 8 * 60 + 30
        let cpi = ["01-13", "02-11", "03-10", "04-13", "05-12", "06-10", "07-14", "08-11", "09-14", "10-14", "11-10", "12-10"]
        let jobs = ["01-08", "02-05", "03-05", "04-02", "05-07", "06-04", "07-02", "08-06", "09-03", "10-08", "11-05", "12-03"]
        for n in 0..<12 {
            let about = "for " + (n == 0 ? "December 2026" : MktEconPoint.months[n - 1])
            add(.us, .prices, "US inflation", "2027-" + cpi[n], half, about, .firm, labour)
            add(.us, .jobs, "US jobs report", "2027-" + jobs[n], half, about, .firm, labour)
        }
        let growth: [(String, String, String)] = [
            ("01-28", "first", "October to December"), ("02-25", "second", "October to December"), ("03-31", "third", "October to December"),
            ("04-29", "first", "January to March"), ("05-27", "second", "January to March"), ("06-25", "third", "January to March"),
            ("07-29", "first", "April to June"), ("08-25", "second", "April to June"), ("09-30", "third", "April to June"),
            ("10-28", "first", "July to September"), ("11-24", "second", "July to September"), ("12-22", "third", "July to September")]
        for g in growth { add(.us, .growth, "US growth, \(g.1) count", "2027-" + g.0, half, "for \(g.2)", .firm, bea) }
        for d in ["01-27", "03-17", "04-28", "06-09", "07-28", "09-15", "11-17"] {
            add(.us, .rate, "Fed rate decision", "2027-" + d, 14 * 60, "second day of the meeting", .loose, fed)
        }
        add(.us, .rate, "Fed strategy meeting", "2027-10-27", nil, "no rate decision stated", .loose, fed)
        add(.india, .rate, "RBI rate decision", "2027-02-05", 10 * 60, "last day of the meeting", .loose, rbi)
        for d in [("01-12", "December 2026"), ("02-12", "January"), ("03-12", "February")] {
            add(.india, .prices, "India inflation", "2027-" + d.0, 16 * 60, "for \(d.1)", .firm, mospi)
        }
        add(.india, .growth, "India factory output", "2026-12-28", 16 * 60, "for November", .firm, mospi)
        add(.india, .growth, "India factory output", "2027-01-28", 16 * 60, "for December 2026", .firm, mospi)
        add(.india, .growth, "India growth, first count for the year", "2027-01-07", 16 * 60, "for April 2026 to March 2027", .firm, mospi)
        add(.india, .growth, "India growth", "2027-02-26", 16 * 60, "for October to December", .firm, mospi)
        add(.india, .budget, "Union Budget", "2027-02-01", 11 * 60, "for April 2027 to March 2028", .guess, budget)
        return out.sorted { ($0.day, $0.minutes ?? 0, $0.name) < ($1.day, $1.minutes ?? 0, $1.name) }
    }()

    static func past(_ k: Kind) -> [String] {
        switch k {
        case .rate: ["2025-01-29", "2025-03-19", "2025-05-07", "2025-06-18", "2025-07-30", "2025-09-17", "2025-10-29", "2025-12-10",
                     "2026-01-28", "2026-03-18", "2026-04-29", "2026-06-17", "2026-07-29", "2026-09-16", "2026-10-28", "2026-12-09"]
        case .prices: ["2026-01-13", "2026-02-13", "2026-03-11", "2026-04-10", "2026-05-12", "2026-06-10",
                       "2026-07-14", "2026-08-12", "2026-09-11", "2026-10-14", "2026-11-10", "2026-12-10"]
        default: []
        }
    }

    static func ahead(_ now: Date) -> [MktDue] { all.filter { $0.day >= MktClock.key(now, $0.market) } }

    func left(_ now: Date) -> Int? {
        guard let a = MktSums.number(day), let b = MktSums.number(MktClock.key(now, market)) else { return nil }
        return a - b
    }
    func leftSays(_ now: Date) -> String {
        guard let n = left(now) else { return "" }
        return n <= 0 ? "Today" : n == 1 ? "Tomorrow" : n < 14 ? "In \(n) days" : n < 60 ? "In \(n / 7) weeks" : "In \(Int((Double(n) / 30.4).rounded())) months"
    }
    static func until(_ m: Mkt) -> String? { all.last { $0.market == m }?.day }
}
