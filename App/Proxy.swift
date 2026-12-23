import CryptoKit
import Foundation
import UIKit
import WebKit

enum Pairing {
    static func normalize(_ typed: String) -> String? {
        var t = typed.trimmingCharacters(in: .whitespacesAndNewlines)
        if !t.isEmpty, !t.contains("://") { t = "https://" + t }
        guard let u = URLComponents(string: t), u.scheme?.lowercased() == "https",
              let h = u.host?.lowercased(), !h.isEmpty else { return nil }
        return "https://\(h)" + (u.port.map { $0 == 443 ? "" : ":\($0)" } ?? "")
    }
    static var origin: String? { normalize(UserDefaults.standard.string(forKey: "moo.address") ?? "") }
    static var cookie: String? { Keychain.get("cookie") }

    static func sign(_ r: inout URLRequest, post: Bool) {
        if let c = cookie { r.setValue("__Host-moo=" + c, forHTTPHeaderField: "Cookie") }
        if post, let o = origin { r.setValue(o, forHTTPHeaderField: "Origin") }
    }

    static func note(_ http: HTTPURLResponse) {
        guard let url = http.url, let fields = http.allHeaderFields as? [String: String],
              let c = HTTPCookie.cookies(withResponseHeaderFields: fields, for: url).first(where: { $0.name == "__Host-moo" })
        else { return }
        if c.value.isEmpty || (c.expiresDate.map { $0 < Date() } ?? false) { Keychain.set("cookie", nil) }
        else { Keychain.set("cookie", c.value) }
    }
}

enum ApiCache {
    static let dir = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask)[0].appendingPathComponent("api")

    private static func file(_ key: String) -> URL {
        dir.appendingPathComponent(SHA256.hash(data: Data(key.utf8)).map { String(format: "%02x", $0) }.joined())
    }
    static func put(_ key: String, _ data: Data) {
        try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        try? data.write(to: file(key), options: .atomic)
    }
    static func get(_ key: String) -> (Data, Date)? {
        let f = file(key)
        guard let d = try? Data(contentsOf: f) else { return nil }
        let at = (try? f.resourceValues(forKeys: [.contentModificationDateKey]))?.contentModificationDate ?? Date()
        return (d, at)
    }
}

enum Outbox {
    struct Item: Codable { let id: String; let method: String; let path: String; let body: Data?; let added: Date }

    static let url = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        .appendingPathComponent("outbox.json")

    static func all() -> [Item] { (try? JSONDecoder().decode([Item].self, from: Data(contentsOf: url))) ?? [] }

    static func save(_ items: [Item]) {
        try? FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
        try? JSONEncoder().encode(items).write(to: url, options: .atomic)
    }

    static func remove(_ id: String) { save(all().filter { $0.id != id }) }

    static func stamp(_ method: String, _ path: String) -> String? {
        guard method == "POST" else { return nil }
        if path == "/api/health/log" || path == "/api/journal" || GymAway.changes.contains(path) { return "at" }
        if path == "/api/tasks" || (path.hasPrefix("/api/tasks/") && path.hasSuffix("/done")) { return "day" }
        return nil
    }

    static func add(method: String, path: String, query: String?, body: Data?) -> String? {
        guard query == nil, let stamp = stamp(method, path) else { return nil }
        var obj: [String: Any] = [:]
        if let b = body, !b.isEmpty {
            guard let o = (try? JSONSerialization.jsonObject(with: b)) as? [String: Any] else { return nil }
            obj = o
        }
        if ((obj[stamp] as? String) ?? "").isEmpty {
            let f = DateFormatter()
            f.locale = Locale(identifier: "en_US_POSIX")
            f.dateFormat = stamp == "day" ? "yyyy-MM-dd"
                : path.hasPrefix("/api/gym/") ? "yyyy-MM-dd HH:mm:ss" : "yyyy-MM-dd HH:mm"
            obj[stamp] = f.string(from: Date())
        }
        guard let b = try? JSONSerialization.data(withJSONObject: obj) else { return nil }
        let item = Item(id: UUID().uuidString, method: method, path: path, body: b, added: Date())
        save(all() + [item])
        return item.id
    }
}

@MainActor
final class MooScheme: NSObject, WKURLSchemeHandler {
    static let shared = MooScheme()
    static let pages: Set<String> = ["health", "desk", "feed", "backup", "puppet"]
    private var loads: [ObjectIdentifier: Load] = [:]
    private var picJobs: [ObjectIdentifier: Task<Void, Never>] = [:]

    let session: URLSession = {
        let c = URLSessionConfiguration.default
        c.httpCookieStorage = nil
        c.httpShouldSetCookies = false
        c.urlCache = nil
        c.requestCachePolicy = .reloadIgnoringLocalCacheData
        c.timeoutIntervalForRequest = 90
        return URLSession(configuration: c, delegate: nil, delegateQueue: .main)
    }()

    enum Route { case file(String, fill: Bool), missing, remote }

    static func route(_ path: String) -> Route {
        switch path {
        case "", "/": return .file("site/index.html", fill: true)
        case "/login": return .file("pair.html", fill: false)
        case "/mictest.html": return .file("mictest.html", fill: false)
        case "/favicon.ico": return .file("site/favicon.ico", fill: false)
        case "/sw.js", "/manifest.webmanifest": return .missing
        default: break
        }
        if path.hasPrefix("/static/") { return .file("site/" + path.dropFirst(8), fill: false) }
        if path.hasPrefix("/ios/") { return .file("ios/" + path.dropFirst(5), fill: false) }
        if pages.contains(String(path.dropFirst())) { return .file("site\(path).html", fill: false) }
        return .remote
    }

    static func fill(_ d: Data) -> Data {
        var s = String(decoding: d, as: UTF8.self)
        s = s.replacingOccurrences(of: "<<web.app_name>>", with: "Moo")
        s = s.replacingOccurrences(of: #"<<[a-z_.]+>>"#, with: "", options: .regularExpression)
        return Data(s.utf8)
    }

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return }
        switch Self.route(url.path) {
        case let .file(rel, fill):
            if let got = Bundled.file(rel) {
                return Answer.send(task, 200, got.1, fill ? Self.fill(got.0) : got.0, extra: ["Cache-Control": "no-cache"])
            }
            if !url.path.hasPrefix("/static/") { return Answer.send(task, 404, "text/plain", Data("not in the app".utf8)) }
            remote(task, url)
        case .missing:
            Answer.send(task, 404, "text/plain", Data())
        case .remote:
            if (task.request.httpMethod ?? "GET").uppercased() == "GET",
               let k = PicStore.objectKey(path: url.path, query: url.query) {
                if let p = PicStore.stored(k) { return Answer.send(task, 200, p.mime, p.data, extra: PicStore.headers) }
                if MooLink.shared.status?.on == false { return fromRelay(task, k) }
            }
            if (task.request.httpMethod ?? "GET").uppercased() == "GET", let n = AvatarStore.name(url.path),
               n != "moo.json", AvatarStore.has(n) || AvatarStore.coming == n {
                return avatar(task, url, n)
            }
            if (task.request.httpMethod ?? "").uppercased() == "POST", GymAway.localUndo(url.path) != nil {
                let got = GymAway.answer(path: url.path, body: task.request.httpBody)
                return Answer.send(task, got.0, "application/json", got.1, extra: ["Cache-Control": "no-store"])
            }
            remote(task, url)
        }
    }

    private func remote(_ task: WKURLSchemeTask, _ url: URL) {
        do {
            let key = ObjectIdentifier(task)
            let path = URLComponents(url: url, resolvingAgainstBaseURL: false)?.percentEncodedPath ?? url.path
            let load = Load(page: task, path: path, query: url.query, session: session) { [weak self] in
                self?.loads[key] = nil
            }
            loads[key] = load
            load.start()
        }
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {
        loads.removeValue(forKey: ObjectIdentifier(task))?.stop()
        picJobs.removeValue(forKey: ObjectIdentifier(task))?.cancel()
    }

    private func avatar(_ task: WKURLSchemeTask, _ url: URL, _ n: String) {
        func give() -> Bool {
            guard let d = AvatarStore.stored(n) else { return false }
            if n != "momo-fit-v2.json" { AvatarStore.refresh(n) }
            Answer.send(task, 200, Bundled.mime((n as NSString).pathExtension), d, extra: ["Cache-Control": "no-store"])
            return true
        }
        let fit = n == "momo-fit-v2.json"
        if !fit && give() { return }
        let id = ObjectIdentifier(task)
        picJobs[id] = Task { @MainActor [weak self] in
            if fit { await AvatarStore.updateFit(n) }
            while AvatarStore.coming == n, !Task.isCancelled { try? await Task.sleep(nanoseconds: 250_000_000) }
            guard let self, self.picJobs.removeValue(forKey: id) != nil, !Task.isCancelled else { return }
            if !give() { self.remote(task, url) }
        }
    }

    func fromRelay(_ task: WKURLSchemeTask, _ k: String) {
        let id = ObjectIdentifier(task)
        picJobs[id] = Task { @MainActor [weak self] in
            let got = await Pics.shared.fromRelay(k)
            guard let self, self.picJobs.removeValue(forKey: id) != nil, !Task.isCancelled else { return }
            if let p = got { return Answer.send(task, 200, p.mime, p.data, extra: PicStore.headers) }
            Answer.json(task, 503, ["detail": "Her PC is away, and this picture isn't on the phone yet."])
        }
    }
}

@MainActor
enum Answer {
    static func send(_ t: WKURLSchemeTask, _ code: Int, _ type: String, _ body: Data, extra: [String: String] = [:]) {
        var h = extra
        h["Content-Type"] = type
        h["Content-Length"] = "\(body.count)"
        t.didReceive(HTTPURLResponse(url: t.request.url!, statusCode: code, httpVersion: "HTTP/1.1", headerFields: h)!)
        t.didReceive(body)
        t.didFinish()
    }

    static func json(_ t: WKURLSchemeTask, _ code: Int, _ obj: [String: Any], extra: [String: String] = [:]) {
        send(t, code, "application/json", (try? JSONSerialization.data(withJSONObject: obj)) ?? Data("{}".utf8),
             extra: extra.merging(["Cache-Control": "no-store"]) { a, _ in a })
    }
}

@MainActor
final class Load: NSObject, URLSessionDataDelegate {
    static let awayCodes: Set<Int> = [502, 503, 504, 520, 521, 522, 523, 524, 530]
    static let dropOut: Set<String> = ["host", "origin", "cookie", "referer", "content-length", "connection",
                                       "accept-encoding", "user-agent"]
    static let dropIn: Set<String> = ["set-cookie", "content-encoding", "transfer-encoding", "connection",
                                      "strict-transport-security", "alt-svc", "content-security-policy"]
    static let undeliveredCodes: Set<URLError.Code> = [.notConnectedToInternet, .cannotFindHost, .cannotConnectToHost,
                                                      .dnsLookupFailed, .internationalRoamingOff, .dataNotAllowed]

    let page: WKURLSchemeTask
    let path: String, query: String?, method: String, body: Data?
    let session: URLSession
    let done: () -> Void
    private var job: URLSessionDataTask?
    private var stopped = false, answered = false, closed = false
    private var keep: Data?
    private let pic: String?
    private var picKeep: Data?, picType = ""
    private let avatar: String?
    private var avatarKeep: Data?, avatarTag: String?
    private var key: String { path + (query.map { "?" + $0 } ?? "") }

    init(page: WKURLSchemeTask, path: String, query: String?, session: URLSession, done: @escaping () -> Void) {
        self.page = page
        self.path = path
        self.query = query
        self.session = session
        self.done = done
        method = (page.request.httpMethod ?? "GET").uppercased()
        body = page.request.httpBody ?? page.request.httpBodyStream.map(Load.drain)
        pic = method == "GET" ? PicStore.objectKey(path: path, query: query) : nil
        avatar = method == "GET" ? AvatarStore.name(path) : nil
    }

    nonisolated static func drain(_ s: InputStream) -> Data {
        var out = Data()
        var buf = [UInt8](repeating: 0, count: 65536)
        s.open()
        defer { s.close() }
        while s.hasBytesAvailable {
            let n = s.read(&buf, maxLength: buf.count)
            if n <= 0 { break }
            out.append(buf, count: n)
        }
        return out
    }

    func start() {
        guard Pairing.cookie != nil, let origin = Pairing.origin, let url = URL(string: origin + key) else {
            closed = true
            Answer.json(page, 401, ["detail": "This phone isn't paired with Moo yet."], extra: ["X-Moo-Login": "1"])
            return done()
        }
        var r = URLRequest(url: url)
        r.httpMethod = method
        for (k, v) in page.request.allHTTPHeaderFields ?? [:] {
            let l = k.lowercased()
            if !Load.dropOut.contains(l) && !l.hasPrefix("sec-") { r.setValue(v, forHTTPHeaderField: k) }
        }
        if method != "GET" && method != "HEAD" { r.httpBody = body }
        Pairing.sign(&r, post: !["GET", "HEAD", "OPTIONS"].contains(method))
        let j = session.dataTask(with: r)
        j.delegate = self
        job = j
        j.resume()
    }

    func stop() {
        stopped = true
        job?.cancel()
    }

    nonisolated func urlSession(_ s: URLSession, dataTask: URLSessionDataTask, didReceive response: URLResponse,
                    completionHandler: @escaping (URLSession.ResponseDisposition) -> Void) {
        MainActor.assumeIsolated {
            guard !stopped, !closed, let http = response as? HTTPURLResponse else { return completionHandler(.cancel) }
            let type = http.value(forHTTPHeaderField: "Content-Type") ?? ""
            if Load.awayCodes.contains(http.statusCode) && !type.contains("json") {
                completionHandler(.cancel)
                return away(nil)
            }
            Pairing.note(http)
            let packed = http.value(forHTTPHeaderField: "Content-Encoding") != nil
            var h: [String: String] = [:]
            for (k, v) in http.allHeaderFields {
                guard let k = k as? String, let v = v as? String else { continue }
                let l = k.lowercased()
                if Load.dropIn.contains(l) || (packed && l == "content-length") { continue }
                h[k] = v
            }
            answered = true
            page.didReceive(HTTPURLResponse(url: page.request.url!, statusCode: http.statusCode,
                                            httpVersion: "HTTP/1.1", headerFields: h)!)
            if method == "GET", http.statusCode == 200, path.hasPrefix("/api/"), type.contains("json") { keep = Data() }
            if pic != nil, http.statusCode == 200, type.hasPrefix("image/") {
                picKeep = Data()
                picType = String(type.split(separator: ";")[0]).trimmingCharacters(in: .whitespaces)
            }
            if avatar != nil, http.statusCode == 200 { avatarKeep = Data(); avatarTag = http.value(forHTTPHeaderField: "ETag") }
            Task { @MainActor in MooLink.shared.pcAnswered() }
            completionHandler(.allow)
        }
    }

    nonisolated func urlSession(_ s: URLSession, dataTask: URLSessionDataTask, didReceive data: Data) {
        MainActor.assumeIsolated {
            guard !stopped, !closed else { return }
            page.didReceive(data)
            if let k = keep { keep = k.count + data.count > 2_000_000 ? nil : k + data }
            if picKeep != nil { if picKeep!.count + data.count > 20_000_000 { picKeep = nil } else { picKeep!.append(data) } }
            if avatarKeep != nil { if avatarKeep!.count + data.count > 80_000_000 { avatarKeep = nil } else { avatarKeep!.append(data) } }
        }
    }

    nonisolated func urlSession(_ s: URLSession, task: URLSessionTask, didCompleteWithError error: Error?) {
        MainActor.assumeIsolated {
            defer { done() }
            guard !stopped, !closed else { return }
            if let e = error {
                if !answered { return away(e) }
                closed = true
                page.didFailWithError(e)
            } else {
                closed = true
                page.didFinish()
                if let k = keep { ApiCache.put(key, k) }
                if let n = avatar, let d = avatarKeep, !d.isEmpty { AvatarStore.save(n, d, tag: avatarTag) }
                if let k = pic, let d = picKeep, !d.isEmpty {
                    let mime = picType
                    Task.detached(priority: .utility) { PicStore.keep(k, mime, d) }
                }
            }
        }
    }

    private func away(_ error: Error?) {
        closed = true
        if let k = pic { return MooScheme.shared.fromRelay(page, k) }
        if method == "GET" || method == "HEAD" {
            if let kept = ApiCache.get(key) {
                return Answer.send(page, 200, "application/json", kept.0,
                                   extra: ["X-Moo-Kept": ISO8601DateFormatter().string(from: kept.1), "Cache-Control": "no-store"])
            }
            return Answer.json(page, 503, ["detail": "Her PC is away, and this isn't kept on the phone yet."])
        }
        let undelivered = error.map { Load.undeliveredCodes.contains(($0 as? URLError)?.code ?? .unknown) } ?? true
        if undelivered, GymAway.handles(method, path) {
            let got = GymAway.answer(path: path, body: body)
            return Answer.send(page, got.0, "application/json", got.1, extra: ["Cache-Control": "no-store"])
        }
        if undelivered, let id = Outbox.add(method: method, path: path, query: query, body: body) {
            Task { @MainActor in MooLink.shared.outboxChanged() }
            return Answer.json(page, 200, ["ok": true, "queued": id,
                                           "detail": "Saved on this phone: it goes to Moo when her PC is back."])
        }
        Answer.json(page, 503, ["detail": "Her PC is away. This needs her PC on."])
    }
}

@MainActor
enum AvatarStore {
    static let dir: URL = {
        let d = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("Avatar", isDirectory: true)
        try? FileManager.default.createDirectory(at: d, withIntermediateDirectories: true)
        return d
    }()
    private static var asked: Set<String> = []
    static private(set) var coming = ""
    private static var wanted = true, next = Date.distantPast

    static func ahead() {
        guard wanted, Date() > next, Pairing.cookie != nil, let origin = Pairing.origin else { return }
        next = Date().addingTimeInterval(300)
        wanted = false
        Task { @MainActor in
            @MainActor func get(_ n: String) async -> Bool {
                if has(n) { return true }
                guard name("/api/avatar/" + n) != nil, let url = URL(string: origin + "/api/avatar/" + n) else { return false }
                var r = URLRequest(url: url)
                r.allowsExpensiveNetworkAccess = false
                r.allowsConstrainedNetworkAccess = false
                Pairing.sign(&r, post: false)
                coming = n
                defer { coming = "" }
                guard let (d, got) = try? await MooScheme.shared.session.data(for: r), let http = got as? HTTPURLResponse,
                      http.statusCode == 200, !d.isEmpty else { return false }
                save(n, d, tag: http.value(forHTTPHeaderField: "ETag"))
                return true
            }
            guard await get("momo.json"), let d = stored("momo.json"),
                  let j = (try? JSONSerialization.jsonObject(with: d)) as? [String: Any] else { wanted = true; return }
            for n in j["first"] as? [String] ?? [] where !(await get(n)) { wanted = true; return }
        }
    }

    static func name(_ path: String) -> String? {
        guard path.hasPrefix("/api/avatar/") else { return nil }
        let n = String(path.dropFirst(12))
        return n.range(of: #"^[a-z0-9_-]{1,40}\.(glb|json)$"#, options: .regularExpression) != nil ? n : nil
    }

    static func has(_ n: String) -> Bool { FileManager.default.fileExists(atPath: dir.appendingPathComponent(n).path) }
    static func stored(_ n: String) -> Data? { try? Data(contentsOf: dir.appendingPathComponent(n)) }

    static func save(_ n: String, _ d: Data, tag: String?) {
        try? d.write(to: dir.appendingPathComponent(n), options: .atomic)
        UserDefaults.standard.set(tag, forKey: "kosmos.avatar.tag." + n)
    }

    static func updateFit(_ n: String) async {
        guard Pairing.cookie != nil, let origin = Pairing.origin, let url = URL(string: origin + "/api/avatar/" + n) else { return }
        var req = URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 7)
        if let tag = UserDefaults.standard.string(forKey: "kosmos.avatar.tag." + n) {
            req.setValue(tag, forHTTPHeaderField: "If-None-Match")
        }
        Pairing.sign(&req, post: false)
        guard let (data, response) = try? await MooScheme.shared.session.data(for: req),
              !Task.isCancelled, let http = response as? HTTPURLResponse, http.statusCode == 200,
              data.count < 5_000_000, data.first == 123 else { return }
        save(n, data, tag: http.value(forHTTPHeaderField: "ETag"))
    }

    static func refresh(_ n: String) {
        guard !asked.contains(n), Pairing.cookie != nil, let origin = Pairing.origin,
              let url = URL(string: origin + "/api/avatar/" + n) else { return }
        asked.insert(n)
        var r = URLRequest(url: url)
        if n.hasSuffix(".glb") { r.allowsExpensiveNetworkAccess = false }
        if let tag = UserDefaults.standard.string(forKey: "kosmos.avatar.tag." + n) { r.setValue(tag, forHTTPHeaderField: "If-None-Match") }
        Pairing.sign(&r, post: false)
        MooScheme.shared.session.dataTask(with: r) { data, response, _ in
            guard let http = response as? HTTPURLResponse, http.statusCode == 200, let data, !data.isEmpty else { return }
            let tag = http.value(forHTTPHeaderField: "ETag")
            Task { @MainActor in AvatarStore.save(n, data, tag: tag) }
        }.resume()
    }
}
