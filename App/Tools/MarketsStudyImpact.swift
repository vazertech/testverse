import SwiftUI
#if canImport(UserNotifications)
import UserNotifications
#endif

struct MktHit: Identifiable {
    let event: MktEvent
    var impact: MktImpact? = nil
    var id: String { event.id }
    var size: MktImpact.Size { impact?.size ?? .unknown }
}

@MainActor final class MktHits: ObservableObject {
    static let most = 24
    @Published private(set) var hits: [MktHit] = []
    @Published private(set) var busy = false
    @Published private(set) var cut = false
    private var turn = 0

    func load(_ items: [MktItem], fresh: Bool = false) async {
        turn += 1
        let t = turn, box = Markets.shared, sample = box.settings.sample
        busy = true
        defer { if t == turn { busy = false } }
        if sample { hits = [] } else { await box.refreshNews(fresh); await box.refreshReports(fresh) }
        guard t == turn, !Task.isCancelled else { return }

        let now = Markets.now
        var mine = (items.isEmpty ? box.settings.watch : items).filter { $0.kind == .share }
        if sample, mine.isEmpty, items.isEmpty { for m in Mkt.allCases { mine += MktCompanies.of(m).prefix(4).map { MktCompanies.item($0) } } }
        var events: [MktEvent] = []
        if !sample {
            var news = box.news
            for i in items where i.market == .us {
                guard let c = MktCompanies.find(.us, i.symbol), let cik = c.cik, let d = try? await MktNet.shared.get(MktReports.papers(cik)) else { continue }
                news += MktReports.submissions(d, c)
            }
            guard t == turn else { return }
            let known = Dictionary(mine.map { ($0.id, $0) }, uniquingKeysWith: { a, _ in a }), all = items.isEmpty
            events = MktEvents.of(news: news, reports: box.reports, now: now) { s in known[s] ?? (all ? Self.company(s) : nil) }
            events.sort { $0.day > $1.day }
            let old = Dictionary(hits.map { ($0.id, $0) }, uniquingKeysWith: { a, _ in a })
            hits = events.map { old[$0.id] ?? MktHit(event: $0) }
        }
        let named = Set(events.map(\.item.id))
        var shares = sample ? mine : mine.filter { named.contains($0.id) }
        var had = Set(shares.map(\.id))
        for e in events where had.insert(e.item.id).inserted { shares.append(e.item) }
        shares = shares.filter { box.prices($0.market) }
        cut = shares.count > Self.most
        shares = Array(shares.prefix(Self.most))
        guard !shares.isEmpty else { return }
        if !sample { await box.refreshPrices(shares + Set(shares.map(\.market)).map { Markets.main($0) }) }

        var leads: [Mkt: [MktBar]] = [:]
        for i in shares {
            guard t == turn, !Task.isCancelled else { return }
            let lead = Markets.main(i.market)
            if leads[i.market] == nil { leads[i.market] = (try? await box.days(lead, months: 15)) ?? [] }
            guard let b = try? await box.days(i, months: 15) else { continue }
            let own = events.filter { $0.item.id == i.id }
            let got = await Self.work(i, own, sample: sample, bars: b, index: leads[i.market] ?? [], now: now, price: box.today(i, now), indexPrice: box.today(lead, now))
            guard t == turn else { return }
            if sample { hits += got } else {
                for h in got { if let n = hits.firstIndex(where: { $0.id == h.id }) { hits[n] = h } }
            }
        }
    }

    nonisolated static func work(_ i: MktItem, _ own: [MktEvent], sample: Bool, bars: [MktBar], index: [MktBar], now: Date, price: Double?, indexPrice: Double?) async -> [MktHit] {
        await Task.detached(priority: .userInitiated) { () -> [MktHit] in
            let e = sample ? MktEvents.made(i, bars: bars, index: index, now: now) : own
            return e.map { MktHit(event: $0, impact: MktImpact.of($0, bars: bars, index: index, now: now, price: price, indexPrice: indexPrice)) }
        }.value
    }
    static func company(_ id: String) -> MktItem? {
        let p = id.split(separator: ":", maxSplits: 1).map(String.init)
        guard p.count == 2, let m = Mkt(rawValue: p[0]), let c = MktCompanies.find(m, p[1]) else { return nil }
        return MktCompanies.item(c)
    }
}

extension Markets {
    fileprivate func today(_ i: MktItem, _ now: Date) -> Double? {
        guard let q = quote(i), q.price > 0, MktClock.key(q.stamp.at, i.market) == MktClock.key(now, i.market) else { return nil }
        return q.price
    }
    fileprivate func stamped(_ i: MktItem) -> String? {
        guard let s = quote(i)?.stamp else { return nil }
        return "price of \(MktWhen.time(s.at)), \(s.kind(now: Markets.now, i.market) == .live ? "live" : "not live")"
    }
}

enum MktImpactWhy {
    private static func made(_ t: String, _ why: String, _ how: String, _ trust: String) -> MktInfo {
        MktInfo(title: t, badge: nil, parts: [(head: "Why it matters", text: why), (head: "How it is worked out", text: how), (head: "How far to trust it", text: trust)])
    }
    static let move = made("Move that day", "It is the first answer of the market to the news.",
        "The close of the first trading day that could show the news, against the close before it. News after the close, or on a day without trading, counts for the next trading day.",
        "The move is exact. What caused it is not: other news of that day is in it too.")
    static let index = made("The index that day", "When the whole market moves, most shares move with it, news or not.",
        "The main index of that market, over the same two closes.", "Exact, but one index does not fit every company equally well.")
    static let left = made("Left over", "This is the part of the move that the market as a whole does not explain.",
        "The share's move, less the index's move times how strongly the share usually follows it. That habit is measured on up to 250 days before the news.",
        "A fair estimate. The habit changes over time, and with too few earlier days it is taken as one to one.")
    static let days = made("Ordinary days", "Three percent is a lot for a calm share and nothing for a wild one. This puts both on one scale.",
        "What is left over, divided by the size of this share's usual day in the 60 trading days before the news. From 3 it says really big, from 2 clear.",
        "Good for comparing. Shares have more extreme days than a neat bell curve says, so a 3 is rare but not a wonder.")
    static let volume = made("Volume", "A move with many shares changing hands shows that many people acted on it.",
        "The shares traded that day, against the average of the 20 trading days before.", "Exact for the exchange the prices come from. Some free prices cover only a part of all trading.")
    static let after = made("What followed", "It shows whether the price went on the same way, stood still or came back.",
        "The close 1, 5 and 20 trading days later, against the close of the day itself.", "It is what happened this once. It does not say what happens next time.")
    static let past = made("Earlier results days", "Some shares jump at every report, others hardly move.",
        "Every earlier results day with known prices: its move, and whether the price stood further in the same direction 5 and 20 trading days later.",
        "Below 8 days it says too few to say. In tests by researchers, prices used to go on the same way after big results. That effect has shrunk a lot and may be gone after costs.")
}

struct MktSizeBadge: View {
    let size: MktImpact.Size
    private var color: Color { switch size { case .big: MktInk.warm; case .clear: .primary; case .small, .unknown: .secondary } }
    var body: some View {
        Text(size.rawValue).font(.system(size: 12, weight: .medium)).foregroundStyle(color)
            .padding(.horizontal, 8).padding(.vertical, 3).background(Pill().fill(size == .big ? MktInk.warm.opacity(0.14) : MktInk.soft))
    }
}

struct MktImpactPage: View {
    enum Order: String, CaseIterable { case size = "Biggest first", newest = "Newest first" }

    @State var items: [MktItem]
    @ObservedObject private var box = Markets.shared
    @StateObject private var list = MktHits()
    @State private var market: Mkt?
    @State private var kind: MktEvent.Kind?
    @State private var size: MktImpact.Size?
    @State private var way = 0
    @State private var order = Order.size
    @State private var most = 30
    @State private var info: MktInfo?
    @State private var notes = MktImpactNotes.read()
    @State private var refused = false

    private var rows: [MktHit] {
        let kept = list.hits.filter { h in
            if let market, h.event.item.market != market { return false }
            if let kind, h.event.kind != kind { return false }
            if size == .big, h.size != .big { return false }
            if size == .clear, h.size != .big, h.size != .clear { return false }
            if way != 0 { guard let v = h.impact?.move, v * Double(way) > 0 else { return false } }
            return true
        }
        func far(_ h: MktHit) -> Double { abs(h.impact?.days ?? -1) }
        func known(_ h: MktHit) -> Double { h.impact?.days == nil ? -1 : far(h) }
        return kept.sorted { a, b in
            if order == .size, known(a) != known(b) { return known(a) > known(b) }
            return a.event.day != b.event.day ? a.event.day > b.event.day : a.id < b.id
        }
    }
    private var filters: Int { (kind == nil ? 0 : 1) + (size == nil ? 0 : 1) + (way == 0 ? 0 : 1) }
    private var ask: String { items.map(\.id).joined(separator: ",") + (box.settings.sample ? "|made" : "") }
    private var noShare: Bool { !items.isEmpty && !items.contains { $0.kind == .share } }

    var body: some View {
        MktStudy(.impact, $items, most: items.isEmpty ? 0 : 1) {
            head
        } sheet: {
            if noShare {
                MktQuiet(text: "News belongs to a company. Pick a share to see how its price took the news.", icon: "building.2")
            } else {
                filter
                MktQuiet(text: MktImpact.note)
                legend
                found
                bell
            }
        }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
        .task(id: ask) { if !noShare { await list.load(items) } }
        .refreshable { if !noShare { await list.load(items, fresh: true) } }
    }

    private var head: some View {
        let big = list.hits.filter { $0.size == .big }.count, all = list.hits.count
        return VStack(alignment: .leading, spacing: 12) {
            MktTopLine(big: all == 0 && list.busy ? "Looking" : big == 0 ? "None really big" : "\(big) really big", sub: "of \(all) \(all == 1 ? "event" : "events") in the last \(MktEvents.old) days")
            if items.isEmpty {
                MktSegments(all: ["Both"] + Mkt.allCases.map(\.name), on: market?.name ?? "Both") { n in market = Mkt.allCases.first { $0.name == n } }
            }
        }
    }
    private var filter: some View {
        FilterRow {
            if filters > 0 { FilterClear { kind = nil; size = nil; way = 0 } }
            ForEach(MktEvent.Kind.allCases, id: \.self) { k in FilterPill(title: k.rawValue, on: kind == k) { kind = kind == k ? nil : k } }
            FilterMenu(title: size.map { $0 == .big ? "Really big" : "Clear or more" } ?? "Any size", on: size != nil) {
                FilterTick(title: "Any size", on: size == nil) { size = nil }
                FilterTick(title: "Clear or more", on: size == .clear) { size = .clear }
                FilterTick(title: "Really big", on: size == .big) { size = .big }
            }
            FilterMenu(title: way == 0 ? "Up or down" : way > 0 ? "Up" : "Down", on: way != 0) {
                FilterTick(title: "Up or down", on: way == 0) { way = 0 }
                FilterTick(title: "Up", on: way > 0) { way = 1 }
                FilterTick(title: "Down", on: way < 0) { way = -1 }
            }
            FilterMenu(title: order.rawValue) {
                ForEach(Order.allCases, id: \.self) { o in FilterTick(title: o.rawValue, on: order == o) { order = o } }
            }
        }
    }
    private var legend: some View {
        HStack(spacing: 14) {
            word("Move", MktImpactWhy.move); word("Ordinary days", MktImpactWhy.days); word("Volume", MktImpactWhy.volume)
            Spacer(minLength: 0)
        }
    }
    private func word(_ t: String, _ i: MktInfo) -> some View {
        HStack(spacing: 0) { Text(t).font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1); MktInfoDot { info = i } }
    }

    @ViewBuilder private var found: some View {
        let all = rows
        if items.isEmpty, !Mkt.allCases.contains(where: { box.prices($0) }) { MktKeyCard() }
        if all.isEmpty {
            if list.busy { ProgressView().frame(maxWidth: .infinity).padding(.vertical, 24) }
            else { MktQuiet(text: list.hits.isEmpty ? "No news with a company in it in the last \(MktEvents.old) days." : "Nothing fits these filters.", icon: "newspaper") }
        } else {
            VStack(spacing: 0) {
                ForEach(all.prefix(most)) { h in
                    MktHitRow(hit: h)
                    if h.id != all.prefix(most).last?.id { Divider() }
                }
            }
            if all.count > most {
                Button { Haptic.tap(); most += 30 } label: {
                    Text("Show more").font(.system(size: 15, weight: .medium)).frame(maxWidth: .infinity).frame(height: 44).background(Pill().fill(MktInk.soft))
                }
                .buttonStyle(.plain)
            }
            if list.busy { MktQuiet(text: "Still looking up prices.") }
            if list.cut { MktQuiet(text: "Prices are looked up for \(MktHits.most) companies at a time, watched ones first. The others say not known yet.") }
        }
    }

    @ViewBuilder private var bell: some View {
        if items.isEmpty {
            MktCard {
                Toggle(isOn: Binding(get: { notes.on }, set: { turn($0) })) {
                    VStack(alignment: .leading, spacing: 2) {
                        Text("Tell me about really big ones").font(.system(size: 16, weight: .medium))
                        Text("Watched shares only, once for each share and day").font(.system(size: 13)).foregroundStyle(.secondary)
                    }
                }
                .tint(MktInk.up).padding(.vertical, 6)
            }
            if refused { MktQuiet(text: "Notifications are off for Kosmos. They can be turned on in the iPhone's Settings.") }
        }
    }
    private func turn(_ on: Bool) {
        Haptic.tap()
        refused = false
        notes = MktImpactNotes.read(); notes.on = on; notes.save()
        guard on else { return }
        #if canImport(UserNotifications)
        Task {
            let ok = (try? await UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound])) ?? false
            if !ok { notes = MktImpactNotes.read(); notes.on = false; notes.save(); refused = true }
        }
        #endif
    }
}

struct MktHitRow: View {
    @ObservedObject private var box = Markets.shared
    let hit: MktHit

    private var facts: String {
        var s: [String] = []
        if let x = hit.impact, x.index != nil { s.append("\(MktSay.change(x.left)) without the market") }
        if let d = hit.impact?.days { s.append("\(String(format: "%.1f", abs(d))) ordinary days") }
        if hit.impact?.running == true { s.append("so far" + (box.stamped(hit.event.item).map { ", " + $0 } ?? "")) }
        return s.joined(separator: " · ")
    }
    private var from: String {
        let e = hit.event
        let when = e.at.map { MktWhen.ago($0) } ?? MktWhen.day(e.day, e.item.market)
        let busy = hit.impact?.volume.map { " · \(String(format: "%.1f", $0))× volume" } ?? ""
        return e.source + " · " + when + busy
    }
    var body: some View {
        HStack(alignment: .center, spacing: 10) {
            NavigationLink { MktImpactDay(hit: hit) } label: { face }.buttonStyle(.plain)
            if let l = hit.event.link, let u = URL(string: l) {
                Link(destination: u) {
                    Image(systemName: "arrow.up.right").font(.system(size: 13, weight: .semibold)).frame(width: 36, height: 36).background(Circle().fill(MktInk.soft))
                }
                .buttonStyle(.plain).accessibilityLabel("Open it at \(hit.event.source)")
            }
        }
        .padding(.vertical, 12)
    }
    private var face: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack(spacing: 8) {
                MktSizeBadge(size: hit.size)
                Text("\(hit.event.item.name) · \(hit.event.kind.one)").font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1)
                Spacer(minLength: 6)
                if let x = hit.impact { Text(MktSay.change(x.move)).font(.system(size: 16, weight: .semibold)).monospacedDigit().foregroundStyle(MktInk.of(x.move)) }
            }
            Text(hit.event.title).font(.system(size: 16, weight: .medium)).lineLimit(3).multilineTextAlignment(.leading)
            if !facts.isEmpty { Text(facts).font(.system(size: 14)).monospacedDigit() }
            Text(from).font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1)
        }
        .frame(maxWidth: .infinity, alignment: .leading).contentShape(Rectangle())
    }
}

struct MktImpactDay: View {
    let hit: MktHit
    @ObservedObject private var box = Markets.shared
    @StateObject private var daily = MktDaily()
    @State private var line: [MktClose] = []
    @State private var split: Int?
    @State private var at: Int?
    @State private var past: MktPast?
    @State private var looked = false
    @State private var made: String?
    @State private var said: String?

    private var item: MktItem { hit.event.item }
    private var lead: MktItem { Markets.main(item.market) }

    var body: some View {
        MktPage(title: item.name) {
            VStack(alignment: .leading, spacing: 8) {
                MktTopLine(big: hit.impact.map { MktSay.change($0.move) } ?? "Not known yet", sub: top, value: hit.impact?.move ?? 0)
            }
            .frame(maxWidth: .infinity, alignment: .leading).padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 16)
        } sheet: {
            if box.settings.sample { MktSampleNote() }
            story
            if let x = hit.impact {
                chart
                MktHead("That day")
                MktLines(numbers(x))
                MktHead("What followed")
                MktLines(later(x))
                MktHead("Earlier results days")
                earlier
            } else {
                MktQuiet(text: box.prices(item.market) ? "There is no trading day with this news in its price yet." : "Without prices for \(item.market.name) the move cannot be worked out.", icon: "clock")
            }
            MktHead("Try something with it")
            actions
        }
        .navigationDestination(item: $made) { MktPlanPage(id: $0) }
        .task { await load() }
    }

    private var top: String {
        guard let x = hit.impact else { return hit.event.kind.one }
        return "\(hit.size.rawValue) · \(MktWhen.day(x.day, item.market))" + (x.running ? ", so far" : "")
    }
    private var story: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text(hit.event.title).font(.system(size: 19, weight: .semibold)).fixedSize(horizontal: false, vertical: true)
            HStack(spacing: 8) {
                Text("\(hit.event.source) · " + (hit.event.at.map { MktWhen.show($0, "d MMM, HH:mm") } ?? MktWhen.day(hit.event.day, item.market))).font(.system(size: 14)).foregroundStyle(.secondary)
                Spacer(minLength: 6)
                if let l = hit.event.link, let u = URL(string: l) {
                    Link(destination: u) { HStack(spacing: 5) { Text("Read it"); Image(systemName: "arrow.up.right").font(.system(size: 11, weight: .semibold)) }.font(.system(size: 15, weight: .medium)) }
                        .buttonStyle(.plain)
                }
            }
            if let x = hit.impact {
                Text(x.words).font(.system(size: 16)).fixedSize(horizontal: false, vertical: true)
                if x.running, let s = box.stamped(item) { MktQuiet(text: "The day still runs, " + s + ".") }
                if !x.sure { MktQuiet(text: "The hour of this news is not known, so the day may be one off.") }
            }
            MktQuiet(text: MktImpact.note)
        }
    }
    @ViewBuilder private var chart: some View {
        if line.count > 2 {
            MktCard {
                HStack {
                    if let n = at, line.indices.contains(n) {
                        Text(MktWhen.day(line[n].day, item.market)); Spacer(); Text(MktSay.price(line[n].close, item.market)).monospacedDigit()
                    } else { Text("The dashed line is the day"); Spacer() }
                }
                .font(.system(size: 13)).foregroundStyle(.secondary).padding(.vertical, 4)
                MktChart(values: line.map(\.close), split: split, color: .primary, under: Color(.secondarySystemBackground), fill: false, inScroll: true, at: $at)
                    .frame(height: 150).padding(.bottom, 6)
            }
        } else if daily.busy {
            ProgressView().frame(maxWidth: .infinity).frame(height: 120)
        } else if let w = daily.why { MktQuiet(text: w) }
    }

    private func numbers(_ x: MktImpact) -> [MktLines.Line] {
        var out: [MktLines.Line] = []
        let span = "\(MktSay.price(x.before, item.market)) to \(MktSay.price(x.close, item.market))"
        out.append(MktLines.Line(name: "Move", value: MktSay.change(x.move), sub: span, info: MktImpactWhy.move))
        out.append(MktLines.Line(name: lead.name, value: x.index.map { MktSay.change($0) } ?? "Not known", info: MktImpactWhy.index))
        out.append(MktLines.Line(name: "Left over", value: x.index == nil ? "Not known" : MktSay.change(x.left), sub: x.beta.map { "It usually moves \(String(format: "%.1f", $0)) times the index" }, info: MktImpactWhy.left))
        let usual = x.ordinary.map { "One is \(String(format: "%.1f", $0))% for this share" }
        out.append(MktLines.Line(name: "Ordinary days", value: x.days.map { String(format: "%.1f", abs($0)) } ?? "Too few days before", sub: usual, info: MktImpactWhy.days))
        out.append(MktLines.Line(name: "Volume", value: x.volume.map { String(format: "%.1f× usual", $0) } ?? (x.running ? "When the day is over" : "Not known"), info: MktImpactWhy.volume))
        return out
    }
    private func later(_ x: MktImpact) -> [MktLines.Line] {
        var out: [MktLines.Line] = []
        for k in MktImpact.later {
            let v = x.after[k], sub = x.wentOn(k).map { $0 ? "Went on the same way" : "Did not go on" }
            out.append(MktLines.Line(name: k == 1 ? "1 trading day later" : "\(k) trading days later", value: v.map { MktSay.change($0) } ?? "Not there yet", sub: sub, info: k == 1 ? MktImpactWhy.after : nil))
        }
        return out
    }
    @ViewBuilder private var earlier: some View {
        if let p = past, p.count > 0 {
            MktLines(history(p))
            if !p.enough { MktQuiet(text: "Only \(p.count) earlier \(p.count == 1 ? "day" : "days") found. That is too few to say much.") }
        } else if !looked {
            ProgressView().frame(maxWidth: .infinity).padding(.vertical, 12)
        } else if item.market == .india, !box.settings.sample {
            MktQuiet(text: "Earlier results days come from the US regulator, so they are only known for US companies.")
        } else {
            MktQuiet(text: "No earlier results days with prices were found.")
        }
    }
    private func history(_ p: MktPast) -> [MktLines.Line] {
        var out: [MktLines.Line] = []
        out.append(MktLines.Line(name: "Days looked at", value: "\(p.count)", info: MktImpactWhy.past))
        if let v = p.typical { out.append(MktLines.Line(name: "Typical size", value: String(format: "%.1f%%", v), sub: "Up or down")) }
        if let v = p.average { out.append(MktLines.Line(name: "Average move", value: MktSay.change(v))) }
        out.append(MktLines.Line(name: "Went up", value: MktPast.share((yes: p.up, of: p.count))))
        out.append(MktLines.Line(name: "Same way after 5 days", value: MktPast.share(p.on5)))
        out.append(MktLines.Line(name: "Same way after 20 days", value: MktPast.share(p.on20)))
        return out
    }

    private static let shot = ProcessInfo.processInfo.environment["MOO_SHOT"] != nil
    private var actions: some View {
        VStack(alignment: .leading, spacing: 10) {
            MktCard {
                Button { Haptic.tap(); tryIt() } label: { act("Try with dummy money", "Opens the rule \"Big news days\" for this share, to change and test", "arrow.triangle.2.circlepath") }.buttonStyle(.plain)
                if !box.settings.sample || Self.shot, let x = hit.impact, let hi = x.high, let lo = x.low {
                    Divider()
                    Menu {
                        Button("Over that day's high, \(MktSay.price(hi, item.market))") { alert(true, hi) }
                        Button("Under that day's low, \(MktSay.price(lo, item.market))") { alert(false, lo) }
                    } label: { act("Set a price alert", "At that day's high or low", "bell") }
                    .buttonStyle(.plain)
                }
                Divider()
                NavigationLink { MarketsDetail(item: item) } label: { act("Open the share", "Price, news and numbers", "chart.xyaxis.line") }.buttonStyle(.plain)
            }
            if let said { MktQuiet(text: said, icon: "checkmark") }
            MktQuiet(text: "Dummy money only. The rule follows prices, not headlines, and going along after big news may not beat simply holding.")
        }
    }
    private func act(_ name: String, _ sub: String, _ icon: String) -> some View {
        HStack(spacing: 12) {
            Image(systemName: icon).font(.system(size: 17)).frame(width: 26)
            VStack(alignment: .leading, spacing: 2) {
                Text(name).font(.system(size: 16, weight: .medium))
                Text(sub).font(.system(size: 13)).foregroundStyle(.secondary).multilineTextAlignment(.leading)
            }
            Spacer(minLength: 6)
            Image(systemName: "chevron.right").font(.system(size: 12, weight: .semibold)).foregroundStyle(.secondary)
        }
        .padding(.vertical, 10).contentShape(Rectangle())
    }
    private func tryIt() {
        if let p = box.settings.plans.first(where: { $0.start == "bignews" && $0.rule.market == item.market && $0.rule.symbols == [item.symbol] }) { made = p.id; return }
        guard let s = MktStart.named("bignews") else { return }
        var r = s.rule(item.market)
        r.symbols = [item.symbol]; r.name = "Big news days, \(item.name)"
        let p = MktPlan(id: UUID().uuidString, start: "bignews", rule: r, now: Markets.now)
        box.put(p)
        made = p.id
    }
    private func alert(_ over: Bool, _ v: Double) {
        Haptic.tap()
        let new = MktAlert(item: item, over: over, value: v)
        if !box.settings.alerts.contains(where: { $0.item.id == item.id && $0.over == over && $0.value == v && $0.rang == nil }) { box.settings.alerts.insert(new, at: 0) }
        said = "Alert set: \(new.says)"
        #if canImport(UserNotifications)
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound]) { _, _ in }
        #endif
    }

    private func load() async {
        await daily.load([item, lead])
        defer { looked = true }
        guard let x = hit.impact, let bars = daily.bars[item.id] else { return }
        let index = daily.bars[lead.id] ?? [], i = item, m = item.market, now = Markets.now
        var c = MktSums.closes(bars, m).filter { $0.day <= x.day || !x.running }
        if x.running, c.last?.day != x.day { c.append(MktClose(day: x.day, close: x.close)) }
        if let n = c.firstIndex(where: { $0.day == x.day }) {
            let from = max(0, n - 40)
            line = Array(c[from..<min(c.count, n + 22)]); split = n - from
        }
        var days: [String] = []
        if box.settings.sample {
            if let b = try? await box.books(i) { days = (Array(b.quarters.values) + Array(b.years.values)).flatMap { $0 }.compactMap(\.filed) }
        } else if m == .us, let co = MktCompanies.find(.us, i.symbol), let cik = co.cik, let d = try? await MktNet.shared.get(MktReports.papers(cik)) {
            days = MktReports.submissions(d, co, most: 2000).filter { $0.title.hasSuffix(": results") }.map { Self.first($0, i) }
        }
        let all = Set(days).sorted()
        past = await Task.detached(priority: .userInitiated) { () -> MktPast in
            var seen = Set<String>(), got: [MktImpact] = []
            for k in all { if let y = MktImpact.around(k, m, bars: bars, index: index, now: now), y.day < x.day, seen.insert(y.day).inserted { got.append(y) } }
            return MktPast.of(got)
        }.value
    }
    private static func first(_ n: MktNews, _ i: MktItem) -> String {
        let day = MktClock.key(n.at, i.market)
        if let f = MktEvent(kind: .results, item: i, title: n.title, source: n.source, link: n.link, at: n.dayOnly ? nil : n.at, day: day).first { return f.day }
        return !n.dayOnly && MktClock.minute(n.at, i.market) >= 960 ? MktClock.key(n.at.addingTimeInterval(86_400), i.market) : day
    }
}

struct MktImpactNotes: Codable {
    var on = false
    var told: [String] = []
    static func read() -> MktImpactNotes { MktDisk.read("impact.json", MktImpactNotes.self) ?? MktImpactNotes() }
    func save() { MktDisk.write("impact.json", self, keep: true) }
}

extension Markets {
    func watchNews() async {
        guard !settings.sample, MktImpactNotes.read().on else { return }
        await refreshNews()
        await refreshReports()
        let now = Markets.now
        let mine = settings.watch.filter { $0.kind == .share && prices($0.market) }
        let known = Dictionary(mine.map { ($0.id, $0) }, uniquingKeysWith: { a, _ in a })
        let events = MktEvents.of(news: news, reports: reports, now: now) { known[$0] }.filter { e in
            guard let end = MktClock.date(e.day, 1439, e.item.market) else { return false }
            return now.timeIntervalSince(end) < 6 * 86_400
        }
        let named = Set(events.map(\.item.id)), shares = Array(mine.filter { named.contains($0.id) }.prefix(12))
        guard !shares.isEmpty else { return }
        await refreshPrices(shares + Set(shares.map(\.market)).map { Markets.main($0) })
        var found: [(event: MktEvent, impact: MktImpact)] = [], leads: [Mkt: [MktBar]] = [:]
        for i in shares {
            guard !Task.isCancelled else { return }
            let lead = Markets.main(i.market)
            if leads[i.market] == nil { leads[i.market] = (try? await days(lead)) ?? [] }
            guard let b = try? await days(i) else { continue }
            let got = await MktHits.work(i, events.filter { $0.item.id == i.id }, sample: false, bars: b, index: leads[i.market] ?? [], now: now, price: today(i, now), indexPrice: today(lead, now))
            for h in got { if let x = h.impact { found.append((event: h.event, impact: x)) } }
        }
        var kept = MktImpactNotes.read()
        guard kept.on else { return }
        let new = MktEvents.tell(found, told: Set(kept.told), now: now)
        guard !new.isEmpty else { return }
        kept.told = Array((kept.told + new.map(\.key)).suffix(300))
        kept.save()
        #if canImport(UserNotifications)
        for n in new {
            let c = UNMutableNotificationContent()
            c.title = "\(n.event.item.name): a really big move"
            c.body = "\(n.impact.words) In the news: \(n.event.title) (\(n.event.source))"
            c.sound = .default
            c.userInfo = ["open": "money/markets"]
            try? await UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: "markets.news.\(n.key)", content: c, trigger: nil))
        }
        #endif
    }
}
