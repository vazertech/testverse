import SwiftUI
import UIKit
import WebKit

struct V2CallStart: View {
    enum Stage { case ringing, joining, waking, failed }
    enum Why { case unpaired, offline, asleep, slow }

    let end: () -> Void
    let retry: () -> Void
    let voice: () -> Void
    let picked: () -> Void
    let says: (Stage?) -> Void
    private let held: Why?

    @ObservedObject private var desk = DeskPage.shared
    @ObservedObject private var link = MooLink.shared
    @Environment(\.accessibilityReduceMotion) private var calm
    @State private var stage: Stage
    @State private var gone = false
    @State private var answered = false
    @State private var cut = false
    @State private var heard = false
    @State private var alive = false
    @State private var part: Int?
    @State private var moved = Date.distantPast
    @State private var long = false
    @State private var run = 0

    init(end: @escaping () -> Void, retry: @escaping () -> Void, voice: @escaping () -> Void,
         picked: @escaping () -> Void = {}, says: @escaping (Stage?) -> Void = { _ in }) {
        self.end = end
        self.retry = retry
        self.voice = voice
        self.picked = picked
        self.says = says
        held = nil
        _stage = State(initialValue: .ringing)
    }

    #if targetEnvironment(simulator)
    init(held stage: Stage, why: Why = .slow) {
        end = {}
        retry = {}
        voice = {}
        picked = {}
        says = { _ in }
        held = why
        _stage = State(initialValue: stage)
    }
    #endif

    var body: some View {
        GeometryReader { g in
            let s = V2CallSpace(g)
            ZStack {
                if !gone { screen(s).transition(leaving) }
            }
            .frame(width: s.size.width, height: s.size.height)
            .offset(x: -s.left, y: -s.top)
        }
        .allowsHitTesting(!gone)
        .task(id: run) { await follow() }
        .task(id: run) { await listen() }
        .onChange(of: reach) { _, on in reachable(on) }
        .onChange(of: there) { _, on in arrived(on) }
    }

    private var shown: Bool { desk.face.ready || desk.face.away }
    private var there: Bool { shown && link.paired && link.status?.on != false }
    private var reach: Bool { link.paired && link.on && link.problem.isEmpty }

    private var why: Why {
        if let held { return held }
        if !link.paired { return .unpaired }
        if !link.problem.isEmpty { return .offline }
        return link.status?.on == false ? .asleep : .slow
    }

    private var patience: TimeInterval {
        if !link.paired { return 2.5 }
        if link.status?.on == false { return 5 }
        return link.problem.isEmpty ? 25 : 10
    }

    private func follow() async {
        guard held == nil else { return }
        if stage == .ringing { await ringOut() } else if stage == .waking { await waitForPC() }
    }

    private func ringOut() async {
        Task { await link.refresh() }
        let from = Date()
        var rings = 0
        while !Task.isCancelled {
            let t: TimeInterval = Date().timeIntervalSince(from)
            if heard || (there && t > 1.2) { await join(); return }
            if Date().timeIntervalSince(max(from, moved)) > patience { fail(); return }
            if t > 5, !long { long = true }
            if t >= Double(rings) * V2CallLook.beat {
                rings += 1
                UIImpactFeedbackGenerator(style: .soft).impactOccurred()
            }
            await pause(0.2)
        }
    }

    private func listen() async {
        while held == nil, !Task.isCancelled, stage == .ringing {
            let s = await desk.signs()
            if Task.isCancelled { return }
            if alive != s.up { alive = s.up }
            if s.talks, !heard { heard = true }
            if let p = s.part, p != part {
                part = p
                moved = Date()
            }
            await pause(0.3)
        }
    }

    private func join() async {
        show(.joining)
        UIImpactFeedbackGenerator(style: .medium).impactOccurred()
        answer()
        let from = Date()
        while !Task.isCancelled {
            let t: TimeInterval = Date().timeIntervalSince(from)
            if t > 0.9, shown || t > 8 { break }
            await pause(0.1)
        }
        if !Task.isCancelled { leave() }
    }

    private func answer() {
        guard !answered else { return }
        answered = true
        picked()
    }

    private func fail() {
        if why == .asleep, !link.view.line.isEmpty { wake(); return }
        cut = !reach
        show(.failed)
    }

    private func ring(fresh: Bool) {
        if fresh {
            alive = false
            retry()
        }
        cut = false
        heard = false
        long = false
        part = nil
        moved = .distantPast
        show(.ringing)
        run += 1
    }

    private func wake() {
        cut = true
        show(.waking)
        run += 1
    }

    private func waitForPC() async {
        if link.view.line.isEmpty { await link.wake() }
        let from = Date()
        while !Task.isCancelled, stage == .waking {
            if reach { ring(fresh: true); return }
            let t: TimeInterval = Date().timeIntervalSince(from)
            if t > 150 || (t > 8 && (link.view.button || !link.problem.isEmpty)) { fail(); return }
            await pause(0.5)
        }
    }

    private func reachable(_ on: Bool) {
        if on, held == nil, !gone, cut, stage == .failed { ring(fresh: true) }
    }

    private func arrived(_ on: Bool) {
        guard on, held == nil else { return }
        if gone { answer() } else if stage == .failed, !cut { ring(fresh: false) }
    }

    private func show(_ next: Stage) {
        withAnimation(calm ? nil : .easeInOut(duration: 0.3)) {
            stage = next
            says(next)
        }
    }

    private func leave() {
        withAnimation(.easeInOut(duration: calm ? 0.25 : 0.55)) {
            gone = true
            says(nil)
        }
    }

    private func pause(_ seconds: Double) async {
        try? await Task.sleep(nanoseconds: UInt64(seconds * 1_000_000_000))
    }

    private var leaving: AnyTransition { calm ? .opacity : .opacity.combined(with: .scale(scale: 1.12)) }

    private func screen(_ s: V2CallSpace) -> some View {
        ZStack(alignment: .top) {
            ground
            middle.scaleEffect(min(1, s.k)).position(x: s.size.width / 2, y: 372 * s.k)
            V2CallWords(title: title, line: line, quiet: stage == .failed || stage == .waking).padding(.top, 118 * s.k)
            if let loading { meter(loading).position(x: s.size.width / 2, y: 522 * s.k) }
            if stage == .failed || stage == .waking { foot(s.low) }
        }
        .frame(width: s.size.width, height: s.size.height)
        .contentShape(Rectangle())
        .accessibilityElement(children: .contain)
        .accessibilityAction(.escape) { end() }
    }

    private var ground: some View {
        ZStack(alignment: .top) {
            if stage == .joining {
                Rectangle().fill(.ultraThinMaterial).environment(\.colorScheme, .dark).transition(.identity)
            }
            V2CallLook.night.opacity(stage == .joining ? 0.45 : 1)
            V2CallGround().opacity(stage == .ringing ? 1 : 0)
            LinearGradient(colors: [Color.black.opacity(0.42), Color.black.opacity(0)], startPoint: .top, endPoint: .bottom)
                .frame(height: 150)
        }
    }

    private var middle: some View {
        ZStack {
            if stage == .ringing || stage == .waking {
                V2CallRings(light: stage == .ringing ? 0.9 : 0.5, still: calm)
            } else {
                Circle().fill(Color.white.opacity(stage == .joining ? 1 : 0.12)).frame(width: 204, height: 204)
            }
            V2CallPicture(dim: stage == .failed || stage == .waking)
        }
    }

    private func meter(_ percent: Int) -> some View {
        V2Meter(Double(percent) / 100, on: .white, off: Color.white.opacity(0.35), height: 5).frame(width: 200)
    }

    private func foot(_ low: CGFloat) -> some View {
        VStack(spacing: 14) {
            Spacer(minLength: 0)
            if !note.isEmpty {
                Text(note).font(.system(size: 15)).foregroundStyle(V2CallLook.quiet).multilineTextAlignment(.center)
                    .fixedSize(horizontal: false, vertical: true)
                    .padding(.horizontal, V2.side)
            }
            if stage == .failed { main.padding(.horizontal, V2.side) }
            V2CallBar(blocks: blocks, low: low)
        }
    }

    @ViewBuilder private var main: some View {
        switch why {
        case .unpaired: V2Button("Open Setup") { link.tab = "setup" }
        case .asleep: V2Button("Wake the PC and call") { wake() }
        case .offline, .slow: V2Button("Try again") { ring(fresh: why == .offline || !alive) }
        }
    }

    private var blocks: [V2CallBlock] {
        let call = V2CallBlock(title: "Voice call", icon: "phone.fill", act: voice)
        let close = V2CallBlock(title: "Close", icon: "chevron.left", act: end)
        switch stage {
        case .ringing, .joining: return []
        case .waking: return [call, close]
        case .failed:
            if why == .unpaired { return [close] }
            return [call, V2CallBlock(title: "Open anyway", icon: "video.fill", act: { leave() }), close]
        }
    }

    private var title: String {
        switch stage {
        case .ringing, .joining: return "Moo"
        case .waking: return "Waking your PC"
        case .failed: return "Moo can't pick up now"
        }
    }

    private var line: String {
        switch stage {
        case .ringing:
            if let loading { return "Getting ready, \(loading)%" }
            return "Ringing\u{2026}"
        case .joining: return shown || held != nil ? "Picks up" : "Picks up, video is coming"
        case .waking: return "The call starts once it is on."
        case .failed: return reason
        }
    }

    private var reason: String {
        switch why {
        case .unpaired: return "This phone isn't paired with Moo yet."
        case .offline: return link.problem.hasPrefix("No internet") ? "No internet, or Moo can't be reached." : link.problem
        case .asleep: return "Your PC is off or asleep. She needs it for video."
        case .slow:
            if alive || held != nil { return "She is still loading. She comes on her own once she is ready." }
            return "Her video didn't load."
        }
    }

    private var note: String {
        stage == .waking || (stage == .failed && why == .asleep) ? link.view.note : ""
    }

    private var loading: Int? {
        guard stage == .ringing, long, let part, part < 100 else { return nil }
        return part
    }
}

struct V2CallEnd: View {
    let seconds: TimeInterval
    let again: () -> Void
    let close: () -> Void

    var body: some View {
        GeometryReader { g in
            let s = V2CallSpace(g)
            screen(s).offset(x: -s.left, y: -s.top)
        }
    }

    private func screen(_ s: V2CallSpace) -> some View {
        ZStack(alignment: .top) {
            V2CallLook.night
            V2CallPicture().scaleEffect(min(1, s.k)).position(x: s.size.width / 2, y: 330 * s.k)
            V2CallWords(title: "Call ended", line: Self.length(seconds), quiet: true).padding(.top, 443 * s.k)
            VStack(spacing: 0) {
                Spacer(minLength: 0)
                V2CallBar(blocks: blocks, low: s.low)
            }
        }
        .frame(width: s.size.width, height: s.size.height)
        .contentShape(Rectangle())
        .accessibilityElement(children: .contain)
        .accessibilityAddTraits(.isModal)
        .accessibilityAction(.escape) { close() }
    }

    private var blocks: [V2CallBlock] {
        [V2CallBlock(title: "Call again", icon: "video.fill", act: again),
         V2CallBlock(title: "Close", icon: "xmark", tone: .red, act: close)]
    }

    static func length(_ s: TimeInterval) -> String {
        let n = max(1, Int(s.rounded()))
        if n < 60 { return n == 1 ? "1 second with Moo" : "\(n) seconds with Moo" }
        let m = n / 60
        if m < 60 { return "\(m) min with Moo" }
        return "\(m / 60) h \(m % 60) min with Moo"
    }
}

struct V2CallTime: View {
    let name: String
    let since: Date

    var body: some View {
        VStack(spacing: 0) {
            Text(name).font(.system(size: 17, weight: .semibold))
            TimelineView(.periodic(from: since, by: 1)) { c in
                Text(LiveTimer.clock(max(0, c.date.timeIntervalSince(since)), up: true)).font(.system(size: 14, weight: .medium)).monospacedDigit().opacity(0.85)
            }
        }
        .foregroundStyle(Color.white)
        .shadow(color: .black.opacity(0.4), radius: 6)
        .accessibilityElement(children: .combine)
    }
}

private enum V2CallLook {
    static let beat = 2.2
    static let night = Color(uiColor: Skin.ui(0x111111))
    static let bar = Color(uiColor: Skin.ui(0x1C1C1C))
    static let quiet = Color(uiColor: Skin.ui(0xC4C4C4))
    static let ask = #"(() => { const k = window.KosmosFace; if (!k) return null; const p = /(\d+)%/.exec(k.momo3d?.note?.textContent || ""); return [k.playing ? 1 : 0, p ? +p[1] : -1]; })()"#
}

private struct V2CallSpace {
    let size: CGSize
    let left: CGFloat
    let top: CGFloat
    let low: CGFloat

    init(_ g: GeometryProxy) {
        let i = g.safeAreaInsets
        size = CGSize(width: g.size.width + i.leading + i.trailing, height: g.size.height + i.top + i.bottom)
        left = i.leading
        top = i.top
        low = i.bottom
    }

    var k: CGFloat { min(1.1, max(0.72, size.height / 874)) }
}

private struct V2CallBlock: Identifiable {
    enum Tone { case dark, white, red }
    let title: String
    let icon: String
    var tone: Tone = .dark
    let act: () -> Void
    var id: String { title }
}

private struct V2CallBar: View {
    let blocks: [V2CallBlock]
    let low: CGFloat

    var body: some View {
        HStack(spacing: 0) {
            ForEach(blocks) { b in
                Button { V2.haptic(); b.act() } label: { face(b) }
                    .buttonStyle(V2CallPress())
            }
        }
    }

    private func face(_ b: V2CallBlock) -> some View {
        VStack(spacing: 5) {
            Image(systemName: b.icon).font(.system(size: 21, weight: .semibold)).frame(height: 26)
            Text(b.title).font(.system(size: 15, weight: .medium)).lineLimit(1).minimumScaleFactor(0.8)
        }
        .foregroundStyle(b.tone == .white ? Color.black : Color.white)
        .padding(.top, 18)
        .padding(.horizontal, 6)
        .frame(maxWidth: .infinity)
        .frame(height: 70 + max(low, 6), alignment: .top)
        .background(ground(b.tone))
        .contentShape(Rectangle())
    }

    private func ground(_ t: V2CallBlock.Tone) -> Color {
        switch t {
        case .dark: return V2CallLook.bar
        case .white: return .white
        case .red: return Skin.red
        }
    }
}

private struct V2CallPress: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label.opacity(configuration.isPressed ? 0.7 : 1)
    }
}

private struct V2CallWords: View {
    let title: String
    let line: String
    var quiet = false

    var body: some View {
        VStack(spacing: 2) {
            Text(title).font(.system(size: 44, weight: .semibold)).kerning(-1.6)
                .lineLimit(1).minimumScaleFactor(0.6)
                .foregroundStyle(Color.white)
            Text(line).font(.system(size: 19, weight: quiet ? .regular : .medium)).monospacedDigit()
                .lineLimit(3).minimumScaleFactor(0.85)
                .foregroundStyle(quiet ? V2CallLook.quiet : Color.white)
        }
        .multilineTextAlignment(.center)
        .padding(.horizontal, V2.side)
        .frame(maxWidth: .infinity)
        .accessibilityElement(children: .combine)
    }
}

private struct V2CallRings: View {
    let light: Double
    let still: Bool

    var body: some View {
        TimelineView(.animation(minimumInterval: 1.0 / 30, paused: still)) { t in
            rings(t.date.timeIntervalSinceReferenceDate / V2CallLook.beat)
        }
        .accessibilityHidden(true)
    }

    private func rings(_ turn: Double) -> some View {
        ZStack {
            ring(560, 0.07, turn - 0.3)
            ring(420, 0.10, turn - 0.15)
            ring(290, 0.16, turn)
        }
    }

    private func ring(_ size: CGFloat, _ part: Double, _ turn: Double) -> some View {
        let wide: Double = still ? 1 : 1 + 0.045 * sin(turn * 2 * Double.pi)
        return Circle().fill(Color.white.opacity(part * light))
            .frame(width: size, height: size)
            .scaleEffect(CGFloat(wide))
    }
}

private struct V2CallGround: View {
    @State private var her: UIImage?

    var body: some View {
        GeometryReader { g in
            ZStack {
                V2CallLook.night
                if let her {
                    Image(uiImage: her).resizable().scaledToFill()
                        .frame(width: g.size.width, height: g.size.height)
                        .scaleEffect(1.25)
                        .blur(radius: 46)
                        .overlay(Color.black.opacity(0.5))
                }
            }
            .frame(width: g.size.width, height: g.size.height)
            .clipped()
        }
        .onAppear { if her == nil { her = V2CallPicture.kept() } }
        .accessibilityHidden(true)
    }
}

private struct V2CallPicture: View {
    var dim = false
    @State private var her: UIImage?

    var body: some View {
        face
            .frame(width: 184, height: 184)
            .overlay { Color.black.opacity(dim ? 0.4 : 0) }
            .clipShape(Circle())
            .grayscale(dim ? 1 : 0)
            .onAppear { if her == nil { her = Self.kept() } }
            .accessibilityHidden(true)
    }

    @ViewBuilder private var face: some View {
        if let her {
            Image(uiImage: her).resizable().scaledToFill()
        } else {
            ZStack {
                Color.white
                Image(systemName: "heart.fill").font(.system(size: 84, weight: .semibold)).foregroundStyle(Color.black)
            }
        }
    }

    @MainActor static func kept() -> UIImage? {
        if let d = ApiCache.get("/api/avatars")?.0,
           let all = (try? JSONSerialization.jsonObject(with: d)) as? [String: Any],
           let moo = all["moo"] as? [String: Any], let at = moo["url"] as? String,
           let key = PicStore.objectKey(path: at, query: nil), let pic = PicStore.stored(key),
           let img = UIImage(data: pic.data) { return img }
        if let big = Bundled.file("site/icon-512.png"), let img = UIImage(data: big.0) { return img }
        return TabState.logo
    }
}

private struct V2CallSigns {
    var up = false
    var talks = false
    var part: Int?
}

extension DeskPage {
    func callAgain() {
        face = CallFace()
        hearing = ""
        drive = false
        prefsOpen = false
        guard let web, let u = URL(string: "moo://localhost/desk?call=1") else { return }
        web.load(URLRequest(url: u))
    }

    fileprivate func signs() async -> V2CallSigns {
        guard let web else { return V2CallSigns() }
        return await withCheckedContinuation { (done: CheckedContinuation<V2CallSigns, Never>) in
            web.evaluateJavaScript(V2CallLook.ask) { value, _ in
                var s = V2CallSigns()
                if let a = value as? [NSNumber], a.count == 2 {
                    s.up = true
                    s.talks = a[0].intValue == 1
                    if a[1].intValue >= 0 { s.part = a[1].intValue }
                }
                done.resume(returning: s)
            }
        }
    }
}
