import SwiftUI
import UIKit
import UIKit.UIGestureRecognizerSubclass

@MainActor final class StoryStage: UIViewController, UIGestureRecognizerDelegate {
    static private(set) var now: StoryStage?
    private static var window: UIWindow?

    static func open(_ rings: [StoryRing], at ring: String, tale: String? = nil, from: CGRect?, face: ((StoryRing) -> AnyView)? = nil,
                     place: (@MainActor (String) async -> CGRect?)? = nil, saw: @escaping (StoryRing, Tale) -> Void = { _, _ in }, closed: @escaping () -> Void = {}) {
        guard now == nil, let r = rings.firstIndex(where: { $0.id == ring }),
              let scene = UIApplication.shared.connectedScenes.compactMap({ $0 as? UIWindowScene }).first(where: { $0.activationState != .background }) else { return }
        let s = StoryStage(rings, r, tale, from, face, place, saw, closed)
        let w = UIWindow(windowScene: scene)
        w.windowLevel = .normal + 1
        w.backgroundColor = .clear
        w.rootViewController = s
        w.isHidden = false
        window = w
        now = s
    }
    static func drop() { now?.finish() }

    private struct Spot { let ring: Int; let at: Int; let of: Int; let tale: Tale }
    private struct Box: Equatable { var x = 0.0, y = 0.0, w = 0.0, h = 0.0, r = 0.0
        var list: [Double] { [x, y, w, h, r] }
        init(_ c: CGRect, _ radius: Double) { x = c.minX; y = c.minY; w = c.width; h = c.height; r = radius }
        init(_ l: [Double]) { x = l[0]; y = l[1]; w = l[2]; h = l[3]; r = l[4] }
    }
    private struct Pull { var goal: Double; var v: Double; var spring: StorySpring; var near: Double }

    private var rings: [StoryRing]
    private var spots: [Spot] = []
    private var cur = 0
    private var pos = 0.0
    private var side: Pull?
    private var box = Box(.zero, 0)
    private var boxPull: [Pull]?
    private var closing = false
    private var pagePull: Pull?
    private var panes: [String: StoryPane] = [:]
    private var places: [String: CGRect] = [:]
    private let place: (@MainActor (String) async -> CGRect?)?
    private let face: ((StoryRing) -> AnyView)?
    private let saw: (StoryRing, Tale) -> Void
    private let closed: () -> Void

    private let dim = UIView(), halo = UIView(), card = UIView(), inner = UIView(), cover = UIView()
    private var disc: UIViewController?
    private var link: CADisplayLink?
    private var last = 0.0, fast = false
    private var run = 0.0
    private var settledFor = 0.0
    private var down = false, held = false, away = false, sharing = false, ended = false
    private var fit = StoryFit()
    private let pan = UIPanGestureRecognizer(), hold = UILongPressGestureRecognizer(), tap = UITapGestureRecognizer(), touch = StoryTouch()
    private enum Way { case side, card, close, none }
    private var way = Way.none
    private var pos0 = 0.0, card0 = 0.0, box0 = Box(.zero, 0), grab = CGPoint.zero
    private var reading: Int?
    private let voice = StoryVoice()
    private var loading: Set<String> = []
    private var calm: Bool { UIAccessibility.isReduceMotionEnabled }

    private init(_ rings: [StoryRing], _ r: Int, _ tale: String?, _ from: CGRect?, _ face: ((StoryRing) -> AnyView)?, _ place: (@MainActor (String) async -> CGRect?)?,
                 _ saw: @escaping (StoryRing, Tale) -> Void, _ closed: @escaping () -> Void) {
        self.rings = rings; self.face = face; self.place = place; self.saw = saw; self.closed = closed
        super.init(nibName: nil, bundle: nil)
        spots = Self.lay(rings)
        cur = spots.firstIndex { $0.ring == r && (tale == nil || $0.tale.id == tale) } ?? spots.firstIndex { $0.ring == r } ?? 0
        pos = Double(cur)
        if let from { places[rings[r].id] = from }
    }
    required init?(coder: NSCoder) { fatalError("made in code") }

    private static func lay(_ rings: [StoryRing]) -> [Spot] {
        var out: [Spot] = []
        for (i, r) in rings.enumerated() {
            let tales = r.tales.isEmpty ? [Tale.waiting(r)] : r.tales
            for (k, t) in tales.enumerated() { out.append(Spot(ring: i, at: k, of: tales.count, tale: t)) }
        }
        return out
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .clear
        view.accessibilityViewIsModal = true
        dim.backgroundColor = .black
        dim.alpha = 0
        halo.isUserInteractionEnabled = false
        halo.layer.borderColor = StoryInk.topUI.resolvedColor(with: traitCollection).cgColor
        card.clipsToBounds = true
        card.layer.cornerCurve = .continuous
        card.backgroundColor = StoryInk.topUI
        inner.layer.anchorPoint = .zero
        cover.isUserInteractionEnabled = false
        cover.backgroundColor = StoryInk.topUI
        for v in [dim, halo, card] { view.addSubview(v) }
        card.addSubview(inner)
        card.addSubview(cover)

        pan.addTarget(self, action: #selector(panned))
        pan.maximumNumberOfTouches = 1
        hold.addTarget(self, action: #selector(heldDown))
        hold.minimumPressDuration = 0.2
        hold.allowableMovement = 9
        tap.addTarget(self, action: #selector(tapped))
        touch.changed = { [weak self] on in self?.touched(on) }
        for g in [pan, hold, tap, touch] as [UIGestureRecognizer] { g.delegate = self; card.addGestureRecognizer(g) }

        voice.changed = { [weak self] in self?.voiceChanged() }
        let c = NotificationCenter.default
        c.addObserver(self, selector: #selector(goAway), name: UIApplication.willResignActiveNotification, object: nil)
        c.addObserver(self, selector: #selector(comeBack), name: UIApplication.didBecomeActiveNotification, object: nil)
        StoryFeel.ready()
    }

    private var started = false
    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        dim.frame = view.bounds
        let f = StoryFit(w: view.bounds.width, h: view.bounds.height, top: max(view.window?.safeAreaInsets.top ?? view.safeAreaInsets.top, 20),
                         sole: (view.window?.safeAreaInsets.bottom ?? view.safeAreaInsets.bottom) > 0 ? 18 : 0)
        guard f.w > 0, !started || f != fit else { return }
        fit = f
        inner.bounds = CGRect(x: 0, y: 0, width: f.w, height: f.h)
        if started {
            panes.values.forEach { $0.leave() }
            panes = [:]
            box = full; boxPull = nil
            arrange(); draw()
            return
        }
        started = true
        arrange()
        let from = home(rings[spots[cur].ring].id)
        showDisc()
        if calm {
            box = full; card.alpha = 0; draw()
            UIView.animate(withDuration: 0.22) { self.card.alpha = 1; self.dim.alpha = 1 } completion: { _ in self.arrived() }
        } else {
            box = from; draw()
            go(to: full, .open, speed: [0, 0, 0, 0, 0])
        }
        let l = CADisplayLink(target: StoryTick { [weak self] in self?.tick($0) }, selector: #selector(StoryTick.fire(_:)))
        l.add(to: .main, forMode: .common)
        link = l
    }

    private var full: Box { Box(CGRect(x: 0, y: 0, width: fit.w, height: fit.h), 0) }
    private var bezel: Double { fit.top > 40 ? 52 : 10 }

    private func home(_ id: String) -> Box {
        if let r = places[id], r.width > 8, view.bounds.insetBy(dx: -20, dy: -20).intersects(r) { return Box(r, face == nil ? Double(min(r.width, r.height)) / 2 : 0) }
        let s = 56.0
        return Box(CGRect(x: (Double(fit.w) - s) / 2, y: Double(fit.h) + 30, width: s, height: s), face == nil ? s / 2 : 0)
    }

    private func showDisc() {
        let r = rings[spots[cur].ring]
        disc?.view.removeFromSuperview()
        if let face {
            let h = UIHostingController(rootView: face(r)), b = home(r.id)
            h.view.backgroundColor = .clear
            h.safeAreaRegions = []
            cover.addSubview(h.view)
            h.view.bounds = CGRect(x: 0, y: 0, width: b.w, height: max(b.h, b.w))
            disc = h
            return
        }
        let h = UIHostingController(rootView: StoryDisc(ring: r))
        h.view.backgroundColor = .clear
        h.safeAreaRegions = []
        cover.addSubview(h.view)
        let s = min(max(home(r.id).w, 40), 90)
        h.view.bounds = CGRect(x: 0, y: 0, width: s, height: s)
        disc = h
    }

    private func draw() {
        let from = home(rings[spots[cur].ring].id), t = StoryMath.part(box.w, min(from.w, Double(fit.w) - 1), Double(fit.w))
        let s = max(box.w, 1) / Double(fit.w)
        CATransaction.begin(); CATransaction.setDisableActions(true)
        card.frame = CGRect(x: box.x, y: box.y, width: max(box.w, 1), height: max(box.h, 1))
        card.layer.cornerRadius = CGFloat(min(max(box.r, 0), min(box.w, box.h) / 2))
        inner.transform = CGAffineTransform(scaleX: s, y: s)
        let shown = min(Double(fit.h), box.h / s)
        inner.layer.position = CGPoint(x: 0, y: -min(Double(fit.h) - shown, Double(pane?.cardTop ?? 0)) * s)
        let fade = 1 - StoryMath.part(t, 0.02, 0.34)
        cover.frame = card.bounds
        cover.alpha = fade
        if let d = disc?.view {
            let g = min(box.w / max(Double(d.bounds.width), 1), face == nil ? 2.4 : 9)
            d.center = CGPoint(x: card.bounds.midX, y: face == nil ? card.bounds.midY : d.bounds.height * g / 2)
            d.transform = CGAffineTransform(scaleX: g, y: g)
        }
        let out = 4 + 10 * t
        halo.frame = card.frame.insetBy(dx: -out, dy: -out)
        halo.layer.cornerRadius = card.layer.cornerRadius + CGFloat(out)
        halo.layer.borderWidth = 2.5
        halo.alpha = calm || face != nil ? 0 : 1 - StoryMath.part(t, 0.05, 0.5)
        if !calm { dim.alpha = pow(StoryMath.clamp(t), 2.4) }
        CATransaction.commit()
        clock()
    }

    private var digits: UIStatusBarStyle?
    private func clock() {
        let over = box.y < Double(fit.top) / 2 && box.w > Double(fit.w) * 0.8
        let light = pane?.isPicture ?? false || traitCollection.userInterfaceStyle == .dark
        let want: UIStatusBarStyle? = over ? (light ? .lightContent : .darkContent) : dim.alpha > 0.5 ? .lightContent : nil
        guard want != digits else { return }
        digits = want
        if let want { UIApplication.shared.statusBarStyle = want } else { StatusBar.back() }
    }

    private func arrange() {
        let want = Set((cur - 1...cur + 1).filter { spots.indices.contains($0) } + [Int(pos.rounded(.down)), Int(pos.rounded(.up))].filter { spots.indices.contains($0) })
        let ids = Set(want.map { spots[$0].tale.id })
        for (id, p) in panes where !ids.contains(id) { p.leave(); panes[id] = nil }
        for i in want.sorted(by: { abs($0 - cur) < abs($1 - cur) }) where panes[spots[i].tale.id] == nil {
            let s = spots[i], r = rings[s.ring]
            let p = StoryPane(tale: s.tale, ring: r, at: s.at, of: s.of, fit: fit, voiced: s.tale.voice != nil, muted: voice.muted,
                              close: { [weak self] in self?.leave() }, share: { [weak self] in self?.share($0) }, mute: { [weak self] in self?.voice.toggle() })
            p.adopt(self)
            inner.addSubview(p)
            p.drawer.panGestureRecognizer.require(toFail: pan)
            p.door.pull = { [weak self, weak p] in if let p { self?.page(p, up: true) } }
            p.door.shut = { [weak self, weak p] in if let p { self?.page(p, up: false) } }
            p.door.leave = { [weak self] act in self?.leave(then: act) }
            p.door.go = { [weak self] id in
                guard let self, let to = self.spots.firstIndex(where: { $0.tale.id == id }), to != self.cur else { return }
                self.step(to - self.cur, by: .itself)
            }
            panes[s.tale.id] = p
        }
        pane?.fill(in: self)
        line()
    }
    private var pane: StoryPane? { spots.indices.contains(cur) ? panes[spots[cur].tale.id] : nil }

    private func line() {
        CATransaction.begin(); CATransaction.setDisableActions(true)
        for (i, s) in spots.enumerated() {
            guard let p = panes[s.tale.id] else { continue }
            let d = Double(i) - pos
            p.isHidden = abs(d) > 1.02
            p.transform = CGAffineTransform(translationX: d * (Double(fit.w) + 6), y: 0)
            p.drift(calm ? 0 : d * 46)
        }
        CATransaction.commit()
    }

    private func tick(_ l: CADisplayLink) {
        let dt = last == 0 ? 1.0 / 120 : min(max(l.targetTimestamp - last, 0), 1.0 / 20)
        last = l.targetTimestamp
        var moving = false
        if let g = side {
            moving = true
            let n = g.spring.step(pos, g.v, to: g.goal, dt)
            pos = n.x; side?.v = n.v
            if StorySpring.rests(n.x, n.v, g.goal, near: 0.0015) { pos = g.goal; side = nil; arrange(); others() } else { line() }
        }
        if let g = pagePull, let p = pane {
            moving = true
            let n = g.spring.step(p.y, g.v, to: g.goal, dt)
            pagePull?.v = n.v
            if StorySpring.rests(n.x, n.v, g.goal, near: 0.4) { pagePull = nil; p.put(g.goal) } else { p.put(n.x) }
        }
        if let g = boxPull {
            moving = true
            var l = box.list, rest = true, next = g
            for i in l.indices {
                let n = g[i].spring.step(l[i], g[i].v, to: g[i].goal, dt)
                l[i] = n.x; next[i].v = n.v
                if !StorySpring.rests(n.x, n.v, g[i].goal, near: 0.6) { rest = false }
            }
            box = Box(l)
            boxPull = next
            if closing, box.w < (home(rings[spots[cur].ring].id).w + 3) { rest = true }
            if rest { boxPull = nil; box = Box(g.map(\.goal)); draw(); if closing { finish() } else { arrived() }; return }
            draw()
        }
        time(dt)
        let quick = moving || down
        if quick != fast {
            fast = quick
            l.preferredFrameRateRange = quick ? CAFrameRateRange(minimum: 80, maximum: 120, preferred: 120) : CAFrameRateRange(minimum: 24, maximum: 60, preferred: 60)
        }
    }

    private func arrived() {
        guard !closing else { return }
        begin()
    }

    private func begin() {
        run = 0; settledFor = 0
        for (id, p) in panes {
            let on = id == spots[cur].tale.id
            if p.state.live != on { p.state.live = on }
            if p.door.isLive != on { p.door.isLive = on }
            p.state.clock.part = 0
            if !on { p.state.hold = false; p.state.read = nil }
        }
        if side == nil { others() } else if let p = pane, p.y > 0 { page(p, up: false) }
        pane?.fill(in: self)
        clock()
        voice.play(spots[cur].tale.voice)
        near()
    }

    private func others() {
        for (id, p) in panes where id != spots[cur].tale.id && p.reads { p.put(0); p.top(moving: false) }
    }

    private func time(_ dt: Double) {
        guard !closing, boxPull == nil, let p = pane, spots.indices.contains(cur) else { return }
        let t = spots[cur].tale, still = side == nil && !down && !held && !away && !sharing && !p.reads && !UIAccessibility.isVoiceOverRunning
        if side == nil, !away { settledFor += dt }
        if settledFor > 0.5, settledFor - dt <= 0.5 { saw(rings[spots[cur].ring], t); StoryFeel.ready(); panes.values.forEach { $0.fill(in: self) } }
        if t.isWaiting { return }
        if voice.on {
            voice.wait(held || away || sharing)
            p.state.clock.part = voice.part
            let c = voice.caption
            if p.state.caption != c { p.state.caption = c }
            if voice.done, still { step(1, by: .itself) }
            return
        }
        if still { run += dt }
        p.state.clock.part = min(run / max(t.seconds, 1), 1)
        if run >= t.seconds { step(1, by: .itself) }
    }

    private enum By { case tap, itself, finger(Double) }
    private func step(_ n: Int, by how: By) {
        let to = cur + n
        if to < 0 {
            run = 0
            voice.again()
            if case .finger(let v) = how { side = Pull(goal: Double(cur), v: v, spring: .side, near: 0) }
            return
        }
        guard to < spots.count else { return leave() }
        let same = spots[to].ring == spots[cur].ring
        pagePull = nil
        cur = to
        run = 0
        voice.stop()
        StoryFeel.tick()
        var v = 0.0
        if case .finger(let s) = how { v = s }
        arrange()
        showDisc()
        if calm || (same && { if case .tap = how { return true }; return false }()) {
            side = nil
            pos = Double(cur)
            arrange()
        } else {
            side = Pull(goal: Double(cur), v: v, spring: .side, near: 0)
        }
        begin()
    }

    private func near() {
        let me = spots[cur].ring
        for i in [me, me + 1, me - 1] where rings.indices.contains(i) && rings[i].tales.isEmpty && !loading.contains(rings[i].id) {
            guard let load = rings[i].load else { continue }
            let id = rings[i].id
            loading.insert(id)
            Task { [weak self] in
                let got = await load()
                self?.filled(id, got)
            }
        }
        guard let place else { return }
        let id = rings[me].id
        Task { [weak self] in
            let r = await place(id)
            self?.places[id] = r
        }
    }
    private func filled(_ id: String, _ tales: [Tale]) {
        guard !closing, let i = rings.firstIndex(where: { $0.id == id }) else { return }
        loading.remove(id)
        let here = spots[cur].tale.id, wasIn = spots[cur].ring == i, before = cur
        rings[i].tales = tales.isEmpty ? [Tale.nothing(rings[i])] : tales
        spots = Self.lay(rings)
        cur = spots.firstIndex { wasIn ? $0.ring == i : $0.tale.id == here } ?? min(before, spots.count - 1)
        let by = Double(cur - before)
        pos += by
        if side != nil { side?.goal += by }
        arrange()
        if wasIn { begin() }
    }

    private func page(_ p: StoryPane, up: Bool, speed: Double = 0) {
        guard p === pane else { return }
        let goal = up ? Double(fit.open) : 0
        if calm { pagePull = nil; UIView.animate(withDuration: 0.2) { p.put(goal) }; return }
        pagePull = Pull(goal: goal, v: speed, spring: .page, near: 0)
    }

    private func leave() { leave(then: {}) }
    private func leave(then act: @escaping () -> Void) {
        guard !closing else { return }
        after = act
        shut(speed: [0, 0, 0, 0, 0])
    }
    private var after: () -> Void = {}

    private func shut(speed v: [Double]) {
        closing = true
        side = nil; pagePull = nil
        voice.stop()
        StoryFeel.shut()
        if calm { UIView.animate(withDuration: 0.2) { self.card.alpha = 0; self.dim.alpha = 0 } completion: { _ in self.finish() }; return }
        go(to: home(rings[spots[cur].ring].id), .shut, speed: v)
    }
    private func go(to b: Box, _ s: StorySpring, speed: [Double]) {
        boxPull = zip(b.list, speed).map { Pull(goal: $0, v: $1, spring: s, near: 0) }
    }
    private func finish() {
        guard !ended else { return }
        ended = true
        StatusBar.back()
        link?.invalidate(); link = nil
        voice.stop()
        NotificationCenter.default.removeObserver(self)
        panes.values.forEach { $0.leave() }
        panes = [:]
        Self.window?.isHidden = true
        Self.window?.rootViewController = nil
        Self.window = nil
        Self.now = nil
        closed()
        let act = after
        after = {}
        act()
    }

    private var up: Bool { (pane?.y ?? 0) < 4 }
    private func onCard(_ at: CGPoint) -> Bool { at.y >= (pane?.cardTop ?? 0) }

    func gestureRecognizerShouldBegin(_ g: UIGestureRecognizer) -> Bool {
        let at = g.location(in: inner)
        if g === pan {
            guard boxPull == nil || !closing else { return true }
            let t = pan.translation(in: inner), v = pan.velocity(in: view)
            guard !held, onCard(CGPoint(x: at.x - t.x, y: at.y - t.y)) else { return false }
            return !(pane?.isPicture ?? true) || abs(v.x) > abs(v.y) || v.y > 0
        }
        if g === hold { return up && !closing && onCard(at) }
        if g === tap { return !closing && onCard(at) }
        return true
    }
    func gestureRecognizer(_ g: UIGestureRecognizer, shouldReceive t: UITouch) -> Bool {
        if g === tap || g === hold {
            let y = t.location(in: inner).y
            return pane?.isPicture ?? false ? y > fit.top + 55 : y - (pane?.cardTop ?? 0) > fit.lid + 53
        }
        return true
    }
    func gestureRecognizer(_ g: UIGestureRecognizer, shouldRecognizeSimultaneouslyWith o: UIGestureRecognizer) -> Bool { g === touch || o === touch }

    private func touched(_ on: Bool) {
        down = on
        if !on, held { unhold() }
    }

    @objc private func tapped() {
        guard let p = pane else { return }
        guard up else { if p.y > Double(fit.open) * 0.5 { page(p, up: false) }; return }
        p.state.read = nil
        step(tap.location(in: inner).x < fit.w / 3 ? -1 : 1, by: .tap)
    }

    @objc private func heldDown() {
        guard let p = pane else { return }
        let at = hold.location(in: inner)
        switch hold.state {
        case .began:
            held = true
            p.state.hold = true
            StoryFeel.land()
            if at.y > fit.h - StoryFace.chartHeight(fit) - 60, !p.isPicture, spots[cur].tale.reading(0.5) != nil { read(at, p) }
        case .changed:
            if p.state.read != nil { read(at, p) }
        default: unhold()
        }
    }
    private func read(_ at: CGPoint, _ p: StoryPane) {
        let x = StoryMath.clamp(Double(at.x / fit.w))
        p.state.read = x
        let s = p.tale.step(x)
        if s != reading { if reading != nil { StoryFeel.tick() }; reading = s }
    }
    private func unhold() {
        held = false
        reading = nil
        pane?.state.hold = false
        pane?.state.read = nil
    }

    @objc private func panned() {
        let t = pan.translation(in: view), v = pan.velocity(in: view)
        switch pan.state {
        case .began:
            if closing {
                closing = false
                boxPull = nil
                after = {}
                way = .close
            } else {
                let low = pane.map { $0.isPicture || $0.y > Double(fit.open) * 0.97 } ?? true
                way = abs(v.x) > abs(v.y) ? .side : low && v.y > 0 ? .close : .card
                if way == .close { side = nil; boxPull = nil; pos = Double(cur); line() }
                if way != .side { pagePull = nil }
                pane?.fingered = way == .card
            }
            card0 = pane?.y ?? 0
            pos0 = pos; side = way == .side ? nil : side
            box0 = box
            grab = pan.location(in: view)
        case .changed:
            if way == .side {
                let raw = pos0 - Double(t.x) / (Double(fit.w) + 6)
                let lo = Double(cur - 1), hi = Double(cur + 1)
                if raw < 0 { pos = StoryMath.rubber(raw, 0.35) }
                else if raw > Double(spots.count - 1) { pos = Double(spots.count - 1) + StoryMath.rubber(raw - Double(spots.count - 1), 0.35) }
                else { pos = min(max(raw, lo), hi) }
                line()
            } else if way == .card, let p = pane {
                let raw = card0 + Double(t.y), open = Double(fit.open)
                p.put(raw < 0 ? StoryMath.rubber(raw, 40) : raw > open ? open + StoryMath.rubber(raw - open, 60) : raw)
            } else if way == .close { follow(t) }
        case .ended, .cancelled, .failed:
            if way == .side {
                let speed = -Double(v.x) / (Double(fit.w) + 6)
                if pos > Double(spots.count - 1) + 0.12 || (cur == spots.count - 1 && speed > 1.6) { way = .none; return leave() }
                let to = StoryMath.side(pos, from: cur, speed: speed, count: spots.count)
                if to != cur { step(to - cur, by: .finger(speed)) } else { side = Pull(goal: Double(cur), v: speed, spring: .side, near: 0) }
            } else if way == .card, let p = pane {
                p.fingered = false
                page(p, up: (StoryMath.snap(p.y, speed: Double(v.y), open: Double(fit.open)) ?? 1) > 0, speed: Double(v.y))
            } else if way == .close { release(t, v) }
            way = .none
        default: break
        }
    }

    private func follow(_ t: CGPoint) {
        let dy = Double(t.y), whole = box0.w > Double(fit.w) - 1
        if whole { pane?.put(max(0, Double(fit.open) + min(dy, 0))) }
        if whole, dy < 0 { box = box0; draw(); return }
        let k = 1 - 0.42 * StoryMath.clamp(dy / Double(fit.h))
        let w = box0.w * k, h = box0.h * k
        let gx = (Double(grab.x) - box0.x) / max(box0.w, 1), gy = (Double(grab.y) - box0.y) / max(box0.h, 1)
        box = Box(CGRect(x: Double(grab.x) + Double(t.x) - gx * w, y: Double(grab.y) + dy - gy * h, width: w, height: h),
                  whole ? StoryMath.mix(bezel, 38, StoryMath.clamp(dy / 160)) * StoryMath.clamp(dy / 12) : box0.r)
        let go = StoryMath.closes(dy, speed: 0, height: Double(fit.h))
        if go != wouldClose { wouldClose = go; StoryFeel.tick() }
        draw()
    }
    private var wouldClose = false

    private func release(_ t: CGPoint, _ v: CGPoint) {
        wouldClose = false
        if let p = pane, !p.isPicture, p.y < Double(fit.open) - 0.5, box.w > Double(fit.w) - 1 {
            page(p, up: (StoryMath.snap(p.y, speed: Double(v.y), open: Double(fit.open)) ?? 1) > 0, speed: Double(v.y))
            return
        }
        let speed = [Double(v.x), Double(v.y), 0, 0, 0]
        if StoryMath.closes(Double(t.y), speed: Double(v.y), height: Double(fit.h)) || box0.w < Double(fit.w) - 1 && v.y >= 0 { shut(speed: speed) }
        else if calm { box = full; draw() }
        else { go(to: full, .open, speed: speed) }
    }

    private func voiceChanged() { panes.values.forEach { $0.state.muted = voice.muted } }

    @objc private func goAway() { away = true; voice.wait(true); held = false; pane?.state.hold = false }
    @objc private func comeBack() { away = false; last = 0 }

    private func share(_ p: StoryPane) {
        guard !sharing else { return }
        sharing = true
        p.state.still = true
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.05) { [weak self, weak p] in
            guard let self, let p else { return }
            let pic = UIGraphicsImageRenderer(bounds: p.bounds).image { _ in p.drawHierarchy(in: p.bounds, afterScreenUpdates: true) }
            p.state.still = false
            var items: [Any] = [pic]
            if let l = p.tale.link { items.append(l) }
            let a = UIActivityViewController(activityItems: items, applicationActivities: nil)
            a.completionWithItemsHandler = { [weak self] _, _, _, _ in self?.sharing = false }
            self.present(a, animated: true)
        }
    }

    override func accessibilityPerformEscape() -> Bool {
        if let p = pane, p.y > 1 { page(p, up: false) } else { leave() }
        return true
    }
    override func accessibilityScroll(_ d: UIAccessibilityScrollDirection) -> Bool {
        switch d {
        case .left, .next: step(1, by: .itself)
        case .right, .previous: step(-1, by: .itself)
        case .up: if let p = pane { page(p, up: true) }
        case .down: if let p = pane, p.y > 1 { page(p, up: false) } else { leave() }
        default: return false
        }
        if spots.indices.contains(cur) { UIAccessibility.post(notification: .pageScrolled, argument: spots[cur].tale.title) }
        return true
    }

    #if targetEnvironment(simulator)
    func pose(pull: Double? = nil, side s: Double? = nil, down: Double? = nil, read r: Double? = nil, grow: Double? = nil) {
        guard let p = pane else { return }
        away = true
        if boxPull != nil { boxPull = nil; box = full; draw(); arrived() }
        pagePull = nil; side = nil
        if let pull { p.put(pull * Double(fit.open)) }
        if let s { pos = Double(cur) + s; arrange(); panes.values.forEach { $0.fill(in: self) } }
        if let r { p.state.hold = true; p.state.read = r }
        if let down { box0 = full; grab = CGPoint(x: fit.w * 0.6, y: fit.h - 90); follow(CGPoint(x: -20, y: down)) }
        if let grow { box = Box(zip(home(rings[spots[cur].ring].id).list, full.list).map { StoryMath.mix($0, $1, grow) }); draw() }
    }
    #endif
}

extension StoryPane {
    func drift(_ x: Double) { shift(CGFloat(x)) }
}

final class StoryTouch: UIGestureRecognizer {
    var changed: (Bool) -> Void = { _ in }
    private var fingers = 0
    override init(target: Any?, action: Selector?) {
        super.init(target: target, action: action)
        cancelsTouchesInView = false; delaysTouchesBegan = false; delaysTouchesEnded = false
    }
    override func touchesBegan(_ t: Set<UITouch>, with e: UIEvent) { if fingers == 0 { changed(true) }; fingers += t.count }
    override func touchesEnded(_ t: Set<UITouch>, with e: UIEvent) { up(t.count) }
    override func touchesCancelled(_ t: Set<UITouch>, with e: UIEvent) { up(t.count) }
    private func up(_ n: Int) { fingers = max(0, fingers - n); if fingers == 0 { changed(false); state = .failed } }
    override func reset() { if fingers > 0 { fingers = 0; changed(false) } }
    override func canBePrevented(by o: UIGestureRecognizer) -> Bool { false }
    override func canPrevent(_ o: UIGestureRecognizer) -> Bool { false }
}

final class StoryTick: NSObject {
    let act: (CADisplayLink) -> Void
    init(_ act: @escaping (CADisplayLink) -> Void) { self.act = act }
    @objc func fire(_ l: CADisplayLink) { act(l) }
}

struct StoryDisc: View {
    let ring: StoryRing
    var body: some View {
        GeometryReader { g in
            ZStack {
                Circle().fill(StoryInk.top)
                Image(systemName: ring.icon).font(.system(size: g.size.width * 0.36, weight: .semibold)).foregroundStyle(.white)
            }
        }
    }
}

extension Tale {
    static func waiting(_ r: StoryRing) -> Tale {
        Tale(id: "wait-" + r.id, title: r.label, head: .words(" "), page: { _ in AnyView(StorySkeleton()) }, mark: "")
    }
    var isWaiting: Bool { id.hasPrefix("wait-") }
    static func nothing(_ r: StoryRing) -> Tale {
        Tale(id: "none-" + r.id, title: r.label, head: .words("Nothing new here"), small: "It fills when Moo is reachable.", page: { _ in AnyView(Color.clear.frame(height: 200)) }, seconds: 4)
    }
}
