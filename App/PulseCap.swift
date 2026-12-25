import AVKit
import SwiftUI
import UIKit

enum PulseCap {
    static let host = "https://cap.yourtoken.io"

    static func page(_ id: String) -> URL? { URL(string: host + "/s/" + id) }
    static func video(_ id: String) -> URL? { URL(string: host + "/api/playlist?videoId=" + id + "&videoType=mp4") }
    static func poster(_ id: String) -> URL? { URL(string: host + "/api/video/preview?videoId=" + id) }

    @MainActor private static let posters = NSCache<NSString, UIImage>()

    @MainActor static func firstFrame(_ id: String) async -> UIImage? {
        if let i = posters.object(forKey: id as NSString) { return i }
        guard let u = poster(id), let got = try? await URLSession.shared.data(from: u),
              (got.1 as? HTTPURLResponse)?.statusCode == 200, let i = UIImage(data: got.0) else { return nil }
        posters.setObject(i, forKey: id as NSString)
        return i
    }
}

struct PulseCapStack: View {
    let ids: [String]
    var width: CGFloat? = nil

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            ForEach(ids, id: \.self) { PulseCapVideo(id: $0, width: width) }
        }
    }
}

struct PulseCapVideo: View {
    let id: String
    var width: CGFloat? = nil
    @State private var player: AVPlayer?
    @State private var poster: UIImage?
    @Environment(\.openURL) private var openURL

    var body: some View {
        Color.black
            .aspectRatio(16.0 / 9.0, contentMode: .fit)
            .frame(maxWidth: width ?? .infinity)
            .overlay {
                if let player {
                    PulseCapPlayer(player: player)
                } else {
                    cover
                }
            }
            .clipShape(RoundedRectangle(cornerRadius: Skin.r(14), style: .continuous))
            .contextMenu {
                if let u = PulseCap.page(id) {
                    Button { openURL(u) } label: { Label("Open in Cap", systemImage: "safari") }
                    Button { UIPasteboard.general.url = u } label: { Label("Copy link", systemImage: "link") }
                }
            }
            .task(id: id) { if poster == nil { poster = await PulseCap.firstFrame(id) } }
            .onDisappear { stop() }
    }

    private var cover: some View {
        ZStack {
            if let poster {
                Image(uiImage: poster).resizable().scaledToFill()
            }
            Circle().fill(Color.black.opacity(0.55)).frame(width: 46, height: 46)
                .overlay(
                    Image(systemName: "play.fill").font(.system(size: 18, weight: .semibold)).foregroundStyle(.white)
                        .offset(x: 1.5)
                )
            VStack {
                Spacer(minLength: 0)
                HStack {
                    Label("Recording", systemImage: "video.fill")
                        .font(.caption2.weight(.semibold))
                        .foregroundStyle(.white)
                        .padding(.horizontal, 8).padding(.vertical, 4)
                        .background(Pill().fill(Color.black.opacity(0.55)))
                    Spacer(minLength: 0)
                }
            }
            .padding(8)
        }
        .clipped()
        .contentShape(Rectangle())
        .onTapGesture { play() }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("Cap recording")
        .accessibilityHint("Plays it here")
        .accessibilityAddTraits([.isButton, .startsMediaSession])
    }

    private func play() {
        guard player == nil, let u = PulseCap.video(id) else { return }
        UIImpactFeedbackGenerator(style: .light).impactOccurred()
        ReelAudio.on()
        let p = AVPlayer(url: u)
        withAnimation(.easeOut(duration: 0.15)) { player = p }
        p.play()
    }

    private func stop() {
        guard let p = player else { return }
        p.pause()
        player = nil
        ReelAudio.off()
    }
}

struct PulseCapPlayer: UIViewControllerRepresentable {
    let player: AVPlayer

    func makeUIViewController(context: Context) -> AVPlayerViewController {
        let c = AVPlayerViewController()
        c.player = player
        c.videoGravity = .resizeAspect
        c.allowsPictureInPicturePlayback = true
        c.entersFullScreenWhenPlaybackBegins = false
        c.view.backgroundColor = .black
        return c
    }

    func updateUIViewController(_ c: AVPlayerViewController, context: Context) {
        if c.player !== player { c.player = player }
    }
}
