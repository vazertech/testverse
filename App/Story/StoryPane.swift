import SwiftUI
import UIKit

final class StoryDrawer: UIScrollView {
    var headroom: CGFloat = 452
    var openAt: CGFloat = 346
    weak var door: StoryDoor?

    override func point(inside point: CGPoint, with event: UIEvent?) -> Bool {
        super.point(inside: point, with: event) && point.y >= headroom
    }

    override func gestureRecognizerShouldBegin(_ g: UIGestureRecognizer) -> Bool {
        guard g === panGestureRecognizer else { return super.gestureRecognizerShouldBegin(g) }
        let v = panGestureRecognizer.velocity(in: self)
        guard abs(v.y) >= abs(v.x) else { return false }
        if let inner = door?.inner, inner.window != nil, contentOffset.y >= openAt - 1, inner.bounds.contains(g.location(in: inner)) {
            let atTop = inner.contentOffset.y <= -inner.adjustedContentInset.top + 0.5
            if !(atTop && v.y > 0) { return false }
        }
        return super.gestureRecognizerShouldBegin(g)
    }
}

@MainActor final class StoryPane: UIView, UIScrollViewDelegate {
    let tale: Tale
    let ring: StoryRing
    let state = StoryPaneState()
    let door = StoryDoor()
    let drawer = StoryDrawer()
    private(set) var fit: StoryFit
    var moved: () -> Void = {}
    var grabbed: () -> Void = {}
    var letGo: (Double) -> Void = { _ in }

    private let red = UIView(), sheet = UIView()
    private let face: UIHostingController<AnyView>, strip: UIHostingController<AnyView>
    private var page: UIHostingController<AnyView>?
    private let stripBox = StoryStripBox()
    private var pageTall: CGFloat = 0
    private var crossed = false

    var y: Double { Double(drawer.contentOffset.y) }
    var isPicture: Bool { tale.picture != nil }

    init(tale: Tale, ring: StoryRing, at: Int, of: Int, fit: StoryFit, voiced: Bool, muted: Bool,
         close: @escaping () -> Void, share: @escaping (StoryPane) -> Void, mute: @escaping () -> Void) {
        self.tale = tale; self.ring = ring; self.fit = fit
        door.room = fit.h - fit.slim - 24
        face = UIHostingController(rootView: AnyView(EmptyView()))
        strip = UIHostingController(rootView: AnyView(EmptyView()))
        super.init(frame: CGRect(x: 0, y: 0, width: fit.w, height: fit.h))
        state.voiced = voiced; state.muted = muted
        backgroundColor = StoryInk.pageUI
        clipsToBounds = true

        if let url = tale.picture {
            face.rootView = AnyView(StoryPicture(url: url, fit: fit))
        } else {
            face.rootView = AnyView(StoryFace(tale: tale, ring: ring.label, fit: fit, state: state))
        }
        strip.rootView = AnyView(Group {
            if tale.picture != nil {
                StoryPictureStrip(tale: tale, at: at, of: of, fit: fit, state: state, close: close, share: { [weak self] in self.map(share) })
            } else {
                StoryStrip(tale: tale, ring: ring, at: at, of: of, fit: fit, state: state, close: close, down: { [weak self] in self?.door.shut() },
                           share: { [weak self] in self.map(share) }, mute: mute)
            }
        })
        for h in [face, strip] { h.view.backgroundColor = .clear; h.safeAreaRegions = [] }

        red.backgroundColor = StoryInk.topUI
        if !isPicture { addSubview(red) }
        addSubview(face.view)
        if !isPicture {
            drawer.door = door
            drawer.delegate = self
            drawer.contentInsetAdjustmentBehavior = .never
            drawer.showsVerticalScrollIndicator = false
            drawer.alwaysBounceVertical = true
            drawer.delaysContentTouches = false
            drawer.backgroundColor = .clear
            addSubview(drawer)
            addGestureRecognizer(drawer.panGestureRecognizer)
            sheet.backgroundColor = StoryInk.pageUI
            drawer.addSubview(sheet)
            door.outer = drawer
        }
        stripBox.live = { [weak self] in self?.fit.slim ?? 0 }
        stripBox.addSubview(strip.view)
        addSubview(stripBox)
        lay()
    }
    required init?(coder: NSCoder) { fatalError("made in code") }

    func fill(in parent: UIViewController) {
        guard page == nil, !isPicture else { return }
        let body = tale.page(door)
        let h = UIHostingController(rootView: AnyView(StorySheet(door: door, width: fit.w, least: fit.h - fit.slim, tall: { [weak self] in self?.tall($0) }) { body }))
        h.view.backgroundColor = .clear
        h.safeAreaRegions = []
        parent.addChild(h)
        sheet.addSubview(h.view)
        h.didMove(toParent: parent)
        page = h
        h.view.frame = CGRect(x: 0, y: 0, width: fit.w, height: fit.h)
    }
    func adopt(_ parent: UIViewController) {
        for h in [face, strip] { parent.addChild(h); h.didMove(toParent: parent) }
    }
    func leave() {
        for h in [face, strip, page].compactMap({ $0 }) { h.willMove(toParent: nil); h.view.removeFromSuperview(); h.removeFromParent() }
        removeFromSuperview()
    }

    private func tall(_ t: CGFloat) {
        let t = max(t.rounded(.up), fit.h - fit.slim)
        guard abs(t - pageTall) > 0.5, t < 60_000 else { return }
        pageTall = t
        sheet.frame = CGRect(x: 0, y: fit.red, width: fit.w, height: t + 600)
        page?.view.frame = CGRect(x: 0, y: 0, width: fit.w, height: t)
        drawer.contentSize = CGSize(width: fit.w, height: fit.red + t)
    }

    private func lay() {
        red.frame = CGRect(x: 0, y: 0, width: fit.w, height: fit.red + 2)
        face.view.frame = isPicture ? bounds : CGRect(x: 0, y: 0, width: fit.w, height: fit.red)
        drawer.frame = bounds
        drawer.headroom = fit.red
        drawer.openAt = fit.open
        stripBox.frame = CGRect(x: 0, y: 0, width: fit.w, height: fit.red)
        strip.view.frame = stripBox.bounds
        if pageTall == 0 {
            sheet.frame = CGRect(x: 0, y: fit.red, width: fit.w, height: fit.h)
            drawer.contentSize = CGSize(width: fit.w, height: fit.red + fit.h - fit.slim)
        }
    }

    func shift(_ x: CGFloat) { face.view.transform = CGAffineTransform(translationX: isPicture ? 0 : x, y: 0) }

    func put(_ y: Double) { drawer.contentOffset = CGPoint(x: 0, y: max(0, y)) }

    func scrollViewDidScroll(_ s: UIScrollView) {
        if s.contentOffset.y < 0 { s.contentOffset.y = 0; return }
        let p = StoryMath.clamp(Double(s.contentOffset.y / max(fit.open, 1)))
        if state.pull != p { state.pull = p }
        let past = p > 0.5
        if past != crossed { crossed = past; if s.isTracking { StoryFeel.tick() } }
        let up = p > 0.98
        if door.isOpen != up { door.isOpen = up; if up { StoryFeel.land() } }
        if s.contentOffset.y > 1 { moved() }
    }
    func scrollViewWillBeginDragging(_ s: UIScrollView) { grabbed() }
    func scrollViewWillEndDragging(_ s: UIScrollView, withVelocity v: CGPoint, targetContentOffset t: UnsafeMutablePointer<CGPoint>) {
        let y = s.contentOffset.y
        if y < fit.open - 0.5 {
            t.pointee = s.contentOffset
            letGo(Double(v.y) * 1000)
        } else if t.pointee.y < fit.open {
            t.pointee.y = fit.open
        }
    }
}

private final class StoryStripBox: UIView {
    var live: () -> CGFloat = { 0 }
    override func point(inside p: CGPoint, with event: UIEvent?) -> Bool { p.y < live() + 9 }
}

private struct StorySheet<Page: View>: View {
    @ObservedObject var door: StoryDoor
    let width: CGFloat
    let least: CGFloat
    let tall: (CGFloat) -> Void
    @ViewBuilder var page: () -> Page

    var body: some View {
        VStack(spacing: 0) {
            Capsule().fill(StoryInk.grip).frame(width: 42, height: 5).padding(.top, 10).padding(.bottom, 9)
                .accessibilityHidden(true)
            page()
            Color.clear.frame(height: door.flush ? 0 : 48)
        }
        .frame(width: width, alignment: .top)
        .frame(minHeight: least, alignment: .top)
        .foregroundStyle(StoryInk.ink)
        .tint(StoryInk.act)
        .environmentObject(door)
        .background(StoryInk.page)
        .contentShape(Rectangle())
        .onTapGesture { if !door.isOpen { door.pull() } }
        .fixedSize(horizontal: false, vertical: true)
        .background(GeometryReader { g in
            Color.clear.onChange(of: g.size.height, initial: true) { _, h in DispatchQueue.main.async { tall(h) } }
        })
        .frame(maxHeight: .infinity, alignment: .top)
    }
}

private struct StoryPicture: View {
    let url: URL
    let fit: StoryFit
    var body: some View {
        Group {
            if url.isFileURL, let i = UIImage(contentsOfFile: url.path) {
                Image(uiImage: i).resizable().scaledToFill()
            } else {
                AsyncImage(url: url, transaction: Transaction(animation: .easeOut(duration: 0.2))) { p in
                    if let i = p.image { i.resizable().scaledToFill() } else { Color(white: 0.16) }
                }
            }
        }
        .frame(width: fit.w, height: fit.h).clipped()
        .overlay(alignment: .top) {
            LinearGradient(colors: [.black.opacity(0.5), .clear], startPoint: .top, endPoint: .bottom).frame(height: fit.top + 90)
        }
        .accessibilityLabel("Picture")
    }
}

private struct StoryPictureStrip: View {
    let tale: Tale
    let at: Int
    let of: Int
    let fit: StoryFit
    @ObservedObject var state: StoryPaneState
    var close: () -> Void
    var share: () -> Void
    var body: some View {
        VStack(spacing: 6) {
            HStack(spacing: 4) {
                ForEach(0..<max(of, 1), id: \.self) { i in
                    ZStack(alignment: .leading) {
                        Capsule().fill(.white.opacity(0.4))
                        if i < at { Capsule().fill(.white) } else if i == at { StoryPictureFill(clock: state.clock) }
                    }
                    .frame(height: 3)
                }
            }
            HStack(spacing: 0) {
                Text(tale.title).font(.system(size: 17, weight: .medium)).lineLimit(1)
                Spacer()
                Button(action: share) { Image(systemName: "square.and.arrow.up").frame(width: 44, height: 44).contentShape(Rectangle()) }.accessibilityLabel("Share")
                Button(action: close) { Image(systemName: "xmark").frame(width: 44, height: 44).contentShape(Rectangle()) }.accessibilityLabel("Close")
            }
            .font(.system(size: 19, weight: .medium)).buttonStyle(.plain)
            .padding(.leading, 6)
        }
        .padding(.horizontal, 14).padding(.top, fit.top)
        .frame(width: fit.w, height: fit.red, alignment: .top)
        .foregroundStyle(.white)
        .opacity(state.hold || state.still ? 0 : 1)
        .animation(.easeOut(duration: 0.16), value: state.hold)
    }
}
private struct StoryPictureFill: View {
    @ObservedObject var clock: StoryClockFace
    var body: some View { GeometryReader { g in Capsule().fill(.white).frame(width: g.size.width * StoryMath.clamp(clock.part)) } }
}

@MainActor enum StoryFeel {
    private static let small = UISelectionFeedbackGenerator()
    private static let soft = UIImpactFeedbackGenerator(style: .soft)
    private static let firm = UIImpactFeedbackGenerator(style: .rigid)
    static func ready() { small.prepare(); soft.prepare() }
    static func tick() { small.selectionChanged(); small.prepare() }
    static func land() { soft.impactOccurred(intensity: 0.75); soft.prepare() }
    static func shut() { firm.impactOccurred(intensity: 0.55) }
}
