import SwiftUI

struct V2MarketsSection: View {
    let open: () -> Void
    @ObservedObject private var box = Markets.shared
    @State private var lines: [String: [Double]] = [:]

    private var shown: [MktItem] { Mkt.allCases.filter { box.prices($0) }.map { Markets.main($0) } }

    var body: some View {
        V2Section("Markets", count: box.settings.sample ? "Sample" : "", link: shown.isEmpty ? "" : "Open", go: open) {
            if shown.isEmpty {
                V2Row("India and US prices", sub: "News, new issues and paper money", lead: .icon("chart.line.uptrend.xyaxis"), last: true, action: open)
            } else {
                V2Tiles(columns: 2, height: 168, tiles: shown.map(tile))
            }
        }
        .task(id: "\(box.settings.sample)\(box.hasKey.count)") { await load() }
    }

    private func tile(_ i: MktItem) -> V2Tiles.Tile {
        let q = box.quote(i)
        var t = V2Tiles.Tile(label: i.name, value: q.map { MktSay.count($0.price, i) } ?? "–")
        t.sub = q?.percent.map { "\(MktSay.change($0)) today" } ?? "No price yet"
        if let l = lines[i.id], l.count > 2 { t.art = .line(V2Highlights.thin(l)) }
        t.open = open
        return t
    }

    private func load() async {
        box.look()
        let now = shown
        guard !now.isEmpty else { return }
        await box.refreshPrices(now)
        for i in now where lines[i.id] == nil {
            if Task.isCancelled { return }
            if let b = try? await box.line(i, .day), b.count > 2 { lines[i.id] = b.map(\.close) }
        }
    }
}
