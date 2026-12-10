import CryptoKit
import Foundation
import Photos
import QuickLook
import Security
import UIKit
import WebKit

enum SlackKey {
    private static let service = "moo.slack"

    private static func get(_ account: String) -> String? {
        let q: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service,
                                kSecAttrAccount as String: account, kSecReturnData as String: true,
                                kSecMatchLimit as String: kSecMatchLimitOne]
        var out: AnyObject?
        guard SecItemCopyMatching(q as CFDictionary, &out) == errSecSuccess, let d = out as? Data else { return nil }
        return String(data: d, encoding: .utf8)
    }

    @discardableResult
    static func set(_ account: String, _ value: String?) -> Bool {
        let q: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service,
                                kSecAttrAccount as String: account]
        SecItemDelete(q as CFDictionary)
        guard let v = value, !v.isEmpty else { return true }
        var add = q
        add[kSecValueData as String] = Data(v.utf8)
        add[kSecAttrAccessible as String] = kSecAttrAccessibleWhenUnlockedThisDeviceOnly
        add[kSecAttrSynchronizable as String] = kCFBooleanFalse
        return SecItemAdd(add as CFDictionary, nil) == errSecSuccess
    }

    static var user: String? { Self.get("user") }
    static var live: String? { Self.get("live") }
    static var ready: Bool { user != nil }
    static var tail: String { user.map { String($0.suffix(4)) } ?? "" }
    static func forget() { set("user", nil); set("live", nil) }
}

enum SlackError: Error {
    case noKey, host, http(Int), slack(String), shape, limited

    static func line(_ e: Error) -> String {
        guard let s = e as? SlackError else {
            if let u = e as? URLError, u.code == .notConnectedToInternet { return "no internet" }
            return "couldn't reach Slack"
        }
        switch s {
        case .noKey: return "no Slack key on this phone"
        case .host: return "refused an address that isn't Slack's"
        case .http(let c): return "Slack answered \(c)"
        case .shape: return "Slack's answer didn't make sense"
        case .limited: return "Slack asked to slow down; trying again soon"
        case .slack(let code):
            switch code {
            case "invalid_auth", "not_authed", "token_revoked", "token_expired", "account_inactive":
                return "the key no longer works (\(code))"
            case "missing_scope": return "the key is missing a permission (missing_scope)"
            case "ratelimited": return "Slack asked to slow down; trying again soon"
            default:
                if code.hasPrefix("missing_scope:") {
                    let need = code.dropFirst("missing_scope:".count)
                    return "the key needs Slack's \(need) permission: add it under User Token Scopes in your Slack app, reinstall it, and paste the new key in Setup"
                }
                return "Slack said \(code)"
            }
        }
    }
}

actor SlackPacer {
    static let shared = SlackPacer()
    private var next: [String: Date] = [:]

    func wait(_ method: String) async {
        let gap: Double
        switch method {
        case "users.list": gap = 3.2
        case "chat.postMessage": gap = 1.05
        default: gap = 1.25
        }
        let now = Date()
        let at = max(now, next[method] ?? .distantPast)
        next[method] = at.addingTimeInterval(gap)
        let d = at.timeIntervalSince(now)
        if d > 0 { try? await Task.sleep(nanoseconds: UInt64(d * 1_000_000_000)) }
    }
}

final class SlackGuard: NSObject, URLSessionTaskDelegate {
    static func slackHost(_ u: URL?) -> Bool {
        guard let u = u, u.scheme == "https" || u.scheme == "wss", let h = u.host?.lowercased() else { return false }
        return h == "slack.com" || h.hasSuffix(".slack.com") || h == "slack-edge.com" || h.hasSuffix(".slack-edge.com")
    }

    func urlSession(_ s: URLSession, task: URLSessionTask, willPerformHTTPRedirection r: HTTPURLResponse,
                    newRequest: URLRequest, completionHandler: @escaping (URLRequest?) -> Void) {
        completionHandler(Self.slackHost(newRequest.url) ? newRequest : nil)
    }
}

enum SlackAPI {
    static let session: URLSession = {
        let c = URLSessionConfiguration.ephemeral
        c.urlCache = nil
        c.requestCachePolicy = .reloadIgnoringLocalCacheData
        c.httpCookieAcceptPolicy = .never
        c.httpShouldSetCookies = false
        c.timeoutIntervalForRequest = 25
        return URLSession(configuration: c, delegate: SlackGuard(), delegateQueue: nil)
    }()

    private static let reads: Set<String> = ["auth.test", "users.list", "users.conversations", "conversations.info",
                                             "conversations.history", "conversations.replies",
                                             "users.info", "conversations.members", "chat.getPermalink",
                                             "search.messages"]
    private static let writes: Set<String> = ["chat.postMessage", "reactions.add", "reactions.remove",
                                              "conversations.mark", "auth.revoke", "apps.connections.open",
                                              "chat.update", "chat.delete", "conversations.open",
                                              "files.getUploadURLExternal", "files.completeUploadExternal"]

    static func form(_ p: [String: String]) -> String {
        let ok = CharacterSet(charactersIn: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~")
        return p.keys.sorted().map { k in
            (k.addingPercentEncoding(withAllowedCharacters: ok) ?? "") + "="
                + ((p[k] ?? "").addingPercentEncoding(withAllowedCharacters: ok) ?? "")
        }.joined(separator: "&")
    }

    static func call(_ method: String, _ params: [String: String] = [:], token: String? = nil) async throws -> [String: Any] {
        let post = writes.contains(method)
        guard post || reads.contains(method) else { throw SlackError.host }
        guard let key = token ?? SlackKey.user else { throw SlackError.noKey }
        let q = form(params)
        guard let url = URL(string: "https://slack.com/api/" + method + (post || q.isEmpty ? "" : "?" + q)),
              url.host == "slack.com" else { throw SlackError.host }
        var r = URLRequest(url: url)
        if post {
            r.httpMethod = "POST"
            r.httpBody = Data(q.utf8)
            r.setValue("application/x-www-form-urlencoded; charset=utf-8", forHTTPHeaderField: "Content-Type")
        }
        r.setValue("Bearer " + key, forHTTPHeaderField: "Authorization")
        for attempt in 0..<3 {
            await SlackPacer.shared.wait(method)
            let (data, resp) = try await session.data(for: r)
            guard let http = resp as? HTTPURLResponse else { throw SlackError.shape }
            if http.statusCode == 429 {
                if attempt == 2 { throw SlackError.limited }
                let wait = Double(http.value(forHTTPHeaderField: "Retry-After") ?? "") ?? 5
                try await Task.sleep(nanoseconds: UInt64(min(max(wait, 1), 60) * 1_000_000_000))
                continue
            }
            guard http.statusCode == 200 else { throw SlackError.http(http.statusCode) }
            guard let j = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any] else { throw SlackError.shape }
            guard j["ok"] as? Bool == true else {
                var code = j["error"] as? String ?? "error"
                if code == "missing_scope", let need = j["needed"] as? String,
                   need.range(of: "^[a-z.:_,]{1,80}$", options: .regularExpression) != nil { code += ":" + need }
                throw SlackError.slack(code)
            }
            return j
        }
        throw SlackError.limited
    }

    static func cursor(_ j: [String: Any]) -> String {
        ((j["response_metadata"] as? [String: Any])?["next_cursor"] as? String) ?? ""
    }
}

struct SlackUser: Codable {
    var id: String
    var name: String
    var short: String
    var handle: String
    var pic: String?
    var bot: Bool
    var gone: Bool?
}

struct SlackChat: Codable {
    var id: String
    var kind: String
    var name: String
    var user: String?
    var lastRead: String?
    var latest: String?
    var preview: String?
    var who: String?
    var unread: Int
    var members: Int?
}

struct SlackFile: Codable {
    var name: String
    var image: Bool
    var thumb: String?
    var w: Int?
    var h: Int?
    var link: String?
    var full: String?
    var mime: String?
    var size: Int?
    var kind: String?
    var verb: String?
}

struct SlackReact: Codable {
    var name: String
    var count: Int
    var mine: Bool
}

struct SlackMsg: Codable {
    var ts: String
    var user: String?
    var botName: String?
    var text: String
    var thread: String?
    var replies: Int
    var replyUsers: [String]
    var files: [SlackFile]
    var reacts: [SlackReact]
    var edited: Bool
    var sub: String?
    var cards: [SlackCard]?
    var note: String?
    var brief: String?
    var botPic: String?
}

extension SlackFile {
    init(_ d: [String: Any]) {
        name = (d["name"] as? String) ?? (d["title"] as? String) ?? "File"
        image = ((d["mimetype"] as? String) ?? "").hasPrefix("image/")
        if let t = d["thumb_480"] as? String {
            thumb = t; w = d["thumb_480_w"] as? Int; h = d["thumb_480_h"] as? Int
        } else {
            thumb = d["thumb_360"] as? String; w = d["thumb_360_w"] as? Int; h = d["thumb_360_h"] as? Int
        }
        link = d["permalink"] as? String
        full = d["url_private"] as? String
        mime = d["mimetype"] as? String
        size = d["size"] as? Int
        kind = d["pretty_type"] as? String
        let pretty = (kind ?? "").lowercased()
        let canvas = (d["filetype"] as? String) == "quip" || pretty == "canvas" || (mime ?? "").contains("slack-docs")
        let external = (d["is_external"] as? Bool) == true
        if canvas || external {
            if let t = d["title"] as? String, !SlackRich.blank(t) { name = t }
            if external, let u = SlackRich.safeURL(d["url_private"]) { link = u }
            full = nil
            if canvas && pretty.isEmpty { kind = "Canvas" }
        }
    }

    static func usable(_ d: [String: Any]) -> Bool {
        let mode = (d["mode"] as? String) ?? ""
        guard mode != "tombstone", mode != "hidden_by_limit" else { return false }
        return d["name"] is String || d["title"] is String
    }

    static func isDoc(_ d: [String: Any]) -> Bool {
        let pretty = ((d["pretty_type"] as? String) ?? "").lowercased()
        return (d["filetype"] as? String) == "quip" || pretty == "canvas" || ((d["mimetype"] as? String) ?? "").contains("slack-docs")
            || (d["is_external"] as? Bool) == true
    }
}

extension SlackMsg {
    init?(_ d: [String: Any], me: String) {
        guard let ts = d["ts"] as? String else { return nil }
        self.ts = ts
        user = (d["user"] as? String) ?? (d["bot_id"] as? String)
        botName = ((d["bot_profile"] as? [String: Any])?["name"] as? String) ?? (d["username"] as? String)
        let rich = SlackRich.read(d)
        text = rich.text
        cards = rich.cards.isEmpty ? nil : rich.cards
        note = rich.note
        brief = rich.brief
        let icons = ((d["bot_profile"] as? [String: Any])?["icons"] as? [String: Any]) ?? (d["icons"] as? [String: Any]) ?? [:]
        botPic = [icons["image_72"], icons["image_48"], icons["image_36"]].compactMap { $0 as? String }.first
        thread = d["thread_ts"] as? String
        replies = (d["reply_count"] as? Int) ?? 0
        replyUsers = (d["reply_users"] as? [String]) ?? []
        let verb = SlackRich.fileVerb(d)
        files = ((d["files"] as? [[String: Any]]) ?? []).filter { SlackFile.usable($0) }.map { f -> SlackFile in
            var x = SlackFile(f)
            if SlackFile.isDoc(f) { x.verb = verb }
            return x
        }
        reacts = ((d["reactions"] as? [[String: Any]]) ?? []).compactMap { r -> SlackReact? in
            guard let n = r["name"] as? String else { return nil }
            return SlackReact(name: n, count: (r["count"] as? Int) ?? 1, mine: ((r["users"] as? [String]) ?? []).contains(me))
        }
        edited = d["edited"] != nil && !SlackRich.blank(text)
        sub = d["subtype"] as? String
    }

    var at: Double { Double(ts) ?? 0 }
}

enum SlackCache {
    static var dir: URL {
        let fm = FileManager.default
        var d = fm.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0].appendingPathComponent("slack", isDirectory: true)
        if !fm.fileExists(atPath: d.path) {
            try? fm.createDirectory(at: d, withIntermediateDirectories: true, attributes: [.protectionKey: FileProtectionType.complete])
            var v = URLResourceValues()
            v.isExcludedFromBackup = true
            try? d.setResourceValues(v)
        }
        return d
    }

    static func save<T: Encodable>(_ v: T, _ name: String) {
        guard let data = try? JSONEncoder().encode(v) else { return }
        try? data.write(to: dir.appendingPathComponent(name), options: [.atomic, .completeFileProtection])
    }

    static func load<T: Decodable>(_ t: T.Type, _ name: String) -> T? {
        guard let d = try? Data(contentsOf: dir.appendingPathComponent(name)) else { return nil }
        return try? JSONDecoder().decode(t, from: d)
    }

    @MainActor static func wipe() {
        let fm = FileManager.default
        try? fm.removeItem(at: fm.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0].appendingPathComponent("slack"))
        try? fm.removeItem(at: SlackImages.dir)
        try? fm.removeItem(at: SlackFiles.dir)
    }
}

final class SlackImages: NSObject, WKURLSchemeHandler {
    static let shared = SlackImages()
    static let scheme = "slackimg"
    private var running = Set<ObjectIdentifier>()

    static var dir: URL {
        let fm = FileManager.default
        var d = fm.urls(for: .cachesDirectory, in: .userDomainMask)[0].appendingPathComponent("slackimg", isDirectory: true)
        if !fm.fileExists(atPath: d.path) {
            try? fm.createDirectory(at: d, withIntermediateDirectories: true, attributes: [.protectionKey: FileProtectionType.complete])
            var v = URLResourceValues()
            v.isExcludedFromBackup = true
            try? d.setResourceValues(v)
        }
        return d
    }

    static func allowed(_ u: URL) -> Bool {
        guard u.scheme == "https", let h = u.host?.lowercased() else { return false }
        return h == "files.slack.com" || h.hasSuffix(".slack-edge.com")
    }

    static func url(_ remote: String?) -> String? {
        guard let r = remote, let u = URL(string: r), allowed(u) else { return nil }
        return scheme + "://img/?u=" + (r.addingPercentEncoding(withAllowedCharacters: .alphanumerics) ?? "")
    }

    static func remote(_ page: String?) -> String? {
        guard let p = page, let c = URLComponents(string: p), c.scheme == scheme,
              let raw = c.queryItems?.first(where: { $0.name == "u" })?.value, let u = URL(string: raw), allowed(u) else { return nil }
        return raw
    }

    static func data(_ raw: String) async -> Data? {
        guard let remote = URL(string: raw), allowed(remote) else { return nil }
        let f = file(raw)
        let withKey = remote.host?.lowercased() == "files.slack.com"
        return await Task.detached { await SlackImages.fetch(remote, file: f, withKey: withKey) }.value
    }

    nonisolated static func fetch(_ remote: URL, file: URL, withKey: Bool) async -> Data? {
        if let d = try? Data(contentsOf: file) { return d }
        var r = URLRequest(url: remote)
        if withKey {
            guard let k = SlackKey.user else { return nil }
            r.setValue("Bearer " + k, forHTTPHeaderField: "Authorization")
        }
        guard let got = try? await SlackAPI.session.data(for: r), let http = got.1 as? HTTPURLResponse,
              http.statusCode == 200, (http.mimeType ?? "").hasPrefix("image/") else { return nil }
        try? got.0.write(to: file, options: [.atomic, .completeFileProtection])
        return got.0
    }

    private static func file(_ remote: String) -> URL {
        let h = SHA256.hash(data: Data(remote.utf8)).map { String(format: "%02x", $0) }.joined()
        return dir.appendingPathComponent(h)
    }

    private static func mime(_ d: Data) -> String {
        let b = [UInt8](d.prefix(12))
        if b.count >= 4, b[0] == 0x89, b[1] == 0x50 { return "image/png" }
        if b.count >= 3, b[0] == 0x47, b[1] == 0x49, b[2] == 0x46 { return "image/gif" }
        if b.count >= 12, b[0] == 0x52, b[8] == 0x57 { return "image/webp" }
        return "image/jpeg"
    }

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url, let c = URLComponents(url: url, resolvingAgainstBaseURL: false),
              let raw = c.queryItems?.first(where: { $0.name == "u" })?.value,
              let remote = URL(string: raw), Self.allowed(remote) else {
            task.didFailWithError(URLError(.unsupportedURL))
            return
        }
        let id = ObjectIdentifier(task)
        running.insert(id)
        let file = Self.file(raw)
        let withKey = remote.host?.lowercased() == "files.slack.com"
        Task.detached {
            let got = await SlackImages.fetch(remote, file: file, withKey: withKey)
            await MainActor.run {
                guard self.running.remove(id) != nil else { return }
                guard let d = got else { task.didFailWithError(URLError(.cannotLoadFromNetwork)); return }
                task.didReceive(URLResponse(url: url, mimeType: Self.mime(d), expectedContentLength: d.count, textEncodingName: nil))
                task.didReceive(d)
                task.didFinish()
            }
        }
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {
        running.remove(ObjectIdentifier(task))
    }
}

enum SlackFiles {
    static var dir: URL {
        let fm = FileManager.default
        var d = fm.urls(for: .cachesDirectory, in: .userDomainMask)[0].appendingPathComponent("slackfiles", isDirectory: true)
        if !fm.fileExists(atPath: d.path) {
            try? fm.createDirectory(at: d, withIntermediateDirectories: true, attributes: [.protectionKey: FileProtectionType.complete])
            var v = URLResourceValues()
            v.isExcludedFromBackup = true
            try? d.setResourceValues(v)
        }
        return d
    }

    static func safe(_ name: String) -> String {
        var n = name.components(separatedBy: CharacterSet(charactersIn: "/\\:\u{0}")).joined(separator: "-")
        while n.hasPrefix(".") { n.removeFirst() }
        n = String(n.prefix(120)).trimmingCharacters(in: .whitespaces)
        return n.isEmpty ? "file" : n
    }

    static func download(_ remote: URL, name: String) async throws -> URL {
        guard remote.scheme == "https", remote.host?.lowercased() == "files.slack.com" else { throw SlackError.host }
        guard let k = SlackKey.user else { throw SlackError.noKey }
        var r = URLRequest(url: remote)
        r.setValue("Bearer " + k, forHTTPHeaderField: "Authorization")
        let (tmp, resp) = try await SlackAPI.session.download(for: r)
        guard let http = resp as? HTTPURLResponse else { throw SlackError.shape }
        guard http.statusCode == 200, http.mimeType != "text/html" else {
            try? FileManager.default.removeItem(at: tmp)
            throw SlackError.http(http.statusCode == 200 ? 403 : http.statusCode)
        }
        let fm = FileManager.default
        let folder = dir.appendingPathComponent(UUID().uuidString, isDirectory: true)
        try fm.createDirectory(at: folder, withIntermediateDirectories: true, attributes: [.protectionKey: FileProtectionType.complete])
        let dest = folder.appendingPathComponent(safe(name))
        try fm.moveItem(at: tmp, to: dest)
        return dest
    }
}

final class SlackLook: NSObject, QLPreviewControllerDataSource, QLPreviewControllerDelegate {
    let url: URL
    init(_ u: URL) { url = u }
    func numberOfPreviewItems(in controller: QLPreviewController) -> Int { 1 }
    func previewController(_ controller: QLPreviewController, previewItemAt index: Int) -> QLPreviewItem { url as NSURL }
    func previewControllerDidDismiss(_ controller: QLPreviewController) {
        try? FileManager.default.removeItem(at: url.deletingLastPathComponent())
    }
}

@MainActor
enum SlackUI {
    static func top() -> UIViewController? {
        let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
        let wins = scenes.flatMap { $0.windows }
        var t = (wins.first { $0.isKeyWindow } ?? wins.first)?.rootViewController
        while let p = t?.presentedViewController { t = p }
        return t
    }

    static func share(_ items: [Any]) {
        guard let t = top() else { return }
        let a = UIActivityViewController(activityItems: items, applicationActivities: nil)
        a.popoverPresentationController?.sourceView = t.view
        t.present(a, animated: true)
    }

    static func look(_ l: SlackLook) {
        guard let t = top() else { return }
        let q = QLPreviewController()
        q.dataSource = l
        q.delegate = l
        t.present(q, animated: true)
    }

    static func save(_ d: Data, done: @escaping @MainActor (Bool) -> Void) {
        PHPhotoLibrary.requestAuthorization(for: .addOnly) { s in
            guard s == .authorized || s == .limited else { Task { @MainActor in done(false) }; return }
            PHPhotoLibrary.shared().performChanges({
                PHAssetCreationRequest.forAsset().addResource(with: .photo, data: d, options: nil)
            }, completionHandler: { ok, _ in Task { @MainActor in done(ok) } })
        }
    }
}

@MainActor
final class SlackLive {
    var onEvent: (([String: Any]) -> Void)?
    var onState: ((Bool) -> Void)?
    private var task: URLSessionWebSocketTask?
    private var pinger: Task<Void, Never>?
    private var wanted = false
    private var tries = 0
    private var connecting = false

    func start() {
        wanted = true
        if task == nil && !connecting { Task { await connect() } }
    }

    func stop() {
        wanted = false
        pinger?.cancel()
        pinger = nil
        task?.cancel(with: .goingAway, reason: nil)
        task = nil
        onState?(false)
    }

    private func connect() async {
        guard wanted, task == nil, !connecting, let live = SlackKey.live else { return }
        connecting = true
        defer { connecting = false }
        do {
            let j = try await SlackAPI.call("apps.connections.open", [:], token: live)
            guard let s = j["url"] as? String, let u = URL(string: s), u.scheme == "wss", SlackGuard.slackHost(u) else {
                throw SlackError.host
            }
            guard wanted else { return }
            let t = SlackAPI.session.webSocketTask(with: u)
            task = t
            t.resume()
            receive(t)
        } catch {
            retry()
        }
    }

    private func receive(_ t: URLSessionWebSocketTask) {
        t.receive { [weak self] result in
            Task { @MainActor in
                guard let self = self, self.task === t else { return }
                switch result {
                case .failure:
                    self.pinger?.cancel()
                    self.task = nil
                    self.onState?(false)
                    self.retry()
                case .success(let m):
                    var text: String?
                    switch m {
                    case .string(let s): text = s
                    case .data(let d): text = String(data: d, encoding: .utf8)
                    @unknown default: text = nil
                    }
                    if let s = text { self.take(s, t) }
                    if self.task === t { self.receive(t) }
                }
            }
        }
    }

    private func take(_ s: String, _ t: URLSessionWebSocketTask) {
        guard let d = s.data(using: .utf8), let j = (try? JSONSerialization.jsonObject(with: d)) as? [String: Any] else { return }
        if let env = j["envelope_id"] as? String,
           let ack = try? JSONSerialization.data(withJSONObject: ["envelope_id": env]), let a = String(data: ack, encoding: .utf8) {
            t.send(.string(a)) { _ in }
        }
        switch j["type"] as? String {
        case "hello":
            tries = 0
            onState?(true)
            keepAlive(t)
        case "disconnect":
            pinger?.cancel()
            t.cancel(with: .goingAway, reason: nil)
            task = nil
            onState?(false)
            retry(soon: true)
        case "events_api":
            if let e = (j["payload"] as? [String: Any])?["event"] as? [String: Any] { onEvent?(e) }
        default:
            break
        }
    }

    private func retry(soon: Bool = false) {
        guard wanted else { return }
        tries += 1
        let wait = soon ? 1.0 : min(60.0, pow(2.0, Double(min(tries, 6))))
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: UInt64(wait * 1_000_000_000))
            await self.connect()
        }
    }

    private func keepAlive(_ t: URLSessionWebSocketTask) {
        pinger?.cancel()
        pinger = Task { [weak self] in
            while !Task.isCancelled {
                try? await Task.sleep(nanoseconds: 25_000_000_000)
                guard !Task.isCancelled, let me = self, me.task === t else { return }
                if await SlackLive.answers(t) { continue }
                guard !Task.isCancelled, me.task === t else { return }
                t.cancel(with: .goingAway, reason: nil)
                me.task = nil
                me.onState?(false)
                me.retry(soon: true)
                return
            }
        }
    }

    private nonisolated static func answers(_ t: URLSessionWebSocketTask) async -> Bool {
        await withCheckedContinuation { (c: CheckedContinuation<Bool, Never>) in
            let once = SlackOnce()
            t.sendPing { e in once.run { c.resume(returning: e == nil) } }
            DispatchQueue.global().asyncAfter(deadline: .now() + 10) { once.run { c.resume(returning: false) } }
        }
    }
}

final class SlackOnce: @unchecked Sendable {
    private var done = false
    private let lock = NSLock()

    func run(_ f: () -> Void) {
        lock.lock()
        let first = !done
        done = true
        lock.unlock()
        if first { f() }
    }
}
