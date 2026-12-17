import Combine
import AVFoundation
import AVKit
import SwiftUI
import UIKit

struct SavedReelsView: View {
    @ObservedObject private var store = ReelStore.shared
    @ObservedObject private var shelf = StoryShelf.shared
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var reopen = ReelOpen.shared
    @State private var playing: String?
    @State private var stories = false
    @State private var size: Int64 = 0
    @State private var askAll = false
    private let cols = Array(repeating: GridItem(.flexible(), spacing: 2), count: 3)

    var body: some View {
        ZStack {
            VStack(spacing: 0) {
                CardChatTop("Saved reels", line: line, leadingLabel: "Back", leading: { link.tab = "moo" }) { if !stories { menu } }
                if !shelf.list.isEmpty {
                    Picker("Show", selection: $stories) {
                        Text("Reels").tag(false)
                        Text("Stories").tag(true)
                    }
                    .pickerStyle(.segmented)
                    .padding(.horizontal, 16)
                    .padding(.vertical, 10)
                }
                if stories { StoryGrid { playing = $0 } } else if store.shown.isEmpty { empty } else { grid }
            }
            .background(Color.white.ignoresSafeArea(edges: .bottom))
            if let p = playing {
                ReelPager(start: p) { playing = nil }
            }
        }
        .statusBarHidden(playing != nil)
        .onAppear {
            store.wake()
            store.refresh()
            size = store.size()
            shelf.wake()
            if store.shown.isEmpty, !shelf.list.isEmpty { stories = true }
            if let c = reopen.code { open(c) }
        }
        .onChange(of: shelf.list.isEmpty) { _, none in if none { stories = false } }
        .onDisappear { store.leave() }
        .onChange(of: store.copying) { _, _ in size = store.size() }
        .onChange(of: reopen.code) { _, c in
            if let c { open(c) }
        }
        .confirmationDialog("Keep all saved reels offline?", isPresented: $askAll, titleVisibility: .visible) {
            Button("Keep all offline") { store.setKeepAll(true) }
        } message: {
            Text("Every saved reel is copied to this phone, new ones too, one at a time and only on Wi-Fi. It can take a lot of space.")
        }
    }

    private func open(_ code: String) {
        stories = StoryShelf.owns(code)
        playing = code
        reopen.code = nil
    }

    private var line: String {
        if stories {
            let n = shelf.list.count
            return "\(n) \(n == 1 ? "story" : "stories") on this phone · " + ByteCountFormatter.string(fromByteCount: shelf.size, countStyle: .file)
        }
        let list = store.shown
        guard !list.isEmpty else { return "from your Saved on Instagram" }
        let on = list.filter { store.hasVideo($0.code) }.count
        var s = "\(list.count)\(store.hasMore ? "+" : "") saved · \(on) offline"
        if size > 0 { s += " · " + ByteCountFormatter.string(fromByteCount: size, countStyle: .file) }
        if store.copying > 0 { s += store.waitingWifi ? " · \(store.copying) wait for Wi-Fi" : " · downloading \(store.copying)" }
        return s
    }

    private var menu: some View {
        Menu {
            if store.keepAll {
                Button { store.setKeepAll(false) } label: { Label("Stop keeping all offline", systemImage: "arrow.down.circle.dotted") }
            } else {
                Button { askAll = true } label: { Label("Keep all offline", systemImage: "arrow.down.circle") }
            }
            Button { Self.leave(then: "instasaved") } label: { Label("Open Saved on Instagram", systemImage: "arrow.up.forward.app") }
        } label: {
            TopButton.face("ellipsis")
        }
        .accessibilityLabel("More")
    }

    private var grid: some View {
        ScrollView {
            LazyVGrid(columns: cols, spacing: 2) {
                ForEach(store.shown) { r in
                    tile(r).onAppear { store.near(r.code) }
                }
            }
            if store.paging {
                ProgressView().padding(.vertical, 14)
            } else if !store.pageTrouble.isEmpty {
                VStack(spacing: 10) {
                    Text(store.pageTrouble)
                        .font(.system(size: 14))
                        .foregroundStyle(.secondary)
                        .multilineTextAlignment(.center)
                    Button("Try again") { store.again() }
                        .font(.system(size: 15, weight: .semibold))
                }
                .padding(.horizontal, 32)
                .padding(.vertical, 16)
            }
            if store.shown.contains(where: { !store.hasVideo($0.code) }) {
                Text("Tap a reel to play it. Hold one, or use the arrow on it while it plays, to keep it offline.")
                    .font(.system(size: 13))
                    .foregroundStyle(.secondary)
                    .multilineTextAlignment(.center)
                    .padding(.horizontal, 32)
                    .padding(.vertical, 18)
            }
        }
    }

    private func tile(_ r: SavedReel) -> some View {
        Button { playing = r.code } label: {
            Color(white: 0.96)
                .aspectRatio(9.0 / 16.0, contentMode: .fit)
                .overlay {
                    if let i = store.picture(r.code) { Image(uiImage: i).resizable().scaledToFill() }
                }
                .clipped()
                .overlay(alignment: .bottomTrailing) {
                    if store.hasVideo(r.code) {
                        Image(systemName: "arrow.down.circle.fill")
                            .font(.system(size: 14, weight: .semibold))
                            .foregroundStyle(.white)
                            .shadow(color: .black.opacity(0.5), radius: 2)
                            .padding(6)
                    } else if store.queued(r.code) {
                        ProgressView()
                            .controlSize(.mini)
                            .tint(.white)
                            .padding(6)
                    }
                }
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .contextMenu {
            if store.hasVideo(r.code) {
                Button(role: .destructive) { store.unkeep(r.code) } label: { Label("Remove from offline", systemImage: "xmark.circle") }
            } else if !store.queued(r.code) {
                Button { store.keep(r.code) } label: { Label("Keep offline", systemImage: "arrow.down.circle") }
            }
            Button { Self.leave(then: "instareel/" + r.code) } label: { Label("Open on Instagram", systemImage: "arrow.up.forward.app") }
        }
        .accessibilityLabel((r.user.isEmpty ? "Reel" : "Reel by \(r.user)") + (store.hasVideo(r.code) ? ", offline" : ""))
    }

    private var empty: some View {
        VStack(spacing: 12) {
            Spacer()
            Image(systemName: "bookmark")
                .font(.system(size: 34))
                .foregroundStyle(.secondary)
            Text("Your saved reels")
                .font(.system(size: 17, weight: .semibold))
            Text("Open Saved on Instagram once and they show here. Play them here, and keep any of them offline.")
                .font(.system(size: 15))
                .foregroundStyle(.secondary)
                .multilineTextAlignment(.center)
                .padding(.horizontal, 36)
            Button("Open Saved on Instagram") { Self.leave(then: "instasaved") }
                .font(.system(size: 16, weight: .semibold))
                .padding(.top, 6)
            Spacer()
            Spacer()
        }
        .frame(maxWidth: .infinity)
    }

    @MainActor static func leave(then route: String) {
        MooLink.shared.tab = "moo"
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: 500_000_000)
            MooRoute.open(route)
        }
    }
}

@MainActor
final class ReelDeck: ObservableObject {
    @Published var current: String?
    @Published var still = false

    let stories: Bool

    init(_ start: String) {
        current = start
        stories = StoryShelf.owns(start)
    }

    var list: [SavedReel] { stories ? StoryShelf.shared.list : ReelStore.shared.shown }

    func advance(from code: String) -> Bool {
        guard current == code else { return true }
        let list = self.list
        guard let i = list.firstIndex(where: { $0.code == code }), i + 1 < list.count else { return false }
        withAnimation(.easeOut(duration: 0.28)) { current = list[i + 1].code }
        return true
    }
}

struct ReelPager: View {
    @ObservedObject private var store = ReelStore.shared
    @ObservedObject private var shelf = StoryShelf.shared
    let start: String
    let close: () -> Void
    @StateObject private var deck: ReelDeck
    @AppStorage("reels.sound") private var sound = false
    @AppStorage("reels.auto") private var auto = false
    @State private var note = ""

    init(start: String, close: @escaping () -> Void) {
        self.start = start
        self.close = close
        _deck = StateObject(wrappedValue: ReelDeck(start))
    }

    var body: some View {
        ZStack(alignment: .top) {
            ScrollViewReader { proxy in
                ScrollView(.vertical) {
                    LazyVStack(spacing: 0) {
                        ForEach(deck.list) { r in
                            Group {
                                if r.photo {
                                    StillPage(reel: r, active: deck.current == r.code, deck: deck)
                                } else {
                                    ReelPage(reel: r, active: deck.current == r.code, sound: sound, deck: deck, close: close)
                                }
                            }
                                .containerRelativeFrame([.horizontal, .vertical])
                                .id(r.code)
                                .onAppear { store.near(r.code) }
                        }
                    }
                    .scrollTargetLayout()
                }
                .scrollTargetBehavior(.paging)
                .scrollPosition(id: $deck.current)
                .scrollIndicators(.hidden)
                .scrollDisabled(deck.still)
                .onAppear { proxy.scrollTo(start, anchor: .top) }
            }
            .ignoresSafeArea()
            HStack {
                round("xmark", "Close") { close() }
                Spacer()
                round("arrow.up.arrow.down", auto ? "Auto-scroll off" : "Auto-scroll on", on: auto) { flipAuto() }
                round(sound ? "speaker.wave.2.fill" : "speaker.slash.fill", sound ? "Sound off" : "Sound on") { sound.toggle() }
            }
            .padding(.horizontal, 12)
            .padding(.top, 8)
            .opacity(deck.still ? 0 : 1)
            if !note.isEmpty {
                Text(note)
                    .font(.system(size: 14, weight: .semibold))
                    .foregroundStyle(.white)
                    .padding(.horizontal, 14).padding(.vertical, 8)
                    .background(Capsule().fill(Color.black.opacity(0.6)))
                    .padding(.top, 60)
                    .allowsHitTesting(false)
            }
        }
        .background(Color.black.ignoresSafeArea())
        .onAppear {
            ReelPiP.pagerOpen = true
            ReelPiP.stopAll()
            ReelAudio.on()
        }
        .onDisappear {
            ReelPiP.pagerOpen = false
            if ReelPiP.live == nil { ReelAudio.off() }
        }
        .onChange(of: deck.list.isEmpty) { _, none in if none { close() } }
        .onChange(of: deck.list.map(\.code)) { old, now in
            guard let c = deck.current, !now.contains(c), let i = old.firstIndex(of: c), !now.isEmpty else { return }
            deck.current = now[min(i, now.count - 1)]
        }
    }

    private func round(_ icon: String, _ label: String, on: Bool = false, _ act: @escaping () -> Void) -> some View {
        Button(action: act) {
            Image(systemName: icon)
                .font(.system(size: 15, weight: .semibold))
                .foregroundStyle(on ? .black : .white)
                .frame(width: 36, height: 36)
                .background(Circle().fill(on ? Color.white : Color.black.opacity(0.5)))
        }
        .accessibilityLabel(label)
    }

    private func flipAuto() {
        auto.toggle()
        UIImpactFeedbackGenerator(style: .light).impactOccurred()
        let say = auto ? "Auto-scroll on" : "Auto-scroll off"
        note = say
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: 1_200_000_000)
            if note == say { note = "" }
        }
    }
}

struct ReelPage: View {
    @ObservedObject private var store = ReelStore.shared
    let reel: SavedReel
    let active: Bool
    let sound: Bool
    let deck: ReelDeck
    var close: () -> Void = {}
    @StateObject private var pip = ReelPiP()
    @Environment(\.scenePhase) private var phase
    @State private var player: AVPlayer?
    @State private var paused = false
    @State private var live = false
    @State private var retried = false
    @State private var removing = false
    @State private var watcher: AnyCancellable?
    @State private var ender: AnyCancellable?
    @State private var buffer: AnyCancellable?
    @State private var waiting = false
    @State private var stall: Task<Void, Never>?
    @State private var clock: Any?
    @State private var at = 0.0
    @State private var length = 0.0
    @State private var scrub: Double?
    @State private var fast = false
    @State private var heldEnd = Date.distantPast
    @State private var speed: Float = 1
    @State private var anchor: UnitPoint = .center
    @State private var zoom: CGFloat = 1
    @State private var size = CGSize.zero
    @State private var sizer: AnyCancellable?

    var body: some View {
        let have = store.hasVideo(reel.code)
        let zoomed = zoom > 1.01
        let bare = zoomed || scrub != nil || fast
        ZStack(alignment: .bottomLeading) {
            Color.black
            ZStack {
                if let i = store.picture(reel.code) {
                    Image(uiImage: i).resizable().scaledToFit().frame(maxWidth: .infinity, maxHeight: .infinity)
                }
                if let p = player {
                    ReelVideoLayer(player: p, pip: pip, active: active, fill: fill)
                }
            }
            .scaleEffect(zoom, anchor: anchor)
            ReelTouch(tap: { toggle() }, hold: { held($0) }, pinch: { s, a, done in pinched(s, a, done) })
            ReelWords(reel: reel).opacity(bare ? 0 : 1)
            bar.opacity(zoomed ? 0 : 1)
        }
        .overlay {
            if paused {
                Image(systemName: "play.fill")
                    .font(.system(size: 44))
                    .foregroundStyle(.white.opacity(0.85))
                    .shadow(color: .black.opacity(0.4), radius: 6)
                    .allowsHitTesting(false)
            } else if active && player == nil && (!have || (reel.local && store.trouble[reel.code] != nil)) && reel.kind != "post" {
                if let why = store.trouble[reel.code] {
                    VStack(spacing: 10) {
                        Text(why)
                            .font(.system(size: 14, weight: .semibold))
                            .foregroundStyle(.white)
                            .multilineTextAlignment(.center)
                        Button {
                            retried = false
                            if reel.local { store.calm(reel.code); sync() } else { store.resolve(reel.code, again: true) }
                        } label: {
                            Text("Try again")
                                .font(.system(size: 15, weight: .semibold))
                                .foregroundStyle(.black)
                                .padding(.horizontal, 16).padding(.vertical, 9)
                                .background(Capsule().fill(Color.white))
                        }
                        .buttonStyle(.plain)
                    }
                    .padding(.horizontal, 18).padding(.vertical, 14)
                    .background(RoundedRectangle(cornerRadius: 22, style: .continuous).fill(Color.black.opacity(0.6)))
                    .padding(.horizontal, 40)
                } else {
                    ProgressView()
                        .controlSize(.large)
                        .tint(.white)
                        .allowsHitTesting(false)
                }
            } else if active && player != nil && waiting && !fast {
                ProgressView()
                    .controlSize(.large)
                    .tint(.white)
                    .allowsHitTesting(false)
            }
        }
        .overlay(alignment: .top) {
            if fast {
                Label("2\u{00D7}", systemImage: "forward.fill")
                    .font(.system(size: 14, weight: .semibold))
                    .foregroundStyle(.white)
                    .padding(.horizontal, 14).padding(.vertical, 8)
                    .background(Capsule().fill(Color.black.opacity(0.55)))
                    .padding(.top, 60)
                    .allowsHitTesting(false)
            }
        }
        .overlay(alignment: .bottomTrailing) {
            VStack(spacing: 4) {
                if player != nil {
                    Self.side("arrow.up.left.and.arrow.down.right", "Full screen") { goFull() }
                    if pip.possible { Self.side("pip.enter", "Picture in picture") { startPiP() } }
                }
                if reel.local { Self.side("trash", "Remove") { removing = true } } else { offline }
                more
            }
            .opacity(bare ? 0 : 1)
        }
        .confirmationDialog(reel.local ? "Remove this story?" : "Remove from offline?", isPresented: $removing, titleVisibility: .visible) {
            Button(reel.local ? "Remove" : "Remove from offline", role: .destructive) { unkeep() }
        } message: {
            Text(reel.local ? StoryGrid.stays : "It stays in your saved reels and plays from Instagram.")
        }
        .onAppear {
            pip.code = reel.code
            sync()
        }
        .onDisappear { stop() }
        .onChange(of: active) { _, _ in sync() }
        .onChange(of: have) { _, _ in sync() }
        .onChange(of: reel.video) { _, _ in sync() }
        .onChange(of: store.trouble[reel.code]) { _, t in
            guard t != nil else { return }
            Task { @MainActor in
                try? await Task.sleep(nanoseconds: 1_500_000_000)
                if store.trouble[reel.code] != nil, reel.local || !store.hasVideo(reel.code),
                   UserDefaults.standard.bool(forKey: "reels.auto") { _ = deck.advance(from: reel.code) }
            }
        }
        .onChange(of: sound) { _, s in player?.isMuted = !s }
        .onChange(of: phase) { _, p in
            guard p == .active, active else { return }
            if pip.on { pip.stop() }
            if let q = player, !paused, !pip.full, q.timeControlStatus == .paused { q.play() }
        }
    }

    @ViewBuilder private var bar: some View {
        if player != nil, length > 0 {
            let f = scrub ?? min(1, max(0, at / length))
            VStack(spacing: 8) {
                if let s = scrub {
                    Text(Self.time(s * length) + " / " + Self.time(length))
                        .font(.system(size: 15, weight: .semibold))
                        .monospacedDigit()
                        .foregroundStyle(.white)
                        .shadow(color: .black.opacity(0.5), radius: 3)
                }
                GeometryReader { g in
                    let w = max(1, g.size.width)
                    ZStack(alignment: .leading) {
                        Capsule().fill(Color.white.opacity(0.3))
                        Capsule().fill(Color.white).frame(width: w * f)
                    }
                    .frame(height: scrub == nil ? 2 : 5)
                    .frame(maxHeight: .infinity)
                    .contentShape(Rectangle())
                    .highPriorityGesture(
                        DragGesture(minimumDistance: 0)
                            .onChanged { v in
                                let x = min(1, max(0, v.location.x / w))
                                scrub = x
                                player?.seek(to: CMTime(seconds: x * length, preferredTimescale: 600),
                                             toleranceBefore: .zero, toleranceAfter: CMTime(seconds: 0.2, preferredTimescale: 600))
                            }
                            .onEnded { v in
                                let x = min(1, max(0, v.location.x / w))
                                at = x * length
                                player?.seek(to: CMTime(seconds: x * length, preferredTimescale: 600),
                                             toleranceBefore: .zero, toleranceAfter: .zero)
                                scrub = nil
                            }
                    )
                }
                .frame(height: 26)
            }
            .padding(.horizontal, 12)
            .padding(.bottom, 30)
            .frame(maxWidth: .infinity)
            .animation(.easeOut(duration: 0.15), value: scrub == nil)
        }
    }

    private static func time(_ s: Double) -> String {
        let t = Int(max(0, s.isFinite ? s : 0))
        return String(format: "%d:%02d", t / 60, t % 60)
    }

    private var fill: Bool {
        let w = size.width > 0 ? Double(size.width) : reel.w
        let h = size.height > 0 ? Double(size.height) : reel.h
        guard w > 0, h > 0 else { return true }
        return w / h < 0.7
    }

    private func held(_ on: Bool) {
        guard let p = player else { return }
        if on {
            fast = true
            paused = false
            p.rate = 2
            UIImpactFeedbackGenerator(style: .light).impactOccurred()
        } else {
            fast = false
            heldEnd = .now
            p.rate = speed
        }
        still()
    }

    private func pinched(_ scale: CGFloat, _ at: UnitPoint, _ done: Bool) {
        if done {
            withAnimation(.spring(response: 0.3, dampingFraction: 0.85)) { zoom = 1 }
        } else {
            if zoom <= 1.01 { anchor = at }
            zoom = scale
        }
        still()
    }

    private func still() {
        if active { deck.still = zoom > 1.01 || fast }
    }

    static func side(_ icon: String, _ label: String, _ act: @escaping () -> Void) -> some View {
        Button(action: act) {
            Image(systemName: icon)
                .font(.system(size: 20, weight: .semibold))
                .foregroundStyle(.white)
                .shadow(color: .black.opacity(0.55), radius: 3)
                .frame(width: 44, height: 44)
        }
        .accessibilityLabel(label)
        .padding(.trailing, 8)
    }

    @ViewBuilder private var offline: some View {
        if reel.kind != "post" {
            if store.hasVideo(reel.code) {
                Button { removing = true } label: { arrow("arrow.down.circle.fill") }
                    .accessibilityLabel("Offline. Remove from offline")
                    .padding(.trailing, 8)
            } else if store.queued(reel.code) {
                ProgressView()
                    .tint(.white)
                    .frame(width: 44, height: 44)
                    .padding(.trailing, 8)
                    .accessibilityLabel("Downloading")
            } else {
                Button {
                    UIImpactFeedbackGenerator(style: .light).impactOccurred()
                    store.keep(reel.code)
                } label: { arrow("arrow.down.circle") }
                .accessibilityLabel("Keep offline")
                .padding(.trailing, 8)
            }
        }
    }

    private func arrow(_ icon: String) -> some View {
        Image(systemName: icon)
            .font(.system(size: 24, weight: .semibold))
            .foregroundStyle(.white)
            .shadow(color: .black.opacity(0.55), radius: 3)
            .frame(width: 44, height: 44)
    }

    private func unkeep() {
        if reel.local {
            stop()
            StoryShelf.shared.remove(reel.code)
            return
        }
        let wasLocal = !live && player != nil
        store.unkeep(reel.code)
        if wasLocal { stop(); sync() }
    }

    private var link: URL? { reel.local ? nil : URL(string: "https://www.instagram.com/reel/\(reel.code)/") }

    private var more: some View {
        Menu {
            if reel.local {
                Button(role: .destructive) { removing = true } label: { Label("Remove", systemImage: "trash") }
            } else if store.hasVideo(reel.code) {
                Button(role: .destructive) { removing = true } label: {
                    Label("Remove from offline", systemImage: "xmark.circle")
                }
            } else if reel.kind != "post" && !store.queued(reel.code) {
                Button { store.keep(reel.code) } label: {
                    Label("Keep offline", systemImage: "arrow.down.circle")
                }
            }
            Picker(selection: Binding(get: { speed }, set: { setSpeed($0) })) {
                ForEach([Float(0.5), 1, 1.5, 2], id: \.self) { s in
                    Text(s == 1 ? "Normal" : String(format: "%g\u{00D7}", Double(s))).tag(s)
                }
            } label: {
                Label("Speed", systemImage: "gauge.with.dots.needle.67percent")
            }
            .pickerStyle(.menu)
            if let u = link {
                ShareLink(item: u) { Label("Share", systemImage: "square.and.arrow.up") }
                Button { UIPasteboard.general.url = u } label: { Label("Copy link", systemImage: "link") }
            }
            if store.hasVideo(reel.code) {
                ShareLink(item: store.videoFile(reel.code)) { Label("Share video", systemImage: "film") }
            }
            if !reel.local {
                Button { SavedReelsView.leave(then: "instareel/" + reel.code) } label: {
                    Label("Open on Instagram", systemImage: "arrow.up.forward.app")
                }
            }
        } label: { Self.dots }
        .accessibilityLabel("More")
        .padding(.trailing, 8)
        .padding(.bottom, 58)
    }

    static var dots: some View {
        Image(systemName: "ellipsis")
            .font(.system(size: 22, weight: .semibold))
            .foregroundStyle(.white)
            .shadow(color: .black.opacity(0.55), radius: 3)
            .frame(width: 44, height: 44)
    }

    private func setSpeed(_ s: Float) {
        speed = s
        player?.defaultRate = s
        if let p = player, !paused, !fast { p.rate = s }
    }

    private func sync() {
        guard active else { return stop() }
        if live && store.hasVideo(reel.code) { stop() }
        if player == nil {
            let item: AVPlayerItem
            if store.hasVideo(reel.code) {
                item = AVPlayerItem(url: store.videoFile(reel.code))
                live = false
            } else if reel.kind != "post", let u = store.stream(reel.code) {
                item = AVPlayerItem(asset: AVURLAsset(url: u, options: ["AVURLAssetHTTPHeaderFieldsKey": ReelStore.headers]))
                live = true
            } else {
                if reel.kind != "post" { store.resolve(reel.code) }
                return
            }
            let q = AVPlayer(playerItem: item)
            q.actionAtItemEnd = .none
            q.isMuted = !sound
            q.defaultRate = speed
            player = q
            at = 0
            length = 0
            if let r = ReelPiP.resume, r.code == reel.code {
                q.seek(to: r.at)
                ReelPiP.resume = nil
            }
            let code = reel.code, wasLive = live, onDeck = deck, window = pip
            ender = NotificationCenter.default.publisher(for: AVPlayerItem.didPlayToEndTimeNotification, object: item)
                .receive(on: DispatchQueue.main)
                .sink { _ in
                    MainActor.assumeIsolated {
                        if UserDefaults.standard.bool(forKey: "reels.auto"), !window.on, !window.full,
                           onDeck.advance(from: code) { return }
                        q.seek(to: .zero)
                        q.play()
                    }
                }
            watcher = item.publisher(for: \.status).receive(on: DispatchQueue.main).sink { [weak item] s in
                guard s == .failed else { return }
                let err = (item?.error as NSError?).map { "\($0.domain) \($0.code)" } ?? ""
                Task { @MainActor in failed(code, live: wasLive, err) }
            }
            buffer = q.publisher(for: \.timeControlStatus).receive(on: DispatchQueue.main).sink { s in
                waiting = s == .waitingToPlayAtSpecifiedRate
            }
            sizer = item.publisher(for: \.presentationSize).receive(on: DispatchQueue.main).sink { s in
                if s.width > 0, s.height > 0 { size = s }
            }
            clock = q.addPeriodicTimeObserver(forInterval: CMTime(value: 1, timescale: 10), queue: .main) { [weak q] t in
                let d = q?.currentItem?.duration.seconds ?? 0
                MainActor.assumeIsolated {
                    at = t.seconds
                    if d.isFinite, d > 0 { length = d }
                }
            }
            stall?.cancel()
            if wasLive {
                stall = Task { @MainActor in
                    try? await Task.sleep(nanoseconds: 15_000_000_000)
                    guard !Task.isCancelled, player === q, !paused, q.currentTime().seconds < 0.2 else { return }
                    failed(code, live: true, "nothing came in 15 s")
                }
            }
        }
        paused = false
        player?.play()
    }

    private func failed(_ code: String, live wasLive: Bool, _ err: String) {
        stop()
        guard wasLive else {
            if reel.local { store.cantPlay(code, err); return }
            InstaWeb.shared.remember("Saved reel \(code): its copy wouldn't play (\(err))")
            store.broken(code)
            sync()
            return
        }
        store.expired(code)
        if retried {
            store.cantPlay(code, err)
        } else {
            retried = true
            store.resolve(code, again: true)
        }
    }

    private func stop() {
        watcher = nil
        ender = nil
        buffer = nil
        sizer = nil
        waiting = false
        stall?.cancel()
        stall = nil
        if let c = clock { player?.removeTimeObserver(c) }
        clock = nil
        if pip.on {
            pip.leftAlone()
        } else {
            player?.pause()
        }
        player = nil
        paused = false
        live = false
        fast = false
        scrub = nil
        zoom = 1
        if active { deck.still = false }
    }

    private func toggle() {
        guard let p = player, Date.now.timeIntervalSince(heldEnd) > 0.4 else { return }
        if p.timeControlStatus == .paused { p.play(); paused = false } else { p.pause(); paused = true }
    }

    private func goFull() {
        guard let p = player else { return }
        pip.full = true
        pip.auto(false)
        let wasPaused = paused
        ReelFull.show(p) { [pip] in
            pip.full = false
            pip.auto(active)
            if !wasPaused { p.play() }
        }
    }

    private func startPiP() {
        pip.closeReels = close
        pip.start()
    }
}

struct ReelWords: View {
    let reel: SavedReel
    @State private var open = false

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            if !reel.user.isEmpty { Text(reel.user).font(.system(size: 15, weight: .semibold)).allowsHitTesting(false) }
            if reel.local {
                Text(reel.caption).font(.system(size: 14)).allowsHitTesting(false)
            } else if !reel.caption.isEmpty {
                ScrollView { Text(reel.caption).font(.system(size: 14)).frame(maxWidth: .infinity, alignment: .leading) }
                    .frame(maxHeight: open ? 260 : 40)
                    .scrollDisabled(!open)
                    .onTapGesture { open.toggle() }
            }
        }
        .foregroundStyle(.white)
        .shadow(color: .black.opacity(0.55), radius: 3, y: 1)
        .padding(.leading, 16)
        .padding(.trailing, 72)
        .padding(.bottom, 64)
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

struct ReelVideoLayer: UIViewRepresentable {
    let player: AVPlayer
    var pip: ReelPiP?
    var active = true
    var fill = true

    final class Box: UIView {
        override class var layerClass: AnyClass { AVPlayerLayer.self }
        var video: AVPlayerLayer { layer as! AVPlayerLayer }
    }

    func makeUIView(context: Context) -> Box {
        let v = Box()
        v.backgroundColor = .clear
        v.video.videoGravity = fill ? .resizeAspectFill : .resizeAspect
        v.video.player = player
        pip?.attach(v)
        pip?.auto(active)
        return v
    }

    func updateUIView(_ v: Box, context: Context) {
        if v.video.player !== player { v.video.player = player }
        let g: AVLayerVideoGravity = fill ? .resizeAspectFill : .resizeAspect
        if v.video.videoGravity != g {
            CATransaction.begin()
            CATransaction.setDisableActions(true)
            v.video.videoGravity = g
            CATransaction.commit()
        }
        pip?.attach(v)
        pip?.auto(active)
    }
}

struct ReelTouch: UIViewRepresentable {
    var tap: () -> Void
    var hold: (Bool) -> Void
    var pinch: (CGFloat, UnitPoint, Bool) -> Void

    func makeCoordinator() -> Coordinator { Coordinator() }

    func makeUIView(context: Context) -> UIView {
        let v = UIView()
        v.backgroundColor = .clear
        let c = context.coordinator
        c.owner = self
        let h = UILongPressGestureRecognizer(target: c, action: #selector(Coordinator.held(_:)))
        h.minimumPressDuration = 0.35
        h.allowableMovement = 12
        let t = UITapGestureRecognizer(target: c, action: #selector(Coordinator.tapped(_:)))
        t.require(toFail: h)
        let p = UIPinchGestureRecognizer(target: c, action: #selector(Coordinator.pinched(_:)))
        [h, t, p].forEach { v.addGestureRecognizer($0) }
        return v
    }

    func updateUIView(_ v: UIView, context: Context) { context.coordinator.owner = self }

    @MainActor
    final class Coordinator: NSObject {
        var owner: ReelTouch?
        private var from = UnitPoint.center

        @objc func tapped(_ g: UITapGestureRecognizer) { owner?.tap() }

        @objc func held(_ g: UILongPressGestureRecognizer) {
            switch g.state {
            case .began: owner?.hold(true)
            case .ended, .cancelled, .failed: owner?.hold(false)
            default: break
            }
        }

        @objc func pinched(_ g: UIPinchGestureRecognizer) {
            guard let v = g.view else { return }
            switch g.state {
            case .began:
                let at = g.location(in: v), b = v.bounds
                from = UnitPoint(x: at.x / max(1, b.width), y: at.y / max(1, b.height))
                owner?.pinch(min(4, max(1, g.scale)), from, false)
            case .changed:
                owner?.pinch(min(4, max(1, g.scale)), from, false)
            case .ended, .cancelled, .failed:
                owner?.pinch(1, from, true)
            default: break
            }
        }
    }
}

@MainActor
final class ReelPiP: NSObject, ObservableObject, AVPictureInPictureControllerDelegate {
    static private(set) var live: ReelPiP?
    static var resume: (code: String, at: CMTime)?
    static var pagerOpen = false
    @Published private(set) var possible = false
    @Published private(set) var on = false
    var code = ""
    var full = false
    var closeReels: (() -> Void)?
    private var controller: AVPictureInPictureController?
    private weak var view: ReelVideoLayer.Box?
    private var kept: ReelVideoLayer.Box?
    private var watch: NSKeyValueObservation?
    private var loop: AnyCancellable?
    private var fromButton = false
    private var alone = false

    func attach(_ v: ReelVideoLayer.Box) {
        guard view !== v, AVPictureInPictureController.isPictureInPictureSupported(),
              let c = AVPictureInPictureController(playerLayer: v.video) else { return }
        view = v
        controller = c
        c.delegate = self
        watch = c.observe(\.isPictureInPicturePossible, options: [.initial, .new]) { [weak self] c, _ in
            let p = c.isPictureInPicturePossible
            Task { @MainActor in self?.possible = p }
        }
    }

    func auto(_ yes: Bool) {
        let want = yes && !full
        guard let c = controller, c.canStartPictureInPictureAutomaticallyFromInline != want else { return }
        c.canStartPictureInPictureAutomaticallyFromInline = want
    }

    func start() {
        guard let c = controller, c.isPictureInPicturePossible else { return }
        if let l = ReelPiP.live, l !== self { l.stop() }
        fromButton = true
        c.startPictureInPicture()
    }

    func stop() { controller?.stopPictureInPicture() }

    func leftAlone() { alone = true }

    static func stopAll() { live?.stop() }

    nonisolated func pictureInPictureControllerWillStartPictureInPicture(_ c: AVPictureInPictureController) {
        MainActor.assumeIsolated { self.began() }
    }

    nonisolated func pictureInPictureControllerDidStartPictureInPicture(_ c: AVPictureInPictureController) {
        MainActor.assumeIsolated { self.started() }
    }

    nonisolated func pictureInPictureController(_ c: AVPictureInPictureController,
                                                failedToStartPictureInPictureWithError error: Error) {
        MainActor.assumeIsolated { self.ended() }
    }

    nonisolated func pictureInPictureControllerDidStopPictureInPicture(_ c: AVPictureInPictureController) {
        MainActor.assumeIsolated { self.ended() }
    }

    nonisolated func pictureInPictureController(_ c: AVPictureInPictureController,
                                                restoreUserInterfaceForPictureInPictureStopWithCompletionHandler done: @escaping (Bool) -> Void) {
        MainActor.assumeIsolated { self.back() }
        done(true)
    }

    private func began() {
        on = true
        ReelPiP.live = self
        kept = view
        if let p = view?.video.player, let item = p.currentItem {
            loop = NotificationCenter.default.publisher(for: AVPlayerItem.didPlayToEndTimeNotification, object: item)
                .receive(on: DispatchQueue.main)
                .sink { [weak p] _ in
                    MainActor.assumeIsolated {
                        guard let p, ReelPiP.live != nil else { return }
                        p.seek(to: .zero)
                        p.play()
                    }
                }
        }
    }

    private func started() {
        guard fromButton else { return }
        fromButton = false
        closeReels?()
    }

    private func back() {
        guard alone, let p = kept?.video.player else { return }
        ReelPiP.resume = (code, p.currentTime())
        ReelOpen.shared.code = code
        MooRoute.open("reels")
    }

    private func ended() {
        on = false
        fromButton = false
        loop = nil
        if alone {
            kept?.video.player?.pause()
            kept?.video.player = nil
            if !ReelPiP.pagerOpen { ReelAudio.off() }
        }
        alone = false
        kept = nil
        if ReelPiP.live === self { ReelPiP.live = nil }
    }
}

@MainActor
final class ReelOpen: ObservableObject {
    static let shared = ReelOpen()
    @Published var code: String?
}

@MainActor
enum ReelFull {
    private static var watching: Watch?

    static func show(_ player: AVPlayer, done: @escaping () -> Void) {
        guard let top = SlackUI.top() else { return done() }
        let c = AVPlayerViewController()
        c.player = player
        c.videoGravity = .resizeAspect
        c.allowsPictureInPicturePlayback = false
        c.modalPresentationStyle = .fullScreen
        let w = Watch(done)
        watching = w
        c.delegate = w
        Orient.mask = .allButUpsideDown
        top.present(c, animated: true) { player.play() }
    }

    @MainActor
    final class Watch: NSObject, AVPlayerViewControllerDelegate {
        private var done: (() -> Void)?
        init(_ done: @escaping () -> Void) { self.done = done }

        nonisolated func playerViewController(_ c: AVPlayerViewController,
                                              willEndFullScreenPresentationWithAnimationCoordinator k: UIViewControllerTransitionCoordinator) {
            MainActor.assumeIsolated {
                Orient.mask = .portrait
                _ = k.animate(alongsideTransition: nil) { ctx in
                    MainActor.assumeIsolated {
                        if ctx.isCancelled { Orient.mask = .allButUpsideDown } else { self.finish() }
                    }
                }
            }
        }

        private func finish() {
            Orient.portrait()
            done?()
            done = nil
            if ReelFull.watching === self { ReelFull.watching = nil }
        }
    }
}

@MainActor
enum Orient {
    static var mask: UIInterfaceOrientationMask = .portrait

    static func portrait() {
        mask = .portrait
        for s in UIApplication.shared.connectedScenes.compactMap({ $0 as? UIWindowScene }) {
            s.windows.forEach { $0.rootViewController?.setNeedsUpdateOfSupportedInterfaceOrientations() }
            s.requestGeometryUpdate(.iOS(interfaceOrientations: .portrait)) { _ in }
        }
    }
}

enum ReelAudio {
    @MainActor private static var before: (AVAudioSession.Category, AVAudioSession.Mode, AVAudioSession.CategoryOptions)?

    @MainActor static func on() {
        let s = AVAudioSession.sharedInstance()
        if before == nil { before = (s.category, s.mode, s.categoryOptions) }
        try? s.setCategory(.playback, mode: .moviePlayback, options: [])
        try? s.setActive(true)
    }

    @MainActor static func off() {
        let s = AVAudioSession.sharedInstance()
        if let b = before { try? s.setCategory(b.0, mode: b.1, options: b.2) }
        before = nil
        try? s.setActive(false, options: .notifyOthersOnDeactivation)
    }
}
