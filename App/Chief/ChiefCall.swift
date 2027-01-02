import SwiftUI

struct ChiefCall: View {
    @ObservedObject private var voice = ChiefVoice.shared
    @ObservedObject private var store = ChiefStore.shared
    @ObservedObject private var link = MooLink.shared
    @Environment(\.accessibilityReduceMotion) private var calm

    var body: some View {
        GeometryReader { g in
            let s = V2CallSpace(g)
            screen(s)
                .frame(width: s.size.width, height: s.size.height)
                .offset(x: -s.left, y: -s.top)
        }
        .background(V2CallLook.night.ignoresSafeArea())
        .environment(\.colorScheme, .dark)
    }

    private func screen(_ s: V2CallSpace) -> some View {
        ZStack(alignment: .top) {
            ground(s)
            face.scaleEffect(min(1, s.k)).position(x: s.size.width / 2, y: 372 * s.k)
            words.padding(.top, 118 * s.k)
            VStack(spacing: 18) {
                Spacer(minLength: 0)
                caption
                if case .failed(let why) = voice.stage { broken(why) }
                V2CallBar(blocks: blocks, low: s.low)
            }
        }
        .accessibilityElement(children: .contain)
        .accessibilityAction(.escape) { voice.end() }
    }

    @ViewBuilder private var words: some View {
        if voice.stage == .on, let since = voice.since {
            TimelineView(.periodic(from: since, by: 1)) { t in
                V2CallWords(title: store.name, line: voice.doing.isEmpty ? Self.clock(t.date.timeIntervalSince(since)) : voice.doing)
            }
        } else {
            V2CallWords(title: store.name, line: line, quiet: failed)
        }
    }

    private var failed: Bool { if case .failed = voice.stage { return true } else { return false } }
    private var line: String {
        switch voice.stage {
        case .ringing: return "Calling"
        case .on: return ""
        case .closing: return "Hanging up"
        case .failed: return "No call"
        }
    }

    static func clock(_ t: TimeInterval) -> String {
        let n = max(0, Int(t))
        return n < 3600 ? String(format: "%d:%02d", n / 60, n % 60) : String(format: "%d:%02d:%02d", n / 3600, n / 60 % 60, n % 60)
    }

    private func ground(_ s: V2CallSpace) -> some View {
        ZStack {
            V2CallLook.night
            if let her = store.photo {
                Image(uiImage: her).resizable().scaledToFill()
                    .frame(width: s.size.width, height: s.size.height)
                    .scaleEffect(1.25)
                    .blur(radius: 46)
                    .overlay(Color.black.opacity(0.55))
            }
        }
        .frame(width: s.size.width, height: s.size.height)
        .clipped()
        .accessibilityHidden(true)
    }

    private var face: some View {
        ZStack {
            V2CallRings(light: voice.stage == .ringing ? 0.9 : voice.talks ? 0.8 : 0.35, still: calm || voice.stage == .closing || failed || (voice.stage == .on && !voice.talks))
            ChiefFace(size: 184, dark: true)
                .background(Circle().fill(V2CallLook.night))
                .grayscale(failed ? 1 : 0)
        }
        .animation(calm ? nil : .easeInOut(duration: 0.35), value: voice.talks)
    }

    @ViewBuilder private var caption: some View {
        if voice.stage == .on, !voice.hers.isEmpty {
            Text(voice.hers).font(.system(size: 19, weight: .medium)).foregroundStyle(Color.white)
                .multilineTextAlignment(.center)
                .lineLimit(4).minimumScaleFactor(0.8)
                .padding(.horizontal, V2.side)
                .frame(maxWidth: .infinity)
                .id(voice.hers)
                .transition(.opacity)
        }
    }

    private func broken(_ why: String) -> some View {
        VStack(spacing: 16) {
            Text(why).font(.system(size: 16)).foregroundStyle(V2CallLook.quiet).multilineTextAlignment(.center)
                .fixedSize(horizontal: false, vertical: true)
            if ChiefVoiceKey.ready { V2Button("Call again") { voice.start() } } else {
                V2Button("Open Setup") {
                    voice.end()
                    DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) { link.tab = "setup" }
                }
            }
        }
        .padding(.horizontal, V2.side)
    }

    private var blocks: [V2CallBlock] {
        let end = V2CallBlock(title: failed ? "Close" : "End", icon: failed ? "xmark" : "phone.down.fill", tone: failed ? .dark : .red) { voice.end() }
        guard !failed else { return [end] }
        return [
            V2CallBlock(title: "Mute", icon: voice.muted ? "mic.slash.fill" : "mic.fill", tone: voice.muted ? .white : .dark) { voice.muted.toggle() },
            V2CallBlock(title: "Speaker", icon: voice.loud ? "speaker.wave.2.fill" : "speaker.fill", tone: voice.loud ? .white : .dark) { voice.loud.toggle() },
            end
        ]
    }
}
