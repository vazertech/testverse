import Foundation
import SwiftUI
import UserNotifications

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
    @Published private(set) var lastMine: [String: Date] = [:]
    private var checked: Set<String> = []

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
        var lastMine: [String: Date]? = nil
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
        lastMine = k.lastMine ?? [:]
    }

    private func save() {
        let keep = Array(mentions.prefix(300))
        let ids = Set(keep.map(\.id))
        let keys = Set(keep.map { $0.key.uppercased() })
        let k = Kept(mentions: keep, read: read.filter { ids.contains($0) }.sorted(), replied: replied.filter { ids.contains($0) }.sorted(),
                     handle: handle, name: name, created: created, since: since, titles: titles, ticketTurn: ticketTurn,
                     lastMine: lastMine.filter { keys.contains($0.key) }.merging(
                        lastMine.sorted { $0.value > $1.value }.prefix(200).map { ($0.key, $0.value) }, uniquingKeysWith: { a, _ in a }))
        UserDefaults.standard.set(try? JSONEncoder().encode(k), forKey: "pulse.inbox")
        TabState.shared.tellPulse()
        let newest = mentions.first { !read.contains($0.id) }
        let from = Dictionary(mentions.filter { !read.contains($0.id) }.map { ($0.who, 1) }, uniquingKeysWith: +)
        PulseGlance(unread: unread, who: newest?.who ?? "", text: newest?.text ?? "", key: newest?.key ?? "",
                    at: newest?.at, from: from, handle: handle, name: name, projects: projects, since: since,
                    known: keep.map(\.id), looked: at).publish()
    }

    var unread: Int { mentions.filter { !read.contains($0.id) }.count }

    func title(_ key: String) -> String { titles[key.uppercased()] ?? "" }

    func answered(_ m: PulseMention) -> Bool {
        if replied.contains(m.id) { return true }
        guard let t = lastMine[m.key.uppercased()] else { return false }
        return PulseInbox.minute(t) > PulseInbox.minute(m.at)
    }

    func chats() -> [PulseChat] {
        var order: [String] = []
        var by: [String: [PulseMention]] = [:]
        for m in mentions {
            let k = m.key.uppercased()
            if by[k] == nil { order.append(k) }
            by[k, default: []].append(m)
        }
        var waiting: [PulseChat] = []
        var done: [PulseChat] = []
        for k in order {
            guard let list = by[k], let last = list.first else { continue }
            let named = list.first(where: { !$0.title.isEmpty })?.title ?? self.title(last.key)
            let c = PulseChat(key: last.key, ticket: last.ticket, title: named, last: last, mentions: list,
                              unread: list.filter { !read.contains($0.id) }.count, replied: answered(last))
            if c.replied { done.append(c) } else { waiting.append(c) }
        }
        return waiting + done
    }

    private static func minute(_ d: Date) -> Double { (d.timeIntervalSince1970 / 60).rounded(.down) }

    private func noteMine(_ key: String, _ at: Date) {
        let k = key.uppercased()
        if at > (lastMine[k] ?? .distantPast) { lastMine[k] = at }
    }

    private func answeredIds() -> Set<String> { Set(mentions.filter { answered($0) }.map(\.id)) }

    private func settle(_ was: Set<String>) {
        let now = mentions.filter { !read.contains($0.id) && !was.contains($0.id) && answered($0) }.map(\.id)
        if !now.isEmpty { read.formUnion(now) }
    }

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
            let was = answeredIds()
            var fresh: [PulseMention] = []
            var spoke: [(key: String, at: Date)] = []
            var others: [(key: String, who: String, at: Date)] = []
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
                    if e.kind.contains("comment"), !e.kind.hasPrefix("pr."), !name.isEmpty, e.who == name {
                        spoke.append((key: e.key, at: e.at))
                        continue
                    }
                    guard e.kind.contains("comment"), !e.kind.hasPrefix("pr."), e.who != name else { continue }
                    guard PulseInboxText.names(e.body, handle) else {
                        let id = PulseInboxText.mid(e.key, e.at, e.who)
                        if !checked.contains(id) { others.append((key: e.key, who: e.who, at: e.at)) }
                        continue
                    }
                    fresh.append(PulseMention(id: PulseInboxText.mid(e.key, e.at, e.who), key: e.key, title: titles[e.key] ?? "",
                                              who: e.who, text: e.body, at: e.at))
                }
            }
            if created.count > 200 { created = Dictionary(uniqueKeysWithValues: created.sorted { $0.key > $1.key }.prefix(200).map { ($0.key, $0.value) }) }
            merge(fresh)
            for s in spoke { noteMine(s.key, s.at) }
            let unsure = spoke.filter { s in
                mentions.contains { m in
                    m.key.uppercased() == s.key.uppercased() && PulseInbox.minute(m.at) == PulseInbox.minute(s.at)
                        && !replied.contains(m.id)
                }
            }.map { $0.key }
            settle(was)
            let firstLook = UserDefaults.standard.object(forKey: "moo.pulse.told") == nil
            tell(fresh)
            await scanTickets()
            let maybe = others.filter { lastMine[$0.key.uppercased()] != nil }
            for o in others { checked.insert(PulseInboxText.mid(o.key, o.at, o.who)) }
            if checked.count > 400 { checked.removeAll() }
            await fillThreads(fresh.map(\.key) + unsure + maybe.map(\.key))
            settle(was)
            if !firstLook {
                let backs = maybe.compactMap { o in
                    mentions.first { $0.reply == true && $0.key.uppercased() == o.key.uppercased() && $0.who == o.who
                        && PulseInbox.minute($0.at) == PulseInbox.minute(o.at) }
                }
                tell(backs)
            }
            if !UserDefaults.standard.bool(forKey: "pulse.replies072") {
                UserDefaults.standard.set(true, forKey: "pulse.replies072")
                let recent = lastMine.filter { !$0.key.hasPrefix("TK-") && Date().timeIntervalSince($0.value) < 14 * 86400 }
                    .sorted { $0.value > $1.value }.prefix(8).map(\.key)
                for k in recent { _ = try? await thread(k, ticket: false, force: true) }
            }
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
            c.title = m.who + (m.reply == true ? " replied" : "") + " · " + m.key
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
                if m.reply == true { old.reply = true }
                byId[m.id] = old
            } else {
                byId[m.id] = m
            }
        }
        mentions = byId.values.sorted { $0.at > $1.at }
        for m in mentions.prefix(20) where !read.contains(m.id) {
            Attention.check("pulse",m.id,m.at,m.text)
        }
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
        PulseTickets.shared.take(list)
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

    private func absorb(_ t: PulseThread, seen: Bool = false) {
        let was = answeredIds()
        let known = Set(mentions.map(\.id))
        threads[t.key] = t
        if !t.title.isEmpty { titles[t.key] = t.title }
        if name.isEmpty, let mine = t.notes.first(where: \.mine) { name = mine.who }
        let me = name
        func isMine(_ n: PulseNote) -> Bool { n.mine || (!me.isEmpty && n.who == me) }
        func answersMe(_ i: Int) -> Bool {
            let n = t.notes[i]
            guard n.reply, !isMine(n), let j = t.notes[..<i].lastIndex(where: { $0.who != n.who }) else { return false }
            return isMine(t.notes[j])
        }
        func forMe(_ i: Int) -> Bool { PulseInboxText.names(t.notes[i].text, handle) || answersMe(i) }
        var found: [PulseMention] = []
        for (i, n) in t.notes.enumerated() where !isMine(n) && forMe(i) {
            let back = !PulseInboxText.names(n.text, handle)
            found.append(PulseMention(id: n.mid, key: t.key, title: t.title, who: n.who, text: n.text, at: n.at ?? Date(), ticket: t.ticket,
                                      reply: back ? true : nil))
        }
        merge(found)
        if seen { for m in found where !known.contains(m.id) { read.insert(m.id) } }
        if let lastWord = t.notes.lastIndex(where: isMine) {
            for i in 0..<lastWord where !isMine(t.notes[i]) && forMe(i) { replied.insert(t.notes[i].mid) }
        }
        for n in t.notes where isMine(n) {
            if let a = n.at { noteMine(t.key, a) }
        }
        if !t.title.isEmpty, mentions.contains(where: { $0.key == t.key && $0.title != t.title }) {
            mentions = mentions.map { m in
                var m = m
                if m.key == t.key { m.title = t.title }
                return m
            }
        }
        settle(was)
    }

    func thread(_ key: String, ticket: Bool, force: Bool = false, full: Bool = false) async throws -> PulseThread {
        let k = key.uppercased()
        let whole = full && !ticket
        if !force, let t = threads[k], Date().timeIntervalSince(t.at) < 60, t.full || !whole { return t }
        if handle.isEmpty { try? await whoAmI() }
        let c = PulseClient.shared
        let args: [String: Any] = whole ? ["key": k, "detail": "full"] : ["key": k]
        let text = try await c.call(ticket ? "pulse_get_ticket" : "pulse_get_item_context", args)
        var t = ticket ? PulseInboxText.ticket(text, key: k, me: name) : PulseInboxText.item(text, key: k)
        t.full = whole
        absorb(t, seen: whole)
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

    func markRead(all ids: [String]) {
        let new = ids.filter { !read.contains($0) }
        guard !new.isEmpty else { return }
        read.formUnion(new)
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
        let was = answeredIds()
        if let m = to.mention {
            replied.insert(m)
            read.insert(m)
        }
        noteMine(to.key, Date())
        settle(was)
        save()
        _ = try? await thread(to.key, ticket: to.ticket, force: true)
    }

    func newKey() {
        handle = ""
        name = ""
        people = [:]
        projects = []
        PulseTickets.shared.forget()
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
        lastMine = [:]
        at = nil
        PulseTickets.shared.forget()
        UserDefaults.standard.removeObject(forKey: "pulse.inbox")
    }
}
