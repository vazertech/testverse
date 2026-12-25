import Foundation
#if canImport(FoundationXML)
import FoundationXML
#endif

enum MktText {
    static let months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
    static func month(_ s: String) -> Int? {
        let t = s.lowercased()
        guard t.count >= 3, t.allSatisfy(\.isLetter), let i = months.firstIndex(of: String(t.prefix(3))) else { return nil }
        let full = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"][i]
        return t.count == 3 || full.hasPrefix(t) ? i + 1 : nil
    }

    static func plain(_ s: String) -> String {
        var out = "", tag = false
        for c in s { if c == "<" { tag = true; out += " " } else if c == ">", tag { tag = false } else if !tag { out.append(c) } }
        if out.contains("&") { out = entities(entities(out)) }
        return out.split(whereSeparator: { $0.isWhitespace || $0 == "\u{feff}" }).joined(separator: " ")
    }
    private static let named = ["amp": "&", "lt": "<", "gt": ">", "quot": "\"", "apos": "'", "nbsp": " ", "rsquo": "’", "lsquo": "‘", "rdquo": "”", "ldquo": "“", "ndash": "–", "mdash": "—", "hellip": "…", "pound": "£", "euro": "€"]
    private static func entities(_ s: String) -> String {
        var out = "", rest = Substring(s)
        while let a = rest.firstIndex(of: "&") {
            out += rest[..<a]
            let tail = rest[rest.index(after: a)...]
            if let z = tail.prefix(9).firstIndex(of: ";") {
                let n = String(tail[..<z])
                var got = named[n]
                if n.hasPrefix("#x") || n.hasPrefix("#X") { got = UInt32(n.dropFirst(2), radix: 16).flatMap(Unicode.Scalar.init).map { String(Character($0)) } }
                else if n.hasPrefix("#") { got = UInt32(n.dropFirst()).flatMap(Unicode.Scalar.init).map { String(Character($0)) } }
                if let g = got { out += g; rest = tail[tail.index(after: z)...]; continue }
            }
            out += "&"; rest = tail
        }
        return out + rest
    }

    static func holds(_ s: String, _ word: String) -> Bool {
        var from = s.startIndex
        while let r = s.range(of: word, range: from..<s.endIndex) {
            let a = r.lowerBound == s.startIndex ? nil : s[s.index(before: r.lowerBound)], z = r.upperBound == s.endIndex ? nil : s[r.upperBound]
            if a.map({ !$0.isLetter && !$0.isNumber && $0 != "-" }) ?? true, z.map({ !$0.isLetter && !$0.isNumber }) ?? true { return true }
            from = r.upperBound
        }
        return false
    }

    static func date(_ s: String, zone: Int) -> (at: Date, dayOnly: Bool)? {
        let t = s.trimmingCharacters(in: .whitespacesAndNewlines)
        if let iso = MktRead.time(t) { return (iso, false) }
        var day: Int?, month: Int?, year: Int?, clock: [Int]?, off = zone
        for w in t.replacingOccurrences(of: ",", with: " ").split(separator: " ").map(String.init) {
            if w.contains(":") { let p = w.split(separator: ":").compactMap { Int($0) }; if p.count >= 2 { clock = p }; continue }
            if (w.hasPrefix("+") || w.hasPrefix("-")), w.count == 5, let z = Int(w.dropFirst()) { off = (z / 100 * 60 + z % 100) * (w.hasPrefix("-") ? -1 : 1); continue }
            if let z = ["GMT": 0, "UTC": 0, "Z": 0, "IST": 330, "EST": -300, "EDT": -240][w] { off = z; continue }
            for p in w.split(separator: "-").map(String.init) {
                if let n = Int(p) { if n > 1900 { year = n } else if day == nil { day = n } } else if let m = MktText.month(p) { month = m }
            }
        }
        guard let d = day, let m = month, let y = year, (1...31).contains(d) else { return nil }
        let c = clock ?? [0, 0]
        guard let at = MktRead.time(String(format: "%04d-%02d-%02dT%02d:%02d:%02dZ", y, m, d, c[0], c[1], c.count > 2 ? c[2] : 0)) else { return nil }
        return (at.addingTimeInterval(Double(-off * 60)), clock == nil)
    }
}

struct MktNews: Codable, Equatable, Identifiable {
    enum Kind: String, Codable, CaseIterable {
        case news, ipo, filing, official
        var word: String { switch self { case .news: "News"; case .ipo: "IPO"; case .filing: "Filings"; case .official: "Regulators" } }
    }
    var title: String
    var source: String
    var at: Date
    var dayOnly = false
    var link: String
    var market: Mkt
    var kind: Kind
    var symbols: [String] = []
    var sector: String? = nil
    var also: [String] = []
    var id: String { link }

    var tag: String { sector ?? kind.word }
}

struct MktFeed_: Equatable {
    var name: String
    var address: String
    var market: Mkt
    var kind: MktNews.Kind
    var zone = 330
}
enum MktFeedList {
    static let all: [MktFeed_] = [
        MktFeed_(name: "Economic Times", address: "https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms", market: .india, kind: .news),
        MktFeed_(name: "Mint", address: "https://www.livemint.com/rss/markets", market: .india, kind: .news),
        MktFeed_(name: "Economic Times", address: "https://economictimes.indiatimes.com/markets/ipos/fpos/rssfeeds/14655708.cms", market: .india, kind: .ipo),
        MktFeed_(name: "BusinessLine", address: "https://www.thehindubusinessline.com/markets/feeder/default.rss", market: .india, kind: .news),
        MktFeed_(name: "CNBC", address: "https://www.cnbc.com/id/10000664/device/rss/rss.html", market: .us, kind: .news, zone: 0),
        MktFeed_(name: "CNBC", address: "https://www.cnbc.com/id/15839135/device/rss/rss.html", market: .us, kind: .news, zone: 0),
        MktFeed_(name: "CNBC", address: "https://www.cnbc.com/id/19854910/device/rss/rss.html", market: .us, kind: .news, zone: 0),
        MktFeed_(name: "BSE", address: "https://www.bseindia.com/data/xml/announcements.xml", market: .india, kind: .filing),
        MktFeed_(name: "SEBI", address: "https://www.sebi.gov.in/sebirss.xml", market: .india, kind: .official),
        MktFeed_(name: "Reserve Bank of India", address: "https://www.rbi.org.in/pressreleases_rss.xml", market: .india, kind: .official),
        MktFeed_(name: "Federal Reserve", address: "https://www.federalreserve.gov/feeds/press_all.xml", market: .us, kind: .official, zone: 0),
        MktFeed_(name: "SEC", address: "https://www.sec.gov/news/pressreleases.rss", market: .us, kind: .official, zone: -300),
    ]
}

struct MktFeedItem: Equatable { var title = "", link = "", text = "", date = "" }

final class MktFeedReader: NSObject, XMLParserDelegate {
    private var items: [MktFeedItem] = [], item: MktFeedItem?, path = "", word = ""

    static func read(_ d: Data) -> [MktFeedItem] {
        guard let a = d.firstIndex(of: 60) else { return [] }
        let r = MktFeedReader(), p = XMLParser(data: d.subdata(in: a..<d.endIndex))
        p.delegate = r
        _ = p.parse()
        return r.items
    }
    func parser(_ p: XMLParser, didStartElement e: String, namespaceURI: String?, qualifiedName: String?, attributes: [String: String]) {
        word = ""; path = e.lowercased()
        if path == "item" || path == "entry" { item = MktFeedItem() }
        if path == "link", item != nil, let h = attributes["href"], !h.isEmpty { item?.link = h }
    }
    func parser(_ p: XMLParser, foundCharacters s: String) { word += s }
    func parser(_ p: XMLParser, foundCDATA d: Data) { word += String(decoding: d, as: UTF8.self) }
    func parser(_ p: XMLParser, didEndElement e: String, namespaceURI: String?, qualifiedName: String?) {
        let w = word.trimmingCharacters(in: .whitespacesAndNewlines)
        switch e.lowercased() {
        case "title": item?.title = w
        case "link": if !w.isEmpty { item?.link = w }
        case "description", "summary": item?.text = w
        case "pubdate", "published", "updated", "dc:date": if item?.date.isEmpty == true { item?.date = w }
        case "item", "entry": if let i = item { items.append(i) }; item = nil
        default: break
        }
        word = ""
    }
}

enum MktNewsRead {
    static func stories(_ items: [MktFeedItem], _ f: MktFeed_, now: Date) -> [MktNews] {
        items.compactMap { i in
            guard let u = URL(string: i.link), u.scheme == "https" || u.scheme == "http", let d = MktText.date(i.date, zone: f.zone), d.at < now.addingTimeInterval(86400) else { return nil }
            var title = MktText.plain(i.title), kind = f.kind
            guard !title.isEmpty else { return nil }
            var symbols: [String] = []
            if f.kind == .filing {
                let text = MktText.plain(i.text)
                if text.contains("NAV as on") || text.lowercased().contains("net asset value") { return nil }
                if let a = title.lastIndex(of: "("), title.hasSuffix(")") { title = title[..<a].trimmingCharacters(in: .whitespaces) }
                symbols = companies(in: title, .india)
                title += ": " + filing(text)
            } else {
                symbols = companies(in: title, f.market)
                if symbols.isEmpty { symbols = companies(in: title, f.market == .india ? .us : .india) }
                if kind == .news, isIPO(title) { kind = .ipo }
            }
            return MktNews(title: title, source: f.name, at: min(d.at, now), dayOnly: d.dayOnly, link: i.link, market: f.market, kind: kind, symbols: symbols, sector: f.kind == .official ? nil : sector(title, symbols))
        }
    }

    static func companies(in title: String, _ m: Mkt) -> [String] { MktCompanies.of(m).filter { c in c.words.contains { MktText.holds(title, $0) } }.map(\.id) }

    static func sector(_ title: String, _ symbols: [String]) -> String? {
        if let c = symbols.first.flatMap({ s in MktCompanies.all.first { $0.id == s } }) { return c.sector }
        let t = title.lowercased()
        return MktSector.words.first { $0.words.contains { MktText.holds(t, $0) } }?.sector
    }
    static func isIPO(_ title: String) -> Bool {
        ["IPO", "IPOs", "DRHP", "RHP", "GMP", "SME IPO"].contains { MktText.holds(title, $0) } || title.lowercased().contains("initial public offering") || title.lowercased().contains("public issue")
    }

    static let papers: [(word: String, signs: [String])] = [
        ("board meeting on results", ["board meeting intimation", "to consider and approve the un-audited financial", "to consider and approve the unaudited financial", "to consider and approve the audited financial"]),
        ("results", ["financial result", "un-audited result", "unaudited result", "audited result"]), ("dividend", ["dividend"]), ("bonus or split", ["bonus issue", "stock split", "sub-division"]),
        ("buyback", ["buyback", "buy-back", "buy back"]), ("raising money", ["preferential issue", "rights issue", "qualified institution", "raising of funds", "allotment of"]), ("takeover or stake", ["acquisition", "acquire", "stake", "merger", "amalgamation", "demerger"]),
        ("new order", ["order received", "receipt of order", "awarded", "bagged", "contract", "letter of award", "work order"]), ("credit rating", ["credit rating", "rating"]), ("people at the top", ["resign", "appointment", "cessation", "chief executive", "managing director", "director"]),
        ("talk with investors", ["investor meet", "analyst", "earnings call", "transcript", "investor presentation"]), ("trading window", ["trading window"]), ("court or regulator", ["litigation", "penalty", "show cause", "nclt", "tribunal"]),
        ("board meeting", ["board meeting", "meeting of the board"]), ("shareholder meeting", ["general meeting", "postal ballot", "agm", "egm"]), ("notice in a newspaper", ["newspaper"]), ("answer to the exchange", ["clarification"]),
    ]
    static func filing(_ text: String) -> String {
        let t = text.lowercased()
        return papers.first { $0.signs.contains { t.contains($0) } }?.word ?? "notice to the exchange"
    }

    static func merge(_ all: [MktNews]) -> [MktNews] {
        var out: [MktNews] = [], words: [Set<String>] = []
        for n in all.sorted(by: { ($0.at, $1.link) > ($1.at, $0.link) }) {
            let w = key(n.title)
            if let i = out.indices.first(where: { j in
                if out[j].link == n.link { return true }
                guard out[j].kind != .filing, n.kind != .filing, abs(out[j].at.timeIntervalSince(n.at)) < 86400 * 1.5 else { return false }
                let both = Double(words[j].intersection(w).count), any = Double(words[j].union(w).count)
                return both >= 4 && both / any >= 0.6
            }) {
                if out[i].source != n.source, !out[i].also.contains(n.source) { out[i].also.append(n.source) }
                continue
            }
            out.append(n); words.append(w)
        }
        return out
    }
    private static let small: Set<String> = ["the", "a", "an", "to", "of", "in", "on", "for", "and", "as", "at", "by", "is", "are", "with", "after", "from", "its", "it"]
    private static func key(_ s: String) -> Set<String> { Set(s.lowercased().split { !$0.isLetter && !$0.isNumber }.map(String.init)).subtracting(small) }

    static func top(_ all: [MktNews], _ m: Mkt, now: Date, most: Int = 3, mine: Set<String> = []) -> [MktNews] {
        let market = ["Nifty", "Sensex", "RBI", "SEBI", "FII", "FIIs", "Fed", "S&P 500", "Nasdaq", "Dow", "Treasury", "Wall Street", "Dalal Street"]
        func weight(_ n: MktNews) -> Int {
            n.also.count * 3 + (n.symbols.contains { mine.contains($0) } ? 3 : 0) + (n.symbols.isEmpty ? 0 : 2) + (n.sector == nil ? 0 : 1) + (market.contains { MktText.holds(n.title, $0) } ? 2 : 0)
        }
        var out: [MktNews] = [], used = Set<String>()
        for n in all.filter({ $0.market == m && ($0.kind == .news || $0.kind == .ipo) && now.timeIntervalSince($0.at) < 86400 }).map({ (n: $0, w: weight($0)) }).filter({ $0.w > 0 })
            .sorted(by: { ($0.w, $0.n.at) > ($1.w, $1.n.at) }).map(\.n) {
            if let c = n.symbols.first { if used.contains(c) { continue }; used.insert(c) }
            out.append(n)
            if out.count == most { break }
        }
        return out
    }
}

struct MktNewsFilter: Codable, Equatable {
    var market: Mkt? = nil
    var kinds: Set<MktNews.Kind> = []
    var sectors: Set<String> = []
    var sources: Set<String> = []
    var watching = false
    var words = ""

    var count: Int { (kinds.isEmpty ? 0 : 1) + (sectors.isEmpty ? 0 : 1) + (sources.isEmpty ? 0 : 1) + (watching ? 1 : 0) }
    func keep(_ n: MktNews, watched: Set<String>) -> Bool {
        (market == nil || n.market == market) && (kinds.isEmpty || kinds.contains(n.kind)) && (sectors.isEmpty || n.sector.map(sectors.contains) == true)
            && (sources.isEmpty || sources.contains(n.source) || n.also.contains(where: sources.contains)) && (!watching || n.symbols.contains(where: watched.contains))
            && (words.trimmingCharacters(in: .whitespaces).isEmpty || n.title.range(of: words.trimmingCharacters(in: .whitespaces), options: .caseInsensitive) != nil)
    }
}
