import Foundation

struct MktLink: Codable, Equatable, Hashable { var name: String; var link: String }

struct MktIPO: Codable, Equatable, Identifiable {
    enum State: String, Codable, CaseIterable {
        case open, upcoming, closed, allotted, priced, filed, listed, postponed, withdrawn, rumour
        var word: String {
            switch self {
            case .open: "Open"; case .upcoming: "Upcoming"; case .closed: "Closed"; case .allotted: "Allotted"; case .priced: "Priced"
            case .filed: "Filed"; case .listed: "Listed"; case .postponed: "Postponed"; case .withdrawn: "Withdrawn"; case .rumour: "Rumour"
            }
        }
    }
    enum Board: String, Codable, CaseIterable {
        case main, bseSME, nseEmerge, sme, nyse, nasdaq, other
        var word: String {
            switch self {
            case .main: "Mainboard"; case .bseSME: "BSE SME"; case .nseEmerge: "NSE Emerge"; case .sme: "SME, exchange not named yet"
            case .nyse: "NYSE"; case .nasdaq: "Nasdaq"; case .other: "Other US"
            }
        }
        var market: Mkt { switch self { case .main, .bseSME, .nseEmerge, .sme: .india; default: .us } }
        var small: Bool { self == .bseSME || self == .nseEmerge || self == .sme }
    }
    enum Kind: String, Codable, CaseIterable {
        case shares, foreign, direct, shell
        var word: String { switch self { case .shares: "IPO"; case .foreign: "Foreign company (ADR)"; case .direct: "Direct listing"; case .shell: "SPAC (empty shell)" } }
    }

    var id: String
    var market: Mkt
    var name: String
    var symbol: String? = nil
    var isin: String? = nil
    var state: State
    var board: Board
    var kind: Kind = .shares
    var sector: String? = nil
    var industry: String? = nil

    var size: Double? = nil
    var low: Double? = nil, high: Double? = nil
    var firstLow: Double? = nil, firstHigh: Double? = nil
    var price: Double? = nil
    var opens: String? = nil, closes: String? = nil, allots: String? = nil, refunds: String? = nil, lists: String? = nil, files: String? = nil
    var least: Double? = nil
    var lot: Double? = nil
    var face: Double? = nil, tick: Double? = nil
    var demand: Double? = nil
    var first: Double? = nil
    var dayOne: Double? = nil
    var shares: Double? = nil, offered: Double? = nil
    var papers: [MktLink] = []
    var registrar: String? = nil, registrarSite: String? = nil
    var source: String
    var seen: Date

    var issue: Double? { price ?? (state == .listed ? high : nil) }
    var top: Double? { price ?? high }
    var ticket: Double? { least.flatMap { n in top.map { n * $0 } } }
    var dayGain: Double? { (dayOne ?? first).flatMap { f in issue.flatMap { $0 > 0 ? (f / $0 - 1) * 100 : nil } } }
    func since(_ now: Double?) -> Double? { now.flatMap { n in issue.flatMap { $0 > 0 ? (n / $0 - 1) * 100 : nil } } }
    var revision: Double? {
        guard market == .us, let p = price, let a = firstLow ?? low, let b = firstHigh ?? high, a > 0, b >= a else { return nil }
        return p > b ? (p / b - 1) * 100 : p < a ? (p / a - 1) * 100 : 0
    }
    var priceText: String {
        if let p = price { return MktSay.money(p, market) }
        guard let b = high else { return "Not announced" }
        if let a = low, a != b { return "\(MktSay.money(a, market)) to \(MktSay.money(b, market).dropFirst(market.sign.count))" }
        return MktSay.money(b, market)
    }

    func now(_ d: Date) -> State {
        switch state { case .withdrawn, .postponed, .rumour, .listed: return state; default: break }
        let k = MktClock.key(d, market), min = MktClock.minute(d, market)
        if first != nil { return .listed }
        if let l = lists, k > l || (k == l && market == .india && min >= 600) { return .listed }
        if market == .us { return state == .filed ? .filed : price != nil ? .priced : .upcoming }
        if let a = allots, k > a { return .allotted }
        if let c = closes, k > c || (k == c && min >= 1020) { return .closed }
        if let o = opens, k > o || (k == o && min >= 600) { return .open }
        return state == .filed ? .filed : .upcoming
    }

    func with(_ n: MktIPO) -> MktIPO {
        var o = n
        o.id = id
        o.symbol = n.symbol ?? symbol; o.isin = n.isin ?? isin; o.sector = n.sector ?? sector; o.industry = n.industry ?? industry
        o.size = n.size ?? size; o.low = n.low ?? low; o.high = n.high ?? high; o.price = n.price ?? price
        o.firstLow = firstLow ?? low ?? n.firstLow ?? n.low; o.firstHigh = firstHigh ?? high ?? n.firstHigh ?? n.high
        o.opens = n.opens ?? opens; o.closes = n.closes ?? closes; o.allots = n.allots ?? allots; o.refunds = n.refunds ?? refunds
        o.lists = n.lists ?? lists; o.files = n.files ?? files
        o.least = n.least ?? least; o.lot = n.lot ?? lot; o.face = n.face ?? face; o.tick = n.tick ?? tick
        o.demand = n.demand ?? demand; o.first = n.first ?? first; o.dayOne = n.dayOne ?? dayOne
        o.shares = n.shares ?? shares; o.offered = n.offered ?? offered
        o.papers = papers.filter { p in !n.papers.contains { $0.name == p.name } } + n.papers
        o.registrar = n.registrar ?? registrar; o.registrarSite = n.registrarSite ?? registrarSite
        if n.board == .sme, board.small { o.board = board }
        if n.board == .other { o.board = board }
        if n.kind == .shares { o.kind = kind }
        if n.state == .filed, state != .filed { o.state = state }
        return o
    }
}

struct MktIPODay: Equatable, Identifiable {
    var name: String
    var day: String
    var guess = false
    var note: String? = nil
    var id: String { name }
}

extension MktIPO {
    func days() -> [MktIPODay] {
        var o: [MktIPODay] = []
        let b = MktIPOBook.on(opens ?? lists ?? "9999")
        func put(_ n: String, _ d: String?, _ guess: String? = nil, _ note: String? = nil) {
            if let d { o.append(MktIPODay(name: n, day: d, note: note)) } else if let guess { o.append(MktIPODay(name: n, day: guess, guess: true, note: note)) }
        }
        if market == .us {
            put("Papers filed", files); put("Bids open", opens); put("Bids close", closes); put("First day of trading", lists)
            if kind != .direct, let l = lists { put("Early owners may sell", nil, MktClock.later(l, b.usLock, .us), "Usually about \(b.usLock) days. The exact day is in the prospectus.") }
            return o
        }
        put("Papers filed", files); put("Opens", opens); put("Closes", closes)
        let allot = allots ?? closes.flatMap { MktClock.trading(after: $0, b.allotAfter, .india) }
        let list = lists ?? closes.flatMap { MktClock.trading(after: $0, b.listAfter, .india) }
        put("Allotment", allots, allot); put("Refunds", refunds); put("Listing", lists, list)
        if let a = allot, !board.small {
            put("Half of the anchor shares free", nil, MktClock.later(a, b.anchorLock[0], .india), "If big funds bought before the opening. Counted from allotment.")
            put("Rest of the anchor shares free", nil, MktClock.later(a, b.anchorLock[1], .india))
        }
        return o
    }
}
extension MktClock {
    static func trading(after k: String, _ n: Int, _ m: Mkt) -> String? {
        guard var d = date(k, 720, m) else { return nil }
        var left = n
        for _ in 0..<60 where left > 0 {
            guard let next = calendar(m).date(byAdding: .day, value: 1, to: d) else { return nil }
            d = next
            if session(key(d, m), m) != nil { left -= 1 }
        }
        return left == 0 ? key(d, m) : nil
    }
    static func later(_ k: String, _ n: Int, _ m: Mkt) -> String? {
        date(k, 720, m).flatMap { calendar(m).date(byAdding: .day, value: n, to: $0) }.map { key($0, m) }
    }
}

enum MktBidder: String, Codable, CaseIterable, Identifiable {
    case retail, small, big, employee, owner, funds
    var id: String { rawValue }
    var word: String {
        switch self {
        case .retail: "Retail"; case .small: "Small NII"; case .big: "Big NII"; case .employee: "Employee"; case .owner: "Shareholder of the parent"; case .funds: "Big funds (QIB)"
        }
    }
    var says: String {
        switch self {
        case .retail: "People who ask for up to ₹2 lakh. If too many ask, a draw decides, and each winner gets one lot."
        case .small: "Bids above ₹2 lakh and up to ₹10 lakh. If too many ask, a draw decides who gets the smallest size of this group."
        case .big: "Bids above ₹10 lakh. If too many ask, a draw decides who gets the smallest size of this group."
        case .employee: "Only for staff of the company, when the prospectus sets shares aside for them."
        case .owner: "Only for people who already own shares of the listed parent company, when the prospectus says so."
        case .funds: "Mutual funds, insurers, banks and foreign funds. They get their part by the lead bankers' rules, not by a draw."
        }
    }
}

struct MktIPOBook: Equatable {
    struct Part: Equatable { var name: String; var share: String; var note: String? = nil }
    var from: String
    var retailMost = 200_000.0, smallMost = 1_000_000.0
    var allotAfter = 1, listAfter = 3
    var anchorLock = [30, 90]
    var usLock = 180
    var main: [Part], young: [Part], sme: [Part]
    var source: MktLink

    static let all: [MktIPOBook] = [
        MktIPOBook(from: "2026-03-21",
                   main: [Part(name: "Big funds", share: "At most 50%", note: "Up to 60% of this part can go to anchor investors, one working day before the opening."),
                          Part(name: "NII", share: "At least 15%", note: "One third for bids of ₹2 to 10 lakh, two thirds for larger ones."),
                          Part(name: "Retail", share: "At least 35%")],
                   young: [Part(name: "Big funds", share: "At least 75%", note: "The company does not meet the usual profit rule."),
                           Part(name: "NII", share: "At most 15%"), Part(name: "Retail", share: "At most 10%")],
                   sme: [Part(name: "Big funds", share: "At most 50%"), Part(name: "NII", share: "At least 15%", note: "Bids of more than two lots."),
                         Part(name: "Retail", share: "At least 35%", note: "People who ask for the smallest size, which is above ₹2 lakh.")],
                   source: MktLink(name: "SEBI's rules for issues, as changed up to 21 March 2026", link: "https://www.saoicmai.in/pdf/SEBI_ICDR%20_Amended%20upto%20March%2021,%202026.pdf")),
    ]
    static func on(_ day: String) -> MktIPOBook { all.last { $0.from <= day } ?? all[0] }
}

struct MktBid: Equatable { var shares: Double; var money: Double; var most: Double?; var mostMoney: Double? }
extension MktIPO {
    func bid(_ who: MktBidder) -> MktBid? {
        guard market == .india, let p = top, p > 0, let least, least > 0 else { return nil }
        let step = lot ?? least, b = MktIPOBook.on(opens ?? "9999")
        func up(_ money: Double) -> Double { (money / (step * p) + 1e-9).rounded(.down) * step }
        func make(_ low: Double, _ high: Double?) -> MktBid? {
            if let h = high, h < low { return nil }
            return MktBid(shares: low, money: low * p, most: high, mostMoney: high.map { $0 * p })
        }
        switch who {
        case .retail: return board.small ? make(least, least) : make(least, up(b.retailMost))
        case .small: return board.small ? make(least + step, up(b.smallMost)) : make(up(b.retailMost) + step, up(b.smallMost))
        case .big: return make(up(b.smallMost) + step, nil)
        case .employee, .owner: return make(least, up(b.retailMost))
        case .funds: return nil
        }
    }
}

enum MktIPORead {
    static let sources: [Mkt: String] = [.india: "Upstox", .us: "Massive"]

    static func india(_ state: String, small: Bool, page: Int = 1) -> MktAsk? {
        MktAsk(.upstox, "/v2/ipos", [("status", state), ("issue_type", small ? "sme" : "regular"), ("page_number", "\(page)"), ("records", "30")])
    }
    static func india(one slug: String) -> MktAsk? { MktAsk(.upstox, "/v2/ipos/\(MktAsk.part(slug))") }
    static func us(from: String, to: String) -> MktAsk? {
        var q: [(String, String)] = [("listing_date.gte", from), ("listing_date.lte", to)]
        q.append(("order", "desc")); q.append(("limit", "1000")); q.append(("sort", "listing_date"))
        return MktAsk(.massive, "/vX/reference/ipos", q)
    }
    static func usWaiting() -> MktAsk? { MktAsk(.massive, "/vX/reference/ipos", [("ipo_status", "pending"), ("limit", "1000")]) }
    static func calendar(from: String, to: String) -> MktAsk? { MktAsk(.finnhub, "/api/v1/calendar/ipo", [("from", from), ("to", to)]) }
    static func filed(from: String, to: String) -> MktAsk? {
        MktAsk(.secSearch, "/LATEST/search-index", [("q", "\"initial public offering\""), ("forms", "S-1,F-1"), ("startdt", from), ("enddt", to)])
    }

    private static func key(_ v: Any?) -> String? {
        guard let s = MktRead.str(v), s.count >= 10 else { return nil }
        let k = String(s.prefix(10))
        return k.split(separator: "-").count == 3 && k.allSatisfy { $0.isNumber || $0 == "-" } ? k : nil
    }

    static func upstox(_ j: [String: Any], _ now: Date) -> MktIPO? {
        guard let slug = MktRead.str(j["id"]), let name = MktRead.str(j["name"]) else { return nil }
        let place = (MktRead.str(j["listing_exchange"]) ?? "").uppercased(), small = (MktRead.str(j["issue_type"]) ?? "").lowercased() == "sme"
        let state: MktIPO.State
        switch (MktRead.str(j["status"]) ?? "").lowercased() {
        case "open": state = .open; case "closed": state = .closed; case "listed": state = .listed; case "withdrawn": state = .withdrawn; default: state = .upcoming
        }
        var o = MktIPO(id: "india:\(slug)", market: .india, name: tidy(name), state: state,
                       board: !small ? .main : place.contains("BSE") ? .bseSME : place.contains("NSE") ? .nseEmerge : .sme, source: "Upstox", seen: now)
        let t = j["timeline"] as? [String: Any] ?? [:], r = j["registrar_info"] as? [String: Any] ?? [:]
        o.symbol = MktRead.str(j["symbol"]); o.isin = MktRead.str(j["isin"]); o.industry = MktRead.str(j["industry"])
        o.sector = sector(o.industry, name)
        o.size = MktRead.above(j["issue_size"]).map { $0 * 1e7 }
        o.low = MktRead.above(j["minimum_price"]); o.high = MktRead.above(j["maximum_price"]); o.price = MktRead.above(j["cut_off_price"])
        o.opens = key(j["bidding_start_date"]) ?? key(t["application_start_date"]); o.closes = key(j["bidding_end_date"]) ?? key(t["application_end_date"])
        o.allots = key(t["allotment_date"]) ?? key(t["allotment_start_date"]); o.refunds = key(t["refund_initiation_date"]); o.lists = key(t["listing_date"])
        o.least = MktRead.above(j["minimum_quantity"]); o.lot = MktRead.above(j["lot_size"]); o.face = MktRead.above(j["face_value"]); o.tick = MktRead.above(j["tick_size"])
        o.demand = state == .upcoming ? nil : MktRead.num(j["total_subscription"])
        o.first = MktRead.above(j["listing_price"])
        for (n, k) in [("Final prospectus (RHP)", "rhp_url"), ("Draft prospectus (DRHP)", "drhp_url")] {
            if let u = MktRead.str(j[k]), u.hasPrefix("https://") { o.papers.append(MktLink(name: n, link: u)) }
        }
        o.registrar = MktRead.str(r["registrar"]) ?? MktRead.str(r["name"])
        if let s = MktRead.str(r["website"]) { o.registrarSite = s.hasPrefix("http") ? s : "https://" + s }
        return o
    }
    static func upstox(list d: Data, _ now: Date) -> (issues: [MktIPO], pages: Int) {
        guard let j = MktRead.json(d) else { return ([], 0) }
        let page = (j["meta_data"] as? [String: Any])?["page"] as? [String: Any]
        return ((j["data"] as? [[String: Any]] ?? []).compactMap { upstox($0, now) }, Int(MktRead.num(page?["total_pages"]) ?? 1))
    }
    static func upstox(one d: Data, _ now: Date) -> MktIPO? { (MktRead.json(d)?["data"] as? [String: Any]).flatMap { upstox($0, now) } }

    static func massive(_ d: Data, _ now: Date) -> [MktIPO] {
        let today = MktClock.key(now, .us)
        return ((MktRead.json(d)?["results"] as? [[String: Any]]) ?? []).compactMap { j in
            guard let name = MktRead.str(j["issuer_name"]) else { return nil }
            let word = (MktRead.str(j["ipo_status"]) ?? "").lowercased(), lists = key(j["listing_date"]), about = (MktRead.str(j["security_description"]) ?? "") + " " + (MktRead.str(j["security_type"]) ?? "")
            let final = MktRead.above(j["final_issue_price"]), place = (MktRead.str(j["primary_exchange"]) ?? "").uppercased()
            let state: MktIPO.State
            switch word {
            case "withdrawn": state = .withdrawn; case "postponed": state = .postponed; case "rumor": state = .rumour
            case "history": state = .listed
            case "new": state = lists.map { $0 <= today } ?? false ? .listed : .priced
            default: state = final != nil ? .priced : .upcoming
            }
            let t = MktRead.str(j["ticker"])
            var o = MktIPO(id: "us:\(t ?? short(name))", market: .us, name: tidy(name), symbol: t, isin: MktRead.str(j["isin"]), state: state,
                           board: place.hasPrefix("XNAS") || place.contains("NASDAQ") ? .nasdaq : place.hasPrefix("XNYS") || place.contains("NEW YORK") || place == "NYSE" ? .nyse : .other, source: "Massive", seen: now)
            o.kind = word == "direct_listing_process" ? .direct : shell(name) ? .shell : about.uppercased().contains("ADR") || about.lowercased().contains("depositary") ? .foreign : .shares
            o.sector = o.kind == .shell ? nil : sector(nil, name)
            o.size = MktRead.above(j["total_offer_size"]); o.low = MktRead.above(j["lowest_offer_price"]); o.high = MktRead.above(j["highest_offer_price"]); o.price = final
            o.opens = key(j["issue_start_date"]); o.closes = key(j["issue_end_date"]); o.lists = lists; o.files = key(j["announced_date"])
            o.least = 1; o.lot = MktRead.above(j["lot_size"]); o.shares = MktRead.above(j["shares_outstanding"]); o.offered = MktRead.above(j["max_shares_offered"])
            return o
        }
    }

    static func finnhub(_ d: Data, _ now: Date) -> [MktIPO] {
        ((MktRead.json(d)?["ipoCalendar"] as? [[String: Any]]) ?? []).compactMap { j in
            guard let name = MktRead.str(j["name"]) else { return nil }
            let t = MktRead.str(j["symbol"]), place = (MktRead.str(j["exchange"]) ?? "").uppercased(), day = key(j["date"])
            let p = (MktRead.str(j["price"]) ?? "").split(separator: "-").compactMap { Double($0.trimmingCharacters(in: .whitespaces)) }.filter { $0 > 0 }
            let state: MktIPO.State
            switch (MktRead.str(j["status"]) ?? "").lowercased() {
            case "priced": state = .priced; case "withdrawn": state = .withdrawn; case "filed": state = .filed; default: state = .upcoming
            }
            var o = MktIPO(id: "us:\(t ?? short(name))", market: .us, name: tidy(name), symbol: t, state: state,
                           board: place.contains("NASDAQ") ? .nasdaq : place.contains("NYSE") || place.contains("NEW YORK") ? .nyse : .other, source: "Finnhub", seen: now)
            o.kind = shell(name) ? .shell : .shares
            o.sector = o.kind == .shell ? nil : sector(nil, name)
            if p.count == 2 { o.low = p.min(); o.high = p.max() } else if let x = p.first { if state == .priced { o.price = x } else { o.low = x; o.high = x } }
            o.size = MktRead.above(j["totalSharesValue"]); o.offered = MktRead.above(j["numberOfShares"]); o.least = 1
            if state == .filed { o.files = day } else if state != .withdrawn { o.lists = day }
            return o
        }
    }

    static func edgar(_ d: Data, _ now: Date) -> [MktIPO] {
        var seen = Set<String>()
        let hits = ((MktRead.json(d)?["hits"] as? [String: Any])?["hits"] as? [[String: Any]]) ?? []
        return hits.compactMap { $0["_source"] as? [String: Any] }.sorted { (MktRead.str($0["file_date"]) ?? "") > (MktRead.str($1["file_date"]) ?? "") }.compactMap { s in
            guard let cik = (s["ciks"] as? [String])?.first, let full = (s["display_names"] as? [String])?.first, let day = key(s["file_date"]), seen.insert(cik).inserted else { return nil }
            let parts = full.components(separatedBy: "  ").map { $0.trimmingCharacters(in: .whitespaces) }.filter { !$0.isEmpty }
            guard let name = parts.first else { return nil }
            let t = parts.dropFirst().first { $0.hasPrefix("(") && !$0.hasPrefix("(CIK") }.map { $0.dropFirst().dropLast().split(separator: ",")[0].trimmingCharacters(in: .whitespaces) }
            let sic = (s["sics"] as? [String])?.first, form = MktRead.str(s["form"]) ?? "S-1", adsh = MktRead.str(s["adsh"]) ?? ""
            var o = MktIPO(id: "us:\(t ?? short(name))", market: .us, name: tidy(name), symbol: t, state: .filed, board: .other, source: "SEC", seen: now)
            o.kind = sic == "6770" || shell(name) ? .shell : form.hasPrefix("F-1") ? .foreign : .shares
            o.sector = o.kind == .shell ? nil : sic.flatMap(sector(sic:)) ?? sector(nil, name)
            o.files = day; o.least = 1
            if let n = Int(cik), !adsh.isEmpty {
                o.papers = [MktLink(name: "Prospectus (\(form))", link: "https://www.sec.gov/Archives/edgar/data/\(n)/\(adsh.replacingOccurrences(of: "-", with: ""))/\(adsh)-index.htm")]
            }
            return o
        }
    }

    static func merge(_ old: [MktIPO], _ new: [MktIPO]) -> [MktIPO] {
        var out = old, at: [String: Int] = [:]
        func names(_ i: MktIPO) -> [String] {
            var n = [i.id, "\(i.market.rawValue):n:\(short(i.name))"]
            if let s = i.symbol { n.append("\(i.market.rawValue):s:\(s)") }
            return n
        }
        for (i, x) in out.enumerated() { for n in names(x) where at[n] == nil { at[n] = i } }
        for x in new {
            if let i = names(x).lazy.compactMap({ at[$0] }).first {
                if rank(x) >= rank(out[i]) { out[i] = out[i].with(x) } else {
                    var o = x.with(out[i]).keeping(out[i].id)
                    if let l = out[i].firstLow ?? out[i].low { o.firstLow = l; o.firstHigh = out[i].firstHigh ?? out[i].high }
                    out[i] = o
                }
                for n in names(out[i]) where at[n] == nil { at[n] = i }
            } else {
                out.append(x)
                for n in names(x) where at[n] == nil { at[n] = out.count - 1 }
            }
        }
        return out
    }
    private static func rank(_ i: MktIPO) -> Int { ["SEC": 0, "Alpha Vantage": 1, "Finnhub": 1, "Massive": 2, "Upstox": 2][i.source] ?? 0 }

    static func shell(_ name: String) -> Bool {
        let n = name.lowercased()
        return n.contains("acquisition co") || n.contains("blank check") || (n.contains("acquisition") && (n.hasSuffix("corp") || n.hasSuffix("corp.") || n.hasSuffix("limited") || n.hasSuffix("inc.")))
    }
    static func short(_ name: String) -> String {
        let drop: Set<String> = ["ltd", "limited", "inc", "corp", "corporation", "plc", "co", "company", "holdings", "group", "the", "llc", "nv", "sa", "ag", "class", "ipo"]
        return name.lowercased().split { !$0.isLetter && !$0.isNumber }.map(String.init).filter { !drop.contains($0) }.joined(separator: "-")
    }
    static func names(_ title: String, _ company: String) -> Bool {
        let c = short(company)
        return c.count > 3 && "-\(short(title))-".contains("-\(c)-")
    }
    static func tidy(_ name: String) -> String {
        var n = name.trimmingCharacters(in: .whitespaces)
        for end in [" IPO", " Limited", " Ltd.", " Ltd"] where n.hasSuffix(end) && n.count > end.count + 2 { n = String(n.dropLast(end.count)) }
        return n
    }
    static func sector(_ industry: String?, _ name: String) -> String? {
        for text in [industry, name].compactMap({ $0?.lowercased() }) {
            if let s = MktSector.words.first(where: { s in s.words.contains { MktText.holds(text, $0) } }) { return s.sector }
            if let s = more.first(where: { m in m.words.contains { text.contains($0) } }) { return s.sector }
        }
        return nil
    }
    private static let more: [(sector: String, words: [String])] = [
        ("Health", ["health", "medic", "pharma", "therapeutic", "bio", "diagnos", "surgical", "clinic"]), ("Technology", ["technolog", "information tech", "computer", "digital", "data ", "it -"]),
        ("Finance", ["financ", "capital market", "wealth", "broking", "credit"]), ("Building", ["construct", "engineering & c", "infra", "property", "developer", "building", "tiles", "pipes"]),
        ("Everyday goods", ["food", "consumer", "textile", "apparel", "garment", "jewel", "furnish", "agro", "personal care", "home"]), ("Shops and web", ["retail", "commerce", "restaurant", "hotel", "travel", "leisure"]),
        ("Industry", ["industrial", "machinery", "capital goods", "manufactur", "chemical", "plastic", "packag", "electrical", "logistic", "transport", "engineer", "services"]),
        ("Energy", ["energy", "renewable", "petro", "utilit"]), ("Metals", ["alloy", "iron"]), ("Cars", ["automobile", "automotive", "vehicle"]), ("Telecom and media", ["entertain", "publish", "communicat", "advert"]),
    ]
    static func sector(sic s: String) -> String? {
        guard let n = Int(s) else { return nil }
        switch n {
        case 3674: return "Chips"
        case 2830...2836, 3840...3851, 5122, 8000...8099, 8731, 6324: return "Health"
        case 3570...3579, 3660...3679, 7370...7379: return "Technology"
        case 6020...6039, 6712: return "Banks"
        case 6100...6499, 6700...6769, 6771...6799: return "Finance"
        case 1200...1399, 2900...2999, 4900...4991: return "Energy"
        case 3711...3716, 5500...5531: return "Cars"
        case 1000...1099, 3300...3399: return "Metals"
        case 1500...1799, 3200...3299, 6500...6553: return "Building"
        case 4800...4899, 7810...7841, 2700...2799: return "Telecom and media"
        case 2000...2199, 2300...2399, 2840...2844: return "Everyday goods"
        case 5200...5499, 5600...5999, 7000...7011: return "Shops and web"
        case 6770: return nil
        case 100...9999: return "Industry"
        default: return nil
        }
    }
}
extension MktIPO {
    func keeping(_ i: String) -> MktIPO { var o = self; o.id = i; return o }
}

struct MktIPOFilter: Codable, Equatable {
    enum Part: String, Codable, CaseIterable, Identifiable {
        case now, coming, waiting, listed, filed, all
        var id: String { rawValue }
        var word: String { switch self { case .now: "Open"; case .coming: "Upcoming"; case .waiting: "Closed"; case .listed: "Listed"; case .filed: "Filed"; case .all: "All" } }
        func holds(_ s: MktIPO.State) -> Bool {
            switch self {
            case .now: s == .open || s == .priced; case .coming: s == .upcoming; case .waiting: s == .closed || s == .allotted
            case .listed: s == .listed; case .filed: s == .filed; case .all: s != .rumour
            }
        }
    }
    enum Size: Int, Codable, CaseIterable, Identifiable {
        case small, middle, large, huge
        var id: Int { rawValue }
        static let steps: [Mkt: [Double]] = [.india: [250e7, 1000e7, 5000e7], .us: [100e6, 1e9, 5e9]]
        static func of(_ v: Double, _ m: Mkt) -> Size { Size(rawValue: steps[m]!.filter { v >= $0 }.count)! }
        func word(_ m: Mkt?) -> String {
            let name = ["Small", "Middle", "Large", "Very large"][rawValue]
            guard let m else { return name }
            let s = Size.steps[m]!.map { MktSay.big($0, m) }
            return self == .small ? "Under \(s[0])" : self == .huge ? "\(s[2]) and more" : "\(s[rawValue - 1]) to \(s[rawValue].dropFirst(m.sign.count))"
        }
    }
    enum Ticket: Int, Codable, CaseIterable, Identifiable {
        case one, some, much
        var id: Int { rawValue }
        var word: String { ["Up to ₹15,000", "₹15,000 to 2 lakh", "Above ₹2 lakh"][rawValue] }
        static func of(_ v: Double) -> Ticket { v <= 15_000 ? .one : v <= 200_000 ? .some : .much }
    }
    enum Demand: Int, Codable, CaseIterable, Identifiable {
        case under, few, ten, hundred
        var id: Int { rawValue }
        var word: String { ["Less than offered", "1 to 10 times", "10 to 100 times", "More than 100 times"][rawValue] }
        static func of(_ v: Double) -> Demand { v < 1 ? .under : v < 10 ? .few : v <= 100 ? .ten : .hundred }
    }
    enum Against: Int, Codable, CaseIterable, Identifiable {
        case below, inside, above
        var id: Int { rawValue }
        var word: String { ["Below the range", "Within the range", "Above the range"][rawValue] }
        static func of(_ v: Double) -> Against { v < 0 ? .below : v > 0 ? .above : .inside }
    }
    enum Start: Int, Codable, CaseIterable, Identifiable {
        case up, down
        var id: Int { rawValue }
        var word: String { ["Rose on the first day", "Fell on the first day"][rawValue] }
    }
    enum Sort: String, Codable, CaseIterable, Identifiable {
        case closing, rating, listing, size, demand, against, ticket, first, since, known, name
        var id: String { rawValue }
        var word: String {
            switch self {
            case .closing: "Next date"; case .rating: "Best rating"; case .listing: "Newest listing"; case .size: "Largest issue"; case .demand: "Most demand"; case .against: "Price against range"
            case .ticket: "Smallest amount"; case .first: "First-day change"; case .since: "Change since issue"; case .known: "Most scores filled"; case .name: "Name"
            }
        }
        static func offered(_ m: Mkt?) -> [Sort] { allCases.filter { s in !(m == .us && (s == .demand || s == .ticket)) && !(m == .india && s == .against) } }
    }

    var market: Mkt? = nil
    var part = Part.all
    var states: Set<MktIPO.State> = []
    var boards: Set<MktIPO.Board> = []
    var kinds: Set<MktIPO.Kind> = []
    var sectors: Set<String> = []
    var sizes: Set<Size> = []
    var tickets: Set<Ticket> = []
    var demands: Set<Demand> = []
    var against: Set<Against> = []
    var starts: Set<Start> = []
    var fresh: Bool? = nil
    var earning: Bool? = nil
    var watching = false
    var words = ""
    var sort = Sort.closing

    var count: Int {
        var n = 0
        for on in [!states.isEmpty, !boards.isEmpty, !kinds.isEmpty, !sectors.isEmpty, !sizes.isEmpty, !tickets.isEmpty, !demands.isEmpty, !against.isEmpty, !starts.isEmpty, fresh != nil, earning != nil, watching] where on { n += 1 }
        return n
    }
    mutating func clear() { let old = self; self = MktIPOFilter(); market = old.market; part = old.part; sort = old.sort; words = old.words }

    func keep(_ i: MktIPO, _ sheet: MktSheet?, watched: Set<String>, now: Date) -> Bool? {
        let s = i.now(now), w = words.trimmingCharacters(in: .whitespaces)
        guard market == nil || i.market == market, part.holds(s), states.isEmpty || states.contains(s), boards.isEmpty || boards.contains(i.board), kinds.isEmpty || kinds.contains(i.kind),
              !watching || watched.contains(i.id), w.isEmpty || i.name.range(of: w, options: .caseInsensitive) != nil || i.symbol?.range(of: w, options: .caseInsensitive) != nil else { return false }
        var asked: [Bool?] = []
        if !sectors.isEmpty { asked.append(i.sector.map(sectors.contains)) }
        if !sizes.isEmpty { asked.append(i.size.map { sizes.contains(Size.of($0, i.market)) }) }
        if !tickets.isEmpty { asked.append(i.market == .india ? i.ticket.map { tickets.contains(Ticket.of($0)) } : false) }
        if !demands.isEmpty { asked.append(i.market == .india ? i.demand.map { demands.contains(Demand.of($0)) } : false) }
        if !against.isEmpty { asked.append(i.market == .us ? i.revision.map { against.contains(Against.of($0)) } : false) }
        if !starts.isEmpty { asked.append(i.dayGain.map { starts.contains($0 >= 0 ? .up : .down) }) }
        if let f = fresh { asked.append(sheet?.values["fresh"].map { ($0 >= 50) == f }) }
        if let e = earning { asked.append(sheet?.values["profit"].map { ($0 > 0) == e }) }
        if asked.contains(where: { $0 == false }) { return false }
        return asked.contains(where: { $0 == nil }) ? nil : true
    }

    struct Found: Equatable { var issues: [MktIPO]; var unknown: Int }
    func find(_ all: [MktIPO], _ sheets: [String: MktSheet], watched: Set<String> = [], prices: [String: Double] = [:], rated: (MktIPO) -> Double? = { _ in nil }, now: Date) -> Found {
        var kept: [MktIPO] = [], unknown = 0
        for i in all { switch keep(i, sheets[i.id], watched: watched, now: now) { case true: kept.append(i); case nil: unknown += 1; default: break } }
        func by(_ v: (MktIPO) -> Double?, up: Bool = false) -> [MktIPO] {
            kept.map { ($0, v($0)) }.sorted { a, b in
                switch (a.1, b.1) {
                case let (x?, y?): return x == y ? a.0.name < b.0.name : up ? x < y : x > y
                case (nil, nil): return a.0.name < b.0.name
                default: return a.1 != nil
                }
            }.map(\.0)
        }
        let today = MktClock.key(now, .india)
        func number(_ k: String?) -> Double? { k.flatMap { Double($0.replacingOccurrences(of: "-", with: "")) } }
        switch sort {
        case .closing:
            func next(_ i: MktIPO) -> String? { i.days().filter { !$0.name.contains("anchor") && !$0.name.contains("owners") && $0.day >= today }.map(\.day).min() }
            let ahead = kept.map { ($0, next($0)) }
            return Found(issues: ahead.filter { $0.1 != nil }.sorted { ($0.1!, $0.0.name) < ($1.1!, $1.0.name) }.map(\.0)
                         + ahead.filter { $0.1 == nil }.map(\.0).sorted { ($0.lists ?? $0.closes ?? $0.files ?? "", $1.name) > ($1.lists ?? $1.closes ?? $1.files ?? "", $0.name) }, unknown: unknown)
        case .rating: return Found(issues: by(rated), unknown: unknown)
        case .listing: return Found(issues: by { number($0.lists) }, unknown: unknown)
        case .size: return Found(issues: by { i in i.size.map { i.market == .us ? $0 * 90 : $0 } }, unknown: unknown)
        case .demand: return Found(issues: by { $0.demand }, unknown: unknown)
        case .against: return Found(issues: by { $0.revision }, unknown: unknown)
        case .ticket: return Found(issues: by({ $0.market == .india ? $0.ticket : nil }, up: true), unknown: unknown)
        case .first: return Found(issues: by { $0.dayGain }, unknown: unknown)
        case .since: return Found(issues: by { $0.since(prices[$0.id]) }, unknown: unknown)
        case .known: return Found(issues: by { i in Double(MktMeasure.of(i).filter { MktFacts.read($0, i, sheets[i.id], .init()).known }.count) }, unknown: unknown)
        case .name: return Found(issues: kept.sorted { $0.name < $1.name }, unknown: unknown)
        }
    }
}
