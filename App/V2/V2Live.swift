import SwiftUI

enum Live {
    static let spring = Animation.spring(response: 0.45, dampingFraction: 0.84)
    static let rest = Skin.ink.opacity(0.2)
    static let gap: CGFloat = 8
    @MainActor static var still: Bool { UIAccessibility.isReduceMotionEnabled }
    @MainActor static func come(_ n: Int, of all: Int) -> Animation? { still ? nil : spring.delay(0.3 * Double(n) / Double(max(all, 1))) }
}

struct LiveTrace: ViewModifier {
    var at: (CGFloat) -> Void
    var ended: () -> Void = {}

    @ViewBuilder func body(content: Content) -> some View {
        if #available(iOS 18.0, *) {
            content.gesture(LiveTracePan(at: at, ended: ended))
        } else {
            content.simultaneousGesture(
                DragGesture(minimumDistance: 18)
                    .onChanged { v in
                        let w: CGFloat = v.translation.width
                        let h: CGFloat = v.translation.height
                        guard abs(w) > abs(h) * 1.6 else { return }
                        at(v.location.x)
                    }
                    .onEnded { _ in ended() }
            )
        }
    }
}

@available(iOS 18.0, *)
private struct LiveTracePan: UIGestureRecognizerRepresentable {
    typealias Coordinator = LiveTraceLock

    var at: (CGFloat) -> Void
    var ended: () -> Void

    func makeCoordinator(converter: CoordinateSpaceConverter) -> LiveTraceLock { LiveTraceLock() }

    func makeUIGestureRecognizer(context: Context) -> UIPanGestureRecognizer {
        let g = UIPanGestureRecognizer()
        g.maximumNumberOfTouches = 1
        g.delegate = context.coordinator
        return g
    }

    func handleUIGestureRecognizerAction(_ recognizer: UIPanGestureRecognizer, context: Context) {
        switch recognizer.state {
        case .began, .changed:
            at(context.converter.localLocation.x)
        case .ended, .cancelled, .failed:
            ended()
        default:
            break
        }
    }
}

@MainActor
private final class LiveTraceLock: NSObject, UIGestureRecognizerDelegate {
    func gestureRecognizerShouldBegin(_ g: UIGestureRecognizer) -> Bool {
        guard let p = g as? UIPanGestureRecognizer else { return false }
        let v: CGPoint = p.velocity(in: p.view)
        return abs(v.x) > abs(v.y) * 1.6
    }
}

struct LivePanel<Side: View, Content: View>: View {
    let icon: String
    let title: String
    var inset = false
    @ViewBuilder let side: () -> Side
    @ViewBuilder let content: () -> Content

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack(spacing: 7) {
                Image(systemName: icon).font(.system(size: 14, weight: .semibold)).frame(width: 18)
                Text(title).font(.system(size: 15.5, weight: .medium)).lineLimit(1).contentTransition(.numericText())
                Spacer(minLength: 8)
                side()
            }
            .frame(minHeight: 36)
            content()
        }
        .padding(.horizontal, inset ? 16 : V2.side)
        .padding(.top, 8)
        .padding(.bottom, 18)
        .frame(maxWidth: .infinity, alignment: .leading)
        .foregroundStyle(Skin.ink)
        .background(RoundedRectangle(cornerRadius: inset ? Skin.r(18) : 0, style: .continuous).fill(Skin.soft))
    }
}

struct LiveNumber: View {
    let text: String
    var unit = ""
    var size: CGFloat = 40

    init(_ text: String, unit: String = "", size: CGFloat = 40) {
        self.text = text
        self.unit = unit
        self.size = size
    }

    var body: some View {
        HStack(alignment: .firstTextBaseline, spacing: 6) {
            Text(text).font(.system(size: size, weight: .semibold)).kerning(-1).monospacedDigit()
                .lineLimit(1).minimumScaleFactor(0.5)
                .contentTransition(.numericText())
                .animation(Live.still ? nil : Live.spring, value: text)
            if !unit.isEmpty { Text(unit).font(.system(size: 16, weight: .medium)).foregroundStyle(Skin.mut).lineLimit(1) }
        }
    }
}

struct LiveSay: View {
    let main: String
    let rest: String
    var size: CGFloat = 26

    var body: some View {
        VStack(alignment: .leading, spacing: 1) {
            Text(main).font(.system(size: size, weight: .semibold)).kerning(-0.7).monospacedDigit()
            Text(rest).font(.system(size: 15)).foregroundStyle(Skin.mut).monospacedDigit()
        }
        .lineLimit(1).minimumScaleFactor(0.7)
        .contentTransition(.numericText())
        .animation(Live.still ? nil : .snappy(duration: 0.22), value: main + rest)
        .frame(maxWidth: .infinity, alignment: .leading)
        .accessibilityElement(children: .combine)
    }
}

struct LiveButton: View {
    let title: String
    let done: String
    let tone: V2Button.Tone
    let action: () -> Void
    @State private var on = false

    init(_ title: String, done: String = "Added", _ tone: V2Button.Tone = .red, action: @escaping () -> Void) {
        self.title = title
        self.done = done
        self.tone = tone
        self.action = action
    }

    var body: some View {
        V2Button(on ? done : title, icon: on ? "checkmark" : nil, tone, action: go)
            .contentTransition(.opacity)
            .accessibilityLabel(title)
    }

    private func go() {
        guard !on else { return }
        Haptic.done()
        withAnimation(.snappy(duration: 0.2)) { on = true }
        withAnimation(Live.still ? nil : Live.spring) { action() }
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: 1_000_000_000)
            withAnimation(.snappy(duration: 0.2)) { on = false }
        }
    }
}

struct LiveWay {
    let title: String
    let icon: String
    let go: () -> Void

    init(_ title: String, _ icon: String, go: @escaping () -> Void) {
        self.title = title
        self.icon = icon
        self.go = go
    }
}

struct LiveAsk<Extra: View>: View {
    let icon: String
    let title: String
    var line = ""
    var side = ""
    var live = false
    let yes: LiveWay
    var no: LiveWay?
    var tone: V2Button.Tone = .red
    var inset = false
    var bare = false
    var hold: CGFloat = 0
    var open: (() -> Void)?
    @ViewBuilder let extra: () -> Extra

    private var pad: CGFloat { inset ? 16 : V2.side }

    var body: some View {
        VStack(spacing: 0) {
            face
                .background(Skin.soft)
                .contentShape(Rectangle())
                .onTapGesture { if let open { V2.haptic(); open() } }
                .modifier(PulseDrag(right: { act() }, left: no.map { n in { other(n) } }, rightIcon: yes.icon, leftIcon: no?.icon ?? "",
                                    rightWord: yes.title, leftWord: no?.title ?? " ", hold: hold, far: true))
                .accessibilityElement(children: .combine)
                .accessibilityAddTraits(open == nil ? [] : .isButton)
            HStack(spacing: 8) {
                V2Button(yes.title, tone) { act() }
                if let no { V2Button(no.title, .gray) { other(no) } }
            }
            .padding(.horizontal, pad)
            .padding(.top, 12)
            .padding(.bottom, 16)
        }
        .foregroundStyle(Skin.ink)
        .background(Skin.soft)
        .clipShape(RoundedRectangle(cornerRadius: inset ? Skin.r(18) : 0, style: .continuous))
    }

    private var face: some View {
        VStack(alignment: .leading, spacing: 14) {
            HStack(alignment: .top, spacing: 14) {
                Image(systemName: icon).font(.system(size: 18, weight: .semibold)).contentTransition(.symbolEffect(.replace))
                    .foregroundStyle(live ? Color.white : Skin.ink)
                    .frame(width: 44, height: 44)
                    .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(live ? Skin.red : Skin.page))
                    .accessibilityHidden(true)
                words
                Spacer(minLength: 6)
                if !side.isEmpty {
                    Text(side).font(.system(size: 16, weight: .semibold)).monospacedDigit().lineLimit(1).fixedSize()
                        .contentTransition(.numericText()).padding(.top, 2)
                }
            }
            extra()
        }
        .padding(.horizontal, pad)
        .padding(.top, bare ? 4 : 16)
        .padding(.bottom, 6)
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    private var words: some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(title).font(.system(size: 19, weight: .semibold)).kerning(-0.2).lineLimit(3)
            if !line.isEmpty { Text(line).font(.system(size: 15)).foregroundStyle(Skin.mut).monospacedDigit().lineLimit(2) }
        }
        .multilineTextAlignment(.leading)
        .fixedSize(horizontal: false, vertical: true)
        .frame(minHeight: 44, alignment: .leading)
        .id(title)
        .transition(Live.still ? .opacity : .asymmetric(insertion: .move(edge: .bottom).combined(with: .opacity), removal: .opacity))
    }

    private func act() {
        Haptic.done()
        withAnimation(Live.still ? nil : Live.spring) { yes.go() }
    }

    private func other(_ n: LiveWay) { withAnimation(Live.still ? nil : Live.spring) { n.go() } }
}

extension LiveAsk where Extra == EmptyView {
    init(icon: String, title: String, line: String = "", side: String = "", live: Bool = false, yes: LiveWay, no: LiveWay? = nil,
         tone: V2Button.Tone = .red, inset: Bool = false, bare: Bool = false, hold: CGFloat = 0, open: (() -> Void)? = nil) {
        self.init(icon: icon, title: title, line: line, side: side, live: live, yes: yes, no: no, tone: tone, inset: inset, bare: bare, hold: hold,
                  open: open, extra: { EmptyView() })
    }
}

struct LiveColumns: View {
    struct Bar: Identifiable, Equatable {
        var id: String
        var name = ""
        var value: Double
        var said: String
        var red = false
        var ahead = false
    }
    let name: String
    let bars: [Bar]
    @Binding var pick: Int
    var height: CGFloat = 120
    var goal: Double?
    var ended: ((Int) -> Void)?
    @State private var up = false

    private var gap: CGFloat { bars.count <= 8 ? 5 : bars.count <= 16 ? 4 : 2 }
    private var most: Double { max(bars.map(\.value).max() ?? 0, goal ?? 0, 0) }
    private var least: Double { min(bars.map(\.value).min() ?? 0, 0) }
    private var span: Double { max(most - least, 0.0001) }
    private var grown: Bool { up || Live.still }

    private func high(_ v: Double) -> CGFloat { max(CGFloat(abs(v) / span) * height, 3) }

    var body: some View {
        VStack(spacing: 8) {
            GeometryReader { g in plot(g.size.width) }.frame(height: height)
            if bars.contains(where: { !$0.name.isEmpty }) { names }
        }
        .padding(.top, 14)
        .onAppear { up = true }
        .accessibilityElement()
        .accessibilityLabel(name)
        .accessibilityValue(bars.indices.contains(pick) ? bars[pick].said : "")
        .accessibilityAdjustableAction { d in
            take(pick + (d == .increment ? 1 : -1))
            ended?(pick)
        }
    }

    private func plot(_ width: CGFloat) -> some View {
        let one: CGFloat = (width + gap) / CGFloat(max(bars.count, 1))
        let base: CGFloat = CGFloat(-least / span) * height
        return ZStack(alignment: .bottomLeading) {
            ForEach(Array(bars.enumerated()), id: \.element.id) { n, b in column(b, n, one, base) }
            if let goal, goal > 0 { across(base + CGFloat(goal / span) * height, width) }
        }
        .frame(width: width, height: height, alignment: .bottomLeading)
        .contentShape(Rectangle())
        .onTapGesture { p in
            take(Int(p.x / one))
            ended?(pick)
        }
        .modifier(LiveTrace(at: { x in take(Int(x / one)) }, ended: { ended?(pick) }))
    }

    private func ink(_ b: Bar, _ on: Bool) -> Color {
        if b.ahead { return Skin.ink.opacity(0.08) }
        if b.red { return Skin.red.opacity(on || bars.filter(\.red).count == 1 ? 1 : 0.45) }
        return on && b.value != 0 ? Skin.ink : Live.rest
    }

    private func column(_ b: Bar, _ n: Int, _ one: CGFloat, _ base: CGFloat) -> some View {
        let h: CGFloat = grown ? high(b.value) : 3
        return Rectangle().fill(ink(b, n == pick))
            .frame(width: max(one - gap, 1), height: h)
            .offset(x: CGFloat(n) * one, y: b.value < 0 ? h - base : -base)
            .animation(Live.come(n, of: bars.count), value: up)
            .animation(Live.still ? nil : Live.spring, value: b.value)
    }

    private func across(_ y: CGFloat, _ width: CGFloat) -> some View {
        Path { p in
            p.move(to: .zero)
            p.addLine(to: CGPoint(x: width, y: 0))
        }
        .stroke(Skin.ink.opacity(0.6), style: StrokeStyle(lineWidth: 1, dash: [3, 4]))
        .frame(width: width, height: 1)
        .offset(y: -y)
        .allowsHitTesting(false)
    }

    private var names: some View {
        HStack(spacing: gap) {
            ForEach(Array(bars.enumerated()), id: \.element.id) { n, b in
                Text(b.name.isEmpty ? " " : b.name).font(.system(size: 13, weight: n == pick ? .semibold : .regular)).fixedSize()
                    .foregroundStyle(n == pick ? Skin.ink : Skin.mut)
                    .frame(minWidth: 0, maxWidth: .infinity)
            }
        }
    }

    private func take(_ n: Int) {
        let i = min(max(n, 0), bars.lastIndex { !$0.ahead } ?? bars.count - 1)
        guard bars.indices.contains(i), i != pick else { return }
        V2.haptic()
        withAnimation(Live.still ? nil : .snappy(duration: 0.18)) { pick = i }
    }
}

struct LiveGlasses: View {
    let have: Double
    let goal: Double
    let asked: Int
    let ask: (Int) -> Void
    @State private var up = false

    private var count: Int { min(max(Int((goal / 0.25).rounded(.up)), 4), 16) }
    private var each: Double { goal / Double(count) }

    var body: some View {
        GeometryReader { g in
            HStack(spacing: 5) { ForEach(0..<count, id: \.self) { i in glass(i) } }
                .contentShape(Rectangle())
                .onTapGesture { p in reach(p.x / g.size.width) }
                .modifier(LiveTrace(at: { x in reach(x / g.size.width) }))
        }
        .frame(height: 46)
        .onAppear { up = true }
        .accessibilityElement()
        .accessibilityLabel("Water to add")
        .accessibilityValue(asked == 0 ? "None" : "\(asked) millilitres")
        .accessibilityAdjustableAction { d in ask(min(max(asked + (d == .increment ? 250 : -250), 0), 2000)) }
    }

    private func glass(_ i: Int) -> some View {
        let on = up || Live.still
        let full: Double = on ? min(max(have / each - Double(i), 0), 1) : 0
        let more: Double = min(max((have + Double(asked) / 1000) / each - Double(i), 0), 1)
        return GeometryReader { g in
            ZStack(alignment: .bottom) {
                Live.rest
                Rectangle().fill(Skin.ink.opacity(0.45)).frame(height: g.size.height * CGFloat(more))
                Rectangle().fill(Skin.ink).frame(height: g.size.height * CGFloat(full))
            }
        }
        .clipShape(LiveGlass())
        .animation(Live.come(i, of: count), value: up)
        .animation(Live.still ? nil : .snappy(duration: 0.3), value: have)
        .animation(Live.still ? nil : .snappy(duration: 0.18), value: asked)
    }

    private func reach(_ k: CGFloat) {
        let n = min(max(Int((Double(k) * Double(count)).rounded(.up)), 0), count)
        let ml: Int = Int(((Double(n) * each - have) * 20).rounded()) * 50
        ask(min(max(ml, 0), 2000))
    }
}

private struct LiveGlass: Shape {
    func path(in r: CGRect) -> Path {
        let lean: CGFloat = r.width * 0.11, c: CGFloat = min(r.width * 0.2, 5)
        var p = Path()
        p.move(to: CGPoint(x: r.minX, y: r.minY))
        p.addLine(to: CGPoint(x: r.maxX, y: r.minY))
        p.addLine(to: CGPoint(x: r.maxX - lean, y: r.maxY - c))
        p.addQuadCurve(to: CGPoint(x: r.maxX - lean - c, y: r.maxY), control: CGPoint(x: r.maxX - lean, y: r.maxY))
        p.addLine(to: CGPoint(x: r.minX + lean + c, y: r.maxY))
        p.addQuadCurve(to: CGPoint(x: r.minX + lean, y: r.maxY - c), control: CGPoint(x: r.minX + lean, y: r.maxY))
        p.closeSubpath()
        return p
    }
}
