import SwiftUI

struct MktStrip: View {
    var dark = true
    let open: () -> Void
    @ObservedObject private var box = Markets.shared
    @State private var lines: [String: [Double]] = [:]
    @State private var chart: MktItem?

    private var shown: [MktItem] { Mkt.allCases.filter { box.prices($0) }.map { Markets.main($0) } }
    private var quiet: Color { dark ? MktInk.quiet : .secondary }

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Button { Haptic.tap(); open() } label: {
                HStack(spacing: 6) {
                    Text("Markets").font(.system(size: 16, weight: .semibold))
                    Text(note).font(.system(size: 14)).foregroundStyle(quiet).lineLimit(1).minimumScaleFactor(0.8)
                    Spacer(minLength: 8)
                    Text("Open").font(.system(size: 16, weight: .semibold))
                    Image(systemName: "chevron.right").font(.system(size: 13, weight: .semibold))
                }
                .frame(minHeight: 44).contentShape(Rectangle())
            }
            .buttonStyle(PressStyle())
            .accessibilityLabel("Open Markets. \(note)")
            if !shown.isEmpty {
                HStack(spacing: 10) { ForEach(shown) { i in tile(i) } }
            }
        }
        .foregroundStyle(dark ? Color.white : Color.primary)
        .task(id: "\(box.settings.sample)\(box.hasKey.count)") { await load() }
        .fullScreenCover(item: $chart) { i in
            MktChartView(item: i, span: span(i), alone: true).environment(\.topKind, .opened).v2HealthDigits()
        }
    }

    private var note: String {
        if shown.isEmpty { return "India and US prices" }
        if box.settings.sample { return "Sample prices" }
        let on = Mkt.allCases.filter { MktWhen.state($0).open }
        return on.isEmpty ? "Both closed" : on.count == Mkt.allCases.count ? "Both open" : "\(on[0].name) open"
    }

    private func tile(_ i: MktItem) -> some View {
        let q = box.quote(i), l = lines[key(i)] ?? [], ink = MktInk.of(q?.percent, top: dark)
        return Button { Haptic.tap(); chart = i } label: {
            VStack(alignment: .leading, spacing: 3) {
                HStack(spacing: 6) {
                    Text(i.name).font(.system(size: 14, weight: .medium)).lineLimit(1).minimumScaleFactor(0.8)
                    Spacer(minLength: 4)
                    if l.count > 2, span(i) == .month { Text("1 month").font(.system(size: 12)).foregroundStyle(quiet) }
                }
                Text(q.map { MktSay.count($0.price, i) } ?? "–").font(.system(size: 20, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.7)
                    .contentTransition(.numericText(value: q?.price ?? 0)).animation(.snappy(duration: 0.25), value: q?.price)
                HStack(alignment: .center, spacing: 8) {
                    Text(q?.percent.map { MktSay.change($0) } ?? "No price yet").font(.system(size: 14, weight: .medium)).monospacedDigit().foregroundStyle(ink).lineLimit(1)
                    Spacer(minLength: 0)
                    if l.count > 2 { MiniLine(values: V2Highlights.thin(l), color: ink, fill: false).frame(width: 58, height: 24).accessibilityHidden(true) }
                }
                .frame(height: 24)
            }
            .padding(.horizontal, 12).padding(.vertical, 11)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(RoundedRectangle(cornerRadius: Skin.r(16), style: .continuous).fill(dark ? AnyShapeStyle(TopBar.button) : AnyShapeStyle(MktInk.soft)))
            .contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
        .accessibilityElement(children: .combine).accessibilityHint("Opens its chart")
    }

    private func span(_ i: MktItem) -> MktSpan { box.spans(i).contains(.day) ? .day : .month }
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
