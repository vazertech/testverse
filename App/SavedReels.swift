import Combine
import AVFoundation
import SwiftUI
import UIKit

struct SavedReelsView: View {
    @ObservedObject private var store = ReelStore.shared
    @ObservedObject private var link = MooLink.shared
    @State private var playing: String?
    @State private var size: Int64 = 0
    private let cols = Array(repeating: GridItem(.flexible(), spacing: 2), count: 3)

    var body: some View {
        ZStack {
            VStack(spacing: 0) {
                CardChatTop("Saved reels", line: line, leadingLabel: "Back", leading: { link.tab = "moo" }) { menu }
                if store.shown.isEmpty { empty } else { grid }
            }
            .background(Color.white.ignoresSafeArea(edges: .bottom))
            if let p = playing {
                ReelPager(start: p) { playing = nil }
            }
        }
        .statusBarHidden(playing != nil)
        .onAppear {
            store.wake()
            size = store.size()
        }
        .onChange(of: store.copying) { _, _ in size = store.size() }
    }

    private var line: String {
        let list = store.shown
        guard !list.isEmpty else { return "kept on this phone" }
        let on = list.filter { store.hasVideo($0.code) }.count
        var s = "\(on) of \(list.count) on this phone"
        if size > 0 { s += " · " + ByteCountFormatter.string(fromByteCount: size, countStyle: .file) }
        if store.copying > 0 { s += " · copying \(store.copying)" }
        return s
    }

    private var menu: some View {
        Menu {
            Button { Self.leave(then: "instasaved") } label: { Label("Open Saved on Instagram", systemImage: "arrow.up.forward.app") }
            Toggle(isOn: $store.cellular) { Label("Copy on mobile data", systemImage: "antenna.radiowaves.left.and.right") }
        } label: {
            TopButton.face("ellipsis")
        }
        .accessibilityLabel("More")
    }

    private var grid: some View {
        ScrollView {
            LazyVGrid(columns: cols, spacing: 2) {
                ForEach(store.shown) { r in tile(r) }
            }
            if store.shown.contains(where: { !store.hasVideo($0.code) }) {
                Text("Tap a reel to play it from Instagram. Download keeps it on this phone, offline too.")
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
                    if !store.hasVideo(r.code) {
                        Image(systemName: "icloud.and.arrow.down")
                            .font(.system(size: 12, weight: .semibold))
                            .foregroundStyle(.white)
                            .shadow(color: .black.opacity(0.5), radius: 2)
                            .padding(6)
                    }
                }
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel(r.user.isEmpty ? "Reel" : "Reel by \(r.user)")
    }

    private var empty: some View {
        VStack(spacing: 12) {
            Spacer()
            Image(systemName: "bookmark")
                .font(.system(size: 34))
                .foregroundStyle(.secondary)
            Text("Your saved reels, kept on this phone")
                .font(.system(size: 17, weight: .semibold))
            Text("Watch them in Saved on Instagram: each one you've watched is kept here, offline too.")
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

struct ReelPager: View {
    @ObservedObject private var store = ReelStore.shared
    let start: String
    let close: () -> Void
    @State private var current: String?
    @AppStorage("reels.sound") private var sound = false

    init(start: String, close: @escaping () -> Void) {
        self.start = start
        self.close = close
        _current = State(initialValue: start)
    }

    var body: some View {
        ZStack(alignment: .top) {
            ScrollViewReader { proxy in
                ScrollView(.vertical) {
                    LazyVStack(spacing: 0) {
                        ForEach(store.shown) { r in
                            ReelPage(reel: r, active: current == r.code, sound: sound)
                                .containerRelativeFrame([.horizontal, .vertical])
                                .id(r.code)
                        }
                    }
                    .scrollTargetLayout()
                }
                .scrollTargetBehavior(.paging)
                .scrollPosition(id: $current)
                .scrollIndicators(.hidden)
                .onAppear { proxy.scrollTo(start, anchor: .top) }
            }
            .ignoresSafeArea()
            HStack {
                round("xmark", "Close") { close() }
                Spacer()
                round(sound ? "speaker.wave.2.fill" : "speaker.slash.fill", sound ? "Sound off" : "Sound on") { sound.toggle() }
            }
            .padding(.horizontal, 12)
            .padding(.top, 8)
        }
        .background(Color.black.ignoresSafeArea())
        .onAppear { ReelAudio.on() }
        .onDisappear { ReelAudio.off() }
        .onChange(of: store.shown.isEmpty) { _, none in if none { close() } }
    }

    private func round(_ icon: String, _ label: String, _ act: @escaping () -> Void) -> some View {
        Button(action: act) {
            Image(systemName: icon)
                .font(.system(size: 15, weight: .semibold))
                .foregroundStyle(.white)
                .frame(width: 36, height: 36)
                .background(Circle().fill(Color.black.opacity(0.5)))
        }
        .accessibilityLabel(label)
    }
}

struct ReelPage: View {
    @ObservedObject private var store = ReelStore.shared
    let reel: SavedReel
    let active: Bool
    let sound: Bool
    @State private var player: AVQueuePlayer?
    @State private var looper: AVPlayerLooper?
    @State private var paused = false
    @State private var open = false
    @State private var live = false
    @State private var gone = false
    @State private var watcher: AnyCancellable?

    var body: some View {
        let have = store.hasVideo(reel.code)
        ZStack(alignment: .bottomLeading) {
            Color.black
            if let i = store.picture(reel.code) {
                Image(uiImage: i).resizable().scaledToFit().frame(maxWidth: .infinity, maxHeight: .infinity)
            }
            if let p = player {
                ReelVideoLayer(player: p)
            }
            words
        }
        .overlay {
            if paused {
                Image(systemName: "play.fill")
                    .font(.system(size: 44))
                    .foregroundStyle(.white.opacity(0.85))
                    .shadow(color: .black.opacity(0.4), radius: 6)
                    .allowsHitTesting(false)
            } else if !have && reel.kind != "post" && (gone || reel.video.isEmpty) {
                VStack(spacing: 10) {
                    Text("Not on this phone yet")
                        .font(.system(size: 14, weight: .semibold))
                        .foregroundStyle(.white)
                    Button { SavedReelsView.leave(then: "instareel/" + reel.code) } label: {
                        Text("Play on Instagram")
                            .font(.system(size: 15, weight: .semibold))
                            .foregroundStyle(.black)
                            .padding(.horizontal, 16).padding(.vertical, 9)
                            .background(Capsule().fill(Color.white))
                    }
                    .buttonStyle(.plain)
                }
                .padding(.horizontal, 18).padding(.vertical, 14)
                .background(RoundedRectangle(cornerRadius: 22, style: .continuous).fill(Color.black.opacity(0.6)))
            }
        }
        .overlay(alignment: .bottomTrailing) {
            VStack(spacing: 4) {
                download
                more
            }
        }
        .contentShape(Rectangle())
        .onTapGesture { toggle() }
        .onAppear { sync() }
        .onDisappear { stop() }
        .onChange(of: active) { _, _ in sync() }
        .onChange(of: have) { _, _ in sync() }
        .onChange(of: sound) { _, s in player?.isMuted = !s }
    }

    private var words: some View {
        VStack(alignment: .leading, spacing: 6) {
            if !reel.user.isEmpty { Text(reel.user).font(.system(size: 15, weight: .semibold)) }
            if !reel.caption.isEmpty {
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
        .padding(.bottom, 46)
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    @ViewBuilder private var download: some View {
        if !store.hasVideo(reel.code) && reel.kind != "post" && !reel.video.isEmpty && !gone {
            if store.queued(reel.code) {
                ProgressView()
                    .tint(.white)
                    .frame(width: 44, height: 44)
                    .padding(.trailing, 8)
                    .accessibilityLabel("Downloading")
            } else {
                Button {
                    UIImpactFeedbackGenerator(style: .light).impactOccurred()
                    store.keep(reel.code)
                } label: {
                    Image(systemName: "arrow.down.circle")
                        .font(.system(size: 24, weight: .semibold))
                        .foregroundStyle(.white)
                        .shadow(color: .black.opacity(0.55), radius: 3)
                        .frame(width: 44, height: 44)
                }
                .accessibilityLabel("Download to this phone")
                .padding(.trailing, 8)
            }
        }
    }

    private var more: some View {
        Menu {
            Button { SavedReelsView.leave(then: "instareel/" + reel.code) } label: {
                Label("Open on Instagram", systemImage: "arrow.up.forward.app")
            }
            Button(role: .destructive) { store.remove(reel.code) } label: {
                Label("Remove from phone", systemImage: "trash")
            }
        } label: {
            Image(systemName: "ellipsis")
                .font(.system(size: 22, weight: .semibold))
                .foregroundStyle(.white)
                .shadow(color: .black.opacity(0.55), radius: 3)
                .frame(width: 44, height: 44)
        }
        .accessibilityLabel("More")
        .padding(.trailing, 8)
        .padding(.bottom, 40)
    }

    private func sync() {
        guard active else { return stop() }
        if live && store.hasVideo(reel.code) { stop() }
        if player == nil {
            let item: AVPlayerItem
            if store.hasVideo(reel.code) {
                item = AVPlayerItem(url: store.videoFile(reel.code))
                live = false
            } else if !gone, reel.kind != "post", let u = store.stream(reel.code) {
                item = AVPlayerItem(asset: AVURLAsset(url: u, options: ["AVURLAssetHTTPHeaderFieldsKey": ReelStore.headers]))
                live = true
            } else {
                return
            }
            let q = AVQueuePlayer()
            let l = AVPlayerLooper(player: q, templateItem: item)
            looper = l
            q.isMuted = !sound
            player = q
            if live {
                let code = reel.code
                watcher = l.publisher(for: \.status).receive(on: DispatchQueue.main).sink { s in
                    guard s == .failed else { return }
                    Task { @MainActor in
                        gone = true
                        stop()
                        store.expired(code)
                    }
                }
            }
        }
        paused = false
        player?.play()
    }

    private func stop() {
        watcher = nil
        player?.pause()
        looper = nil
        player = nil
        paused = false
        live = false
    }

    private func toggle() {
        guard let p = player else { return }
        if p.timeControlStatus == .paused { p.play(); paused = false } else { p.pause(); paused = true }
    }
}

struct ReelVideoLayer: UIViewRepresentable {
    let player: AVPlayer

    final class Box: UIView {
        override class var layerClass: AnyClass { AVPlayerLayer.self }
        var video: AVPlayerLayer { layer as! AVPlayerLayer }
    }

    func makeUIView(context: Context) -> Box {
        let v = Box()
        v.backgroundColor = .clear
        v.video.videoGravity = .resizeAspectFill
        v.video.player = player
        return v
    }

    func updateUIView(_ v: Box, context: Context) {
        if v.video.player !== player { v.video.player = player }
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
