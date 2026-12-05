import Foundation
import Security

enum PulseKey {
    private static let service = "moo.pulse"
    private static var store: UserDefaults { MooGroup.defaults ?? .standard }

    static var address: String? {
        let a = store.string(forKey: "pulse.address") ?? ""
        return a.isEmpty ? nil : a
    }

    static var token: String? { read(group: true) ?? read(group: false) }
    static var ready: Bool { address != nil && token != nil }

    static func endpoint(_ typed: String) -> String? {
        var s = typed.trimmingCharacters(in: .whitespacesAndNewlines)
        if s.isEmpty { return nil }
        if !s.contains("://") { s = "https://" + s }
        guard var c = URLComponents(string: s), let h = c.host, !h.isEmpty else { return nil }
        if c.path.isEmpty || c.path == "/" { c.path = "/mcp" }
        c.query = nil
        c.fragment = nil
        return c.string
    }

    static func save(address: String?) { store.set(address, forKey: "pulse.address") }

    static func save(token: String?) {
        SecItemDelete(query(group: true) as CFDictionary)
        SecItemDelete(query(group: false) as CFDictionary)
        guard let t = token, !t.isEmpty else { return }
        for g in [true, false] {
            var add = query(group: g)
            add[kSecValueData as String] = Data(t.utf8)
            add[kSecAttrAccessible as String] = kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
            if SecItemAdd(add as CFDictionary, nil) == errSecSuccess { return }
        }
    }

    private static func read(group: Bool) -> String? {
        var q = query(group: group)
        q[kSecReturnData as String] = true
        var out: AnyObject?
        guard SecItemCopyMatching(q as CFDictionary, &out) == errSecSuccess, let d = out as? Data else { return nil }
        let s = String(data: d, encoding: .utf8) ?? ""
        return s.isEmpty ? nil : s
    }

    private static func query(group: Bool) -> [String: Any] {
        var q: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service,
                                kSecAttrAccount as String: "token"]
        if group { q[kSecAttrAccessGroup as String] = MooGroup.id }
        return q
    }
}

enum PulseError: Error {
    case noKey, refused, http(Int), tool(String), net(String), bad

    var line: String {
        switch self {
        case .noKey: return "add your Pulse key in Setup"
        case .refused: return "Pulse didn't take the key: check it in Setup"
        case .http(let c): return "Pulse answered \(c)"
        case .tool(let m): return String(m.prefix(160))
        case .net(let w): return w
        case .bad: return "Pulse's answer didn't make sense"
        }
    }

    static func line(_ e: Error) -> String { (e as? PulseError)?.line ?? "something went wrong" }
}

actor PulseClient {
    static let shared = PulseClient()

    private var url = ""
    private var token = ""
    private var session: String?
    private var ready = false
    private var starting: Task<Void, Error>?
    private var nextId = 1
    private var said = ""

    private let http: URLSession = {
        let c = URLSessionConfiguration.ephemeral
        c.httpCookieStorage = nil
        c.requestCachePolicy = .reloadIgnoringLocalCacheData
        c.timeoutIntervalForRequest = 20
        return URLSession(configuration: c)
    }()

    func call(_ tool: String, _ args: [String: Any] = [:]) async throws -> String {
        Self.text(try await run(tool, args))
    }

    func picture(_ id: String) async throws -> Data {
        let res = try await run("pulse_get_attachment_image", ["attachment_id": id])
        let parts = (res["content"] as? [[String: Any]]) ?? []
        for p in parts where (p["type"] as? String) == "image" {
            if let b = p["data"] as? String, let d = Data(base64Encoded: b, options: .ignoreUnknownCharacters) { return d }
        }
        throw PulseError.tool("Pulse sent no picture")
    }

    private func run(_ tool: String, _ args: [String: Any]) async throws -> [String: Any] {
        guard let a = PulseKey.address, let t = PulseKey.token else { throw PulseError.noKey }
        if a != url || t != token {
            url = a
            token = t
            ready = false
            session = nil
        }
        try await begin()
        do {
            return try await tools(tool, args)
        } catch PulseError.http(let code) where code == 404 || code == 400 {
            ready = false
            session = nil
            try await begin()
            return try await tools(tool, args)
        }
    }

    private static func text(_ res: [String: Any]) -> String {
        let parts = (res["content"] as? [[String: Any]]) ?? []
        return parts.compactMap { $0["text"] as? String }.joined(separator: "\n")
    }

    func instructions() async throws -> String {
        guard let a = PulseKey.address, let t = PulseKey.token else { throw PulseError.noKey }
        if a != url || t != token {
            url = a
            token = t
            ready = false
            session = nil
        }
        try await begin()
        return said
    }

    private func begin() async throws {
        if ready { return }
        if let s = starting { return try await s.value }
        let t = Task { try await self.start() }
        starting = t
        do {
            try await t.value
            starting = nil
        } catch {
            starting = nil
            throw error
        }
    }

    private func start() async throws {
        session = nil
        let client: [String: Any] = ["name": "moo-ios", "version": "1.0"]
        let params: [String: Any] = ["protocolVersion": "2025-03-26", "capabilities": [String: Any](), "clientInfo": client]
        let hello: [String: Any] = ["jsonrpc": "2.0", "id": take(), "method": "initialize", "params": params]
        let r = try reply(try await post(hello))
        said = (r["instructions"] as? String) ?? ""
        let done: [String: Any] = ["jsonrpc": "2.0", "method": "notifications/initialized"]
        _ = try? await post(done)
        ready = true
    }

    private func tools(_ tool: String, _ args: [String: Any]) async throws -> [String: Any] {
        let params: [String: Any] = ["name": tool, "arguments": args]
        let body: [String: Any] = ["jsonrpc": "2.0", "id": take(), "method": "tools/call", "params": params]
        let res = try reply(try await post(body))
        if (res["isError"] as? Bool) == true {
            let text = Self.text(res)
            throw PulseError.tool(text.isEmpty ? "Pulse said no" : text)
        }
        return res
    }

    private func take() -> Int {
        nextId += 1
        return nextId
    }

    private func post(_ body: [String: Any]) async throws -> Data {
        guard let u = URL(string: url) else { throw PulseError.net("the Pulse address isn't right") }
        var r = URLRequest(url: u)
        r.httpMethod = "POST"
        r.setValue("Bearer " + token, forHTTPHeaderField: "Authorization")
        r.setValue("application/json", forHTTPHeaderField: "Content-Type")
        r.setValue("application/json, text/event-stream", forHTTPHeaderField: "Accept")
        if let s = session { r.setValue(s, forHTTPHeaderField: "Mcp-Session-Id") }
        r.httpBody = try JSONSerialization.data(withJSONObject: body)
        let got: (Data, URLResponse)
        do {
            got = try await http.data(for: r)
        } catch let e as URLError {
            switch e.code {
            case .notConnectedToInternet, .dataNotAllowed: throw PulseError.net("no internet")
            case .timedOut: throw PulseError.net("Pulse took too long")
            case .cannotFindHost, .dnsLookupFailed: throw PulseError.net("the Pulse address isn't found")
            default: throw PulseError.net("can't reach Pulse (\(e.code.rawValue))")
            }
        }
        guard let h = got.1 as? HTTPURLResponse else { throw PulseError.bad }
        if let s = h.value(forHTTPHeaderField: "Mcp-Session-Id"), !s.isEmpty { session = s }
        if h.statusCode == 401 || h.statusCode == 403 { throw PulseError.refused }
        if !(200..<300).contains(h.statusCode) { throw PulseError.http(h.statusCode) }
        return got.0
    }

    private func reply(_ d: Data) throws -> [String: Any] {
        var raw = d
        let s = String(decoding: d, as: UTF8.self)
        if !s.trimmingCharacters(in: .whitespaces).hasPrefix("{") {
            let data = s.components(separatedBy: "\n").filter { $0.hasPrefix("data:") }.last
            guard let line = data else { throw PulseError.bad }
            raw = Data(line.dropFirst(5).trimmingCharacters(in: .whitespaces).utf8)
        }
        guard let o = (try? JSONSerialization.jsonObject(with: raw)) as? [String: Any] else { throw PulseError.bad }
        if let e = o["error"] as? [String: Any] { throw PulseError.tool((e["message"] as? String) ?? "Pulse said no") }
        return (o["result"] as? [String: Any]) ?? [:]
    }
}

struct PulseLine: Codable, Equatable, Hashable, Identifiable {
    var id: String
    var text: String
    var done: Bool
    var meta = ""

    var due: String? { PulseText.first(PulseText.dateRe, meta) }
}

struct PulseLists: Codable, Equatable {
    var status = ""
    var posted = false
    var due: String?
    var carry = 0
    var today: [PulseLine] = []
    var todos: [PulseLine] = []
    var at: Date?

    var todayOpen: Int { today.filter { !$0.done }.count }
    var todosOpen: Int { todos.filter { !$0.done }.count }
    var open: Int { todayOpen + todosOpen }

    var late: Bool {
        guard !posted, let d = due else { return false }
        let f = DateFormatter()
        f.dateFormat = "HH:mm"
        return f.string(from: Date()) >= (d.count == 4 ? "0" + d : d)
    }
}

struct PulseItem: Codable, Equatable, Hashable {
    var key: String
    var title: String
    var state = ""
    var priority = ""
    var due = ""
    var who = ""

    var project: String { key.components(separatedBy: "-").first ?? "" }
    var overdue: Bool { !due.isEmpty && due < Board.dayF.string(from: Date()) }
    var hot: Bool { priority == "urgent" || priority == "high" }
}

enum PulseStates {
    static func norm(_ s: String) -> String {
        s.trimmingCharacters(in: .whitespacesAndNewlines).lowercased().replacingOccurrences(of: " ", with: "_")
    }

    static func closed(_ s: String) -> Bool {
        let n = norm(s)
        let shut: Set<String> = ["done", "closed", "complete", "completed", "resolved", "merged", "shipped", "released",
                                 "archived", "duplicate", "wont_fix", "won't_fix", "won’t_fix"]
        return shut.contains(n) || n.hasPrefix("cancel")
    }

    static func review(_ s: String) -> Bool { norm(s).contains("review") }
    static func progress(_ s: String) -> Bool { norm(s).contains("progress") }

    static func open(_ s: String) -> Bool { !closed(s) && !review(s) }
}

struct PulsePerson: Codable, Equatable, Hashable {
    var name: String
    var role = ""
    var open = 0
    var doing = 0
    var posts = false
    var posted = false
}

struct PulseEvent: Codable, Equatable, Hashable {
    var who: String
    var what: String
    var key = ""
    var title = ""
    var at: Date?
}

struct PulseStats: Codable, Equatable {
    var at: Date?
    var mine: [PulseItem] = []
    var mineTotal = 0
    var review: [PulseItem] = []
    var reviewTotal = 0
    var open: [PulseItem] = []
    var openTotal = 0
    var projects: [String: String] = [:]
    var people: [PulsePerson] = []
    var feed: [PulseEvent] = []
    var ships: [PulseEvent] = []
}

enum PulseText {
    static func re(_ p: String) -> NSRegularExpression {
        (try? NSRegularExpression(pattern: p, options: [.anchorsMatchLines])) ?? (try! NSRegularExpression(pattern: "a^"))
    }

    static let itemRe = re(#"^\s*[-*] \[( |x|X)\]\s?(.*)$"#)
    static let idRe = re(#"id `([^`]+)`"#)
    static let listRe = re(#"^#+\s*Today.s List\s*·\s*(.+)$"#)
    static let carryRe = re(#"(\d+) unfinished line"#)
    static let dueRe = re(#"due (\d{1,2}:\d{2})"#)
    static let dateRe = re(#"(\d{4}-\d{2}-\d{2})"#)
    static let workRe = re(#"^\s*[-*] \*\*([A-Z][A-Z0-9]*-[A-Z0-9]+)\*\*\s*(.*)$"#)
    static let totalRe = re(#"^\s*(\d+) (?:open items|match)"#)
    static let personRe = re(#"^\s*- \*\*(.+?)\*\* · (.*)$"#)
    static let loadRe = re(#"(\d+) open / (\d+) in progress"#)
    static let whenRe = re(#"(\d{1,2} [A-Z][a-z]{2} \d{4}), (\d{1,2}:\d{2}) IST"#)
    static let urlRe = re(#"\s*\(https?://[^)]*\)"#)
    static let keyRe = re(#"\b([A-Z][A-Z0-9]*-[A-Z0-9]*\d[A-Z0-9]*)\b"#)
    static let projectRe = re(#"^\s*- \*\*([A-Z][A-Z0-9]*)\*\* — (.+)$"#)

    static func groups(_ r: NSRegularExpression, _ s: String) -> [String]? {
        let ns = s as NSString
        guard let m = r.firstMatch(in: s, range: NSRange(location: 0, length: ns.length)) else { return nil }
        return (0..<m.numberOfRanges).map { i in
            let g = m.range(at: i)
            return g.location == NSNotFound ? "" : ns.substring(with: g)
        }
    }

    static func first(_ r: NSRegularExpression, _ s: String) -> String? { groups(r, s).map { $0.count > 1 ? $0[1] : $0[0] } }

    static func decode(_ s: String) -> String {
        s.replacingOccurrences(of: "&lt;", with: "<").replacingOccurrences(of: "&gt;", with: ">")
            .replacingOccurrences(of: "&quot;", with: "\"").replacingOccurrences(of: "&#39;", with: "'")
            .replacingOccurrences(of: "&#x27;", with: "'").replacingOccurrences(of: "&amp;", with: "&")
    }

    private static func trim(_ s: String) -> String { s.trimmingCharacters(in: .whitespacesAndNewlines) }

    static func checklist(_ text: String) -> [PulseLine] {
        var out: [PulseLine] = []
        var cur: PulseLine?
        var body: [String] = []
        var inBody = false
        var skip = false
        func finish() {
            if var c = cur {
                if !body.isEmpty { c.text = decode(trim(body.joined(separator: "\n"))) }
                if !c.id.isEmpty && !c.text.isEmpty { out.append(c) }
            }
            cur = nil
            body = []
            inBody = false
        }
        for line in text.components(separatedBy: "\n") {
            if inBody {
                if let end = line.range(of: "</user-content>") {
                    body.append(String(line[..<end.lowerBound]))
                    inBody = false
                } else {
                    body.append(line)
                }
                continue
            }
            if trim(line).hasPrefix("#") {
                finish()
                skip = line.contains("Yesterday") || line.contains("Blockers")
                continue
            }
            if let g = groups(itemRe, line) {
                finish()
                if skip { continue }
                var rest = g[2]
                var inline: String?
                var typed = false
                if let r = rest.range(of: "<user-content") {
                    typed = true
                    let after = String(rest[r.upperBound...])
                    rest = String(rest[..<r.lowerBound])
                    if let gt = after.firstIndex(of: ">") {
                        let tail = String(after[after.index(after: gt)...])
                        if let end = tail.range(of: "</user-content>") { inline = String(tail[..<end.lowerBound]) } else { body = [tail]; inBody = true }
                    }
                }
                var id = ""
                if let m = groups(idRe, rest) {
                    id = m[1]
                    rest = rest.replacingOccurrences(of: m[0], with: "")
                }
                let parts = rest.components(separatedBy: "·").map(trim).filter { !$0.isEmpty }
                let words = typed ? (inline.map { decode(trim($0)) } ?? "") : (parts.first ?? "")
                let meta = typed ? parts : Array(parts.dropFirst())
                cur = PulseLine(id: id, text: words, done: g[1].lowercased() == "x", meta: meta.joined(separator: " · "))
                if inBody { body = body.filter { !trim($0).isEmpty } }
                continue
            }
            if var c = cur, let r = line.range(of: "<user-content") {
                c.meta = [c.text, c.meta].filter { !$0.isEmpty }.joined(separator: " · ")
                c.text = ""
                cur = c
                let after = String(line[r.upperBound...])
                if let gt = after.firstIndex(of: ">") {
                    let tail = String(after[after.index(after: gt)...])
                    if let end = tail.range(of: "</user-content>") { body = [String(tail[..<end.lowerBound])] } else { body = [tail]; inBody = true }
                }
            }
        }
        finish()
        return out
    }

    static func lists(daily: String, todos: String) -> PulseLists {
        var l = PulseLists()
        if let s = first(listRe, daily) { l.status = trim(s) }
        l.posted = l.status.contains("posted") && !l.status.contains("not posted")
        l.due = first(dueRe, l.status) ?? first(dueRe, daily.components(separatedBy: "\n").prefix(6).joined(separator: "\n"))
        l.carry = Int(first(carryRe, daily) ?? "") ?? 0
        l.today = checklist(daily)
        l.todos = checklist(todos).filter { !$0.done }
        l.at = Date()
        return l
    }

    static let states: Set<String> = ["triage", "backlog", "todo", "in_progress", "in_review", "blocked", "done", "canceled"]
    static let prios: Set<String> = ["urgent", "high", "medium", "low"]

    static func items(_ text: String) -> (total: Int, items: [PulseItem]) {
        var out: [PulseItem] = []
        for line in text.components(separatedBy: "\n") {
            guard let g = groups(workRe, line) else { continue }
            let parts = g[2].components(separatedBy: " · ").map(trim)
            let at = parts.firstIndex { states.contains($0) } ?? parts.count
            var it = PulseItem(key: g[1], title: decode(parts[0..<max(at, min(1, parts.count))].joined(separator: " · ")))
            if at < parts.count {
                it.state = parts[at]
                for p in parts[(at + 1)...] {
                    if prios.contains(p) { it.priority = p }
                    else if p.hasPrefix("due ") { it.due = first(dateRe, p) ?? "" }
                    else if p.hasPrefix("subtask of") { continue }
                    else if it.who.isEmpty { it.who = p }
                }
            }
            out.append(it)
        }
        let total = Int(first(totalRe, text) ?? "") ?? out.count
        return (total, out)
    }

    static func people(_ text: String) -> [PulsePerson] {
        text.components(separatedBy: "\n").compactMap { line in
            guard let g = groups(personRe, line) else { return nil }
            var p = PulsePerson(name: decode(g[1]))
            p.role = trim(g[2].components(separatedBy: " · ").first ?? "")
            if let l = groups(loadRe, g[2]) {
                p.open = Int(l[1]) ?? 0
                p.doing = Int(l[2]) ?? 0
            }
            p.posts = g[2].contains("posted today")
            p.posted = p.posts && !g[2].contains("not posted today")
            return p
        }
    }

    private static let whenF: DateFormatter = {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.timeZone = TimeZone(identifier: "Asia/Kolkata")
        f.dateFormat = "d MMM yyyy HH:mm"
        return f
    }()

    static func feed(_ text: String, names: [String]) -> [PulseEvent] {
        let known = names.sorted { $0.count > $1.count }
        var out: [PulseEvent] = []
        for raw in text.components(separatedBy: "\n") {
            guard raw.hasPrefix("- "), let w = groups(whenRe, raw) else { continue }
            var line = String(raw.dropFirst(2))
            if let cut = line.range(of: " · ", options: .backwards) { line = String(line[..<cut.lowerBound]) }
            let ns = line as NSString
            line = urlRe.stringByReplacingMatches(in: line, range: NSRange(location: 0, length: ns.length), withTemplate: "")
            guard let who = known.first(where: { line.hasPrefix($0 + " ") }) else { continue }
            var rest = String(line.dropFirst(who.count + 1))
            var title = ""
            if let dot = rest.range(of: " · ") {
                title = decode(trim(String(rest[dot.upperBound...])))
                rest = String(rest[..<dot.lowerBound])
            }
            let key = first(keyRe, rest) ?? ""
            let what = trim(key.isEmpty ? rest : rest.replacingOccurrences(of: key, with: ""))
            out.append(PulseEvent(who: who, what: what, key: key, title: title, at: whenF.date(from: w[1] + " " + w[2])))
        }
        return out
    }

    static func projects(_ text: String) -> [String: String] {
        var out: [String: String] = [:]
        for line in text.components(separatedBy: "\n") {
            if let g = groups(projectRe, line) { out[g[1]] = trim(decode(g[2])) }
        }
        return out
    }
}

enum PulseSync {
    static func lists() async throws -> PulseLists {
        let c = PulseClient.shared
        let daily = try await c.call("pulse_post_daily_update")
        let todos = try await c.call("pulse_list_todos", ["done_limit": 0])
        return PulseText.lists(daily: daily, todos: todos)
    }

    static func stats() async throws -> PulseStats {
        let c = PulseClient.shared
        var s = PulseStats()
        let mine = PulseText.items(try await c.call("pulse_my_work", ["limit": 200]))
        s.mine = mine.items
        s.mineTotal = mine.total
        async let reviewT = maybe(c, "pulse_list_items", ["state": "in_review", "limit": 200])
        async let peopleT = maybe(c, "pulse_get_activity", ["view": "people"])
        async let feedT = maybe(c, "pulse_get_activity", ["view": "feed", "limit": 200])
        async let shipsT = maybe(c, "pulse_get_activity", ["view": "feed", "kind": "ships", "limit": 200])
        async let projT = maybe(c, "pulse_list_projects", [:])
        async let openT = allOpen(c)
        let (rv, pp, fd, sh, pj, op) = await (reviewT, peopleT, feedT, shipsT, projT, openT)
        if let t = rv {
            let r = PulseText.items(t)
            s.review = r.items
            s.reviewTotal = r.total
        }
        s.people = pp.map(PulseText.people) ?? []
        let names = s.people.map(\.name)
        s.feed = fd.map { PulseText.feed($0, names: names) } ?? []
        s.ships = sh.map { PulseText.feed($0, names: names) } ?? []
        s.projects = pj.map(PulseText.projects) ?? [:]
        s.open = op.items
        s.openTotal = op.total
        s.at = Date()
        return s
    }

    private static func maybe(_ c: PulseClient, _ tool: String, _ args: [String: Any]) async -> String? {
        try? await c.call(tool, args)
    }

    private static func allOpen(_ c: PulseClient) async -> (total: Int, items: [PulseItem]) {
        var items: [PulseItem] = []
        var total = 0
        for page in 0..<4 {
            guard let t = try? await c.call("pulse_list_items", ["limit": 200, "offset": page * 200]) else { break }
            let r = PulseText.items(t)
            total = r.total
            items += r.items
            if r.items.count < 200 || items.count >= total { break }
        }
        return (total, items)
    }
}
