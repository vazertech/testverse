import Foundation
import Security

enum ClaudeKey {
    private static let service = "moo.claude"
    private static let account = "api"

    static func read() -> String? {
        let q: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service,
                                kSecAttrAccount as String: account, kSecReturnData as String: true,
                                kSecMatchLimit as String: kSecMatchLimitOne]
        var out: AnyObject?
        guard SecItemCopyMatching(q as CFDictionary, &out) == errSecSuccess, let d = out as? Data,
              let s = String(data: d, encoding: .utf8), !s.isEmpty else { return nil }
        return s
    }

    @discardableResult
    static func set(_ value: String?) -> Bool {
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

    static var saved: Bool { read() != nil }
}

enum ClaudeAnswer: Sendable, Equatable {
    case text(String)
    case refused
    case failed(String)
}

enum Claude {
    static let model = "claude-sonnet-5-5"

    static let system = """
    You draft email replies for the person reading this thread. Write only the body of his reply, in the language, \
    register and length the thread uses (usually short). No subject line. No placeholders like [Name]. Don't invent \
    facts, dates, prices or promises the thread doesn't support: where he has to decide something, write the most \
    natural neutral answer or leave a short choice he can edit. End with the sign-off he uses in his own earlier mails \
    in the thread (the ones from "Me") if there are any, otherwise a simple one without a name.
    """

    private static let session: URLSession = {
        let c = URLSessionConfiguration.ephemeral
        c.urlCache = nil
        c.httpCookieStorage = nil
        c.timeoutIntervalForRequest = 120
        c.timeoutIntervalForResource = 120
        return URLSession(configuration: c)
    }()

    private static let when: DateFormatter = {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_GB")
        f.dateFormat = "d MMM yyyy HH:mm"
        return f
    }()

    static func prompt(subject: String, mails: [GmailMail]) -> String {
        var parts = ["Subject: " + (subject.isEmpty ? "(no subject)" : subject)]
        for m in mails.suffix(30) {
            let who = m.mine ? "Me" : m.from
            let at = m.at > 0 ? when.string(from: Date(timeIntervalSince1970: m.at)) : "date unknown"
            parts.append("From \(who) (\(at)):\n" + String(m.body.prefix(20000)))
        }
        parts.append("Write my reply to the last mail.")
        return parts.joined(separator: "\n\n")
    }

    static func reply(subject: String, mails: [GmailMail]) async -> ClaudeAnswer {
        guard let key = ClaudeKey.read() else { return .failed("Add your Claude API key in Setup for a suggested reply") }
        guard let url = URL(string: "https://api.anthropic.com/v1/messages") else { return .failed("couldn't reach Claude") }
        let body: [String: Any] = [
            "model": model,
            "max_tokens": 16000,
            "output_config": ["effort": "low"],
            "fallbacks": "default",
            "system": system,
            "messages": [["role": "user", "content": prompt(subject: subject, mails: mails)]]
        ]
        var r = URLRequest(url: url)
        r.httpMethod = "POST"
        r.timeoutInterval = 120
        r.setValue(key, forHTTPHeaderField: "x-api-key")
        r.setValue("2026-10-21", forHTTPHeaderField: "anthropic-version")
        r.setValue("application/json", forHTTPHeaderField: "content-type")
        r.setValue("server-side-fallback-2026-07-01", forHTTPHeaderField: "anthropic-beta")
        do {
            r.httpBody = try JSONSerialization.data(withJSONObject: body)
            let (d, resp) = try await session.data(for: r)
            let code = (resp as? HTTPURLResponse)?.statusCode ?? 0
            let j = ((try? JSONSerialization.jsonObject(with: d)) as? [String: Any]) ?? [:]
            guard code == 200 else {
                if code == 401 { return .failed("Your Claude API key was refused") }
                let msg = ((j["error"] as? [String: Any])?["message"] as? String) ?? ""
                return .failed(msg.isEmpty ? "Claude answered \(code)" : "Claude: " + String(msg.prefix(160)))
            }
            if (j["stop_reason"] as? String) == "refusal" { return .refused }
            let text = ((j["content"] as? [[String: Any]]) ?? [])
                .filter { ($0["type"] as? String) == "text" }
                .compactMap { $0["text"] as? String }
                .joined()
                .trimmingCharacters(in: .whitespacesAndNewlines)
            return text.isEmpty ? .refused : .text(text)
        } catch let e as URLError where e.code == .timedOut {
            return .failed("Claude took too long: try again")
        } catch let e as URLError where e.code == .notConnectedToInternet {
            return .failed("no internet")
        } catch {
            return .failed("couldn't reach Claude")
        }
    }
}
