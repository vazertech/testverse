import AVFoundation
import ImageIO
import SwiftUI
import UIKit

extension SavedReel {
    var local: Bool { StoryShelf.owns(code) }
    var photo: Bool { kind == "photo" }
}

@MainActor
final class StoryShelf: ObservableObject {
    static let shared = StoryShelf()

    @Published private(set) var list: [SavedReel] = []
    @Published private(set) var size: Int64 = 0
    private var have: Set<String> = []
    private var looked = false
    private var drawing: Set<String> = []
    private let pics = NSCache<NSString, UIImage>()

    nonisolated private static let mark = "story~"
    nonisolated private static let goneKey = "stories.gone"
    nonisolated private static let endings: Set<String> = ["mp4", "jpg", "png", "webp", "heic", "avif"]

    nonisolated static func owns(_ code: String) -> Bool { code.hasPrefix(mark) }
    nonisolated static func code(_ name: String) -> String { mark + name }
    nonisolated static func file(_ code: String) -> URL { dir.appendingPathComponent(String(code.dropFirst(mark.count))) }
    nonisolated private static func cover(_ code: String) -> URL {
        dir.appendingPathComponent("covers", isDirectory: true).appendingPathComponent(String(code.dropFirst(mark.count)) + ".jpg")
    }

    nonisolated private static let dir: URL = {
        let base = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        var d = base.appendingPathComponent("SavedStories", isDirectory: true)
        try? FileManager.default.createDirectory(at: d.appendingPathComponent("covers", isDirectory: true), withIntermediateDirectories: true)
        var v = URLResourceValues()
        v.isExcludedFromBackup = true
        try? d.setResourceValues(v)
        return d
    }()

    func has(_ code: String) -> Bool { have.contains(code) }

    func wake() {
        load()
        guard !looked, Downloads.settled else { return }
        looked = true
        Task.detached(priority: .utility) {
            let gone = Set(UserDefaults.standard.stringArray(forKey: Self.goneKey) ?? [])
            var new = false
            Downloads.each({ n in
                Self.reel(n) != nil && !gone.contains(n) && !FileManager.default.fileExists(atPath: Self.file(Self.code(n)).path)
            }, { f in
                if Self.copy(f, f.lastPathComponent) { new = true }
            })
            if new { await StoryShelf.shared.load() }
        }
    }

    nonisolated static func keep(_ file: URL, _ name: String) {
        if let gone = UserDefaults.standard.stringArray(forKey: goneKey), gone.contains(name) {
            UserDefaults.standard.set(gone.filter { $0 != name }, forKey: goneKey)
        }
        _ = copy(file, name)
    }

    nonisolated private static func copy(_ file: URL, _ name: String) -> Bool {
        let to = Self.file(code(name))
        try? FileManager.default.removeItem(at: to)
        return (try? FileManager.default.copyItem(at: file, to: to)) != nil
    }

    func load() {
        let keys: Set<URLResourceKey> = [.creationDateKey, .fileSizeKey]
        let files = (try? FileManager.default.contentsOfDirectory(at: Self.dir, includingPropertiesForKeys: Array(keys))) ?? []
        var all: [(reel: SavedReel, at: Date)] = []
        var sum: Int64 = 0
        for f in files {
            guard let r = Self.reel(f.lastPathComponent) else { continue }
            let v = try? f.resourceValues(forKeys: keys)
            sum += Int64(v?.fileSize ?? 0)
            all.append((r, v?.creationDate ?? .distantPast))
        }
        all.sort { $0.at != $1.at ? $0.at > $1.at : $0.reel.code > $1.reel.code }
        have = Set(all.map { $0.reel.code })
        size = sum
        list = all.map { $0.reel }
    }

    func remove(_ code: String) {
        let name = String(code.dropFirst(Self.mark.count))
        let gone = UserDefaults.standard.stringArray(forKey: Self.goneKey) ?? []
        UserDefaults.standard.set(Array((gone.filter { $0 != name } + [name]).suffix(2000)), forKey: Self.goneKey)
        try? FileManager.default.removeItem(at: Self.file(code))
        try? FileManager.default.removeItem(at: Self.cover(code))
        pics.removeObject(forKey: code as NSString)
        drawing.remove(code)
        load()
    }

    nonisolated static func reel(_ name: String) -> SavedReel? {
        let end = (name as NSString).pathExtension.lowercased(), stem = (name as NSString).deletingPathExtension
        guard endings.contains(end), !name.hasPrefix("."), let cut = stem.range(of: "_story_", options: .backwards) else { return nil }
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd_HHmm"
        guard let at = f.date(from: String(stem[cut.upperBound...].prefix(15))) else { return nil }
        f.dateFormat = "d MMM yyyy, HH:mm"
        var r = SavedReel(code: code(name))
        r.kind = end == "mp4" ? "story" : "photo"
        r.user = String(stem[..<cut.lowerBound])
        r.caption = "Story from " + f.string(from: at)
        return r
    }

    func picture(_ code: String) -> UIImage? {
        if let i = pics.object(forKey: code as NSString) { return i }
        if let i = UIImage(contentsOfFile: Self.cover(code).path) {
            pics.setObject(i, forKey: code as NSString)
            return i
        }
        if have.contains(code), !drawing.contains(code) {
            drawing.insert(code)
            Task.detached(priority: .utility) {
                let ok = await Self.draw(code)
                await StoryShelf.shared.drawn(code, ok)
            }
        }
        return nil
    }

    private func drawn(_ code: String, _ ok: Bool) {
        guard ok else { return }
        drawing.remove(code)
        objectWillChange.send()
    }

    nonisolated private static func draw(_ code: String) async -> Bool {
        let f = file(code)
        var i = small(f, 900)
        if i == nil {
            let g = AVAssetImageGenerator(asset: AVURLAsset(url: f))
            g.appliesPreferredTrackTransform = true
            g.maximumSize = CGSize(width: 900, height: 900)
            if let c = try? await g.image(at: CMTime(seconds: 0.1, preferredTimescale: 600)).image { i = UIImage(cgImage: c) }
        }
        guard let d = i?.jpegData(compressionQuality: 0.8) else { return false }
        return (try? d.write(to: cover(code), options: .atomic)) != nil
    }

    nonisolated static func small(_ f: URL, _ side: Int) -> UIImage? {
        let o: [CFString: Any] = [kCGImageSourceCreateThumbnailFromImageAlways: true,
                                  kCGImageSourceCreateThumbnailWithTransform: true,
                                  kCGImageSourceThumbnailMaxPixelSize: side]
        guard let s = CGImageSourceCreateWithURL(f as CFURL, nil),
              let i = CGImageSourceCreateThumbnailAtIndex(s, 0, o as CFDictionary) else { return nil }
        return UIImage(cgImage: i)
    }
}

struct StoryGrid: View {
    @ObservedObject private var shelf = StoryShelf.shared
    let play: (String) -> Void
    @State private var removing: SavedReel?
    private let cols = Array(repeating: GridItem(.flexible(), spacing: 2), count: 3)

    var body: some View {
        ScrollView {
            LazyVGrid(columns: cols, spacing: 2) {
                ForEach(shelf.list) { r in tile(r) }
            }
            Text("Stories you save on Instagram show here too, kept on this phone.")
                .font(.system(size: 13))
                .foregroundStyle(.secondary)
                .multilineTextAlignment(.center)
                .padding(.horizontal, 32)
                .padding(.vertical, 18)
        }
        .confirmationDialog("Remove this story?", isPresented: Binding(get: { removing != nil }, set: { if !$0 { removing = nil } }),
                            titleVisibility: .visible, presenting: removing) { r in
            Button("Remove", role: .destructive) { shelf.remove(r.code) }
        } message: { _ in
            Text(StoryGrid.stays)
        }
    }

    static let stays = "It leaves this page. The file in your Downloads folder stays."

    private func tile(_ r: SavedReel) -> some View {
        Button { play(r.code) } label: {
            Color(white: 0.96)
                .aspectRatio(9.0 / 16.0, contentMode: .fit)
                .overlay {
                    if let i = shelf.picture(r.code) { Image(uiImage: i).resizable().scaledToFill() }
                }
                .clipped()
                .overlay(alignment: .bottom) {
                    HStack(spacing: 4) {
                        Text(r.user).font(.system(size: 11, weight: .semibold)).lineLimit(1)
                        Spacer(minLength: 0)
                        if !r.photo { Image(systemName: "play.fill").font(.system(size: 11)) }
                    }
                    .foregroundStyle(.white)
                    .shadow(color: .black.opacity(0.6), radius: 2)
                    .padding(6)
                }
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .contextMenu {
            ShareLink(item: StoryShelf.file(r.code)) { Label(r.photo ? "Share photo" : "Share video", systemImage: "square.and.arrow.up") }
            Button(role: .destructive) { removing = r } label: { Label("Remove", systemImage: "trash") }
        }
        .accessibilityLabel((r.photo ? "Photo story by " : "Video story by ") + r.user)
    }
}

struct StillPage: View {
    let reel: SavedReel
    let active: Bool
    let deck: ReelDeck
    @ObservedObject private var shelf = StoryShelf.shared
    @AppStorage("reels.auto") private var auto = false
    @State private var image: UIImage?
    @State private var paused = false
    @State private var holding = false
    @State private var at = 0.0
    @State private var zoom: CGFloat = 1
    @State private var anchor: UnitPoint = .center
    @State private var removing = false
    private static let stay = 5.0

    private var zoomed: Bool { zoom > 1.01 }
    private var running: Bool { active && auto && !paused && !holding && !zoomed && !removing }

    var body: some View {
        ZStack(alignment: .bottomLeading) {
            Color.black
            if let i = image ?? shelf.picture(reel.code) {
                Color.clear
                    .overlay { Image(uiImage: i).resizable().aspectRatio(contentMode: tall(i) ? .fill : .fit) }
                    .clipped()
                    .scaleEffect(zoom, anchor: anchor)
            }
            ReelTouch(tap: { if auto { paused.toggle() } }, hold: { held($0) }, pinch: { s, a, done in pinched(s, a, done) })
            ReelWords(reel: reel).opacity(zoomed ? 0 : 1)
            if auto, active {
                GeometryReader { g in
                    ZStack(alignment: .leading) {
                        Capsule().fill(Color.white.opacity(0.3))
                        Capsule().fill(Color.white).frame(width: max(1, g.size.width) * min(1, at / Self.stay))
                    }
                    .frame(height: 2)
                    .frame(maxHeight: .infinity)
                }
                .frame(height: 26)
                .padding(.horizontal, 12)
                .padding(.bottom, 30)
                .opacity(zoomed ? 0 : 1)
                .allowsHitTesting(false)
            }
        }
        .overlay {
            if paused, auto {
                Image(systemName: "play.fill")
                    .font(.system(size: 44))
                    .foregroundStyle(.white.opacity(0.85))
                    .shadow(color: .black.opacity(0.4), radius: 6)
                    .allowsHitTesting(false)
            }
        }
        .overlay(alignment: .bottomTrailing) {
            VStack(spacing: 4) {
                ReelPage.side("trash", "Remove") { removing = true }
                Menu {
                    ShareLink(item: StoryShelf.file(reel.code)) { Label("Share photo", systemImage: "square.and.arrow.up") }
                    Button(role: .destructive) { removing = true } label: { Label("Remove", systemImage: "trash") }
                } label: { ReelPage.dots }
                .accessibilityLabel("More")
                .padding(.trailing, 8)
                .padding(.bottom, 58)
            }
            .opacity(zoomed ? 0 : 1)
        }
        .confirmationDialog("Remove this story?", isPresented: $removing, titleVisibility: .visible) {
            Button("Remove", role: .destructive) { shelf.remove(reel.code) }
        } message: {
            Text(StoryGrid.stays)
        }
        .task {
            let f = StoryShelf.file(reel.code)
            image = await Task.detached(priority: .userInitiated) { StoryShelf.small(f, 2600) }.value
        }
        .task(id: running) {
            guard running else { return }
            while at < Self.stay {
                try? await Task.sleep(nanoseconds: 50_000_000)
                if Task.isCancelled { return }
                at += 0.05
            }
            _ = deck.advance(from: reel.code)
        }
        .onChange(of: active) { _, _ in
            at = 0
            paused = false
        }
        .onDisappear { image = nil }
    }

    private func tall(_ i: UIImage) -> Bool { i.size.height > 0 && i.size.width / i.size.height < 0.7 }

    private func held(_ on: Bool) {
        holding = on
        still()
    }

    private func pinched(_ scale: CGFloat, _ place: UnitPoint, _ done: Bool) {
        if done {
            withAnimation(.spring(response: 0.3, dampingFraction: 0.85)) { zoom = 1 }
        } else {
            if !zoomed { anchor = place }
            zoom = scale
        }
        still()
    }

    private func still() {
        if active { deck.still = zoomed || holding }
    }
}
