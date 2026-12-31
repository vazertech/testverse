#if targetEnvironment(simulator)
import SwiftUI

@MainActor
enum MarketsShots {
    private static func chart(_ box: Markets, _ i: MktItem, _ name: String) {
        box.settings.chart = name == "mktchartall" ? MktOver.allCases.map(\.rawValue) : name == "mktcharthand" ? ["Candles", "Volume"] : name == "mktchartwide" ? ["Levels"] : []
        guard let p = MktMade.line(i, .day, MktMade.now).last?.close else { return }
        box.settings.alerts = [MktAlert(item: i, over: false, value: MktPlot.fit(p * 0.994, i)), MktAlert(item: i, over: true, value: MktPlot.fit(p * 1.05, i))]
    }
    static func view(_ name: String) -> AnyView {
        let box = Markets.shared
        var s = MktSettings()
        s.sample = true
        s.look = name.hasPrefix("mktboard") ? .board : .list
        s.plans = plans()
        box.settings = s
        if name != "mktkeycard" { box.sample(true) }
        MktFoldShot.move = name.hasSuffix("half") ? "half" : name.hasSuffix("small") ? "small" : name.hasSuffix("letgo") ? "let go" : nil
        let nifty = MktCompanies.start[0]
        let company = MktCompanies.item(MktCompanies.india[0])
        let few = MktCompanies.india.prefix(4).map(MktCompanies.item)
        func tool(_ t: MktTool, _ i: [MktItem] = []) -> AnyView { nav(MktToolPage(tool: t, items: i)) }
        func nav<V: View>(_ v: V) -> AnyView { AnyView(NavigationStack { v }.task { await run() }) }
        func low<V: View>(_ v: V) -> AnyView { AnyView(NavigationStack { v }.defaultScrollAnchor(.bottom).task { await run() }) }
        func mid<V: View>(_ v: V) -> AnyView { AnyView(NavigationStack { v }.defaultScrollAnchor(.center).task { await run() }) }
        switch name {
        case "mktlistmid", "mktboardmid": return mid(MarketsHome())
        case "mktstockmid": return mid(MarketsDetail(item: company))
        case "mktipomid": return mid(MktIPOPage(id: "india:sample-sample-foods"))
        case "mktinsight": return nav(MktInsightShot(item: company))
        case "mktinsightindex": return nav(MktInsightShot(item: nifty))
        case "mktrated": return AnyView(MktRatedShot(item: company))
        case "mktratings": return nav(MktRatingsPage(.funds, .us))
        case "mktratingsshares": return nav(MktRatingsPage(.shares, .india).task { MktRatings.shared.rate(MktCompanies.india.prefix(9).map(MktCompanies.item)) })
        case "mktratingsissues": return nav(MktRatingsPage(.issues, .india))
        case "mktdeep": return nav(MktDeepPage(subject: .of(company)))
        case "mktdeeplow": return low(MktDeepPage(subject: MktDeepSubject(id: "india:sample-sample-foods", kind: .issue, name: "Sample Foods", symbol: nil, market: .india)))
        case "mktlist", "mktboard": return nav(MarketsHome())
        case "mktlistlow", "mktboardlow": return low(MarketsHome())
        case "mktstock", "mktstockhalf", "mktstocksmall", "mktstockletgo": return nav(MarketsDetail(item: company))
        case "mktchart", "mktchartalert", "mktchartwide", "mktcharthand", "mktchartall":
            chart(box, company, name)
            return AnyView(MktChartView(item: company, span: name == "mktchartall" ? .year : name == "mktcharthand" ? .month : .day,
                                        shot: name == "mktchartalert" ? "alert" : name == "mktchartwide" ? "wide" : name == "mktcharthand" ? "read" : "plain").task { await run() })
        case "mktstocklow": return low(MarketsDetail(item: company))
        case "mktindex": return nav(MarketsDetail(item: nifty))
        case "mktchain":
            let e = MktMade.expiries(nifty, Markets.now)
            return nav(MktChainPage(item: nifty, dates: e.days, lot: e.lot))
        case "mktnews": return nav(MarketsNewsPage())
        case "mktrates", "mktratessmall": return nav(MarketsRates())
        case "mktresults": return nav(MarketsReportsPage())
        case "mktipos": return nav(MarketsIPOs(.issues))
        case "mktiponews": return nav(MarketsIPOs(.news))
        case "mktiposcores": return nav(MarketsIPOs(.scores))
        case "mktipo": return nav(MktIPOPage(id: "india:sample-sample-foods"))
        case "mktipolow": return low(MktIPOPage(id: "india:sample-sample-foods"))
        case "mktpaper": return nav(MarketsPaper(.mine))
        case "mktready": return nav(MarketsPaper(.ready))
        case "mktcosts": return nav(MarketsPaper(.costs))
        case "mktplan", "mktplansmall": return nav(MktPlanPage(id: "shot-trend"))
        case "mktplanlow": return low(MktPlanPage(id: "shot-trend"))
        case "mktrule": return AnyView(MktRuleEditor(id: "shot-trend"))
        case "mktkeys": return nav(MarketsKeysPage())
        case "mktkey": return nav(MktSourcePage(source: .upstox))
        case "mktstory", "mktstory2", "mktstory3":
            let at = name == "mktstory" ? 0 : name == "mktstory2" ? 2 : 4
            guard let story = MarketsStory.make(box) else { return AnyView(Text("No story")) }
            return AnyView(StoryView(open: StoryOpen(stories: [story], at: 0, start: min(at, story.slides.count - 1))))
        case "mkttools": return nav(MktToolsPage())
        case "mktcompare": return tool(.compare, few)
        case "mktpast": return tool(.past, [company])
        case "mktswing", "mktswingsmall": return tool(.swings, [company])
        case "mktbeta": return tool(.beta, [company])
        case "mktmonths": return tool(.months, [company])
        case "mktdrops": return tool(.drops, [company])
        case "mktaccounts": return tool(.accounts, [company])
        case "mktworth": return tool(.worth, [company])
        case "mktideas": return tool(.ideas, [nifty])
        case "mktcrowd": return tool(.crowd, [nifty])
        case "mktmap": return tool(.map)
        case "mktmovers": return tool(.movers)
        case "mktscreen": return tool(.screen)
        case "mkttogether": return tool(.together, few)
        case "mktcalendar": return tool(.calendar)
        case "mktimpact": return tool(.impact)
        case "mktimpactday": return nav(MktImpactShot())
        case "mktimpactlow": return low(MktImpactShot())
        case "mktcurve": return tool(.curve)
        case "mktmoney": return tool(.money)
        case "mktbond": return tool(.bond)
        case "mktmix": return tool(.mix, few)
        case "mktalerts": return tool(.alerts, [company])
        default: return nav(MarketsHome())
        }
    }

    private static func plans() -> [MktPlan] {
        let then = MktMade.now.addingTimeInterval(-70 * 86400)
        func one(_ id: String, _ m: Mkt) -> MktPlan? {
            MktStart.named(id).map { MktPlan(id: "shot-" + id, start: id, rule: $0.rule(m), now: then) }
        }
        return [one("trend", .india), one("dip", .us), one("coin", .india)].compactMap { $0 }
    }
    private static func run() async {
        for p in Markets.shared.settings.plans { await Markets.shared.run(p) }
    }
}

private struct MktImpactShot: View {
    @StateObject private var list = MktHits()
    @State private var hit: MktHit?
    var body: some View {
        Group { if let hit { MktImpactDay(hit: hit) } else { ProgressView() } }
            .task {
                var some: [MktItem] = []
                for m in Mkt.allCases { some += MktCompanies.of(m).prefix(12).map { MktCompanies.item($0) } }
                await list.load(some)
                hit = list.hits.max { abs($0.impact?.days ?? 0) < abs($1.impact?.days ?? 0) }
            }
    }
}
private struct MktRatedShot: View {
    let item: MktItem
    @StateObject private var keep = MktInsightKeeper()
    var body: some View {
        Group { if let r = keep.insight?.rating { MktRatingSheet(rating: r, name: item.name) } else { ProgressView() } }.task { await keep.load(item) }
    }
}
private struct MktInsightShot: View {
    let item: MktItem
    @StateObject private var keep = MktInsightKeeper()
    var body: some View {
        MktPage(title: item.symbol, top: { EmptyView() }, sheet: { MktInsightBlock(insight: keep.insight, busy: keep.busy, gaps: keep.gaps, name: item.name) })
            .task { await keep.load(item) }
    }
}
#endif
