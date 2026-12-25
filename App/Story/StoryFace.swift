import SwiftUI

struct StoryCount: View, Animatable {
    var number: Tale.Number
    var t: Double
    var animatableData: Double { get { t } set { t = newValue } }
    var body: some View { Text(number.say(t >= 1 ? number.value : StoryMath.mix(number.from, number.value, t))) }
}

struct StoryStrip: View {
    let tale: Tale
    let at: Int
    let of: Int
    let fit: StoryFit
    @ObservedObject var state: StoryPaneState
    var close: () -> Void
    var down: () -> Void
    var share: () -> Void
    var mute: () -> Void
    @State private var count = 0.0
    @Environment(\.accessibilityReduceMotion) private var calm

    private var p: Double { state.pull }
    private var top: Double { state.hold || state.still ? 0 : 1 - StoryMath.part(p, 0.08, 0.32) }
    private var bar: Double { StoryMath.part(p, 0.72, 0.96) }
    private var fly: Double { StoryMath.ease(StoryMath.part(p, 0.12, 0.98)) }

    var body: some View {
        ZStack(alignment: .topLeading) {
            StoryInk.red.frame(width: fit.w, height: fit.slim)
            segments.padding(.horizontal, 14).offset(y: fit.top).opacity(top)
            title
            if case .number(let n) = tale.head { number(n) }
            buttons
        }
        .frame(width: fit.w, height: fit.red, alignment: .topLeading)
        .foregroundStyle(.white)
        .onChange(of: state.live, initial: true) { _, on in
            if !on { count = 0 } else if calm { count = 1 } else { withAnimation(.timingCurve(0.16, 0.9, 0.25, 1, duration: 0.95)) { count = 1 } }
        }
    }

    private var segments: some View {
        HStack(spacing: 4) {
            ForEach(0..<max(of, 1), id: \.self) { i in
                ZStack(alignment: .leading) {
                    Capsule().fill(.white.opacity(0.35))
                    if i < at { Capsule().fill(.white) } else if i == at { StoryTimerFill(clock: state.clock) }
                }
                .frame(height: 3)
            }
        }
        .accessibilityHidden(true)
    }

    private var title: some View {
        let y0 = Double(fit.top) + 31, y1 = Double(fit.top) + 21, x0 = 20.0, x1 = 48.0
        let same = tale.slim == nil
        return ZStack(alignment: .topLeading) {
            HStack(spacing: 8) {
                Text(tale.title).font(.system(size: 17, weight: .medium)).lineLimit(1)
                if tale.sample {
                    Text("Sample").font(.system(size: 13, weight: .medium)).padding(.horizontal, 8).frame(height: 22)
                        .background(.white.opacity(0.22), in: RoundedRectangle(cornerRadius: 7, style: .continuous))
                }
            }
            .frame(width: fit.w - 170, height: 30, alignment: .leading)
            .scaleEffect(same ? StoryMath.mix(1, 1.12, fly) : 1, anchor: .leading)
            .offset(x: same ? StoryMath.mix(x0, x1, fly) : x0, y: (same ? StoryMath.mix(y0, y1, fly) : y0) - 15)
            .opacity(state.still ? 1 : state.hold ? 0 : same ? 1 : top)
            if !same {
                Text(tale.barTitle).font(.system(size: 19, weight: .semibold)).lineLimit(1)
                    .frame(width: fit.w - 48 - 60, height: 30, alignment: .leading)
                    .offset(x: x1, y: y1 - 15).opacity(bar)
            }
            Image(systemName: "chevron.down").font(.system(size: 19, weight: .semibold))
                .frame(width: 44, height: 44).contentShape(Rectangle())
                .offset(x: 4, y: y1 - 22).opacity(bar)
                .accessibilityHidden(true)
        }
        .contentShape(Rectangle())
        .onTapGesture { if p > 0.6 { down() } }
        .accessibilityElement(children: .combine)
        .accessibilityAddTraits(p > 0.6 ? .isButton : .isHeader)
        .accessibilityHint(p > 0.6 ? "Back to the story" : "")
    }

    private func number(_ n: Tale.Number) -> some View {
        let says = n.say(n.value), size = fit.big(says), end = 17 / size
        let s = StoryMath.mix(1, end, fly)
        return StoryNumberFace(tale: tale, number: n, count: count, read: state.read)
            .font(.system(size: size, weight: .semibold)).monospacedDigit().tracking(-size * 0.043)
            .lineLimit(1).fixedSize()
            .scaleEffect(s, anchor: .leading)
            .modifier(StoryFly(t: fly, from: CGPoint(x: 20, y: fit.headY + size * 0.56), right: fit.w - 56, y: fit.top + 21, scale: s))
            .allowsHitTesting(false)
            .accessibilityLabel(says)
    }

    private var buttons: some View {
        let y0 = Double(fit.top) + 31, y1 = Double(fit.top) + 21, y = StoryMath.mix(y0, y1, fly), w = Double(fit.w)
        return ZStack(alignment: .topLeading) {
            if state.voiced {
                button(state.muted ? "speaker.slash.fill" : "speaker.wave.2.fill", state.muted ? "Unmute" : "Mute", mute)
                    .offset(x: w - 142, y: y0 - 22).opacity(top)
            }
            button("square.and.arrow.up", "Share", share)
                .offset(x: StoryMath.mix(w - 98, w - 52, fly), y: y - 23).opacity(state.hold || state.still ? 0 : 1)
            button("xmark", "Close", close)
                .offset(x: w - 54, y: y0 - 22).opacity(top).allowsHitTesting(top > 0.5)
        }
        .animation(.easeOut(duration: 0.16), value: state.hold)
    }
    private func button(_ icon: String, _ name: String, _ act: @escaping () -> Void) -> some View {
        Button(action: act) {
            Image(systemName: icon).font(.system(size: 19, weight: .medium)).frame(width: 44, height: 44).contentShape(Rectangle())
        }
        .buttonStyle(.plain).accessibilityLabel(name)
    }
}

private struct StoryNumberFace: View {
    let tale: Tale
    let number: Tale.Number
    var count: Double
    var read: Double?
    var body: some View {
        if let read, let r = tale.reading(read) { Text(r.big) } else { StoryCount(number: number, t: count) }
    }
}

private struct StoryFly: ViewModifier {
    var t: Double
    var from: CGPoint
    var right: CGFloat
    var y: CGFloat
    var scale: CGFloat
    @State private var wide: CGFloat = 0
    func body(content: Content) -> some View {
        content
            .background(GeometryReader { g in Color.clear.onChange(of: g.size.width, initial: true) { _, w in wide = w } })
            .frame(height: 0)
            .offset(x: StoryMath.mix(from.x, right - wide * scale, t), y: StoryMath.mix(from.y, y, t))
    }
}

private struct StoryTimerFill: View {
    @ObservedObject var clock: StoryClockFace
    var body: some View {
        GeometryReader { g in Capsule().fill(.white).frame(width: g.size.width * StoryMath.clamp(clock.part)) }
    }
}

struct StoryFace: View {
    let tale: Tale
    let fit: StoryFit
    @ObservedObject var state: StoryPaneState
    @State private var draw = 0.0
    @Environment(\.accessibilityReduceMotion) private var calm

    private var p: Double { state.pull }
    private var headSize: CGFloat { if case .number(let n) = tale.head { return fit.big(n.say(n.value)) }; return 0 }
    private var words: String? { if case .words(let w) = tale.head { return w }; return nil }
    private var small: String { state.read.flatMap { tale.reading($0)?.small } ?? tale.small }
    private var wordSize: CGFloat { let n = words?.count ?? 0; return n > 90 ? 30 : n > 62 ? 34 : n > 42 ? 39 : 44 }

    var body: some View {
        ZStack(alignment: .topLeading) {
            VStack(alignment: .leading, spacing: 10) {
                if let words {
                    Text(words).font(.system(size: wordSize, weight: .semibold)).tracking(-wordSize * 0.036)
                        .lineLimit(5).minimumScaleFactor(0.7).fixedSize(horizontal: false, vertical: true)
                }
                if !small.isEmpty {
                    Text(small).font(.system(size: 18)).lineLimit(3).fixedSize(horizontal: false, vertical: true)
                        .contentTransition(.identity)
                }
            }
            .frame(width: fit.w - 40, alignment: .topLeading)
            .modifier(StoryLift(p: p, words: words != nil))
            .offset(x: 20, y: words == nil ? fit.headY + headSize * 1.08 + 10 : fit.headY + 4)
            chart.opacity(1 - StoryMath.part(p, 0.1, 0.5))
            if state.voiced, !state.caption.isEmpty { caption.opacity(1 - StoryMath.part(p, 0.05, 0.3)) }
        }
        .frame(width: fit.w, height: fit.red, alignment: .topLeading)
        .foregroundStyle(.white)
        .onChange(of: state.live, initial: true) { _, on in
            if !on { draw = 0 } else if calm { draw = 1 } else { withAnimation(.timingCurve(0.3, 0.1, 0.2, 1, duration: 1.05).delay(0.08)) { draw = 1 } }
        }
    }

    private var caption: some View {
        Text(state.caption).font(.system(size: 21, weight: .medium)).lineLimit(3)
            .frame(width: fit.w - 40, alignment: .bottomLeading)
            .frame(height: fit.red - 26, alignment: .bottomLeading)
            .offset(x: 20)
            .id(state.caption)
            .transition(calm ? .identity : .asymmetric(insertion: .opacity.combined(with: .offset(y: 6)), removal: .opacity))
            .animation(calm ? nil : .easeOut(duration: 0.18), value: state.caption)
            .accessibilityHidden(true)
    }

    @ViewBuilder private var chart: some View {
        switch tale.drawing {
        case .none: EmptyView()
        case .line(let l):
            StoryLineDrawing(line: l, draw: draw, read: state.read)
                .frame(width: fit.w, height: StoryFace.chartHeight(fit))
                .offset(y: fit.red - 26 - StoryFace.chartHeight(fit))
        case .bars(let b):
            StoryBarsDrawing(bars: b, draw: draw, read: state.read)
                .frame(width: fit.w - 40, height: StoryFace.chartHeight(fit))
                .offset(x: 20, y: fit.red - 20 - StoryFace.chartHeight(fit))
        case .facts(let f):
            HStack(alignment: .top, spacing: 14) {
                ForEach(Array(f.prefix(3).enumerated()), id: \.element.id) { i, x in
                    let on = StoryMath.ease(StoryMath.part(draw, Double(i) * 0.16, Double(i) * 0.16 + 0.6))
                    VStack(alignment: .leading, spacing: 3) {
                        Rectangle().fill(.white.opacity(0.45)).frame(height: 1).scaleEffect(x: on, anchor: .leading).padding(.bottom, 9)
                        Text(x.name).font(.system(size: 17)).lineLimit(1).minimumScaleFactor(0.8)
                        Text(x.value).font(.system(size: 22, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.7)
                    }
                    .opacity(on)
                    .frame(maxWidth: .infinity, alignment: .leading)
                }
            }
            .frame(width: fit.w - 40)
            .frame(height: fit.red - 26, alignment: .bottom)
            .offset(x: 20)
        }
    }
    static func chartHeight(_ f: StoryFit) -> CGFloat { min(178, f.red - f.headY - 128) }
}

private struct StoryLift: ViewModifier {
    var p: Double
    var words: Bool
    func body(content: Content) -> some View {
        let q = StoryMath.part(p, 0.2, 1)
        content
            .scaleEffect(1 - 0.32 * q, anchor: .topLeading)
            .offset(y: -(words ? 58 : 96) * q)
            .opacity(words ? 1 - StoryMath.part(p, 0.55, 0.86) : 1 - StoryMath.part(p, 0.12, 0.5))
    }
}

extension Tale {
    func reading(_ x: Double) -> (big: String, small: String)? {
        switch drawing {
        case .line(let l): return l.values.count > 1 ? l.read(StoryMath.reads(x / max(l.part, 0.01), l.values.count)) : nil
        case .bars(let b):
            guard !b.isEmpty else { return nil }
            let i = b[StoryMath.bar(x, b.count)]
            return (i.says, i.about.isEmpty ? i.label : i.about)
        default: return nil
        }
    }
    func step(_ x: Double) -> Int? {
        switch drawing {
        case .line(let l): return l.values.count > 1 ? StoryMath.reads(x / max(l.part, 0.01), l.values.count) * 40 / l.values.count : nil
        case .bars(let b): return b.isEmpty ? nil : StoryMath.bar(x, b.count)
        default: return nil
        }
    }
}

struct StoryLineShape: Shape {
    let values: [Double]
    let lo: Double
    let hi: Double
    var part = 1.0
    func path(in r: CGRect) -> Path {
        let n = values.count
        guard n > 1 else { return Path() }
        let step = max(1, n / 300), w = r.width * part
        func at(_ i: Int) -> CGPoint { CGPoint(x: w * CGFloat(i) / CGFloat(n - 1), y: StoryLineShape.y(values[i], lo, hi, r.height)) }
        return Path { p in
            p.move(to: at(0))
            for i in stride(from: step, to: n, by: step) { p.addLine(to: at(i)) }
            p.addLine(to: at(n - 1))
        }
    }
    static func y(_ v: Double, _ lo: Double, _ hi: Double, _ h: CGFloat) -> CGFloat { 6 + (h - 12) * CGFloat(1 - (v - lo) / max(hi - lo, 1e-9)) }
}

struct StoryLineDrawing: View, Animatable {
    let line: Tale.Line
    var draw: Double
    var read: Double?
    var color: Color = .white
    var under: Color = StoryInk.red
    var width: CGFloat = 3
    var animatableData: Double { get { draw } set { draw = newValue } }

    var body: some View {
        GeometryReader { g in
            let n = line.values.count, w = g.size.width * line.part, h = g.size.height
            let lo = min(line.values.min() ?? 0, line.base ?? .infinity), hi = max(line.values.max() ?? 1, line.base ?? -.infinity)
            ZStack(alignment: .topLeading) {
                if let b = line.base {
                    let y = StoryLineShape.y(b, lo, hi, h)
                    Path { p in p.move(to: CGPoint(x: 0, y: y)); p.addLine(to: CGPoint(x: g.size.width, y: y)) }
                        .stroke(color.opacity(0.55), style: StrokeStyle(lineWidth: 1.2, dash: [2, 5])).opacity(min(1, draw * 3))
                }
                if n > 1 {
                    StoryLineShape(values: line.values, lo: lo, hi: hi, part: line.part)
                        .trim(from: 0, to: draw)
                        .stroke(color, style: StrokeStyle(lineWidth: width, lineCap: .round, lineJoin: .round))
                    let i = read.map { StoryMath.reads($0 / max(line.part, 0.01), n) } ?? Int((Double(n - 1) * draw).rounded())
                    let at = CGPoint(x: w * CGFloat(i) / CGFloat(n - 1), y: StoryLineShape.y(line.values[i], lo, hi, h))
                    if read != nil {
                        Rectangle().fill(color.opacity(0.5)).frame(width: 1, height: h + 26).position(x: at.x, y: (h + 26) / 2)
                    }
                    Circle().fill(color).frame(width: read == nil ? 9 : 15, height: read == nil ? 9 : 15)
                        .overlay(Circle().stroke(under, lineWidth: 2.5))
                        .position(at)
                        .opacity(read != nil ? 1 : draw > 0.02 && draw < 0.995 || line.part < 1 ? 1 : 0)
                }
            }
        }
        .accessibilityHidden(true)
    }
}

struct StoryBarsDrawing: View, Animatable {
    let bars: [Tale.Bar]
    var draw: Double
    var read: Double?
    var animatableData: Double { get { draw } set { draw = newValue } }

    var body: some View {
        let high = max(bars.map(\.value).max() ?? 1, 1e-9), n = bars.count, on = read.map { StoryMath.bar($0, n) }
        GeometryReader { g in
            HStack(alignment: .bottom, spacing: n > 9 ? 4 : 8) {
                ForEach(Array(bars.enumerated()), id: \.element.id) { i, b in
                    let from = n > 1 ? Double(i) / Double(n - 1) * 0.42 : 0, t = StoryMath.ease(StoryMath.part(draw, from, from + 0.58))
                    let lit = on.map { $0 == i } ?? b.lit
                    VStack(spacing: 8) {
                        Rectangle().fill(.white.opacity(lit ? 1 : 0.36))
                            .frame(height: max(3, (g.size.height - 26) * CGFloat(b.value / high) * t))
                        Text(b.label).font(.system(size: 14, weight: lit ? .semibold : .regular)).lineLimit(1).minimumScaleFactor(0.6)
                            .frame(height: 18)
                    }
                    .frame(maxWidth: .infinity)
                }
            }
            .frame(width: g.size.width, height: g.size.height, alignment: .bottom)
        }
        .accessibilityHidden(true)
    }
}
