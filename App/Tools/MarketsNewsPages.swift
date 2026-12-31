import SwiftUI

struct MktNewsRow: View {
    let news: MktNews

    private var line: String {
        var s = news.source
        if !news.also.isEmpty { s += " and \(news.also.count) more" }
        return s + " · " + MktWhen.ago(news.at, dayOnly: news.dayOnly)
    }
    var body: some View {
        if let u = URL(string: news.link) {
            Link(destination: u) { face }.buttonStyle(.plain).accessibilityHint("Opens it at \(news.source)")
        } else { face }
    }
    private var face: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(news.title).font(.system(size: 16, weight: .medium)).lineLimit(4).multilineTextAlignment(.leading)
            HStack(spacing: 8) {
                Text(news.tag).font(.system(size: 12, weight: .medium)).padding(.horizontal, 8).padding(.vertical, 3).background(Pill().fill(MktInk.soft))
                Text(line).font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading).padding(.vertical, 12).contentShape(Rectangle())
    }
}

struct MarketsNewsPage: View {
    @ObservedObject private var box = Markets.shared
    @State private var most = 40

    private var watched: Set<String> { Set(box.settings.watch.map { "\($0.market.rawValue):\($0.symbol)" }) }
    private var rows: [MktNews] {
        let w = watched, f = box.settings.news
        return box.news.filter { f.keep($0, watched: w) }.sorted { $0.at > $1.at }
    }
    private func flip<T: Hashable>(_ set: inout Set<T>, _ v: T) { if set.contains(v) { set.remove(v) } else { set.insert(v) } }

    var body: some View {
        let all = rows
        MktPage(title: "News") {
            MktSegments(all: ["Both"] + Mkt.allCases.map(\.name), on: box.settings.news.market?.name ?? "Both") { n in box.settings.news.market = Mkt.allCases.first { $0.name == n } }
                .padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 16)
        } sheet: {
            NavigationLink { MktImpactPage(items: []) } label: {
                HStack(spacing: 10) {
                    Image(systemName: MktTool.impact.icon).foregroundStyle(MktInk.warm)
                    Text("Which news moved prices").font(.system(size: 15, weight: .medium))
                    Spacer(minLength: 6)
                    Image(systemName: "chevron.right").font(.system(size: 12, weight: .semibold)).foregroundStyle(.secondary)
                }
                .padding(.horizontal, 14).frame(height: 44).background(Pill().fill(MktInk.soft)).contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            FilterRow {
                if box.settings.news.count > 0 { FilterClear { let m = box.settings.news.market; box.settings.news = MktNewsFilter(market: m) } }
                FilterPill(title: "Watching", on: box.settings.news.watching) { box.settings.news.watching.toggle() }
                ForEach(MktNews.Kind.allCases, id: \.self) { k in FilterPill(title: k.word, on: box.settings.news.kinds.contains(k)) { flip(&box.settings.news.kinds, k) } }
                FilterMenu(title: "Industry", on: !box.settings.news.sectors.isEmpty) {
                    ForEach(MktSector.all, id: \.self) { s in FilterTick(title: s, on: box.settings.news.sectors.contains(s)) { flip(&box.settings.news.sectors, s) } }
                }
                FilterMenu(title: "Source", on: !box.settings.news.sources.isEmpty) {
                    ForEach(Array(Set(box.news.map(\.source))).sorted(), id: \.self) { s in FilterTick(title: s, on: box.settings.news.sources.contains(s)) { flip(&box.settings.news.sources, s) } }
                }
            }
            HStack(spacing: 8) {
                Image(systemName: "magnifyingglass").foregroundStyle(.secondary)
                TextField("Word in the headline", text: $box.settings.news.words).autocorrectionDisabled()
            }
            .font(.system(size: 15)).padding(.horizontal, 12).frame(height: 38).background(Pill().fill(MktInk.soft))
            if box.settings.news.count == 0, box.settings.news.words.isEmpty { MktSoon() }
            MktHead("Headlines") { Text("\(all.count)").font(.system(size: 15)).foregroundStyle(.secondary).monospacedDigit() }
            if let f = box.fault("news") { MktQuiet(text: f, icon: "exclamationmark.triangle") }
            if all.isEmpty { MktQuiet(text: box.busy.contains("news") ? "Fetching the headlines…" : "Nothing fits these filters.") }
            LazyVStack(spacing: 0) {
                ForEach(all.prefix(most)) { n in MktNewsRow(news: n); Divider() }
            }
            if all.count > most { Button { Haptic.tap(); most += 40 } label: { Text("Show more").font(.system(size: 15, weight: .medium)).frame(maxWidth: .infinity).frame(height: 44).background(Pill().fill(MktInk.soft)) }.buttonStyle(.plain) }
            MktQuiet(text: "Headlines only. A tap opens the publisher's page.")
        }
        .refreshable { await box.refreshNews(true) }
        .task { await box.refreshNews(false); await box.refreshReports(false) }
    }
}

struct MktSoon: View {
    @ObservedObject private var box = Markets.shared
    var body: some View {
        let m = box.settings.news.market
        let near = MktDates.coming(box.reports, m, within: 7)
        if !near.isEmpty {
            MktHead("Results this week") { NavigationLink { MarketsReportsPage() } label: { MktMore("All") }.buttonStyle(.plain) }
            VStack(spacing: 0) { ForEach(near.prefix(3)) { r in MktReportRow(report: r); if r.id != near.prefix(3).last?.id { Divider() } } }
        }
    }
}

enum MktDates {
    static func coming(_ all: [MktReport], _ m: Mkt?, within: Int? = nil) -> [MktReport] {
        let now = Markets.now
        return all.filter { r in
            guard m == nil || r.market == m else { return false }
            let today = MktClock.key(now, r.market)
            guard r.day >= today else { return false }
            guard let within else { return true }
            return r.day <= MktClock.key(now.addingTimeInterval(Double(within) * 86400), r.market)
        }.sorted { ($0.day, $0.symbol) < ($1.day, $1.symbol) }
    }
    static func past(_ all: [MktReport], _ m: Mkt?) -> [MktReport] {
        let now = Markets.now
        return all.filter { (m == nil || $0.market == m) && $0.day < MktClock.key(now, $0.market) }.sorted { ($0.day, $1.symbol) > ($1.day, $0.symbol) }
    }
}

struct MktReportRow: View {
    let report: MktReport
    private var company: MktCompany? { MktCompanies.find(report.market, report.ticker) }
    private var sub: String {
        var p: [String] = []
        if let q = report.quarter { p.append(q) }
        if let w = report.when { p.append(w) }
        if let w = report.words { p.append(w) } else if let e = report.expected { p.append("\(MktSay.loose(e, report.market)) a share expected") }
        if p.isEmpty { p.append(report.source) }
        return p.joined(separator: " · ")
    }
    var body: some View {
        if let c = company { NavigationLink { MarketsDetail(item: MktCompanies.item(c)) } label: { face(c.name) }.buttonStyle(.plain) }
        else { face(report.ticker) }
    }
    private func face(_ name: String) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 10) {
            VStack(alignment: .leading, spacing: 2) {
                Text(name).font(.system(size: 16, weight: .medium))
                Text(sub).font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(2)
            }
            Spacer(minLength: 8)
            Text(MktWhen.day(report.day, report.market)).font(.system(size: 15, weight: .medium)).monospacedDigit()
        }
        .padding(.vertical, 11).contentShape(Rectangle())
    }
}

struct MarketsReportsPage: View {
    @ObservedObject private var box = Markets.shared
    @State private var only: Mkt?
    @State private var past = false
    @State private var sector: String?
    @State private var mine = false

    private var rows: [MktReport] {
        let w = Set(box.settings.watch.map { "\($0.market.rawValue):\($0.symbol)" })
        let firm = Set(MktDates.coming(box.reports, nil).map(\.symbol))
        let base = past ? MktDates.past(box.reports, only) : MktDates.coming(box.reports + box.usual.filter { !firm.contains($0.symbol) }, only)
        return base.filter { r in (!mine || w.contains(r.symbol)) && (sector == nil || MktCompanies.find(r.market, r.ticker)?.sector == sector) }
    }
    var body: some View {
        let all = rows
        let days = Array(Set(all.map(\.day))).sorted { past ? $0 > $1 : $0 < $1 }
        MktPage(title: "Results") {
            MktSegments(all: ["Coming", "Past"], on: past ? "Past" : "Coming") { past = $0 == "Past" }
                .padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 16)
        } sheet: {
            FilterRow {
                FilterPill(title: "Both", on: only == nil) { only = nil }
                ForEach(Mkt.allCases, id: \.self) { m in FilterPill(title: m.name, on: only == m) { only = only == m ? nil : m } }
                FilterPill(title: "Watching", on: mine) { mine.toggle() }
                FilterMenu(title: sector ?? "Industry", on: sector != nil) {
                    FilterTick(title: "All industries", on: sector == nil) { sector = nil }
                    ForEach(MktSector.all, id: \.self) { s in FilterTick(title: s, on: sector == s) { sector = s } }
                }
            }
            if let f = box.fault("reports") { MktQuiet(text: f, icon: "exclamationmark.triangle") }
            if all.isEmpty { MktQuiet(text: box.busy.contains("reports") ? "Looking for the dates…" : "No dates here yet. India's come from company notices; the US ones from last year's dates of the companies you watch, or exactly with a free Alpha Vantage key.") }
            ForEach(days, id: \.self) { d in
                let group = all.filter { $0.day == d }
                MktHead(MktWhen.day(d, group.first?.market ?? .india))
                VStack(spacing: 0) { ForEach(group) { r in MktReportRow(report: r); if r.id != group.last?.id { Divider() } } }
            }
        }
        .refreshable { await box.refreshReports(true) }
        .task { await box.refreshReports(false) }
    }
}

struct MktRateRow: View {
    @ObservedObject private var box = Markets.shared
    let rate: MktRate
    var body: some View {
        let line = box.rates.line(rate.id).map(\.value)
        HStack(spacing: 10) {
            VStack(alignment: .leading, spacing: 2) {
                Text(rate.name).font(.system(size: 16, weight: .medium)).lineLimit(2)
                Text("\(MktStamp.day(rate.day)) · \(rate.source)").font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1)
            }
            Spacer(minLength: 6)
            if line.count > 2 { MiniLine(values: Array(line.suffix(60)), color: .secondary, fill: false).frame(width: 54, height: 24) }
            VStack(alignment: .trailing, spacing: 2) {
                Text(rate.text).font(.system(size: 16, weight: .medium)).monospacedDigit()
                Text(box.rates.moved(rate) ?? " ").font(.system(size: 13)).monospacedDigit().foregroundStyle(.secondary)
            }
            .frame(minWidth: 74, alignment: .trailing)
        }
        .padding(.vertical, 11).contentShape(Rectangle())
    }
}

struct MktRateTiles: View {
    @ObservedObject private var box = Markets.shared
    var body: some View {
        ForEach(Mkt.allCases, id: \.self) { m in
            let r = box.rates.list(m).filter { $0.group != .currency || m == .india }
            if !r.isEmpty {
                MktHead(m.name)
                LazyVGrid(columns: [GridItem(.flexible(), spacing: 12), GridItem(.flexible(), spacing: 12)], spacing: 12) {
                    ForEach(r) { x in
                        NavigationLink { MktRatePage(rate: x) } label: {
                            VStack(alignment: .leading, spacing: 4) {
                                Text(x.name).font(.system(size: 13, weight: .medium)).foregroundStyle(.secondary).lineLimit(2).multilineTextAlignment(.leading)
                                Spacer(minLength: 0)
                                Text(x.text).font(.system(size: 18, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.7)
                                Text(MktStamp.day(x.day)).font(.system(size: 12)).foregroundStyle(.secondary)
                            }
                            .frame(maxWidth: .infinity, alignment: .leading).frame(height: 88).padding(12)
                            .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(MktInk.soft))
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
        }
        if box.rates.newest.isEmpty { MktQuiet(text: box.busy.contains("rates") ? "Fetching the rates…" : box.fault("rates") ?? "No rates yet.") }
    }
}

struct MarketsRates: View {
    @ObservedObject private var box = Markets.shared
    @State private var market: Mkt = .india
    @State private var at: Int?
    @State private var group: MktRate.Group?

    private var curve: [MktRate] { box.rates.list(market).filter { $0.days != nil && ($0.group == .bills || $0.group == .bonds) }.sorted { ($0.days ?? 0) < ($1.days ?? 0) } }

    var body: some View {
        let c = curve, dollar = box.rates.newest["fx.usdinr"]
        MktPage(title: "Rates and currency", folds: true) {
            VStack(alignment: .leading, spacing: 12) {
                MktSegments(all: Mkt.allCases.map(\.name), on: market.name) { n in at = nil; market = Mkt.allCases.first { $0.name == n } ?? .india }.padding(.horizontal, 16)
                if c.count > 2 {
                    let r = at.flatMap { c.indices.contains($0) ? c[$0] : nil } ?? c[c.count - 1]
                    VStack(alignment: .leading, spacing: 4) {
                        Text(r.name).font(.system(size: 17, weight: .medium)).foregroundStyle(.white)
                        MktBig(text: r.text, value: r.value)
                        Text("From the shortest loan to the longest, \(MktStamp.day(r.day))").font(.system(size: 14)).foregroundStyle(MktInk.quiet)
                    }
                    .padding(.horizontal, 16)
                    MktChart(values: c.map(\.value), color: .white, dim: Color.white.opacity(0.45), under: MktInk.ground, at: $at).frame(height: 120)
                        .mktSmall(r.name, r.text, change: market.name, line: c.map(\.value))
                }
            }
            .padding(.top, 6).padding(.bottom, 16)
        } sheet: {
            FilterRow {
                FilterPill(title: "All", on: group == nil) { group = nil }
                ForEach(MktRate.Group.allCases.filter { $0 != .currency }, id: \.self) { g in FilterPill(title: g.word, on: group == g) { group = group == g ? nil : g } }
            }
            if let dollar, group == nil {
                MktHead("Currency")
                NavigationLink { MktRatePage(rate: dollar) } label: { MktRateRow(rate: dollar) }.buttonStyle(.plain)
            }
            ForEach(MktRate.Group.allCases.filter { $0 != .currency && (group == nil || group == $0) }, id: \.self) { g in
                let r = box.rates.list(market, g)
                if !r.isEmpty {
                    MktHead(g.word)
                    VStack(spacing: 0) {
                        ForEach(r) { x in
                            NavigationLink { MktRatePage(rate: x) } label: { MktRateRow(rate: x) }.buttonStyle(.plain)
                            if x.id != r.last?.id { Divider() }
                        }
                    }
                }
            }
            if let f = box.fault("rates") { MktQuiet(text: f, icon: "exclamationmark.triangle") }
            else if box.rates.newest.isEmpty { MktQuiet(text: "Fetching the rates…") }
            MktQuiet(text: "These are set or published once a day, so each one carries its day.")
        }
        .refreshable { await box.refreshRates(true) }
        .task { await box.refreshRates(false) }
    }
}

struct MktRatePage: View {
    @ObservedObject private var box = Markets.shared
    let rate: MktRate
    @State private var at: Int?

    init(rate: MktRate) { self.rate = rate }

    private var meaning: String {
        switch rate.id {
        case "in.call": "What Indian banks charge each other for money overnight, with nothing put up as security."
        case "in.market", "in.triparty": "What banks pay to borrow overnight against government bonds."
        case "us.effr": "What US banks charge each other overnight. The Federal Reserve steers this one."
        case "us.sofr": "What it costs to borrow dollars overnight against US government bonds. Many loans are tied to it."
        case "fx.usdinr": "How many rupees one US dollar costs. This is the day's reference rate, not a dealing price."
        default:
            switch rate.group {
            case .overnight: "A rate for money lent for one night."
            case .bills: "What the government pays to borrow for up to a year. Paper rules can use it as the return of doing nothing."
            case .bonds: "What the government pays a year to borrow for this long. When it rises, the prices of older bonds fall."
            case .currency: "The price of one currency in another."
            }
        }
    }
    var body: some View {
        let l = box.rates.line(rate.id)
        let p = at.flatMap { l.indices.contains($0) ? l[$0] : nil }
        let unit = rate.group == .currency ? "" : "%"
        MktPage(title: rate.group.word, folds: true) {
            VStack(alignment: .leading, spacing: 4) {
                Text(rate.name).font(.system(size: 17, weight: .medium)).foregroundStyle(.white)
                MktBig(text: String(format: "%.2f", p?.value ?? rate.value) + unit, value: p?.value ?? rate.value)
                Text(MktStamp.day(p?.day ?? rate.day)).font(.system(size: 15)).foregroundStyle(MktInk.quiet)
                if l.count > 1 { MktChart(values: l.map(\.value), color: .white, dim: Color.white.opacity(0.45), under: MktInk.ground, at: $at).frame(height: 150)
                    .mktSmall(rate.name, String(format: "%.2f", rate.value) + unit, change: MktStamp.day(rate.day), line: l.map(\.value)).padding(.horizontal, -16).padding(.top, 8) }
            }
            .frame(maxWidth: .infinity, alignment: .leading).padding(.horizontal, 16).padding(.top, 4).padding(.bottom, 16)
        } sheet: {
            Text(meaning).font(.system(size: 16))
            MktLines([MktLines.Line(name: "Source", value: rate.source), MktLines.Line(name: "For", value: MktStamp.day(rate.day)),
                      MktLines.Line(name: "Since the day before", value: box.rates.moved(rate) ?? "–")])
        }
    }
}
