import SwiftUI

struct V2MarketsSection: View {
    let open: () -> Void
    @ObservedObject private var box = Markets.shared
    @State private var lines: [String: [Double]] = [:]
    @State private var chart: MktItem?

    private var shown: [MktItem] { Mkt.allCases.filter { box.prices($0) }.map { Markets.main($0) } }

    var body: some View {
        V2Section("Markets", count: box.settings.sample ? "Sample" : "", link: shown.isEmpty ? "" : "Open", go: open) {
            if shown.isEmpty {
                V2Row("India and US prices", sub: "News, new issues and paper money", lead: .icon("chart.line.uptrend.xyaxis"), last: true, action: open)
            } else {
                V2Tiles(columns: min(2, shown.count), height: 168, tiles: shown.map(tile))
            }
        }
        .task(id: "\(box.settings.sample)\(box.hasKey.count)") { await load() }
        .fullScreenCover(item: $chart) { i in
            MktChartView(item: i, span: span(i), alone: true).environment(\.topKind, .opened).v2HealthDigits()
        }
    }

    private func span(_ i: MktItem) -> MktSpan { box.spans(i).contains(.day) ? .day : .month }

    private func tile(_ i: MktItem) -> V2Tiles.Tile {
        let q = box.quote(i)
        var t = V2Tiles.Tile(label: i.name, value: q.map { MktSay.count($0.price, i) } ?? "–")
        t.sub = q?.percent.map { "\(MktSay.change($0)) today" } ?? "No price yet"
        if let l = lines[key(i)], l.count > 2 {
            t.art = .line(V2Highlights.thin(l))
            if span(i) == .month { t.sub += ". Line: 1 month" }
        }
        t.open = { chart = i }
        return t
    }

    private func key(_ i: MktItem) -> String { "\(i.id) \(span(i).rawValue)" }

    private func load() async {
        box.look()
        let now = shown
        guard !now.isEmpty else { return }
        await box.refreshPrices(now)
        for i in now where lines[key(i)] == nil {
            if Task.isCancelled { return }
            let k = key(i)
            if let b = try? await box.line(i, span(i)), b.count > 2 { lines[k] = b.map(\.close) }
        }
    }
}
