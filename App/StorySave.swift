import CryptoKit
import SwiftUI
import UniformTypeIdentifiers

enum Downloads {
    private static let key = "downloads.folder", ownKey = "downloads.own"

    static var settled: Bool { UserDefaults.standard.data(forKey: key) != nil || UserDefaults.standard.bool(forKey: ownKey) }

    static func useOwn() {
        UserDefaults.standard.removeObject(forKey: key)
        UserDefaults.standard.set(true, forKey: ownKey)
    }

    static func use(_ folder: URL) -> Bool {
        let open = folder.startAccessingSecurityScopedResource()
        defer { if open { folder.stopAccessingSecurityScopedResource() } }
        guard let b = try? folder.bookmarkData() else { return false }
        UserDefaults.standard.set(b, forKey: key)
        UserDefaults.standard.set(false, forKey: ownKey)
        return true
    }

    static func put(_ file: URL, _ name: String) -> (said: String, name: String)? {
        if let b = UserDefaults.standard.data(forKey: key) {
            if let w = write(file, name, b) { return ("Saved to " + w.folder, w.name) }
            UserDefaults.standard.removeObject(forKey: key)
            return own(file, name).map { ("Couldn't open your folder. Saved in Files › Kosmos › Downloads", $0) }
        }
        return own(file, name).map { ("Saved in Files › Kosmos › Downloads", $0) }
    }

    static func add(_ file: URL, _ name: String, to dir: URL, _ copy: (URL, URL) throws -> Void = { try FileManager.default.copyItem(at: $0, to: $1) }) throws -> String {
        let fm = FileManager.default
        let stem = (name as NSString).deletingPathExtension, end = (name as NSString).pathExtension
        for n in 1...999 {
            let free = n == 1 ? name : "\(stem)_\(n).\(end)"
            let to = dir.appendingPathComponent(free)
            if fm.fileExists(atPath: dir.appendingPathComponent("." + free + ".icloud").path) { continue }
            if !fm.fileExists(atPath: to.path) {
                do {
                    try copy(file, to)
                    return free
                } catch let e as CocoaError where e.code == .fileWriteFileExists {}
            }
            if size(file) == size(to), fm.contentsEqual(atPath: file.path, andPath: to.path) { return free }
        }
        throw CocoaError(.fileWriteFileExists)
    }

    private static func size(_ f: URL) -> Int { (try? f.resourceValues(forKeys: [.fileSizeKey]))?.fileSize ?? -1 }

    private static var ownDir: URL {
        FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0].appendingPathComponent("Downloads", isDirectory: true)
    }

    static func each(_ want: (String) -> Bool, _ take: (URL) -> Void) {
        for f in (try? FileManager.default.contentsOfDirectory(at: ownDir, includingPropertiesForKeys: nil)) ?? [] where want(f.lastPathComponent) { take(f) }
        var stale = false
        guard let b = UserDefaults.standard.data(forKey: key), let dir = try? URL(resolvingBookmarkData: b, bookmarkDataIsStale: &stale),
              dir.startAccessingSecurityScopedResource() else { return }
        defer { dir.stopAccessingSecurityScopedResource() }
        for f in (try? FileManager.default.contentsOfDirectory(at: dir, includingPropertiesForKeys: nil)) ?? [] where want(f.lastPathComponent) {
            var no: NSError?
            NSFileCoordinator().coordinate(readingItemAt: f, options: .withoutChanges, error: &no) { take($0) }
        }
    }

    private static func own(_ file: URL, _ name: String) -> String? {
        try? FileManager.default.createDirectory(at: ownDir, withIntermediateDirectories: true)
        return try? add(file, name, to: ownDir)
    }

    private static func write(_ file: URL, _ name: String, _ bookmark: Data) -> (folder: String, name: String)? {
        var stale = false
        guard let dir = try? URL(resolvingBookmarkData: bookmark, bookmarkDataIsStale: &stale),
              dir.startAccessingSecurityScopedResource() else { return nil }
        defer { dir.stopAccessingSecurityScopedResource() }
        if stale, let b = try? dir.bookmarkData() { UserDefaults.standard.set(b, forKey: key) }
        let coordinated: (URL, URL) throws -> Void = { from, to in
            var no: NSError?
            var bad: Error?
            NSFileCoordinator().coordinate(writingItemAt: to, options: [], error: &no) { u in
                do { try FileManager.default.copyItem(at: from, to: u) } catch { bad = error }
            }
            if let no { throw no }
            if let bad { throw bad }
        }
        guard let put = try? add(file, name, to: dir, coordinated) else { return nil }
        return ((try? dir.resourceValues(forKeys: [.localizedNameKey]))?.localizedName ?? dir.lastPathComponent, put)
    }

    static func ending(_ d: Data) -> String? {
        let b = [UInt8](d.prefix(12))
        guard b.count == 12 else { return nil }
        if b[0] == 0xFF, b[1] == 0xD8 { return "jpg" }
        if b[0] == 0x89, b[1] == 0x50 { return "png" }
        let at4 = String(decoding: b[4..<8], as: UTF8.self), at8 = String(decoding: b[8..<12], as: UTF8.self)
        if String(decoding: b[0..<4], as: UTF8.self) == "RIFF", at8 == "WEBP" { return "webp" }
        guard at4 == "ftyp" else { return nil }
        if ["heic", "heix", "mif1", "msf1"].contains(at8) { return "heic" }
        return at8 == "avif" ? "avif" : "mp4"
    }

    static func storyName(_ user: String, _ at: Date, _ id: String, _ url: URL, _ ending: String) -> String {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd_HHmm"
        let who = user.filter { $0.isASCII && ($0.isLetter || $0.isNumber || $0 == "." || $0 == "_") }
            .trimmingCharacters(in: CharacterSet(charactersIn: "."))
        let mark = id.isEmpty ? SHA256.hash(data: Data(url.lastPathComponent.utf8)).prefix(4).map { String(format: "%02x", $0) }.joined() : String(id.suffix(6))
        return (who.isEmpty ? "instagram" : who) + "_story_" + f.string(from: at) + "_" + mark + "." + ending
    }
}

@MainActor
final class StorySaver: ObservableObject {
    static let shared = StorySaver()

    @Published private(set) var saving: Set<String> = []
    @Published private(set) var saved: Set<String> = []
    @Published var asking = false
    @Published var picking = false
    private var answered = true
    private var waiting: [CheckedContinuation<Void, Never>] = []

    func save(_ at: String) {
        guard !at.isEmpty, !saving.contains(at) else { return }
        UIImpactFeedbackGenerator(style: .light).impactOccurred()
        saving.insert(at)
        if !Downloads.settled, answered { answered = false; asking = true }
        let own = Self.numbered(at)
        Task { @MainActor in
            let why = await bring { if !own { saving.remove(at) } }
            if own { saving.remove(at) }
            if let why { return InstaWeb.shared.say(why) }
            saved.insert(at)
            guard !own else { return }
            try? await Task.sleep(nanoseconds: 2_000_000_000)
            saved.remove(at)
        }
    }

    private static func numbered(_ at: String) -> Bool {
        let seg = at.split(separator: "/")
        return seg.count >= 3 && seg[1] != "highlights" && seg[2].allSatisfy { $0.isNumber }
    }

    private func bring(_ known: () -> Void) async -> String? {
        let insta = InstaWeb.shared
        let r = await insta.storyNow()
        known()
        let status = (r?["status"] as? NSNumber)?.intValue ?? -3
        guard status == 200, let r, let s = ReelStore.address(r["url"]), let url = URL(string: s) else {
            insta.remember("A story to save: Instagram answered \(status)")
            return Self.why(status)
        }
        let tmp = FileManager.default.temporaryDirectory.appendingPathComponent("story-" + UUID().uuidString)
        defer { try? FileManager.default.removeItem(at: tmp) }
        let got = await ReelStore.fetch(url, to: tmp)
        guard got == 0 else {
            insta.remember("A story to save: its file didn't come (\(got))")
            return got == -1 ? "No connection. Try again." : "Couldn't download this story. Try again."
        }
        let head = (try? FileHandle(forReadingFrom: tmp)).flatMap { h -> Data? in defer { try? h.close() }; return try? h.read(upToCount: 12) } ?? Data()
        guard let ending = Downloads.ending(head) else {
            insta.remember("A story to save: what came isn't a picture or a video")
            return "Couldn't download this story. Try again."
        }
        let at = (r["at"] as? NSNumber).map { Date(timeIntervalSince1970: $0.doubleValue) } ?? .now
        let who = (r["user"] as? String) ?? ""
        let name = Downloads.storyName(who.isEmpty ? insta.profile : who, at, (r["id"] as? String) ?? "", url, ending)
        if !answered { await withCheckedContinuation { waiting.append($0) } }
        let said = await Task.detached(priority: .userInitiated) { () -> String? in
            guard let put = Downloads.put(tmp, name) else { return nil }
            StoryShelf.keep(tmp, put.name)
            return put.said
        }.value
        guard let said else {
            insta.remember("A story to save: the file couldn't be written")
            return "Couldn't save it: is the phone full?"
        }
        StoryShelf.shared.load()
        insta.say(said)
        return nil
    }

    func own() {
        Downloads.useOwn()
        settle()
    }

    func pick() {
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.4) { self.picking = true }
    }

    func picked(_ folder: URL?) {
        if let u = folder {
            if !Downloads.use(u) { InstaWeb.shared.say("iPhone didn't allow that folder") } else if answered {
                InstaWeb.shared.say("Stories go to " + u.lastPathComponent + " now")
            }
        }
        settle()
    }

    func settle() {
        answered = true
        let w = waiting
        waiting = []
        w.forEach { $0.resume() }
    }

    private static func why(_ status: Int) -> String {
        switch status {
        case -5, 401: return "Instagram has signed you out"
        case 429: return "Instagram asked to slow down. Try again in a bit."
        case -1: return "No connection to Instagram"
        case -2, -3: return "Instagram is still opening. Try again."
        case 404: return "Couldn't find this story's file"
        default: return "Instagram didn't give this story (\(status))"
        }
    }
}

struct StorySaveButton: View {
    let at: String
    @ObservedObject private var saver = StorySaver.shared

    var body: some View {
        let busy = saver.saving.contains(at), done = saver.saved.contains(at)
        Button { saver.save(at) } label: {
            ZStack {
                Circle().fill(Color.black.opacity(0.6))
                if busy {
                    ProgressView().tint(.white)
                } else {
                    Image(systemName: done ? "checkmark" : "arrow.down.to.line")
                        .font(.system(size: 18, weight: .semibold))
                        .foregroundStyle(.white)
                }
            }
            .frame(width: 46, height: 46)
            .contentShape(Circle())
        }
        .buttonStyle(.plain)
        .disabled(busy)
        .accessibilityLabel(busy ? "Saving" : done ? "Saved. Save again" : "Save to Downloads")
    }
}

struct StorySaveAsk: ViewModifier {
    @ObservedObject private var saver = StorySaver.shared

    func body(content: Content) -> some View {
        content
            .alert("Where should stories go?", isPresented: $saver.asking) {
                Button("Choose Downloads") { saver.pick() }
                Button("Use Kosmos's own folder") { saver.own() }
            } message: {
                Text("iPhone asks this once. Open your Downloads folder in the next screen and tap Open. After that, one tap saves straight to it.")
            }
            .fileImporter(isPresented: $saver.picking, allowedContentTypes: [.folder], allowsMultipleSelection: false) { r in
                saver.picked((try? r.get())?.first)
            } onCancellation: {
                saver.settle()
            }
    }
}
