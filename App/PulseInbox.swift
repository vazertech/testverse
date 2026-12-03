import Foundation
import SwiftUI
import UserNotifications

struct PulseMention: Codable, Identifiable, Hashable {
    var id: String
    var key: String
    var title = ""
    var who: String
    var text: String
    var at: Date
    var ticket = false
}

struct PulseNote: Identifiable, Hashable {
    var id: String
    var mid: String
    var who: String
    var text: String
    var at: Date?
    var mine = false
    var reply = false
}

struct PulseThread {
    var key: String
    var ticket: Bool
    var title = ""
    var state = ""
    var priority = ""
    var assignee = ""
    var due = ""
    var project = ""
    var kind = ""
    var link = ""
    var body = ""
    var notes: [PulseNote] = []
    var trimmed = false
    var at = Date()
}

struct PulseReplyTo: Identifiable, Equatable {
    var key: String
    var ticket: Bool
    var title = ""
    var who = ""
    var text = ""
    var mention: String?

    var id: String { key + "|" + (mention ?? who) }
}

enum PulseInboxText {
    private static func posix(_ zone: String, _ format: String) -> DateFormatter {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.timeZone = TimeZone(identifier: zone)
        f.dateFormat = format
        return f
    }

    static let utc = posix("UTC", "yyyy-MM-dd HH:mm")
    static let ist = posix("Asia/Kolkata", "yyyy-MM-dd HH:mm")
    private static let stampF = posix("UTC", "yyyyMMddHHmm")

    static func iso(_ d: Date) -> String {
        let f = ISO8601DateFormatter()
        f.formatOptions = [.withInternetDateTime]
        return f.string(from: d)
    }

    static func mid(_ key: String, _ at: Date?, _ who: String) -> String {
        key.uppercased() + "|" + (at.map { stampF.string(from: $0) } ?? "?") + "|" + who
    }

    private static func trim(_ s: String) -> String { s.trimmingCharacters(in: .whitespacesAndNewlines) }

    static let eventRe = PulseText.re(#"^- (\d{4}-\d{2}-\d{2} \d{2}:\d{2})Z · ([a-z_.]+) · (.+?) ([A-Z][A-Z0-9]*-\d+)(.*)$"#)
    static let commentRe = PulseText.re(#"^\*\*(.+?)\*\* · (\d{4}-\d{2}-\d{2} \d{2}:\d{2})Z(.*)$"#)
    static let noteRe = PulseText.re(#"^- (\d{4}-\d{2}-\d{2} \d{2}:\d{2}) IST (.+?):\s*(.*)$"#)
    static let fieldRe = PulseText.re(#"^- \*\*([A-Za-z ]+):\*\*\s*(.*)$"#)
    static let ticketRe = PulseText.re(#"^- \*\*(TK-\d+)\*\* · (.*)$"#)
    static let personRe = PulseText.re(#"^- @(\S+) — (.+?) · "#)
    static let byRe = PulseText.re(#"<user-content[^>]* by ([^>]+)>"#)
    static let actRe = PulseText.re(#"You act as ([^;.\n]+)"#)
    static let atRe = PulseText.re(#"(?<![A-Za-z0-9])@[A-Za-z0-9_](?:[A-Za-z0-9._-]*[A-Za-z0-9_])?"#)
    private static let imageRe = PulseText.re(#"!\[[^\]]*\]\([^)]*\)"#)
    private static let linkRe = PulseText.re(#"\[([^\]]+)\]\((?:https?://|/)[^)]*\)"#)
    private static let gapRe = PulseText.re(#"\n{3,}"#)

    struct Block {
        var text: String
        var next: Int
    }

    static func block(_ lines: [String], _ i: Int) -> Block? {
        guard let open = lines[i].range(of: "<user-content") else { return nil }
        let after = lines[i][open.upperBound...]
        guard let gt = after.firstIndex(of: ">") else { return nil }
        let tail = String(after[after.index(after: gt)...])
        if let end = tail.range(of: "</user-content>") {
            return Block(text: PulseText.decode(trim(String(tail[..<end.lowerBound]))), next: i + 1)
        }
        var parts: [String] = trim(tail).isEmpty ? [] : [tail]
        var j = i + 1
        while j < lines.count {
            if let end = lines[j].range(of: "</user-content>") {
                parts.append(String(lines[j][..<end.lowerBound]))
                return Block(text: PulseText.decode(trim(parts.joined(separator: "\n"))), next: j + 1)
            }
            parts.append(lines[j])
            j += 1
        }
        return Block(text: PulseText.decode(trim(parts.joined(separator: "\n"))), next: j)
    }

    struct Change {
        var at: Date
        var kind: String
        var who: String
        var key: String
        var rest: String
        var body = ""
    }

    static func changes(_ text: String) -> [Change] {
        let lines = text.components(separatedBy: "\n")
        var out: [Change] = []
        var i = 0
        while i < lines.count {
            guard let g = PulseText.groups(eventRe, lines[i]), let at = utc.date(from: g[1]) else {
                i += 1
                continue
            }
            var c = Change(at: at, kind: g[2], who: PulseText.decode(g[3]), key: g[4], rest: g[5])
            if let b = block(lines, i) {
                c.body = b.text
                if let r = c.rest.range(of: "<user-content") { c.rest = String(c.rest[..<r.lowerBound]) }
                i = b.next
            } else {
                i += 1
            }
            out.append(c)
        }
        return out
    }

    static func quoted(_ rest: String) -> String {
        var s = trim(rest)
        if s.hasPrefix("\"") { s.removeFirst() }
        if s.hasSuffix("\"") { s.removeLast() }
        return PulseText.decode(trim(s))
    }

    static func people(_ text: String) -> [String: String] {
        var out: [String: String] = [:]
        for line in text.components(separatedBy: "\n") {
            if let g = PulseText.groups(personRe, line) { out[trim(PulseText.decode(g[2])).lowercased()] = g[1] }
        }
        return out
    }

    static func names(_ text: String, _ handle: String) -> Bool {
        guard !handle.isEmpty else { return false }
        let ns = text as NSString
        for m in atRe.matches(in: text, range: NSRange(location: 0, length: ns.length)) {
            if ns.substring(with: m.range).dropFirst().lowercased() == handle.lowercased() { return true }
        }
        return false
    }

    static func item(_ text: String, key: String) -> PulseThread {
        var t = PulseThread(key: key.uppercased(), ticket: false)
        let lines = text.components(separatedBy: "\n")
        var section = ""
        var head: (who: String, at: Date?, mine: Bool, reply: Bool)?
        var i = 0
        while i < lines.count {
            let l = lines[i]
            if l.hasPrefix("# ") {
                if let r = l.range(of: " — ") { t.title = PulseText.decode(trim(String(l[r.upperBound...]))) }
            } else if l.hasPrefix("## ") {
                section = l.dropFirst(3).lowercased()
            } else if section.isEmpty, let g = PulseText.groups(fieldRe, l) {
                field(&t, g[1], g[2])
            } else if section.hasPrefix("description"), let b = block(lines, i) {
                t.body = b.text
                i = b.next
                continue
            } else if section.hasPrefix("comments") {
                if let g = PulseText.groups(commentRe, l) {
                    head = (PulseText.decode(trim(g[1])), utc.date(from: g[2]), g[3].contains("your comment"), g[3].contains("(reply)"))
                } else if let b = block(lines, i) {
                    let who = head?.who ?? PulseText.first(byRe, l).map(trim) ?? "Someone"
                    add(&t, who: who, at: head?.at, text: b.text, mine: head?.mine ?? false, reply: head?.reply ?? false)
                    head = nil
                    i = b.next
                    continue
                } else if l.lowercased().contains("older") || l.lowercased().contains("trimmed") {
                    t.trimmed = true
                }
            }
            i += 1
        }
        return t
    }

    static func ticket(_ text: String, key: String, me: String) -> PulseThread {
        var t = PulseThread(key: key.uppercased(), ticket: true)
        let lines = text.components(separatedBy: "\n")
        var section = ""
        var head: (who: String, at: Date?)?
        var i = 0
        while i < lines.count {
            let l = lines[i]
            if l.hasPrefix("## ") {
                section = l.dropFirst(3).lowercased()
            } else if section.isEmpty {
                if t.title.isEmpty, l.contains("<user-content"), let b = block(lines, i) {
                    t.title = b.text
                    i = b.next
                    continue
                }
                if let g = PulseText.groups(fieldRe, l) { field(&t, g[1], g[2]) }
            } else if section.hasPrefix("details"), let b = block(lines, i) {
                t.body = b.text
                i = b.next
                continue
            } else if section.hasPrefix("notes") {
                if let g = PulseText.groups(noteRe, l) {
                    let who = PulseText.decode(trim(g[2]))
                    head = (who, ist.date(from: g[1]))
                    if !g[3].contains("<user-content") && !trim(g[3]).isEmpty {
                        add(&t, who: who, at: head?.at, text: PulseText.decode(trim(g[3])), mine: who == me, reply: false)
                        head = nil
                    } else if let b = block(lines, i) {
                        add(&t, who: who, at: head?.at, text: b.text, mine: who == me, reply: false)
                        head = nil
                        i = b.next
                        continue
                    }
                } else if let b = block(lines, i) {
                    let who = head?.who ?? PulseText.first(byRe, l).map(trim) ?? "Someone"
                    add(&t, who: who, at: head?.at, text: b.text, mine: who == me, reply: false)
                    head = nil
                    i = b.next
                    continue
                }
            }
            i += 1
        }
        return t
    }

    private static func add(_ t: inout PulseThread, who: String, at: Date?, text: String, mine: Bool, reply: Bool) {
        let m = mid(t.key, at, who)
        t.notes.append(PulseNote(id: m + "#" + String(t.notes.count), mid: m, who: who, text: text, at: at, mine: mine, reply: reply))
    }

    private static func field(_ t: inout PulseThread, _ name: String, _ value: String) {
        let v = PulseText.decode(trim(value))
        switch name.lowercased() {
        case "state", "status": t.state = v
        case "priority": t.priority = v
        case "assignee": t.assignee = v
        case "due": t.due = String(v.prefix(10))
        case "project", "merchant": t.project = v
        case "type": t.kind = v
        case "url", "open in pulse": t.link = v
        default: break
        }
    }

    static func tickets(_ text: String) -> [(key: String, subject: String)] {
        let lines = text.components(separatedBy: "\n")
        var out: [(key: String, subject: String)] = []
        var i = 0
        while i < lines.count {
            if let g = PulseText.groups(ticketRe, lines[i]) {
                var subject = ""
                if i + 1 < lines.count, lines[i + 1].contains("<user-content"), let b = block(lines, i + 1) {
                    subject = b.text
                    out.append((g[1], subject))
                    i = b.next
                    continue
                }
                out.append((g[1], subject))
            }
            i += 1
        }
        return out
    }

    static func clean(_ s: String) -> String {
        var out = s
        var ns = out as NSString
        out = imageRe.stringByReplacingMatches(in: out, range: NSRange(location: 0, length: ns.length), withTemplate: "[image]")
        ns = out as NSString
        out = linkRe.stringByReplacingMatches(in: out, range: NSRange(location: 0, length: ns.length), withTemplate: "$1")
        ns = out as NSString
        out = gapRe.stringByReplacingMatches(in: out, range: NSRange(location: 0, length: ns.length), withTemplate: "\n\n")
        return trim(out)
    }

    static func split(_ s: String) -> (quote: String, main: String) {
        var q: [String] = []
        var m: [String] = []
        for line in clean(s).components(separatedBy: "\n") {
            if line.hasPrefix(">") { q.append(trim(String(line.dropFirst()))) } else { m.append(line) }
        }
        let main = trim(m.joined(separator: "\n"))
        return (trim(q.filter { !$0.isEmpty }.joined(separator: "\n")), main)
    }

    static func snippet(_ s: String) -> String {
        let p = split(s)
        return p.main.isEmpty ? p.quote : p.main
    }

    static func styled(_ s: String, me: String, accent: Color) -> AttributedString {
        var out = AttributedString()
        let ns = s as NSString
        var at = 0
        for m in atRe.matches(in: s, range: NSRange(location: 0, length: ns.length)) {
            if m.range.location > at { out += AttributedString(ns.substring(with: NSRange(location: at, length: m.range.location - at))) }
            let word = ns.substring(with: m.range)
            var a = AttributedString(word)
            a.inlinePresentationIntent = .stronglyEmphasized
            if !me.isEmpty && word.dropFirst().lowercased() == me.lowercased() { a.foregroundColor = accent }
            out += a
            at = m.range.location + m.range.length
        }
        if at < ns.length { out += AttributedString(ns.substring(from: at)) }
        return out
    }

    private static let dayF = posix(TimeZone.current.identifier, "EEE")
    private static let dateF = posix(TimeZone.current.identifier, "d MMM")

    static func ago(_ d: Date, now: Date = Date()) -> String {
        let s = now.timeIntervalSince(d)
        if s < 60 { return "now" }
        if s < 3600 { return "\(Int(s / 60))m" }
        let cal = Calendar.current
        if cal.isDateInToday(d) { return "\(Int(s / 3600))h" }
        if cal.isDateInYesterday(d) { return "Yesterday" }
        if s < 6 * 86400 { return dayF.string(from: d) }
        return dateF.string(from: d)
    }
}

@MainActor
final class PulseInbox: ObservableObject {
    static let shared = PulseInbox()

    @Published private(set) var mentions: [PulseMention] = []
    @Published private(set) var read: Set<String> = []
    @Published private(set) var replied: Set<String> = []
    @Published private(set) var handle = ""
    @Published private(set) var name = ""
    @Published private(set) var created: [String: String] = [:]
    @Published private(set) var busy = false
    @Published private(set) var problem = ""
    @Published private(set) var at: Date?

    private var since: [String: Date] = [:]
    private var titles: [String: String] = [:]
    private var people: [String: String] = [:]
    private var projects: [String] = []
    private var threads: [String: PulseThread] = [:]
    private var ticketTurn = 0
    private var lastTickets = Date.distantPast
    private var timer: Timer?

    private struct Kept: Codable {
        var mentions: [PulseMention] = []
        var read: [String] = []
        var replied: [String] = []
        var handle = ""
        var name = ""
        var created: [String: String] = [:]
        var since: [String: Date] = [:]
        var titles: [String: String] = [:]
        var ticketTurn = 0
    }

    private init() {
        guard let d = UserDefaults.standard.data(forKey: "pulse.inbox"),
              let k = try? JSONDecoder().decode(Kept.self, from: d) else { return }
        mentions = k.mentions
        read = Set(k.read)
        replied = Set(k.replied)
        handle = k.handle
        name = k.name
        created = k.created
        since = k.since
        titles = k.titles
        ticketTurn = k.ticketTurn
    }

    private func save() {
        let keep = Array(mentions.prefix(300))
        let ids = Set(keep.map(\.id))
        let k = Kept(mentions: keep, read: read.filter { ids.contains($0) }.sorted(), replied: replied.filter { ids.contains($0) }.sorted(),
                     handle: handle, name: name, created: created, since: since, titles: titles, ticketTurn: ticketTurn)
        UserDefaults.standard.set(try? JSONEncoder().encode(k), forKey: "pulse.inbox")
        TabState.shared.tellPulse()
        let newest = mentions.first { !read.contains($0.id) }
        let from = Dictionary(mentions.filter { !read.contains($0.id) }.map { ($0.who, 1) }, uniquingKeysWith: +)
        PulseGlance(unread: unread, who: newest?.who ?? "", text: newest?.text ?? "", key: newest?.key ?? "",
                    at: newest?.at, from: from).publish()
    }

    var unread: Int { mentions.filter { !read.contains($0.id) }.count }

    func title(_ key: String) -> String { titles[key.uppercased()] ?? "" }

    func start() {
        timer?.invalidate()
        timer = Timer.scheduledTimer(withTimeInterval: 180, repeats: true) { _ in
            Task { @MainActor in await PulseInbox.shared.refresh() }
        }
        Task { await refresh() }
    }

    func stop() {
        timer?.invalidate()
        timer = nil
    }

    func refresh(force: Bool = false) async {
        guard PulseKey.ready else {
            problem = "Add your Pulse address and key in Setup"
            return
        }
        guard !busy else { return }
        if !force, let a = at, Date().timeIntervalSince(a) < 60 { return }
        busy = true
        do {
            try await whoAmI()
            let c = PulseClient.shared
            let keys = try await projectKeys()
            let start = Date().addingTimeInterval(-21 * 86400)
            var ask: [(String, String)] = []
            for p in keys { ask.append((p, PulseInboxText.iso(since[p] ?? start))) }
            let got = await withTaskGroup(of: (String, String?).self, returning: [(String, String?)].self) { g in
                for (p, s) in ask {
                    g.addTask { (p, try? await c.call("pulse_what_changed", ["scope": p, "since": s])) }
                }
                var out: [(String, String?)] = []
                for await r in g { out.append(r) }
                return out
            }
            var fresh: [PulseMention] = []
            var failed = 0
            for (p, text) in got {
                guard let text else {
                    failed += 1
                    continue
                }
                let ch = PulseInboxText.changes(text)
                if let newest = ch.map(\.at).max() { since[p] = newest }
                for e in ch {
                    if e.kind.hasSuffix(".created"), e.who == name {
                        let t = PulseInboxText.quoted(e.rest)
                        created[e.key] = t
                        if !t.isEmpty { titles[e.key] = t }
                    }
                    guard e.kind.contains("comment"), !e.kind.hasPrefix("pr."), e.who != name,
                          PulseInboxText.names(e.body, handle) else { continue }
                    fresh.append(PulseMention(id: PulseInboxText.mid(e.key, e.at, e.who), key: e.key, title: titles[e.key] ?? "",
                                              who: e.who, text: e.body, at: e.at))
                }
            }
            if created.count > 200 { created = Dictionary(uniqueKeysWithValues: created.sorted { $0.key > $1.key }.prefix(200).map { ($0.key, $0.value) }) }
            merge(fresh)
            tell(fresh)
            await scanTickets()
            await fillThreads(fresh.map(\.key))
            at = Date()
            problem = failed > 0 && failed == keys.count ? "Couldn't read Pulse just now" : ""
        } catch {
            problem = PulseError.line(error).prefix(1).uppercased() + PulseError.line(error).dropFirst()
        }
        busy = false
        save()
    }

    private func tell(_ fresh: [PulseMention]) {
        let key = "moo.pulse.told"
        let first = UserDefaults.standard.object(forKey: key) == nil
        var told = UserDefaults.standard.stringArray(forKey: key) ?? []
        let new = fresh.filter { !told.contains($0.id) && !read.contains($0.id) }
        told.append(contentsOf: new.map(\.id))
        UserDefaults.standard.set(Array(told.suffix(500)), forKey: key)
        guard !first, !new.isEmpty else { return }
        let c = UNMutableNotificationContent()
        if new.count == 1, let m = new.first {
            c.title = m.who + " · " + m.key
            c.body = PulseInboxText.snippet(m.text)
        } else {
            c.title = "Pulse"
            c.body = "\(new.count) new mentions"
        }
        if unread > 1 { c.subtitle = "\(unread) open mentions" }
        c.sound = .default
        c.threadIdentifier = "pulse"
        c.userInfo = ["open": "pulse"]
        UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: "moo.pulse." + (new.first?.id ?? UUID().uuidString),
                                                                     content: c, trigger: nil))
    }

    private func whoAmI() async throws {
        if people.isEmpty {
            people = PulseInboxText.people(try await PulseClient.shared.call("pulse_list_people"))
        }
        if !handle.isEmpty && !name.isEmpty { return }
        let said = try await PulseClient.shared.instructions()
        if let n = PulseText.first(PulseInboxText.actRe, said) { name = n.trimmingCharacters(in: .whitespaces) }
        if let h = people[name.lowercased()] { handle = h }
        if handle.isEmpty { throw PulseError.tool("Couldn't tell which Pulse person this key belongs to") }
    }

    private func projectKeys() async throws -> [String] {
        if let s = PulseStore.shared.stats, !s.projects.isEmpty { projects = s.projects.keys.sorted() }
        if projects.isEmpty {
            projects = PulseText.projects(try await PulseClient.shared.call("pulse_list_projects")).keys.sorted()
        }
        return projects
    }

    private func merge(_ found: [PulseMention]) {
        guard !found.isEmpty else { return }
        var byId = Dictionary(mentions.map { ($0.id, $0) }, uniquingKeysWith: { a, _ in a })
        for m in found {
            if var old = byId[m.id] {
                if m.text.count > old.text.count { old.text = m.text }
                if !m.title.isEmpty { old.title = m.title }
                byId[m.id] = old
            } else {
                byId[m.id] = m
            }
        }
        mentions = byId.values.sorted { $0.at > $1.at }
    }

    private func fillThreads(_ keys: [String]) async {
        var want: [String] = []
        for k in keys where !want.contains(k) { want.append(k) }
        for m in mentions where !m.ticket && m.title.isEmpty && !want.contains(m.key) { want.append(m.key) }
        for k in want.prefix(8) { _ = try? await thread(k, ticket: false, force: true) }
    }

    private func scanTickets() async {
        guard Date().timeIntervalSince(lastTickets) > 600 else { return }
        lastTickets = Date()
        let c = PulseClient.shared
        guard let list = try? await c.call("pulse_list_tickets", ["limit": 60]) else { return }
        let all = PulseInboxText.tickets(list)
        for t in all where !t.subject.isEmpty { titles[t.key] = t.subject }
        var pick = all.prefix(4).map { $0.key }
        let rest = all.dropFirst(4).map { $0.key }
        if !rest.isEmpty {
            for n in 0..<min(8, rest.count) { pick.append(rest[(ticketTurn + n) % rest.count]) }
            ticketTurn = (ticketTurn + 8) % rest.count
        }
        let me = name
        let texts = await withTaskGroup(of: (String, String?).self, returning: [(String, String?)].self) { g in
            for k in pick { g.addTask { (k, try? await c.call("pulse_get_ticket", ["key": k])) } }
            var out: [(String, String?)] = []
            for await r in g { out.append(r) }
            return out
        }
        for (k, text) in texts {
            guard let text else { continue }
            absorb(PulseInboxText.ticket(text, key: k, me: me))
        }
    }

    private func absorb(_ t: PulseThread) {
        threads[t.key] = t
        if !t.title.isEmpty { titles[t.key] = t.title }
        if name.isEmpty, let mine = t.notes.first(where: \.mine) { name = mine.who }
        var found: [PulseMention] = []
        for n in t.notes where !n.mine && n.who != name && PulseInboxText.names(n.text, handle) {
            found.append(PulseMention(id: n.mid, key: t.key, title: t.title, who: n.who, text: n.text, at: n.at ?? Date(), ticket: t.ticket))
        }
        merge(found)
        if !t.title.isEmpty, mentions.contains(where: { $0.key == t.key && $0.title != t.title }) {
            mentions = mentions.map { m in
                var m = m
                if m.key == t.key { m.title = t.title }
                return m
            }
        }
    }

    func thread(_ key: String, ticket: Bool, force: Bool = false) async throws -> PulseThread {
        let k = key.uppercased()
        if !force, let t = threads[k], Date().timeIntervalSince(t.at) < 60 { return t }
        if handle.isEmpty { try? await whoAmI() }
        let c = PulseClient.shared
        let text = try await c.call(ticket ? "pulse_get_ticket" : "pulse_get_item_context", ["key": k])
        let t = ticket ? PulseInboxText.ticket(text, key: k, me: name) : PulseInboxText.item(text, key: k)
        absorb(t)
        save()
        return t
    }

    func markRead(_ id: String) {
        guard !read.contains(id) else { return }
        read.insert(id)
        save()
    }

    func toggleRead(_ id: String) {
        if read.contains(id) { read.remove(id) } else { read.insert(id) }
        save()
    }

    func markAllRead() {
        read.formUnion(mentions.map(\.id))
        save()
    }

    func reply(_ to: PulseReplyTo, _ text: String) async throws {
        guard PulseKey.ready else { throw PulseError.noKey }
        let words = String(text.trimmingCharacters(in: .whitespacesAndNewlines).prefix(4000))
        guard !words.isEmpty else { return }
        var body = ""
        if !to.who.isEmpty {
            var quote = PulseInboxText.snippet(to.text)
            if quote.count > 240 { quote = String(quote.prefix(240)) + "…" }
            let lines = quote.components(separatedBy: "\n").prefix(3).map { "> " + $0 }
            if !quote.isEmpty { body += lines.joined(separator: "\n") + "\n\n" }
            if people.isEmpty { people = PulseInboxText.people((try? await PulseClient.shared.call("pulse_list_people")) ?? "") }
            if let h = people[to.who.lowercased()], h.lowercased() != handle.lowercased(),
               !words.lowercased().hasPrefix("@" + h.lowercased()) {
                body += "@" + h + " "
            }
        }
        body += words
        let c = PulseClient.shared
        if to.ticket {
            _ = try await c.call("pulse_update_ticket", ["key": to.key, "action": "add_note", "note": body])
        } else {
            _ = try await c.call("pulse_add_comment", ["key": to.key, "body": body])
        }
        if let m = to.mention {
            replied.insert(m)
            read.insert(m)
        }
        save()
        _ = try? await thread(to.key, ticket: to.ticket, force: true)
    }

    func newKey() {
        handle = ""
        name = ""
        people = [:]
        projects = []
        save()
    }

    func forget() {
        mentions = []
        read = []
        replied = []
        handle = ""
        name = ""
        created = [:]
        since = [:]
        titles = [:]
        people = [:]
        projects = []
        threads = [:]
        at = nil
        UserDefaults.standard.removeObject(forKey: "pulse.inbox")
    }
}
