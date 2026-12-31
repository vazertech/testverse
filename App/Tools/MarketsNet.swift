import Foundation
import Security

enum MktKey: String, CaseIterable, Identifiable {
    case upstox, alpacaID, alpacaSecret, alpha, finnhub, massive, contact
    var id: String { rawValue }

    private static let service = "moo.markets"
    private static func find(_ k: MktKey) -> [String: Any] {
        [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service, kSecAttrAccount as String: k.rawValue]
    }
    func read() -> String? {
        var q = Self.find(self)
        q[kSecReturnData as String] = true
        q[kSecMatchLimit as String] = kSecMatchLimitOne
        var out: AnyObject?
        guard SecItemCopyMatching(q as CFDictionary, &out) == errSecSuccess, let d = out as? Data,
              let s = String(data: d, encoding: .utf8), !s.isEmpty else { return nil }
        return s
    }
    @discardableResult func set(_ value: String?) -> Bool {
        let q = Self.find(self)
        SecItemDelete(q as CFDictionary)
        guard let v = value?.trimmingCharacters(in: .whitespacesAndNewlines), !v.isEmpty else { return true }
        var add = q
        add[kSecValueData as String] = Data(v.utf8)
        add[kSecAttrAccessible as String] = kSecAttrAccessibleWhenUnlockedThisDeviceOnly
        add[kSecAttrSynchronizable as String] = kCFBooleanFalse
        return SecItemAdd(add as CFDictionary, nil) == errSecSuccess
    }
    var saved: Bool { read() != nil }

    static func ready(_ m: Mkt) -> Bool { m == .india ? MktKey.upstox.saved : MktKey.alpacaID.saved && MktKey.alpacaSecret.saved }
}

struct MktFault: Error, Equatable {
    var says: String
    var noKey = false
    var code = 0
}

actor MktPace {
    static let shared = MktPace()
    private var next: [MktAsk.From: Date] = [:]
    private func gap(_ f: MktAsk.From) -> Double {
        switch f {
        case .massive: return 13
        case .finnhub: return 1.1
        case .alpaca, .alpacaList: return 0.35
        case .upstox: return 0.13
        case .nse: return 0.06
        case .alpha: return 1.2
        default: return 0.2
        }
    }
    func turn(_ f: MktAsk.From) async throws {
        let now = Date(), at = max(now, next[f] ?? now)
        next[f] = at.addingTimeInterval(gap(f))
        let wait = at.timeIntervalSince(now)
        if wait > 0 { try await Task.sleep(nanoseconds: UInt64(wait * 1_000_000_000)) }
    }
}

final class MktNet: NSObject, URLSessionTaskDelegate, @unchecked Sendable {
    static let shared = MktNet()
    private lazy var session: URLSession = {
        let c = URLSessionConfiguration.ephemeral
        c.httpCookieStorage = nil
        c.httpShouldSetCookies = false
        c.urlCredentialStorage = nil
        c.requestCachePolicy = .reloadIgnoringLocalCacheData
        c.timeoutIntervalForRequest = 20
        c.timeoutIntervalForResource = 60
        return URLSession(configuration: c, delegate: self, delegateQueue: nil)
    }()

    private static func headers(_ f: MktAsk.From) throws -> (all: [String: String], secret: Bool) {
        var h = ["User-Agent": "MarketsReader/1.0", "Accept": "application/json"]
        func need(_ k: MktKey, _ what: String) throws -> String {
            guard let v = k.read() else { throw MktFault(says: "Add the \(what) key in Setup", noKey: true) }
            return v
        }
        switch f {
        case .upstox: h["Authorization"] = "Bearer " + (try need(.upstox, "Upstox"))
        case .alpaca, .alpacaList:
            h["APCA-API-KEY-ID"] = try need(.alpacaID, "Alpaca")
            h["APCA-API-SECRET-KEY"] = try need(.alpacaSecret, "Alpaca")
        case .finnhub: h["X-Finnhub-Token"] = try need(.finnhub, "Finnhub")
        case .massive: h["Authorization"] = "Bearer " + (try need(.massive, "Massive"))
        case .secData, .secSearch:
            if let c = MktKey.contact.read() { h["User-Agent"] = "MarketsReader/1.0 (\(c))" }
            return (h, false)
        case .nse:
            h["Accept"] = "application/json, text/event-stream"; h["Content-Type"] = "application/json"; h["MCP-Protocol-Version"] = "2025-06-18"
            return (h, false)
        case .treasury: h["Accept"] = "text/csv,*/*"; return (h, false)
        case .news: h["Accept"] = "application/rss+xml,application/xml,text/xml,*/*"; return (h, false)
        default: return (h, false)
        }
        return (h, true)
    }

    func get(_ ask: MktAsk?) async throws -> Data {
        guard let ask else { throw MktFault(says: "That address isn't allowed") }
        let h = try Self.headers(ask.from)
        var url = ask.url
        if ask.from == .alpha {
            guard let k = MktKey.alpha.read() else { throw MktFault(says: "Add the Alpha Vantage key in Setup", noKey: true) }
            url.append(queryItems: [URLQueryItem(name: "apikey", value: k)])
        }
        try await MktPace.shared.turn(ask.from)
        var r = URLRequest(url: url)
        r.httpMethod = "GET"
        if ask.from == .nse, let b = ask.body { r.httpMethod = "POST"; r.httpBody = b }
        for (k, v) in h.all { r.setValue(v, forHTTPHeaderField: k) }
        let guardian = MktRedirect(from: ask.from, secret: h.secret || ask.from == .alpha || ask.body != nil)
        let d: Data, resp: URLResponse
        do { (d, resp) = try await session.data(for: r, delegate: guardian) }
        catch let e as URLError {
            if e.code == .cancelled { throw CancellationError() }
            throw MktFault(says: e.code == .notConnectedToInternet ? "No internet" : "\(Self.name(ask.from)) didn't answer")
        }
        let code = (resp as? HTTPURLResponse)?.statusCode ?? 0
        guard (200..<300).contains(code) else {
            switch ask.from {
            case .upstox: throw MktFault(says: MktUpstox.refusal(d, code), noKey: code == 401, code: code)
            case .alpaca, .alpacaList: throw MktFault(says: MktAlpaca.refusal(code), noKey: code == 401, code: code)
            default: throw MktFault(says: code == 401 || code == 403 ? "\(Self.name(ask.from)) refused the request" : code == 429 ? "\(Self.name(ask.from)) asks us to slow down" : "\(Self.name(ask.from)) had a problem (\(code))")
            }
        }
        if ask.from == .alpha, let no = MktAlpha.refusal(d) { throw MktFault(says: no) }
        return d
    }

    static func name(_ f: MktAsk.From) -> String {
        switch f {
        case .nse: return "NSE"
        case .alpha: return "Alpha Vantage"
        case .upstox: return "Upstox"
        case .alpaca, .alpacaList: return "Alpaca"
        case .finnhub: return "Finnhub"
        case .massive: return "Massive"
        case .secData, .secSearch: return "The SEC"
        case .treasury: return "The US Treasury"
        case .newYorkFed: return "The New York Fed"
        case .frankfurter: return "Frankfurter"
        case .labour: return "The US labour office"
        case .mospi: return "India's statistics ministry"
        case .oecd: return "The OECD"
        case .news: return "The news feed"
        }
    }
}

private final class MktRedirect: NSObject, URLSessionTaskDelegate, @unchecked Sendable {
    let from: MktAsk.From, secret: Bool
    init(from: MktAsk.From, secret: Bool) { self.from = from; self.secret = secret }
    func urlSession(_ s: URLSession, task: URLSessionTask, willPerformHTTPRedirection r: HTTPURLResponse, newRequest q: URLRequest,
                    completionHandler done: @escaping (URLRequest?) -> Void) {
        guard !secret, let u = q.url, u.scheme == "https" else { done(nil); return }
        done(from == .news || MktAsk.reads(from, u) ? q : nil)
    }
}
