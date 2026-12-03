import SwiftUI
import UIKit

enum ArtKind: String, CaseIterable {
    case wallet, receipt, bank, card, coins, piggy, calendar, bell, loop, magnifier, phone, chart, flag, scale
    case dumbbell, flame, drop, moon, plate, stairs, monitor, monitorAsleep, laptop, toolbox, tiles, trophy, heart
    case shield, glass
}

enum ArtPaper {
    static let card = Color(uiColor: UIColor { t in
        t.userInterfaceStyle == .dark ? UIColor(red: 0.11, green: 0.11, blue: 0.118, alpha: 1) : UIColor.white
    })
}

struct Art: View {
    let kind: ArtKind
    var tint: Color = Accent.current.color
    var ink: Color = .primary
    var paper: Color = ArtPaper.card
    var level: Double = 0.6

    var body: some View {
        Canvas { ctx, size in
            ArtPen(ctx: ctx, size: size, ink: ink, tint: tint, paper: paper).draw(kind, level: level)
        }
        .aspectRatio(1, contentMode: .fit)
        .accessibilityHidden(true)
    }
}

struct ArtBody: View {
    let part: String
    var tint: Color = Accent.current.color
    var ink: Color = .primary
    var lit: Color?

    var body: some View {
        Canvas { ctx, size in
            ArtPen(ctx: ctx, size: size, ink: ink, tint: lit ?? tint, paper: .clear).figure(part)
        }
        .aspectRatio(1, contentMode: .fit)
        .accessibilityHidden(true)
    }
}

struct ArtPen {
    let ctx: GraphicsContext
    let t: CGAffineTransform
    let w: CGFloat
    let ink: Color
    let tint: Color
    let paper: Color

    init(ctx: GraphicsContext, size: CGSize, ink: Color, tint: Color, paper: Color) {
        let side = max(1, min(size.width, size.height))
        let s = side / 100
        self.ctx = ctx
        self.t = CGAffineTransform(translationX: (size.width - side) / 2, y: (size.height - side) / 2).scaledBy(x: s, y: s)
        self.w = max(1.3, 2.6 * s)
        self.ink = ink
        self.tint = tint
        self.paper = paper
    }

    static func rr(_ x: CGFloat, _ y: CGFloat, _ w: CGFloat, _ h: CGFloat, _ r: CGFloat) -> Path {
        Path(roundedRect: CGRect(x: x, y: y, width: w, height: h), cornerRadius: min(r, min(w, h) / 2), style: .continuous)
    }

    static func oval(_ cx: CGFloat, _ cy: CGFloat, _ rx: CGFloat, _ ry: CGFloat) -> Path {
        Path(ellipseIn: CGRect(x: cx - rx, y: cy - ry, width: rx * 2, height: ry * 2))
    }

    static func dot(_ cx: CGFloat, _ cy: CGFloat, _ r: CGFloat) -> Path { oval(cx, cy, r, r) }

    static func poly(_ pts: [(CGFloat, CGFloat)], closed: Bool = false) -> Path {
        var p = Path()
        guard let first = pts.first else { return p }
        p.move(to: CGPoint(x: first.0, y: first.1))
        for q in pts.dropFirst() { p.addLine(to: CGPoint(x: q.0, y: q.1)) }
        if closed { p.closeSubpath() }
        return p
    }

    static func arc(_ cx: CGFloat, _ cy: CGFloat, _ r: CGFloat, _ a0: Double, _ a1: Double) -> Path {
        var p = Path()
        let steps = max(6, Int(abs(a1 - a0) / 6))
        for i in 0...steps {
            let a = (a0 + (a1 - a0) * Double(i) / Double(steps)) * .pi / 180
            let q = CGPoint(x: cx + r * CGFloat(cos(a)), y: cy + r * CGFloat(sin(a)))
            if i == 0 { p.move(to: q) } else { p.addLine(to: q) }
        }
        return p
    }

    static func tear(_ cx: CGFloat, _ top: CGFloat, _ bottom: CGFloat, _ half: CGFloat) -> Path {
        let h = bottom - top
        var p = Path()
        p.move(to: CGPoint(x: cx, y: top))
        p.addCurve(to: CGPoint(x: cx + half, y: top + h * 0.64), control1: CGPoint(x: cx + half * 0.22, y: top + h * 0.24),
                   control2: CGPoint(x: cx + half, y: top + h * 0.40))
        p.addCurve(to: CGPoint(x: cx, y: bottom), control1: CGPoint(x: cx + half, y: top + h * 0.86),
                   control2: CGPoint(x: cx + half * 0.55, y: bottom))
        p.addCurve(to: CGPoint(x: cx - half, y: top + h * 0.64), control1: CGPoint(x: cx - half * 0.55, y: bottom),
                   control2: CGPoint(x: cx - half, y: top + h * 0.86))
        p.addCurve(to: CGPoint(x: cx, y: top), control1: CGPoint(x: cx - half, y: top + h * 0.40),
                   control2: CGPoint(x: cx - half * 0.22, y: top + h * 0.24))
        p.closeSubpath()
        return p
    }

    func line(_ p: Path, _ k: CGFloat = 1) {
        ctx.stroke(p.applying(t), with: .color(ink), style: StrokeStyle(lineWidth: w * k, lineCap: .round, lineJoin: .round))
    }

    func line(_ p: Path, _ k: CGFloat, _ c: Color) {
        ctx.stroke(p.applying(t), with: .color(c), style: StrokeStyle(lineWidth: w * k, lineCap: .round, lineJoin: .round))
    }

    func tone(_ p: Path, _ a: Double = 0.22) { ctx.fill(p.applying(t), with: .color(tint.opacity(a))) }

    func off(_ p: Path, _ a: Double = 0.26) {
        ctx.fill(p.applying(CGAffineTransform(translationX: 4.5, y: 4.5)).applying(t), with: .color(tint.opacity(a)))
    }

    func cover(_ p: Path) { ctx.fill(p.applying(t), with: .color(paper)) }
    func full(_ p: Path) { ctx.fill(p.applying(t), with: .color(tint)) }
    func dark(_ p: Path) { ctx.fill(p.applying(t), with: .color(ink)) }

    func shape(_ p: Path, tone a: Double = 0) {
        off(p)
        cover(p)
        if a > 0 { tone(p, a) }
        line(p)
    }

    func draw(_ kind: ArtKind, level: Double = 0.6) {
        typealias P = ArtPen
        switch kind {
        case .wallet:
            let note = P.rr(26, 16, 48, 30, 4)
            cover(note); tone(note, 0.34); line(note)
            line(P.dot(50, 28, 5))
            let body = P.rr(11, 32, 78, 48, 10)
            shape(body)
            line(P.poly([(11, 46), (58, 46)]))
            let clasp = P.rr(60, 49, 31, 17, 8.5)
            cover(clasp); tone(clasp, 0.3); line(clasp)
            dark(P.dot(71, 57.5, 2.8))
        case .receipt:
            var pts: [(CGFloat, CGFloat)] = [(24, 12), (76, 12), (76, 84)]
            var x: CGFloat = 76, up = true
            while x > 24 {
                x -= 6.5
                pts.append((max(24, x), up ? 78 : 84))
                up.toggle()
            }
            let paperPath = P.poly(pts, closed: true)
            shape(paperPath)
            line(P.poly([(33, 26), (67, 26)]))
            line(P.poly([(33, 37), (57, 37)]))
            line(P.poly([(33, 48), (62, 48)]))
            full(P.rr(52, 58, 15, 9, 2.5))
            line(P.poly([(33, 62.5), (45, 62.5)]), 1.5)
        case .bank:
            let roof = P.poly([(50, 12), (89, 35), (11, 35)], closed: true)
            shape(roof, tone: 0.3)
            dark(P.dot(50, 26, 2.8))
            for x in [20, 37, 54, 71] as [CGFloat] {
                let col = P.rr(x, 41, 9, 30, 2)
                cover(col); line(col)
            }
            let base = P.rr(11, 76, 78, 9, 2.5)
            shape(base)
        case .card:
            let body = P.rr(9, 25, 82, 52, 9)
            shape(body)
            tone(Path(CGRect(x: 9, y: 37, width: 82, height: 10)), 0.38)
            line(P.poly([(9, 37), (91, 37)]), 0.8)
            line(P.poly([(9, 47), (91, 47)]), 0.8)
            let chip = P.rr(19, 55, 15, 12, 3)
            tone(chip, 0.3); line(chip)
            line(P.poly([(44, 58), (80, 58)]))
            line(P.poly([(44, 67), (66, 67)]))
        case .coins:
            for y in [66, 53, 40] as [CGFloat] {
                let c = P.rr(12, y, 46, 13, 6.5)
                off(c); cover(c); tone(c, y == 40 ? 0.34 : 0.12); line(c)
            }
            let big = P.dot(70, 46, 19)
            shape(big, tone: 0.16)
            line(P.dot(70, 46, 11.5), 0.8)
            line(P.poly([(65, 41), (75, 41)]), 0.9)
            line(P.poly([(65, 46), (75, 46)]), 0.9)
            line(P.poly([(69, 46), (74, 53)]), 0.9)
        case .piggy:
            let coin = P.dot(52, 17, 7.5)
            tone(coin, 0.4); line(coin)
            let body = P.oval(48, 56, 31, 22)
            shape(body)
            line(P.poly([(41, 38), (57, 38)]), 1.4)
            let ear = P.poly([(30, 41), (33, 29), (42, 37)], closed: true)
            cover(ear); tone(ear, 0.3); line(ear)
            let snout = P.rr(74, 49, 13, 14, 6)
            cover(snout); tone(snout, 0.3); line(snout)
            dark(P.dot(66, 49, 2.3))
            line(P.poly([(34, 75), (34, 85)]), 1.5)
            line(P.poly([(60, 75), (60, 85)]), 1.5)
            line(P.arc(13, 52, 5, -60, 200), 0.9)
        case .calendar:
            let body = P.rr(13, 20, 74, 66, 10)
            shape(body)
            line(P.poly([(13, 38), (87, 38)]))
            line(P.poly([(32, 13), (32, 26)]), 1.5)
            line(P.poly([(68, 13), (68, 26)]), 1.5)
            for (i, x) in ([29, 43, 57, 71] as [CGFloat]).enumerated() {
                for (j, y) in ([50, 62, 74] as [CGFloat]).enumerated() {
                    let d = P.dot(x, y, 3.6)
                    if i == 2 && j == 1 { full(d) } else if (i + j) % 2 == 0 { tone(d, 0.42) } else { tone(d, 0.16) }
                }
            }
        case .bell:
            var p = Path()
            p.move(to: CGPoint(x: 19, y: 72))
            p.addLine(to: CGPoint(x: 81, y: 72))
            p.addQuadCurve(to: CGPoint(x: 72, y: 60), control: CGPoint(x: 72, y: 72))
            p.addLine(to: CGPoint(x: 72, y: 48))
            p.addCurve(to: CGPoint(x: 28, y: 48), control1: CGPoint(x: 72, y: 17), control2: CGPoint(x: 28, y: 17))
            p.addLine(to: CGPoint(x: 28, y: 60))
            p.addQuadCurve(to: CGPoint(x: 19, y: 72), control: CGPoint(x: 28, y: 72))
            p.closeSubpath()
            shape(p)
            line(P.arc(50, 76, 8, 10, 170))
            let badge = P.dot(73, 27, 10)
            cover(P.dot(73, 27, 12.5)); full(badge)
        case .loop:
            off(P.dot(50, 50, 30), 0.2)
            line(P.arc(50, 50, 29, 205, 335), 1.5)
            line(P.poly([(68, 27), (77, 37), (64, 40)]), 1.5)
            line(P.arc(50, 50, 29, 25, 155), 1.5)
            line(P.poly([(32, 73), (23, 63), (36, 60)]), 1.5)
            full(P.dot(50, 50, 6))
        case .magnifier:
            let glass = P.dot(43, 43, 25)
            off(glass); cover(glass); tone(glass, 0.14); line(glass, 1.3)
            line(P.poly([(62, 62), (84, 84)]), 2.4)
            line(P.arc(43, 43, 15, 200, 260), 0.9)
            line(P.poly([(34, 46), (41, 52), (53, 37)]), 1.2, tint)
        case .phone:
            let body = P.rr(28, 9, 44, 82, 10)
            shape(body)
            line(P.poly([(44, 17), (56, 17)]), 1.3)
            let b1 = P.rr(35, 30, 26, 14, 6)
            tone(b1, 0.34); line(b1, 0.8)
            let b2 = P.rr(39, 50, 26, 14, 6)
            full(b2)
            line(P.poly([(40, 37), (54, 37)]), 0.8)
            line(P.poly([(45, 57), (59, 57)]), 0.8, paper)
            line(P.poly([(43, 82), (57, 82)]), 1.3)
        case .chart:
            line(P.poly([(15, 14), (15, 84), (88, 84)]), 1.3)
            let hs: [CGFloat] = [20, 34, 26, 50]
            for (i, h) in hs.enumerated() {
                let b = P.rr(25 + CGFloat(i) * 16, 80 - h, 10, h, 3)
                if i == hs.count - 1 { off(b, 0.3); full(b) } else { tone(b, 0.34); line(b, 0.8) }
            }
            line(P.poly([(30, 52), (46, 38), (62, 46), (78, 22)]), 1.1)
            for q in [(30, 52), (46, 38), (62, 46), (78, 22)] as [(CGFloat, CGFloat)] { cover(P.dot(q.0, q.1, 3.2)); line(P.dot(q.0, q.1, 3.2), 0.9) }
        case .flag:
            let hill = P.poly([(6, 86), (36, 46), (50, 62), (66, 34), (94, 86)], closed: true)
            shape(hill, tone: 0.16)
            line(P.poly([(66, 34), (66, 10)]), 1.3)
            full(P.poly([(66, 10), (86, 17), (66, 24)], closed: true))
            for q in [(20, 80), (27, 71), (33, 62), (41, 60), (48, 66), (55, 58), (60, 48)] as [(CGFloat, CGFloat)] {
                dark(P.dot(q.0, q.1, 1.5))
            }
        case .scale:
            let body = P.rr(15, 22, 70, 64, 15)
            shape(body)
            let win = P.rr(33, 31, 34, 17, 8.5)
            tone(win, 0.34); line(win)
            line(P.poly([(50, 46), (57, 36)]), 1.2)
            tone(P.oval(37, 66, 8, 12), 0.2)
            tone(P.oval(63, 66, 8, 12), 0.2)
        case .dumbbell:
            line(P.poly([(26, 50), (74, 50)]), 2.2)
            for x in [17, 71] as [CGFloat] {
                let plate = P.rr(x, 30, 12, 40, 4.5)
                shape(plate, tone: 0.34)
            }
            for x in [8, 84] as [CGFloat] {
                let small = P.rr(x, 39, 8, 22, 3.5)
                cover(small); line(small)
            }
        case .flame:
            let outer = P.tear(50, 9, 90, 27)
            shape(outer, tone: 0.14)
            full(P.tear(50, 46, 84, 13))
        case .drop:
            let outer = P.tear(50, 9, 90, 28)
            shape(outer, tone: 0.3)
            line(P.arc(50, 62, 16, 100, 165), 1.1, paper)
        case .moon:
            let m = P.dot(46, 52, 31).subtracting(P.dot(62, 40, 27))
            shape(m, tone: 0.3)
            line(P.poly([(76, 20), (76, 30)]), 1); line(P.poly([(71, 25), (81, 25)]), 1)
            line(P.poly([(87, 50), (87, 56)]), 0.9); line(P.poly([(84, 53), (90, 53)]), 0.9)
            dark(P.dot(64, 14, 1.6))
        case .plate:
            let rim = P.dot(50, 52, 29)
            shape(rim)
            let well = P.dot(50, 52, 18)
            tone(well, 0.3); line(well, 0.8)
            line(P.poly([(10, 24), (10, 80)]), 1.3)
            line(P.poly([(5, 24), (5, 38), (15, 38), (15, 24)]), 0.9)
            line(P.poly([(90, 80), (90, 24), (95, 34), (95, 50), (90, 52)]), 1.1)
        case .stairs:
            let steps = P.poly([(10, 86), (10, 68), (30, 68), (30, 52), (50, 52), (50, 36), (70, 36), (70, 20), (90, 20), (90, 86)], closed: true)
            shape(steps, tone: 0.16)
            line(P.poly([(16, 50), (40, 26)]), 1.2, tint)
            line(P.poly([(29, 26), (40, 26), (40, 37)]), 1.2, tint)
        case .monitor, .monitorAsleep:
            let asleep = kind == .monitorAsleep
            let body = P.rr(9, 14, 82, 56, 9)
            shape(body)
            let screen = P.rr(15, 20, 70, 44, 5)
            if asleep {
                dark(screen)
                let m = P.dot(48, 42, 12).subtracting(P.dot(54, 37, 10.5))
                ctx.fill(m.applying(t), with: .color(paper))
                line(P.poly([(63, 30), (70, 30), (63, 38), (70, 38)]), 0.8, paper)
            } else {
                tone(screen, 0.2)
                let hs: [CGFloat] = [12, 22, 16, 30, 20]
                for (i, h) in hs.enumerated() { full(P.rr(24 + CGFloat(i) * 11, 58 - h, 7, h, 2.2)) }
            }
            line(P.poly([(50, 70), (50, 81)]), 1.4)
            line(P.poly([(33, 84), (67, 84)]), 1.8)
        case .laptop:
            let lid = P.rr(21, 20, 58, 40, 6)
            shape(lid)
            tone(P.rr(26, 25, 48, 30, 3), 0.24)
            full(P.rr(33, 42, 6, 9, 1.8)); full(P.rr(43, 36, 6, 15, 1.8)); full(P.rr(53, 39, 6, 12, 1.8))
            let base = P.poly([(9, 76), (91, 76), (83, 64), (17, 64)], closed: true)
            shape(base, tone: 0.1)
            line(P.poly([(42, 70), (58, 70)]), 0.9)
        case .toolbox:
            line(P.rr(36, 20, 28, 24, 7), 1.5)
            let box = P.rr(12, 36, 76, 46, 9)
            shape(box)
            line(P.poly([(12, 54), (88, 54)]))
            let latch = P.rr(43, 48, 14, 12, 3.5)
            cover(latch); full(latch)
        case .tiles:
            let a = P.rr(12, 12, 34, 34, 9), b = P.rr(54, 12, 34, 34, 9), c = P.rr(12, 54, 76, 34, 9)
            shape(a, tone: 0.34)
            shape(b)
            shape(c)
            line(P.arc(71, 29, 9, -90, 150), 1.4, tint)
            line(P.poly([(22, 76), (36, 66), (50, 72), (64, 62), (78, 66)]), 1.1)
            dark(P.dot(29, 29, 3))
        case .trophy:
            var cup = Path()
            cup.move(to: CGPoint(x: 29, y: 16))
            cup.addLine(to: CGPoint(x: 71, y: 16))
            cup.addCurve(to: CGPoint(x: 50, y: 58), control1: CGPoint(x: 71, y: 42), control2: CGPoint(x: 63, y: 58))
            cup.addCurve(to: CGPoint(x: 29, y: 16), control1: CGPoint(x: 37, y: 58), control2: CGPoint(x: 29, y: 42))
            cup.closeSubpath()
            line(P.arc(28, 28, 11, 80, 280), 1.1)
            line(P.arc(72, 28, 11, -100, 100), 1.1)
            shape(cup, tone: 0.3)
            line(P.poly([(50, 58), (50, 72)]), 1.4)
            let base = P.rr(33, 72, 34, 11, 3.5)
            shape(base)
        case .heart:
            var h = Path()
            h.move(to: CGPoint(x: 50, y: 84))
            h.addCurve(to: CGPoint(x: 14, y: 42), control1: CGPoint(x: 30, y: 70), control2: CGPoint(x: 14, y: 58))
            h.addCurve(to: CGPoint(x: 50, y: 30), control1: CGPoint(x: 14, y: 18), control2: CGPoint(x: 42, y: 16))
            h.addCurve(to: CGPoint(x: 86, y: 42), control1: CGPoint(x: 58, y: 16), control2: CGPoint(x: 86, y: 18))
            h.addCurve(to: CGPoint(x: 50, y: 84), control1: CGPoint(x: 86, y: 58), control2: CGPoint(x: 70, y: 70))
            h.closeSubpath()
            shape(h, tone: 0.24)
            line(P.poly([(22, 50), (38, 50), (44, 38), (52, 62), (58, 50), (78, 50)]), 1.1)
        case .shield:
            var s = Path()
            s.move(to: CGPoint(x: 50, y: 10))
            s.addLine(to: CGPoint(x: 82, y: 23))
            s.addLine(to: CGPoint(x: 82, y: 48))
            s.addCurve(to: CGPoint(x: 50, y: 90), control1: CGPoint(x: 82, y: 68), control2: CGPoint(x: 66, y: 83))
            s.addCurve(to: CGPoint(x: 18, y: 48), control1: CGPoint(x: 34, y: 83), control2: CGPoint(x: 18, y: 68))
            s.addLine(to: CGPoint(x: 18, y: 23))
            s.closeSubpath()
            shape(s, tone: 0.2)
            line(P.poly([(36, 50), (46, 60), (65, 39)]), 1.7, tint)
        case .glass:
            let f = CGFloat(min(1, max(0, level.isFinite ? level : 0)))
            let cup = P.poly([(26, 14), (74, 14), (67, 88), (33, 88)], closed: true)
            off(cup); cover(cup)
            if f > 0 {
                let top = 84 - 64 * f
                let inset = 7 * (top - 14) / 74
                full(P.poly([(27.5 + inset, top), (72.5 - inset, top), (67, 88), (33, 88)], closed: true))
                line(P.poly([(27.5 + inset, top), (72.5 - inset, top)]), 0.8, paper)
            }
            line(cup, 1.2)
            line(P.poly([(60, 22), (57, 56)]), 0.8, ink.opacity(0.3))
        }
    }

    func figure(_ part: String) {
        typealias P = ArtPen
        let soft = ink.opacity(0.2)
        let trunk = P.rr(35, 25, 30, 37, 10)
        ctx.fill(P.dot(50, 13, 8).applying(t), with: .color(soft))
        ctx.fill(trunk.applying(t), with: .color(soft))
        line(P.poly([(31, 30), (25, 46), (22, 62)]), 3.2, soft)
        line(P.poly([(69, 30), (75, 46), (78, 62)]), 3.2, soft)
        line(P.poly([(43, 63), (41.5, 79), (41, 93)]), 3.8, soft)
        line(P.poly([(57, 63), (58.5, 79), (59, 93)]), 3.8, soft)
        switch part {
        case "chest":
            full(P.rr(37, 28, 12, 11, 4.5)); full(P.rr(51, 28, 12, 11, 4.5))
        case "back":
            full(P.poly([(37, 28), (63, 28), (57, 52), (43, 52)], closed: true))
            line(P.poly([(50, 30), (50, 50)]), 0.7, paper == .clear ? soft : paper)
        case "shoulders":
            full(P.dot(31.5, 30, 7)); full(P.dot(68.5, 30, 7))
        case "biceps", "triceps", "forearms", "arms":
            line(P.poly([(31, 31), (25.5, 45)]), 3.4, tint)
            line(P.poly([(69, 31), (74.5, 45)]), 3.4, tint)
            if part != "biceps" && part != "triceps" {
                line(P.poly([(25, 47), (22, 61)]), 3.0, tint)
                line(P.poly([(75, 47), (78, 61)]), 3.0, tint)
            }
        case "legs", "quads", "hamstrings", "glutes", "calves":
            line(P.poly([(43, 64), (41.5, 79)]), 4.0, tint)
            line(P.poly([(57, 64), (58.5, 79)]), 4.0, tint)
            if part == "legs" || part == "calves" {
                line(P.poly([(41.4, 82), (41, 92)]), 3.4, tint.opacity(part == "calves" ? 1 : 0.55))
                line(P.poly([(58.6, 82), (59, 92)]), 3.4, tint.opacity(part == "calves" ? 1 : 0.55))
            }
        case "abs", "core", "obliques":
            full(P.rr(42, 41, 16, 19, 5))
        default:
            full(trunk)
        }
    }
}

struct Stamp: View {
    let text: String
    var color: Color = Accent.current.color
    var tilt: Double = -7

    var body: some View {
        Text(text)
            .font(.system(size: 10.5, weight: .heavy))
            .tracking(0.6)
            .textCase(.uppercase)
            .foregroundStyle(color)
            .padding(.horizontal, 6)
            .padding(.vertical, 2.5)
            .overlay(RoundedRectangle(cornerRadius: 4, style: .continuous).strokeBorder(color, lineWidth: 1.4))
            .padding(2)
            .overlay(RoundedRectangle(cornerRadius: 6, style: .continuous).strokeBorder(color.opacity(0.45), lineWidth: 0.8))
            .rotationEffect(.degrees(tilt))
            .fixedSize()
    }
}

struct Hatch: View {
    var color: Color = .primary
    var gap: CGFloat = 5
    var width: CGFloat = 1

    var body: some View {
        Canvas { ctx, size in
            var p = Path()
            var x = -size.height
            while x < size.width {
                p.move(to: CGPoint(x: x, y: size.height))
                p.addLine(to: CGPoint(x: x + size.height, y: 0))
                x += gap
            }
            ctx.stroke(p, with: .color(color), lineWidth: width)
        }
        .accessibilityHidden(true)
    }
}

struct TornEdge: Shape {
    var tooth: CGFloat = 9
    var radius: CGFloat = 18

    func path(in r: CGRect) -> Path {
        var p = Path()
        let n = max(4, Int((r.width / tooth).rounded()))
        let step = r.width / CGFloat(n)
        let depth = step * 0.55
        p.move(to: CGPoint(x: r.minX, y: r.minY + radius))
        p.addQuadCurve(to: CGPoint(x: r.minX + radius, y: r.minY), control: CGPoint(x: r.minX, y: r.minY))
        p.addLine(to: CGPoint(x: r.maxX - radius, y: r.minY))
        p.addQuadCurve(to: CGPoint(x: r.maxX, y: r.minY + radius), control: CGPoint(x: r.maxX, y: r.minY))
        p.addLine(to: CGPoint(x: r.maxX, y: r.maxY))
        for i in 0..<n {
            let x0 = r.maxX - CGFloat(i) * step
            p.addLine(to: CGPoint(x: x0 - step / 2, y: r.maxY - depth))
            p.addLine(to: CGPoint(x: x0 - step, y: r.maxY))
        }
        p.closeSubpath()
        return p
    }
}
