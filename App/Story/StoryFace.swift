import SwiftUI

struct StoryCount: View, Animatable {
    var number: Tale.Number
    var t: Double
    var animatableData: Double { get { t } set { t = newValue } }
    var body: some View { Text(number.say(t >= 1 ? number.value : StoryMath.mix(number.from, number.value, t))) }
}

struct StoryStrip: View {
    let tale: Tale
    let ring: StoryRing
    let at: Int
    let of: Int
    let fit: StoryFit
    @ObservedObject var state: StoryPaneState
    var close: () -> Void
    var up: () -> Void
    var share: () -> Void
    var mute: () -> Void
    @State private var count = 0.0
    @Environment(\.accessibilityReduceMotion) private var calm

    private var p: Double { state.pull }
    private var bare: Bool { state.hold || state.still }
    private var top: Double { bare ? 0 : 1 - StoryMath.part(p, 0.1, 0.5) }

    var body: some View {
        ZStack(alignment: .topLeading) {
            Capsule().fill(.white.opacity(0.5)).frame(width: 42, height: 5).offset(x: (fit.w - 42) / 2, y: 9).opacity(bare ? 0 : 1).accessibilityHidden(true)
            segments.padding(.horizontal, 14).offset(y: fit.lid).opacity(top)
            title
            if case .number(let n) = tale.head { number(n) }
            buttons
        }
        .frame(width: fit.w, height: fit.red, alignment: .topLeading)
        .foregroundStyle(.white)
        .onChange(of: state.live, initial: true) { _, on in
            if !on { count = 0 } else if calm || StoryInk.forced { count = 1 } else { withAnimation(.timingCurve(0.16, 0.9, 0.25, 1, duration: 0.95)) { count = 1 } }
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
        ZStack(alignment: .topLeading) {
            HStack(spacing: 8) {
                Image(systemName: ring.icon).font(.system(size: 16, weight: .semibold)).accessibilityHidden(true)
                Text(ring.label).font(.system(size: 17, weight: .semibold)).lineLimit(1)
                if tale.sample {
                    Text("Sample").font(.system(size: 13, weight: .medium)).padding(.horizontal, 8).frame(height: 22)
                        .background(.white.opacity(0.22), in: RoundedRectangle(cornerRadius: 6, style: .continuous))
                }
            }
            .frame(width: fit.w - 170, height: 44, alignment: .leading)
            .contentShape(Rectangle())
            .onTapGesture { if p > 0.6 { up() } }
            .offset(x: 20, y: fit.lid + 9)
            .opacity(state.hold && !state.still ? 0 : 1)
            if tale.isNumber {
                Text(tale.title).font(.system(size: 21, weight: .semibold)).tracking(-0.3).lineLimit(1).minimumScaleFactor(0.8)
                    .frame(width: fit.w - 40, height: 30, alignment: .leading)
                    .offset(x: 20, y: fit.titleY - 15)
                    .opacity(1 - StoryMath.part(p, 0.1, 0.5))
            }
        }
        .accessibilityElement(children: .combine)
        .accessibilityAddTraits(p > 0.6 ? .isButton : .isHeader)
        .accessibilityHint(p > 0.6 ? "Back to the story" : "")
    }

    private func number(_ n: Tale.Number) -> some View {
        let says = n.say(n.value), size = fit.big(says)
        let small = CGFloat(StoryMath.mix(1, Double(min(size, 45) / size), p))
        let y0 = Double(fit.headY + size * 0.56), y1 = Double(fit.lowY + 25)
        let y = CGFloat(StoryMath.mix(y0, y1, p))
        return StoryNumberFace(tale: tale, number: n, count: count, read: state.read)
            .font(.system(size: size, weight: .semibold)).monospacedDigit().tracking(-size * 0.043)
            .lineLimit(1).fixedSize()
            .scaleEffect(small, anchor: .leading)
            .frame(height: 0)
            .offset(x: 20, y: y)
            .allowsHitTesting(false)
            .accessibilityLabel(says)
    }

    private var buttons: some View {
        let y: CGFloat = fit.lid + 9, w: CGFloat = fit.w, gone = 1 - StoryMath.part(p, 0.5, 0.9)
        let on = CGFloat(44 * StoryMath.part(p, 0.5, 1)), there: Double = bare ? 0 : 1
        return ZStack(alignment: .topLeading) {
            if state.voiced {
                button(state.muted ? "speaker.slash.fill" : "speaker.wave.2.fill", state.muted ? "Unmute" : "Mute", mute)
                    .offset(x: w - 142 + on, y: y).opacity(there)
            }
            button("square.and.arrow.up", "Share", share)
                .offset(x: w - 98 + on, y: y - 1).opacity(there)
            button("xmark", "Close", close)
                .offset(x: w - 54, y: y).opacity(there * gone).allowsHitTesting(gone > 0.5)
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

private struct StoryTimerFill: View {
    @ObservedObject var clock: StoryClockFace
    var body: some View {
        GeometryReader { g in Capsule().fill(.white).frame(width: g.size.width * StoryMath.clamp(clock.part)) }
    }
}

struct StoryFace: View {
    let tale: Tale
    let ring: String
    let fit: StoryFit
    @ObservedObject var state: StoryPaneState
    @State private var draw = 0.0
    @Environment(\.accessibilityReduceMotion) private var calm

    private var p: Double { state.pull }
    private var headSize: CGFloat { if case .number(let n) = tale.head { return fit.big(n.say(n.value)) }; return 0 }
    private var shrink: CGFloat { CGFloat(1 - (words == nil ? 0.14 : 0.2) * p) }
    private var restY: CGFloat {
        let up: CGFloat = words == nil ? fit.headY + headSize * 1.08 + 8 : fit.wordY
        let low: CGFloat = words == nil ? fit.lowY + 52 : fit.lowY
        return CGFloat(StoryMath.mix(Double(up), Double(low), p))
    }
    private var words: String? { if case .words(let w) = tale.head { return w }; return nil }
    private var chip: String {
        if state.read != nil { return "" }
        if !tale.chip.isEmpty { return tale.chip }
        return words != nil && tale.title != ring && tale.title.count <= 18 ? tale.title : ""
    }
    private var small: String {
        if let r = state.read.flatMap({ tale.reading($0) }) { return r.small }
        return words != nil && tale.title.count > 18 && tale.title != ring ? [tale.title, tale.small].filter { !$0.isEmpty }.joined(separator: ", ") : tale.small
    }
    private var wordSize: CGFloat {
        let n = words?.count ?? 0
        if case .none = tale.drawing { return alone(words ?? "") }
        return n > 90 ? 30 : n > 62 ? 34 : n > 42 ? 39 : 44
    }
    private func alone(_ s: String) -> CGFloat {
        let wide = Double(fit.w - 40), room = Double(fit.red - fit.wordY - fit.sole) - 66
        let long = Double(s.split(separator: " ").map(\.count).max() ?? 0)
        for size in [54.0, 50, 46, 42, 38, 34] {
            let lines = (Double(s.count) * size * 0.465 / wide + 0.4).rounded(.up)
            if lines <= 5, lines * size * 1.2 <= room, long * size * 0.56 <= wide { return CGFloat(size) }
        }
        return 30
    }

    var body: some View {
        ZStack(alignment: .topLeading) {
            VStack(alignment: .leading, spacing: 10) {
                if let words {
                    Text(words).font(.system(size: wordSize, weight: .semibold)).tracking(-wordSize * 0.036)
                        .lineLimit(5).minimumScaleFactor(0.7).fixedSize(horizontal: false, vertical: true)
                }
                if !small.isEmpty || !chip.isEmpty {
                    HStack(spacing: 10) {
                        if !chip.isEmpty {
                            Text(chip).font(.system(size: 17, weight: .semibold)).monospacedDigit().foregroundStyle(Color.black).fixedSize()
                                .padding(.horizontal, 9).frame(height: 28)
                                .background(.white, in: RoundedRectangle(cornerRadius: 6, style: .continuous))
                        }
                        if !small.isEmpty {
                            Text(small).font(.system(size: 18, weight: .medium)).lineLimit(chip.isEmpty ? 2 : 1).minimumScaleFactor(0.8)
                                .fixedSize(horizontal: false, vertical: chip.isEmpty).contentTransition(.identity)
                        }
                    }
                    .frame(minHeight: 28)
                }
            }
            .frame(width: fit.w - 40, alignment: .topLeading)
            .scaleEffect(shrink, anchor: .topLeading)
            .offset(x: 20, y: restY)
            .opacity(words == nil ? 1 : 1 - StoryMath.part(p, 0.15, 0.55))
            if let words { lowWords(words).opacity(StoryMath.part(p, 0.5, 0.9)) }
            chart.opacity(1 - StoryMath.part(p, 0.05, 0.55))
            if state.voiced, !state.caption.isEmpty { caption.opacity(1 - StoryMath.part(p, 0.05, 0.3)) }
        }
        .frame(width: fit.w, height: fit.red, alignment: .topLeading)
        .foregroundStyle(.white)
        .onChange(of: state.live, initial: true) { _, on in
            if !on { draw = 0 } else if calm || StoryInk.forced { draw = 1 } else { withAnimation(.timingCurve(0.3, 0.1, 0.2, 1, duration: 1.05).delay(0.08)) { draw = 1 } }
        }
    }

    private func lowWords(_ words: String) -> some View {
        VStack(alignment: .leading, spacing: 5) {
            Text(words).font(.system(size: 19, weight: .semibold)).tracking(-0.4).lineLimit(2).fixedSize(horizontal: false, vertical: true)
            if !tale.small.isEmpty { Text(tale.small).font(.system(size: 15)).opacity(0.75).lineLimit(1) }
        }
        .frame(width: fit.w - 40, alignment: .topLeading)
        .offset(x: 20, y: fit.lowY)
        .allowsHitTesting(false).accessibilityHidden(true)
    }

    private var caption: some View {
        Text(state.caption).font(.system(size: 21, weight: .medium)).lineLimit(3)
            .frame(width: fit.w - 40, alignment: .bottomLeading)
            .frame(height: fit.red - 26 - fit.sole, alignment: .bottomLeading)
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
            StoryLineDrawing(line: l, draw: draw, read: state.read, foot: 40 + fit.sole)
                .frame(width: fit.w, height: tall).offset(y: fit.red - tall)
        case .bars(let b) where b.count < 3:
            tiles(b.map { Tale.Fact(name: $0.label, value: $0.says) })
        case .bars(let b):
            StoryBarsDrawing(bars: b, draw: draw, read: state.read, sole: fit.sole)
                .frame(width: fit.w, height: min(tall, 154 + fit.sole)).offset(y: fit.red - min(tall, 154 + fit.sole))
        case .facts(let f):
            tiles(f)
        }
    }
    private func tiles(_ f: [Tale.Fact]) -> some View {
        HStack(spacing: 2) {
            ForEach(Array(f.prefix(3).enumerated()), id: \.offset) { i, x in
                let on = StoryMath.ease(StoryMath.part(draw, Double(i) * 0.16, Double(i) * 0.16 + 0.6))
                VStack(alignment: .leading, spacing: 2) {
                    Text(x.name).font(.system(size: 16)).lineLimit(1)
                    Text(x.value).font(.system(size: 25, weight: .semibold)).tracking(-0.6).monospacedDigit().lineLimit(1).minimumScaleFactor(0.6)
                }
                .opacity(on).offset(y: 12 * (1 - on))
                .padding(.leading, i == 0 ? 20 : 14).padding(.trailing, 8)
                .frame(maxWidth: .infinity, alignment: .leading).frame(height: 84).padding(.bottom, fit.sole)
                .background(.white.opacity(0.12 * on))
            }
        }
        .frame(width: fit.w)
        .offset(y: fit.red - 84 - fit.sole)
    }
    private var tall: CGFloat { words == nil ? StoryFace.chartHeight(fit) : min(140 + fit.sole, StoryFace.chartHeight(fit)) }
    static func chartHeight(_ f: StoryFit) -> CGFloat { min(200 + f.sole, f.red - f.headY - 122) }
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

struct StoryLineGround: Shape {
    let line: StoryLineShape
    var foot: CGFloat
    func path(in r: CGRect) -> Path {
        var p = line.path(in: CGRect(x: 0, y: 0, width: r.width, height: r.height - foot))
        guard !p.isEmpty else { return p }
        p.addLine(to: CGPoint(x: r.width * line.part, y: r.height)); p.addLine(to: CGPoint(x: 0, y: r.height)); p.closeSubpath()
        return p
    }
}

struct StoryLineDrawing: View, Animatable {
    let line: Tale.Line
    var draw: Double
    var read: Double?
    var color: Color = .white
    var under: Color = StoryInk.top
    var width: CGFloat = 3
    var foot: CGFloat = 0
    var animatableData: Double { get { draw } set { draw = newValue } }

    var body: some View {
        GeometryReader { g in
            let n = line.values.count, w = g.size.width * line.part, h = g.size.height - foot
            let shown = max(0, w * CGFloat(draw) + (draw > 0.995 ? 6 : 0)) + 3
            let lo = min(line.values.min() ?? 0, line.base ?? .infinity), hi = max(line.values.max() ?? 1, line.base ?? -.infinity)
            ZStack(alignment: .topLeading) {
                if n > 1, foot > 0 {
                    StoryLineGround(line: StoryLineShape(values: line.values, lo: lo, hi: hi, part: line.part), foot: foot).fill(color.opacity(0.15))
                        .mask(alignment: .topLeading) { Rectangle().frame(width: shown, height: g.size.height).offset(x: -3) }
                }
                if let b = line.base {
                    let y = StoryLineShape.y(b, lo, hi, h)
                    Path { p in p.move(to: CGPoint(x: 0, y: y)); p.addLine(to: CGPoint(x: g.size.width, y: y)) }
                        .stroke(color.opacity(0.55), style: StrokeStyle(lineWidth: 1.2, dash: [2, 5])).opacity(min(1, draw * 3))
                    if foot > 0, !line.baseSays.isEmpty, read == nil { baseWords(b, y, g.size.width, h) }
                }
                if n > 1 {
                    StoryLineShape(values: line.values, lo: lo, hi: hi, part: line.part)
                        .stroke(color, style: StrokeStyle(lineWidth: width, lineCap: .round, lineJoin: .round))
                        .frame(width: g.size.width, height: h)
                        .mask(alignment: .topLeading) {
                            Rectangle().frame(width: shown, height: h + 12).offset(x: -3, y: -6)
                        }
                    let i = read.map { Double(StoryMath.reads($0 / max(line.part, 0.01), n)) } ?? Double(n - 1) * min(max(draw, 0), 1)
                    let k = min(Int(i), n - 2), v = line.values[k] + (line.values[k + 1] - line.values[k]) * (i - Double(k))
                    let at = CGPoint(x: w * CGFloat(i) / CGFloat(n - 1), y: StoryLineShape.y(v, lo, hi, h))
                    if read != nil {
                        Rectangle().fill(color.opacity(0.5)).frame(width: 1, height: h + max(foot, 26)).position(x: at.x, y: (h + max(foot, 26)) / 2)
                    }
                    Circle().fill(color).frame(width: read == nil ? 9 : 15, height: read == nil ? 9 : 15)
                        .overlay(Circle().stroke(under, lineWidth: 2.5))
                        .position(at)
                        .opacity(read != nil ? 1 : draw > 0.02 && draw < 0.995 || line.part < 1 ? 1 : 0)
                }
                if foot > 0, !line.from.isEmpty { ends.offset(y: h + 10) }
            }
        }
        .accessibilityHidden(true)
    }
    private var ends: some View {
        HStack {
            Text(line.from)
            Spacer()
            Text(line.to)
        }
        .font(.system(size: 14)).monospacedDigit().foregroundStyle(color)
        .padding(.horizontal, 20).frame(height: 18).opacity(min(1, draw * 2))
    }
    private func baseWords(_ b: Double, _ y: CGFloat, _ w: CGFloat, _ h: CGFloat) -> some View {
        let under = y < 24 || (baseUnder(b) && y < h - 24)
        return Text(line.baseSays).font(.system(size: 14)).monospacedDigit().foregroundStyle(color.opacity(0.9))
            .frame(width: max(w - 40, 0), height: 18, alignment: .trailing)
            .offset(x: 20, y: under ? y + 4 : y - 22).opacity(StoryMath.part(draw, 0.6, 1))
    }
    private func baseUnder(_ b: Double) -> Bool {
        guard line.part > 0.6 else { return false }
        let l = line.values.suffix(max(1, line.values.count * 3 / 10))
        return l.reduce(0, +) / Double(l.count) > b
    }
}

struct StoryBarsDrawing: View, Animatable {
    let bars: [Tale.Bar]
    var draw: Double
    var read: Double?
    var animatableData: Double { get { draw } set { draw = newValue } }
    var sole: CGFloat = 0
    private var foot: CGFloat { 36 + sole }

    var body: some View {
        let high = max(bars.map(\.value).max() ?? 1, 1e-9), n = bars.count, on = read.map { StoryMath.bar($0, n) }
        GeometryReader { g in
            HStack(alignment: .bottom, spacing: 2) {
                ForEach(Array(bars.enumerated()), id: \.element.id) { i, b in
                    let from = n > 1 ? Double(i) / Double(n - 1) * 0.42 : 0, t = StoryMath.ease(StoryMath.part(draw, from, from + 0.58))
                    let lit = on.map { $0 == i } ?? b.lit
                    let grow = CGFloat(max(b.value, 0) / high * t)
                    Rectangle().fill(.white.opacity(lit ? 1 : 0.28))
                        .frame(height: foot + (g.size.height - foot) * grow)
                        .overlay(alignment: .bottom) {
                            Text(b.label).font(.system(size: 14, weight: lit ? .semibold : .medium)).lineLimit(1).minimumScaleFactor(0.6)
                                .foregroundStyle(lit ? Color.black : .white).padding(.horizontal, 3).frame(height: 36).padding(.bottom, sole)
                        }
                        .frame(maxWidth: .infinity)
                }
            }
            .frame(width: g.size.width, height: g.size.height, alignment: .bottom)
        }
        .accessibilityHidden(true)
    }
}
