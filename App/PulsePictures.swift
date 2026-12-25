import SwiftUI
import UIKit

@MainActor
final class PulsePictures {
    static let shared = PulsePictures()

    private let memory = NSCache<NSString, UIImage>()
    private var loading: [String: Task<Data?, Never>] = [:]
    private let folder: URL? = {
        guard let c = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask).first else { return nil }
        let f = c.appendingPathComponent("PulsePictures", isDirectory: true)
        try? FileManager.default.createDirectory(at: f, withIntermediateDirectories: true)
        return f
    }()

    private func file(_ id: String) -> URL? { folder?.appendingPathComponent(id) }

    func ready(_ id: String) -> UIImage? {
        if let i = memory.object(forKey: id as NSString) { return i }
        guard let f = file(id), let d = try? Data(contentsOf: f), let i = UIImage(data: d) else { return nil }
        memory.setObject(i, forKey: id as NSString)
        return i
    }

    func load(_ id: String) async -> UIImage? {
        if let i = ready(id) { return i }
        let t: Task<Data?, Never>
        if let had = loading[id] {
            t = had
        } else {
            t = Task { try? await PulseClient.shared.picture(id) }
            loading[id] = t
        }
        let got = await t.value
        loading[id] = nil
        guard let got, let i = UIImage(data: got) else { return nil }
        memory.setObject(i, forKey: id as NSString)
        if let f = file(id), !FileManager.default.fileExists(atPath: f.path) { try? got.write(to: f, options: .atomic) }
        return i
    }
}

struct PulsePictureOpen: Identifiable {
    let ids: [String]
    let at: Int
    var id: String { ids.joined(separator: ",") + "#\(at)" }
}

struct PulsePictureStack: View {
    let ids: [String]
    var width: CGFloat = 220
    @State private var open: PulsePictureOpen?

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            ForEach(Array(ids.enumerated()), id: \.element) { i, id in
                PulseThumb(id: id, width: width) { open = PulsePictureOpen(ids: ids, at: i) }
            }
        }
        .fullScreenCover(item: $open) { PulsePictureViewer(ids: $0.ids, at: $0.at) }
    }
}

private struct PulseThumb: View {
    let id: String
    let width: CGFloat
    let tap: () -> Void
    @State private var image: UIImage?
    @State private var failed = false

    var body: some View {
        Group {
            if let image {
                let h = min(width * 1.4, max(90, width * image.size.height / max(1, image.size.width)))
                Image(uiImage: image)
                    .resizable()
                    .scaledToFill()
                    .frame(width: width, height: h)
                    .clipShape(RoundedRectangle(cornerRadius: Skin.r(12), style: .continuous))
                    .contentShape(RoundedRectangle(cornerRadius: Skin.r(12), style: .continuous))
                    .onTapGesture(perform: tap)
                    .accessibilityLabel("Photo")
                    .accessibilityAddTraits(.isButton)
                    .accessibilityHint("Opens it full screen")
            } else {
                RoundedRectangle(cornerRadius: Skin.r(12), style: .continuous)
                    .fill(Color(uiColor: .tertiarySystemFill))
                    .frame(width: width, height: width * 0.66)
                    .overlay {
                        if failed {
                            VStack(spacing: 5) {
                                Image(systemName: "photo").font(.title3)
                                Text("Tap to load the photo").font(.caption)
                            }
                            .foregroundStyle(.secondary)
                        } else {
                            ProgressView()
                        }
                    }
                    .contentShape(RoundedRectangle(cornerRadius: Skin.r(12), style: .continuous))
                    .onTapGesture { if failed { Task { await get() } } }
                    .accessibilityLabel(failed ? "Photo didn't load. Tap to try again" : "Photo loading")
            }
        }
        .task(id: id) { await get() }
    }

    private func get() async {
        if let i = PulsePictures.shared.ready(id) {
            image = i
            return
        }
        failed = false
        image = await PulsePictures.shared.load(id)
        failed = image == nil
    }
}

struct PulsePictureViewer: View {
    let ids: [String]
    @State private var at: Int
    @State private var zoomed = false
    @State private var drop: CGFloat = 0
    @Environment(\.dismiss) private var dismiss

    init(ids: [String], at: Int) {
        self.ids = ids
        _at = State(initialValue: at)
    }

    var body: some View {
        ZStack {
            Color.black.opacity(1 - min(0.5, abs(drop) / 700)).ignoresSafeArea()
            TabView(selection: $at) {
                ForEach(Array(ids.enumerated()), id: \.element) { i, id in
                    PulseZoomPicture(id: id, zoomed: $zoomed).tag(i)
                }
            }
            .tabViewStyle(.page(indexDisplayMode: ids.count > 1 ? .automatic : .never))
            .ignoresSafeArea()
            .offset(y: drop)
            .simultaneousGesture(
                DragGesture(minimumDistance: 24)
                    .onChanged { v in
                        guard !zoomed, abs(v.translation.height) > abs(v.translation.width) else { return }
                        drop = max(0, v.translation.height)
                    }
                    .onEnded { v in
                        if !zoomed && drop > 110 {
                            dismiss()
                        } else {
                            withAnimation(.snappy(duration: 0.25)) { drop = 0 }
                        }
                    },
                including: zoomed ? .subviews : .all)
            VStack {
                HStack {
                    Button { dismiss() } label: {
                        Image(systemName: "xmark")
                            .font(.system(size: 16, weight: .semibold))
                            .foregroundStyle(.white)
                            .frame(width: 40, height: 40)
                            .background(Circle().fill(Color.white.opacity(0.16)))
                    }
                    .accessibilityLabel("Close")
                    Spacer()
                    if ids.count > 1 {
                        Text("\(at + 1) of \(ids.count)")
                            .font(.subheadline.weight(.semibold))
                            .foregroundStyle(.white.opacity(0.85))
                    }
                    Spacer()
                    share
                }
                .padding(.horizontal, 16)
                .padding(.top, 8)
                Spacer()
            }
            .opacity(drop > 0 ? 0 : 1)
        }
        .statusBarHidden()
    }

    @ViewBuilder private var share: some View {
        if at < ids.count, let i = PulsePictures.shared.ready(ids[at]) {
            let picture = Image(uiImage: i)
            ShareLink(item: picture, preview: SharePreview("Photo", image: picture)) {
                Image(systemName: "square.and.arrow.up")
                    .font(.system(size: 16, weight: .semibold))
                    .foregroundStyle(.white)
                    .frame(width: 40, height: 40)
                    .background(Circle().fill(Color.white.opacity(0.16)))
            }
            .accessibilityLabel("Share")
        } else {
            Color.clear.frame(width: 40, height: 40)
        }
    }
}

private struct PulseZoomPicture: View {
    let id: String
    @Binding var zoomed: Bool
    @State private var image: UIImage?
    @State private var failed = false
    @State private var scale: CGFloat = 1
    @State private var base: CGFloat = 1
    @State private var pan: CGSize = .zero
    @State private var panBase: CGSize = .zero

    var body: some View {
        GeometryReader { g in
            ZStack {
                if let image {
                    Image(uiImage: image)
                        .resizable()
                        .scaledToFit()
                        .scaleEffect(scale)
                        .offset(pan)
                        .frame(width: g.size.width, height: g.size.height)
                        .contentShape(Rectangle())
                        .onTapGesture(count: 2) {
                            withAnimation(.snappy(duration: 0.25)) {
                                if scale > 1.01 { reset() } else { set(2.5) }
                            }
                        }
                        .gesture(MagnifyGesture()
                            .onChanged { v in scale = min(5, max(1, base * v.magnification)) }
                            .onEnded { _ in
                                withAnimation(.snappy(duration: 0.2)) { if scale <= 1.01 { reset() } else { set(scale) } }
                            })
                        .simultaneousGesture(DragGesture()
                            .onChanged { v in
                                pan = CGSize(width: panBase.width + v.translation.width,
                                             height: panBase.height + v.translation.height)
                            }
                            .onEnded { _ in panBase = pan },
                            including: scale > 1.01 ? .all : .subviews)
                        .accessibilityLabel("Photo")
                        .accessibilityHint("Double-tap to zoom")
                } else if failed {
                    Button {
                        Task { await get() }
                    } label: {
                        VStack(spacing: 6) {
                            Image(systemName: "photo").font(.title2)
                            Text("The photo didn't load. Tap to try again").font(.subheadline)
                        }
                        .foregroundStyle(.white.opacity(0.8))
                    }
                } else {
                    ProgressView().tint(.white)
                }
            }
            .frame(width: g.size.width, height: g.size.height)
        }
        .task(id: id) { await get() }
        .onDisappear { reset() }
    }

    private func set(_ s: CGFloat) {
        scale = s
        base = s
        zoomed = true
    }

    private func reset() {
        scale = 1
        base = 1
        pan = .zero
        panBase = .zero
        zoomed = false
    }

    private func get() async {
        if let i = PulsePictures.shared.ready(id) {
            image = i
            return
        }
        failed = false
        image = await PulsePictures.shared.load(id)
        failed = image == nil
    }
}
