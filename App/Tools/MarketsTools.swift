import SwiftUI

extension MktTool {
    static func fits(_ i: MktItem, options: Bool) -> [MktTool] {
        guard i.kind == .share || i.kind == .index || i.kind == .fund else { return [] }
        var a: [MktTool] = [.compare, .past, .swings]
        if i.kind != .index { a.append(.beta) }
        a.append(.months); a.append(.drops)
        if i.kind == .share { a.append(.accounts); a.append(.worth) }
        if options { a.append(.ideas); a.append(.crowd) }
        a.append(.impact)
        return a
    }
}

@MainActor
struct MktToolPage: View {
    let tool: MktTool
    var items: [MktItem] = []

    var body: some View {
        switch tool {
        case .share: MarketsDetail(item: one)
        case .compare: MktComparePage(items: several)
        case .past: MktPastPage(items: [one])
        case .swings: MktSwingPage(items: [one])
        case .beta: MktBetaPage(items: [one])
        case .together: MktTogetherPage(items: several)
        case .months: MktMonthsPage(items: [one])
        case .drops: MktDropsPage(items: [one])
        case .accounts: MktBooksPage(items: [company])
        case .worth: MktWorthPage(items: [company])
        case .chain: MktChainOpen(item: optioned)
        case .ideas: MktIdeasPage(items: [optioned])
        case .crowd: MktCrowdPage(items: [optioned])
        case .map: MktMapPage(market: market)
        case .movers: MktMoversPage(market: market)
        case .screen: MktScreenPage(market: market)
        case .calendar: MktCalendarPage()
        case .impact: MktImpactPage(items: items)
        case .news: MarketsNewsPage()
        case .results: MarketsReportsPage()
        case .issues: MarketsIPOs()
        case .companies: MktCompaniesPage(market: market)
        case .curve: MktCurvePage()
        case .money: MktMoneyPage()
        case .bond: MktBondPage()
        case .rates: MarketsRates()
        case .mix: MktMixPage(items: items)
        case .alerts: MktAlertsPage(items: items)
        case .rules: MarketsPaper()
        }
    }

    private var watch: [MktItem] { Markets.shared.settings.watch }
    private var market: Mkt { items.first?.market ?? .india }
    private var one: MktItem { items.first ?? company }
    private var company: MktItem {
        if let i = items.first(where: { $0.kind == .share }) { return i }
        if let i = watch.first(where: { $0.kind == .share }) { return i }
        return MktCompanies.item(MktCompanies.india[0])
    }
    private var optioned: MktItem { items.first ?? MktCompanies.start[0] }
    private var several: [MktItem] {
        if items.count > 1 { return items }
        let before = Markets.shared.settings.beside
        if items.isEmpty, before.count > 1 { return before }
        let first = one
        var out: [MktItem] = [first]
        func add(_ i: MktItem) { if out.count < 3, !out.contains(where: { $0.id == i.id }) { out.append(i) } }
        for i in watch where i.market == first.market && (i.kind == .share || i.kind == .fund) { add(i) }
        for c in MktCompanies.of(first.market) { add(MktCompanies.item(c)) }
        return out
    }
}

@MainActor
struct MktChainOpen: View {
    let item: MktItem
    @State private var days: [String] = []
    @State private var lot: Double?
    @State private var why: String?
    @State private var busy = true

    var body: some View {
        Group {
            if days.isEmpty {
                MktPage(title: "Option prices") { MktWait(busy: busy, why: why) } sheet: {
                    MktQuiet(text: "Looking for the expiry dates of \(item.name).")
                }
            } else {
                MktChainPage(item: item, dates: days, lot: lot)
            }
        }
        .task(id: item.id) { await load() }
    }
    private func load() async {
        busy = true; why = nil
        defer { busy = false }
        do {
            let e = try await Markets.shared.expiries(item)
            if e.days.isEmpty { why = "No options are traded on this one." }
            lot = e.lot; days = e.days
        } catch let f as MktFault { why = f.says } catch { why = "The dates did not come through. Try again in a while." }
    }
}

@MainActor
struct MktToolsPage: View {
    @State private var q = ""
    @State private var group: MktTool.Group?
    @State private var info: MktInfo?

    private static let all = "All"
    private var names: [String] { [Self.all] + MktTool.Group.allCases.map(\.rawValue) }

    var body: some View {
        MktPage(title: "Tools") {
            VStack(spacing: 10) {
                field
                MktSegments(all: names, on: group?.rawValue ?? Self.all) { s in group = MktTool.Group(rawValue: s) }
            }
            .padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 16)
        } sheet: {
            if q.trimmingCharacters(in: .whitespaces).isEmpty { shelf } else { answer(MktCommand.read(q)) }
        }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
    }

    private var field: some View {
        HStack(spacing: 10) {
            Image(systemName: "magnifyingglass").foregroundStyle(MktInk.quiet)
            TextField("", text: $q, prompt: Text("Infosys past drops, AAPL vs MSFT").foregroundStyle(MktInk.quiet))
                .foregroundStyle(.white).tint(.white).autocorrectionDisabled().submitLabel(.search)
            if !q.isEmpty {
                Button { q = "" } label: { Image(systemName: "xmark.circle.fill").foregroundStyle(MktInk.quiet) }.buttonStyle(.plain).accessibilityLabel("Clear")
            }
        }
        .font(.system(size: 17)).padding(.horizontal, 14).frame(height: 44)
        .background(Pill().fill(TopBar.button))
    }

    @ViewBuilder private var shelf: some View {
        if let g = group {
            grid(MktTool.allCases.filter { $0.group == g }, [])
        } else {
            ForEach(MktTool.Group.allCases) { g in
                MktHead(g.rawValue)
                grid(MktTool.allCases.filter { $0.group == g && !$0.known }, [])
            }
            MktLacks()
        }
    }

    @ViewBuilder private func answer(_ c: MktCommand) -> some View {
        let tools = matches(c)
        if !c.items.isEmpty {
            Text(c.items.map(\.name).joined(separator: ", ")).font(.system(size: 15)).foregroundStyle(.secondary)
        }
        if tools.isEmpty {
            MktQuiet(text: "No tool found for “\(q)”. Try a share with a tool, such as “TCS months” or “yield curve”.")
        } else {
            grid(tools, c.items)
        }
    }
    private func matches(_ c: MktCommand) -> [MktTool] {
        var out: [MktTool] = []
        if let t = c.tool { out.append(t) }
        if out.isEmpty {
            if c.items.count > 1 { out = [.compare, .together, .mix] }
            else if let i = c.items.first { out = MktTool.fits(i, options: i.kind != .fund || i.market == .us); out.insert(.share, at: 0) }
            else {
                let w = q.lowercased().trimmingCharacters(in: .whitespaces)
                out = MktTool.allCases.filter { t in t.name.lowercased().contains(w) || t.sub.lowercased().contains(w) }
            }
        }
        if let g = group { let inside = out.filter { $0.group == g }; if !inside.isEmpty { return inside } }
        return out
    }

    private func grid(_ tools: [MktTool], _ items: [MktItem]) -> some View {
        LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 10, alignment: .top), count: 2), spacing: 10) {
            ForEach(tools) { t in card(t, items) }
        }
    }
    private func card(_ t: MktTool, _ items: [MktItem]) -> some View {
        ZStack(alignment: .topTrailing) {
            NavigationLink { MktToolPage(tool: t, items: items) } label: {
                VStack(alignment: .leading, spacing: 4) {
                    Image(systemName: t.icon).font(.system(size: 18)).frame(height: 24).padding(.bottom, 4)
                    Text(t.name).font(.system(size: 16, weight: .medium)).lineLimit(1).minimumScaleFactor(0.8)
                    Text(t.sub).font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(2, reservesSpace: true).multilineTextAlignment(.leading)
                }
                .padding(14).frame(maxWidth: .infinity, alignment: .leading)
                .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(MktInk.soft))
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            MktInfoDot { info = t.info }.padding(.top, 14).padding(.trailing, 8)
        }
    }
}

@MainActor
struct MktStudyLinks: View {
    let item: MktItem
    let options: Bool

    var body: some View {
        let tools = MktTool.fits(item, options: options)
        if !tools.isEmpty {
            VStack(alignment: .leading, spacing: 10) {
                MktHead("Study")
                LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 10), count: 2), spacing: 10) {
                    ForEach(tools) { t in
                        NavigationLink { MktToolPage(tool: t, items: [item]) } label: {
                            HStack(spacing: 10) {
                                Image(systemName: t.icon).font(.system(size: 15)).frame(width: 20)
                                Text(t.name).font(.system(size: 14, weight: .medium)).lineLimit(2).minimumScaleFactor(0.85).multilineTextAlignment(.leading)
                                Spacer(minLength: 0)
                            }
                            .padding(.horizontal, 12).frame(maxWidth: .infinity, minHeight: 52, alignment: .leading)
                            .background(RoundedRectangle(cornerRadius: Skin.r(16), style: .continuous).fill(MktInk.soft))
                            .contentShape(Rectangle())
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
        }
    }
}

@MainActor
struct MktToolRow: View {
    let tool: MktTool
    let items: [MktItem]

    var body: some View {
        NavigationLink { MktToolPage(tool: tool, items: items) } label: {
            HStack(spacing: 14) {
                Image(systemName: tool.icon).font(.system(size: 17)).frame(width: 24)
                VStack(alignment: .leading, spacing: 2) {
                    Text(tool.name).font(.system(size: 16, weight: .medium))
                    Text(items.isEmpty ? tool.sub : items.map(\.name).joined(separator: ", ")).font(.system(size: 14)).foregroundStyle(.secondary).lineLimit(1)
                }
                Spacer(minLength: 6)
                Image(systemName: "chevron.right").font(.system(size: 12, weight: .semibold)).foregroundStyle(.secondary)
            }
            .padding(.horizontal, 14).padding(.vertical, 12).contentShape(Rectangle())
            .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MktInk.soft))
        }
        .buttonStyle(.plain)
    }
}

struct MktLacks: View {
    private struct Lack: Identifiable { let id: String; let why: String }
    private static let all: [Lack] = [
        Lack(id: "Live index and futures feeds", why: "Exchanges charge for them."),
        Lack(id: "Dealer quotes", why: "Banks show them only to their clients."),
        Lack(id: "Chat and help desk", why: "Part of the paid Terminal."),
        Lack(id: "Real orders", why: "Kosmos only uses dummy money."),
        Lack(id: "Analyst forecasts and price targets", why: "Sold under licence."),
        Lack(id: "Bloomberg’s own news and research", why: "Only for its subscribers."),
        Lack(id: "Who supplies whom", why: "Collected by Bloomberg, not public."),
        Lack(id: "Company bonds and default cover", why: "Traded between dealers, prices are paid."),
        Lack(id: "Agency ratings", why: "Licensed by the rating agencies."),
        Lack(id: "Official index weights", why: "Licensed by the index makers."),
        Lack(id: "Odds of a rate change", why: "Worked out from paid futures prices."),
        Lack(id: "ESG scores", why: "Sold under licence.")
    ]

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("What the Terminal has that Kosmos can’t").font(.system(size: 15, weight: .medium)).accessibilityAddTraits(.isHeader)
            ForEach(Self.all) { l in
                VStack(alignment: .leading, spacing: 1) {
                    Text(l.id).font(.system(size: 14))
                    Text(l.why).font(.system(size: 13)).foregroundStyle(.secondary)
                }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading).padding(.top, 14)
    }
}
