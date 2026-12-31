import SwiftUI

struct MarketsDetail: View {
    @ObservedObject private var box = Markets.shared
    @State var item: MktItem
    @State private var span: MktSpan = .day
    @State private var futures: [MktItem] = []
    @State private var dates: [String] = []
    @State private var lot: Double?
    @StateObject private var keep = MktInsightKeeper()

    init(item: MktItem) { _item = State(initialValue: item) }

    private var m: Mkt { item.market }
    private var hasOptions: Bool { item.kind == .share || item.kind == .index || (item.kind == .fund && m == .us) }

    var body: some View {
        MktPage(title: item.symbol, folds: true) { MktHero(item: item, span: $span) } sheet: {
            if box.settings.sample { MktSampleNote() } else if !box.prices(m) { MktKeyCard() }
            if let f = box.fault("prices.\(m.rawValue)") { MktQuiet(text: f, icon: "exclamationmark.triangle") }
            if m == .india, let f = box.fault("upstox") { MktQuiet(text: f, icon: "exclamationmark.triangle") }
            if MktInsightKeeper.fits(item) {
                MktInsightBlock(insight: keep.insight, busy: keep.busy || keep.insight == nil, gaps: keep.gaps, words: item.kind == .index ? ("What speaks for it", "What speaks against it") : ("Reasons to buy", "Reasons to avoid"), name: item.name)
            }
            if MktInsightKeeper.fits(item) { MktDeepBlock(subject: .of(item, cik: m == .us ? MktCompanies.find(.us, item.symbol)?.cik : nil)) }
            if let b = keep.books { MktBooksGlance(books: b, item: item) }
            if !keep.ratios.isEmpty { numbers }
            news
            day
            if !dates.isEmpty || !futures.isEmpty { derivatives }
            MktStudyLinks(item: item, options: !dates.isEmpty)
            exchange
        }
        .toolbar { ToolbarItem(placement: .topBarTrailing) { MktStar(on: box.watches(item), top: true) { box.watch(item) } } }
        .refreshable { await box.refreshPrices([item] + futures); await keep.load(item) }
        .task { await box.follow([item]) }
        .task(id: "\(box.prices(m))") { await load() }
    }

    private func load() async {
        item = await box.tidy(item)
        await keep.load(item)
        guard hasOptions else { return }
        if let e = try? await box.expiries(item) { dates = e.days; lot = e.lot }
        futures = await box.futures(item)
        if !futures.isEmpty { await box.refreshPrices(futures) }
    }

    @ViewBuilder private var day: some View {
        if let q = box.quote(item) {
            MktHead("Today's prices")
            VStack(spacing: 10) {
                if let lo = q.low, let hi = q.high, hi > lo { MktSlider(title: "Today", low: lo, high: hi, now: q.price, market: m) }
                if let lo = q.floor, let hi = q.ceiling, hi > lo { MktSlider(title: "Limits today", low: lo, high: hi, now: q.price, market: m) }
                if let lo = q.yearLow, let hi = q.yearHigh, hi > lo { MktSlider(title: "Past year", low: lo, high: hi, now: q.price, market: m) }
            }
            let cells = stats(q)
            LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 10), count: 2), spacing: 10) {
                ForEach(cells, id: \.0) { c in MktStat(label: c.0, value: c.1) }
            }
        }
    }
    private func stats(_ q: MktQuote) -> [(String, String)] {
        var a: [(String, String)] = []
        if let v = q.open { a.append(("Opened at", MktSay.count(v, item))) }
        if let v = q.before { a.append(("Closed before at", MktSay.count(v, item))) }
        if let v = q.volume, v > 0 { a.append((item.kind == .index ? "Shares traded" : "Traded today", MktSay.many(v, m))) }
        if let b = q.bid, let s = q.ask, b > 0, s > 0 { a.append(("Buyers / sellers", "\(MktSay.loose(b, m)) / \(MktSay.loose(s, m))")) }
        if let v = q.openInterest, v > 0 { a.append(("Open contracts", MktSay.many(v, m))) }
        return a
    }

    private var exchange: some View {
        VStack(alignment: .leading, spacing: 10) {
            MktHead("Exchange details")
            MktLines(rows)
        }
    }
    private var rows: [MktLines.Line] {
        let now = Markets.now, s = MktWhen.state(m, item.board, now), book = MktHoursBook.of(m)
        var a: [MktLines.Line] = []
        a.append(.init(name: "Exchange", value: item.exchange, sub: nil))
        a.append(.init(name: "Symbol", value: item.symbol, sub: item.isin ?? isin))
        a.append(.init(name: "Market", value: s.says, sub: s.why, info: MktDetailWords.hours(m, item.board)))
        if let next = holiday(book, now) { a.append(.init(name: "Next holiday", value: MktWhen.day(next.0, m), sub: next.1)) }
        if let t = item.tick { a.append(.init(name: "Smallest price step", value: MktSay.price(t, m), info: MktDetailWords.tick)) }
        else if m == .us { a.append(.init(name: "Smallest price step", value: "$0.01", info: MktDetailWords.tick)) }
        if item.kind != .index { a.append(.init(name: "Sold in lots of", value: MktSay.many(item.lot ?? 1, m), info: MktDetailWords.lot)) }
        if let q = box.quote(item), let lo = q.floor, let hi = q.ceiling {
            a.append(.init(name: "Limits today", value: "\(MktSay.loose(lo, m)) to \(MktSay.loose(hi, m))", info: MktDetailWords.limits(m)))
        } else if item.kind != .index {
            a.append(.init(name: "Price limits", value: m == .us ? "5 or 10% in 5 minutes" : "Set by the exchange each day", info: MktDetailWords.limits(m)))
        }
        if let l = lot ?? futures.first?.lot { a.append(.init(name: "Futures and options lot", value: MktSay.many(l, m), info: MktDetailWords.lot)) }
        if let x = item.expiry { a.append(.init(name: "Ends", value: MktStamp.day(x))) }
        if let x = item.sector { a.append(.init(name: "Industry", value: x)) }
        return a
    }
    private var isin: String? { box.isin(item) }

    private func holiday(_ b: MktHoursBook, _ now: Date) -> (String, String)? {
        let today = MktClock.key(now, m)
        var all = b.holidays
        for (k, v) in b.also[item.board] ?? [:] { all[k] = v }
        return all.filter { $0.key > today }.min { $0.key < $1.key }.map { ($0.key, $0.value) }
    }

    private var derivatives: some View {
        VStack(alignment: .leading, spacing: 10) {
            MktHead("Futures and options")
            VStack(spacing: 0) {
                if !dates.isEmpty {
                    NavigationLink { MktChainPage(item: item, dates: dates, lot: lot) } label: {
                        HStack {
                            VStack(alignment: .leading, spacing: 2) {
                                Text("Option chain").font(.system(size: 16, weight: .medium))
                                Text("\(dates.count) expiry dates, next \(MktWhen.day(dates[0], m))").font(.system(size: 13)).foregroundStyle(.secondary)
                            }
                            Spacer()
                            Image(systemName: "chevron.right").font(.system(size: 12, weight: .semibold)).foregroundStyle(.secondary)
                        }
                        .padding(14).contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                }
                ForEach(futures) { f in
                    Divider().padding(.leading, 14)
                    NavigationLink { MarketsDetail(item: f) } label: { MktRow(item: f).padding(.horizontal, 14) }.buttonStyle(.plain)
                }
            }
            .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(MktInk.soft))
        }
    }

    private var numbers: some View {
        VStack(alignment: .leading, spacing: 10) {
            MktHead("Against its industry")
            MktLines(keep.ratios.map { r in MktLines.Line(name: r.name, value: r.own, sub: r.sector.map { "Its industry: \($0)" }) })
        }
    }

    @ViewBuilder private var news: some View {
        let id = "\(m.rawValue):\(item.symbol)"
        let told = box.reports.filter { $0.symbol == id }
        let guess = told.contains { $0.day >= MktClock.key(Markets.now, m) } ? [] : box.usual.filter { $0.symbol == id }
        let rep = (told + guess).sorted { $0.day > $1.day }.prefix(3)
        let n = box.news.filter { $0.symbols.contains(id) }.sorted { $0.at > $1.at }.prefix(6)
        if item.kind == .share || !n.isEmpty {
            MktHead("Results and news")
            if rep.isEmpty, n.isEmpty { MktQuiet(text: "Nothing about it right now.") }
            VStack(spacing: 0) {
                ForEach(rep) { r in
                    HStack {
                        VStack(alignment: .leading, spacing: 2) {
                            Text(r.quarter.map { "Results, \($0)" } ?? "Results").font(.system(size: 16, weight: .medium))
                            Text(r.words ?? r.when ?? r.source).font(.system(size: 13)).foregroundStyle(.secondary)
                        }
                        Spacer()
                        Text(MktWhen.day(r.day, m)).font(.system(size: 15, weight: .medium)).monospacedDigit()
                    }
                    .padding(.vertical, 11)
                    Divider()
                }
                ForEach(n) { x in MktNewsRow(news: x); if x.id != n.last?.id { Divider() } }
            }
        }
    }
}

enum MktDetailWords {
    static let tick = MktInfo(title: "Smallest price step", parts: [("What it is", "Prices move in steps of this size. An order between two steps is refused.")])
    static let lot = MktInfo(title: "Lot", parts: [("What it is", "The smallest number you can trade. Shares go one at a time; futures and options only in whole lots, so one contract is worth a lot more than its price.")])
    static func limits(_ m: Mkt) -> MktInfo {
        m == .india
            ? MktInfo(title: "Limits today", parts: [("What it is", "The exchange refuses orders outside this range for the day. Shares without futures have a fixed band; for shares with futures the band widens when it is reached."),
                                                     ("Why it matters", "At the limit there may be nobody on the other side, so a stop may not work at its price.")])
            : MktInfo(title: "Price limits", parts: [("What it is", "US shares have no daily limit. If a price runs more than 5 % (big shares) or 10 % (others) from its last five minutes, trading pauses for five minutes.")])
    }
    static func hours(_ m: Mkt, _ b: MktBoard) -> MktInfo {
        let book = MktHoursBook.of(m)
        func t(_ n: Int) -> String { String(format: "%02d:%02d", n / 60, n % 60) }
        let h = book.hours[b] ?? book.hours[.shares] ?? (0, 0)
        let zone = m == .india ? "India time" : "New York time"
        var p: [(head: String, text: String)] = [("Hours", "\(t(h.0)) to \(t(h.1)), \(zone), Monday to Friday except holidays.")]
        if m == .us { p.append((head: "Outside these hours", text: "US shares also trade before and after, and overnight, with few buyers and sellers. Here the market counts as open only in its regular hours.")) }
        p.append((head: "Holidays", text: "The list here runs through \(book.through)."))
        return MktInfo(title: "Hours", parts: p)
    }
}

struct MktChainPage: View {
    enum Show: String, CaseIterable, Identifiable { case open = "Open contracts", traded = "Traded today", swing = "Expected swing"; var id: String { rawValue } }
    enum Near: String, CaseIterable, Identifiable { case close = "Near the price", wide = "Wider", all = "All strikes"; var id: String { rawValue }; var n: Int { self == .close ? 8 : self == .wide ? 16 : 500 } }
    @ObservedObject private var box = Markets.shared
    let item: MktItem
    let dates: [String]
    let lot: Double?
    @State private var day = ""
    @State private var chain: MktChain?
    @State private var why: String?
    @State private var show: Show = .open
    @State private var near: Near = .close
    @State private var picked: MktStrike?

    init(item: MktItem, dates: [String], lot: Double?) {
        self.item = item; self.dates = dates; self.lot = lot
        _day = State(initialValue: dates.first ?? "")
    }

    private func amount(_ s: MktOptionSide?) -> Double? { switch show { case .open: s?.openInterest; case .traded: s?.volume; case .swing: s?.swing } }

    var body: some View {
        let c = chain
        MktPage(title: "\(item.symbol) options") {
            VStack(alignment: .leading, spacing: 12) {
                HStack(alignment: .firstTextBaseline) {
                    VStack(alignment: .leading, spacing: 2) {
                        Text("\(item.name) now").font(.system(size: 14)).foregroundStyle(MktInk.quiet)
                        Text((c?.now ?? box.quote(item)?.price).map { MktSay.count($0, item) } ?? "–").font(.system(size: 26, weight: .semibold)).monospacedDigit().foregroundStyle(.white)
                    }
                    Spacer()
                    if let lot { VStack(alignment: .trailing, spacing: 2) {
                        Text("Lot").font(.system(size: 14)).foregroundStyle(MktInk.quiet)
                        Text(MktSay.many(lot, item.market)).font(.system(size: 17, weight: .medium)).foregroundStyle(.white)
                    } }
                }
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 8) {
                        ForEach(dates, id: \.self) { d in
                            Button { Haptic.tap(); day = d } label: {
                                Text(MktWhen.day(d, item.market)).font(.system(size: 15, weight: .medium)).foregroundStyle(d == day ? Color.black : Color.white.opacity(0.75))
                                    .padding(.horizontal, 13).frame(height: 32).background(Pill().fill(d == day ? AnyShapeStyle(Color.white) : AnyShapeStyle(TopBar.button)))
                            }
                            .buttonStyle(.plain)
                        }
                    }
                    .padding(.horizontal, 16)
                }
                .padding(.horizontal, -16)
            }
            .padding(.horizontal, 16).padding(.top, 4).padding(.bottom, 16)
        } sheet: {
            FilterRow {
                FilterMenu(title: show.rawValue, on: show != .open) { ForEach(Show.allCases) { s in FilterTick(title: s.rawValue, on: show == s) { show = s } } }
                FilterMenu(title: near.rawValue, on: near != .close) { ForEach(Near.allCases) { s in FilterTick(title: s.rawValue, on: near == s) { near = s } } }
            }
            if let c {
                HStack { MktChip(stamp: c.stamp, market: item.market, board: .derivatives); Spacer() }
                table(c)
                summary(c)
            } else if let why { MktQuiet(text: why, icon: "exclamationmark.triangle") } else { ProgressView().frame(maxWidth: .infinity).padding(.vertical, 40) }
        }
        .task(id: day) { await load() }
        .refreshable { await load() }
        .sheet(item: $picked) { s in MktStrikeSheet(row: s, item: item, expiry: day, lot: lot) }
    }

    private func load() async {
        guard !day.isEmpty else { return }
        why = nil
        do { let c = try await box.chain(item, day); if !Task.isCancelled { withAnimation(.snappy(duration: 0.25)) { chain = c } } }
        catch let f as MktFault { chain = nil; why = f.says } catch { }
    }

    private func table(_ c: MktChain) -> some View {
        let rows = c.around(near.n), top = max(rows.flatMap { [amount($0.call), amount($0.put)] }.compactMap { $0 }.max() ?? 1, 0.0001)
        let line = c.now.flatMap { now in rows.first { $0.strike >= now }?.strike }
        return VStack(spacing: 0) {
            HStack { Text("Calls").frame(maxWidth: .infinity, alignment: .leading); Text("Strike").frame(width: 84); Text("Puts").frame(maxWidth: .infinity, alignment: .trailing) }
                .font(.system(size: 13, weight: .medium)).foregroundStyle(.secondary).padding(.bottom, 6)
            LazyVStack(spacing: 0) {
                ForEach(rows) { r in
                    if r.strike == line, let now = c.now {
                        HStack(spacing: 8) {
                            Rectangle().fill(Color.primary).frame(height: 1)
                            Text(MktSay.count(now, item)).font(.system(size: 12, weight: .semibold)).monospacedDigit().fixedSize()
                            Rectangle().fill(Color.primary).frame(height: 1)
                        }
                        .padding(.vertical, 3)
                    }
                    Button { Haptic.tap(); picked = r } label: {
                        HStack(spacing: 0) {
                            side(r.call, top, leading: true)
                            Text(MktSay.many(r.strike, item.market)).font(.system(size: 15, weight: .semibold)).monospacedDigit().frame(width: 84)
                            side(r.put, top, leading: false)
                        }
                        .frame(height: 46).contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }
    private func side(_ s: MktOptionSide?, _ top: Double, leading: Bool) -> some View {
        let v = amount(s)
        return VStack(alignment: leading ? .leading : .trailing, spacing: 1) {
            Text(s?.price.map { MktSay.fixed($0, item.market) } ?? "–").font(.system(size: 15, weight: .medium)).monospacedDigit()
            Text(v.map { show == .swing ? "\(MktSay.percent($0))" : MktSay.many($0, item.market) } ?? "–").font(.system(size: 12)).monospacedDigit().foregroundStyle(.secondary)
        }
        .padding(.horizontal, 8)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: leading ? .leading : .trailing)
        .background(alignment: leading ? .trailing : .leading) {
            GeometryReader { g in
                RoundedRectangle(cornerRadius: 6, style: .continuous).fill(Color.primary.opacity(0.09))
                    .frame(width: max(0, g.size.width * 0.45 * CGFloat((v ?? 0) / top)))
                    .frame(maxWidth: .infinity, alignment: leading ? .trailing : .leading)
            }
            .padding(.vertical, 3)
        }
    }
    private func summary(_ c: MktChain) -> some View {
        MktLines([
            .init(name: "Open calls", value: MktSay.many(c.callsOpen, item.market)),
            .init(name: "Open puts", value: MktSay.many(c.putsOpen, item.market)),
            .init(name: "Puts for each call", value: c.ratio.map { String(format: "%.2f", $0) } ?? "–",
                  info: MktInfo(title: "Puts for each call", parts: [("What it is", "Open put contracts divided by open call contracts, for this expiry."),
                                                                    ("How it is used", "Often quoted as a mood reading. Every contract has a buyer and a seller, so it does not say which side is right.")]))
        ])
    }
}

struct MktStrikeSheet: View {
    let row: MktStrike
    let item: MktItem
    let expiry: String
    let lot: Double?

    private func lines(_ s: MktOptionSide) -> [MktLines.Line] {
        let m = item.market
        var a: [MktLines.Line] = []
        a.append(.init(name: "Price", value: s.price.map { MktSay.price($0, m) } ?? "–", sub: s.price.flatMap { p in s.before.flatMap { b in b > 0 ? "\(MktSay.change((p / b - 1) * 100)) since the close" : nil } }))
        if let p = s.price, let lot { a.append(.init(name: "One lot costs", value: MktSay.money(p * lot, m, whole: true), sub: "\(MktSay.many(lot, m)) × the price, before costs")) }
        if let b = s.bid, let k = s.ask { a.append(.init(name: "Buyers / sellers", value: "\(MktSay.loose(b, m)) / \(MktSay.loose(k, m))")) }
        if let v = s.openInterest { a.append(.init(name: "Open contracts", value: MktSay.many(v, m), sub: s.openInterestBefore.map { "\(v >= $0 ? "+" : MktSay.minus)\(MktSay.many(abs(v - $0), m)) since the day before" })) }
        if let v = s.volume { a.append(.init(name: "Traded today", value: MktSay.many(v, m))) }
        if let v = s.swing { a.append(.init(name: "Expected swing", value: "\(MktSay.percent(v)) a year", info: MktInfo(title: "Expected swing", parts: [("What it is", "Implied volatility: how much movement the option's price assumes, up or down, over a year. A high one means the option is dear for its strike and date.")]))) }
        if let v = s.delta { a.append(.init(name: "Delta", value: String(format: "%.2f", v), info: MktInfo(title: "Delta", parts: [("What it is", "How much the option moves when \(item.name) moves by one.")]))) }
        if let v = s.theta { a.append(.init(name: "Theta", value: String(format: "%.2f", v), info: MktInfo(title: "Theta", parts: [("What it is", "How much the option loses in a day if nothing else changes.")]))) }
        return a
    }
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 14) {
                Text("\(item.name) \(MktSay.many(row.strike, item.market))").font(.system(size: 22, weight: .semibold))
                Text("Ends \(MktStamp.day(expiry))").font(.system(size: 15)).foregroundStyle(.secondary)
                if let c = row.call { MktHead("Call"); MktLines(lines(c)) }
                if let p = row.put { MktHead("Put"); MktLines(lines(p)) }
            }
            .padding(.horizontal, 16).padding(.top, 28).padding(.bottom, 28)
        }
        .presentationDetents([.medium, .large]).presentationDragIndicator(.visible)
    }
}
