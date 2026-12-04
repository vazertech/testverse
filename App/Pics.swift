import CryptoKit
import Foundation

enum PicStore {
    struct Pic: Sendable { let mime: String; let data: Data }

    static let info = "moo-pics-v1", handoff = "moo-pics-key-v1"
    static let magic = Data("MOOPIC1\n".utf8)
    static let pattern = #"^(?:a/[1-9][0-9]{0,9}|av/(?:moo|boo|chat-[A-Za-z0-9_.-]{1,80})-[0-9]{9,11}\.jpg|call/[0-9]{1,12})$"#
    static let headers = ["Cache-Control": "max-age=86400", "X-Content-Type-Options": "nosniff", "X-Moo-Pic": "phone"]
    static let dir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        .appendingPathComponent("pics", isDirectory: true)

    static func valid(_ k: String) -> Bool { k.range(of: pattern, options: .regularExpression) != nil }

    static func objectKey(path: String, query: String?) -> String? {
        var k: String?
        if path.hasPrefix("/api/assets/"), path.hasSuffix("/file"), path.count > 17 {
            k = "a/" + path.dropFirst(12).dropLast(5)
        } else if path.hasPrefix("/api/avatars/file/") {
            k = "av/" + path.dropFirst(18)
        } else if path == "/api/photo", let q = query {
            let items = URLComponents(string: "?" + q)?.queryItems ?? []
            if items.count == 1, items[0].name == "v", let v = items[0].value { k = "call/" + v }
        }
        return k.flatMap { valid($0) ? $0 : nil }
    }

    private static func file(_ k: String) -> URL {
        dir.appendingPathComponent(SHA256.hash(data: Data(k.utf8)).map { String(format: "%02x", $0) }.joined())
    }

    static func has(_ k: String) -> Bool { FileManager.default.fileExists(atPath: file(k).path) }

    static func stored(_ k: String) -> Pic? {
        guard let d = try? Data(contentsOf: file(k)) else { return nil }
        return split(d)
    }

    static func keep(_ k: String, _ mime: String, _ data: Data) {
        guard valid(k), mime.hasPrefix("image/"), !data.isEmpty else { return }
        let fm = FileManager.default
        if !fm.fileExists(atPath: dir.path) {
            try? fm.createDirectory(at: dir, withIntermediateDirectories: true)
            var u = dir
            var v = URLResourceValues()
            v.isExcludedFromBackup = true
            try? u.setResourceValues(v)
        }
        try? (Data((mime + "\n").utf8) + data).write(to: file(k),
                                                      options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
    }

    static var count: Int { (try? FileManager.default.contentsOfDirectory(atPath: dir.path))?.count ?? 0 }

    static var line: String {
        if key == nil { return "Her pictures for when her PC is off: not on this phone yet (they come once her PC is on with the pictures update)." }
        let n = count
        return "Her pictures on this phone, for when her PC is off: \(n)."
    }

    private static func split(_ d: Data) -> Pic? {
        guard let nl = d.firstIndex(of: 10) else { return nil }
        let mime = String(decoding: d[d.startIndex..<nl], as: UTF8.self)
        guard mime.hasPrefix("image/") else { return nil }
        return Pic(mime: mime, data: Data(d[d.index(after: nl)...]))
    }

    static var key: SymmetricKey? {
        guard let s = Keychain.get("pics"), let d = Data(base64Encoded: s), d.count == 32 else { return nil }
        return SymmetricKey(data: d)
    }

    static func setKey(_ d: Data) { Keychain.set("pics", d.base64EncodedString()) }

    static func kid(_ k: Data) -> String {
        String(SHA256.hash(data: Data("moo-pics-kid|".utf8) + k).map { String(format: "%02x", $0) }.joined().prefix(16))
    }

    static func b64u(_ d: Data) -> String {
        d.base64EncodedString().replacingOccurrences(of: "+", with: "-").replacingOccurrences(of: "/", with: "_")
            .replacingOccurrences(of: "=", with: "")
    }

    static func unb64u(_ any: Any?) -> Data? {
        guard var s = any as? String else { return nil }
        s = s.replacingOccurrences(of: "-", with: "+").replacingOccurrences(of: "_", with: "/")
        while s.count % 4 != 0 { s += "=" }
        return Data(base64Encoded: s)
    }

    static func takeKey(_ h: [String: Any], _ mine: P256.KeyAgreement.PrivateKey) -> Data? {
        guard (h["v"] as? Int) == 1, let kid = h["kid"] as? String,
              let epk = unb64u(h["epk"]), let iv = unb64u(h["iv"]), let ct = unb64u(h["ct"]), iv.count == 12,
              let pc = try? P256.KeyAgreement.PublicKey(x963Representation: epk),
              let shared = try? mine.sharedSecretFromKeyAgreement(with: pc) else { return nil }
        let aes = shared.hkdfDerivedSymmetricKey(using: SHA256.self, salt: epk, sharedInfo: Data(handoff.utf8),
                                                 outputByteCount: 32)
        guard let box = try? AES.GCM.SealedBox(combined: iv + ct),
              let k = try? AES.GCM.open(box, using: aes, authenticating: Data((handoff + "|" + kid).utf8)),
              k.count == 32, Self.kid(k) == kid else { return nil }
        return k
    }

    static func open(_ blob: Data, key: SymmetricKey, objkey: String) -> Pic? {
        guard blob.count > magic.count + 28, blob.prefix(magic.count) == magic,
              let box = try? AES.GCM.SealedBox(combined: blob.dropFirst(magic.count)),
              let plain = try? AES.GCM.open(box, using: key, authenticating: Data((info + "|" + objkey).utf8)) else { return nil }
        return split(plain)
    }

    static func order(_ keys: [String]) -> [String] {
        func rank(_ k: String) -> (Int, Int) {
            if k.hasPrefix("call/") { return (0, 0) }
            if k.hasPrefix("av/") { return (1, 0) }
            return (2, -(Int(k.dropFirst(2)) ?? 0))
        }
        return keys.sorted { rank($0) < rank($1) }
    }
}

@MainActor
final class Pics {
    static let shared = Pics()

    private var filling = false, asking = false
    private var filledAt = Date.distantPast, askedAt = Date.distantPast
    private let session: URLSession = {
        let c = URLSessionConfiguration.ephemeral
        c.httpCookieStorage = nil
        c.httpShouldSetCookies = false
        c.urlCache = nil
        c.requestCachePolicy = .reloadIgnoringLocalCacheData
        c.timeoutIntervalForRequest = 30
        return URLSession(configuration: c)
    }()

    private func relay(_ path: String) -> URLRequest? {
        guard Pairing.cookie != nil, let o = Pairing.origin, let url = URL(string: o + path) else { return nil }
        var r = URLRequest(url: url)
        Pairing.sign(&r, post: false)
        return r
    }

    func ensureKey() async {
        guard PicStore.key == nil, !asking, Date().timeIntervalSince(askedAt) > 600 else { return }
        asking = true
        askedAt = Date()
        defer { asking = false }
        let mine = P256.KeyAgreement.PrivateKey()
        let got = await MooLink.shared.postJSON("/api/pics/key", ["pub": PicStore.b64u(mine.publicKey.x963Representation)])
        guard got.code == 200, let h = got.json, let k = PicStore.takeKey(h, mine) else { return }
        PicStore.setKey(k)
        filledAt = .distantPast
        tick()
    }

    func fromRelay(_ k: String) async -> PicStore.Pic? {
        guard let key = PicStore.key, let req = relay("/relay/pics/" + k),
              let got = try? await session.data(for: req), (got.1 as? HTTPURLResponse)?.statusCode == 200,
              let pic = PicStore.open(got.0, key: key, objkey: k) else { return nil }
        let mime = pic.mime, data = pic.data
        Task.detached(priority: .utility) { PicStore.keep(k, mime, data) }
        return pic
    }

    func tick() {
        guard !filling, PicStore.key != nil, Date().timeIntervalSince(filledAt) > 600 else { return }
        filling = true
        filledAt = Date()
        Task {
            await fill()
            filling = false
        }
    }

    private func fill() async {
        guard let req = relay("/relay/pics"), let got = try? await session.data(for: req),
              (got.1 as? HTTPURLResponse)?.statusCode == 200,
              let o = (try? JSONSerialization.jsonObject(with: got.0)) as? [String: Any],
              let list = o["pics"] as? [[String: Any]] else { return }
        let keys = list.compactMap { $0["key"] as? String }.filter { PicStore.valid($0) && !PicStore.has($0) }
        var failed = 0
        for k in PicStore.order(keys).prefix(60) {
            if await fromRelay(k) == nil {
                failed += 1
                if failed >= 3 { return }
            } else { failed = 0 }
        }
    }
}
