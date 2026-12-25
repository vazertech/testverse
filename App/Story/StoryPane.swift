import Combine
import SwiftUI
import UIKit

final class StoryDrawer: UIScrollView {
    weak var door: StoryDoor?

    override func gestureRecognizerShouldBegin(_ g: UIGestureRecognizer) -> Bool {
        guard g === panGestureRecognizer else { return super.gestureRecognizerShouldBegin(g) }
        let v = panGestureRecognizer.velocity(in: self)
        guard abs(v.y) >= abs(v.x) else { return false }
        if let web = door?.inner, web.window != nil, web.bounds.contains(g.location(in: web)) { return false }
        return super.gestureRecognizerShouldBegin(g)
    }
}

@MainActor final class StoryPane: UIView {
    let tale: Tale
    let ring: StoryRing
    let state = StoryPaneState()
    let door = StoryDoor()
    let drawer = StoryDrawer()
    private(set) var fit: StoryFit
    private(set) var y = 0.0
    var fingered = false

    private let card = UIView(), sheet = UIView(), sky = UIView()
    private let face: UIHostingController<AnyView>, strip: UIHostingController<AnyView>, tools: UIHostingController<AnyView>
    private var page: UIHostingController<AnyView>?
    private let stripBox = StoryStripBox(), toolBox = StoryToolBox()
    private var pageTall: CGFloat = 0
    private var crossed = false
    private var eye: AnyCancellable?

    var isPicture: Bool { tale.picture != nil }
    var cardTop: CGFloat { isPicture ? 0 : fit.h - fit.red + CGFloat(y) }
    var reads: Bool {
        if isPicture { return false }
        if y > 2 || drawer.contentOffset.y + drawer.contentInset.top > 4 { return true }
        return (door.inner?.contentOffset.y ?? 0) > 4
    }

    init(tale: Tale, ring: StoryRing, at: Int, of: Int, fit: StoryFit, voiced: Bool, muted: Bool,
         close: @escaping () -> Void, share: @escaping (StoryPane) -> Void, mute: @escaping () -> Void) {
        self.tale = tale; self.ring = ring; self.fit = fit
        door.room = fit.h - fit.top
        door.floor = fit.low + 62
        face = UIHostingController(rootView: AnyView(EmptyView()))
        strip = UIHostingController(rootView: AnyView(EmptyView()))
        tools = UIHostingController(rootView: AnyView(EmptyView()))
        super.init(frame: CGRect(x: 0, y: 0, width: fit.w, height: fit.h))
        state.voiced = voiced; state.muted = muted
        backgroundColor = StoryInk.pageUI
        clipsToBounds = true

        if let url = tale.picture {
            face.rootView = AnyView(StoryPicture(url: url, fit: fit))
        } else {
            face.rootView = AnyView(StoryFace(tale: tale, ring: ring.label, fit: fit, state: state))
            tools.rootView = AnyView(StoryTools(name: tale.barTitle, door: door, close: close))
        }
        strip.rootView = AnyView(Group {
            if tale.picture != nil {
                StoryPictureStrip(tale: tale, at: at, of: of, fit: fit, state: state, close: close, share: { [weak self] in self.map(share) })
            } else {
                StoryStrip(tale: tale, ring: ring, at: at, of: of, fit: fit, state: state, close: close, up: { [weak self] in self?.door.shut() },
                           share: { [weak self] in self.map(share) }, mute: mute)
            }
        })
        for h in [face, strip, tools] { h.view.backgroundColor = .clear; h.safeAreaRegions = [] }
        stripBox.addSubview(strip.view)

        if isPicture {
            stripBox.live = fit.top + 56
            addSubview(face.view)
            addSubview(stripBox)
        } else {
            drawer.door = door
            drawer.contentInsetAdjustmentBehavior = .never
            drawer.showsVerticalScrollIndicator = false
            drawer.alwaysBounceVertical = true
            drawer.delaysContentTouches = false
            drawer.backgroundColor = .clear
            sheet.backgroundColor = StoryInk.pageUI
            drawer.addSubview(sheet)
            sky.backgroundColor = StoryInk.pageUI
            sky.isUserInteractionEnabled = false
            card.backgroundColor = StoryInk.topUI
            stripBox.live = fit.lid + 53
            toolBox.addSubview(tools.view)
            for v in [drawer, sky, toolBox, card] { addSubview(v) }
            card.addSubview(face.view)
            card.addSubview(stripBox)
            door.outer = drawer
            door.toTop = { [weak self] in self?.top(moving: true) }
            eye = door.$flush.removeDuplicates().sink { [weak self] on in self?.room(on) }
        }
        lay()
    }
    required init?(coder: NSCoder) { fatalError("made in code") }

    func fill(in parent: UIViewController) {
        guard page == nil, !isPicture else { return }
        let body = tale.page(door)
        let h = UIHostingController(rootView: AnyView(StorySheet(door: door, width: fit.w, least: fit.h - fit.top, tall: { [weak self] in self?.tall($0) }) { body }))
        h.view.backgroundColor = .clear
        h.safeAreaRegions = []
        parent.addChild(h)
        sheet.addSubview(h.view)
        h.didMove(toParent: parent)
        page = h
        h.view.frame = CGRect(x: 0, y: 0, width: fit.w, height: fit.h)
    }
    func adopt(_ parent: UIViewController) {
        for h in [face, strip, tools] { parent.addChild(h); h.didMove(toParent: parent) }
    }
    func leave() {
        eye = nil
        door.swap = {}; door.out = {}; door.again = {}
        for h in [face, strip, tools, page].compactMap({ $0 }) { h.willMove(toParent: nil); h.view.removeFromSuperview(); h.removeFromParent() }
        removeFromSuperview()
    }

    private func tall(_ t: CGFloat) {
        let t = max(t.rounded(.up), fit.h - fit.top)
        guard abs(t - pageTall) > 0.5, t < 60_000 else { return }
        pageTall = t
        sheet.frame = CGRect(x: 0, y: 0, width: fit.w, height: t + 600)
        page?.view.frame = CGRect(x: 0, y: 0, width: fit.w, height: t)
        drawer.contentSize = CGSize(width: fit.w, height: t)
    }
    private func room(_ web: Bool) {
        drawer.contentInset = UIEdgeInsets(top: fit.top, left: 0, bottom: web ? 0 : door.floor, right: 0)
        if web { top(moving: false) }
    }

    private func lay() {
        if isPicture {
            face.view.frame = bounds
            stripBox.frame = CGRect(x: 0, y: 0, width: fit.w, height: fit.red)
            strip.view.frame = stripBox.bounds
            return
        }
        drawer.frame = bounds
        sky.frame = CGRect(x: 0, y: 0, width: fit.w, height: fit.top)
        card.frame = CGRect(x: 0, y: fit.h - fit.red, width: fit.w, height: fit.red + 300)
        face.view.frame = CGRect(x: 0, y: 0, width: fit.w, height: fit.red)
        stripBox.frame = face.view.frame
        strip.view.frame = stripBox.bounds
        toolBox.frame = CGRect(x: 0, y: fit.h - fit.red - 58, width: fit.w, height: 46)
        tools.view.frame = toolBox.bounds
        toolBox.alpha = 0
        toolBox.isUserInteractionEnabled = false
        sheet.frame = CGRect(x: 0, y: 0, width: fit.w, height: fit.h)
        drawer.contentSize = CGSize(width: fit.w, height: fit.h - fit.top)
        top(moving: false)
    }

    func shift(_ x: CGFloat) { face.view.transform = CGAffineTransform(translationX: isPicture ? 0 : x, y: 0) }

    func top(moving: Bool) {
        drawer.setContentOffset(CGPoint(x: 0, y: -drawer.contentInset.top), animated: moving)
        if let web = door.inner, web.contentOffset.y > 0 { web.setContentOffset(.zero, animated: moving) }
    }

    func put(_ to: Double) {
        guard !isPicture else { return }
        y = to
        let p = StoryMath.clamp(to / max(Double(fit.open), 1))
        let t = CGAffineTransform(translationX: 0, y: CGFloat(to))
        card.transform = t
        toolBox.transform = t
        toolBox.alpha = CGFloat(StoryMath.part(p, 0.45, 0.95))
        toolBox.isUserInteractionEnabled = p > 0.6
        if state.pull != p { state.pull = p }
        let past = p > 0.5
        if past != crossed { crossed = past; if fingered { StoryFeel.tick() } }
        let down = p > 0.98
        if door.isOpen != down { door.isOpen = down; if state.live { StoryFeel.land() } }
    }
}

private final class StoryStripBox: UIView {
    var live: CGFloat = 0
    override func point(inside p: CGPoint, with event: UIEvent?) -> Bool { p.y >= 0 && p.y < live }
}
private final class StoryToolBox: UIView {
    override func point(inside p: CGPoint, with event: UIEvent?) -> Bool {
        bounds.contains(p) && (p.x < 66 || p.x > bounds.width - 66 || abs(p.x - bounds.midX) < 104)
    }
}

private struct StoryTools: View {
    let name: String
    @ObservedObject var door: StoryDoor
    var close: () -> Void

    var body: some View {
        HStack(spacing: 10) {
            Button(action: close) { round("xmark") }.accessibilityLabel("Close")
            Spacer(minLength: 0)
            if door.other.isEmpty {
                Button { door.toTop() } label: { pill }.accessibilityHint("To the top of the page")
            } else {
                Menu {
                    Button { door.swap() } label: { Label(door.other, systemImage: door.site.isEmpty ? "globe" : "text.alignleft") }
                    Button { door.out() } label: { Label("Open in Safari", systemImage: "safari") }
                } label: { pill }
            }
            Spacer(minLength: 0)
            if door.site.isEmpty { Color.clear.frame(width: 46, height: 46) } else {
                Button { door.again() } label: { round("arrow.clockwise") }.accessibilityLabel("Load again")
            }
        }
        .buttonStyle(.plain)
        .foregroundStyle(StoryInk.ink)
        .padding(.horizontal, 12)
        .frame(height: 46)
    }
    private func round(_ icon: String) -> some View {
        Image(systemName: icon).font(.system(size: 17, weight: .semibold)).frame(width: 46, height: 46)
            .background(.regularMaterial, in: Circle()).contentShape(Circle())
    }
    private var pill: some View {
        let full = door.site.isEmpty ? name : door.site
        let says: String = full.count > 20 ? String(full.prefix(19)) + "…" : full
        return Text(says).font(.system(size: 17, weight: .semibold)).lineLimit(1).fixedSize()
            .padding(.horizontal, 20).frame(height: 46)
            .background(.regularMaterial, in: Capsule()).contentShape(Capsule())
    }
}

private struct StorySheet<Page: View>: View {
    @ObservedObject var door: StoryDoor
    let width: CGFloat
    let least: CGFloat
    let tall: (CGFloat) -> Void
    @ViewBuilder var page: () -> Page

    var body: some View {
        VStack(spacing: 0) {
            Color.clear.frame(height: door.flush ? 0 : 8)
            page()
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
