import SwiftUI

func mktFlip<T: Hashable>(_ set: inout Set<T>, _ v: T) {
    if set.contains(v) { set.remove(v) } else { set.insert(v) }
}

enum MktIPOWords {
    static func color(_ s: MktIPO.State) -> Color {
        switch s {
        case .open: MktInk.up
        case .upcoming, .priced: MktInk.warm
        case .postponed, .withdrawn: MktInk.down
        default: .secondary
        }
    }
    static func next(_ i: MktIPO, _ price: Double? = nil) -> String {
        let now = Markets.now, m = i.market
        func on(_ d: String?, _ lead: String) -> String? {
            d.map { d in
                let day = MktWhen.day(d, m)
                return "\(lead) \(day == "Today" ? "today" : day)"
            }
        }
        let guess = i.days().first { $0.name.lowercased().contains("list") || $0.name.lowercased().contains("trad") }
        switch i.now(now) {
        case .open: return on(i.closes, "Closes") ?? "Open"
        case .upcoming: return on(i.opens, "Opens") ?? on(i.lists, "Lists") ?? "Dates not set"
        case .closed, .allotted, .priced:
            if let l = i.lists { return on(l, m == .us ? "Trades" : "Lists") ?? "" }
            return guess.flatMap { on($0.day, "Should list") } ?? "Listing day not known"
        case .filed: return on(i.files, "Filed") ?? "Filed"
        case .listed:
            if let g = i.since(price) { return "\(MktSay.change(g)) since issue" }
            return i.dayGain.map { "\(MktSay.change($0)) first day" } ?? on(i.lists, "Listed") ?? "Listed"
        case .postponed, .withdrawn, .rumour: return i.now(now).word
        }
    }
    static func place(_ i: MktIPO) -> String {
        var o = [i.board.word]
        if i.kind != .shares { o.append(i.kind.word) }
        if let s = i.size { o.append(MktSay.big(s, i.market)) }
        return o.joined(separator: " · ")
    }
}

struct MktStateChip: View {
    let state: MktIPO.State
    var body: some View {
        let c = MktIPOWords.color(state)
        Text(state.word).font(.system(size: 12, weight: .medium)).foregroundStyle(c)
            .padding(.horizontal, 8).padding(.vertical, 3)
            .background(Pill().fill(c.opacity(0.12)))
    }
}

struct MktIPORow: View {
    @ObservedObject private var box = Markets.shared
    let issue: MktIPO

    var body: some View {
        let price = box.ipoPrices[issue.id], gain = issue.since(price) ?? issue.dayGain
        HStack(alignment: .top, spacing: 12) {
            VStack(alignment: .leading, spacing: 3) {
                HStack(spacing: 6) {
                    Text(issue.name).font(.system(size: 16, weight: .medium)).lineLimit(1)
                    if box.settings.starred.contains(issue.id) { Image(systemName: "star.fill").font(.system(size: 10)).foregroundStyle(.secondary) }
                }
                Text(MktIPOWords.place(issue)).font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1)
                if [.open, .upcoming, .closed, .allotted, .priced].contains(issue.now(Markets.now)) { MktInsightCount(issue: issue).padding(.top, 2) }
                else if let r = MktIssueInsight.main(issue)?.rating.score { MktMini(score: r).padding(.top, 2) }
            }
            Spacer(minLength: 8)
            VStack(alignment: .trailing, spacing: 3) {
                Text(issue.priceText).font(.system(size: 15, weight: .medium)).monospacedDigit().lineLimit(1)
                Text(MktIPOWords.next(issue, price)).font(.system(size: 13)).monospacedDigit().lineLimit(1)
                    .foregroundStyle(issue.now(Markets.now) == .listed && gain != nil ? MktInk.of(gain) : .secondary)
            }
            .layoutPriority(1)
        }
        .padding(.vertical, 13).contentShape(Rectangle())
    }
}

struct MktIPOTile: View {
    @ObservedObject private var box = Markets.shared
    let issue: MktIPO

    var body: some View {
        let state = issue.now(Markets.now), price = box.ipoPrices[issue.id], gain = issue.since(price) ?? issue.dayGain
        let tint: Color = state == .listed ? gain.map { ($0 >= 0 ? MktInk.up : MktInk.down).opacity(0.12 + min(abs($0) / 60, 1) * 0.36) } ?? MktInk.soft
            : state == .open ? MktInk.up.opacity(0.12) : MktInk.soft
        VStack(alignment: .leading, spacing: 4) {
            Text(issue.name).font(.system(size: 15, weight: .medium)).lineLimit(2).multilineTextAlignment(.leading)
            Spacer(minLength: 4)
            Text(big(state, gain)).font(.system(size: 20, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.6)
            HStack(spacing: 6) {
                Text(MktIPOWords.next(issue, price)).font(.system(size: 13)).opacity(0.7).lineLimit(1).minimumScaleFactor(0.8)
                Spacer(minLength: 0)
                if let r = MktIssueInsight.main(issue)?.rating.score { MktMini(score: r) }
            }
        }
        .padding(12).frame(maxWidth: .infinity, minHeight: 116, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(tint))
        .contentShape(Rectangle())
    }
    private func big(_ s: MktIPO.State, _ gain: Double?) -> String {
        if s == .listed, let gain { return "\(MktSay.change(gain))" }
        if s == .open, let d = issue.demand { return "\(MktSay.times(d)) asked" }
        return issue.priceText
    }
}

struct MarketsIPOs: View {
    enum Tab: String, CaseIterable { case issues = "Issues", news = "News", scores = "Scores" }
    @ObservedObject private var box = Markets.shared
    @State private var tab = Tab.issues

    init(_ tab: Tab = .issues) { _tab = State(initialValue: tab) }

    var body: some View {
        MktPage(title: "New issues", top: {
            VStack(alignment: .leading, spacing: 14) {
                MktSegments(all: Tab.allCases.map(\.rawValue), on: tab.rawValue) { s in withAnimation(.snappy(duration: 0.25)) { tab = Tab(rawValue: s) ?? .issues } }
                if tab == .issues { MktIPOCount() }
            }
            .padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 16)
        }, sheet: {
            if box.settings.sample { MktSampleNote() }
            switch tab {
            case .issues: MktIPOList()
            case .news: MktIPONews()
            case .scores: MktScoreGuide()
            }
        })
        .toolbar {
            ToolbarItem(placement: .topBarTrailing) { MktLookSwitch() }
        }
        .refreshable { await box.refreshIPOs(true); await box.refreshNews(true); await box.followIPOs() }
        .task { box.look(); await box.refreshIPOs(false); await box.refreshNews(false); await box.followIPOs() }
    }
}

struct MktLookSwitch: View {
    @ObservedObject private var box = Markets.shared
    var body: some View {
        let board = box.settings.look == .board
        Button {
            Haptic.tap()
            withAnimation(.snappy(duration: 0.3)) { box.settings.look = board ? .list : .board }
        } label: { Image(systemName: board ? "list.bullet" : "square.grid.2x2") }
        .accessibilityLabel(board ? "Show as a list" : "Show as a board")
    }
}

struct MktIPOCount: View {
    @ObservedObject private var box = Markets.shared
    var body: some View {
        let now = Markets.now, f = box.settings.ipo
        let all = box.ipos.filter { f.market == nil || $0.market == f.market }
        HStack(alignment: .top, spacing: 0) {
            ForEach(MktIPOFilter.Part.allCases) { p in
                one(p, all.filter { p.holds($0.now(now)) }.count, f.part == p)
                if p != MktIPOFilter.Part.allCases.last { Spacer(minLength: 6) }
            }
        }
    }
    private func one(_ p: MktIPOFilter.Part, _ n: Int, _ on: Bool) -> some View {
        Button { Haptic.tap(); withAnimation(.snappy(duration: 0.25)) { box.settings.ipo.part = p } } label: {
            VStack(alignment: .leading, spacing: 2) {
                Text("\(n)").font(.system(size: 24, weight: .semibold)).monospacedDigit().foregroundStyle(on ? .white : Color.white.opacity(0.6)).contentTransition(.numericText())
                Text(p.word).font(.system(size: 13, weight: on ? .medium : .regular)).foregroundStyle(on ? .white : MktInk.quiet).lineLimit(1).minimumScaleFactor(0.75)
                Pill().fill(on ? Color.white : .clear).frame(width: 18, height: 2).padding(.top, 3)
            }
            .frame(minWidth: 36, alignment: .leading).contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityElement(children: .combine).accessibilityAddTraits(on ? .isSelected : [])
    }
}

struct MktIPOList: View {
    @ObservedObject private var box = Markets.shared
    @State private var most = 30

    var body: some View {
        let f = box.settings.ipo, now = Markets.now
        let found = f.find(box.ipos, box.settings.sheets, watched: box.settings.starred, prices: box.ipoPrices, rated: { i in MktIssueInsight.main(i)?.rating.score }, now: now)
        VStack(alignment: .leading, spacing: 14) {
            MktIPOFilters()
            HStack(spacing: 8) {
                Image(systemName: "magnifyingglass").foregroundStyle(.secondary)
                TextField("Name or symbol", text: $box.settings.ipo.words).autocorrectionDisabled()
                if !f.words.isEmpty {
                    Button { box.settings.ipo.words = "" } label: { Image(systemName: "xmark.circle.fill").foregroundStyle(.secondary) }.buttonStyle(.plain).accessibilityLabel("Clear")
                }
            }
            .font(.system(size: 16)).padding(.horizontal, 12).frame(height: 40)
            .background(RoundedRectangle(cornerRadius: Skin.r(12), style: .continuous).fill(MktInk.soft))

            ForEach(missing, id: \.self) { MktQuiet(text: $0, icon: "key") }
            if let e = box.fault("ipos"), missing.isEmpty { MktQuiet(text: e, icon: "exclamationmark.triangle") }
            if found.issues.isEmpty {
                MktQuiet(text: box.busy.contains("ipos") ? "Looking for new issues…" : f.count > 0 || !f.words.isEmpty ? "Nothing fits these filters." : "Nothing here right now.")
            } else {
                groups(found.issues, now)
            }
            if found.unknown > 0 {
                MktQuiet(text: "\(found.unknown) left out, because the figure this filter needs isn't known for them.", icon: "questionmark.circle")
            }
        }
        .onChange(of: f) { _, _ in most = 30 }
    }

    private var missing: [String] {
        guard !box.settings.sample else { return [] }
        var o: [String] = []
        let m = box.settings.ipo.market
        if m != .us, box.hasKey[.india] != true { o.append("The list of India's issues comes with the Upstox key. Without it their news shows.") }
        if m != .india, !MktKey.alpha.saved, !MktKey.massive.saved, !MktKey.finnhub.saved { o.append("US filings show without a key. Dates and prices come with the free Alpha Vantage key.") }
        return o
    }

    @ViewBuilder private func groups(_ all: [MktIPO], _ now: Date) -> some View {
        let f = box.settings.ipo
        if f.part == .all, f.sort == .closing {
            ForEach(MktIPOFilter.Part.allCases.filter { $0 != .all }) { p in
                let some = all.filter { p.holds($0.now(now)) }
                if !some.isEmpty { block(p == .waiting ? "Closed, waiting to list" : p.word, some, most: p == .filed || p == .listed ? 8 : 30, part: p) }
            }
            let rest = all.filter { i in !MktIPOFilter.Part.allCases.contains { $0 != .all && $0.holds(i.now(now)) } }
            if !rest.isEmpty { block("Called off", rest, most: 8, part: nil) }
        } else {
            block(nil, all, most: most, part: nil)
        }
    }

    @ViewBuilder private func block(_ title: String?, _ all: [MktIPO], most: Int, part: MktIPOFilter.Part?) -> some View {
        if let title { MktHead(title) { Text("\(all.count)").font(.system(size: 15)).monospacedDigit().foregroundStyle(.secondary) }.padding(.top, 6) }
        if box.settings.look == .board {
            LazyVGrid(columns: [GridItem(.flexible(), spacing: 10), GridItem(.flexible(), spacing: 10)], spacing: 10) {
                ForEach(all.prefix(most)) { i in NavigationLink { MktIPOPage(id: i.id) } label: { MktIPOTile(issue: i) }.buttonStyle(.plain) }
            }
        } else {
            VStack(spacing: 0) {
                ForEach(all.prefix(most)) { i in
                    NavigationLink { MktIPOPage(id: i.id) } label: { MktIPORow(issue: i) }.buttonStyle(.plain)
                    Divider()
                }
            }
        }
        if all.count > most {
            Button {
                Haptic.tap()
                if let part { box.settings.ipo.part = part } else { self.most += 30 }
            } label: { MktMore("Show all \(all.count)") }
            .buttonStyle(.plain)
        }
    }
}

struct MktIPOFilters: View {
    @ObservedObject private var box = Markets.shared

    var body: some View {
        let f = box.settings.ipo
        VStack(alignment: .leading, spacing: 10) {
            FilterRow {
                FilterPill(title: "Both", on: f.market == nil) { pick(nil) }
                FilterPill(title: "India", on: f.market == .india) { pick(.india) }
                FilterPill(title: "US", on: f.market == .us) { pick(.us) }
                FilterPill(title: "Starred", on: f.watching) { box.settings.ipo.watching.toggle() }
                FilterMenu(title: "Sort: \(f.sort.word)", on: f.sort != .closing) {
                    ForEach(MktIPOFilter.Sort.offered(f.market)) { s in FilterTick(title: s.word, on: f.sort == s) { box.settings.ipo.sort = s } }
                }
            }
            FilterRow {
                if f.count > 0 { FilterClear { box.settings.ipo.clear() } }
                FilterMenu(title: name("Status", f.states.map(\.word)), on: !f.states.isEmpty) {
                    ForEach(MktIPO.State.allCases, id: \.self) { s in FilterTick(title: s.word, on: f.states.contains(s)) { mktFlip(&box.settings.ipo.states, s) } }
                }
                FilterMenu(title: name("Listed on", f.boards.map(\.word)), on: !f.boards.isEmpty) {
                    ForEach(boards(f.market), id: \.self) { b in FilterTick(title: b.word, on: f.boards.contains(b)) { mktFlip(&box.settings.ipo.boards, b) } }
                }
                FilterMenu(title: name("Industry", Array(f.sectors)), on: !f.sectors.isEmpty) {
                    ForEach(MktSector.all, id: \.self) { s in FilterTick(title: s, on: f.sectors.contains(s)) { mktFlip(&box.settings.ipo.sectors, s) } }
                }
                FilterMenu(title: name("Size", f.sizes.map { $0.word(f.market) }), on: !f.sizes.isEmpty) {
                    ForEach(MktIPOFilter.Size.allCases) { s in FilterTick(title: s.word(f.market), on: f.sizes.contains(s)) { mktFlip(&box.settings.ipo.sizes, s) } }
                }
                if f.market != .us {
                    FilterMenu(title: name("Smallest bid", f.tickets.map(\.word)), on: !f.tickets.isEmpty) {
                        ForEach(MktIPOFilter.Ticket.allCases) { s in FilterTick(title: s.word, on: f.tickets.contains(s)) { mktFlip(&box.settings.ipo.tickets, s) } }
                    }
                    FilterMenu(title: name("Demand", f.demands.map(\.word)), on: !f.demands.isEmpty) {
                        ForEach(MktIPOFilter.Demand.allCases) { s in FilterTick(title: s.word, on: f.demands.contains(s)) { mktFlip(&box.settings.ipo.demands, s) } }
                    }
                }
                if f.market != .india {
                    FilterMenu(title: name("Final price", f.against.map(\.word)), on: !f.against.isEmpty) {
                        ForEach(MktIPOFilter.Against.allCases) { s in FilterTick(title: s.word, on: f.against.contains(s)) { mktFlip(&box.settings.ipo.against, s) } }
                    }
                }
                FilterMenu(title: name("First day", f.starts.map(\.word)), on: !f.starts.isEmpty) {
                    ForEach(MktIPOFilter.Start.allCases) { s in FilterTick(title: s.word, on: f.starts.contains(s)) { mktFlip(&box.settings.ipo.starts, s) } }
                }
                FilterMenu(title: "Money goes to", on: f.fresh != nil) {
                    FilterTick(title: "Mostly the company", on: f.fresh == true) { box.settings.ipo.fresh = f.fresh == true ? nil : true }
                    FilterTick(title: "Mostly owners who sell", on: f.fresh == false) { box.settings.ipo.fresh = f.fresh == false ? nil : false }
                }
                FilterMenu(title: "Profit", on: f.earning != nil) {
                    FilterTick(title: "Made a profit last year", on: f.earning == true) { box.settings.ipo.earning = f.earning == true ? nil : true }
                    FilterTick(title: "Made a loss last year", on: f.earning == false) { box.settings.ipo.earning = f.earning == false ? nil : false }
                }
                FilterMenu(title: name("Kind", f.kinds.map(\.word)), on: !f.kinds.isEmpty) {
                    ForEach(MktIPO.Kind.allCases, id: \.self) { k in FilterTick(title: k.word, on: f.kinds.contains(k)) { mktFlip(&box.settings.ipo.kinds, k) } }
                }
            }
        }
    }
    private func name(_ base: String, _ on: [String]) -> String { on.count == 1 ? on[0] : on.isEmpty ? base : "\(base), \(on.count)" }
    private func boards(_ m: Mkt?) -> [MktIPO.Board] {
        switch m {
        case .india?: [.main, .bseSME, .nseEmerge, .sme]
        case .us?: [.nasdaq, .nyse, .other]
        case nil: MktIPO.Board.allCases
        }
    }
    private func pick(_ m: Mkt?) {
        var f = box.settings.ipo
        f.market = m
        if m == .us { f.tickets = []; f.demands = [] }
        if m == .india { f.against = [] }
        if let m { f.boards = f.boards.intersection(boards(m)) }
        if !MktIPOFilter.Sort.offered(m).contains(f.sort) { f.sort = .closing }
        box.settings.ipo = f
    }
}

struct MktIPONews: View {
    enum Kind: String, CaseIterable { case all = "All", news = "News", filings = "Filings", rules = "Regulators" }
    @ObservedObject private var box = Markets.shared
    @State private var market: Mkt?
    @State private var kind = Kind.all
    @State private var sector: String?
    @State private var most = 25

    var body: some View {
        let list = found
        VStack(alignment: .leading, spacing: 14) {
            FilterRow {
                FilterPill(title: "Both", on: market == nil) { market = nil }
                FilterPill(title: "India", on: market == .india) { market = .india }
                FilterPill(title: "US", on: market == .us) { market = .us }
                ForEach(Kind.allCases.filter { $0 != .all }, id: \.self) { k in FilterPill(title: k.rawValue, on: kind == k) { kind = kind == k ? .all : k } }
                FilterMenu(title: sector ?? "Industry", on: sector != nil) {
                    FilterTick(title: "All industries", on: sector == nil) { sector = nil }
                    ForEach(MktSector.all, id: \.self) { s in FilterTick(title: s, on: sector == s) { sector = s } }
                }
            }
            if let e = box.fault("news") { MktQuiet(text: e, icon: "exclamationmark.triangle") }
            if list.isEmpty { MktQuiet(text: box.busy.contains("news") ? "Reading the news…" : "No news on new issues right now.") }
            VStack(spacing: 0) {
                ForEach(list.prefix(most)) { n in MktNewsRow(news: n); Divider() }
            }
            if list.count > most { Button { Haptic.tap(); most += 25 } label: { MktMore("Show more") }.buttonStyle(.plain) }
        }
    }
    private var found: [MktNews] {
        box.news.filter { n in
            guard n.kind == .ipo || MktNewsRead.isIPO(n.title) else { return false }
            if let market, n.market != market { return false }
            if let sector, n.sector != sector { return false }
            switch kind {
            case .all: return true
            case .news: return !n.source.contains("SEBI") && !n.source.contains("SEC") && n.kind != .official
            case .filings: return n.source.contains("SEC") || n.source.contains("SEBI")
            case .rules: return n.kind == .official
            }
        }
    }
}

struct MktScoreGuide: View {
    enum Order: String, CaseIterable { case group = "By subject", used = "Most used", proof = "Strongest proof" }
    @State private var market = Mkt.india
    @State private var view: MktMeasure.View?
    @State private var part: MktMeasure.Part?
    @State private var proof: MktMeasure.Proof?
    @State private var order = Order.group
    @State private var info: MktInfo?

    var body: some View {
        let all = found
        VStack(alignment: .leading, spacing: 14) {
            Text("What people look at before a new issue, and how far each one has held up. Tap a score to read why it matters.")
                .font(.system(size: 15)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            FilterRow {
                FilterPill(title: "India", on: market == .india) { market = .india }
                FilterPill(title: "US", on: market == .us) { market = .us }
                ForEach(MktMeasure.View.allCases) { v in FilterPill(title: v.word, on: view == v) { view = view == v ? nil : v } }
                FilterMenu(title: "Sort: \(order.rawValue)", on: order != .group) {
                    ForEach(Order.allCases, id: \.self) { o in FilterTick(title: o.rawValue, on: order == o) { order = o } }
                }
                FilterMenu(title: part?.rawValue ?? "Subject", on: part != nil) {
                    FilterTick(title: "All subjects", on: part == nil) { part = nil }
                    ForEach(MktMeasure.Part.allCases, id: \.self) { p in FilterTick(title: p.rawValue, on: part == p) { part = p } }
                }
                FilterMenu(title: proof?.word ?? "Proof", on: proof != nil) {
                    FilterTick(title: "Any proof", on: proof == nil) { proof = nil }
                    ForEach(0..<5, id: \.self) { n in
                        if let p = MktMeasure.Proof(rawValue: n) { FilterTick(title: p.word, on: proof == p) { proof = p } }
                    }
                }
            }
            NavigationLink { MktRatingsPage(.issues, market) } label: {
                HStack(spacing: 14) {
                    Image(systemName: "gauge.with.dots.needle.67percent").font(.system(size: 18)).frame(width: 24)
                    VStack(alignment: .leading, spacing: 2) {
                        Text("Ratings").font(.system(size: 16, weight: .medium))
                        Text("The scores that say something, as one number for each issue").font(.system(size: 14)).foregroundStyle(.secondary).multilineTextAlignment(.leading)
                    }
                    Spacer(minLength: 4)
                    Image(systemName: "chevron.right").font(.system(size: 12, weight: .semibold)).foregroundStyle(.tertiary)
                }
                .padding(16).background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(MktInk.soft)).contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            if all.isEmpty { MktQuiet(text: "No score fits these filters.") }
            if order == .group {
                ForEach(MktMeasure.Part.allCases, id: \.self) { p in
                    let some = all.filter { $0.part == p }
                    if !some.isEmpty { MktHead(p.rawValue).padding(.top, 4); rows(some) }
                }
            } else { rows(all) }
            MktQuiet(text: market == .india ? MktMeasure.judged + " " + MktMeasure.american : MktMeasure.judged)
        }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
    }
    private var found: [MktMeasure] {
        let all = MktMeasure.all.filter { m in
            m.markets.contains(market) && (view == nil || m.views.contains(view!)) && (part == nil || m.part == part) && (proof == nil || m.proof == proof)
        }
        switch order {
        case .group: return all
        case .used: return all.sorted { $0.people.rawValue + $0.pros.rawValue > $1.people.rawValue + $1.pros.rawValue }
        case .proof: return all.sorted { $0.proof.rawValue < $1.proof.rawValue }
        }
    }
    private func rows(_ all: [MktMeasure]) -> some View {
        VStack(spacing: 0) {
            ForEach(all) { m in
                Button { Haptic.tap(); info = MktScore.info(m) } label: {
                    HStack(alignment: .center, spacing: 12) {
                        VStack(alignment: .leading, spacing: 6) {
                            Text(m.name).font(.system(size: 16, weight: .medium)).multilineTextAlignment(.leading)
                            MktUsed(people: m.people, pros: m.pros)
                        }
                        .frame(maxWidth: .infinity, alignment: .leading)
                        MktProofChip(proof: m.proof).fixedSize()
                        Image(systemName: "info.circle").font(.system(size: 15)).foregroundStyle(.secondary)
                    }
                    .padding(.vertical, 11).contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                Divider()
            }
        }
    }
}

struct MktProofChip: View {
    let proof: MktMeasure.Proof
    var body: some View {
        let c = MktScore.color(proof)
        Text(proof.word).font(.system(size: 12, weight: .medium)).foregroundStyle(c).lineLimit(1).fixedSize()
            .padding(.horizontal, 8).padding(.vertical, 3).background(Pill().fill(c.opacity(0.12)))
    }
}

struct MktUsed: View {
    let people: MktMeasure.Use
    let pros: MktMeasure.Use
    var body: some View {
        HStack(spacing: 14) { one("person", people); one("briefcase", pros) }
            .accessibilityElement(children: .ignore)
            .accessibilityLabel("Used by people: \(people.word). By professionals: \(pros.word).")
    }
    private func one(_ icon: String, _ u: MktMeasure.Use) -> some View {
        HStack(spacing: 3) {
            Image(systemName: icon).font(.system(size: 11)).foregroundStyle(.secondary).frame(width: 16)
            ForEach(1..<6, id: \.self) { n in
                Pill().fill(n <= u.rawValue ? Color.primary.opacity(0.55) : Color.primary.opacity(0.1)).frame(width: 9, height: 4)
            }
        }
    }
}

enum MktScore {
    static func color(_ p: MktMeasure.Proof) -> Color {
        switch p {
        case .strong: MktInk.up
        case .some: MktInk.warm
        case .misleading: MktInk.down
        case .weak, .open: .secondary
        }
    }
    static func info(_ m: MktMeasure, _ r: MktReading? = nil) -> MktInfo {
        var parts: [(head: String, text: String)] = []
        if let r {
            var here = r.text ?? MktFacts.missing
            if let n = r.note { here += ". " + n }
            if r.typed { here += ". You entered this" }
            parts.append((head: "Here", text: here + (here.hasSuffix(".") ? "" : ".")))
            if let p = r.past { parts.append((head: "What happened to issues like it", text: p)) }
        }
        parts.append((head: "How it is worked out", text: m.how))
        parts.append((head: "Why it matters", text: m.why))
        parts.append((head: "How much it is used", text: "People who apply: \(m.people.word.lowercased()). Professionals: \(m.pros.word.lowercased()). \(MktMeasure.judged)"))
        parts.append((head: "What studies found", text: m.figure))
        return MktInfo(title: m.name, badge: (text: m.proof.word, color: color(m.proof)), parts: parts, links: m.sources)
    }
}
