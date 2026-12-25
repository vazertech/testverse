import SwiftUI

enum V2Mark: Equatable { case none, done, today }

enum V2Art: Equatable {
    case part(Double)
    case steps(Int, of: Int)
    case bars([Double], lit: Int?)
    case line([Double])
    case week([V2Mark])
    case blocks(Int, hot: Int)
    case dial(Double)

    var stands: Bool { if case .bars = self { return true } else { return false } }
}

struct V2ArtView: View {
    let art: V2Art
    var ink: Color = Skin.ink
    var lit: Color = Skin.red
    var rest: Color = Skin.ink.opacity(0.2)
    var onInk: Color = Skin.page
    var height: CGFloat = 44

    var body: some View {
        switch art {
        case .part(let p):
            V2Meter(p, on: ink, off: rest, height: 9)
        case .steps(let n, let all):
            HStack(spacing: all > 10 ? 2 : 4) {
                ForEach(0..<min(20, max(1, all)), id: \.self) { i in
                    RoundedRectangle(cornerRadius: 3).fill(i < n ? ink : rest).frame(height: 9)
                }
            }
            .accessibilityHidden(true)
        case .bars(let v, let at):
            ZStack {
                V2BarsPath(values: v, at: at, litOnly: false).fill(rest)
                V2BarsPath(values: v, at: at, litOnly: true).fill(lit)
            }
            .frame(height: height)
            .accessibilityHidden(true)
        case .line(let v):
            ZStack {
                V2LinePath(values: v, dot: false).stroke(ink, style: StrokeStyle(lineWidth: 2.2, lineCap: .round, lineJoin: .round))
                V2LinePath(values: v, dot: true).fill(ink)
            }
            .frame(height: min(height, 38))
            .accessibilityHidden(true)
        case .week(let marks):
            V2WeekMarks(marks: marks, ink: ink, lit: lit, rest: rest, onInk: onInk)
        case .blocks(let n, let hot):
            ZStack {
                V2BlocksPath(count: n, hot: hot, hotOnly: false).fill(rest)
                V2BlocksPath(count: n, hot: hot, hotOnly: true).fill(lit)
            }
            .frame(height: height)
            .accessibilityHidden(true)
        case .dial(let p):
            ZStack {
                V2Ticks(part: p, on: false).stroke(rest, lineWidth: 2.6)
                V2Ticks(part: p, on: true).stroke(lit, lineWidth: 2.6)
            }
            .frame(width: 84, height: 84)
            .accessibilityHidden(true)
        }
    }
}

private struct V2WeekMarks: View {
    let marks: [V2Mark]
    let ink: Color
    let lit: Color
    let rest: Color
    let onInk: Color
    private static let days = ["M", "T", "W", "T", "F", "S", "S"]

    var body: some View {
        HStack(spacing: 4) {
            ForEach(0..<7, id: \.self) { i in
                let m: V2Mark = marks.indices.contains(i) ? marks[i] : .none
                RoundedRectangle(cornerRadius: 5, style: .continuous)
                    .fill(m == .done ? ink : m == .today ? lit : rest.opacity(0.7))
                    .aspectRatio(1, contentMode: .fit)
                    .overlay {
                        Text(Self.days[i]).font(.system(size: 11.5, weight: .semibold))
                            .foregroundStyle(m == .done ? onInk : m == .today ? Color.white : Skin.mut)
                    }
            }
        }
        .accessibilityHidden(true)
    }
}

struct V2BarsPath: Shape {
    let values: [Double]
    let at: Int?
    let litOnly: Bool

    func path(in r: CGRect) -> Path {
        var p = Path()
        let n = values.count
        guard n > 0, r.width > 0, r.height > 0 else { return p }
        let top = max(values.max() ?? 0, 0.0001)
        let gap: CGFloat = n > 16 ? 2 : 3
        let w = max(1, (r.width - gap * CGFloat(n - 1)) / CGFloat(n))
        for i in 0..<n where (i == at) == litOnly {
            let h = max(2, r.height * CGFloat(max(0, values[i]) / top))
            p.addRect(CGRect(x: r.minX + CGFloat(i) * (w + gap), y: r.maxY - h, width: w, height: h))
        }
        return p
    }
}

struct V2LinePath: Shape {
    let values: [Double]
    let dot: Bool

    func path(in r: CGRect) -> Path {
        var p = Path()
        guard values.count > 1, r.width > 8 else { return p }
        let lo = values.min() ?? 0, span = max((values.max() ?? 1) - lo, 0.0001)
        let wide = r.width - 5, high = r.height - 8
        func at(_ i: Int) -> CGPoint {
            CGPoint(x: r.minX + wide * CGFloat(i) / CGFloat(values.count - 1), y: r.minY + 4 + high * CGFloat(1 - (values[i] - lo) / span))
        }
        if dot {
            let e = at(values.count - 1)
            p.addEllipse(in: CGRect(x: e.x - 4, y: e.y - 4, width: 8, height: 8))
            return p
        }
        p.move(to: at(0))
        for i in 1..<values.count { p.addLine(to: at(i)) }
        return p
    }
}

struct V2BlocksPath: Shape {
    let count: Int
    let hot: Int
    let hotOnly: Bool

    func path(in r: CGRect) -> Path {
        var p = Path()
        let gap: CGFloat = 4, n = min(18, max(0, count))
        guard n > 0, r.width > 0 else { return p }
        let s = min((r.width - gap * 5) / 6, (r.height - gap * 2) / 3 > 12 ? 100 : 12.5)
        for i in 0..<n where (i < hot) == hotOnly {
            let box = CGRect(x: r.minX + CGFloat(i % 6) * (s + gap), y: r.minY + CGFloat(i / 6) * (s + gap), width: s, height: s)
            guard box.maxY <= r.maxY + 0.5 else { continue }
            p.addRoundedRect(in: box, cornerSize: CGSize(width: 3, height: 3))
        }
        return p
    }
}

struct V2Ticks: Shape {
    let part: Double
    let on: Bool

    func path(in r: CGRect) -> Path {
        var p = Path()
        let n = 40, lit = Int((min(1, max(0, part.isFinite ? part : 0)) * Double(n)).rounded())
        let c = CGPoint(x: r.midX, y: r.midY), out = min(r.width, r.height) / 2 - 1.5, inn = out - out * 0.2
        for i in 0..<n where (i < lit) == on {
            let a = Double(i) / Double(n) * 2 * .pi - .pi / 2
            let x = CGFloat(cos(a)), y = CGFloat(sin(a))
            p.move(to: CGPoint(x: c.x + x * inn, y: c.y + y * inn))
            p.addLine(to: CGPoint(x: c.x + x * out, y: c.y + y * out))
        }
        return p
    }
}

struct V2Ribbon: View {
    enum State: Equatable { case done, off, later, now(Double) }
    struct Piece: Equatable {
        var minutes: Double
        var state: State
    }

    let pieces: [Piece]
    var height: CGFloat = 9
    var gap: CGFloat = 3

    var body: some View {
        GeometryReader { g in
            let spots = lay(g.size.width)
            ZStack(alignment: .topLeading) {
                ForEach(pieces.indices, id: \.self) { i in piece(pieces[i], spots[i]) }
            }
        }
        .frame(height: height)
        .accessibilityHidden(true)
    }

    private func piece(_ p: Piece, _ s: (x: CGFloat, w: CGFloat)) -> some View {
        ZStack(alignment: .leading) {
            RoundedRectangle(cornerRadius: 2).fill(Color.white.opacity(ground(p.state)))
            if case .now(let part) = p.state {
                RoundedRectangle(cornerRadius: 2).fill(Color.white).frame(width: max(2, s.w * CGFloat(min(1, max(0, part)))))
            }
        }
        .frame(width: s.w, height: height)
        .offset(x: s.x)
    }

    private func ground(_ s: State) -> Double {
        switch s {
        case .done: return 1
        case .off: return 0.16
        case .later, .now: return 0.34
        }
    }

    private func lay(_ width: CGFloat) -> [(x: CGFloat, w: CGFloat)] {
        let n = pieces.count
        guard n > 0 else { return [] }
        let room = max(1, width - gap * CGFloat(n - 1)), least: CGFloat = 3
        let all = max(1, pieces.reduce(0) { $0 + max(1, $1.minutes) })
        var w: [CGFloat] = pieces.map { max(least, room * CGFloat(max(1, $0.minutes) / all)) }
        let over = w.reduce(0, +) / room
        if over > 1 { w = w.map { $0 / over } }
        var x: CGFloat = 0
        return w.map { v in
            defer { x += v + gap }
            return (x, v)
        }
    }
}

struct V2DayStrip: View {
    struct Day: Identifiable, Equatable {
        let id: String
        var letter: String
        var number: String
        var part: Double
        var today = false
    }

    let days: [Day]
    let picked: String
    let pick: (String) -> Void

    var body: some View {
        HStack(spacing: 0) {
            ForEach(days) { d in
                Button { V2.haptic(); pick(d.id) } label: { face(d) }
                    .buttonStyle(.plain)
                    .accessibilityLabel(d.today ? "Today, \(d.number)" : d.number)
                    .accessibilityValue("\(Int((d.part * 100).rounded())) percent done")
                    .accessibilityAddTraits(d.id == picked ? .isSelected : [])
            }
        }
        .padding(.horizontal, 14)
        .padding(.bottom, 12)
    }

    private func face(_ d: Day) -> some View {
        let on = d.id == picked
        return VStack(spacing: 3) {
            Text(d.letter).font(.system(size: 13.5, weight: on ? .semibold : .regular)).foregroundStyle(on ? Skin.ink : Skin.mut)
            Text(d.number).font(.system(size: 17, weight: on ? .semibold : .medium)).monospacedDigit()
                .foregroundStyle(on ? Skin.page : d.today ? Skin.act : Skin.ink)
                .frame(width: 36, height: 36)
                .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(on ? Skin.ink : Color.clear))
            V2Meter(d.part, on: d.today ? Skin.red : Skin.ink, off: Skin.soft2, height: 4).frame(width: 22).padding(.top, 3)
        }
        .frame(maxWidth: .infinity)
        .contentShape(Rectangle())
    }
}
