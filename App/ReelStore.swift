import Foundation
import SwiftUI
import UIKit

struct SavedReel: Codable, Identifiable, Equatable {
    var id: String { code }
    let code: String
    var kind = ""
    var video = ""
    var cover = ""
    var caption = ""
    var user = ""
    var w = 0.0
    var h = 0.0

    init(code: String) { self.code = code }
}

@MainActor
final class ReelStore: ObservableObject {
    static let shared = ReelStore()
    static let cap = 3000

    @Published private(set) var order: [String] = []
    @Published private(set) var items: [String: SavedReel] = [:]
    @Published private(set) var copying = 0
    @Published private(set) var asking: Set<String> = []
    @Published private(set) var trouble: [String: String] = [:]
    private var skip: Set<String> = []
    private var watched: Set<String> = []
    private var kept: Set<String> = []
    private var infoAt: [String: Date] = [:]
    private var busy: Set<String> = []
    private var failed: [String: Date] = [:]
    private var onDisk: Set<String> = []
    @Published private(set) var paging = false
    private var fed: [String] = []
    private var cursor: String? = ""
    private var firstAt = Date.distantPast
    private var holdUntil = Date.distantPast
    private let dir: URL
    private let pics = NSCache<NSString, UIImage>()
    private var saveTask: Task<Void, Never>?

    private struct Index: Codable {
        var order: [String]
        var items: [String: SavedReel]
        var skip: [String]
        var watched: [String]?
        var kept: [String]?
    }

    private init() {
        let base = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        var d = base.appendingPathComponent("SavedReels", isDirectory: true)
        try? FileManager.default.createDirectory(at: d, withIntermediateDirectories: true)
        var v = URLResourceValues()
        v.isExcludedFromBackup = true
        try? d.setResourceValues(v)
        dir = d
        onDisk = Set(((try? FileManager.default.contentsOfDirectory(atPath: d.path)) ?? [])
            .filter { $0.hasSuffix(".mp4") || $0.hasSuffix(".jpg") })
        if let data = try? Data(contentsOf: d.appendingPathComponent("index.json")),
           let i = try? JSONDecoder().decode(Index.self, from: data) {
            order = i.order
            items = i.items
            skip = Set(i.skip)
            watched = Set(i.watched ?? [])
            kept = Set(i.kept ?? [])
            if !UserDefaults.standard.bool(forKey: "reels.skip073") {
                UserDefaults.standard.set(true, forKey: "reels.skip073")
                skip = []
            }
            if !UserDefaults.standard.bool(forKey: "reels.kinds072") {
                UserDefaults.standard.set(true, forKey: "reels.kinds072")
                for (c, r) in items where r.kind == "post" { items[c]?.kind = "" }
            }
        }
    }

    var shown: [SavedReel] {
        Array(order.compactMap { items[$0] }.filter { $0.kind != "post" && !skip.contains($0.code) }.prefix(Self.cap))
    }

    func videoFile(_ code: String) -> URL { dir.appendingPathComponent(code + ".mp4") }
    func coverFile(_ code: String) -> URL { dir.appendingPathComponent(code + ".jpg") }
    func hasVideo(_ code: String) -> Bool { onDisk.contains(code + ".mp4") }
    func hasCover(_ code: String) -> Bool { onDisk.contains(code + ".jpg") }

    func refresh() {
        guard UserDefaults.standard.bool(forKey: "insta.used") else { return }
        if Date.now.timeIntervalSince(firstAt) < 300, !fed.isEmpty { return }
        fed = []
        cursor = ""
        more()
    }

    func near(_ code: String) {
        guard cursor != nil, !paging else { return }
        let list = shown
        guard let i = list.firstIndex(where: { $0.code == code }) else { return }
        let fedLeft = fed.firstIndex(of: code).map { fed.count - $0 } ?? Int.max
        if i >= list.count - 9 || fedLeft <= 9 { more() }
    }

    private func more() {
        guard let c = cursor, !paging, Date.now >= holdUntil else { return }
        if c.isEmpty { firstAt = .now }
        paging = true
        Task { @MainActor in
            let r = await InstaWeb.shared.savedPage(c)
            paging = false
            let status = (r?["status"] as? NSNumber)?.intValue ?? -1
            guard status == 200, let list = r?["items"] as? [[String: Any]] else {
                InstaWeb.shared.remember("Saved reels: Instagram's page of Saved didn't come (\(status))")
                holdUntil = .now.addingTimeInterval(status == 429 ? 180 : 30)
                if c.isEmpty { firstAt = .distantPast }
                return
            }
            holdUntil = .now.addingTimeInterval(1.5)
            fill(list, saved: false)
            let codes = list.compactMap { Self.code($0["code"]) }
            if c.isEmpty { fed = [] }
            for x in codes where !fed.contains(x) { fed.append(x) }
            reorder()
            let n = (r?["next"] as? String) ?? ""
            cursor = n.isEmpty ? nil : n
            tidy()
            saveSoon()
            pump()
            let reels = codes.filter { items[$0]?.kind != "post" }.count
            if reels < 4, cursor != nil, runOn < 3 {
                runOn += 1
                try? await Task.sleep(nanoseconds: 1_600_000_000)
                more()
            } else {
                runOn = 0
            }
        }
    }
    private var runOn = 0

    private func reorder() {
        guard let last = fed.last else { return }
        let had = Set(fed)
        let rest: [String]
        if let i = order.firstIndex(of: last) { rest = order[(i + 1)...].filter { !had.contains($0) } }
        else { rest = order.filter { !had.contains($0) } }
        let after = Set(rest)
        let left = order.filter { !had.contains($0) && !after.contains($0) }
        order = fed + rest
        left.forEach { drop($0) }
    }

    func stream(_ code: String) -> URL? {
        guard let s = items[code]?.video, Self.fresh(s) else { return nil }
        return URL(string: s)
    }

    nonisolated static func fresh(_ s: String) -> Bool {
        guard !s.isEmpty else { return false }
        guard let v = URLComponents(string: s)?.queryItems?.first(where: { $0.name == "oe" })?.value,
              let t = UInt64(v, radix: 16) else { return true }
        return Double(t) > Date.now.timeIntervalSince1970 + 120
    }

    nonisolated static var headers: [String: String] { ["User-Agent": browser, "Referer": "https://www.instagram.com/"] }

    func queued(_ code: String) -> Bool {
        guard kept.contains(code), !hasVideo(code) else { return false }
        return busy.contains(code + ".mp4") || asking.contains(code) || trouble[code] == nil
    }

    func picture(_ code: String) -> UIImage? {
        if let i = pics.object(forKey: code as NSString) { return i }
        guard let i = UIImage(contentsOfFile: coverFile(code).path) else { return nil }
        pics.setObject(i, forKey: code as NSString)
        return i
    }

    func size() -> Int64 {
        let names = (try? FileManager.default.contentsOfDirectory(atPath: dir.path)) ?? []
        return names.filter { $0.hasSuffix(".mp4") || $0.hasSuffix(".jpg") }.reduce(Int64(0)) { sum, n in
            let a = try? FileManager.default.attributesOfItem(atPath: dir.appendingPathComponent(n).path)
            return sum + ((a?[.size] as? NSNumber)?.int64Value ?? 0)
        }
    }

    func took(_ d: [String: Any]) {
        if let list = d["order"] as? [[String: Any]], (d["all"] as? Bool) == true {
            merge(list, top: (d["top"] as? Bool) == true)
        }
        if let list = d["items"] as? [[String: Any]] { fill(list, saved: (d["saved"] as? Bool) == true) }
        if let w = d["watched"] as? String, let c = Self.code(w) { watched.insert(c) }
        tidy()
        saveSoon()
        pump()
    }

    func gone(_ code: String) {
        guard let c = Self.code(code) else { return }
        drop(c)
        saveSoon()
        pump()
    }

    func unkeep(_ code: String) {
        kept.remove(code)
        try? FileManager.default.removeItem(at: videoFile(code))
        onDisk.remove(code + ".mp4")
        trouble[code] = nil
        objectWillChange.send()
        saveSoon()
        pump()
    }

    func watch(_ code: String) {
        guard let c = Self.code(code), !watched.contains(c) else { return }
        watched.insert(c)
        saveSoon()
        pump()
    }

    func keep(_ code: String) {
        guard let c = Self.code(code), items[c] != nil else { return }
        kept.insert(c)
        failed[c + ".mp4"] = nil
        failed[c + ".jpg"] = nil
        trouble[c] = nil
        objectWillChange.send()
        saveSoon()
        pump()
    }

    func resolve(_ code: String, again: Bool = false) {
        guard items[code] != nil, !asking.contains(code) else { return }
        if !again, let t = infoAt[code], Date.now.timeIntervalSince(t) < 20 { return }
        infoAt[code] = .now
        if infoAt.count > 300 { infoAt = infoAt.filter { Date.now.timeIntervalSince($0.value) < 60 } }
        asking.insert(code)
        trouble[code] = nil
        Task { @MainActor in
            let r = await InstaWeb.shared.reelInfo(code)
            asking.remove(code)
            let status = (r?["status"] as? NSNumber)?.intValue ?? -1
            if status == 200, let r {
                fill([r], saved: false)
                if items[code]?.kind != "post", stream(code) == nil, !hasVideo(code) {
                    trouble[code] = "No video came for this one."
                    InstaWeb.shared.remember("Saved reel \(code): no video in Instagram's answer")
                }
                saveSoon()
            } else {
                trouble[code] = Self.why(status)
                InstaWeb.shared.remember("Saved reel \(code): Instagram answered \(status)")
            }
            pump()
        }
    }

    func cantPlay(_ code: String, _ why: String = "") {
        trouble[code] = "Couldn't play this one."
        InstaWeb.shared.remember("Saved reel \(code): wouldn't play" + (why.isEmpty ? "" : " (\(why))"))
    }

    private static func why(_ status: Int) -> String {
        switch status {
        case -5, 401: return "Instagram has signed you out. Open Instagram in Chats, then try again."
        case -2, -3: return "Instagram is still opening. Try again in a moment."
        case 404: return "This reel isn't on Instagram any more."
        case 429: return "Instagram asked to slow down. Try again in a bit."
        case -1: return "No connection to Instagram."
        default: return "Couldn't load this one (\(status))."
        }
    }

    func expired(_ code: String) {
        guard var r = items[code], !r.video.isEmpty else { return }
        r.video = ""
        items[code] = r
        saveSoon()
    }

    func wake() {
        failed.removeAll()
        pump()
    }

    private func merge(_ list: [[String: Any]], top: Bool) {
        var codes: [String] = []
        for o in list {
            guard let c = Self.code(o["code"]), !codes.contains(c) else { continue }
            codes.append(c)
            var r = items[c] ?? SavedReel(code: c)
            if let k = o["kind"] as? String, !k.isEmpty, r.kind.isEmpty || k == "reel" { r.kind = k }
            if let u = Self.address(o["cover"]), r.cover.isEmpty, !hasCover(c) { r.cover = u }
            items[c] = r
        }
        guard let last = codes.last else { return }
        if top {
            let rest: [String]
            if let i = order.firstIndex(of: last) { rest = order[(i + 1)...].filter { !codes.contains($0) } }
            else { rest = order.filter { !codes.contains($0) } }
            let left = order.filter { !codes.contains($0) && !rest.contains($0) }
            order = codes + rest
            left.forEach { drop($0) }
        } else {
            var prev: String?
            for c in codes {
                if order.contains(c) { prev = c; continue }
                let at = prev.flatMap { p in order.firstIndex(of: p).map { $0 + 1 } } ?? 0
                order.insert(c, at: min(at, order.count))
                prev = c
            }
        }
    }

    private func fill(_ list: [[String: Any]], saved: Bool) {
        for o in list {
            guard let c = Self.code(o["code"]) else { continue }
            var r = items[c] ?? SavedReel(code: c)
            if let k = o["kind"] as? String, !k.isEmpty, r.kind != "reel" || k == "reel" { r.kind = k }
            if let u = Self.address(o["video"]), !hasVideo(c) { r.video = u; failed[c + ".mp4"] = nil }
            if let u = Self.address(o["cover"]), !hasCover(c) { r.cover = u; failed[c + ".jpg"] = nil }
            if let s = o["caption"] as? String, !s.isEmpty { r.caption = String(s.prefix(2200)) }
            if let s = o["user"] as? String, !s.isEmpty { r.user = String(s.prefix(60)) }
            if let n = o["w"] as? NSNumber, n.doubleValue > 0 { r.w = n.doubleValue }
            if let n = o["h"] as? NSNumber, n.doubleValue > 0 { r.h = n.doubleValue }
            items[c] = r
            if saved {
                skip.remove(c)
                order.removeAll { $0 == c }
                order.insert(c, at: 0)
            }
        }
    }

    private func drop(_ code: String) {
        order.removeAll { $0 == code }
        items[code] = nil
        deleteFiles(code)
    }

    private func deleteFiles(_ code: String) {
        try? FileManager.default.removeItem(at: videoFile(code))
        try? FileManager.default.removeItem(at: coverFile(code))
        onDisk.remove(code + ".mp4")
        onDisk.remove(code + ".jpg")
        pics.removeObject(forKey: code as NSString)
    }

    func broken(_ code: String) {
        try? FileManager.default.removeItem(at: videoFile(code))
        onDisk.remove(code + ".mp4")
        objectWillChange.send()
        pump()
    }

    private func tidy() {
        if order.count > Self.cap { order = Array(order.prefix(Self.cap)) }
        let keep = Set(shown.map(\.code))
        for n in onDisk {
            let c = String(n.dropLast(4))
            if !keep.contains(c) && !busy.contains(n) { deleteFiles(c) }
        }
        if items.count > Self.cap + 200 {
            let inOrder = Set(order)
            items = items.filter { inOrder.contains($0.key) }
        }
        if skip.count > 300 { skip = skip.intersection(Set(order)) }
        if watched.count > 300 { watched = watched.intersection(Set(order)) }
        if kept.count > 300 { kept = kept.intersection(Set(order)) }
    }

    private func saveSoon() {
        saveTask?.cancel()
        saveTask = Task { @MainActor in
            try? await Task.sleep(nanoseconds: 800_000_000)
            guard !Task.isCancelled else { return }
            let i = Index(order: order, items: items.filter { order.contains($0.key) }, skip: Array(skip), watched: Array(watched),
                          kept: Array(kept))
            if let data = try? JSONEncoder().encode(i) {
                try? data.write(to: dir.appendingPathComponent("index.json"), options: .atomic)
            }
        }
    }

    private func pump() {
        let all = shown
        let want = all.filter { kept.contains($0.code) && !hasVideo($0.code) }
        for r in want where !busy.contains(where: { $0.hasSuffix(".mp4") }) {
            if let u = stream(r.code) { start(r.code, u.absoluteString, video: true) }
            else if asking.isEmpty, trouble[r.code] == nil { resolve(r.code) }
        }
        for r in all where !r.cover.isEmpty && !hasCover(r.code) {
            if busy.filter({ $0.hasSuffix(".jpg") }).count >= 3 { break }
            start(r.code, r.cover, video: false)
        }
        copying = want.count
    }

    private func start(_ code: String, _ address: String, video: Bool) {
        let key = code + (video ? ".mp4" : ".jpg")
        if busy.contains(key) { return }
        if let f = failed[key], Date.now.timeIntervalSince(f) < 600 { return }
        guard let url = URL(string: address) else { return }
        busy.insert(key)
        let to = video ? videoFile(code) : coverFile(code)
        Task.detached(priority: .utility) {
            let status = await ReelStore.fetch(url, to: to)
            await ReelStore.shared.done(key, video: video, result: status)
        }
    }

    private func done(_ key: String, video: Bool, result: Int) {
        busy.remove(key)
        let code = String(key.dropLast(4))
        if result == 0 {
            failed[key] = nil
            onDisk.insert(key)
            if !video { pics.removeObject(forKey: code as NSString) }
            if !shown.contains(where: { $0.code == code }) { deleteFiles(code) }
        } else {
            failed[key] = .now
            if [403, 404, 410].contains(result), var r = items[code] {
                if video { r.video = "" } else { r.cover = "" }
                items[code] = r
                saveSoon()
            }
            if video && kept.contains(code) {
                trouble[code] = result == -1 ? "No connection. Try again." : "Couldn't download it. Try again."
            }
        }
        objectWillChange.send()
        pump()
    }

    nonisolated static var browser: String {
        if let s = UserDefaults.standard.string(forKey: "insta.ua"), !s.isEmpty { return s }
        let v = ProcessInfo.processInfo.operatingSystemVersion
        let os = "\(v.majorVersion)_\(v.minorVersion)" + (v.patchVersion > 0 ? "_\(v.patchVersion)" : "")
        return "Mozilla/5.0 (iPhone; CPU iPhone OS \(os) like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/\(v.majorVersion).0 Mobile/15E148 Safari/604.1"
    }

    nonisolated static func fetch(_ url: URL, to: URL) async -> Int {
        var q = URLRequest(url: url, timeoutInterval: 120)
        q.setValue(browser, forHTTPHeaderField: "User-Agent")
        q.setValue("https://www.instagram.com/", forHTTPHeaderField: "Referer")
        do {
            let (tmp, resp) = try await URLSession.shared.download(for: q)
            let status = (resp as? HTTPURLResponse)?.statusCode ?? 0
            guard status == 200 else {
                try? FileManager.default.removeItem(at: tmp)
                return status == 0 ? -1 : status
            }
            try? FileManager.default.removeItem(at: to)
            try FileManager.default.moveItem(at: tmp, to: to)
            return 0
        } catch {
            return -1
        }
    }

    nonisolated static func code(_ v: Any?) -> String? {
        guard let s = v as? String, s.range(of: "^[A-Za-z0-9_-]{5,40}$", options: .regularExpression) != nil else { return nil }
        return s
    }

    nonisolated static func address(_ v: Any?) -> String? {
        guard let s = v as? String, s.count < 4000, let u = URL(string: s), u.scheme == "https",
              let h = u.host?.lowercased(), h.hasSuffix(".cdninstagram.com") || h.hasSuffix(".fbcdn.net") else { return nil }
        return s
    }
}
