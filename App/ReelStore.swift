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
    @Published private(set) var pageTrouble = ""
    @Published private(set) var allIn = false
    @Published private(set) var keepAll = UserDefaults.standard.bool(forKey: "reels.keepAll")
    private var notKept: Set<String> = []
    private var seen = 0
    private var looking = false
    private var misses = 0
    private var later: Task<Void, Never>?
    @Published private(set) var waitingWifi = false
    private var noWifiUntil = Date.distantPast
    var hasMore: Bool { cursor != nil }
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
        var off: [String]?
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
            notKept = Set(i.off ?? [])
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

    func videoFile(_ code: String) -> URL { StoryShelf.owns(code) ? StoryShelf.file(code) : dir.appendingPathComponent(code + ".mp4") }
    func coverFile(_ code: String) -> URL { dir.appendingPathComponent(code + ".jpg") }
    func hasVideo(_ code: String) -> Bool { StoryShelf.owns(code) ? StoryShelf.shared.has(code) : onDisk.contains(code + ".mp4") }
    func hasCover(_ code: String) -> Bool { onDisk.contains(code + ".jpg") }

    func refresh() {
        looking = true
        guard UserDefaults.standard.bool(forKey: "insta.used") else {
            pageTrouble = "Open Instagram in Chats once, then come back for all your saved reels."
            return
        }
        if Date.now.timeIntervalSince(firstAt) < 300, !fed.isEmpty { ahead(); return }
        fed = []
        cursor = ""
        seen = 0
        misses = 0
        allIn = false
        pageTrouble = ""
        more()
    }

    func leave() {
        looking = false
        later?.cancel()
        later = nil
    }

    func near(_ code: String) {
        guard let i = shown.firstIndex(where: { $0.code == code }) else { return }
        if i > seen { seen = i }
        ahead()
    }

    func again() {
        misses = 0
        pageTrouble = ""
        holdUntil = .distantPast
        if cursor == nil, !allIn || fed.isEmpty { cursor = ""; fed = [] }
        seen = max(seen, shown.count)
        more()
    }

    private func ahead() {
        guard looking, let c = cursor, !paging else { return }
        if c.isEmpty || shown.count - seen <= 24 { more() } else if keepAll { soon(4) }
    }

    private func soon(_ seconds: Double) {
        later?.cancel()
        later = Task { @MainActor in
            try? await Task.sleep(nanoseconds: UInt64(max(0.1, seconds) * 1_000_000_000))
            guard !Task.isCancelled else { return }
            later = nil
            ahead()
        }
    }

    private func more() {
        guard looking, let c = cursor, !paging else { return }
        let wait = holdUntil.timeIntervalSinceNow
        if wait > 0 { soon(wait + 0.1); return }
        if c.isEmpty { firstAt = .now }
        paging = true
        Task { @MainActor in
            let r = await InstaWeb.shared.savedPage(c)
            paging = false
            let status = (r?["status"] as? NSNumber)?.intValue ?? -1
            guard status == 200, let list = r?["items"] as? [[String: Any]] else {
                misses += 1
                let said = ((r?["msg"] as? String) ?? "").isEmpty ? "" : ": " + ((r?["msg"] as? String) ?? "")
                InstaWeb.shared.remember("Saved reels: a page of Saved didn't come (\(status)\(said))")
                holdUntil = .now.addingTimeInterval(status == 429 ? 180 : Double(min(60, 10 * misses)))
                if c.isEmpty { firstAt = .distantPast }
                let retry = misses < 3 && status != 429 && status != -5 && status != 401
                pageTrouble = Self.pageWhy(status) + (retry ? " Trying again\u{2026}" : "")
                if retry { soon(holdUntil.timeIntervalSinceNow + 0.1) }
                return
            }
            misses = 0
            pageTrouble = ""
            holdUntil = .now.addingTimeInterval(1.5)
            fill(list, saved: false)
            let codes = list.compactMap { Self.code($0["code"]) }
            if c.isEmpty { fed = [] }
            var inFed = Set(fed)
            for x in codes where !inFed.contains(x) { fed.append(x); inFed.insert(x) }
            let n = (r?["next"] as? String) ?? ""
            cursor = n.isEmpty ? nil : n
            allIn = n.isEmpty
            reorder()
            if c.isEmpty && codes.isEmpty {
                let raw = (r?["n"] as? NSNumber)?.intValue ?? 0
                InstaWeb.shared.remember("Saved reels: Instagram's first page of Saved had nothing in it (\(raw))")
                pageTrouble = "Instagram didn't list any saved posts."
            }
            tidy()
            saveSoon()
            pump()
            soon(shown.count - seen <= 24 ? 1.6 : 4)
        }
    }

    private func reorder() {
        guard !fed.isEmpty else { return }
        let had = Set(fed)
        let rest = order.filter { !had.contains($0) }
        order = fed
        if allIn { rest.forEach { drop($0) } } else { order += rest }
    }

    private static func pageWhy(_ status: Int) -> String {
        switch status {
        case -5, 401: return "Instagram has signed you out. Open Instagram in Chats, then Try again."
        case -2, -3: return "Instagram is still opening."
        case 429: return "Instagram asked to slow down. Try again in a few minutes."
        case -1: return "No connection to Instagram."
        case -7: return "Instagram said no to more of your Saved for now."
        default: return "More of your Saved didn't come (Instagram answered \(status))."
        }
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
        guard wants(code), !hasVideo(code) else { return false }
        if !kept.contains(code) { return busy.contains(code + ".mp4") }
        return busy.contains(code + ".mp4") || asking.contains(code) || trouble[code] == nil
    }

    private func wants(_ code: String) -> Bool { kept.contains(code) || (keepAll && !notKept.contains(code)) }

    func setKeepAll(_ on: Bool) {
        keepAll = on
        UserDefaults.standard.set(on, forKey: "reels.keepAll")
        if on {
            notKept = []
            failed = failed.filter { !$0.key.hasSuffix(".mp4") }
        }
        saveSoon()
        pump()
    }

    func picture(_ code: String) -> UIImage? {
        if StoryShelf.owns(code) { return StoryShelf.shared.picture(code) }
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
        if keepAll { notKept.insert(code) }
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
        notKept.remove(c)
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

    func calm(_ code: String) { trouble[code] = nil }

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
        noWifiUntil = .distantPast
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
            _ = last
            let had = Set(codes)
            order = codes + order.filter { !had.contains($0) }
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
        if notKept.count > 300 { notKept = notKept.intersection(Set(order)) }
    }

    private func saveSoon() {
        saveTask?.cancel()
        saveTask = Task { @MainActor in
            try? await Task.sleep(nanoseconds: 800_000_000)
            guard !Task.isCancelled else { return }
            let inOrder = Set(order)
            let i = Index(order: order, items: items.filter { inOrder.contains($0.key) }, skip: Array(skip), watched: Array(watched),
                          kept: Array(kept), off: Array(notKept))
            if let data = try? JSONEncoder().encode(i) {
                try? data.write(to: dir.appendingPathComponent("index.json"), options: .atomic)
            }
        }
    }

    private func pump() {
        let all = shown
        let want = all.filter { wants($0.code) && !hasVideo($0.code) }
        waitingWifi = Date.now < noWifiUntil && want.contains { !kept.contains($0.code) }
        if !busy.contains(where: { $0.hasSuffix(".mp4") }) {
            for r in want {
                if !kept.contains(r.code), Date.now < noWifiUntil { continue }
                if let u = stream(r.code) {
                    start(r.code, u.absoluteString, video: true, wifi: !kept.contains(r.code))
                    if busy.contains(r.code + ".mp4") { break }
                } else if kept.contains(r.code), asking.isEmpty, trouble[r.code] == nil {
                    resolve(r.code)
                    break
                }
            }
        }
        for r in all where !r.cover.isEmpty && !hasCover(r.code) {
            if busy.filter({ $0.hasSuffix(".jpg") }).count >= 3 { break }
            start(r.code, r.cover, video: false)
        }
        copying = want.filter { kept.contains($0.code) || stream($0.code) != nil }.count
    }

    private func start(_ code: String, _ address: String, video: Bool, wifi: Bool = false) {
        let key = code + (video ? ".mp4" : ".jpg")
        if busy.contains(key) { return }
        if let f = failed[key], Date.now.timeIntervalSince(f) < 600 { return }
        guard let url = URL(string: address) else { return }
        busy.insert(key)
        let to = video ? videoFile(code) : coverFile(code)
        Task.detached(priority: .utility) {
            let status = await ReelStore.fetch(url, to: to, wifi: wifi)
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
            if video && result == -1 && !kept.contains(code) {
                failed[key] = nil
                noWifiUntil = .now.addingTimeInterval(120)
            }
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

    nonisolated static func fetch(_ url: URL, to: URL, wifi: Bool = false) async -> Int {
        var q = URLRequest(url: url, timeoutInterval: 120)
        if wifi {
            q.allowsCellularAccess = false
            q.allowsExpensiveNetworkAccess = false
            q.allowsConstrainedNetworkAccess = false
        }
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
