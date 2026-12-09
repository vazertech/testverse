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
            store.refresh()
            size = store.size()
        }
        .onChange(of: store.copying) { _, _ in size = store.size() }
    }

    private var line: String {
        let list = store.shown
        guard !list.isEmpty else { return "from your Saved on Instagram" }
        let on = list.filter { store.hasVideo($0.code) }.count
        var s = "\(list.count) saved · \(on) offline"
        if size > 0 { s += " · " + ByteCountFormatter.string(fromByteCount: size, countStyle: .file) }
        if store.copying > 0 { s += " · downloading \(store.copying)" }
        return s
    }

    private var menu: some View {
        Menu {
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

struct ReelPager: View {
    @ObservedObject private var store = ReelStore.shared
    let start: String
    let close: () -> Void
    @State private var current: String?
    @AppStorage("reels.sound") private var sound = false
    @AppStorage("reels.auto") private var auto = false
    @State private var note = ""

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
                            ReelPage(reel: r, active: current == r.code, sound: sound, next: { next(after: r.code) })
                                .containerRelativeFrame([.horizontal, .vertical])
                                .id(r.code)
                                .onAppear { store.near(r.code) }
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
                round("arrow.up.arrow.down", auto ? "Auto-scroll off" : "Auto-scroll on", on: auto) { flipAuto() }
                round(sound ? "speaker.wave.2.fill" : "speaker.slash.fill", sound ? "Sound off" : "Sound on") { sound.toggle() }
            }
            .padding(.horizontal, 12)
            .padding(.top, 8)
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
        .onAppear { ReelAudio.on() }
        .onDisappear { ReelAudio.off() }
        .onChange(of: store.shown.isEmpty) { _, none in if none { close() } }
        .onChange(of: store.shown.map(\.code)) { old, now in
            guard let c = current, !now.contains(c), let i = old.firstIndex(of: c), !now.isEmpty else { return }
            current = now[min(i, now.count - 1)]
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

    private func next(after code: String) {
        guard auto, current == code else { return }
        let list = store.shown
        guard let i = list.firstIndex(where: { $0.code == code }), i + 1 < list.count else { return }
        withAnimation(.easeOut(duration: 0.28)) { current = list[i + 1].code }
    }
}

struct ReelPage: View {
    @ObservedObject private var store = ReelStore.shared
    let reel: SavedReel
    let active: Bool
    let sound: Bool
    var next: () -> Void = {}
    @State private var player: AVQueuePlayer?
    @State private var looper: AVPlayerLooper?
    @State private var paused = false
    @State private var open = false
    @State private var live = false
    @State private var retried = false
    @State private var removing = false
    @State private var watcher: AnyCancellable?
    @State private var ender: AnyCancellable?
    @State private var buffer: AnyCancellable?
    @State private var waiting = false
    @State private var stall: Task<Void, Never>?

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
            } else if active && player == nil && !have && reel.kind != "post" {
                if let why = store.trouble[reel.code] {
                    VStack(spacing: 10) {
                        Text(why)
                            .font(.system(size: 14, weight: .semibold))
                            .foregroundStyle(.white)
                            .multilineTextAlignment(.center)
                        Button {
                            retried = false
                            store.resolve(reel.code, again: true)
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
            } else if active && player != nil && waiting {
                ProgressView()
                    .controlSize(.large)
                    .tint(.white)
                    .allowsHitTesting(false)
            }
        }
        .overlay(alignment: .bottomTrailing) {
            VStack(spacing: 4) {
                offline
                more
            }
        }
        .confirmationDialog("Remove from offline?", isPresented: $removing, titleVisibility: .visible) {
            Button("Remove from offline", role: .destructive) { unkeep() }
        } message: {
            Text("It stays in your saved reels and plays from Instagram.")
        }
        .contentShape(Rectangle())
        .onTapGesture { toggle() }
        .onAppear { sync() }
        .onDisappear { stop() }
        .onChange(of: active) { _, _ in sync() }
        .onChange(of: have) { _, _ in sync() }
        .onChange(of: reel.video) { _, _ in sync() }
        .onChange(of: store.trouble[reel.code]) { _, t in
            guard t != nil else { return }
            Task { @MainActor in
                try? await Task.sleep(nanoseconds: 1_500_000_000)
                if store.trouble[reel.code] != nil, !store.hasVideo(reel.code) { next() }
            }
        }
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
        let wasLocal = !live && player != nil
        store.unkeep(reel.code)
        if wasLocal { stop(); sync() }
    }

    private var more: some View {
        Menu {
            if store.hasVideo(reel.code) {
                Button(role: .destructive) { removing = true } label: {
                    Label("Remove from offline", systemImage: "xmark.circle")
                }
            } else if reel.kind != "post" && !store.queued(reel.code) {
                Button { store.keep(reel.code) } label: {
                    Label("Keep offline", systemImage: "arrow.down.circle")
                }
            }
            Button { SavedReelsView.leave(then: "instareel/" + reel.code) } label: {
                Label("Open on Instagram", systemImage: "arrow.up.forward.app")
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
            } else if reel.kind != "post", let u = store.stream(reel.code) {
                item = AVPlayerItem(asset: AVURLAsset(url: u, options: ["AVURLAssetHTTPHeaderFieldsKey": ReelStore.headers]))
                live = true
            } else {
                if reel.kind != "post" { store.resolve(reel.code) }
                return
            }
            let q = AVQueuePlayer()
            let l = AVPlayerLooper(player: q, templateItem: item)
            looper = l
            q.isMuted = !sound
            player = q
            let done = next
            ender = l.publisher(for: \.loopCount).receive(on: DispatchQueue.main).sink { n in
                guard n > 0 else { return }
                Task { @MainActor in done() }
            }
            let code = reel.code, wasLive = live
            watcher = l.publisher(for: \.status).receive(on: DispatchQueue.main).sink { [weak l] s in
                guard s == .failed else { return }
                let err = (l?.error as NSError?).map { "\($0.domain) \($0.code)" } ?? ""
                Task { @MainActor in failed(code, live: wasLive, err) }
            }
            buffer = q.publisher(for: \.timeControlStatus).receive(on: DispatchQueue.main).sink { s in
                waiting = s == .waitingToPlayAtSpecifiedRate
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
        waiting = false
        stall?.cancel()
        stall = nil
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
