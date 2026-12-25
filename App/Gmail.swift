import AuthenticationServices
import CryptoKit
import Foundation
import Security
import UIKit

enum GmailKey {
    private static let service = "moo.gmail"

    static func read(_ account: String) -> String? {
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

    static var clientID: String { read("client") ?? "" }
    static var refresh: String? { read("refresh") }
    static var scope: String { read("scope") ?? "" }
    static var email: String { read("email") ?? "" }
    static var signedIn: Bool { refresh != nil }
    static var canDraft: Bool { scope.split(separator: " ").contains { String($0) == GmailAuth.compose } }
}

enum GmailError: Error, Equatable {
    case noClient, signedOut, cancelled, sheet, state, host, scope, shape
    case http(Int, String)

    static func line(_ e: Error) -> String {
        guard let g = e as? GmailError else {
            if let u = e as? URLError {
                if u.code == .notConnectedToInternet { return "no internet" }
                if u.code == .timedOut { return "Google took too long" }
            }
            return "couldn't reach Google"
        }
        switch g {
        case .noClient: return "add your Google client ID in Setup first"
        case .signedOut: return "your Gmail sign-in ended: sign in again"
        case .cancelled: return "sign-in cancelled"
        case .sheet: return "couldn't open Google's sign-in"
        case .state: return "the sign-in answer didn't match: try again"
        case .host: return "refused an address that isn't Google's"
        case .scope: return "Drafts need permission: sign in to Gmail again and allow drafts"
        case .shape: return "Google's answer didn't make sense"
        case .http(let c, let m): return m.isEmpty ? "Google answered \(c)" : "Google: " + String(m.prefix(160))
        }
    }
}

final class GmailNoRedirect: NSObject, URLSessionTaskDelegate {
    func urlSession(_ session: URLSession, task: URLSessionTask, willPerformHTTPRedirection response: HTTPURLResponse,
                    newRequest request: URLRequest, completionHandler: @escaping (URLRequest?) -> Void) {
        completionHandler(nil)
    }
}

enum GmailNet {
    static let session: URLSession = {
        let c = URLSessionConfiguration.ephemeral
        c.urlCache = nil
        c.httpCookieStorage = nil
        c.httpShouldSetCookies = false
        c.timeoutIntervalForRequest = 30
        return URLSession(configuration: c, delegate: GmailNoRedirect(), delegateQueue: nil)
    }()

    private static let hosts: Set<String> = ["oauth2.googleapis.com", "gmail.googleapis.com"]

    static func data(_ r: URLRequest) async throws -> (Data, Int) {
        guard r.url?.scheme == "https", let h = r.url?.host?.lowercased(), hosts.contains(h) else { throw GmailError.host }
        let (d, resp) = try await session.data(for: r)
        return (d, (resp as? HTTPURLResponse)?.statusCode ?? 0)
    }

    static func form(_ f: [String: String]) -> Data {
        let ok = CharacterSet.alphanumerics.union(CharacterSet(charactersIn: "-._~"))
        let s = f.map { k, v in
            (k.addingPercentEncoding(withAllowedCharacters: ok) ?? "") + "=" + (v.addingPercentEncoding(withAllowedCharacters: ok) ?? "")
        }.joined(separator: "&")
        return Data(s.utf8)
    }
}

struct GmailTokens: Sendable {
    var access = ""
    var expires: Double = 3600
    var refresh = ""
    var scope = ""
}

final class GmailOnce: @unchecked Sendable {
    private let lock = NSLock()
    private var done = false

    func take() -> Bool {
        lock.lock()
        defer { lock.unlock() }
        if done { return false }
        done = true
        return true
    }
}

final class GmailAnchor: NSObject, ASWebAuthenticationPresentationContextProviding {
    private let window: UIWindow

    init(_ w: UIWindow) { window = w }

    func presentationAnchor(for session: ASWebAuthenticationSession) -> ASPresentationAnchor { window }
}

@MainActor
enum GmailAuth {
    nonisolated static let compose = "https://www.googleapis.com/auth/gmail.compose"
    nonisolated static let scopes = "https://www.googleapis.com/auth/gmail.readonly " + compose
    private nonisolated static let tail = ".apps.googleusercontent.com"
    private nonisolated static let rev = "com.googleusercontent.apps."
    private static var session: ASWebAuthenticationSession?
    private static var anchor: GmailAnchor?

    nonisolated static func normalize(_ raw: String) -> String? {
        var s = raw.trimmingCharacters(in: .whitespacesAndNewlines)
        if s.lowercased().hasPrefix(rev) { s = String(s.dropFirst(rev.count)) + tail }
        if !s.lowercased().hasSuffix(tail) { s += tail }
        let head = s.dropLast(tail.count)
        guard head.count >= 6, head.allSatisfy({ $0.isASCII && ($0.isLetter || $0.isNumber || $0 == "-") }) else { return nil }
        return String(head) + tail
    }

    nonisolated static func scheme(_ id: String) -> String {
        rev + (id.hasSuffix(tail) ? String(id.dropLast(tail.count)) : id)
    }

    nonisolated static func redirect(_ id: String) -> String { scheme(id) + ":/oauth2redirect" }

    static func signIn(clientID: String) async throws -> GmailTokens {
        let verifier = random(32), state = random(16)
        let challenge = b64url(Data(SHA256.hash(data: Data(verifier.utf8))))
        guard var c = URLComponents(string: "https://accounts.google.com/o/oauth2/v2/auth") else { throw GmailError.shape }
        c.queryItems = [
            URLQueryItem(name: "client_id", value: clientID),
            URLQueryItem(name: "redirect_uri", value: redirect(clientID)),
            URLQueryItem(name: "response_type", value: "code"),
            URLQueryItem(name: "scope", value: scopes),
            URLQueryItem(name: "code_challenge", value: challenge),
            URLQueryItem(name: "code_challenge_method", value: "S256"),
            URLQueryItem(name: "state", value: state),
            URLQueryItem(name: "access_type", value: "offline"),
            URLQueryItem(name: "prompt", value: "consent")
        ]
        guard let url = c.url else { throw GmailError.shape }
        let back = try await sheet(url, scheme: scheme(clientID))
        let items = URLComponents(url: back, resolvingAgainstBaseURL: false)?.queryItems ?? []
        func item(_ n: String) -> String? { items.first { $0.name == n }?.value }
        if let e = item("error") { throw e == "access_denied" ? GmailError.cancelled : GmailError.http(400, e) }
        guard item("state") == state else { throw GmailError.state }
        guard let code = item("code"), !code.isEmpty else { throw GmailError.shape }
        return try await token(["code": code, "client_id": clientID, "redirect_uri": redirect(clientID),
                                "grant_type": "authorization_code", "code_verifier": verifier])
    }

    private static func sheet(_ url: URL, scheme: String) async throws -> URL {
        let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
        let wins = scenes.flatMap { $0.windows }
        guard let win = wins.first(where: { $0.isKeyWindow }) ?? wins.first else { throw GmailError.sheet }
        let a = GmailAnchor(win)
        anchor = a
        defer {
            session = nil
            anchor = nil
        }
        return try await withCheckedThrowingContinuation { (cont: CheckedContinuation<URL, Error>) in
            let once = GmailOnce()
            let s = ASWebAuthenticationSession(url: url, callbackURLScheme: scheme) { back, err in
                guard once.take() else { return }
                if let back {
                    cont.resume(returning: back)
                } else if let e = err as? ASWebAuthenticationSessionError, e.code == .canceledLogin {
                    cont.resume(throwing: GmailError.cancelled)
                } else {
                    cont.resume(throwing: err ?? GmailError.cancelled)
                }
            }
            s.presentationContextProvider = a
            s.prefersEphemeralWebBrowserSession = false
            session = s
            if !s.start(), once.take() { cont.resume(throwing: GmailError.sheet) }
        }
    }

    nonisolated static func token(_ form: [String: String]) async throws -> GmailTokens {
        guard let url = URL(string: "https://oauth2.googleapis.com/token") else { throw GmailError.shape }
        var r = URLRequest(url: url)
        r.httpMethod = "POST"
        r.setValue("application/x-www-form-urlencoded", forHTTPHeaderField: "Content-Type")
        r.httpBody = GmailNet.form(form)
        let (d, code) = try await GmailNet.data(r)
        let j = ((try? JSONSerialization.jsonObject(with: d)) as? [String: Any]) ?? [:]
        guard code == 200 else {
            let e = (j["error"] as? String) ?? ""
            if e == "invalid_grant" { throw GmailError.signedOut }
            throw GmailError.http(code, (j["error_description"] as? String) ?? e)
        }
        guard let access = j["access_token"] as? String, !access.isEmpty else { throw GmailError.shape }
        return GmailTokens(access: access, expires: (j["expires_in"] as? NSNumber)?.doubleValue ?? 3600,
                           refresh: (j["refresh_token"] as? String) ?? "", scope: (j["scope"] as? String) ?? "")
    }

    nonisolated static func refreshAccess() async throws -> GmailTokens {
        let id = GmailKey.clientID
        guard !id.isEmpty else { throw GmailError.noClient }
        guard let rt = GmailKey.refresh else { throw GmailError.signedOut }
        do {
            let t = try await token(["client_id": id, "refresh_token": rt, "grant_type": "refresh_token"])
            if !t.scope.isEmpty { GmailKey.set("scope", t.scope) }
            return t
        } catch GmailError.signedOut {
            GmailKey.set("refresh", nil)
            GmailKey.set("ended", "1")
            throw GmailError.signedOut
        }
    }

    nonisolated static func revoke(_ token: String) async {
        guard let url = URL(string: "https://oauth2.googleapis.com/revoke") else { return }
        var r = URLRequest(url: url)
        r.httpMethod = "POST"
        r.setValue("application/x-www-form-urlencoded", forHTTPHeaderField: "Content-Type")
        r.httpBody = GmailNet.form(["token": token])
        _ = try? await GmailNet.data(r)
    }

    nonisolated static func random(_ n: Int) -> String {
        var b = [UInt8](repeating: 0, count: n)
        if SecRandomCopyBytes(kSecRandomDefault, n, &b) != errSecSuccess {
            b = (0..<n).map { _ in UInt8.random(in: 0...255) }
        }
        return b64url(Data(b))
    }

    nonisolated static func b64url(_ d: Data) -> String {
        d.base64EncodedString().replacingOccurrences(of: "+", with: "-").replacingOccurrences(of: "/", with: "_")
            .replacingOccurrences(of: "=", with: "")
    }
}

actor GmailToken {
    static let shared = GmailToken()
    private var access = ""
    private var until = Date.distantPast
    private var running: Task<GmailTokens, Error>?

    func get() async throws -> String {
        if !access.isEmpty, Date() < until { return access }
        if let t = running { return try await t.value.access }
        let t = Task<GmailTokens, Error> { try await GmailAuth.refreshAccess() }
        running = t
        defer { running = nil }
        let got = try await t.value
        keep(got)
        return got.access
    }

    func set(_ t: GmailTokens) { keep(t) }

    func clear() {
        access = ""
        until = .distantPast
    }

    private func keep(_ t: GmailTokens) {
        access = t.access
        until = Date().addingTimeInterval(max(60, t.expires) - 60)
    }
}

struct GmailRow: Codable, Equatable, Identifiable, Sendable {
    var id: String
    var key: String
    var newest: String
    var from: String
    var subject: String
    var snippet: String
    var at: Double
    var unread: Bool
    var count: Int
}

struct GmailMail: Identifiable, Equatable, Sendable {
    let id: String
    let from: String
    let fromRaw: String
    let to: String
    let cc: String
    let replyTo: String
    let subject: String
    let messageID: String
    let references: String
    let at: Double
    let mine: Bool
    let body: String
    let html: String
    let text: String
    let files: [GmailFile]
}

struct GmailFile: Identifiable, Equatable, Sendable {
    var id: String { message + "/" + part + "/" + String(attachment.prefix(24)) }
    let message: String
    let part: String
    let attachment: String
    let data: String
    let name: String
    let mime: String
    let size: Int
    let cid: String
    let inline: Bool

    var isPicture: Bool { mime.hasPrefix("image/") && mime != "image/svg+xml" && size <= 15_000_000 }
}

struct GmailReplyTo: Sendable {
    let to: String
    let cc: String
    let subject: String
    let messageID: String
    let references: String
}

enum GmailAPI {
    private static let base = "https://gmail.googleapis.com/gmail/v1/users/me"
    private static let heads = ["From", "Subject", "List-Unsubscribe", "List-Id", "Precedence", "Auto-Submitted", "Feedback-ID", "Date"]
    static let query = "in:inbox is:important -category:promotions -category:social -category:updates -category:forums newer_than:14d"

    static func call(_ method: String, _ path: String, query: [URLQueryItem] = [], body: Data? = nil) async throws -> Data {
        guard var c = URLComponents(string: base + path) else { throw GmailError.shape }
        if !query.isEmpty { c.queryItems = query }
        guard let url = c.url else { throw GmailError.shape }
        for again in [true, false] {
            let token = try await GmailToken.shared.get()
            var r = URLRequest(url: url)
            r.httpMethod = method
            r.setValue("Bearer " + token, forHTTPHeaderField: "Authorization")
            if let body {
                r.httpBody = body
                r.setValue("application/json", forHTTPHeaderField: "Content-Type")
            }
            let (d, code) = try await GmailNet.data(r)
            if (200..<300).contains(code) { return d }
            if code == 401 && again {
                await GmailToken.shared.clear()
                continue
            }
            let o = ((try? JSONSerialization.jsonObject(with: d)) as? [String: Any])?["error"] as? [String: Any]
            let msg = (o?["message"] as? String) ?? ""
            let reasons = ((o?["errors"] as? [[String: Any]]) ?? []).compactMap { $0["reason"] as? String }.joined(separator: " ")
            let details = ((o?["details"] as? [[String: Any]]) ?? []).compactMap { $0["reason"] as? String }.joined(separator: " ")
            let all = (msg + " " + reasons + " " + details).lowercased()
            if code == 403 && (all.contains("insufficient") || all.contains("scope_insufficient")) { throw GmailError.scope }
            throw GmailError.http(code, msg)
        }
        throw GmailError.shape
    }

    private static func json(_ d: Data) -> [String: Any]? { (try? JSONSerialization.jsonObject(with: d)) as? [String: Any] }

    static func profile() async throws -> String {
        guard let j = json(try await call("GET", "/profile")) else { throw GmailError.shape }
        return (j["emailAddress"] as? String) ?? ""
    }

    private enum Got: Sendable {
        case row(GmailRow), skip, failed
    }

    static func list() async throws -> (rows: [GmailRow], failed: [String]) {
        let d = try await call("GET", "/threads", query: [URLQueryItem(name: "q", value: query), URLQueryItem(name: "maxResults", value: "40")])
        guard let j = json(d) else { throw GmailError.shape }
        return await rows(((j["threads"] as? [[String: Any]]) ?? []).compactMap { $0["id"] as? String }, all: false)
    }

    static func search(_ text: String) async throws -> [GmailRow] {
        let d = try await call("GET", "/threads", query: [URLQueryItem(name: "q", value: text), URLQueryItem(name: "maxResults", value: "20")])
        guard let j = json(d) else { throw GmailError.shape }
        return await rows(((j["threads"] as? [[String: Any]]) ?? []).compactMap { $0["id"] as? String }, all: true).rows
    }

    static func threads(_ ids: [String]) async -> (rows: [GmailRow], failed: [String]) {
        await rows(ids, all: true)
    }

    private static func rows(_ ids: [String], all: Bool) async -> (rows: [GmailRow], failed: [String]) {
        let got = await withTaskGroup(of: (String, Got).self) { g -> [(String, Got)] in
            var out: [(String, Got)] = []
            var next = 0
            while next < min(6, ids.count) {
                let id = ids[next]
                g.addTask { (id, await meta(id, all: all)) }
                next += 1
            }
            while let one = await g.next() {
                out.append(one)
                if next < ids.count {
                    let id = ids[next]
                    g.addTask { (id, await meta(id, all: all)) }
                    next += 1
                }
            }
            return out
        }
        var kept: [GmailRow] = []
        var failed: [String] = []
        for (id, r) in got {
            switch r {
            case .row(let row): kept.append(row)
            case .skip: break
            case .failed: failed.append(id)
            }
        }
        return (kept.sorted { $0.at > $1.at }, failed)
    }

    private static func meta(_ id: String, all: Bool) async -> Got {
        let q = [URLQueryItem(name: "format", value: "metadata")] + heads.map { URLQueryItem(name: "metadataHeaders", value: $0) }
        let d: Data
        do {
            d = try await call("GET", "/threads/" + id, query: q)
        } catch GmailError.http(let c, _) where c == 404 {
            return .skip
        } catch {
            return .failed
        }
        guard let t = json(d) else { return .failed }
        if let row = GmailParse.row(t, all: all) { return .row(row) }
        return .skip
    }

    static func thread(_ id: String) async throws -> [GmailMail] {
        guard let t = json(try await call("GET", "/threads/" + id, query: [URLQueryItem(name: "format", value: "full")])) else {
            throw GmailError.shape
        }
        return GmailParse.mails(t)
    }

    static func attachment(_ f: GmailFile) async throws -> Data {
        if !f.data.isEmpty { return GmailParse.b64(f.data) }
        let ok = CharacterSet.alphanumerics.union(CharacterSet(charactersIn: "-_"))
        guard let m = f.message.addingPercentEncoding(withAllowedCharacters: ok),
              let a = f.attachment.addingPercentEncoding(withAllowedCharacters: ok), !a.isEmpty,
              let j = json(try await call("GET", "/messages/" + m + "/attachments/" + a)),
              let d = j["data"] as? String else { throw GmailError.shape }
        return GmailParse.b64(d)
    }

    static func saveDraft(id: String?, threadID: String, raw: String) async throws -> String {
        let msg: [String: Any] = ["raw": raw, "threadId": threadID]
        if let id, !id.isEmpty {
            let body = try JSONSerialization.data(withJSONObject: ["id": id, "message": msg])
            do {
                let d = try await call("PUT", "/drafts/" + id, body: body)
                return (json(d)?["id"] as? String) ?? id
            } catch GmailError.http(let c, _) where c == 404 || c == 400 {
            }
        }
        let body = try JSONSerialization.data(withJSONObject: ["message": msg])
        guard let nid = json(try await call("POST", "/drafts", body: body))?["id"] as? String, !nid.isEmpty else {
            throw GmailError.shape
        }
        return nid
    }

    static func sendDraft(id: String) async throws {
        let body = try JSONSerialization.data(withJSONObject: ["id": id])
        _ = try await call("POST", "/drafts/send", body: body)
    }
}

enum GmailParse {
    private static func labels(_ m: [String: Any]) -> [String] { (m["labelIds"] as? [String]) ?? [] }

    static func heads(_ m: [String: Any]) -> [String: String] {
        var h: [String: String] = [:]
        for x in ((m["payload"] as? [String: Any])?["headers"] as? [[String: Any]]) ?? [] {
            if let n = x["name"] as? String { h[n.lowercased()] = (x["value"] as? String) ?? "" }
        }
        return h
    }

    private static func millis(_ m: [String: Any]) -> Double {
        if let s = m["internalDate"] as? String, let v = Double(s) { return v / 1000 }
        return ((m["internalDate"] as? NSNumber)?.doubleValue ?? 0) / 1000
    }

    private static func kept(_ t: [String: Any]) -> [[String: Any]] {
        ((t["messages"] as? [[String: Any]]) ?? []).filter { m in
            let l = labels(m)
            return !l.contains("DRAFT") && !l.contains("TRASH") && !l.contains("SPAM")
        }
    }

    static func row(_ t: [String: Any], all: Bool = false) -> GmailRow? {
        guard let tid = t["id"] as? String else { return nil }
        let msgs = kept(t)
        guard let last = msgs.last else { return nil }
        let theirs = msgs.filter { !labels($0).contains("SENT") }
        let his = theirs.count < msgs.count
        if !all, let lt = theirs.last, automated(heads(lt)), !his { return nil }
        let who = theirs.last
        let subject = clip(spaces(heads(last)["subject"] ?? ""), 120)
        let first = clip(spaces(heads(msgs[0])["subject"] ?? ""), 120)
        return GmailRow(id: tid, key: (who?["id"] as? String) ?? (last["id"] as? String) ?? tid,
                        newest: (last["id"] as? String) ?? tid,
                        from: who.map { sender(heads($0)["from"] ?? "") } ?? "Me",
                        subject: subject.isEmpty ? (first.isEmpty ? "(no subject)" : first) : subject,
                        snippet: clip(spaces(unescape((last["snippet"] as? String) ?? "")), 160),
                        at: millis(last), unread: msgs.contains { labels($0).contains("UNREAD") }, count: msgs.count)
    }

    static func mails(_ t: [String: Any]) -> [GmailMail] {
        kept(t).map { m -> GmailMail in
            let h = heads(m)
            let id = (m["id"] as? String) ?? UUID().uuidString
            let c = content((m["payload"] as? [String: Any]) ?? [:], message: id)
            let body = clean(c.plain.isEmpty ? unhtml(c.html) : c.plain)
            return GmailMail(id: id, from: sender(h["from"] ?? ""), fromRaw: h["from"] ?? "",
                             to: h["to"] ?? "", cc: h["cc"] ?? "", replyTo: h["reply-to"] ?? "",
                             subject: spaces(h["subject"] ?? ""),
                             messageID: (h["message-id"] ?? "").trimmingCharacters(in: .whitespacesAndNewlines),
                             references: h["references"] ?? "", at: millis(m), mine: labels(m).contains("SENT"),
                             body: body.isEmpty ? spaces(unescape((m["snippet"] as? String) ?? "")) : body,
                             html: c.html, text: c.plain, files: c.files)
        }
    }

    static func content(_ payload: [String: Any], message: String) -> (plain: String, html: String, files: [GmailFile]) {
        var plain: [String] = []
        var rich: [String] = []
        var files: [GmailFile] = []
        func walk(_ p: [String: Any]) {
            let mt = ((p["mimeType"] as? String) ?? "").lowercased()
            let name = (p["filename"] as? String) ?? ""
            let body = (p["body"] as? [String: Any]) ?? [:]
            let data = (body["data"] as? String) ?? ""
            let att = (body["attachmentId"] as? String) ?? ""
            var hs: [String: String] = [:]
            for x in (p["headers"] as? [[String: Any]]) ?? [] {
                if let n = x["name"] as? String { hs[n.lowercased()] = (x["value"] as? String) ?? "" }
            }
            let cid = (hs["content-id"] ?? "").trimmingCharacters(in: CharacterSet(charactersIn: "<> \t"))
            if !mt.hasPrefix("multipart/"), !name.isEmpty || (!att.isEmpty && !mt.hasPrefix("text/")) || (!cid.isEmpty && mt.hasPrefix("image/")) {
                files.append(GmailFile(message: message, part: (p["partId"] as? String) ?? "", attachment: att,
                                       data: att.isEmpty ? data : "", name: name, mime: mt,
                                       size: (body["size"] as? NSNumber)?.intValue ?? 0, cid: cid,
                                       inline: (hs["content-disposition"] ?? "").lowercased().hasPrefix("inline")))
            } else if !data.isEmpty, mt == "text/plain" || mt == "text/html" {
                let s = decode(b64(data), charset: charset(p))
                if mt == "text/plain" { plain.append(s) } else { rich.append(s) }
            }
            for q in (p["parts"] as? [[String: Any]]) ?? [] { walk(q) }
        }
        walk(payload)
        return (plain.joined(separator: "\n"), rich.joined(separator: "\n"), files)
    }

    private static let autoFrom = try? NSRegularExpression(
        pattern: #"(^|[._+-])(no[-_]?reply|do[-_]?not[-_]?reply|notifications?|notify|alerts?|mailer-daemon|"#
            + #"postmaster|bounces?|newsletters?|news|digest|updates|marketing|promotions?|offers|info|hello|"#
            + #"team|billing|receipts?|invoices?|orders?|accounts?)([._+-]|$)"#,
        options: [.caseInsensitive])

    static func automated(_ h: [String: String]) -> Bool {
        func has(_ k: String) -> Bool { !(h[k] ?? "").isEmpty }
        if has("list-unsubscribe") || has("list-id") || has("feedback-id") { return true }
        let prec = (h["precedence"] ?? "").trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        if ["bulk", "list", "junk"].contains(prec) { return true }
        let auto = (h["auto-submitted"].flatMap { $0.isEmpty ? nil : $0 } ?? "no").trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        if auto != "no" { return true }
        let addr = address(h["from"] ?? "").addr.lowercased()
        let local = addr.split(separator: "@", omittingEmptySubsequences: false).first.map(String.init) ?? ""
        guard let re = autoFrom else { return false }
        return re.firstMatch(in: local, range: NSRange(local.startIndex..., in: local)) != nil
    }

    static func sender(_ from: String) -> String {
        let a = address(from)
        let name = String(spaces(a.name).prefix(60))
        if !name.isEmpty { return name }
        let local = String((a.addr.split(separator: "@", omittingEmptySubsequences: false).first.map(String.init) ?? "").prefix(60))
        return local.isEmpty ? "Someone" : local
    }

    static func address(_ s: String) -> (name: String, addr: String) {
        let t = s.trimmingCharacters(in: .whitespacesAndNewlines)
        if let lt = t.lastIndex(of: "<"), let gt = t[lt...].firstIndex(of: ">") {
            let addr = String(t[t.index(after: lt)..<gt]).trimmingCharacters(in: .whitespaces)
            var name = String(t[..<lt]).trimmingCharacters(in: .whitespaces)
            if name.count >= 2, name.hasPrefix("\""), name.hasSuffix("\"") {
                name = String(name.dropFirst().dropLast()).replacingOccurrences(of: "\\\"", with: "\"")
            }
            return (name, addr)
        }
        if let op = t.firstIndex(of: "("), let cp = t.lastIndex(of: ")"), op < cp {
            return (String(t[t.index(after: op)..<cp]).trimmingCharacters(in: .whitespaces),
                    String(t[..<op]).trimmingCharacters(in: .whitespaces))
        }
        return ("", t)
    }

    static func text(_ payload: [String: Any]) -> String {
        var plain: [String] = []
        var rich: [String] = []
        func walk(_ p: [String: Any]) {
            let mt = ((p["mimeType"] as? String) ?? "").lowercased()
            let name = (p["filename"] as? String) ?? ""
            if name.isEmpty, let data = (p["body"] as? [String: Any])?["data"] as? String, !data.isEmpty {
                let s = decode(b64(data), charset: charset(p))
                if mt == "text/plain" { plain.append(s) } else if mt == "text/html" { rich.append(s) }
            }
            for q in (p["parts"] as? [[String: Any]]) ?? [] { walk(q) }
        }
        walk(payload)
        return plain.isEmpty ? unhtml(rich.joined(separator: "\n")) : plain.joined(separator: "\n")
    }

    static func b64(_ s: String) -> Data {
        var t = s.replacingOccurrences(of: "-", with: "+").replacingOccurrences(of: "_", with: "/")
        t = t.filter { !$0.isWhitespace }
        while t.count % 4 != 0 { t += "=" }
        return Data(base64Encoded: t) ?? Data()
    }

    private static let charsetRE = try? NSRegularExpression(pattern: #"charset\s*=\s*"?([^";\s]+)"#, options: [.caseInsensitive])

    private static func charset(_ p: [String: Any]) -> String {
        for x in (p["headers"] as? [[String: Any]]) ?? [] where ((x["name"] as? String) ?? "").lowercased() == "content-type" {
            let v = (x["value"] as? String) ?? ""
            if let re = charsetRE, let m = re.firstMatch(in: v, range: NSRange(v.startIndex..., in: v)),
               let r = Range(m.range(at: 1), in: v) { return String(v[r]) }
        }
        return ""
    }

    private static func decode(_ d: Data, charset: String) -> String {
        let cs = charset.lowercased()
        if !cs.isEmpty, cs != "utf-8", cs != "utf8", cs != "us-ascii" {
            let cf = CFStringConvertIANACharSetNameToEncoding(cs as CFString)
            if cf != kCFStringEncodingInvalidId {
                let enc = String.Encoding(rawValue: CFStringConvertEncodingToNSStringEncoding(cf))
                if let s = String(data: d, encoding: enc) { return s }
            }
        }
        return String(decoding: d, as: UTF8.self)
    }

    static func sub(_ s: String, _ pattern: String, _ with: String, _ opts: NSRegularExpression.Options = []) -> String {
        guard let re = try? NSRegularExpression(pattern: pattern, options: opts) else { return s }
        return re.stringByReplacingMatches(in: s, range: NSRange(s.startIndex..., in: s), withTemplate: with)
    }

    static func unhtml(_ html: String) -> String {
        var s = sub(html, #"(?is)<(script|style|head|title)\b.*?</\1\s*>"#, " ")
        s = sub(s, #"(?i)<br\s*/?>|</(p|div|tr|li|h[1-6]|blockquote)\s*>"#, "\n")
        s = sub(s, #"(?s)<[^>]*>"#, "")
        s = unescape(s).replacingOccurrences(of: "\u{00A0}", with: " ")
        s = s.replacingOccurrences(of: "\r\n", with: "\n").replacingOccurrences(of: "\r", with: "\n")
        return s.components(separatedBy: "\n").map { spaces($0) }.joined(separator: "\n")
    }

    static let quoteRE = try? NSRegularExpression(
        pattern: #"^(On [^\n]{0,200}(\n[^\n]{0,200})?wrote:[ \t]*$|-{2,} ?Original Message ?-{2,}|_{10,}[ \t]*$|From: [^\n]+\n(Sent|Date): )"#,
        options: [.anchorsMatchLines])

    static func clean(_ raw: String) -> String {
        var t = raw.replacingOccurrences(of: "\r\n", with: "\n").replacingOccurrences(of: "\r", with: "\n")
        if let re = quoteRE, let m = re.firstMatch(in: t, range: NSRange(t.startIndex..., in: t)), let r = Range(m.range, in: t) {
            let head = String(t[..<r.lowerBound])
            if !head.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty { t = head }
        }
        let lines = t.components(separatedBy: "\n")
            .filter { !$0.drop(while: { $0.isWhitespace }).hasPrefix(">") }
            .map { line -> String in
                var s = Substring(line)
                while let c = s.last, c.isWhitespace { s = s.dropLast() }
                return String(s)
            }
        let out = sub(lines.joined(separator: "\n"), #"\n{3,}"#, "\n\n").trimmingCharacters(in: .whitespacesAndNewlines)
        return String(out.prefix(20000))
    }

    static func spaces(_ s: String) -> String { s.split(whereSeparator: { $0.isWhitespace }).joined(separator: " ") }

    static func clip(_ s: String, _ n: Int) -> String { s.count > n ? String(s.prefix(n)) : s }

    private static let entityRE = try? NSRegularExpression(pattern: #"&(#[xX][0-9a-fA-F]{1,6}|#[0-9]{1,7}|[A-Za-z][A-Za-z0-9]{1,30});"#)

    private static let named: [String: String] = [
        "amp": "&", "lt": "<", "gt": ">", "quot": "\"", "apos": "'", "nbsp": "\u{00A0}", "ndash": "\u{2013}",
        "mdash": "\u{2014}", "hellip": "\u{2026}", "lsquo": "\u{2018}", "rsquo": "\u{2019}", "ldquo": "\u{201C}",
        "rdquo": "\u{201D}", "bull": "\u{2022}", "middot": "\u{00B7}", "copy": "\u{00A9}", "reg": "\u{00AE}",
        "trade": "\u{2122}", "laquo": "\u{00AB}", "raquo": "\u{00BB}", "euro": "\u{20AC}", "pound": "\u{00A3}",
        "yen": "\u{00A5}", "cent": "\u{00A2}", "deg": "\u{00B0}", "times": "\u{00D7}", "divide": "\u{00F7}",
        "zwnj": "", "zwj": "", "shy": "", "rarr": "\u{2192}", "larr": "\u{2190}", "eacute": "\u{00E9}",
        "egrave": "\u{00E8}", "aacute": "\u{00E1}", "agrave": "\u{00E0}", "ouml": "\u{00F6}", "uuml": "\u{00FC}",
        "auml": "\u{00E4}", "szlig": "\u{00DF}", "ccedil": "\u{00E7}", "ntilde": "\u{00F1}", "rupee": "\u{20B9}"
    ]

    static func unescape(_ s: String) -> String {
        guard s.contains("&"), let re = entityRE else { return s }
        let ns = s as NSString
        var out = ""
        var last = 0
        for m in re.matches(in: s, range: NSRange(location: 0, length: ns.length)) {
            out += ns.substring(with: NSRange(location: last, length: m.range.location - last))
            out += entity(ns.substring(with: m.range(at: 1))) ?? ns.substring(with: m.range)
            last = m.range.location + m.range.length
        }
        return out + ns.substring(from: last)
    }

    private static func entity(_ n: String) -> String? {
        if n.hasPrefix("#") {
            let num = n.dropFirst()
            let v = num.lowercased().hasPrefix("x") ? UInt32(num.dropFirst(), radix: 16) : UInt32(num, radix: 10)
            guard let v, let u = Unicode.Scalar(v) else { return nil }
            return String(Character(u))
        }
        return named[n] ?? named[n.lowercased()]
    }

    static func replyTarget(_ mails: [GmailMail], me: String = GmailKey.email) -> GmailReplyTo? {
        let theirs = mails.filter { !$0.mine }
        guard let m = theirs.last ?? mails.last else { return nil }
        var mine = Set(mails.filter(\.mine).map { address($0.fromRaw).addr.lowercased() })
        mine.insert(me.trimmingCharacters(in: .whitespaces).lowercased())
        mine.remove("")
        var seen = Set<String>()
        func pick(_ list: String, older: Bool = false) -> [String] {
            entries(list).filter { e in
                let a = address(e).addr.lowercased()
                guard a.contains("@"), !mine.contains(a), !seen.contains(a), !(older && noReply(a)) else { return false }
                seen.insert(a)
                return true
            }
        }
        func back(_ x: GmailMail) -> String { x.replyTo.trimmingCharacters(in: .whitespaces).isEmpty ? x.fromRaw : x.replyTo }
        var to = pick(theirs.isEmpty ? m.to : back(m))
        var cc = pick(theirs.isEmpty ? m.cc : m.to + ", " + m.cc)
        for x in mails.reversed() {
            if !x.mine { cc += pick(back(x), older: true) }
            cc += pick(x.to + ", " + x.cc, older: true)
        }
        if to.isEmpty, !cc.isEmpty { to = [cc.removeFirst()] }
        guard !to.isEmpty else { return nil }
        return GmailReplyTo(to: to.joined(separator: ", "), cc: cc.joined(separator: ", "), subject: m.subject,
                            messageID: m.messageID, references: m.references)
    }

    static func noReply(_ a: String) -> Bool {
        let local = (a.split(separator: "@").first.map(String.init) ?? a).lowercased()
            .replacingOccurrences(of: "-", with: "").replacingOccurrences(of: "_", with: "").replacingOccurrences(of: ".", with: "")
        return local.contains("noreply") || local.contains("donotreply") || local == "mailerdaemon" || local == "postmaster"
    }

    static func entries(_ list: String) -> [String] {
        var parts: [String] = []
        var cur = ""
        var quoted = false
        var angle = false
        for ch in list {
            if ch == "\"" { quoted.toggle() }
            if ch == "<" && !quoted { angle = true }
            if ch == ">" && !quoted { angle = false }
            if ch == "," && !quoted && !angle {
                parts.append(cur)
                cur = ""
            } else {
                cur.append(ch)
            }
        }
        parts.append(cur)
        return parts.map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }.filter { !$0.isEmpty }
    }

    static func reSubject(_ s: String) -> String {
        let t = spaces(s)
        if t.range(of: #"^(?i)re\s*:"#, options: .regularExpression) != nil { return t }
        return ("Re: " + t).trimmingCharacters(in: .whitespaces)
    }

    static func draftRaw(to: String, cc: String = "", subject: String, inReplyTo: String, references: String, body: String,
                         html: String? = nil) -> String {
        func one(_ v: String) -> String {
            spaces(v.replacingOccurrences(of: "\r", with: " ").replacingOccurrences(of: "\n", with: " "))
        }
        var lines = [fold("To: " + addresses(one(to)))]
        if !one(cc).isEmpty { lines.append(fold("Cc: " + addresses(one(cc)))) }
        lines.append(fold("Subject: " + words(one(subject))))
        let ref = one(inReplyTo)
        if !ref.isEmpty {
            lines.append(fold("In-Reply-To: " + ref))
            lines.append(fold("References: " + one(references + " " + ref)))
        }
        lines.append("MIME-Version: 1.0")
        func b64(_ t: String) -> String {
            let x = t.replacingOccurrences(of: "\r\n", with: "\n").replacingOccurrences(of: "\r", with: "\n")
                .replacingOccurrences(of: "\n", with: "\r\n")
            return Data(x.utf8).base64EncodedString(options: [.lineLength76Characters, .endLineWithCarriageReturn, .endLineWithLineFeed])
        }
        let tail: String
        if let html, !html.isEmpty {
            let cut = "moo-" + UUID().uuidString.replacingOccurrences(of: "-", with: "").lowercased()
            lines.append("Content-Type: multipart/alternative; boundary=\"" + cut + "\"")
            tail = "--" + cut + "\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
                + b64(body) + "\r\n--" + cut + "\r\nContent-Type: text/html; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
                + b64(html) + "\r\n--" + cut + "--"
        } else {
            lines.append("Content-Type: text/plain; charset=utf-8")
            lines.append("Content-Transfer-Encoding: base64")
            tail = b64(body)
        }
        let raw = lines.joined(separator: "\r\n") + "\r\n\r\n" + tail + "\r\n"
        return Data(raw.utf8).base64EncodedString().replacingOccurrences(of: "+", with: "-").replacingOccurrences(of: "/", with: "_")
    }

    static func words(_ s: String) -> String {
        guard !s.allSatisfy({ $0.isASCII }) else { return s }
        var out: [String] = []
        var cur = ""
        for ch in s {
            if !cur.isEmpty && cur.utf8.count + String(ch).utf8.count > 45 {
                out.append(cur)
                cur = ""
            }
            cur.append(ch)
        }
        if !cur.isEmpty { out.append(cur) }
        return out.map { "=?UTF-8?B?" + Data($0.utf8).base64EncodedString() + "?=" }.joined(separator: " ")
    }

    static func addresses(_ s: String) -> String {
        guard !s.allSatisfy({ $0.isASCII }) else { return s }
        var parts: [String] = []
        var cur = ""
        var quoted = false
        var angle = false
        for ch in s {
            if ch == "\"" { quoted.toggle() }
            if ch == "<" && !quoted { angle = true }
            if ch == ">" && !quoted { angle = false }
            if ch == "," && !quoted && !angle {
                parts.append(cur)
                cur = ""
            } else {
                cur.append(ch)
            }
        }
        parts.append(cur)
        return parts.map { p -> String in
            let a = address(p)
            if a.name.isEmpty { return a.addr }
            if a.name.allSatisfy({ $0.isASCII }) {
                return "\"" + a.name.replacingOccurrences(of: "\"", with: "\\\"") + "\" <" + a.addr + ">"
            }
            return words(a.name) + " <" + a.addr + ">"
        }.filter { !$0.isEmpty }.joined(separator: ", ")
    }

    static func fold(_ line: String) -> String {
        guard line.count > 76 else { return line }
        var out: [String] = []
        var cur = ""
        for w in line.components(separatedBy: " ") where !w.isEmpty {
            if !cur.isEmpty && cur.count + 1 + w.count > 76 {
                out.append(cur)
                cur = w
            } else {
                cur = cur.isEmpty ? w : cur + " " + w
            }
        }
        if !cur.isEmpty { out.append(cur) }
        return out.joined(separator: "\r\n ")
    }
}

@MainActor
enum GmailOpen {
    static func open(thread: String? = nil) {
        guard let app = URL(string: "googlegmail://") else { return }
        UIApplication.shared.open(app, options: [:]) { ok in
            guard !ok else { return }
            Task { @MainActor in
                if let w = web(thread) { UIApplication.shared.open(w) }
            }
        }
    }

    static func web(_ thread: String?) -> URL? {
        let ok = CharacterSet.alphanumerics.union(CharacterSet(charactersIn: "@.-_+"))
        let who = GmailKey.email.addingPercentEncoding(withAllowedCharacters: ok) ?? ""
        let t = (thread ?? "").addingPercentEncoding(withAllowedCharacters: .alphanumerics) ?? ""
        return URL(string: "https://mail.google.com/mail/" + (who.isEmpty ? "" : "?authuser=" + who) + (t.isEmpty ? "" : "#all/" + t))
    }
}
