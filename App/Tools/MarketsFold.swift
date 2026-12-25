import SwiftUI

struct MktSmall {
    var name: String
    var price: String
    var change = ""
    var moved: Double? = nil
    var line: [Double] = []
    var part: Double = 1
    var color: Color = .white
    var spot: Anchor<CGRect>
    var open: (() -> Void)? = nil
}

private struct MktSmallKey: PreferenceKey {
    static let defaultValue: MktSmall? = nil
    static func reduce(value: inout MktSmall?, nextValue: () -> MktSmall?) { value = value ?? nextValue() }
}

extension View {
    func mktSmall(_ name: String, _ price: String, change: String = "", moved: Double? = nil, line: [Double], part: Double = 1,
                  color: Color = .white, open: (() -> Void)? = nil) -> some View {
        anchorPreference(key: MktSmallKey.self, value: .bounds) {
            MktSmall(name: name, price: price, change: change, moved: moved, line: line, part: part, color: color, spot: $0, open: open)
        }
    }
}

@Observable
final class MktSlide {
    static let small: CGFloat = 56
    private(set) var full: CGFloat = 0
    private(set) var y: CGFloat = 0
    @ObservationIgnored private var sheet: CGFloat?
    @ObservationIgnored private var tall: CGFloat = 0
    private(set) var room: CGFloat = 0
    @ObservationIgnored private(set) var raw: CGFloat = 0

    func top(_ h: CGFloat) { if abs(h - full) > 0.1 { full = h; settle() } }
    func content(_ f: CGRect) { sheet = f.minY; tall = f.height; settle() }
    func view(_ h: CGFloat) { if abs(h - room) > 0.1 { room = h } }

    private func settle() {
        guard let sheet, full > 0 else { return }
        raw = full - sheet
        let v = min(max(raw, 0), max(full - Self.small, 0))
        if v != y { y = v }
    }
    var rest: Bool? {
        MktPlot.rest(raw, full: full, small: Self.small, reach: full + tall - room).map { $0 > 0 }
    }
}

struct MktFoldPage<Top: View, Sheet: View>: View {
    let top: Top
    let sheet: Sheet
    @State private var slide = MktSlide()

    private enum Stop: Hashable { case up, small, half }
    static var shot: String? { MktFoldShot.move }

    var body: some View {
        VStack(spacing: 0) {
            Color.clear.frame(height: 1)
            ScrollViewReader { go in
                ScrollView {
                    VStack(alignment: .leading, spacing: 14) { sheet }
                        .padding(.horizontal, 16).padding(.top, 18).padding(.bottom, 32)
                        .frame(maxWidth: .infinity, minHeight: max(0, slide.room - MktSlide.small + 1), alignment: .topLeading)
                        .background(alignment: .top) { stops }
                        .onGeometryChange(for: CGRect.self) { $0.frame(in: .named("mktFold")) } action: { slide.content($0) }
                }
                .scrollDismissesKeyboard(.immediately)
                .safeAreaInset(edge: .top, spacing: 0) {
                    MktFoldTop(slide: slide, top: VStack(alignment: .leading, spacing: 0) { top }) { withAnimation(.snappy(duration: 0.35)) { go.scrollTo(Stop.up, anchor: .top) } }
                }
                .coordinateSpace(.named("mktFold"))
                .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { slide.view($0) }
                .background(Paper.page)
                .modifier(MktLetGo {
                    guard let small = slide.rest else { return }
                    withAnimation(.snappy(duration: 0.28)) { go.scrollTo(small ? Stop.small : Stop.up, anchor: .top) }
                })
                .task { await play(go) }
            }
        }
    }

    private var stops: some View {
        MktFoldStops(slide: slide) { d in
            VStack(spacing: 0) {
                Color.clear.frame(height: 1).id(Stop.up)
                Color.clear.frame(height: max(0, d / 2 - 1))
                Color.clear.frame(height: 1).id(Stop.half)
                Color.clear.frame(height: max(0, d / 2 - 1))
                Color.clear.frame(height: 1).id(Stop.small)
            }
        }
    }

    private func play(_ go: ScrollViewProxy) async {
        guard let s = Self.shot else { return }
        try? await Task.sleep(nanoseconds: 800_000_000)
        switch s {
        case "half", "small":
            for _ in 0..<20 {
                go.scrollTo(s == "half" ? Stop.half : Stop.small, anchor: .top)
                try? await Task.sleep(nanoseconds: 700_000_000)
            }
        default:
            withAnimation(.linear(duration: 0.4)) { go.scrollTo(Stop.half, anchor: UnitPoint(x: 0.5, y: -0.02)) }
        }
    }
}

enum MktFoldShot { nonisolated(unsafe) static var move: String? }

private struct MktFoldStops<Content: View>: View {
    let slide: MktSlide
    @ViewBuilder let content: (CGFloat) -> Content
    var body: some View { content(max(0, slide.full - MktSlide.small)) }
}

private struct MktLetGo: ViewModifier {
    let action: () -> Void
    init(_ action: @escaping () -> Void) { self.action = action }
    func body(content: Content) -> some View {
        if #available(iOS 18.0, *) {
            content.onScrollPhaseChange { old, new in if new == .idle, old != .idle { action() } }
        } else {
            content
        }
    }
}

private struct MktFoldTop<Top: View>: View {
    let slide: MktSlide
    let top: Top
    let up: () -> Void

    var body: some View {
        let f = MktPlot.fold(slide.y, full: slide.full, small: MktSlide.small)
        let open = slide.full < 1
        top
            .frame(maxWidth: .infinity, alignment: .leading)
            .opacity(1 - MktPlot.ramp(f.how, 0.2, 0.55))
            .allowsHitTesting(f.how < 0.1)
            .accessibilityHidden(f.how > 0.5)
            .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { slide.top($0) }
            .mask(alignment: .top) { Rectangle().frame(height: open ? nil : f.height) }
            .overlayPreferenceValue(MktSmallKey.self, alignment: .top) { s in
                if let s, f.how > 0 { GeometryReader { g in folding(s, g, f.how, f.height) } }
            }
            .background(alignment: .top) {
                VStack(spacing: 0) {
                    Rectangle().fill(TopBar.ground).frame(height: open ? nil : f.height)
                    if !Skin.v2, !open { MktCorners().fill(TopBar.ground).frame(height: MktCorners.drop) }
                }
                .allowsHitTesting(false)
            }
    }

    @ViewBuilder private func folding(_ s: MktSmall, _ g: GeometryProxy, _ how: Double, _ height: CGFloat) -> some View {
        let big = g[s.spot], w = g.size.width
        let tiny = CGRect(x: w - 16 - 104 - 10 - 72, y: 13, width: 72, height: 30)
        let shown = MktPlot.ramp(how, 0, 0.12)
        let r = CGRect(x: MktPlot.mix(big.minX, tiny.minX, how), y: MktPlot.mix(big.minY, tiny.minY, how),
                       width: MktPlot.mix(big.width, tiny.width, how), height: MktPlot.mix(big.height, tiny.height, how))
        ZStack(alignment: .topLeading) {
            Rectangle().fill(TopBar.ground).frame(width: big.width, height: big.height).offset(x: big.minX, y: big.minY)
                .opacity(shown * (1 - MktPlot.ramp(how, 0.4, 0.6))).allowsHitTesting(false)
            bar(s).frame(width: w, height: MktSlide.small)
                .opacity(MktPlot.ramp(how, 0.6, 1))
                .allowsHitTesting(how > 0.9).accessibilityHidden(how < 0.5)
            if s.line.count > 1 {
                MiniLine(values: s.line, color: s.color, fill: false)
                    .frame(width: r.width * s.part, height: r.height).offset(x: r.minX, y: r.minY)
                    .opacity(shown).allowsHitTesting(false).accessibilityHidden(true)
            }
        }
        .frame(width: w, height: height, alignment: .topLeading).clipped()
    }

    private func bar(_ s: MktSmall) -> some View {
        Button { Haptic.tap(); if let o = s.open { o() } else { up() } } label: {
            HStack(spacing: 10) {
                VStack(alignment: .leading, spacing: 1) {
                    Text(s.name).font(.system(size: 15, weight: .medium)).foregroundStyle(.white)
                    if !s.change.isEmpty { Text(s.change).font(.system(size: 13, weight: .medium)).monospacedDigit().foregroundStyle(MktInk.of(s.moved, top: true)) }
                }
                .lineLimit(1).minimumScaleFactor(0.85)
                Spacer(minLength: 82)
                Text(s.price).font(.system(size: 17, weight: .semibold)).monospacedDigit().foregroundStyle(.white)
                    .lineLimit(1).minimumScaleFactor(0.7).frame(width: 104, alignment: .trailing)
            }
            .padding(.horizontal, 16).frame(maxHeight: .infinity).contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityHint(s.open == nil ? "Goes back to the top of the page" : "Opens the chart")
    }
}

struct MktCorners: Shape {
    static let drop: CGFloat = 24
    func path(in r: CGRect) -> Path {
        Path(r).subtracting(TopBar.sheet.path(in: CGRect(x: r.minX, y: r.minY, width: r.width, height: r.height + 300)))
    }
}
