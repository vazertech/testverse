import SwiftUI

enum MktSort: String, CaseIterable, Identifiable {
    case mine = "My order", best = "Best rating", rise = "Biggest rise", fall = "Biggest fall", name = "Name", year = "Highest in its year"
    var id: String { rawValue }

    @MainActor func sorted(_ all: [MktItem]) -> [MktItem] {
        let box = Markets.shared
        switch self {
        case .mine: return all
        case .best: return all.sorted { (MktRatings.shared.of($0)?.score ?? -1) > (MktRatings.shared.of($1)?.score ?? -1) }
        case .name: return all.sorted { $0.name.localizedCaseInsensitiveCompare($1.name) == .orderedAscending }
        case .rise: return all.sorted { (box.quote($0)?.percent ?? -1e9) > (box.quote($1)?.percent ?? -1e9) }
        case .fall: return all.sorted { (box.quote($0)?.percent ?? 1e9) < (box.quote($1)?.percent ?? 1e9) }
        case .year: return all.sorted { (box.quote($0)?.inYear ?? -1) > (box.quote($1)?.inYear ?? -1) }
        }
    }
}

struct MarketsHome: View {
    enum Seg: String, CaseIterable, Identifiable {
        case mine = "Mine", india = "India", us = "US", rates = "Rates"
        var id: String { rawValue }
        var market: Mkt? { self == .india ? .india : self == .us ? .us : nil }
    }
    @ObservedObject private var box = Markets.shared
    @State private var lead: Mkt = .india
    @State private var span: MktSpan = .day
    @State private var lines: [String: [Double]] = [:]
    @State private var seg: Seg = .mine
    @State private var only: Mkt?
    @State private var kind: MktItem.Kind?
    @State private var sort: MktSort = .mine
    @State private var editing = false

    private var board: Bool { box.settings.look == .board }
    private var tiles: [MktItem] {
        guard let m = seg.market else { return box.settings.watch }
        let own = box.settings.watch.filter { $0.market == m }
        let more = MktCompanies.of(m).map { MktCompanies.item($0) }.filter { i in !own.contains { $0.id == i.id } }
        return own + more.prefix(max(0, 8 - own.count))
    }
    private var rows: [MktItem] {
        sort.sorted(box.settings.watch.filter { (only == nil || $0.market == only) && (kind == nil || $0.kind == kind) })
    }

    var body: some View {
        MktPage(title: "Markets", folds: !board) {
            if board { boardTop } else { listTop }
        } sheet: {
            if box.settings.sample { MktSampleNote() } else if !box.prices(.india) || !box.prices(.us) { MktKeyCard() }
            if !board { hours }
            today
            if Skin.v2 { movers }
            if board, seg == .rates { MktRateTiles() } else { watching }
            faults
            issues
            newsBit
            MktLinks()
        }
        .toolbar {
            ToolbarItemGroup(placement: .topBarTrailing) {
                Button {
                    Haptic.tap()
                    withAnimation(.snappy(duration: 0.3)) { box.settings.look = board ? .list : .board }
                } label: { Image(systemName: board ? "list.bullet" : "square.grid.2x2") }
                .accessibilityLabel(board ? "Show as a list" : "Show as a board")
                NavigationLink { MktSearch() } label: { Image(systemName: "magnifyingglass") }.accessibilityLabel("Search")
            }
        }
        .refreshable { await box.refreshPrices(tiles); await box.refreshAll(force: true) }
        .task { box.look(); await box.refreshAll(); await MktRatings.shared.quiet() }
        .task(id: "\(seg.rawValue)\(box.settings.watch.count)\(box.settings.sample)\(box.hasKey.count)") { await box.follow(board ? tiles : []) }
        .task(id: "\(board)\(box.settings.watch.count)\(box.settings.sample)") { await loadLines() }
        .sheet(isPresented: $editing) { MktWatchEdit() }
    }

    private func loadLines() async {
        guard !board else { return }
        for i in box.settings.watch where lines[i.id] == nil && box.full(i.market) {
            if Task.isCancelled { return }
            if let b = try? await box.line(i, .day), b.count > 1 { lines[i.id] = b.map(\.close) }
        }
    }

    private var listTop: some View {
        VStack(alignment: .leading, spacing: 14) {
            MktSegments(all: Mkt.allCases.map(\.name), on: lead.name) { n in lead = Mkt.allCases.first { $0.name == n } ?? .india }
                .padding(.horizontal, 16).padding(.top, 6)
            MktHero(item: Markets.main(lead), span: $span)
        }
    }
    private var boardTop: some View {
        VStack(alignment: .leading, spacing: 14) {
            MktHoursStrip(market: .india)
            MktHoursStrip(market: .us)
            MktSegments(all: Seg.allCases.map(\.rawValue), on: seg.rawValue) { s in withAnimation(.snappy(duration: 0.25)) { seg = Seg(rawValue: s) ?? .mine } }
        }
        .padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 16)
    }

    private var hours: some View {
        HStack(alignment: .top, spacing: 12) { ForEach(Mkt.allCases, id: \.self) { m in MktHoursCard(market: m) } }
            .fixedSize(horizontal: false, vertical: true)
    }

    @ViewBuilder private var movers: some View {
        let l: [LiveMovers.Mover] = box.settings.watch.compactMap { i in
            guard let q = box.quote(i), let pct = q.percent else { return nil }
            return LiveMovers.Mover(item: i, price: q.price, pct: pct)
        }
        if l.count > 1 { LiveMovers(list: Array(l.sorted { $0.pct > $1.pct }.prefix(12))) }
    }

    @ViewBuilder private var today: some View {
        if MarketsStory.make(box) != nil {
            Button { Haptic.tap(); MarketsStory.show() } label: {
                HStack(spacing: 14) {
                    Image(systemName: "play.fill").font(.system(size: 13)).foregroundStyle(MktInk.up)
                        .frame(width: 38, height: 38)
                        .background(Circle().strokeBorder(MktInk.up, lineWidth: 2))
                    VStack(alignment: .leading, spacing: 2) {
                        Text("Today in markets").font(.system(size: 16, weight: .medium)).foregroundStyle(.primary)
                        Text("The short version, also in your highlights").font(.system(size: 14)).foregroundStyle(.secondary)
                    }
                    Spacer(minLength: 0)
                    Image(systemName: "chevron.right").font(.system(size: 13, weight: .medium)).foregroundStyle(.tertiary)
                }
                .miniCard()
            }
            .buttonStyle(.plain)
        }
    }

    @ViewBuilder private var watching: some View {
        VStack(alignment: .leading, spacing: 14) {
            MktHead(board && seg != .mine ? "Largest in \(seg.rawValue == "US" ? "the US" : seg.rawValue)" : "Watching") {
                if board, let m = seg.market { NavigationLink { MktCompaniesPage(market: m) } label: { MktMore("All by industry") }.buttonStyle(.plain) }
                else { Button("Edit") { editing = true }.font(.system(size: 15, weight: .medium)).foregroundStyle(.secondary).buttonStyle(.plain) }
            }
            if board { grid } else { list }
        }
    }
    @ViewBuilder private var grid: some View {
        let t = tiles
        LazyVGrid(columns: [GridItem(.flexible(), spacing: 12), GridItem(.flexible(), spacing: 12)], spacing: 12) {
            ForEach(t) { i in NavigationLink { MarketsDetail(item: i) } label: { MktTile(item: i) }.buttonStyle(.plain) }
        }
        if t.isEmpty { empty }
        if let q = t.compactMap({ i in box.quote(i).map { (i, $0) } }).first { MktChip(stamp: q.1.stamp, market: q.0.market, board: q.0.board) }
    }
    @ViewBuilder private var list: some View {
        if box.settings.watch.count > 4 {
            FilterRow {
                FilterPill(title: "All", on: only == nil && kind == nil) { only = nil; kind = nil }
                ForEach(Mkt.allCases, id: \.self) { m in FilterPill(title: m.name, on: only == m) { only = only == m ? nil : m } }
                FilterMenu(title: kind?.plural ?? (sort == .mine ? "Sort" : sort.rawValue), on: kind != nil || sort != .mine) {
                    Section("Order") { ForEach(MktSort.allCases) { s in FilterTick(title: s.rawValue, on: sort == s) { sort = s } } }
                    Section("Show") {
                        FilterTick(title: "All kinds", on: kind == nil) { kind = nil }
                        ForEach(MktItem.Kind.allCases.filter { k in box.settings.watch.contains { $0.kind == k } }, id: \.self) { k in
                            FilterTick(title: k.plural, on: kind == k) { kind = k }
                        }
                    }
                }
            }
        }
        VStack(spacing: 0) {
            ForEach(rows) { i in
                NavigationLink { MarketsDetail(item: i) } label: { MktRow(item: i, line: lines[i.id] ?? []) }.buttonStyle(.plain)
                if i.id != rows.last?.id { Divider() }
            }
        }
        if rows.isEmpty { empty }
    }
    private var empty: some View { MktQuiet(text: box.settings.watch.isEmpty ? "Nothing on the list. Search for a share and tap the star." : "Nothing fits these filters.") }

    @ViewBuilder private var faults: some View {
        let all = ["prices.india", "prices.us", "upstox"].compactMap { box.fault($0) }.reduce(into: [String]()) { if !$0.contains($1) { $0.append($1) } }
        ForEach(all, id: \.self) { MktQuiet(text: $0, icon: "exclamationmark.triangle") }
    }

    @ViewBuilder private var issues: some View {
        let now = Markets.now, m = board ? seg.market : nil
        let live = box.ipos.filter { $0.kind == .shares && (m == nil || $0.market == m) && [.open, .upcoming].contains($0.now(now)) }
            .sorted { a, b in
                let x = a.now(now) == .open, y = b.now(now) == .open
                return x != y ? x : ((x ? a.closes : a.opens) ?? "9999", a.name) < ((x ? b.closes : b.opens) ?? "9999", b.name)
            }
        VStack(alignment: .leading, spacing: 6) {
            MktHead("New issues") { NavigationLink { MarketsIPOs() } label: { MktMore("All") }.buttonStyle(.plain) }
            if live.isEmpty { MktQuiet(text: box.busy.contains("ipos") ? "Looking for new issues…" : "Nothing open or coming up right now.").padding(.top, 6) }
            VStack(spacing: 0) {
                ForEach(live.prefix(3)) { i in
                    NavigationLink { MktIPOPage(id: i.id) } label: { MktIPORow(issue: i) }.buttonStyle(.plain)
                    if i.id != live.prefix(3).last?.id { Divider() }
                }
            }
        }
    }

    @ViewBuilder private var newsBit: some View {
        let mine = Set(box.settings.watch.map { "\($0.market.rawValue):\($0.symbol)" })
        let m = board ? (seg.market ?? lead) : lead
        let top = MktNewsRead.top(box.news, m, now: Markets.now, most: 3, mine: mine)
        VStack(alignment: .leading, spacing: 6) {
            MktHead("In the news") { NavigationLink { MarketsNewsPage() } label: { MktMore("All") }.buttonStyle(.plain) }
            if top.isEmpty { MktQuiet(text: box.busy.contains("news") ? "Fetching the headlines…" : box.fault("news") ?? "No headlines yet.").padding(.top, 6) }
            VStack(spacing: 0) {
                ForEach(top) { n in MktNewsRow(news: n); if n.id != top.last?.id { Divider() } }
            }
        }
    }
}

struct MktSegments: View {
    let all: [String]
    let on: String
    let pick: (String) -> Void

    var body: some View {
        HStack(spacing: 2) {
            ForEach(all, id: \.self) { s in
                Button { Haptic.tap(); pick(s) } label: {
                    Text(s).font(.system(size: 15, weight: .medium)).lineLimit(1).minimumScaleFactor(0.8)
                        .foregroundStyle(s == on ? Color.black : Color.white.opacity(0.7))
                        .frame(maxWidth: .infinity).frame(height: 32)
                        .background(Pill().fill(s == on ? Color.white : Color.clear)).contentShape(Pill())
                }
                .buttonStyle(.plain).accessibilityAddTraits(s == on ? .isSelected : [])
            }
        }
        .padding(3)
        .background(Pill().fill(TopBar.button))
    }
}

struct MktHero: View {
    @ObservedObject private var box = Markets.shared
    let item: MktItem
    @Binding var span: MktSpan
    @State private var bars: [MktBar] = []
    @State private var at: Int?
    @State private var why: String?
    @State private var loading = false
    @State private var large = false

    init(item: MktItem, span: Binding<MktSpan>) { self.item = item; _span = span }

    private var touched: MktBar? { at.flatMap { bars.indices.contains($0) ? bars[$0] : nil } }
    private var price: Double? { touched?.close ?? box.quote(item)?.price ?? bars.last?.close }
    private var base: Double? { box.base(item, span, bars) }
    private var part: Double { Markets.part(item, span, bars) }
    private var caption: String {
        if let t = touched { return span == .day ? MktWhen.time(t.end) : span.daily ? MktWhen.day(MktClock.key(t.start, item.market), item.market) : MktWhen.show(t.end, "EEE d MMM, HH:mm") }
        if span == .day, let q = box.quote(item) {
            let k = MktClock.key(q.stamp.at, item.market)
            if k != MktClock.key(Markets.now, item.market) { return "on \(MktStamp.day(k))" }
        }
        return span.says
    }

    var body: some View {
        let p = price, b = base, d = p.flatMap { p in b.map { p - $0 } }
        let much: Double? = d.flatMap { d in b.flatMap { $0 != 0 ? d / $0 * 100 : nil } }
        VStack(alignment: .leading, spacing: 0) {
            VStack(alignment: .leading, spacing: 4) {
                HStack(spacing: 8) {
                    Text(item.name).font(.system(size: 17, weight: .medium)).foregroundStyle(.white).lineLimit(1)
                    Spacer(minLength: 8)
                    if let q = box.quote(item) { MktChip(stamp: q.stamp, market: item.market, board: item.board, top: true) }
                }
                MktBig(text: p.map { MktSay.count($0, item) } ?? "–", value: p ?? 0)
                HStack(spacing: 6) {
                    if let d, let b, b != 0 {
                        Text("\(MktSay.move(d, item.market))  \(MktSay.change(d / b * 100))").foregroundStyle(MktInk.of(d, top: true))
                    }
                    Text(p == nil ? " " : caption).foregroundStyle(MktInk.quiet)
                }
                .font(.system(size: 16, weight: .medium)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.8)
            }
            .padding(.horizontal, 16)
            .allowsHitTesting(false)
            ZStack {
                if bars.count > 1 {
                    MktChart(values: bars.map(\.close), before: span == .day ? base : nil, part: part, color: MktInk.of(d, top: true), dim: Color.white.opacity(0.45), under: MktInk.ground, open: { large = true }, at: $at)
                } else if loading {
                    ProgressView().tint(.white)
                } else {
                    Text(why ?? "No chart yet").font(.system(size: 14)).foregroundStyle(MktInk.quiet).multilineTextAlignment(.center).padding(.horizontal, 40)
                }
            }
            .frame(height: 168).frame(maxWidth: .infinity)
            .mktSmall(item.name, p.map { MktSay.count($0, item) } ?? "–", change: much.map { MktSay.change($0) } ?? "", moved: d,
                      line: bars.map(\.close), part: part, color: MktInk.of(d, top: true)) { large = true }
            .padding(.top, 10)
            HStack(spacing: 4) {
                MktSpans(span: $span, all: box.spans(item))
                Button { Haptic.tap(); large = true } label: {
                    Image(systemName: "arrow.up.left.and.arrow.down.right").font(.system(size: 14, weight: .medium)).foregroundStyle(Color.white.opacity(0.8))
                        .frame(width: 40, height: 30).contentShape(Rectangle())
                }
                .buttonStyle(.plain).accessibilityLabel("Open the chart")
            }
            .padding(.horizontal, 12).padding(.top, 8).padding(.bottom, 14)
        }
        .padding(.top, 4)
        .fullScreenCover(isPresented: $large) { MktChartView(item: item, span: span) }
        .task(id: "\(item.id)\(span.rawValue)\(box.full(item.market))") { await load() }
    }

    private func load() async {
        guard box.spans(item).contains(span) else { span = .month; return }
        at = nil; why = nil; loading = true
        defer { loading = false }
        do {
            let b = try await box.line(item, span)
            guard !Task.isCancelled else { return }
            withAnimation(.snappy(duration: 0.3)) { bars = b }
            if b.count < 2 { why = "No prices for this stretch" }
        } catch let f as MktFault { bars = []; why = f.noKey ? "The chart needs a free data key" : f.says } catch { bars = [] }
    }
}

struct MktKeyCard: View {
    var text = "Prices for the US need a free key"
    var more = "Two minutes and an email address. Prices for India, news and rates work without one."
    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text(text).font(.system(size: 17, weight: .semibold))
            Text(more).font(.system(size: 15)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            HStack(spacing: 8) {
                NavigationLink { MarketsKeysPage() } label: {
                    Text("Add a key").font(.system(size: 15, weight: .medium)).foregroundStyle(MoneyLook.onSolid)
                        .padding(.horizontal, 16).frame(height: 38).background(Pill().fill(MoneyLook.solid))
                }
                .buttonStyle(.plain)
                Button { Haptic.tap(); Markets.shared.sample(true) } label: {
                    Text("Try made-up prices").font(.system(size: 15, weight: .medium))
                        .padding(.horizontal, 16).frame(height: 38).background(Pill().fill(MktInk.soft))
                }
                .buttonStyle(.plain)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(16)
        .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(MktInk.soft))
    }
}

struct MktSampleNote: View {
    @ObservedObject private var box = Markets.shared
    var body: some View {
        HStack(spacing: 10) {
            Text("These prices are made up, to try things out.").font(.system(size: 14)).foregroundStyle(MktInk.warm)
            Spacer(minLength: 6)
            Button("Stop") { Haptic.tap(); box.sample(false) }.font(.system(size: 14, weight: .semibold)).foregroundStyle(MktInk.warm).buttonStyle(.plain)
        }
        .padding(.horizontal, 14).padding(.vertical, 11)
        .background(RoundedRectangle(cornerRadius: Skin.r(14), style: .continuous).fill(MktInk.warm.opacity(0.12)))
    }
}

struct MktLinks: View {
    @ObservedObject private var box = Markets.shared

    var body: some View {
        let rupee = box.rates.newest["fx.usdinr"]
        VStack(alignment: .leading, spacing: 14) {
            MktHead("Explore")
            group {
                link("Tools", "square.grid.2x2", "Charts, options, market map and sums") { MktToolsPage() }
                line
                link("Ratings", "gauge.with.dots.needle.67percent", "Funds, shares and new issues out of 10") { MktRatingsPage() }
                line
                link("Companies", "building.2", "The big ones, by industry") { MktCompaniesPage(market: .india) }
                line
                link("Rates and currency", "percent", rupee.map { "1 USD is ₹\($0.text)" } ?? "Overnight, bills, bonds, USD/INR") { MarketsRates() }
                line
                link("Results and dates", "calendar", "When the big companies report") { MarketsReportsPage() }
            }
            MktHead("Practice and setup")
            group {
                link("Paper rules", "arrow.triangle.2.circlepath", "Dummy money that follows your rules") { MarketsPaper() }
                line
                link("Keys", "key", "Where the prices come from") { MarketsKeysPage() }
            }
        }
    }
    private func group<C: View>(@ViewBuilder _ c: () -> C) -> some View {
        VStack(spacing: 0, content: c).background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MktInk.soft))
    }
    private var line: some View { Divider().padding(.leading, 54) }

    private func link<D: View>(_ title: String, _ icon: String, _ sub: String, @ViewBuilder _ to: @escaping () -> D) -> some View {
        NavigationLink { to() } label: {
            HStack(spacing: 14) {
                Image(systemName: icon).font(.system(size: 17)).frame(width: 24)
                VStack(alignment: .leading, spacing: 2) {
                    Text(title).font(.system(size: 16, weight: .medium))
                    Text(sub).font(.system(size: 14)).foregroundStyle(.secondary).lineLimit(1)
                }
                Spacer(minLength: 6)
                Image(systemName: "chevron.right").font(.system(size: 12, weight: .semibold)).foregroundStyle(.secondary)
            }
            .padding(.horizontal, 16).padding(.vertical, 14).contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

struct MktWatchEdit: View {
    @ObservedObject private var box = Markets.shared
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            List {
                ForEach(box.settings.watch) { i in
                    VStack(alignment: .leading, spacing: 2) {
                        Text(i.name).font(.system(size: 16, weight: .medium))
                        Text(i.place).font(.system(size: 13)).foregroundStyle(.secondary)
                    }
                }
                .onDelete { box.settings.watch.remove(atOffsets: $0) }
                .onMove { box.settings.watch.move(fromOffsets: $0, toOffset: $1) }
            }
            .environment(\.editMode, .constant(.active))
            .navigationTitle("Watching").navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Done") { dismiss() } } }
        }
        .presentationDragIndicator(.visible)
    }
}

struct MktSearch: View {
    @ObservedObject private var box = Markets.shared
    @State private var q = ""
    @State private var only: Mkt?
    @State private var kind: MktItem.Kind?
    @State private var found: [MktItem] = []
    @State private var busy = false
    @FocusState private var typing: Bool

    var body: some View {
        MktPage(title: "Search") {
            HStack(spacing: 10) {
                Image(systemName: "magnifyingglass").foregroundStyle(MktInk.quiet)
                TextField("", text: $q, prompt: Text("Infosys, or Infosys past drops").foregroundStyle(MktInk.quiet))
                    .foregroundStyle(.white).tint(.white).focused($typing).autocorrectionDisabled().submitLabel(.search)
                if busy { ProgressView().tint(.white) } else if !q.isEmpty {
                    Button { q = "" } label: { Image(systemName: "xmark.circle.fill").foregroundStyle(MktInk.quiet) }.buttonStyle(.plain).accessibilityLabel("Clear")
                }
            }
            .font(.system(size: 17)).padding(.horizontal, 14).frame(height: 44)
            .background(Pill().fill(TopBar.button))
            .padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 16)
        } sheet: {
            let said = MktCommand.read(q)
            if let t = said.tool { MktToolRow(tool: t, items: said.items) }
            FilterRow {
                FilterPill(title: "Both", on: only == nil) { only = nil }
                ForEach(Mkt.allCases, id: \.self) { m in FilterPill(title: m.name, on: only == m) { only = only == m ? nil : m } }
                FilterMenu(title: kind?.plural ?? "Kind", on: kind != nil) {
                    FilterTick(title: "All kinds", on: kind == nil) { kind = nil }
                    ForEach(MktItem.Kind.allCases, id: \.self) { k in FilterTick(title: k.plural, on: kind == k) { kind = k } }
                }
            }
            let rows = merged(said).filter { (only == nil || $0.market == only) && (kind == nil || $0.kind == kind) }
            VStack(spacing: 0) {
                ForEach(rows) { i in
                    HStack(spacing: 8) {
                        NavigationLink { MarketsDetail(item: i) } label: { MktRow(item: i) }.buttonStyle(.plain)
                        MktStar(on: box.watches(i)) { box.watch(i) }
                    }
                    if i.id != rows.last?.id { Divider() }
                }
            }
            if rows.isEmpty, !busy, said.tool == nil { MktQuiet(text: q.isEmpty ? "Type a name, such as Infosys or Apple. Add a tool to open it: “Apple vs Microsoft” or “Infosys months”." : "Nothing found for “\(q)”.") }
            if !box.prices(.us) { MktQuiet(text: "Without a key only the big companies and the main funds of the US are here.") }
        }
        .onAppear { typing = q.isEmpty && !MktMade.shot }
        .task(id: "\(q)|\(only?.rawValue ?? "")") {
            busy = true
            if !q.isEmpty { try? await Task.sleep(nanoseconds: 300_000_000) }
            if Task.isCancelled { return }
            let r = await box.search(q, only)
            if Task.isCancelled { return }
            found = r; busy = false
        }
    }
    private func merged(_ said: MktCommand) -> [MktItem] {
        guard said.tool != nil else { return found }
        var out = said.items
        for i in found where !out.contains(where: { $0.id == i.id }) { out.append(i) }
        return out
    }
}

struct MktStar: View {
    let on: Bool
    var top = false
    let action: () -> Void
    var body: some View {
        Button { Haptic.bump(); action() } label: {
            Image(systemName: on ? "star.fill" : "star").font(.system(size: 17))
                .foregroundStyle(top ? Color.white : on ? Color.primary : Color.secondary).frame(width: 36, height: 40).contentShape(Rectangle())
                .contentTransition(.symbolEffect(.replace))
        }
        .buttonStyle(.plain).accessibilityLabel(on ? "Stop watching" : "Watch")
    }
}

struct MktCompaniesPage: View {
    @ObservedObject private var box = Markets.shared
    @State var market: Mkt
    @State private var sector: String?
    @State private var sort: MktSort = .mine

    private var all: [MktItem] { MktCompanies.of(market).map { MktCompanies.item($0) } }
    private func rows(_ s: String?) -> [MktItem] { sort.sorted(all.filter { s == nil || $0.sector == s }) }
    private func middle(_ s: String) -> Double? {
        let v = rows(s).compactMap { box.quote($0)?.percent }.sorted()
        return v.isEmpty ? nil : v.count % 2 == 1 ? v[v.count / 2] : (v[v.count / 2 - 1] + v[v.count / 2]) / 2
    }

    var body: some View {
        MktPage(title: "Companies") {
            MktSegments(all: Mkt.allCases.map(\.name), on: market.name) { n in sector = nil; market = Mkt.allCases.first { $0.name == n } ?? .india }
                .padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 16)
        } sheet: {
            if box.settings.sample { MktSampleNote() } else if !box.prices(market) { MktKeyCard() }
            FilterRow {
                FilterMenu(title: sort == .mine ? "Sort" : sort.rawValue, on: sort != .mine) {
                    ForEach(MktSort.allCases) { s in FilterTick(title: s == .mine ? "By industry" : s.rawValue, on: sort == s) { sort = s } }
                }
                FilterPill(title: "All", on: sector == nil) { sector = nil }
                ForEach(MktSector.all.filter { s in all.contains { $0.sector == s } }, id: \.self) { s in
                    FilterPill(title: s, on: sector == s) { sector = sector == s ? nil : s }
                }
            }
            if sort == .mine, sector == nil {
                ForEach(MktSector.all.filter { s in all.contains { $0.sector == s } }, id: \.self) { s in
                    MktHead(s) {
                        if let m = middle(s) { Text("\(MktSay.change(m))").font(.system(size: 15, weight: .medium)).monospacedDigit().foregroundStyle(MktInk.of(m)) }
                    }
                    list(rows(s))
                }
                MktQuiet(text: "The number beside an industry is its middle company's move today.")
            } else { list(rows(sector)) }
            if let f = box.fault("prices.\(market.rawValue)") { MktQuiet(text: f, icon: "exclamationmark.triangle") }
        }
        .task(id: "\(market.rawValue)\(box.settings.sample)") { await box.follow(all) }
    }

    @ViewBuilder private func list(_ r: [MktItem]) -> some View {
        if box.settings.look == .board {
            LazyVGrid(columns: [GridItem(.flexible(), spacing: 12), GridItem(.flexible(), spacing: 12)], spacing: 12) {
                ForEach(r) { i in NavigationLink { MarketsDetail(item: i) } label: { MktTile(item: i) }.buttonStyle(.plain) }
            }
        } else {
            VStack(spacing: 0) {
                ForEach(r) { i in
                    NavigationLink { MarketsDetail(item: i) } label: { MktRow(item: i) }.buttonStyle(.plain)
                    if i.id != r.last?.id { Divider() }
                }
            }
        }
    }
}
