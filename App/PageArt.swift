import SwiftUI

struct DialHour: Equatable {
    enum Kind: Equatable {
        case off, idle, active, busy
    }

    var kind: Kind = .off
    var share: Double = 1
}

struct DayDial: View {
    let hours: [DialHour]
    var now: Double?
    var color: Color = Accent.current.color
    var width: CGFloat = 9

    var body: some View {
        Canvas { ctx, size in
            DayDial.draw(ctx, size, hours: hours, now: now, color: color, width: width)
        }
        .aspectRatio(1, contentMode: .fit)
        .accessibilityHidden(true)
    }

    nonisolated private static func angle(_ hour: Double) -> Double {
        -90 + (hour - 12) * 15
    }

    nonisolated private static func arc(_ c: CGPoint, _ r: CGFloat, _ a0: Double, _ a1: Double) -> Path {
        var p = Path()
        let steps: Int = max(4, Int(abs(a1 - a0) / 3))
        for i in 0...steps {
            let deg: Double = a0 + (a1 - a0) * Double(i) / Double(steps)
            let a: Double = deg * Double.pi / 180
            let q = CGPoint(x: c.x + r * CGFloat(cos(a)), y: c.y + r * CGFloat(sin(a)))
            if i == 0 { p.move(to: q) } else { p.addLine(to: q) }
        }
        return p
    }

    nonisolated private static func spoke(_ c: CGPoint, _ deg: Double, _ r0: CGFloat, _ r1: CGFloat) -> Path {
        let a: Double = deg * Double.pi / 180
        let dx = CGFloat(cos(a)), dy = CGFloat(sin(a))
        var p = Path()
        p.move(to: CGPoint(x: c.x + r0 * dx, y: c.y + r0 * dy))
        p.addLine(to: CGPoint(x: c.x + r1 * dx, y: c.y + r1 * dy))
        return p
    }

    nonisolated private static func draw(_ ctx: GraphicsContext, _ size: CGSize, hours: [DialHour], now: Double?, color: Color,
                             width: CGFloat) {
        let side: CGFloat = min(size.width, size.height)
        guard side > 24 else { return }
        let off: CGFloat = 2.5
        let c = CGPoint(x: size.width / 2 - off / 2, y: size.height / 2 - off / 2)
        let r: CGFloat = side / 2 - width / 2 - off
        let ink = Color.primary
        let whole = StrokeStyle(lineWidth: width, lineCap: .butt)

        let washAt = CGPoint(x: c.x + off, y: c.y + off)
        ctx.stroke(arc(washAt, r, 0, 360), with: .color(color.opacity(0.24)), style: whole)
        ctx.stroke(arc(c, r, 0, 360), with: .color(Paper.card), style: whole)

        for h in 0..<24 {
            let slot: DialHour = h < hours.count ? hours[h] : DialHour()
            let share: Double = slot.share.isFinite ? min(1, max(0, slot.share)) : 0
            let tone: Color
            switch slot.kind {
            case .off: tone = ink.opacity(0.07)
            case .idle: tone = Color.gray.opacity(0.34)
            case .active: tone = ink.opacity(0.38 + 0.44 * share)
            case .busy: tone = color
            }
            let a0: Double = angle(Double(h)) + 1.3
            let a1: Double = angle(Double(h + 1)) - 1.3
            ctx.stroke(arc(c, r, a0, a1), with: .color(tone), style: whole)
        }

        let inner: CGFloat = r - width / 2
        let marks: [(Double, String)] = [(12, "12"), (18, "18"), (0, "0"), (6, "6")]
        for m in marks {
            let deg: Double = angle(m.0)
            ctx.stroke(spoke(c, deg, inner - 3, inner - 7), with: .color(ink.opacity(0.55)),
                       style: StrokeStyle(lineWidth: 1.4, lineCap: .round))
            if side >= 96 {
                let a: Double = deg * Double.pi / 180
                let at = CGPoint(x: c.x + (inner - 16) * CGFloat(cos(a)), y: c.y + (inner - 16) * CGFloat(sin(a)))
                ctx.draw(Text(m.1).font(.system(size: 9.5, weight: .semibold)).foregroundStyle(Color.secondary), at: at)
            }
        }
        for h in stride(from: 3, to: 24, by: 6) {
            ctx.stroke(spoke(c, angle(Double(h)), inner - 3, inner - 5), with: .color(ink.opacity(0.28)),
                       style: StrokeStyle(lineWidth: 1.2, lineCap: .round))
        }

        if let now, now.isFinite {
            let deg: Double = angle(min(24, max(0, now)))
            let reach: CGFloat = max(6, inner - (side >= 96 ? 27 : 10))
            ctx.stroke(spoke(c, deg, 0, reach), with: .color(ink), style: StrokeStyle(lineWidth: 1.8, lineCap: .round))
            let knob = CGRect(x: c.x - 3.2, y: c.y - 3.2, width: 6.4, height: 6.4)
            ctx.fill(Path(ellipseIn: knob), with: .color(color))
            ctx.stroke(Path(ellipseIn: knob), with: .color(ink), style: StrokeStyle(lineWidth: 1.4))
        }
    }
}

struct GoalClimb: View {
    let progress: Double
    var color: Color = Accent.current.color

    var body: some View {
        Canvas { ctx, size in
            GoalClimb.draw(ctx, size, progress: progress, color: color)
        }
        .accessibilityHidden(true)
    }

    nonisolated private static func poly(_ pts: [CGPoint], closed: Bool) -> Path {
        var p = Path()
        guard let first = pts.first else { return p }
        p.move(to: first)
        for q in pts.dropFirst() { p.addLine(to: q) }
        if closed { p.closeSubpath() }
        return p
    }

    nonisolated private static func dist(_ a: CGPoint, _ b: CGPoint) -> CGFloat {
        let dx: CGFloat = b.x - a.x
        let dy: CGFloat = b.y - a.y
        return (dx * dx + dy * dy).squareRoot()
    }

    nonisolated private static func walked(_ pts: [CGPoint], _ part: CGFloat) -> [CGPoint] {
        guard let first = pts.first else { return [] }
        var total: CGFloat = 0
        for i in pts.indices.dropFirst() { total += dist(pts[i - 1], pts[i]) }
        var left: CGFloat = total * min(1, max(0, part))
        var done: [CGPoint] = [first]
        for i in pts.indices.dropFirst() {
            let a = pts[i - 1], b = pts[i]
            let d: CGFloat = dist(a, b)
            if d <= 0 { continue }
            if left >= d {
                done.append(b)
                left -= d
            } else {
                let k: CGFloat = left / d
                done.append(CGPoint(x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k))
                return done
            }
        }
        return done
    }

    nonisolated private static func draw(_ ctx: GraphicsContext, _ size: CGSize, progress: Double, color: Color) {
        let off: CGFloat = 2.5
        let w: CGFloat = size.width - off - 1
        let h: CGFloat = size.height - off - 1
        guard w > 40, h > 30 else { return }
        let ink = Color.primary
        let part: CGFloat = CGFloat(progress.isFinite ? min(1, max(0, progress)) : 0)
        let at: (CGFloat, CGFloat) -> CGPoint = { x, y in CGPoint(x: x * w, y: y * h) }
        let shift = CGAffineTransform(translationX: off, y: off)

        let far: [CGPoint] = [at(0.0, 1.0), at(0.0, 0.74), at(0.15, 0.50), at(0.30, 0.72), at(0.44, 1.0)]
        ctx.fill(poly(far, closed: true), with: .color(color.opacity(0.14)))

        let ridge: [CGPoint] = [at(0.0, 0.92), at(0.18, 0.80), at(0.34, 0.74), at(0.50, 0.52), at(0.62, 0.56),
                                at(0.80, 0.20), at(0.92, 0.46), at(1.0, 0.60)]
        let hill: Path = poly(ridge + [at(1.0, 1.0), at(0.0, 1.0)], closed: true)
        ctx.fill(hill.applying(shift), with: .color(color.opacity(0.26)))
        ctx.fill(hill, with: .color(Paper.card))
        ctx.fill(hill, with: .color(color.opacity(0.10)))
        let lineStyle = StrokeStyle(lineWidth: 2, lineCap: .round, lineJoin: .round)
        ctx.stroke(poly(ridge, closed: false), with: .color(ink), style: lineStyle)

        let trail: [CGPoint] = [at(0.07, 0.94), at(0.22, 0.87), at(0.33, 0.85), at(0.44, 0.71), at(0.53, 0.67),
                                at(0.60, 0.63), at(0.68, 0.49), at(0.74, 0.37), at(0.80, 0.24)]
        ctx.stroke(poly(trail, closed: false), with: .color(ink.opacity(0.5)),
                   style: StrokeStyle(lineWidth: 2, lineCap: .round, lineJoin: .round, dash: [0.5, 5.5]))
        let done: [CGPoint] = walked(trail, part)
        if done.count > 1 {
            ctx.stroke(poly(done, closed: false), with: .color(color),
                       style: StrokeStyle(lineWidth: 2.6, lineCap: .round, lineJoin: .round))
        }

        let peak: CGPoint = at(0.80, 0.20)
        let poleTop = CGPoint(x: peak.x, y: max(2, peak.y - h * 0.17))
        ctx.stroke(poly([peak, poleTop], closed: false), with: .color(ink), style: lineStyle)
        let flagW: CGFloat = min(18, w * 0.07)
        let flagH: CGFloat = min(11, h * 0.11)
        let flag: [CGPoint] = [poleTop, CGPoint(x: poleTop.x + flagW, y: poleTop.y + flagH / 2),
                               CGPoint(x: poleTop.x, y: poleTop.y + flagH)]
        ctx.fill(poly(flag, closed: true), with: .color(color))

        if let here = done.last {
            let rOut: CGFloat = 7.5, rIn: CGFloat = 5
            ctx.fill(Path(ellipseIn: CGRect(x: here.x - rOut, y: here.y - rOut, width: rOut * 2, height: rOut * 2)),
                     with: .color(Paper.card))
            let dot = Path(ellipseIn: CGRect(x: here.x - rIn, y: here.y - rIn, width: rIn * 2, height: rIn * 2))
            ctx.fill(dot, with: .color(color))
            ctx.stroke(dot, with: .color(ink), style: StrokeStyle(lineWidth: 1.6))
        }
    }
}

struct ArtStat: View {
    let kind: ArtKind
    let value: String
    var unit: String = ""
    let label: String
    var tint: Color = Accent.current.color
    var art: CGFloat = 40

    var body: some View {
        HStack(alignment: .center, spacing: 10) {
            Art(kind: kind, tint: tint).frame(width: art, height: art)
            VStack(alignment: .leading, spacing: 2) {
                HStack(alignment: .firstTextBaseline, spacing: 3) {
                    Text(value).font(.system(size: 19, weight: .semibold)).monospacedDigit()
                        .lineLimit(1).minimumScaleFactor(0.6)
                    if !unit.isEmpty {
                        Text(unit).font(.caption.weight(.semibold)).foregroundStyle(.secondary).lineLimit(1)
                    }
                }
                Text(label).font(.caption).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.8)
            }
            Spacer(minLength: 0)
        }
        .padding(12)
        .frame(maxWidth: .infinity, alignment: .leading)
        .paperCard(16)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(unit.isEmpty ? "\(label) \(value)" : "\(label) \(value) \(unit)")
    }
}

struct FillingGlass: View, Animatable {
    var level: Double
    var tint: Color = Accent.current.color

    var animatableData: Double {
        get { level }
        set { level = newValue }
    }

    var body: some View {
        Art(kind: .glass, tint: tint, level: level)
    }
}
