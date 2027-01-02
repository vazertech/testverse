import SwiftUI

@MainActor final class StoryDay: ObservableObject {
    static let shared = StoryDay()
    struct Made { var money: MoneyBook?; var pulse: PulseStats?; var news: [MktNews]? }
    static var made = Made()

    @Published private(set) var rings: [StoryRing] = []
    private(set) var seen: StorySeen
    private var lines: [String: [MktBar]] = [:]
    private var linesAt = Date.distantPast, woke = Date.distantPast
    private var busy = false
    private static let key = "stories.seen.v2"

    private var box: Markets { .shared }
    private var now: Date { Markets.now }
    private var today: String { MktMade.shot ? MktClock.key(now, .india) : LifeDay.key() }

    init() {
        seen = UserDefaults.standard.data(forKey: Self.key).flatMap { try? JSONDecoder().decode(StorySeen.self, from: $0) } ?? StorySeen()
    }

    func wake() {
        guard StoryInk.on, !MktMade.shot else { return }
        make()
        guard !busy, Date().timeIntervalSince(woke) > 60 else { return }
        woke = Date(); busy = true
        Task {
            await box.refreshAll()
            await box.refreshPrices(newsShares)
            await readLines()
            make()
            await StoryTopics.shared.refresh()
            busy = false
            make()
        }
    }

    func readLines() async {
        guard Date().timeIntervalSince(linesAt) > 240 || lines.isEmpty else { return }
        linesAt = Date()
        let all = Mkt.allCases.map { Markets.main($0) } + box.settings.watch.filter { $0.kind != .index }.prefix(8)
        for i in all where box.prices(i.market) { if let b = try? await box.line(i, .day), b.count > 1 { lines[i.id] = b } }
    }

    private var newsShares: [MktItem] {
        var out: [MktItem] = []
        for n in topNews() { for s in n.symbols.prefix(3) { if let i = Self.item(s), !out.contains(where: { $0.id == i.id }) { out.append(i) } } }
        return Array(out.prefix(12))
    }
    static func item(_ id: String) -> MktItem? {
        let p = id.split(separator: ":", maxSplits: 1).map(String.init)
        guard p.count == 2, let m = Mkt(rawValue: p[0]) else { return nil }
        return MktCompanies.find(m, p[1]).map(MktCompanies.item)
    }

    func make() {
        let all = [morning(), markets(), watching(), news(), StoryTopics.shared.ring(seen, today), work(), money(), workout(), pulse()].compactMap { $0 }.map { r -> StoryRing in
            var r = r
            r.tales = StorySeen.order(r.tales) { seen.fresh($0.id, $0.mark) }
            r.fresh = r.tales.contains { seen.fresh($0.id, $0.mark) }
            return r
        }
        rings = StorySeen.order(all) { $0.fresh }
        StoryBridge.push()
    }

    func saw(_ t: Tale) {
        guard !t.isWaiting, !MktMade.shot else { return }
        seen.see(t.id, t.mark, today)
        if t.link != nil, case .words(let w) = t.head { seen.tell(w, today) }
        seen.tidy(before: RTime.add(today, -8))
        if let d = try? JSONEncoder().encode(seen) { UserDefaults.standard.set(d, forKey: Self.key) }
    }

    private var priced: Bool { !box.settings.sample || MktMade.shot }

    private func markets() -> StoryRing? {
        var t = Mkt.allCases.compactMap { m in price(Markets.main(m)) { _ in AnyView(TaleMarket(market: m, lines: self.sparks)) } }
        if let d = dollar() { t.append(d) }
        if let i = issues() { t.append(i) }
        return t.isEmpty ? nil : StoryRing(id: "k.markets", label: "Markets", icon: "chart.line.uptrend.xyaxis", tales: t)
    }
    private var sparks: [String: [Double]] { lines.mapValues { $0.map(\.close) } }

    private func watching() -> StoryRing? {
        let mine = box.settings.watch.filter { $0.kind != .index && $0.id != Markets.main($0.market).id && box.quote($0)?.percent != nil }
            .sorted { abs(box.quote($0)?.percent ?? 0) > abs(box.quote($1)?.percent ?? 0) }
        let t = mine.prefix(6).compactMap { i in price(i) { _ in AnyView(TaleShare(item: i)) } }
        return t.isEmpty ? nil : StoryRing(id: "k.watch", label: "Watching", icon: "eye.fill", tales: t)
    }

    private func price(_ i: MktItem, page: @escaping (StoryDoor) -> AnyView) -> Tale? {
        guard priced, let q = box.quote(i), let p = q.percent, let before = q.before, now.timeIntervalSince(q.stamp.at) < 4 * 86_400 else { return nil }
        let m = i.market, key = MktClock.key(q.stamp.at, m), open = MktClock.state(now, m, i.board).isOpen
        let bars = lines[i.id] ?? []
        var drawing = Tale.Drawing.none
        if bars.count > 1, let last = bars.last {
            var part = 1.0
            if open, let s = MktClock.session(key, m, i.board) { part = StoryMath.clamp(last.end.timeIntervalSince(s.open) / max(s.close.timeIntervalSince(s.open), 1), 0.06, 1) }
            var l = Tale.Line(values: bars.map(\.close), base: before, part: part, read: { n in
                let b = bars[min(max(n, 0), bars.count - 1)]
                return (MktSay.price(b.close, m), MktStamp.clock(b.end, m) + ", " + MktSay.change((b.close / before - 1) * 100))
            })
            if let s = MktClock.session(key, m, i.board) { l.from = MktStamp.clock(s.open, m); l.to = MktStamp.clock(s.close, m) }
            l.baseSays = "Last close " + MktSay.price(before, m)
            drawing = .line(l)
        } else if let l = q.low, let h = q.high {
            drawing = .facts([Tale.Fact(name: "Lowest today", value: MktSay.price(l, m)), Tale.Fact(name: "Highest today", value: MktSay.price(h, m))])
        }
        let made = q.stamp.kind(now: now, m, i.board) == .sample
        let when = made ? "" : key == MktClock.key(now, m) ? "today" : "on " + MktStamp.day(key), move = MktSay.change(p)
        return Tale(id: "k.price." + i.id, title: i.name, slim: nil, slimValue: MktSay.price(q.price, m), sample: made,
                    head: .number(Tale.Number(value: q.price, from: before, say: { MktSay.price($0, m) })),
                    small: when, drawing: drawing, page: page, seconds: 8, mark: key + (open ? "o" : "c"), chip: move,
                    tile: Tale.Tile(big: String(move.dropLast()), unit: "%", line: Self.short(i)))
    }

    private func dollar() -> Tale? {
        guard let r = box.rates.newest["fx.usdinr"], let past = box.rates.past["fx.usdinr"] else { return nil }
        let days = past.sorted { $0.key < $1.key }.suffix(90).map { $0 }
        guard days.count >= 5, r.day >= MktClock.key(now.addingTimeInterval(-6 * 86_400), .india) else { return nil }
        let before = days[days.count - 2].value, up = r.value - before
        let made = box.settings.sample
        let rows = ["fx.usdinr", "in.call", "in.t91", "us.sofr", "us.10yr"].compactMap { id in
            box.rates.newest[id].map { (name: $0.name, small: MktStamp.day($0.day) + ", " + $0.source, value: $0.text) }
        }
        var line = Tale.Line(values: days.map(\.value), base: nil, part: 1, read: { n in
            let d = days[min(max(n, 0), days.count - 1)]
            return ("₹" + String(format: "%.2f", d.value), MktStamp.day(d.key))
        })
        line.from = MktStamp.day(days[0].key); line.to = MktStamp.day(days[days.count - 1].key)
        let still = abs(up) < 0.005
        let low = days.min { $0.value < $1.value } ?? days[0], high = days.max { $0.value < $1.value } ?? days[0]
        let tiles = [TaleTiles.Tile(name: "Lowest since " + line.from, value: "₹" + String(format: "%.2f", low.value), small: MktStamp.day(low.key)),
                     TaleTiles.Tile(name: "Highest since " + line.from, value: "₹" + String(format: "%.2f", high.value), small: MktStamp.day(high.key))]
        return Tale(id: "k.dollar", title: "A dollar in rupees", slim: "Dollar", slimValue: "₹" + r.text, sample: made,
                    head: .number(Tale.Number(value: r.value, from: days[0].value, say: { "₹" + String(format: "%.2f", $0) })),
                    small: still ? "The same as the day before" : "than the day before", drawing: .line(line),
                    page: { _ in AnyView(TaleRates(rows: rows, tiles: tiles)) }, seconds: 7, mark: r.day,
                    chip: still ? "" : String(format: "%.2f", abs(up)) + (up > 0 ? " more" : " less"), tile: Tale.Tile(big: "₹" + r.text, line: "A dollar"))
    }

    private func issues() -> Tale? {
        let open = box.ipos.filter { $0.state == .open }, next = box.ipos.filter { $0.state == .upcoming }
        guard !open.isEmpty else { return nil }
        let rows = (open + next).prefix(8).map { i -> (name: String, small: String, value: String) in
            let when = i.state == .open ? i.closes.map { "Closes " + MktStamp.day($0) } : i.opens.map { "Opens " + MktStamp.day($0) }
            return (name: i.name, small: i.board.word + ", " + i.market.name, value: when ?? "")
        }
        let facts = open.prefix(3).map { Tale.Fact(name: $0.name, value: $0.closes.map { "to " + MktStamp.day($0) } ?? "open") }
        return Tale(id: "k.issues", title: "New issues", sample: box.settings.sample, head: .words(open.count == 1 ? "One new share is open for bids" : "\(open.count) new shares are open for bids"),
                    small: next.isEmpty ? "" : "\(next.count) more coming", drawing: .facts(Array(facts)), page: { _ in AnyView(TaleRates(rows: Array(rows))) }, seconds: 8,
                    mark: open.map(\.name).sorted().joined(separator: ","), tile: Tale.Tile(big: "\(open.count)", unit: "open", line: "New issues"))
    }

    private func topNews() -> [MktNews] {
        let mine = box.watched, from = Self.made.news ?? box.news
        let all = MktNewsRead.top(from, .india, now: now, most: 6, mine: mine) + MktNewsRead.top(from, .us, now: now, most: 4, mine: mine)
        var out: [MktNews] = [], words: [Set<String>] = []
        for n in all where !seen.old(n.title, today: today) && URL(string: n.link)?.scheme == "https" {
            let w = StorySeen.words(n.title)
            if words.contains(where: { StorySeen.same($0, w) }) { continue }
            words.append(w); out.append(n)
        }
        return Array(out.prefix(7))
    }

    private func news() -> StoryRing? {
        let top = topNews(), tile = Tale.Tile(big: "\(top.count)", unit: top.count == 1 ? "story" : "stories", line: Self.few(top.compactMap(\.sector)))
        let t = top.enumerated().map { n, x -> Tale in
            let shares = x.symbols.prefix(4).compactMap(Self.item)
            let facts = shares.compactMap { i in box.quote(i)?.percent.map { Tale.Fact(name: Self.short(i), value: MktSay.change($0)) } }.prefix(3)
            let next = (top[(n + 1)...] + top[..<n]).prefix(3).map { TaleRead.Next(id: "k.news." + $0.link, title: $0.title, small: $0.source + ", " + MktWhen.ago($0.at, dayOnly: $0.dayOnly)) }
            let points = self.points(x, Array(shares))
            return Tale(id: "k.news." + x.link, title: x.sector ?? (x.kind == .news ? x.market.name : x.tag), slim: x.source, sample: box.settings.sample, head: .words(x.title),
                        small: x.source + ", " + Self.since(x.at, dayOnly: x.dayOnly), drawing: facts.isEmpty ? .none : .facts(Array(facts)),
                        page: { _ in AnyView(TaleRead(points: points, shares: Array(shares), next: Array(next), link: URL(string: x.link),
                                                      more: ("All market news", { MooRoute.open("money/markets") }))) },
                        link: URL(string: x.link), seconds: 9, mark: "1", tile: tile)
        }
        return t.isEmpty ? nil : StoryRing(id: "k.news", label: "News", icon: "newspaper.fill", tales: t)
    }

    private func points(_ n: MktNews, _ shares: [MktItem]) -> [String] {
        var out: [String] = []
        let time = Self.since(n.at, dayOnly: n.dayOnly)
        out.append(n.also.isEmpty ? "Reported by \(n.source), \(time)." : "Reported by \(n.source), \(time), and also by \(n.also.prefix(3).joined(separator: ", ")).")
        for i in shares.prefix(3) {
            guard let q = box.quote(i), let p = q.percent else { continue }
            let day = MktClock.key(q.stamp.at, i.market) == MktClock.key(now, i.market) ? "today" : "on " + MktStamp.day(MktClock.key(q.stamp.at, i.market))
            out.append(abs(p) < 0.1 ? "\(i.name) hardly moved \(day), at \(MktSay.price(q.price, i.market))." : "\(i.name) is \(p > 0 ? "up" : "down") \(MktSay.percent(abs(p))) \(day), at \(MktSay.price(q.price, i.market)).")
        }
        for i in shares.prefix(2) {
            if let r = box.reports.filter({ $0.symbol == i.id && $0.day >= MktClock.key(now, i.market) }).min(by: { $0.day < $1.day }) { out.append("\(i.name) reports its results on \(MktStamp.day(r.day)).") }
            let more = box.news.filter { $0.link != n.link && $0.symbols.contains(i.id) && n.at.timeIntervalSince($0.at) < 3 * 86_400 }.count
            if more > 1 { out.append("\(more) other stories on \(i.name) in three days.") }
        }
        if shares.isEmpty, let s = n.sector { out.append("It is about \(s.lowercased()) as a whole, not one company.") }
        if n.kind == .official { out.append("This is the regulator's own paper.") }
        return Array(out.prefix(6))
    }

    static func since(_ d: Date, dayOnly: Bool = false) -> String {
        let t = MktWhen.ago(d, dayOnly: dayOnly)
        if t == "now" { return "just now" }
        if t == "Today" { return "today" }
        return t.hasSuffix(" min") || t.hasSuffix(" h") ? t + " ago" : t
    }
    static func few(_ l: [String]) -> String {
        var out: [String] = []
        for x in l where !out.contains(x) { out.append(x) }
        let two = out.prefix(2).joined(separator: ", ")
        return two.count <= 17 ? two : out.first ?? ""
    }
    static func short(_ i: MktItem) -> String {
        if i.name.count <= 13 { return i.name }
        if i.symbol.count <= 6 { return i.symbol }
        var out = ""
        for w in i.name.split(separator: " ") { if !out.isEmpty, out.count + w.count + 1 > 13 { break }; out += (out.isEmpty ? "" : " ") + String(w) }
        return out
    }

    private func morning() -> StoryRing? {
        let r = RoutineStore.shared, day = RTime.today()
        guard let mins = r.slept(day) ?? HealthLog.sleepToday.map({ Int(($0.hours * 60).rounded()) }), mins > 0 else { return nil }
        let nights = (0..<7).reversed().map { n -> (day: String, mins: Int?) in let d = RTime.add(day, -n); return (d, n == 0 ? mins : r.slept(d)) }
        let known = nights.compactMap(\.mins), old = nights.dropLast().compactMap(\.mins)
        let average = known.reduce(0, +) / max(known.count, 1)
        var small = "Last night", chip = "", line = "Slept"
        if old.count >= 2 {
            let d = mins - old.reduce(0, +) / old.count
            if abs(d) < 10 { small = "As long as your other nights"; line = "As usual" } else {
                chip = Routine.span(abs(d)) + (d > 0 ? " more" : " less"); line = chip
                small = "than your other nights"
            }
        }
        let a = r.answers(day)["wake"], bed = r.answers(RTime.add(day, -1))["bed"]
        var night: [(name: String, value: String)] = []
        if let b = bed, b.choice == "bed" {
            night.append((name: "In bed", value: b.at))
            if let s = a?.asleep, s > 0, let m = RTime.mins(b.at) { night.append((name: "Asleep about", value: RTime.hhmm(m + s))) }
        }
        if let a, a.choice == "up" { night.append((name: "Up", value: a.at)) }
        if let s = a?.rating, s > 0 { night.append((name: "How it felt", value: Routine.sleepStar(s))) }

        var tiles: [TaleTiles.Tile] = [], say = ""
        if known.count >= 3 {
            let beds = (1...7).compactMap { n -> Int? in
                guard let b = r.answers(RTime.add(day, -n))["bed"], b.choice == "bed" else { return nil }
                return RTime.rel(b.at)
            }
            tiles.append(.init(name: "Average", value: Routine.span(average)))
            if beds.count >= 3 { tiles.append(.init(name: "Bed time", value: RTime.clock(beds.reduce(0, +) / beds.count))) }
            tiles.append(.init(name: "7 hours or more", value: "\(known.filter { $0 >= 420 }.count) of \(known.count)"))
            if beds.count >= 3 {
                let plan = r.bedTime(day), late = beds.reduce(0, +) / beds.count - RTime.rel(plan)
                if late > 20 { say = "This week you went to bed about \(Routine.span(late)) after your planned \(plan)." }
                else if late < -20 { say = "This week you went to bed about \(Routine.span(-late)) before your planned \(plan)." }
                else { say = "Your bed times stayed close to your planned \(plan) this week." }
            }
        }
        let bars = nights.enumerated().map { n, x in
            Tale.Bar(id: n, label: Self.weekday(x.day, 2), value: Double(x.mins ?? 0), says: x.mins.map(Routine.span) ?? "Not noted", about: "Night to " + Self.weekday(x.day, 0), lit: n == 6)
        }
        let t = Tale(id: "k.morning", title: "Slept", slimValue: Routine.span(mins), head: .number(Tale.Number(value: Double(mins), say: { Routine.span(Int($0.rounded())) })), small: small,
                     drawing: known.count >= 3 ? .bars(bars) : .facts(night.prefix(3).map { Tale.Fact(name: $0.name, value: $0.value) }),
                     page: { [tiles, say, night] _ in AnyView(TaleMorning(tiles: tiles, say: say, night: night)) }, seconds: 7, mark: day, chip: chip,
                     tile: Tale.Tile(big: Routine.span(mins).replacingOccurrences(of: " min", with: mins < 60 ? " min" : ""), line: line))
        return StoryRing(id: "k.morning", label: "Morning", icon: "sun.horizon.fill", tales: [t])
    }
    static func weekday(_ day: String, _ letters: Int) -> String {
        guard let d = RTime.date(day) else { return "" }
        let f = DateFormatter(); f.locale = Locale(identifier: "en_GB"); f.dateFormat = "EEEE"
        let s = f.string(from: d)
        return letters > 0 ? String(s.prefix(letters)) : s
    }

    private func money() -> StoryRing? {
        let book = Self.made.money ?? MoneyFile.read()
        guard !book.entries.isEmpty else { return nil }
        let st = MoneyStats(book: book, month: Date())
        guard st.spent > 0 else { return nil }
        let days = st.daysSoFar, cal = Calendar.current
        var sum = 0.0
        let run = st.daily.prefix(days).map { v -> Double in sum += v; return sum }
        var small = "", chip = "", line = "This month"
        if st.budget > 0 {
            let over = st.spent > st.budget, d = abs(st.budget - st.spent)
            chip = MoneyFmt.rupees(d.rounded()) + (over ? " over" : " left"); small = over ? "your budget" : "of your budget"
            line = MoneyFmt.short(d) + (over ? " over" : " left")
        } else if let p = cal.date(byAdding: .month, value: -1, to: st.start) {
            let was = MoneyStats(book: book, month: p).daily.prefix(days).reduce(0, +)
            if was > 0 {
                let d = st.spent - was
                let same = abs(d) < was * 0.03
                chip = same ? "" : MoneyFmt.short(abs(d)) + (d > 0 ? " more" : " less")
                small = same ? "About the same as by now last month" : "than by now last month"
            }
        }
        if small.isEmpty { small = MoneyFmt.short(st.perDay) + " a day" }
        var tiles: [TaleTiles.Tile] = []
        if st.earned > 0 {
            tiles.append(.init(name: "Money in", value: MoneyFmt.short(st.earned)))
            tiles.append(.init(name: "Kept", value: (st.earned < st.spent ? "−" : "") + MoneyFmt.short(abs(st.earned - st.spent))))
        }
        tiles.append(.init(name: "A usual day", value: MoneyFmt.short(st.perDay)))
        let bars = st.slices.prefix(6).map { TaleBars.Bar(name: MoneyKind.of($0.id).name, says: MoneyFmt.rupees($0.amount.rounded()), value: $0.amount) }
        let f = DateFormatter(); f.locale = Locale(identifier: "en_GB"); f.dateFormat = "d MMM"
        let big = st.outs.sorted { $0.amount > $1.amount }.prefix(3).map { e in
            (name: e.payee.isEmpty ? MoneyKind.of(e.category).name : e.payee, small: f.string(from: e.at) + ", " + MoneyKind.of(e.category).name, value: MoneyFmt.rupees(e.amount.rounded()))
        }
        let start = st.start, of = max(st.daily.count, 2)
        var chart = Tale.Line(values: [0] + run, base: st.budget > 0 ? st.budget : nil, part: Double(days) / Double(of), read: { n in
            let d = cal.date(byAdding: .day, value: max(n - 1, 0), to: start) ?? start
            return (MoneyFmt.rupees(n == 0 ? 0 : run[min(n - 1, run.count - 1)].rounded()), "by " + f.string(from: d))
        })
        chart.from = f.string(from: start); chart.to = f.string(from: cal.date(byAdding: .day, value: of - 1, to: start) ?? start)
        chart.baseSays = "Budget " + MoneyFmt.rupees(st.budget.rounded())
        let drawing: Tale.Drawing = run.count > 1 ? .line(chart) : .none
        let t = Tale(id: "k.money", title: "Spent this month", slimValue: MoneyFmt.short(st.spent),
                     head: .number(Tale.Number(value: st.spent.rounded(), say: { MoneyFmt.rupees($0.rounded()) })), small: small, drawing: drawing,
                     page: { _ in AnyView(TaleMoney(tiles: tiles, bars: Array(bars), big: Array(big))) }, seconds: 8, mark: "\(LifeDay.key(st.start))-\(st.entries.count)", chip: chip,
                     tile: Tale.Tile(big: MoneyFmt.short(st.spent), line: line))
        return StoryRing(id: "k.money", label: "Money", icon: "indianrupeesign", tales: [t])
    }

    private func workout() -> StoryRing? {
        let book = GymBook.shared, today = LifeDay.key()
        guard let s = book.finished.first, s.doneSets > 0, LifeDay.key(s.start) >= RTime.add(today, -1) else { return nil }
        let time = s.mins.map { Routine.span($0) } ?? ""
        let done = s.exercises.filter { $0.doneSets > 0 }
        func kg(_ v: Double) -> String { MktSay.count(v.rounded(), .india) + " kg" }
        var tiles: [TaleTiles.Tile] = [.init(name: "Sets", value: "\(s.doneSets)"), .init(name: "Exercises", value: "\(done.count)")]
        if !time.isEmpty { tiles.append(.init(name: "Time", value: time)) }
        if let up = done.filter({ ($0.up ?? 0) > 0 }).max(by: { ($0.up ?? 0) < ($1.up ?? 0) }), let u = up.up {
            tiles.append(.init(name: "Went up", value: "+" + Self.weight(u), small: up.name))
        } else if s.volume > 0 { tiles.append(.init(name: "Lifted", value: kg(s.volume))) }
        var parts: [(String, Int)] = []
        for e in done { if let i = parts.firstIndex(where: { $0.0 == e.part }) { parts[i].1 += e.doneSets } else { parts.append((e.part, e.doneSets)) } }
        let muscles = parts.sorted { $0.1 > $1.1 }.map { TaleBars.Bar(name: book.partName($0.0), says: $0.1 == 1 ? "1 set" : "\($0.1) sets", value: Double($0.1)) }
        let list = done.map { e -> (name: String, small: String, value: String) in
            let best = e.sets.filter { $0.done != nil }.max { ($0.kg, $0.reps) < ($1.kg, $1.reps) }
            return (name: e.name, small: e.doneSets == 1 ? "1 set" : "\(e.doneSets) sets", value: best.map { $0.kg > 0 ? Self.weight($0.kg) + " × \($0.reps)" : "\($0.reps) reps" } ?? "")
        }
        let past = Array(book.finished.prefix(6).reversed()), lifts = s.volume > 0 && past.filter { $0.volume > 0 }.count >= 2
        let f = DateFormatter(); f.locale = Locale(identifier: "en_GB"); f.dateFormat = "d MMM"
        let bars = past.enumerated().map { n, x in
            Tale.Bar(id: n, label: f.string(from: x.start), value: x.volume, says: kg(x.volume), about: book.title(x) + ", " + f.string(from: x.start), lit: x.id == s.id)
        }
        let t = Tale(id: "k.workout", title: book.title(s), slimValue: s.volume > 0 ? kg(s.volume) : "\(s.doneSets) sets",
                     head: s.volume > 0 ? .number(Tale.Number(value: s.volume.rounded(), say: { kg($0) })) : .number(Tale.Number(value: Double(s.doneSets), say: { "\(Int($0.rounded())) sets" })),
                     small: time.isEmpty ? "" : "in " + time,
                     drawing: lifts ? .bars(bars) : .facts([Tale.Fact(name: "Exercises", value: "\(done.count)")] + (time.isEmpty ? [] : [Tale.Fact(name: "Time", value: time)])),
                     page: { _ in AnyView(TaleWorkout(tiles: tiles, muscles: muscles, list: list)) }, seconds: 8, mark: s.id, chip: s.volume > 0 ? "\(s.doneSets) sets" : "",
                     tile: s.volume > 0 ? Tale.Tile(big: MktSay.count(s.volume.rounded(), .india), line: "kg lifted") : Tale.Tile(big: "\(s.doneSets)", unit: "sets", line: time.isEmpty ? "done" : "in " + time))
        return StoryRing(id: "k.workout", label: "Workout", icon: "dumbbell.fill", tales: [t])
    }
    private static func weight(_ v: Double) -> String { (v == v.rounded() ? String(Int(v)) : String(format: "%.1f", v)) + " kg" }

    private func pulse() -> StoryRing? {
        guard let st = Self.made.pulse ?? PulseStore.shared.stats else { return nil }
        let day = Date().addingTimeInterval(-36 * 3600)
        let has: [String: Bool] = ["review": st.reviewTotal > 0, "projects": st.openTotal > 0, "team": st.feed.contains { ($0.at ?? .distantPast) > day }, "ships": st.ships.contains { ($0.at ?? .distantPast) > day }]
        let t = ["review", "team", "ships", "projects"].filter { has[$0] == true }.compactMap { id -> Tale? in
            let s = Stories.make(id, st, PulseStore.shared.lists)
            guard let first = s.slides.first else { return nil }
            var head = "", small = "", bars: [StoryBar] = []
            switch first {
            case .big(_, let n, let c, let b): head = n; small = c; bars = b
            case .bars(let k, let t, let b): head = t.isEmpty ? k : t; bars = b
            case .list(let k, let t, _): head = t.isEmpty ? k : t
            }
            if bars.isEmpty { for case .bars(_, _, let b) in s.slides where bars.isEmpty { bars = b } }
            let number = Double(head), show = bars.prefix(7)
            let big: Tale.Head = number == nil ? .words(head) : .number(Tale.Number(value: number ?? 0, say: { "\(Int($0.rounded()))" }))
            let high = show.map(\.value).max(), top = show.firstIndex { $0.value == high }
            var chip = ""
            if id == "review" {
                var said = small.components(separatedBy: " · ").filter { !$0.isEmpty && !$0.hasPrefix("0 ") }
                chip = said.isEmpty ? "" : said.removeFirst()
                small = chip.isEmpty ? "Nothing urgent or past due" : said.isEmpty ? "" : "and " + said.joined(separator: ", ")
            }
            return Tale(id: "k.pulse." + id, title: s.title, slimValue: number == nil ? nil : head,
                        head: big, small: small,
                        drawing: show.isEmpty ? .none : .bars(show.enumerated().map { n, b in Tale.Bar(id: n, label: b.label, value: b.value, says: b.note.isEmpty ? "\(Int(b.value))" : b.note, about: b.label, lit: n == top) }),
                        page: { _ in AnyView(TaleSlides(slides: s.slides)) }, seconds: 7, mark: Stories.mark(id, st), chip: chip,
                        tile: Tale.Tile(big: number == nil ? "" : head, line: s.title))
        }
        return t.isEmpty ? nil : StoryRing(id: "k.pulse", label: "Pulse", icon: "square.stack.3d.up.fill", tales: t)
    }

    private func work() -> StoryRing? {
        guard let st = Self.made.pulse ?? PulseStore.shared.stats else { return nil }
        let today = Board.dayF.string(from: Date()), end = RTime.add(today, 7)
        let all = st.mine.filter { !PulseStates.closed($0.state) && !$0.due.isEmpty }.sorted { $0.due < $1.due }
        let late = all.filter { $0.due < today }, now = all.filter { $0.due == today }, week = all.filter { $0.due > today && $0.due < end }, later = all.filter { $0.due >= end }
        guard !(late.isEmpty && now.isEmpty && week.isEmpty) else { return nil }
        let parts = [("Late", late), ("Due today", now), ("This week", week), ("Later", later)].filter { !$0.1.isEmpty }.map { TaleWork.Part(name: $0.0, items: $0.1) }
        let bars = (0..<7).map { n -> Tale.Bar in
            let d = RTime.add(today, n), on = all.filter { $0.due == d }
            return Tale.Bar(id: n, label: n == 0 ? "Today" : Self.weekday(d, 2), value: Double(on.count), says: on.count == 1 ? "1 item" : "\(on.count) items",
                            about: on.isEmpty ? (n == 0 ? "Today" : Self.weekday(d, 0)) : on.prefix(3).map(\.key).joined(separator: ", "), lit: n == 0)
        }
        let n = late.count + now.count + week.count
        let today1 = now.isEmpty ? "" : "\(now.count) today", late1 = late.isEmpty ? "" : "\(late.count) late", both = [today1, late1].filter { !$0.isEmpty }
        let t = Tale(id: "k.work", title: "Your work due this week", slim: "Due this week", slimValue: "\(n)", head: .number(Tale.Number(value: Double(n), say: { "\(Int($0.rounded()))" })),
                     small: both.count > 1 ? "and " + late1 : both.isEmpty ? "Nothing due today" : "", drawing: now.isEmpty && week.isEmpty ? .none : .bars(bars),
                     page: { _ in AnyView(TaleWork(parts: parts, day: { i in
                         i.due < today ? "Late, " + MktStamp.day(i.due) : i.due == today ? "Today" : i.due < end ? Self.weekday(i.due, 3) : MktStamp.day(i.due)
                     })) }, seconds: 7, mark: today + (late + now + week).map(\.key).joined(separator: ","), chip: both.first ?? "",
                     tile: Tale.Tile(big: "\(n)", unit: "due", line: both.isEmpty ? "This week" : both.joined(separator: ", ")))
        return StoryRing(id: "k.work", label: "My work", icon: "checklist", tales: [t])
    }
}

extension MktStamp {
    static func clock(_ d: Date, _ m: Mkt) -> String { let n = MktClock.minute(d, m); return String(format: "%02d:%02d", n / 60, n % 60) }
}
