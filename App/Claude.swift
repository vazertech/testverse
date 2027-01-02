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
    in the thread (the ones from "Me") if there are any, otherwise a simple one without a name. Plain text: short \
    paragraphs; "- " at the start of a line only when listing several things; **bold** rarely, if at all.
    """

    static let tidy = """
    The person reading this thread wrote a draft of his reply: it may be rough notes, half sentences or Hinglish. Write \
    the whole reply he would send, built around his draft. His draft is the brief: every point, answer, decision, fact \
    and request in it goes in, with what he meant and his stance (yes, no, a counter-offer, a question back). Use the \
    thread to make it a complete, natural email: a greeting to whoever he is answering, a clear order that answers the \
    last mail where his draft does, the connecting sentences a good reply needs, and the sign-off he uses in his own \
    earlier mails (from "Me") if there are any, otherwise a simple one without a name. Write in the language and \
    register of the thread (an English thread gets English, even when his notes are Hinglish), as long as the points \
    need and no longer. Never add facts, numbers, dates, names, promises or commitments that are not in his draft or \
    the thread, and don't answer something the last mail asked that his draft leaves out. Write only the reply's body \
    as plain text: short paragraphs, "- " at the start of a line only when listing several things, **bold** rarely. No \
    subject line, no notes about what you changed.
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

    static func prompt(subject: String, mails: [GmailMail], ask: String = "Write my reply to the last mail.") -> String {
        var parts = ["Subject: " + (subject.isEmpty ? "(no subject)" : subject)]
        for m in mails.suffix(30) {
            let who = m.mine ? "Me" : m.from
            let at = m.at > 0 ? when.string(from: Date(timeIntervalSince1970: m.at)) : "date unknown"
            parts.append("From \(who) (\(at)):\n" + String(m.body.prefix(20000)))
        }
        parts.append(ask)
        return parts.joined(separator: "\n\n")
    }

    static func reply(subject: String, mails: [GmailMail]) async -> ClaudeAnswer {
        await ask(system: system, user: prompt(subject: subject, mails: mails))
    }

    static func structure(subject: String, mails: [GmailMail], draft: String) async -> ClaudeAnswer {
        let ask = "My draft of the reply to the last mail:\n<<<\n" + String(draft.prefix(20000))
            + "\n>>>\nWrite the whole reply around it."
        return await Self.ask(system: tidy, user: prompt(subject: subject, mails: mails, ask: ask))
    }

    static let pulseItem = """
    He is creating a work item on Pulse, his software team's work tracker. He typed a rough title and maybe notes: \
    rough, half sentences, possibly Hinglish. Write the work item in clear English. Line 1: its title, specific and \
    short (under 90 characters), no full stop, no label. Then one empty line, then its description in light Markdown: \
    first one or two sentences saying what is needed and why, as far as his words say. Then, only where his notes \
    have enough for them, short sections with a **bold** label on its own line (for example **Steps**, **Expected**, \
    **Acceptance criteria**, **Notes**) with "- " lists. Notes of a line or two get a description of a sentence or \
    two and no sections. Every point he wrote goes in; never add requirements, numbers, names, dates, links, \
    estimates or decisions he didn't write. Keep @mentions, keys like RG-123, links, code, file names and numbers \
    exactly as written. Write only the title and the description: no preamble, no notes about what you changed.
    """

    static let pulseNote = """
    He is writing on Pulse, his software team's work tracker: a comment on a work item, a reply to someone, or an \
    internal note on a merchant's support ticket. His words may be rough, half sentences or Hinglish. Write the \
    message he would post, in clear English: the same meaning, stance and asks, in a sensible order, nothing added \
    (no facts, numbers, dates, names, promises or opinions that aren't in his words). Keep @mentions, keys like \
    RG-123, links, code and numbers exactly as written. As short as the points need: plain text, short paragraphs, \
    "- " at the start of a line only when listing several things, **bold** rarely. No greeting or sign-off unless he \
    wrote one. Write only the message: no preamble, no notes about what you changed.
    """

    static func workItem(title: String, notes: String, project: String) async -> ClaudeAnswer {
        var user = "Project: " + (project.isEmpty ? "(not chosen)" : project) + "\n\nMy title:\n<<<\n" + String(title.prefix(2000)) + "\n>>>"
        let n = notes.trimmingCharacters(in: .whitespacesAndNewlines)
        user += "\n\nMy notes:\n<<<\n" + (n.isEmpty ? "(none)" : String(n.prefix(20000))) + "\n>>>\nWrite the work item."
        return await ask(system: pulseItem, user: user)
    }

    static func pulseText(_ text: String, key: String, title: String, ticket: Bool, answering: String?) async -> ClaudeAnswer {
        var user = (ticket ? "Support ticket " : "Work item ") + key + (title.isEmpty ? "" : ": " + String(title.prefix(300)))
        if let a = answering, !a.isEmpty { user += "\n\nThe message I'm answering:\n<<<\n" + String(a.prefix(4000)) + "\n>>>" }
        user += "\n\nMy " + (ticket ? "internal note" : answering == nil ? "comment" : "reply") + ":\n<<<\n"
            + String(text.prefix(20000)) + "\n>>>\nWrite the message."
        return await ask(system: pulseNote, user: user)
    }

    static func split(_ s: String) -> (title: String, body: String) {
        var lines = s.components(separatedBy: "\n")
        while let f = lines.first, f.trimmingCharacters(in: .whitespaces).isEmpty { lines.removeFirst() }
        guard let first = lines.first else { return ("", "") }
        var t = first.trimmingCharacters(in: .whitespaces)
        while t.hasPrefix("#") { t.removeFirst() }
        t = t.replacingOccurrences(of: "**", with: "")
        if t.lowercased().hasPrefix("title:") { t = String(t.dropFirst(6)) }
        t = t.trimmingCharacters(in: .whitespaces)
        let rest = lines.dropFirst().joined(separator: "\n").trimmingCharacters(in: .whitespacesAndNewlines)
        return (t, rest.hasPrefix("Description:") ? String(rest.dropFirst(12)).trimmingCharacters(in: .whitespacesAndNewlines) : rest)
    }

    private static func ask(system: String, user: String) async -> ClaudeAnswer {
        switch await send(["max_tokens": 16000, "system": system, "messages": [["role": "user", "content": user]]]) {
        case .failed(let why): return .failed(why)
        case .got(let j):
            if (j["stop_reason"] as? String) == "refusal" { return .refused }
            let t = text(j)
            return t.isEmpty ? .refused : .text(t)
        }
    }

    enum Sent { case got([String: Any]), failed(String) }

    static func text(_ j: [String: Any]) -> String {
        ((j["content"] as? [[String: Any]]) ?? [])
            .filter { ($0["type"] as? String) == "text" }
            .compactMap { $0["text"] as? String }
            .joined()
            .trimmingCharacters(in: .whitespacesAndNewlines)
    }

    static func send(_ what: [String: Any]) async -> Sent {
        guard let key = ClaudeKey.read() else { return .failed("Add your Claude API key in Setup to use this") }
        guard let url = URL(string: "https://api.anthropic.com/v1/messages") else { return .failed("couldn't reach Claude") }
        let body = what.merging(["model": model, "output_config": ["effort": "low"], "fallbacks": "default"] as [String: Any]) { mine, _ in mine }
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
            return .got(j)
        } catch let e as URLError where e.code == .timedOut {
            return .failed("Claude took too long: try again")
        } catch let e as URLError where e.code == .notConnectedToInternet {
            return .failed("no internet")
        } catch {
            return .failed("couldn't reach Claude")
        }
    }
}
