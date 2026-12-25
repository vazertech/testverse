import SwiftUI

struct MktBigChart: View {
    let item: MktItem
    let span: MktSpan
    let bars: [MktBar]
    let base: Double?
    let part: Double
    let color: Color
    let candles: Bool
    let volume: Bool
    let traces: [MktTrace]
    let levels: [MktLevel]
    let alerts: [MktAlert]
    let now: Double?
    @Binding var draft: MktDraft?
    @Binding var at: Int?
    let pick: (MktAlert) -> Void
    let fresh: (Double) -> Void
    @State private var hold: Hold?
    @State private var frozen: MktPlot.Scale?
    @State private var shift = 0.0
    @State private var buzz = 0

    private enum Hold { case read, alert, axis, none }
    private static let axis: CGFloat = 68, foot: CGFloat = 22

    private func scale(_ h: CGFloat) -> MktPlot.Scale {
        if let frozen { return frozen }
        let lows = candles ? bars.map(\.low) : bars.map(\.close), highs = candles ? bars.map(\.high) : bars.map(\.close)
        var also: [Double] = levels.map(\.value) + alerts.map(\.value)
        if let base { also.append(base) }
        if let d = draft { also.append(d.value) }
        for t in traces { let v = t.values.compactMap { $0 }; if let a = v.min(), let b = v.max() { also += [a, b] } }
        return MktPlot.scale(lows, highs, also: also, height: h, head: 16, foot: volume ? h * 0.2 + 8 : 16)
    }
    private func says(_ v: Double) -> String { item.kind == .index ? MktSay.count(v, item) : MktSay.loose(v, item.market) }

    var body: some View {
        GeometryReader { g in
            let w = max(g.size.width - Self.axis, 1), h = max(g.size.height - Self.foot, 1)
            let s = scale(h), size = MktBigChart.width(bars.count, w * part)
            let row = MktPlot.Row(count: bars.count, width: w * part, pad: candles ? size / 2 + 2 : 0)
            let here = at == nil ? now.flatMap { s.shows($0) ? $0 : nil } : nil, told = alerts.filter { s.shows($0.value) }
            let spots = MktPlot.apart((here.map { [s.y($0)] } ?? []) + told.map { s.y($0.value) }, fixed: here == nil ? nil : 0, gap: 23)
            ZStack(alignment: .topLeading) {
                MktBigPaint(item: item, span: span, bars: bars, base: base, color: color, candles: candles, volume: volume, traces: traces, levels: levels,
                              scale: s, row: row, width: w, taken: spots + (draft.map { [s.y($0.value)] } ?? []))
                    .equatable()
                ForEach(Array(told.enumerated()), id: \.element.id) { n, a in
                    rule(s.y(a.value), w, Color.primary.opacity(0.55), dash: [6, 4])
                    tag(says(a.value), y: spots[n + (here == nil ? 0 : 1)], w: w, ink: .primary, ground: Self.grey, icon: "bell.fill")
                }
                if let here { tag(says(here), y: spots[0], w: w, ink: Color(.systemBackground), ground: color == .secondary ? Color.primary : color) }
                if let i = at, bars.indices.contains(i) { finger(i, s, row, w, h) }
                if let d = draft { moving(d, s, w) }
            }
            .frame(width: g.size.width, height: g.size.height, alignment: .topLeading)
            .contentShape(Rectangle())
            .gesture(DragGesture(minimumDistance: 0)
                .onChanged { move($0, s, row, w) }
                .onEnded { end($0, s) })
        }
        .accessibilityElement()
        .accessibilityLabel("Chart of \(item.name), \(span.says)")
        .accessibilityValue(now.map { says($0) } ?? "")
    }
    private static let grey = Color(uiColor: UIColor { $0.userInterfaceStyle == .dark ? UIColor(white: 0.22, alpha: 1) : UIColor(white: 0.90, alpha: 1) })
    static func width(_ n: Int, _ w: Double) -> Double { let k = Double(max(min(n, most(w)), 1)); return max(w / k * 0.7, 1) }
    static func most(_ w: Double) -> Int { max(Int(w / 5), 8) }

    private func rule(_ y: Double, _ w: CGFloat, _ c: Color, dash: [CGFloat] = [], thick: CGFloat = 1) -> some View {
        Path { p in p.move(to: CGPoint(x: 0, y: y)); p.addLine(to: CGPoint(x: w, y: y)) }.stroke(c, style: StrokeStyle(lineWidth: thick, dash: dash))
    }
    private func tag(_ t: String, y: Double, w: CGFloat, ink: Color, ground: Color, icon: String? = nil) -> some View {
        HStack(spacing: 3) {
            if let icon { Image(systemName: icon).font(.system(size: 8)) }
            Text(t).font(.system(size: 12, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.7)
        }
        .foregroundStyle(ink).padding(.horizontal, 6).frame(width: Self.axis - 6, height: 22).background(Pill().fill(ground))
        .position(x: w + Self.axis / 2, y: y)
        .allowsHitTesting(false)
    }
    @ViewBuilder private func finger(_ i: Int, _ s: MktPlot.Scale, _ row: MktPlot.Row, _ w: CGFloat, _ h: CGFloat) -> some View {
        let x = row.x(i), v = bars[i].close
        Path { p in p.move(to: CGPoint(x: x, y: 0)); p.addLine(to: CGPoint(x: x, y: h)) }.stroke(Color.primary.opacity(0.35), lineWidth: 1)
        rule(s.y(v), w, Color.primary.opacity(0.35), dash: [2, 3])
        Circle().fill(color).frame(width: 10, height: 10).overlay(Circle().stroke(Paper.page, lineWidth: 2)).position(x: x, y: s.y(v))
        tag(says(v), y: s.y(v), w: w, ink: Color(.systemBackground), ground: .primary)
    }
    @ViewBuilder private func moving(_ d: MktDraft, _ s: MktPlot.Scale, _ w: CGFloat) -> some View {
        let y = min(max(s.y(d.value), 11), s.height - 11)
        rule(y, w, .primary, thick: 1.5)
        Image(systemName: "arrow.up.and.down").font(.system(size: 13, weight: .semibold)).foregroundStyle(Color(.systemBackground))
            .frame(width: 34, height: 34).background(Circle().fill(Color.primary))
            .position(x: 28, y: y).allowsHitTesting(false)
        tag(says(d.value), y: y, w: w, ink: Color(.systemBackground), ground: .primary, icon: "bell.fill")
    }

    private func move(_ v: DragGesture.Value, _ s: MktPlot.Scale, _ row: MktPlot.Row, _ w: CGFloat) {
        if hold == nil {
            let y = v.startLocation.y, side = v.startLocation.x > w - 6
            if let d = draft, MktPlot.grab(y, [min(max(s.y(d.value), 11), s.height - 11)], within: 26) != nil {
                hold = .alert; shift = y - s.y(d.value); frozen = s
            } else if side, let n = MktPlot.grab(y, alerts.map { s.y($0.value) }, within: 16) {
                hold = .alert; shift = y - s.y(alerts[n].value); frozen = s
                pick(alerts[n])
            } else {
                hold = side ? .axis : .read
            }
            if hold == .alert { Haptic.bump() }
        }
        switch hold {
        case .read:
            let i = row.index(v.location.x)
            if at != i { at = i }
            let b = i * 28 / max(bars.count, 1)
            if b != buzz { buzz = b; Haptic.tap() }
        case .alert:
            guard abs(v.translation.height) > 2, let d = draft else { return }
            let to = MktPlot.fit(MktPlot.snap(s.value(v.location.y - shift), MktPlot.grain(item, s)), item)
            guard to != d.value else { return }
            draft?.value = to
            let b = Int(v.location.y / 12)
            if b != buzz { buzz = b; Haptic.tap() }
        default: break
        }
    }
    private func end(_ v: DragGesture.Value, _ s: MktPlot.Scale) {
        if hold == .axis, abs(v.translation.height) < 10, abs(v.translation.width) < 10 {
            fresh(MktPlot.snap(s.value(v.location.y), MktPlot.grain(item, s)))
        }
        at = nil; hold = nil; buzz = 0
        withAnimation(.snappy(duration: 0.3)) { frozen = nil }
    }
}

private struct MktBigPaint: View, Equatable {
    let item: MktItem
    let span: MktSpan
    let bars: [MktBar]
    let base: Double?
    let color: Color
    let candles: Bool
    let volume: Bool
    let traces: [MktTrace]
    let levels: [MktLevel]
    let scale: MktPlot.Scale
    let row: MktPlot.Row
    let width: CGFloat
    let taken: [Double]

    private func says(_ v: Double) -> String { item.kind == .index ? MktSay.count(v, item) : MktSay.loose(v, item.market) }

    var body: some View {
        Canvas { c, size in
            guard bars.count > 1 else { return }
            grid(&c)
            times(&c)
            if volume { trades(&c) }
            if let base, scale.shows(base) { across(&c, base, .secondary, [3, 4]) }
            let seen = levels.filter { scale.shows($0.value) }, names = MktPlot.names(seen.map { scale.y($0.value) })
            for (l, name) in zip(seen, names) {
                across(&c, l.value, Color.primary.opacity(0.35), [1, 3])
                guard let name else { continue }
                c.draw(Text(l.name).font(.system(size: 11, weight: .medium)).foregroundStyle(.secondary), at: CGPoint(x: 8, y: name), anchor: .bottomLeading)
            }
            if candles { sticks(&c) } else { line(&c) }
            for t in traces { trace(&c, t) }
        }
    }

    private func across(_ c: inout GraphicsContext, _ v: Double, _ ink: Color, _ dash: [CGFloat]) {
        var p = Path()
        p.move(to: CGPoint(x: 0, y: scale.y(v))); p.addLine(to: CGPoint(x: width, y: scale.y(v)))
        c.stroke(p, with: .color(ink), style: StrokeStyle(lineWidth: 1, dash: dash))
    }
    private func grid(_ c: inout GraphicsContext) {
        for v in MktPlot.steps(scale.lo, scale.hi, most: max(3, Int(scale.height / 70))) {
            across(&c, v, Color.primary.opacity(0.07), [])
            guard !taken.contains(where: { abs($0 - scale.y(v)) < 19 }) else { continue }
            c.draw(Text(says(v)).font(.system(size: 12)).monospacedDigit().foregroundStyle(.secondary), at: CGPoint(x: width + 9, y: scale.y(v)), anchor: .leading)
        }
    }
    private func times(_ c: inout GraphicsContext) {
        var cal = Calendar(identifier: .gregorian)
        cal.timeZone = span.daily ? (TimeZone(identifier: item.market == .india ? "Asia/Kolkata" : "America/New_York") ?? .current) : MktWhen.zone
        let form: String = switch span { case .day: "HH:mm"; case .week: "EEE"; case .month: "d MMM"; case .year: "MMM"; case .five, .all: "yyyy" }
        for i in MktPlot.marks(bars, span, cal, most: max(3, Int(width / 72))) {
            let x = row.x(i)
            guard x > 18, x < width - 18 else { continue }
            var p = Path()
            p.move(to: CGPoint(x: x, y: 0)); p.addLine(to: CGPoint(x: x, y: scale.height))
            c.stroke(p, with: .color(Color.primary.opacity(0.05)), lineWidth: 1)
            c.draw(Text(MktWhen.show(bars[i].start, form)).font(.system(size: 12)).monospacedDigit().foregroundStyle(.secondary), at: CGPoint(x: x, y: scale.height + 12), anchor: .center)
        }
    }
    private func trades(_ c: inout GraphicsContext) {
        let all = MktPlot.candles(bars, most: MktBigChart.most(row.width)), top = all.map(\.bar.volume).max() ?? 0
        guard top > 0 else { return }
        let wide = MktBigChart.width(bars.count, row.width), room = scale.height * 0.17
        for k in all {
            let h = max(room * k.bar.volume / top, 0.5), x = (row.x(k.from) + row.x(k.to)) / 2
            c.fill(Path(CGRect(x: x - wide / 2, y: scale.height - h, width: wide, height: h)), with: .color(Color.primary.opacity(0.18)))
        }
    }
    private func sticks(_ c: inout GraphicsContext) {
        let wide = MktBigChart.width(bars.count, row.width)
        for k in MktPlot.candles(bars, most: MktBigChart.most(row.width)) {
            let b = k.bar, x = (row.x(k.from) + row.x(k.to)) / 2
            let ink = GraphicsContext.Shading.color(b.close >= b.open ? MktInk.up : MktInk.down)
            var p = Path()
            p.move(to: CGPoint(x: x, y: scale.y(b.high))); p.addLine(to: CGPoint(x: x, y: scale.y(b.low)))
            c.stroke(p, with: ink, lineWidth: 1)
            let top = scale.y(max(b.open, b.close)), low = scale.y(min(b.open, b.close))
            c.fill(Path(roundedRect: CGRect(x: x - wide / 2, y: top, width: wide, height: max(low - top, 1)), cornerRadius: min(wide / 4, 1.5)), with: ink)
        }
    }
    private func path(_ v: [Double?]) -> Path {
        var p = Path(), on = false
        let by = max(1, v.count / 600)
        for i in v.indices where i % by == 0 || i == v.count - 1 {
            guard let a = v[i] else { on = false; continue }
            let q = CGPoint(x: row.x(i), y: scale.y(a))
            if on { p.addLine(to: q) } else { p.move(to: q); on = true }
        }
        return p
    }
    private func line(_ c: inout GraphicsContext) {
        let p = path(bars.map(\.close))
        var under = p
        under.addLine(to: CGPoint(x: row.x(bars.count - 1), y: scale.height)); under.addLine(to: CGPoint(x: row.x(0), y: scale.height)); under.closeSubpath()
        c.fill(under, with: .linearGradient(Gradient(colors: [color.opacity(0.16), color.opacity(0)]), startPoint: .zero, endPoint: CGPoint(x: 0, y: scale.height)))
        c.stroke(p, with: .color(color), style: StrokeStyle(lineWidth: 2, lineCap: .round, lineJoin: .round))
    }
    private func trace(_ c: inout GraphicsContext, _ t: MktTrace) {
        var clip = c
        clip.clip(to: Path(CGRect(x: 0, y: 0, width: width, height: scale.height)))
        clip.stroke(path(t.values), with: .color(t.color), style: StrokeStyle(lineWidth: 1.5, lineJoin: .round, dash: t.dash))
    }
}
