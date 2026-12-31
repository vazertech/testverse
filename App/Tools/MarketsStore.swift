import SwiftUI
#if canImport(UserNotifications)
import UserNotifications
#endif

struct MktSettings: Codable {
    enum Look: String, Codable, CaseIterable { case list, board }
    var look = Look.list
    var watch = MktCompanies.start
    var sample = false
    var starred: Set<String> = []
    var sheets: [String: MktSheet] = [:]
    var plans: [MktPlan] = []
    var keys: [String: String] = [:]
    var ipo = MktIPOFilter()
    var news = MktNewsFilter()
    var bidder = MktBidder.retail
    var beside: [MktItem] = []
    var mix: [MktPart] = []
    var alerts: [MktAlert] = []
    var sieves: [MktSieve] = []
    var chart: [String] = []

    init() {}
    enum CodingKeys: String, CodingKey { case look, watch, sample, starred, sheets, plans, keys, ipo, news, bidder, beside, mix, alerts, sieves, chart }
    init(from d: Decoder) throws {
        let c = try d.container(keyedBy: CodingKeys.self)
        func get<T: Decodable>(_ k: CodingKeys, _ or: T) -> T { ((try? c.decodeIfPresent(T.self, forKey: k)) ?? nil) ?? or }
        look = get(.look, look); watch = get(.watch, watch); sample = get(.sample, sample)
        starred = get(.starred, starred); sheets = get(.sheets, sheets); plans = get(.plans, plans)
        keys = get(.keys, keys); ipo = get(.ipo, ipo); news = get(.news, news); bidder = get(.bidder, bidder)
        beside = get(.beside, beside); mix = get(.mix, mix); alerts = get(.alerts, alerts); sieves = get(.sieves, sieves); chart = get(.chart, chart)
    }
}

enum MktDisk {
    static let folder: URL = {
        let base = (try? FileManager.default.url(for: .applicationSupportDirectory, in: .userDomainMask, appropriateFor: nil, create: true)) ?? FileManager.default.temporaryDirectory
        let f = base.appendingPathComponent("markets", isDirectory: true)
        try? FileManager.default.createDirectory(at: f.appendingPathComponent("bars", isDirectory: true), withIntermediateDirectories: true)
        return f
    }()
    static func read<T: Decodable>(_ name: String, _ t: T.Type) -> T? {
        guard let d = try? Data(contentsOf: folder.appendingPathComponent(name)) else { return nil }
        return try? JSONDecoder().decode(t, from: d)
    }
    static func write<T: Encodable>(_ name: String, _ v: T, keep: Bool = false) {
        guard let d = try? JSONEncoder().encode(v) else { return }
        var u = folder.appendingPathComponent(name)
        guard (try? d.write(to: u, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])) != nil, !keep else { return }
        var r = URLResourceValues()
        r.isExcludedFromBackup = true
        try? u.setResourceValues(r)
    }
    static func safe(_ id: String) -> String { String(id.map { $0.isASCII && ($0.isLetter || $0.isNumber) ? $0 : "_" }) }
}

struct MktKept: Codable {
    var bars: [MktBar]
    var at: Date
    var changed: Date? = nil
}

@MainActor final class Markets: ObservableObject {
    static let shared = Markets()

    @Published var settings: MktSettings { didSet { if !quiet { MktDisk.write("settings.json", settings, keep: true) } } }
    @Published var wanted = false
    @Published private(set) var quotes: [String: MktQuote] = [:]
    @Published private(set) var news: [MktNews] = []
    @Published private(set) var reports: [MktReport] = []
    @Published private(set) var usual: [MktReport] = []
    @Published private(set) var rates = MktRateBook()
    @Published private(set) var economy = MktEconBook()
    @Published private(set) var ipos: [MktIPO] = []
    @Published private(set) var runs: [String: MktRun] = [:]
    @Published private(set) var faults: [String: String] = [:]
    @Published private(set) var busy: Set<String> = []
    @Published private(set) var hasKey: [Mkt: Bool] = [:]
    @Published private(set) var restated: [String: Date] = [:]

    private var quiet = false
    private var done: [String: Date] = [:]
    private var daily: [String: MktKept] = [:]
    private var loose: [String: (at: Date, months: Int, bars: [MktBar])] = [:]
    private var nseAt: Date?
    private var nseNot: Set<String> = []
    private var lines: [String: (at: Date, bars: [MktBar])] = [:]
    private var stale: Set<String> = []
    private var unknown: Set<String> = []
    private var worths: [String: (at: Date, worth: MktIndexWorth)] = [:]
    private var told: [String: Date] = [:]
    private var iexOnly = false
    private let shot = ProcessInfo.processInfo.environment["MOO_SHOT"] != nil

    private init() {
        if ProcessInfo.processInfo.environment["MOO_SHOT"] != nil {
            settings = MktSettings()
            quiet = true
            settings.sample = true
            fill()
            return
        }
        settings = MktDisk.read("settings.json", MktSettings.self) ?? MktSettings()
        quotes = MktDisk.read("quotes.json", [String: MktQuote].self) ?? [:]
        news = MktDisk.read("news.json", [MktNews].self) ?? []
        reports = MktDisk.read("reports.json", [MktReport].self) ?? []
        usual = MktDisk.read("usual.json", [MktReport].self) ?? []
        rates = MktDisk.read("rates.json", MktRateBook.self) ?? MktRateBook()
        economy = MktDisk.read("economy.json", MktEconBook.self) ?? MktEconBook()
        ipos = MktDisk.read("ipos.json", [MktIPO].self) ?? []
        done = MktDisk.read("done.json", [String: Date].self) ?? [:]
        if settings.sample { fill() }
        look()
    }

    func look() { hasKey = [.india: MktKey.ready(.india), .us: MktKey.ready(.us)] }
    func prices(_ m: Mkt) -> Bool { m == .india || full(m) }
    func full(_ m: Mkt) -> Bool { settings.sample || hasKey[m] == true }
    func spans(_ i: MktItem) -> [MktSpan] { full(i.market) ? MktSpan.allCases : MktSpan.free }
    var watched: Set<String> { Set(settings.watch.map(\.id)) }
    func watches(_ i: MktItem) -> Bool { settings.watch.contains { $0.id == i.id } }
    func watch(_ i: MktItem) {
        if let n = settings.watch.firstIndex(where: { $0.id == i.id }) { settings.watch.remove(at: n) } else { settings.watch.append(i) }
    }
    func star(_ i: MktIPO) { if settings.starred.contains(i.id) { settings.starred.remove(i.id) } else { settings.starred.insert(i.id) } }
    func quote(_ i: MktItem) -> MktQuote? { quotes[i.id] }
    func fault(_ part: String) -> String? { faults[part] }

    nonisolated static var now: Date { MktMade.now }

    nonisolated static func main(_ m: Mkt) -> MktItem { MktCompanies.start.first { $0.market == m }! }

    func sample(_ on: Bool) {
        settings.sample = on
        lines = [:]; daily = [:]; runs = [:]
        if on { fill() } else {
            quotes = MktDisk.read("quotes.json", [String: MktQuote].self) ?? [:]
            ipos = MktDisk.read("ipos.json", [MktIPO].self) ?? []
            reports = MktDisk.read("reports.json", [MktReport].self) ?? []
        }
    }
    private func fill() {
        let now = MktMade.now
        for i in settings.watch + MktCompanies.all.map(MktCompanies.item) + MktCompanies.start { quotes[i.id] = MktMade.quote(i, now) }
        ipos = MktMade.ipos(now)
        reports = MktMade.reports(now)
        guard shot else { return }
        news = MktMade.news(now)
        rates = MktMade.rates(now)
        economy = MktEconRead.made(now)
        settings.sheets["india:sample-sample-foods"] = MktMade.sheet
    }

    private func save<T: Encodable>(_ name: String, _ v: T) { if !settings.sample { MktDisk.write(name, v) } }
    private func due(_ part: String, _ minutes: Double) -> Bool { (done[part]).map { Date().timeIntervalSince($0) > minutes * 60 } ?? true }
    private func mark(_ part: String) { done[part] = Date(); MktDisk.write("done.json", done) }

    private func part(_ name: String, _ work: () async throws -> Void) async {
        guard !busy.contains(name) else { return }
        busy.insert(name)
        defer { busy.remove(name) }
        do { try await work(); faults[name] = nil }
        catch is CancellationError {}
        catch let f as MktFault { faults[name] = f.says }
        catch { faults[name] = "That didn't work" }
    }

    func tidy(_ i: MktItem) -> MktItem {
        guard i.market == .india, i.kind == .share || i.kind == .fund, i.key.hasPrefix("NSE_EQ|") else { return i }
        settings.keys[i.symbol] = i.key
        var o = i
        o.key = i.symbol
        if let c = MktCompanies.find(.india, i.symbol) { o.sector = c.sector; o.name = c.name }
        return o
    }
    private func source(_ i: MktItem) async throws -> String {
        if i.market == .us || i.key.contains("|") { return i.key }
        if let k = settings.keys[i.key] { return k }
        if !stale.contains(i.key), let s = known(i) { return "NSE_EQ|\(s)" }
        let found = MktUpstox.items(try await MktNet.shared.get(MktUpstox.search(i.key)))
        guard let hit = found.first(where: { $0.symbol == i.key && $0.key.hasPrefix("NSE_EQ|") }) else { throw MktFault(says: "\(i.symbol) wasn't found at the source", code: 404) }
        settings.keys[i.key] = hit.key
        if let n = settings.watch.firstIndex(where: { $0.id == i.id }) {
            settings.watch[n].isin = hit.isin; settings.watch[n].tick = hit.tick; settings.watch[n].lot = hit.lot; settings.watch[n].most = hit.most
        }
        return hit.key
    }
    func isin(_ i: MktItem) -> String? { i.isin ?? settings.keys[i.key].flatMap { $0.split(separator: "|").last.map(String.init) } ?? known(i) }
    private func known(_ i: MktItem) -> String? {
        guard i.market == .india, i.kind == .share || i.kind == .fund else { return nil }
        let s = i.isin ?? MktCompanies.isins[i.symbol] ?? ipos.first { $0.market == .india && $0.symbol == i.symbol && $0.isin != nil }?.isin
        return s.flatMap { $0.count == 12 && $0.hasPrefix("IN") ? $0 : nil }
    }

    func refreshPrices(_ extra: [MktItem] = []) async {
        guard !settings.sample else { return }
        look()
        var all: [String: MktItem] = [:]
        for i in settings.watch + MktCompanies.start + extra + settings.alerts.filter({ $0.rang == nil }).map(\.item) { all[i.id] = i }
        if hasKey[.india] != true { await part("prices.india") { try await self.freePrices(all.values.filter { $0.market == .india && MktNSE.has($0) }) } }
        for m in Mkt.allCases where hasKey[m] == true {
            let mine = all.values.filter { $0.market == m }
            var came: Set<String> = [], why: MktFault?, ran = false
            await part("prices.\(m.rawValue)") {
                ran = true
                var names: [String: String] = [:]
                for i in mine where !unknown.contains(i.id) {
                    do { names[try await source(i)] = i.id }
                    catch let f as MktFault {
                        why = f
                        if f.code == 404 || f.code == 403 || f.code == 400 { unknown.insert(i.id) }
                    }
                }
                guard !names.isEmpty else { throw why ?? MktFault(says: "No prices came back") }
                let got: [String: MktQuote] = m == .india
                    ? MktUpstox.quotes(try await MktNet.shared.get(MktUpstox.quotes(names.keys.sorted())))
                    : MktAlpaca.quotes(try await MktNet.shared.get(MktAlpaca.quotes(names.keys.sorted())))
                var next = quotes
                for (k, q) in got { if let id = names[k] { next[id] = q; came.insert(id) } }
                quotes = next
                if m == .india, !came.isEmpty { for i in mine where !came.contains(i.id) && settings.keys[i.key] == nil && known(i) != nil { stale.insert(i.key) } }
            }
            if m == .india, ran { await fill(mine.filter { !came.contains($0.id) && MktNSE.has($0) }, faults["prices.india"] ?? why?.says) }
        }
        save("quotes.json", quotes.filter { $0.value.stamp.source != MktNSE.source })
        ring()
    }
    private func fill(_ late: [MktItem], _ why: String?) async {
        guard !late.isEmpty else { faults["upstox"] = nil; return }
        await part("free.india") { try await self.freePrices(late) }
        let there = late.filter { quotes[$0.id]?.stamp.source == MktNSE.source }.count
        faults["upstox"] = there == 0 ? nil : (why.map { "Upstox: \($0)" } ?? "Upstox gave no price for \(there == 1 ? "one share" : "\(there) shares")")
        if there == late.count { faults["prices.india"] = nil }
    }
    private func freePrices(_ mine: [MktItem]) async throws {
        let now = Date(), shut = Self.closed(now, Self.main(.india)), old = nseAt.map { now.timeIntervalSince($0) >= 55 } ?? true
        let want = mine.filter { i in
            guard let q = quotes[i.id], q.stamp.source == MktNSE.source else { return old || !nseNot.contains(i.id) }
            return old && (MktClock.state(now, .india, .shares).isOpen || shut.map { q.stamp.at < $0 } ?? true)
        }
        guard !want.isEmpty else { return }
        nseAt = now
        var next: [String: MktQuote] = [:]
        if want.contains(where: { $0.kind == .index }) {
            let all = MktNSE.indices(try await MktNet.shared.get(MktAsk(.indices)))
            for i in want where i.kind == .index { next[i.id] = all[i.symbol.uppercased()] }
        }
        let shares = Array(want.filter { $0.kind != .index }.sorted { $0.id < $1.id }.prefix(80))
        var last: Error?
        for n in stride(from: 0, to: shares.count, by: 5) {
            await withTaskGroup(of: (String, Result<MktQuote?, Error>).self) { g in
                for i in shares[n..<min(n + 5, shares.count)] {
                    g.addTask {
                        do { return (i.id, .success(MktNSE.quote(try await MktNet.shared.get(MktAsk(.quote(i.symbol)))))) } catch { return (i.id, .failure(error)) }
                    }
                }
                for await (id, r) in g { switch r { case .success(let q): next[id] = q; case .failure(let e): last = e } }
            }
            if Task.isCancelled { break }
        }
        nseNot.formUnion(want.map(\.id)); nseNot.subtract(next.keys)
        if next.isEmpty { throw last ?? MktFault(says: "NSE gave no prices") }
        quotes.merge(next) { $1 }
    }

    private func ring() {
        guard !settings.sample else { return }
        for n in settings.alerts.indices {
            let a = settings.alerts[n]
            guard a.due(quotes[a.item.id]) else { continue }
            settings.alerts[n].rang = Self.now
            Self.bell(a, quotes[a.item.id]?.price ?? a.value)
        }
    }
    static func bell(_ a: MktAlert, _ price: Double) {
        #if canImport(UserNotifications)
        let c = UNMutableNotificationContent()
        c.title = a.says; c.body = "It was \(MktSay.price(price, a.item.market)) when Kosmos looked."; c.sound = .default
        c.userInfo = ["open": "money/markets"]
        UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: "markets.\(a.id.uuidString)", content: c, trigger: nil))
        #endif
    }
    func watchAlerts() async {
        let open = Set(Mkt.allCases.filter { m in Self.session(Self.now, m, .shares).map { $0.s.open <= Self.now && Self.now <= $0.s.close.addingTimeInterval(3600) } == true })
        guard settings.alerts.contains(where: { $0.rang == nil && open.contains($0.item.market) }) else { return }
        await refreshPrices()
    }

    func follow(_ extra: [MktItem] = []) async {
        while !Task.isCancelled {
            await refreshPrices(extra)
            let now = Date()
            let open = Mkt.allCases.contains { prices($0) && MktClock.state(now, $0, .shares).isOpen }
            try? await Task.sleep(nanoseconds: (open ? 15 : 300) * 1_000_000_000)
        }
    }

    func search(_ q: String, _ m: Mkt?) async -> [MktItem] {
        let word = q.trimmingCharacters(in: .whitespaces)
        guard !word.isEmpty else { return [] }
        var out = (settings.watch + MktCompanies.start + MktCompanies.all.map(MktCompanies.item)).filter {
            (m == nil || $0.market == m) && ($0.symbol.localizedCaseInsensitiveContains(word) || $0.name.localizedCaseInsensitiveContains(word))
        }
        if !settings.sample {
            var found: [MktItem] = []
            if m != .us, hasKey[.india] == true, let d = try? await MktNet.shared.get(MktUpstox.search(word)) { found = MktUpstox.items(d).map(tidy) }
            out += found
            if m != .us, found.isEmpty, word.count > 1, let d = try? await MktNet.shared.get(MktAsk(.find(word.uppercased()))) { out += MktNSE.items(d, now: Date()) }
            let up = word.uppercased()
            if m != .india, hasKey[.us] == true, !out.contains(where: { $0.market == .us && $0.symbol == up }), up.count <= 6, !up.contains(" "),
               let d = try? await MktNet.shared.get(MktAlpaca.share(up)), let j = MktRead.json(d), let name = MktRead.str(j["name"]) {
                out.append(MktItem(market: .us, kind: name.contains("ETF") || name.contains("Trust") || name.contains("Fund") ? .fund : .share, symbol: up, name: name, exchange: MktRead.str(j["exchange"]) ?? "US", key: up, tick: 0.01))
            }
        }
        var seen = Set<String>()
        return out.filter { seen.insert($0.id).inserted }
    }

    nonisolated static func back(_ now: Date, _ days: Int, _ m: Mkt) -> String { MktClock.key(now.addingTimeInterval(-Double(days) * 86_400), m) }

    nonisolated static func session(_ now: Date, _ m: Mkt, _ b: MktBoard) -> (key: String, s: MktClock.Session)? {
        for n in 0..<12 {
            let k = back(now, n, m)
            if let s = MktClock.session(k, m, b), s.open <= now { return (k, s) }
        }
        return nil
    }

    func line(_ i: MktItem, _ span: MktSpan) async throws -> [MktBar] {
        if settings.sample { return MktMade.line(i, span, MktMade.now) }
        let now = Date(), id = "\(i.id) \(span.rawValue)"
        if let l = lines[id], now.timeIntervalSince(l.at) < (span == .day ? 60 : 600) { return l.bars }
        guard prices(i.market) else { throw MktFault(says: "Add a data key to see the line", noKey: true) }
        if !full(i.market) { return try await freeLine(i, span, now) }
        do { return try await fullLine(i, span, now, id) }
        catch let f as MktFault where i.market == .india && MktNSE.has(i) && span != .day {
            do { return try await freeLine(i, span, now) } catch { throw f }
        }
    }
    private func freeLine(_ i: MktItem, _ span: MktSpan, _ now: Date) async throws -> [MktBar] {
        guard MktSpan.free.contains(span) || span == .five else { throw MktFault(says: "NSE's free service has no line within the day") }
        let all = try await freeDays(i, span == .week || span == .month ? 3 : span == .year ? 24 : 63)
        let back: Double? = span == .week ? 8 : span == .month ? 32 : span == .year ? 366 : span == .five ? 1827 : nil
        return back.map { b in all.filter { $0.end >= now.addingTimeInterval(-b * 86_400) } } ?? all
    }
    func seen(_ i: MktItem, months: Int = 24) async throws -> [MktBar] {
        do { return try await days(i, months: months) }
        catch let f as MktFault where i.market == .india && full(.india) && !settings.sample && MktNSE.has(i) {
            do { return try await freeDays(i, months) } catch { throw f }
        }
    }
    private func fullLine(_ i: MktItem, _ span: MktSpan, _ now: Date, _ id: String) async throws -> [MktBar] {
        var out: [MktBar]
        if span.daily {
            let all = try await days(i)
            let from = span == .year ? now.addingTimeInterval(-366 * 86_400) : span == .five ? now.addingTimeInterval(-1827 * 86_400) : .distantPast
            out = all.filter { $0.end >= from }
        } else {
            let step = span == .day ? 5 : span == .week ? 30 : 60, reach = span == .day ? 0 : span == .week ? 7 : 31
            guard let last = Self.session(now, i.market, i.board) else { throw MktFault(says: "No session found") }
            let today = MktClock.key(now, i.market), from = span == .day ? last.key : Self.back(now, reach, i.market)
            if i.market == .india {
                let k = try await source(i)
                out = []
                if span != .day || last.key != today {
                    out = MktUpstox.bars(try await MktNet.shared.get(MktUpstox.minutes(k, step, from: from, to: last.key)), minutes: step, i.board)
                }
                if last.key == today {
                    let t = MktUpstox.bars(try await MktNet.shared.get(MktUpstox.today(k, step)), minutes: step, i.board)
                    if let first = t.first { out = out.filter { $0.start < first.start } + t }
                }
            } else {
                let name = step == 60 ? "1Hour" : "\(step)Min"
                let live = span == .day && last.s.close > now.addingTimeInterval(-16 * 60)
                out = try await pages([i.key], name, from: from, to: nil, minutes: step, feed: live ? "iex" : "sip")[i.key] ?? []
                if span == .day { out = out.filter { $0.start >= last.s.open && $0.start < last.s.close } }
            }
        }
        lines[id] = (now, out)
        return out
    }
    private func pages(_ s: [String], _ step: String, from: String, to: String?, minutes: Int?, feed: String) async throws -> [String: [MktBar]] {
        do { return try await bars(s, step, from: from, to: to, minutes: minutes, feed: iexOnly ? "iex" : feed) }
        catch let f as MktFault where f.code == 403 && feed == "sip" && !iexOnly {
            let out = try await bars(s, step, from: from, to: to, minutes: minutes, feed: "iex")
            iexOnly = true
            return out
        }
    }
    private func bars(_ s: [String], _ step: String, from: String, to: String?, minutes: Int?, feed: String) async throws -> [String: [MktBar]] {
        var out: [String: [MktBar]] = [:], page: String? = nil
        let end = to ?? (feed == "sip" ? ISO8601DateFormatter().string(from: Date().addingTimeInterval(-16 * 60)) : nil)
        for _ in 0..<12 {
            let r = MktAlpaca.bars(try await MktNet.shared.get(MktAlpaca.bars(s, step, from: from, to: end, page: page, feed: feed)), minutes: minutes)
            for (k, b) in r.bars { out[k, default: []] += b }
            page = r.next
            if page == nil { break }
        }
        return out.mapValues(MktRead.tidy)
    }

    func days(_ i: MktItem, months: Int = 63) async throws -> [MktBar] {
        if settings.sample { return MktMade.days(i, MktMade.now) }
        if !full(i.market), prices(i.market) { return try await freeDays(i, months) }
        let now = Date(), file = "bars/\(MktDisk.safe(i.id)).json"
        var kept = daily[i.id]
        if kept == nil { kept = MktDisk.read(file, MktKept.self) }
        if let k = kept, let last = k.bars.last, now.timeIntervalSince(k.at) < 900 || Self.closed(now, i).map({ last.end >= $0 }) == true { daily[i.id] = k; return k.bars }
        guard hasKey[i.market] == true else { if let k = kept { return k.bars }; throw MktFault(says: "Add a data key first", noKey: true) }

        func fetch(_ from: String) async throws -> [MktBar] {
            let to = MktClock.key(now, i.market)
            if i.market == .us { return try await pages([i.key], "1Day", from: from, to: nil, minutes: nil, feed: "sip")[i.key] ?? [] }
            let k = try await source(i)
            var out: [MktBar] = [], a = from
            while a <= to {
                let end = min(to, "\((Int(a.prefix(4)) ?? 2015) + 9)-12-31")
                out += MktUpstox.bars(try await MktNet.shared.get(MktUpstox.days(k, from: a, to: end)), minutes: nil, i.board)
                a = "\((Int(end.prefix(4)) ?? 2026) + 1)-01-01"
            }
            return MktRead.tidy(out)
        }
        let first = i.market == .us ? "2016-01-01" : "2010-01-01"
        var bars: [MktBar], changed = kept?.changed
        if let k = kept, k.bars.count > 12 {
            let new = try await fetch(MktClock.key(k.bars[k.bars.count - 10].start, i.market))
            let old = Dictionary(k.bars.suffix(12).map { (MktClock.key($0.start, i.market), $0.close) }, uniquingKeysWith: { $1 })
            let off = new.contains { b in old[MktClock.key(b.start, i.market)].map { abs($0 / b.close - 1) > 0.005 } ?? false }
            if off { bars = try await fetch(first); changed = now }
            else if let f = new.first { bars = k.bars.filter { $0.start < f.start } + new }
            else { bars = k.bars }
        } else { bars = try await fetch(first) }
        bars = bars.filter { $0.end <= now }
        let k = MktKept(bars: bars, at: now, changed: changed)
        daily[i.id] = k
        if let c = changed { restated[i.id] = c }
        MktDisk.write(file, k)
        return bars
    }
    private func freeDays(_ i: MktItem, _ months: Int) async throws -> [MktBar] {
        guard MktNSE.has(i) else { throw MktFault(says: "\(i.name) isn't in NSE's free service") }
        let now = Date()
        if let k = loose[i.id], k.months >= months, let last = k.bars.last, now.timeIntervalSince(k.at) < 900 || Self.closed(now, i).map({ last.end >= $0 }) == true { return k.bars }
        let index = i.kind == .index, step = index ? 12 : 3, name = i.symbol
        let ends = MktNSE.ends(MktClock.key(now, .india), months: months, step: step, oldest: index ? MktNSE.oldestIndex : MktNSE.oldest)
        let cuts: [(day: String, part: Double)]
        if index { cuts = [] } else {
            guard let c = MktNSE.cuts(try await MktNet.shared.get(MktAsk(.actions(name)))) else { throw MktFault(says: "NSE didn't answer for \(i.name)") }
            cuts = c
        }
        var got: [MktBar] = []
        for n in stride(from: 0, to: ends.count, by: 6) {
            let some = Array(ends[n..<min(n + 6, ends.count)])
            let part = try await withThrowingTaskGroup(of: [MktBar].self) { g -> [MktBar] in
                for e in some {
                    g.addTask {
                        guard let b = MktNSE.days(try await MktNet.shared.get(MktAsk(index ? .index(name, months: step, to: e) : .days(name, months: step, to: e)))) else {
                            throw MktFault(says: "NSE didn't answer for \(name)")
                        }
                        return b
                    }
                }
                var all: [MktBar] = []
                for try await b in g { all += b }
                return all
            }
            if part.isEmpty { break }
            got += part
        }
        let bars = MktNSE.level(MktRead.tidy(got), cuts).filter { $0.end <= now }
        guard !bars.isEmpty else { throw MktFault(says: "NSE has no past prices for \(i.name)") }
        loose[i.id] = (now, months, bars)
        return bars
    }
    nonisolated static func closed(_ now: Date, _ i: MktItem) -> Date? {
        for n in 0..<12 { if let s = MktClock.session(back(now, n, i.market), i.market, i.board), s.close <= now { return s.close } }
        return nil
    }

    func expiries(_ i: MktItem) async throws -> (days: [String], lot: Double?) {
        if settings.sample { return MktMade.expiries(i, MktMade.now) }
        if i.market == .us {
            let now = Date(), a = MktClock.key(now, .us), b = MktClock.key(now.addingTimeInterval(190 * 86_400), .us)
            let r = MktAlpaca.contracts(try await MktNet.shared.get(MktAlpaca.contracts(i.key, from: a, to: b)))
            return (r.expiries, 100)
        }
        let all = MktUpstox.items(try await MktNet.shared.get(MktUpstox.contracts(try await source(i))))
        return (Array(Set(all.compactMap(\.expiry))).sorted(), all.first?.lot)
    }
    func chain(_ i: MktItem, _ expiry: String) async throws -> MktChain {
        if settings.sample { return MktMade.chain(i, expiry, MktMade.now) }
        let now = Date()
        if i.market == .india {
            guard let c = MktUpstox.chain(try await MktNet.shared.get(MktUpstox.chain(try await source(i), expiry)), now: now) else { throw MktFault(says: "No options for this day") }
            return c
        }
        var got: [Data] = [], page: String? = nil
        for _ in 0..<6 {
            let d = try await MktNet.shared.get(MktAlpaca.chain(i.key, expiry, page: page))
            got.append(d)
            page = MktRead.str(MktRead.json(d)?["next_page_token"])
            if page == nil { break }
        }
        let open = (try? await MktNet.shared.get(MktAlpaca.contracts(i.key, from: expiry, to: expiry))).map { MktAlpaca.contracts($0).open } ?? [:]
        let c = MktAlpaca.chain(got, expiry: expiry, now: quotes[i.id]?.price, open: open, at: now)
        guard !c.rows.isEmpty else { throw MktFault(says: "No options for this day") }
        return c
    }
    func futures(_ i: MktItem) async -> [MktItem] {
        guard i.market == .india, !settings.sample, hasKey[.india] == true else { return settings.sample ? MktMade.futures(i, MktMade.now) : [] }
        let word = i.kind == .index ? (["Nifty 50": "NIFTY", "Nifty Bank": "BANKNIFTY", "SENSEX": "SENSEX"][i.symbol] ?? i.symbol) : i.symbol
        guard let d = try? await MktNet.shared.get(MktUpstox.search(word + " FUT")), let k = try? await source(i) else { return [] }
        let f = MktUpstox.items(d).filter { $0.kind == .future && ($0.under == k || $0.under == nil) }.sorted { ($0.expiry ?? "") < ($1.expiry ?? "") }
        guard !f.isEmpty else { return [] }
        if let q = try? await MktNet.shared.get(MktUpstox.quotes(f.map(\.key))) { for (key, v) in MktUpstox.quotes(q) { quotes["india:\(key)"] = v } }
        return f
    }
    func ratios(_ i: MktItem) async -> [(name: String, own: String, sector: String?)] {
        if settings.sample { return MktMade.ratios }
        guard i.market == .india, i.kind == .share, hasKey[.india] == true, (try? await source(i)) != nil, let s = isin(i) else { return [] }
        var out: [(name: String, own: String, sector: String?)] = []
        await part("ratios.\(i.id)") { out = MktUpstox.ratios(try await MktNet.shared.get(MktUpstox.ratios(s))) }
        return out
    }
    func worth(_ i: MktItem) async -> MktIndexWorth? {
        if settings.sample { return i.market == .india && i.kind != .share ? MktMade.worth : nil }
        guard i.market == .india, let n = MktNSE.follows(i) else { return nil }
        if let w = worths[n], Date().timeIntervalSince(w.at) < 6 * 3600 { return w.worth }
        guard let w = (try? await MktNet.shared.get(MktAsk(.worth(n)))).flatMap(MktNSE.worth) else { return nil }
        worths[n] = (Date(), w)
        return w
    }

    func books(_ i: MktItem) async throws -> MktBooks {
        if settings.sample { return MktBooks.made(i, Self.now) }
        guard i.kind == .share else { throw MktFault(says: "Only companies have accounts.", noKey: false) }
        let file = "books-" + i.id.map { $0.isLetter || $0.isNumber ? String($0) : "-" }.joined() + ".json"
        let old = MktDisk.read(file, MktBooks.self)
        if let old, let r = old.read, Self.now.timeIntervalSince(r) < 86_400 { return old }
        var b = MktBooks(item: i.id, source: i.market == .india ? "Upstox" : "SEC")
        var why: Error?
        if i.market == .india {
            guard hasKey[.india] == true else { throw MktFault(says: "Indian accounts need the Upstox key.", noKey: true) }
            _ = try await source(i)
            guard let s = isin(i) else { throw MktFault(says: "No accounts were found for this one.", noKey: false) }
            for a in [MktUpstox.statement(s, "income-statement"), MktUpstox.statement(s, "income-statement", quarterly: true), MktUpstox.statement(s, "balance-sheet"), MktUpstox.statement(s, "cash-flow")] {
                do { MktUpstox.books(try await MktNet.shared.get(a), into: &b) } catch { why = error }
            }
        } else {
            guard let cik = MktCompanies.find(.us, i.symbol)?.cik else { throw MktFault(says: "US accounts are read for the big companies in the Markets list.", noKey: false) }
            var rest = MktBookLine.allCases[...]
            while !rest.isEmpty {
                let now = rest.prefix(4); rest = rest.dropFirst(4)
                await withTaskGroup(of: (MktBookLine, [MktSEC.Fact], Error?).self) { g in
                    for l in now { g.addTask { await Self.facts(cik, l) } }
                    for await (l, f, e) in g {
                        if f.isEmpty { why = e ?? why; continue }
                        let s = MktSEC.sort(f, l)
                        b.years[l.rawValue] = s.years; b.quarters[l.rawValue] = s.quarters
                    }
                }
            }
        }
        guard !b.isEmpty else { if let old { return old }; throw why ?? MktFault(says: "No accounts were found for this one.", noKey: false) }
        b.read = Self.now
        MktDisk.write(file, b)
        return b
    }
    nonisolated private static func facts(_ cik: Int, _ l: MktBookLine) async -> (MktBookLine, [MktSEC.Fact], Error?) {
        var best: [MktSEC.Fact] = [], why: Error?
        for t in MktSEC.tags(l) {
            do { best = MktSEC.better(best, MktSEC.facts(try await MktNet.shared.get(MktSEC.ask(cik, t)))) } catch { why = error }
            if MktSEC.fresh(best, now) { break }
        }
        return (l, best, why)
    }
    func owners(_ i: MktItem) async -> [MktOwner] {
        guard i.market == .india, i.kind == .share else { return [] }
        if settings.sample { return MktBooks.owners }
        guard hasKey[.india] == true, (try? await source(i)) != nil, let s = isin(i) else { return [] }
        return (try? await MktNet.shared.get(MktUpstox.owners(s))).map { MktUpstox.owners($0) } ?? []
    }

    func refreshAll(force: Bool = false) async {
        guard !shot else { return }
        look()
        if force { unknown = []; told = [:] }
        async let a: Void = refreshNews(force)
        async let b: Void = refreshRates(force)
        async let c: Void = refreshIPOs(force)
        async let d: Void = refreshReports(force)
        _ = await (a, b, c, d)
    }

    func refreshNews(_ force: Bool = false) async {
        guard !shot, force || due("news", 15) else { return }
        await part("news") {
            let now = Date()
            var got: [MktNews] = [], found: [MktReport] = [], bank: [MktRate] = [], failed = 0
            await withTaskGroup(of: (Int, Data?).self) { g in
                for (n, f) in MktFeedList.all.enumerated() { g.addTask { (n, try? await MktNet.shared.get(MktAsk(feed: f.address))) } }
                for await (n, d) in g {
                    let f = MktFeedList.all[n]
                    guard let d else { failed += 1; continue }
                    let items = MktFeedReader.read(d)
                    got += MktNewsRead.stories(items, f, now: now)
                    if f.name == "BSE" { found += MktReports.notices(items, now: now) }
                    if f.name == "Reserve Bank of India" {
                        for i in items { if let at = MktText.date(i.date, zone: f.zone)?.at { bank += MktRates.reserveBank(title: i.title, html: i.text, at: at) } }
                    }
                }
            }
            if failed == MktFeedList.all.count { throw MktFault(says: "No news source answered") }
            got += await keyed(now)
            let old = news.filter { now.timeIntervalSince($0.at) < 7 * 86_400 }
            news = MktNewsRead.merge(got + old)
            MktDisk.write("news.json", news)
            if !bank.isEmpty { rates.add(bank); MktDisk.write("rates.json", rates) }
            if !found.isEmpty, !settings.sample { add(found) }
            mark("news")
        }
    }
    private func keyed(_ now: Date) async -> [MktNews] {
        var out: [MktNews] = []
        let shares = settings.watch.filter { $0.kind == .share }
        let us = shares.filter { $0.market == .us }
        if !settings.sample, hasKey[.india] == true {
            var names: [String: String] = [:]
            for i in shares where i.market == .india { if let k = named(i) { names[k] = i.id } }
            if !names.isEmpty, let d = try? await MktNet.shared.get(MktUpstox.news(Array(names.keys.sorted().prefix(30)))) { out += MktReports.news(d, names: names, now: now) }
        }
        if !settings.sample, hasKey[.us] == true, !us.isEmpty, let d = try? await MktNet.shared.get(MktAlpaca.news(us.map(\.symbol))) { out += MktReports.alpaca(d, now: now) }
        if due("filings", 180) {
            for i in us.prefix(12) {
                guard let c = MktCompanies.find(.us, i.symbol), let cik = c.cik, let d = try? await MktNet.shared.get(MktReports.papers(cik)) else { continue }
                out += MktReports.submissions(d, c)
                usual.removeAll { $0.symbol == c.id }
                if let u = MktReports.usual(d, c, now: now) { usual.append(u) }
            }
            save("usual.json", usual)
            mark("filings")
        }
        return out
    }

    private func named(_ i: MktItem) -> String? { settings.keys[i.key] ?? (i.key.contains("|") ? i.key : known(i).map { "NSE_EQ|\($0)" }) }
    func headlines(_ i: MktItem) async {
        guard !settings.sample, !shot, i.kind == .share || i.kind == .fund, hasKey[i.market] == true,
              told[i.id].map({ Date().timeIntervalSince($0) > 900 }) ?? true else { return }
        told[i.id] = Date()
        await part("news \(i.id)") {
            let now = Date()
            var got: [MktNews] = []
            if i.market == .india {
                guard let k = named(i) else { return }
                got = MktReports.news(try await MktNet.shared.get(MktUpstox.news([k])), names: [k: i.id], now: now)
            } else { got = MktReports.alpaca(try await MktNet.shared.get(MktAlpaca.news([i.symbol])), now: now) }
            guard !got.isEmpty else { return }
            news = MktNewsRead.merge(got + news)
            MktDisk.write("news.json", news)
        }
    }

    private func add(_ r: [MktReport]) {
        var all: [String: MktReport] = [:]
        let old = MktClock.key(Date().addingTimeInterval(-40 * 86_400), .india)
        for x in reports + r where x.day >= old { all[x.id] = x }
        reports = all.values.sorted { ($0.day, $0.symbol) < ($1.day, $1.symbol) }
        save("reports.json", reports)
    }
    func refreshReports(_ force: Bool = false) async {
        let rich = MktKey.finnhub.saved
        guard !settings.sample, rich || MktKey.alpha.saved, force && rich || due("reports", force ? 240 : 720) else { return }
        await part("reports") {
            let now = Date()
            let keep = Set(MktCompanies.us.map(\.symbol) + settings.watch.filter { $0.market == .us }.map(\.symbol))
            if rich { add(MktReports.finnhub(try await MktNet.shared.get(MktReports.dates(from: Self.back(now, 7, .us), to: Self.back(now, -21, .us))), keep: keep)) }
            else { add(MktAlpha.results(try await MktNet.shared.get(MktAlpha.results()), keep: keep)) }
            mark("reports")
        }
    }

    func refreshRates(_ force: Bool = false) async {
        guard !shot, force || due("rates", 180) else { return }
        await part("rates") {
            let now = Date(), year = Int(MktClock.key(now, .us).prefix(4)) ?? 2026
            var got: [MktRate] = []
            func table(_ ask: (Int) -> MktAsk?, _ read: (String) -> [MktRate]) async -> [MktRate] {
                for y in [year, year - 1] {
                    if let d = try? await MktNet.shared.get(ask(y)) { let r = read(String(decoding: d, as: UTF8.self)); if !r.isEmpty { return r } }
                }
                return []
            }
            got += await table({ MktRates.curve($0) }, { MktRates.curve($0) })
            got += await table({ MktRates.bills($0) }, { MktRates.bills($0) })
            if let d = try? await MktNet.shared.get(MktRates.fed) { got += MktRates.fed(d) }
            if let d = try? await MktNet.shared.get(MktRates.rupee(from: Self.back(now, 400, .us))) { got += MktRates.rupee(d) }
            guard !got.isEmpty else { throw MktFault(says: "No rates came back") }
            rates.add(got)
            MktDisk.write("rates.json", rates)
            mark("rates")
        }
    }

    func refreshEconomy(_ force: Bool = false) async {
        guard !shot, due("economy", force ? 300 : 720) else { return }
        await part("economy") {
            let now = Date()
            var book = economy, got = 0
            var last: Error?
            func read(_ ask: MktAsk?, _ take: (Data) -> Void) async {
                do { take(try await MktNet.shared.get(ask)); got += 1 } catch { last = error }
            }
            for s in MktEconRead.labour {
                await read(MktEconRead.ask(labour: s.series)) { book.add(s.figure, MktEconRead.quoted(s.figure, MktEconRead.levels($0))) }
            }
            await read(MktEconRead.askGrowth) { book.add(.usGrowth, MktEconRead.growth($0)) }
            await read(MktEconRead.askIndiaGrowth) { book.add(.inGrowth, MktEconRead.indiaGrowth($0)) }
            economy = book
            for m in MktEconRead.wanted(book.line(.inPrices), now: now) {
                await read(MktEconRead.ask(indiaPrices: m)) { if let p = MktEconRead.indiaPrices($0) { book.add(.inPrices, [p]) } }
            }
            guard got > 0 else { throw last ?? MktFault(says: "No figures came back") }
            book.read = now
            economy = book
            MktDisk.write("economy.json", book)
            mark("economy")
        }
    }

    func refreshIPOs(_ force: Bool = false) async {
        guard !settings.sample else { return }
        let now = Date(), open = ipos.contains { $0.now(now) == .open }
        guard force || due("ipos", open ? 15 : 360) else { return }
        await part("ipos") {
            var got: [MktIPO] = [], why: MktFault? = nil
            func ask(_ a: MktAsk?, _ read: (Data) -> [MktIPO]) async { do { got += read(try await MktNet.shared.get(a)) } catch let f as MktFault { if !f.noKey { why = f } } catch {} }
            if hasKey[.india] == true {
                for state in ["open", "upcoming", "closed", "listed"] { for small in [false, true] {
                    var page = 1, pages = 1
                    while page <= min(pages, state == "listed" ? 3 : 5) {
                        do {
                            let r = MktIPORead.upstox(list: try await MktNet.shared.get(MktIPORead.india(state, small: small, page: page)), now)
                            got += r.issues; pages = r.pages
                        } catch let f as MktFault { why = f; break }
                        page += 1
                    }
                } }
            }
            let a = Self.back(now, 120, .us), b = Self.back(now, -60, .us)
            if MktKey.massive.saved { await ask(MktIPORead.us(from: a, to: b)) { MktIPORead.massive($0, now) }; await ask(MktIPORead.usWaiting()) { MktIPORead.massive($0, now) } }
            if MktKey.finnhub.saved { await ask(MktIPORead.calendar(from: a, to: b)) { MktIPORead.finnhub($0, now) } }
            if MktKey.alpha.saved, !MktKey.massive.saved, !MktKey.finnhub.saved { await ask(MktAlpha.issues()) { MktAlpha.issues($0, now) } }
            await ask(MktIPORead.filed(from: Self.back(now, 30, .us), to: Self.back(now, 0, .us))) { MktIPORead.edgar($0, now) }
            if got.isEmpty, let why { throw why }
            ipos = MktIPORead.merge(ipos, got)
            save("ipos.json", ipos)
            mark("ipos")
        }
    }
    func detail(_ i: MktIPO) async {
        guard !settings.sample, i.market == .india, hasKey[.india] == true, i.source == "Upstox" else { return }
        await part("ipo \(i.id)") {
            let d = try await MktNet.shared.get(MktIPORead.india(one: i.id.replacingOccurrences(of: "india:", with: "")))
            if let n = MktIPORead.upstox(one: d, Date()) { ipos = MktIPORead.merge(ipos, [n.keeping(i.id)]); save("ipos.json", ipos) }
        }
    }
    var ipoPrices: [String: Double] {
        var o: [String: Double] = [:]
        for i in ipos { if let s = i.symbol, let q = quotes["\(i.market.rawValue):\(s)"] { o[i.id] = q.price } }
        return o
    }
    func followIPOs() async {
        guard !settings.sample else { return }
        let now = Date(), done = ipos.filter { $0.now(now) == .listed && $0.symbol != nil }.sorted { ($0.lists ?? "") > ($1.lists ?? "") }.prefix(60)
        await refreshPrices(done.map { MktItem(market: $0.market, kind: .share, symbol: $0.symbol!, name: $0.name, exchange: $0.board.word, key: $0.symbol!) })
    }

    nonisolated static func item(_ symbol: String, _ m: Mkt) -> MktItem {
        MktCompanies.start.first { $0.market == m && $0.symbol == symbol }
            ?? MktCompanies.find(m, symbol).map(MktCompanies.item)
            ?? MktItem(market: m, kind: .fund, symbol: symbol, name: symbol, exchange: m == .india ? "NSE" : "US", key: symbol, tick: m == .us ? 0.01 : nil)
    }
    func run(_ p: MktPlan) async {
        await part("run \(p.id)") {
            let m = p.rule.market, now = settings.sample ? MktMade.now : Date()
            guard full(m) else {
                throw MktFault(says: m == .india ? "Rules on Indian shares need the Upstox key: NSE doesn't allow its free prices for practice trading." : "Add a data key first", noKey: true)
            }
            var bars: [String: [MktBar]] = [:]
            for s in p.rule.symbols { bars[s] = try await days(Self.item(s, m)) }
            let index = try await days(m == .india ? Self.main(.india) : Self.item(MktStart.fund(.us), .us))
            guard let start = bars.values.compactMap({ $0.first?.start }).max() else { throw MktFault(says: "No past prices for this rule") }
            let rule = p.rule, costs = p.costs, cash = p.cash, idle = p.idle, warm = Double(rule.warmUp) * 1.5 * 86_400
            let from = start.addingTimeInterval(warm)
            let r = await Task.detached(priority: .userInitiated) { MktEngine.run(rule, bars: bars, index: index, costs: costs, cash: cash, from: from, now: now, rest: idle) }.value
            runs[p.id] = r
        }
    }
    func plan(_ id: String) -> MktPlan? { settings.plans.first { $0.id == id } }
    func put(_ p: MktPlan) {
        if let n = settings.plans.firstIndex(where: { $0.id == p.id }) { settings.plans[n] = p } else { settings.plans.append(p) }
    }
    func add(_ s: MktStart, _ m: Mkt) -> String {
        let p = MktPlan(id: UUID().uuidString, start: s.id, rule: s.rule(m), now: Date())
        settings.plans.append(p)
        return p.id
    }
    func drop(_ id: String) { settings.plans.removeAll { $0.id == id }; runs[id] = nil }
}
