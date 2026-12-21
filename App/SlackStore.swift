import LocalAuthentication
import SwiftUI
import WebKit

@MainActor
final class SlackStore: ObservableObject {
    static let shared = SlackStore()

    @Published private(set) var hasKey = false
    @Published private(set) var setupLine = ""
    @Published private(set) var liveOn = false
    @Published private(set) var hiddenCount = 0

    private var me = ""
    private var team = ""
    private var users: [String: SlackUser] = [:]
    private var byHandle: [String: String] = [:]
    private var usersAt = Date.distantPast
    private var chats: [String: SlackChat] = [:]
    private var msgs: [String: [SlackMsg]] = [:]
    var recapText: String {
        msgs.filter { !hidden.contains($0.key) }.flatMap { $0.value }.filter { $0.user != me }
            .sorted { $0.ts > $1.ts }.prefix(30).map { String($0.text.prefix(200)) }.joined(separator:"\n")
    }
    private var more: [String: Bool] = [:]
    private var loading = Set<String>()
    private var dirty = Set<String>()
    private var hidden = Set<String>()
    private var seenReplies = Set<String>()
    private var threadSeen: [String: Int] = [:]
    private var openId: String?
    private var openThread: (id: String, ts: String)?
    private var threadMsgs: [SlackMsg] = []
    private var threadLoading = false
    private var lastSync = Date.distantPast
    private var syncing = false
    private var active = false
    private var problemLine = ""
    private var timer: Timer?
    private let live = SlackLive()
    private var teamId = ""
    private var rosterSent = false
    private var noMark = Set<String>()
    private var look: SlackLook?
    private var bgLook = false
    private var archived = Set((UserDefaults.standard.stringArray(forKey: "slack.archived")) ?? [])
    private var lines: [String: [SlackMsg]] = [:]
    private var linesDirty = Set<String>()
    private var parents: [String: SlackMsg] = [:]
    private var fetchingParent = Set<String>()
    private var linesSeen: [String: Double] = [:]
    private var threadsAt: Double?
    private var searchOff = false
    private var freshing = false
    private var freshAgain = false
    private var freshAt = Date.distantPast
    private var ticks = 0

    private struct Saved: Codable {
        var me: String
        var team: String
        var users: [String: SlackUser]
        var usersAt: Date
        var chats: [String: SlackChat]
        var hidden: [String]
        var threadSeen: [String: Int]?
        var teamId: String?
        var parents: [String: SlackMsg]?
        var linesSeen: [String: Double]?
        var threadsAt: Double?
    }

    private static let palette = ["#D9480F", "#1971C2", "#2B8A3E", "#AE3EC9", "#E67700", "#0C8599", "#C2255C",
                                  "#5F3DC4", "#5C940D", "#364FC7"]
    private static let token = try! NSRegularExpression(pattern: "<([^<>]+)>")
    private static let mention = try! NSRegularExpression(pattern: "<@([UW][A-Z0-9]+)")
    private static let quiet: Set<String> = ["channel_join", "channel_leave", "group_join", "group_leave",
                                             "bot_add", "bot_remove"]

    private init() {
        live.onEvent = { [weak self] e in self?.event(e) }
        live.onState = { [weak self] on in
            guard let self = self, self.liveOn != on else { return }
            self.liveOn = on
            self.line()
            self.pushList()
            if on { Task { await self.fresh() } }
        }
    }

    static func shown(_ m: SlackMsg) -> Bool { !quiet.contains(m.sub ?? "") && m.hasBody }

    func start() {
        active = true
        hasKey = SlackKey.ready
        guard hasKey else { pushList(); return }
        if chats.isEmpty { loadSaved() }
        pushList()
        if SlackKey.live != nil { live.start() }
        timer?.invalidate()
        timer = Timer.scheduledTimer(withTimeInterval: 20, repeats: true) { _ in
            Task { @MainActor in SlackStore.shared.tick() }
        }
        if chats.isEmpty || me.isEmpty || Date().timeIntervalSince(lastSync) > 900 {
            Task { await fresh(); await sync() }
        } else if Date().timeIntervalSince(freshAt) > 8 {
            Task { await fresh() }
        }
    }

    func stop() {
        active = false
        timer?.invalidate()
        timer = nil
        live.stop()
        save()
    }

    private func tick() {
        flush()
        ticks += 1
        if let id = openId, !liveOn || ticks % 3 == 0 { Task { await loadChat(id, quiet: true) } }
        let age = Date().timeIntervalSince(lastSync)
        if age > (liveOn ? 1800 : 900) {
            Task { await sync() }
        } else if Date().timeIntervalSince(freshAt) > (liveOn ? 90 : 40) {
            Task { await fresh(open: false) }
        }
    }

    func sync() async {
        guard SlackKey.ready, !syncing else { return }
        syncing = true
        defer { syncing = false }
        do {
            if me.isEmpty || teamId.isEmpty {
                let a = try await SlackAPI.call("auth.test")
                me = (a["user_id"] as? String) ?? ""
                team = (a["team"] as? String) ?? ""
                teamId = (a["team_id"] as? String) ?? ""
            }
            if users.isEmpty || Date().timeIntervalSince(usersAt) > 86400 { try await loadUsers() }
            try await relist()
            problemLine = ""
            line()
            pushList()
            var n = 0
            for id in newestFirst() {
                guard active || (bgLook && n < 10), SlackKey.ready else { break }
                await peek(id)
                n += 1
                if n % 4 == 0 { pushList() }
            }
            if active { await catchUpThreads() }
            lastSync = Date()
            pushList()
            save()
        } catch {
            problemLine = SlackError.line(error)
            line()
            pushList()
        }
    }

    private func relist() async throws {
        let list = try await loadConversations()
        var next: [String: SlackChat] = [:]
        for var c in list {
            if let old = chats[c.id] {
                c.lastRead = old.lastRead; c.latest = old.latest; c.preview = old.preview; c.who = old.who
                c.unread = old.unread; c.members = c.members ?? old.members
            }
            next[c.id] = c
        }
        chats = next
    }

    private func newestFirst() -> [String] {
        let rank: (SlackChat) -> Int = { $0.kind == "im" ? 0 : $0.kind == "mpim" ? 1 : 2 }
        return chats.values.filter { !hidden.contains($0.id) }.sorted {
            let a = Double($0.latest ?? "") ?? 0, b = Double($1.latest ?? "") ?? 0
            return a != b ? a > b : rank($0) < rank($1)
        }.map { $0.id }
    }

    private func fresh(open: Bool = true) async {
        guard SlackKey.ready, active, !chats.isEmpty, !me.isEmpty else { return }
        if freshing { freshAgain = true; return }
        freshing = true
        defer { freshing = false }
        var first = true
        repeat {
            freshAgain = false
            freshAt = Date()
            if open || !first, let id = openId { await loadChat(id, quiet: true) }
            first = false
            var ids: [String] = []
            if let found = await newest() {
                if found.contains(where: { chats[$0.ch] == nil && $0.dm }) { try? await relist() }
                for f in found where f.ch != openId && !ids.contains(f.ch) && !hidden.contains(f.ch) {
                    guard let c = chats[f.ch] else { continue }
                    if f.at > (Double(c.latest ?? "") ?? 0) { ids.append(f.ch) }
                }
            } else {
                ids = Array(newestFirst().filter { $0 != openId }.prefix(open ? 12 : 6))
            }
            for c in chats.values where c.id != openId && !hidden.contains(c.id) && !ids.contains(c.id) && rowUnread(c) > 0 {
                ids.append(c.id)
            }
            var n = 0
            for id in ids.prefix(30) {
                guard active, SlackKey.ready else { break }
                await peek(id)
                n += 1
                if n % 3 == 0 { pushList() }
            }
            if active && (open || n > 0) { await catchUpThreads() }
            pushList()
            save()
        } while freshAgain && active
    }

    private func newest() async -> [(ch: String, at: Double, dm: Bool)]? {
        guard !searchOff else { return nil }
        let q = "after:" + Self.day(Date().addingTimeInterval(-2 * 86400))
        do {
            let j = try await SlackAPI.call("search.messages", ["query": q, "sort": "timestamp", "sort_dir": "desc", "count": "100"])
            let matches = ((j["messages"] as? [String: Any])?["matches"] as? [[String: Any]]) ?? []
            return matches.compactMap { x -> (ch: String, at: Double, dm: Bool)? in
                guard let at = (x["ts"] as? String).flatMap(Double.init), let c = x["channel"] as? [String: Any],
                      let ch = c["id"] as? String else { return nil }
                return (ch: ch, at: at, dm: c["is_im"] as? Bool == true || c["is_mpim"] as? Bool == true)
            }
        } catch {
            if Self.refused(error) { searchOff = true; line() }
            return nil
        }
    }

    private static func refused(_ error: Error) -> Bool {
        guard let e = error as? SlackError, case .slack(let code) = e else { return false }
        let head = code.split(separator: ":").first.map(String.init) ?? code
        return ["missing_scope", "not_allowed_token_type", "no_permission"].contains(head)
    }

    private static func day(_ d: Date) -> String {
        let f = DateFormatter()
        f.calendar = Calendar(identifier: .gregorian)
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd"
        return f.string(from: d)
    }

    private func loadUsers() async throws {
        var all: [String: SlackUser] = [:]
        var cursor = ""
        for _ in 0..<25 {
            var p = ["limit": "200"]
            if !cursor.isEmpty { p["cursor"] = cursor }
            let j = try await SlackAPI.call("users.list", p)
            for u in (j["members"] as? [[String: Any]]) ?? [] {
                guard let id = u["id"] as? String else { continue }
                let prof = (u["profile"] as? [String: Any]) ?? [:]
                let real = [prof["real_name"], u["real_name"], prof["display_name"], u["name"]]
                    .compactMap { $0 as? String }.first { !$0.isEmpty } ?? "Someone"
                let disp = (prof["display_name"] as? String) ?? ""
                let short = disp.isEmpty ? (real.split(separator: " ").first.map(String.init) ?? real) : disp
                all[id] = SlackUser(id: id, name: real, short: short, handle: (u["name"] as? String) ?? "",
                                    pic: prof["image_72"] as? String, bot: (u["is_bot"] as? Bool) ?? false,
                                    gone: (u["deleted"] as? Bool) ?? false)
            }
            cursor = SlackAPI.cursor(j)
            if cursor.isEmpty { break }
        }
        users = all
        usersAt = Date()
        rosterSent = false
        reindex()
    }

    private func loadConversations() async throws -> [SlackChat] {
        var out: [SlackChat] = []
        var cursor = ""
        for _ in 0..<25 {
            var p = ["types": "public_channel,private_channel,mpim,im", "exclude_archived": "true", "limit": "200"]
            if !cursor.isEmpty { p["cursor"] = cursor }
            let j = try await SlackAPI.call("users.conversations", p)
            for c in (j["channels"] as? [[String: Any]]) ?? [] {
                guard let id = c["id"] as? String, c["is_user_deleted"] as? Bool != true else { continue }
                let im = c["is_im"] as? Bool == true, mpim = c["is_mpim"] as? Bool == true
                let kind = im ? "im" : mpim ? "mpim" : (c["is_private"] as? Bool == true ? "group" : "channel")
                out.append(SlackChat(id: id, kind: kind, name: (c["name"] as? String) ?? "", user: c["user"] as? String,
                                     lastRead: nil, latest: nil, preview: nil, who: nil, unread: 0,
                                     members: c["num_members"] as? Int))
            }
            cursor = SlackAPI.cursor(j)
            if cursor.isEmpty { break }
        }
        return out
    }

    private func peek(_ id: String) async {
        guard chats[id] != nil else { return }
        do {
            let info = try await SlackAPI.call("conversations.info", ["channel": id, "include_num_members": "true"])
            let ch = (info["channel"] as? [String: Any]) ?? [:]
            let h = try await SlackAPI.call("conversations.history", ["channel": id, "limit": "15"])
            let raws = (h["messages"] as? [[String: Any]]) ?? []
            let list = raws.compactMap { SlackMsg($0, me: me) }.filter { SlackStore.shown($0) }
            guard var c = chats[id] else { return }
            if let r = ch["last_read"] as? String { c.lastRead = r }
            if id != openId, let read = Double(c.lastRead ?? ""), read > 0 {
                linesSeen[id] = max(linesSeen[id] ?? 0, read)
                for x in raws {
                    guard let ts = x["ts"] as? String, let n = x["reply_count"] as? Int, n > 0,
                          let lr = (x["latest_reply"] as? String).flatMap(Double.init), lr <= read else { continue }
                    threadSeen[id + " " + ts] = max(threadSeen[id + " " + ts] ?? 0, n)
                }
            }
            if let n = ch["num_members"] as? Int { c.members = n }
            if let top = list.first, top.at >= (Double(c.latest ?? "") ?? 0) {
                c.latest = top.ts; c.preview = previewText(top); c.who = top.note == nil ? top.user : nil
            }
            if id == openId {
                c.unread = 0
            } else if let r = c.lastRead, let read = Double(r) {
                c.unread = list.filter { $0.at > read && $0.user != me && $0.note == nil }.count
            }
            chats[id] = c
            if msgs[id] == nil, SlackCache.load([SlackMsg].self, "m-\(id).json") == nil {
                msgs[id] = Array(list.reversed())
                dirty.insert(id)
            }
        } catch {
            if let e = error as? SlackError, case .slack(let code) = e, code == "channel_not_found" { chats[id] = nil }
        }
    }

    private func loadChat(_ id: String, quiet: Bool) async {
        guard chats[id] != nil else { return }
        if !quiet { loading.insert(id) }
        do {
            let h = try await SlackAPI.call("conversations.history", ["channel": id, "limit": "60"])
            let got = Array(((h["messages"] as? [[String: Any]]) ?? []).compactMap { SlackMsg($0, me: me) }
                .filter { SlackStore.shown($0) }.reversed())
            let oldest = got.first?.at ?? 0
            let keep = (msgs[id] ?? SlackCache.load([SlackMsg].self, "m-\(id).json") ?? []).filter { $0.at < oldest }
            msgs[id] = keep + got
            if keep.isEmpty || more[id] == nil { more[id] = (h["has_more"] as? Bool) ?? false }
            if var c = chats[id], let top = got.last, top.at >= (Double(c.latest ?? "") ?? 0) {
                c.latest = top.ts; c.preview = previewText(top); c.who = top.note == nil ? top.user : nil
                chats[id] = c
            }
            loading.remove(id)
            dirty.insert(id)
            if openId == id { pushChat(id); markRead(id) }
        } catch {
            loading.remove(id)
            if openId == id {
                pushChat(id)
                problem(id, SlackError.line(error), thread: false)
            }
        }
    }

    private func older(_ id: String) async {
        guard let first = msgs[id]?.first?.ts, !loading.contains(id), more[id] != false else { return }
        loading.insert(id)
        do {
            let h = try await SlackAPI.call("conversations.history", ["channel": id, "latest": first, "limit": "60"])
            let got = ((h["messages"] as? [[String: Any]]) ?? []).compactMap { SlackMsg($0, me: me) }.filter { SlackStore.shown($0) }
            var list = msgs[id] ?? []
            let have = Set(list.map { $0.ts })
            list.insert(contentsOf: got.filter { !have.contains($0.ts) }.reversed(), at: 0)
            msgs[id] = list
            more[id] = (h["has_more"] as? Bool) ?? false
            loading.remove(id)
            if openId == id { pushChat(id) }
        } catch {
            loading.remove(id)
            if openId == id { problem(id, SlackError.line(error), thread: false) }
        }
    }

    private func openThreadView(_ id: String, _ ts: String) {
        openThread = (id, ts)
        threadMsgs = []
        if let p = msgs[id]?.first(where: { $0.ts == ts }) { threadSeen[id + " " + ts] = p.replies }
        pushList()
        threadLoading = true
        pushThread()
        Task {
            do {
                let j = try await SlackAPI.call("conversations.replies", ["channel": id, "ts": ts, "limit": "200"])
                let got = ((j["messages"] as? [[String: Any]]) ?? []).compactMap { SlackMsg($0, me: self.me) }
                guard let t = self.openThread, t.id == id, t.ts == ts else { return }
                self.threadMsgs = got.filter { $0.ts == ts || SlackStore.shown($0) }.sorted { $0.at < $1.at }
                self.threadSeen[id + " " + ts] = max(got.count - 1, self.threadSeen[id + " " + ts] ?? 0)
                for m in got { self.seenReplies.insert(m.ts) }
                self.threadLoading = false
                self.pushThread()
            } catch {
                self.threadLoading = false
                self.pushThread()
                self.problem(id, SlackError.line(error), thread: true)
            }
        }
    }

    private func event(_ e: [String: Any]) {
        guard e["type"] as? String == "message", let ch = e["channel"] as? String else { return }
        let sub = e["subtype"] as? String
        if sub == "message_changed", let m = e["message"] as? [String: Any], let msg = SlackMsg(m, me: me) {
            mutate(ch, msg.ts) { $0 = msg }
            return
        }
        if sub == "message_deleted", let ts = e["deleted_ts"] as? String {
            if var list = msgs[ch] { list.removeAll { $0.ts == ts }; msgs[ch] = list; dirty.insert(ch) }
            threadMsgs.removeAll { $0.ts == ts }
            if var l = lines[ch], l.contains(where: { $0.ts == ts }) { l.removeAll { $0.ts == ts }; lines[ch] = l; linesDirty.insert(ch) }
            if openId == ch { pushChat(ch) }
            if openThread?.id == ch { pushThread() }
            return
        }
        if sub == "message_replied" { return }
        guard let m = SlackMsg(e, me: me), SlackStore.shown(m) else { return }
        guard chats[ch] != nil else {
            Task { await sync() }
            return
        }
        if let t = m.thread, t != m.ts {
            addReply(ch, t, m)
            if sub != "thread_broadcast" { return }
        }
        addTop(ch, m)
        if m.user != me && m.note == nil && openId != ch { chats[ch]?.unread += 1 }
        if openId == ch { markRead(ch) }
        pushList()
    }

    private func addTop(_ ch: String, _ m: SlackMsg) {
        var list = msgs[ch] ?? SlackCache.load([SlackMsg].self, "m-\(ch).json") ?? []
        if let i = list.firstIndex(where: { $0.ts == m.ts }) {
            list[i] = m
        } else {
            list.append(m)
            list.sort { $0.at < $1.at }
        }
        msgs[ch] = list
        if var c = chats[ch], m.at >= (Double(c.latest ?? "") ?? 0) {
            c.latest = m.ts; c.preview = previewText(m); c.who = m.note == nil ? m.user : nil
            chats[ch] = c
        }
        dirty.insert(ch)
        if openId == ch { pushChat(ch) }
    }

    private func addReply(_ ch: String, _ parent: String, _ m: SlackMsg) {
        if let t = openThread, t.id == ch, t.ts == parent {
            if let i = threadMsgs.firstIndex(where: { $0.ts == m.ts }) { threadMsgs[i] = m } else {
                threadMsgs.append(m)
                threadMsgs.sort { $0.at < $1.at }
            }
            pushThread()
        }
        addLine(ch, parent, m)
        let counted = seenReplies.insert(m.ts).inserted
        guard counted, var list = msgs[ch] ?? SlackCache.load([SlackMsg].self, "m-\(ch).json"),
              let i = list.firstIndex(where: { $0.ts == parent }) else { return }
        let k = ch + " " + parent
        if threadSeen[k] == nil { threadSeen[k] = list[i].replies }
        list[i].replies += 1
        if let u = m.user, !list[i].replyUsers.contains(u) { list[i].replyUsers.append(u) }
        if m.user == me || (openThread?.id == ch && openThread?.ts == parent) { threadSeen[k] = list[i].replies }
        msgs[ch] = list
        dirty.insert(ch)
        if openId == ch { pushChat(ch) }
        pushList()
    }

    private func mutate(_ id: String, _ ts: String, _ f: (inout SlackMsg) -> Void) {
        if var list = msgs[id], let i = list.firstIndex(where: { $0.ts == ts }) {
            f(&list[i])
            msgs[id] = list
            dirty.insert(id)
            if openId == id { pushChat(id) }
        }
        if let t = openThread, t.id == id, let i = threadMsgs.firstIndex(where: { $0.ts == ts }) {
            f(&threadMsgs[i])
            pushThread()
        }
        var l = linesOf(id)
        if let i = l.firstIndex(where: { $0.ts == ts }) {
            f(&l[i])
            lines[id] = l
            linesDirty.insert(id)
            if openId == id { pushChat(id) }
        }
    }

    private func linesOf(_ ch: String) -> [SlackMsg] {
        if let l = lines[ch] { return l }
        let l = SlackCache.load([SlackMsg].self, "t-\(ch).json") ?? []
        if UIApplication.shared.isProtectedDataAvailable { lines[ch] = l }
        return l
    }

    private func addLine(_ ch: String, _ parent: String, _ m: SlackMsg) {
        guard chats[ch] != nil, SlackStore.shown(m) else { return }
        var l = linesOf(ch)
        if let i = l.firstIndex(where: { $0.ts == m.ts }) {
            l[i] = m
        } else {
            l.append(m)
            l.sort { $0.at < $1.at }
            if l.count > 100 { l.removeFirst(l.count - 100) }
        }
        lines[ch] = l
        linesDirty.insert(ch)
        let k = ch + " " + parent
        if let p = msgs[ch]?.first(where: { $0.ts == parent }) {
            parents[k] = p
        } else if parents[k] == nil {
            Task { await fetchParent(ch, parent) }
        }
        if var c = chats[ch], m.at >= (Double(c.latest ?? "") ?? 0) {
            c.latest = m.ts; c.preview = "\u{21B3} " + previewText(m); c.who = m.user
            chats[ch] = c
        }
        if openId == ch {
            linesSeen[ch] = max(linesSeen[ch] ?? 0, m.at)
            pushChat(ch)
        }
        pushList()
    }

    private func fetchParent(_ ch: String, _ ts: String) async {
        let k = ch + " " + ts
        guard parents[k] == nil, !fetchingParent.contains(k) else { return }
        fetchingParent.insert(k)
        defer { fetchingParent.remove(k) }
        guard let j = try? await SlackAPI.call("conversations.replies", ["channel": ch, "ts": ts, "limit": "1"]),
              let raw = (j["messages"] as? [[String: Any]])?.first, let p = SlackMsg(raw, me: me), p.ts == ts else { return }
        parents[k] = p
        if openId == ch { pushChat(ch) }
    }

    private func lineUnread(_ ch: String) -> Int {
        let seen = linesSeen[ch] ?? 0
        return linesOf(ch).filter { $0.user != me && $0.at > seen }.count
    }

    private func rowUnread(_ c: SlackChat) -> Int {
        c.unread + max(threadUnread(c.id), lineUnread(c.id))
    }

    private func catchUpThreads() async {
        guard SlackKey.ready, !searchOff else { return }
        let now = Date().timeIntervalSince1970
        let first = threadsAt == nil
        let since = threadsAt ?? (now - 2 * 86400)
        let q = "is:thread after:" + Self.day(Date(timeIntervalSince1970: since - 86400))
        let j: [String: Any]
        do {
            j = try await SlackAPI.call("search.messages", ["query": q, "sort": "timestamp", "sort_dir": "desc", "count": "100"])
        } catch {
            if Self.refused(error) {
                searchOff = true
                line()
            }
            return
        }
        let matches = ((j["messages"] as? [String: Any])?["matches"] as? [[String: Any]]) ?? []
        var picks: [(ch: String, ts: String)] = []
        for x in matches {
            guard let ts = x["ts"] as? String, (Double(ts) ?? 0) > since,
                  let ch = (x["channel"] as? [String: Any])?["id"] as? String, chats[ch] != nil, !hidden.contains(ch)
            else { continue }
            let link = (x["permalink"] as? String).flatMap { URLComponents(string: $0) }
            let t = (x["thread_ts"] as? String) ?? link?.queryItems?.first(where: { $0.name == "thread_ts" })?.value ?? ts
            if picks.contains(where: { $0.ch == ch && $0.ts == t }) { continue }
            picks.append((ch, t))
            if picks.count >= 15 { break }
        }
        var done = Set<String>()
        for (ch, t) in picks {
            guard let r = try? await SlackAPI.call("conversations.replies", ["channel": ch, "ts": t, "limit": "200"]) else { continue }
            let all = ((r["messages"] as? [[String: Any]]) ?? []).compactMap { SlackMsg($0, me: me) }
            guard let p = all.first, !done.contains(ch + " " + p.ts) else { continue }
            done.insert(ch + " " + p.ts)
            parents[ch + " " + p.ts] = p
            mutate(ch, p.ts) { $0.replies = p.replies; $0.replyUsers = p.replyUsers }
            for m in all.dropFirst() where m.at > since && m.thread == p.ts { addLine(ch, p.ts, m) }
        }
        if first { for c in chats.keys { if let last = linesOf(c).last?.at { linesSeen[c] = last } } }
        threadsAt = now - 120
        pushList()
    }

    private func send(_ id: String, _ text: String, thread: String?, broadcast: Bool, mentions: [(String, String)], tag: String) async {
        var p = ["channel": id, "text": slackText(text, mentions)]
        if let t = thread {
            p["thread_ts"] = t
            if broadcast { p["reply_broadcast"] = "true" }
        }
        do {
            let j = try await SlackAPI.call("chat.postMessage", p)
            if let raw = j["message"] as? [String: Any], let m = SlackMsg(raw, me: me) {
                if let t = thread {
                    addReply(id, t, m)
                    if broadcast { addTop(id, m) }
                } else {
                    addTop(id, m)
                }
                pushList()
            }
            js("window.MooSlack && window.MooSlack.sent(\(json(["tag": tag, "ok": true] as [String: Any])))")
        } catch {
            js("window.MooSlack && window.MooSlack.sent(\(json(["tag": tag, "ok": false, "why": SlackError.line(error)] as [String: Any])))")
        }
    }

    private func react(_ id: String, _ ts: String, _ name: String) async {
        let found = msgs[id]?.first(where: { $0.ts == ts }) ?? threadMsgs.first(where: { $0.ts == ts })
        let mine = found?.reacts.first(where: { $0.name == name })?.mine ?? false
        do {
            _ = try await SlackAPI.call(mine ? "reactions.remove" : "reactions.add", ["channel": id, "timestamp": ts, "name": name])
            mutate(id, ts) { m in
                if let i = m.reacts.firstIndex(where: { $0.name == name }) {
                    m.reacts[i].count += mine ? -1 : 1
                    m.reacts[i].mine = !mine
                    if m.reacts[i].count <= 0 { m.reacts.remove(at: i) }
                } else if !mine {
                    m.reacts.append(SlackReact(name: name, count: 1, mine: true))
                }
            }
        } catch {
            problem(id, SlackError.line(error), thread: openThread != nil)
        }
    }

    private func markRead(_ ch: String) {
        guard !noMark.contains(ch), var c = chats[ch], let latest = msgs[ch]?.last?.ts ?? c.latest else { return }
        if c.unread == 0, (Double(c.lastRead ?? "") ?? 0) >= (Double(latest) ?? 0) { return }
        c.unread = 0
        c.lastRead = latest
        chats[ch] = c
        pushList()
        Task {
            if (try? await SlackAPI.call("conversations.mark", ["channel": ch, "ts": latest])) == nil {
                try? await Task.sleep(nanoseconds: 4_000_000_000)
                _ = try? await SlackAPI.call("conversations.mark", ["channel": ch, "ts": latest])
            }
        }
    }

    private func hide(_ id: String) {
        hidden.insert(id)
        hiddenCount = hidden.count
        if openId == id { openId = nil; js("window.MooSlack && window.MooSlack.close()") }
        save()
        pushList()
    }

    func unhideAll() {
        hidden.removeAll()
        hiddenCount = 0
        save()
        pushList()
        Task { await sync() }
    }

    private func ments(_ v: Any?) -> [(String, String)] {
        guard let list = v as? [[String: Any]] else { return [] }
        return list.prefix(50).compactMap { o -> (String, String)? in
            guard let n = o["n"] as? String, !n.isEmpty, n.count <= 80, let u = o["u"] as? String,
                  u.range(of: "^[UW][A-Z0-9]{2,20}$", options: .regularExpression) != nil else { return nil }
            return (n, u)
        }
    }

    private func slackText(_ text: String, _ mentions: [(String, String)]) -> String {
        func esc(_ x: String) -> String {
            x.replacingOccurrences(of: "&", with: "&amp;").replacingOccurrences(of: "<", with: "&lt;").replacingOccurrences(of: ">", with: "&gt;")
        }
        var t = esc(text)
        for (n, u) in mentions.sorted(by: { $0.0.count > $1.0.count }) {
            t = t.replacingOccurrences(of: "@" + esc(n), with: "<@" + u + ">")
        }
        return t
    }

    private func toast(_ text: String) {
        js("window.MooSlack && window.MooSlack.toast && window.MooSlack.toast(\(json(["text": text] as [String: Any])))")
    }

    private func profile(_ u: String) async {
        do {
            let j = try await SlackAPI.call("users.info", ["user": u])
            guard let d = j["user"] as? [String: Any] else { throw SlackError.shape }
            let prof = (d["profile"] as? [String: Any]) ?? [:]
            func str(_ k: String) -> String { ((prof[k] as? String) ?? "").trimmingCharacters(in: .whitespacesAndNewlines) }
            let names = [str("real_name"), (d["real_name"] as? String) ?? "", str("display_name"), (d["name"] as? String) ?? ""]
            var o: [String: Any] = ["u": u, "name": names.first { !$0.isEmpty } ?? "Someone", "display": str("display_name"),
                                    "title": str("title"), "status": str("status_text"), "emoji": str("status_emoji"),
                                    "pronouns": str("pronouns"), "phone": str("phone"), "email": str("email"),
                                    "tz": (d["tz_label"] as? String) ?? "", "bot": (d["is_bot"] as? Bool) ?? false,
                                    "gone": (d["deleted"] as? Bool) ?? false, "me": u == me, "color": color(u)]
            if let off = (d["tz_offset"] as? NSNumber)?.intValue { o["off"] = off }
            let big = [prof["image_1024"], prof["image_512"], prof["image_192"], prof["image_72"]].compactMap { $0 as? String }.first
            if let a = SlackImages.url(big) { o["pic"] = a }
            if let c = chats.values.first(where: { $0.kind == "im" && $0.user == u }) { o["dm"] = c.id }
            js("window.MooSlack && window.MooSlack.profile(\(json(o)))")
        } catch {
            js("window.MooSlack && window.MooSlack.profile(\(json(["u": u, "fail": SlackError.line(error)] as [String: Any])))")
        }
    }

    private func openDM(_ u: String) async {
        let go: (String) -> Void = { id in
            self.js("window.MooSlack && window.MooSlack.go(\(self.json(["id": id] as [String: Any])))")
        }
        if let c = chats.values.first(where: { $0.kind == "im" && $0.user == u }) {
            if hidden.remove(c.id) != nil { hiddenCount = hidden.count; save() }
            pushList()
            go(c.id)
            return
        }
        do {
            let j = try await SlackAPI.call("conversations.open", ["users": u, "return_im": "true"])
            guard let ch = j["channel"] as? [String: Any], let id = ch["id"] as? String else { throw SlackError.shape }
            if chats[id] == nil {
                chats[id] = SlackChat(id: id, kind: "im", name: "", user: u, lastRead: nil, latest: nil, preview: nil, who: nil,
                                      unread: 0, members: nil)
            }
            pushList()
            go(id)
            save()
        } catch {
            toast("Couldn't open the chat: " + SlackError.line(error))
        }
    }

    private func info(_ id: String) async {
        guard let c = chats[id] else { return }
        let t = title(c)
        var o: [String: Any] = ["id": id, "kind": c.kind, "name": t, "color": color(id), "initials": initials(t)]
        if let n = c.members { o["count"] = n }
        do {
            let i = try await SlackAPI.call("conversations.info", ["channel": id, "include_num_members": "true"])
            let ch = (i["channel"] as? [String: Any]) ?? [:]
            o["topic"] = ((ch["topic"] as? [String: Any])?["value"] as? String) ?? ""
            o["purpose"] = ((ch["purpose"] as? [String: Any])?["value"] as? String) ?? ""
            if let n = (ch["num_members"] as? NSNumber)?.intValue { o["count"] = n }
            if let at = (ch["created"] as? NSNumber)?.doubleValue { o["created"] = at * 1000 }
            var ids: [String] = []
            var cursor = ""
            for _ in 0..<3 {
                var q = ["channel": id, "limit": "200"]
                if !cursor.isEmpty { q["cursor"] = cursor }
                let m = try await SlackAPI.call("conversations.members", q)
                ids += (m["members"] as? [String]) ?? []
                cursor = SlackAPI.cursor(m)
                if cursor.isEmpty { break }
            }
            var ppl: [String: Any] = [:]
            for u in ids {
                guard let x = users[u] else { continue }
                var q: [String: Any] = ["n": x.short, "f": x.name, "c": color(u)]
                if let a = SlackImages.url(x.pic) { q["a"] = a }
                ppl[u] = q
            }
            o["members"] = ids.filter { users[$0] != nil }
            o["people"] = ppl
            o["more"] = !cursor.isEmpty
        } catch {
            o["fail"] = SlackError.line(error)
        }
        js("window.MooSlack && window.MooSlack.info(\(json(o)))")
    }

    private func found(_ id: String, _ ts: String) -> SlackMsg? {
        msgs[id]?.first(where: { $0.ts == ts }) ?? threadMsgs.first(where: { $0.ts == ts }) ?? linesOf(id).first(where: { $0.ts == ts })
    }

    private func edit(_ id: String, _ ts: String, _ text: String, _ mentions: [(String, String)]) async {
        guard let m = found(id, ts), m.user == me else { return }
        let body = slackText(text, mentions)
        do {
            let j = try await SlackAPI.call("chat.update", ["channel": id, "ts": ts, "text": body])
            let now = (j["text"] as? String) ?? body
            mutate(id, ts) { $0.text = now; $0.edited = true }
            if var c = chats[id], c.latest == ts, var after = found(id, ts) {
                after.text = now
                c.preview = previewText(after)
                chats[id] = c
                pushList()
            }
        } catch {
            problem(id, SlackError.line(error), thread: openThread != nil)
        }
    }

    private func delete(_ id: String, _ ts: String) async {
        guard let m = found(id, ts), m.user == me else { return }
        do {
            _ = try await SlackAPI.call("chat.delete", ["channel": id, "ts": ts])
            if var list = msgs[id] {
                list.removeAll { $0.ts == ts }
                if let t = m.thread, t != ts, let i = list.firstIndex(where: { $0.ts == t }) { list[i].replies = max(0, list[i].replies - 1) }
                msgs[id] = list
                dirty.insert(id)
            }
            threadMsgs.removeAll { $0.ts == ts }
            if openId == id { pushChat(id) }
            if openThread?.id == id { pushThread() }
        } catch {
            problem(id, SlackError.line(error), thread: openThread != nil)
        }
    }

    private func link(_ id: String, _ ts: String) async {
        do {
            let j = try await SlackAPI.call("chat.getPermalink", ["channel": id, "message_ts": ts])
            guard let u = j["permalink"] as? String, u.hasPrefix("https://") else { throw SlackError.shape }
            UIPasteboard.general.string = u
            toast("Link copied")
        } catch {
            toast("Couldn't get the link: " + SlackError.line(error))
        }
    }

    private func markUnread(_ id: String, _ ts: String) {
        guard var c = chats[id], let list = msgs[id], let i = list.firstIndex(where: { $0.ts == ts }) else { return }
        let before = i > 0 ? list[i - 1].ts : String(format: "%.6f", max(0, list[i].at - 0.000001))
        c.lastRead = before
        c.unread = max(1, list[i...].filter { $0.user != me }.count)
        chats[id] = c
        noMark.insert(id)
        if openId == id { openId = nil; openThread = nil }
        pushList()
        js("window.MooSlack && window.MooSlack.close()")
        Task { _ = try? await SlackAPI.call("conversations.mark", ["channel": id, "ts": before]) }
    }

    private func picture(_ raw: String, save: Bool) async {
        guard let d = await SlackImages.data(raw) else { toast("Couldn't get the picture"); return }
        if save {
            SlackUI.save(d) { [weak self] ok in
                self?.toast(ok ? "Saved to Photos" : "Photos didn't let Kosmos add it (Settings › Kosmos › Photos)")
            }
        } else if let img = UIImage(data: d) {
            SlackUI.share([img])
        }
    }

    private func openFile(_ raw: String, name: String) async {
        guard let u = URL(string: raw) else { return }
        toast("Opening…")
        do {
            let f = try await SlackFiles.download(u, name: name)
            let l = SlackLook(f)
            look = l
            SlackUI.look(l)
        } catch {
            toast("Couldn't open it: " + SlackError.line(error))
        }
    }

    private func openInSlack(user: String?, chat: String?) {
        guard teamId.range(of: "^[TE][A-Z0-9]{2,20}$", options: .regularExpression) != nil else { return }
        var s = "slack://open?team=" + teamId
        if let u = user { s = "slack://user?team=\(teamId)&id=\(u)" }
        else if let c = chat, chats[c] != nil { s = "slack://channel?team=\(teamId)&id=\(c)" }
        if let url = URL(string: s) { UIApplication.shared.open(url) }
    }

    private func upload(_ id: String, _ files: [(String, Data)], text: String, mentions: [(String, String)], thread: String?, tag: String) async {
        do {
            var done: [[String: String]] = []
            for (name, data) in files {
                let g = try await SlackAPI.call("files.getUploadURLExternal", ["filename": name, "length": String(data.count)])
                guard let up = g["upload_url"] as? String, let fid = g["file_id"] as? String,
                      let u = URL(string: up), SlackGuard.slackHost(u) else { throw SlackError.host }
                var r = URLRequest(url: u)
                r.httpMethod = "POST"
                r.setValue("application/octet-stream", forHTTPHeaderField: "Content-Type")
                let (_, resp) = try await SlackAPI.session.upload(for: r, from: data)
                guard let http = resp as? HTTPURLResponse else { throw SlackError.shape }
                guard http.statusCode == 200 else { throw SlackError.http(http.statusCode) }
                done.append(["id": fid, "title": name])
            }
            var q = ["files": json(done), "channel_id": id]
            if let t = thread { q["thread_ts"] = t }
            if !text.isEmpty { q["initial_comment"] = slackText(text, mentions) }
            _ = try await SlackAPI.call("files.completeUploadExternal", q)
            try? await Task.sleep(nanoseconds: 1_500_000_000)
            if let t = thread { await reloadThread(id, t) }
            await loadChat(id, quiet: true)
            js("window.MooSlack && window.MooSlack.sent(\(json(["tag": tag, "ok": true] as [String: Any])))")
        } catch {
            js("window.MooSlack && window.MooSlack.sent(\(json(["tag": tag, "ok": false, "why": SlackError.line(error)] as [String: Any])))")
        }
    }

    private func reloadThread(_ id: String, _ ts: String) async {
        guard let j = try? await SlackAPI.call("conversations.replies", ["channel": id, "ts": ts, "limit": "200"]) else { return }
        let got = ((j["messages"] as? [[String: Any]]) ?? []).compactMap { SlackMsg($0, me: me) }
        guard let t = openThread, t.id == id, t.ts == ts else { return }
        threadMsgs = got.filter { $0.ts == ts || SlackStore.shown($0) }.sorted { $0.at < $1.at }
        for m in got { seenReplies.insert(m.ts) }
        threadSeen[id + " " + ts] = max(got.count - 1, threadSeen[id + " " + ts] ?? 0)
        pushThread()
        if let parent = got.first(where: { $0.ts == ts }) {
            mutate(id, ts) { $0.replies = parent.replies; $0.replyUsers = parent.replyUsers }
        }
        pushList()
    }

    private func pushRoster() {
        var list: [[String: Any]] = []
        for u in users.values where !u.bot && u.gone != true && u.id != "USLACKBOT" {
            var o: [String: Any] = ["id": u.id, "n": u.short, "f": u.name, "c": color(u.id)]
            if let a = SlackImages.url(u.pic) { o["a"] = a }
            list.append(o)
            if list.count >= 4000 { break }
        }
        rosterSent = true
        js("window.MooSlack && window.MooSlack.roster && window.MooSlack.roster(\(json(list)))")
    }

    func handle(_ p: [String: Any]) {
        let act = (p["act"] as? String) ?? ""
        let id = (p["id"] as? String) ?? ""
        if act == "ready" { rosterSent = false; pushList(); return }
        if act == "close" { openId = nil; openThread = nil; return }
        if act == "archived" {
            archived = Set(((p["ids"] as? [Any]) ?? []).compactMap { $0 as? String })
            UserDefaults.standard.set(Array(archived), forKey: "slack.archived")
            publishGlance()
            return
        }
        if act == "unthread" { let t = openThread; openThread = nil; if let t = t { pushChat(t.id) }; return }
        guard hasKey else { return }
        let uid: (Any?) -> String? = { v in
            guard let s = v as? String, s.range(of: "^[UW][A-Z0-9]{2,20}$", options: .regularExpression) != nil else { return nil }
            return s
        }
        switch act {
        case "profile":
            if let u = uid(p["u"]) { Task { await profile(u) } }
            return
        case "dm":
            if let u = uid(p["u"]) { Task { await openDM(u) } }
            return
        case "roster":
            pushRoster()
            return
        case "share", "save":
            if let r = SlackImages.remote(p["src"] as? String) { Task { await picture(r, save: act == "save") } }
            return
        case "file":
            if let r = SlackImages.remote(p["src"] as? String) {
                let name = String(((p["name"] as? String) ?? "file").prefix(200))
                Task { await openFile(r, name: name) }
            }
            return
        case "slackapp":
            openInSlack(user: uid(p["u"]), chat: p["id"] as? String)
            return
        default:
            break
        }
        guard chats[id] != nil else { return }
        let tsOK: (String?) -> String? = { s in
            guard let s = s, s.range(of: "^[0-9]{6,12}\\.[0-9]{1,8}$", options: .regularExpression) != nil else { return nil }
            return s
        }
        switch act {
        case "open":
            openId = id
            openThread = nil
            if let last = linesOf(id).last?.at { linesSeen[id] = max(linesSeen[id] ?? 0, last) }
            noMark.remove(id)
            pushChat(id)
            if !rosterSent { pushRoster() }
            Task { await loadChat(id, quiet: false) }
        case "older":
            Task { await older(id) }
        case "thread":
            if let ts = tsOK(p["ts"] as? String) { openThreadView(id, ts) }
        case "send":
            let text = ((p["text"] as? String) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            guard !text.isEmpty, text.count <= 8000 else { return }
            let thread = tsOK(p["thread"] as? String)
            if p["thread"] != nil && thread == nil { return }
            let tag = String(((p["tag"] as? String) ?? "").prefix(40))
            let ms = ments(p["mentions"])
            Task { await send(id, text, thread: thread, broadcast: (p["broadcast"] as? Bool) ?? false, mentions: ms, tag: tag) }
        case "react":
            if let ts = tsOK(p["ts"] as? String), let n = p["name"] as? String,
               n.range(of: "^[a-z0-9_+:\\-]{1,80}$", options: .regularExpression) != nil {
                Task { await react(id, ts, n) }
            }
        case "hide":
            hide(id)
        case "info":
            Task { await info(id) }
        case "edit":
            let text = ((p["text"] as? String) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            if let ts = tsOK(p["ts"] as? String), !text.isEmpty, text.count <= 8000 {
                let ms = ments(p["mentions"])
                Task { await edit(id, ts, text, ms) }
            }
        case "delete":
            if let ts = tsOK(p["ts"] as? String) { Task { await delete(id, ts) } }
        case "link":
            if let ts = tsOK(p["ts"] as? String) { Task { await link(id, ts) } }
        case "unread":
            if let ts = tsOK(p["ts"] as? String) { markUnread(id, ts) }
        case "upload":
            guard let list = p["files"] as? [[String: Any]], (1...10).contains(list.count) else { return }
            var files: [(String, Data)] = []
            for f in list {
                guard let b = f["b64"] as? String, b.count <= 36_000_000, let d = Data(base64Encoded: b),
                      !d.isEmpty, d.count <= 26_214_400 else { return }
                files.append((SlackFiles.safe((f["name"] as? String) ?? "file"), d))
            }
            let thread = tsOK(p["thread"] as? String)
            if p["thread"] != nil && thread == nil { return }
            let text = ((p["text"] as? String) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            guard text.count <= 8000 else { return }
            let tag = String(((p["tag"] as? String) ?? "").prefix(40))
            let ms = ments(p["mentions"])
            Task { await upload(id, files, text: text, mentions: ms, thread: thread, tag: tag) }
        default:
            break
        }
    }

    private func js(_ s: String) { TabState.shared.web?.evaluateJavaScript(s) }

    private func json(_ o: Any) -> String {
        guard let d = try? JSONSerialization.data(withJSONObject: o), let s = String(data: d, encoding: .utf8) else { return "null" }
        return s
    }

    private func pushList() {
        var rows: [[String: Any]] = []
        if hasKey {
            for c in chats.values where !hidden.contains(c.id) {
                if c.kind == "im", rowUnread(c) > 0, c.who != me, let ts = c.latest, let at = Double(ts) {
                    Attention.check("slack",c.id + ts,Date(timeIntervalSince1970:at),c.preview ?? "")
                }
                let t = title(c)
                var r: [String: Any] = ["id": c.id, "kind": c.kind, "name": t, "unread": rowUnread(c),
                                        "time": (Double(c.latest ?? "") ?? 0) * 1000, "preview": c.preview ?? "",
                                        "initials": initials(t), "color": color(c.id)]
                if let w = c.who {
                    if w == me { r["who"] = "You" } else if c.kind != "im" { r["who"] = users[w]?.short ?? "" }
                }
                if c.kind == "im", let u = c.user.flatMap({ users[$0] }), let a = SlackImages.url(u.pic) { r["pic"] = a }
                rows.append(r)
            }
        }
        let p: [String: Any] = ["on": hasKey, "rows": rows, "live": liveOn]
        js("window.MooSlack && window.MooSlack.list(\(json(p)))")
        publishGlance()
    }

    private func publishGlance() {
        guard SlackKey.ready else { SlackGlance(on: false).publish(); return }
        var g = SlackGlance(on: true)
        var from: [String: Int] = [:]
        for c in chats.values where !hidden.contains(c.id) && !archived.contains(c.id) {
            let n = rowUnread(c)
            guard n > 0 else { continue }
            g.unread += n
            from[title(c), default: 0] += n
        }
        g.from = from
        g.publish()
    }

    func backgroundLook() async {
        guard SlackKey.ready, !active, !bgLook else { return }
        if chats.isEmpty { loadSaved() }
        bgLook = true
        defer { bgLook = false }
        await sync()
    }

    private func pushChat(_ id: String) {
        guard let c = chats[id] else { return }
        if msgs[id] == nil { msgs[id] = SlackCache.load([SlackMsg].self, "m-\(id).json") ?? [] }
        let top = msgs[id] ?? []
        let tops = Set(top.map(\.ts))
        let list = Array((top + linesOf(id).filter { !tops.contains($0.ts) }).sorted { $0.at < $1.at }.suffix(400))
        let t = title(c)
        var p: [String: Any] = ["id": id, "kind": c.kind, "name": t, "sub": sub(c), "me": me, "color": color(id),
                                "initials": initials(t), "people": people(list), "msgs": list.map { msgJSON($0, id) },
                                "more": more[id] ?? true, "loading": loading.contains(id)]
        if c.kind == "im", let u = c.user.flatMap({ users[$0] }), let a = SlackImages.url(u.pic) { p["pic"] = a }
        if c.kind == "im", let u = c.user { p["user"] = u }
        js("window.MooSlack && window.MooSlack.chat(\(json(p)))")
    }

    private func pushThread() {
        guard let t = openThread, let c = chats[t.id] else { return }
        let parent = threadMsgs.first(where: { $0.ts == t.ts }) ?? msgs[t.id]?.first(where: { $0.ts == t.ts })
        let replies = threadMsgs.filter { $0.ts != t.ts }
        var all = replies
        if let p = parent { all.insert(p, at: 0) }
        var o: [String: Any] = ["id": t.id, "ts": t.ts, "chan": title(c), "me": me, "kind": c.kind, "people": people(all),
                                "replies": replies.map { msgJSON($0) }, "loading": threadLoading]
        if let p = parent { o["parent"] = msgJSON(p) }
        js("window.MooSlack && window.MooSlack.thread(\(json(o)))")
    }

    private func problem(_ id: String, _ text: String, thread: Bool) {
        js("window.MooSlack && window.MooSlack.problem(\(json(["id": id, "text": text, "thread": thread] as [String: Any])))")
    }

    private func newReplies(_ ch: String, _ m: SlackMsg) -> Int {
        guard m.replies > 0 else { return 0 }
        let k = ch + " " + m.ts
        guard let seen = threadSeen[k] else { threadSeen[k] = m.replies; return 0 }
        return max(0, m.replies - seen)
    }

    private func threadUnread(_ ch: String) -> Int {
        (msgs[ch] ?? []).reduce(0) { n, m in n + (m.user == me || m.replyUsers.contains(me) ? newReplies(ch, m) : 0) }
    }

    private func msgJSON(_ m: SlackMsg, _ ch: String? = nil) -> [String: Any] {
        var o: [String: Any] = ["ts": m.ts, "u": m.user ?? "", "text": m.text, "rc": m.replies, "ed": m.edited]
        if let ch = ch { let n = newReplies(ch, m); if n > 0 { o["nr"] = n } }
        if let ch = ch, let t = m.thread, t != m.ts {
            o["tp"] = t
            if let p = parents[ch + " " + t] ?? msgs[ch]?.first(where: { $0.ts == t }) {
                o["tq"] = String(previewText(p).prefix(140))
                if let u = p.user { o["tqn"] = u == me ? "You" : (users[u]?.short ?? "") } else if let b = p.botName { o["tqn"] = b }
            }
        }
        if let b = m.botName { o["bn"] = b }
        if !m.replyUsers.isEmpty { o["ru"] = m.replyUsers }
        if !m.files.isEmpty {
            o["files"] = m.files.map { f -> [String: Any] in
                var x: [String: Any] = ["name": f.name, "img": f.image]
                if let s = SlackImages.url(f.thumb) { x["src"] = s }
                if let w = f.w, let h = f.h, w > 0, h > 0 { x["w"] = w; x["h"] = h }
                if let l = f.link, l.hasPrefix("https://") { x["link"] = l }
                if let s = SlackImages.url(f.full) { x["full"] = s }
                if let m = f.mime { x["mime"] = String(m.prefix(80)) }
                if let z = f.size { x["size"] = z }
                if let k = f.kind { x["kind"] = String(k.prefix(40)) }
                if let v = f.verb { x["verb"] = v }
                return x
            }
        }
        if !m.reacts.isEmpty { o["rx"] = m.reacts.map { ["n": $0.name, "c": $0.count, "m": $0.mine] as [String: Any] } }
        if let cs = m.cards, !cs.isEmpty, let d = try? JSONEncoder().encode(cs), let a = try? JSONSerialization.jsonObject(with: d) {
            o["cards"] = a
        }
        if let n = m.note { o["note"] = n }
        if let a = SlackImages.url(m.botPic) { o["bp"] = a }
        return o
    }

    private func people(_ list: [SlackMsg]) -> [String: Any] {
        var ids = Set<String>()
        for m in list {
            if let u = m.user { ids.insert(u) }
            for u in m.replyUsers { ids.insert(u) }
            for u in m.cardPeople { ids.insert(u) }
            let all = m.allText
            let ns = all as NSString
            for r in Self.mention.matches(in: all, range: NSRange(location: 0, length: ns.length)) {
                ids.insert(ns.substring(with: r.range(at: 1)))
            }
        }
        var out: [String: Any] = [:]
        for id in ids {
            guard let u = users[id] else { continue }
            var p: [String: Any] = ["n": u.short, "f": u.name, "c": color(id)]
            if let a = SlackImages.url(u.pic) { p["a"] = a }
            out[id] = p
        }
        return out
    }

    private func title(_ c: SlackChat) -> String {
        switch c.kind {
        case "im":
            if c.user == me { return (users[me]?.name ?? "You") + " (you)" }
            return c.user.flatMap { users[$0]?.name } ?? "Direct message"
        case "mpim":
            var n = c.name
            if n.hasPrefix("mpdm-") { n = String(n.dropFirst(5)) }
            if let r = n.range(of: "-[0-9]+$", options: .regularExpression) { n = String(n[..<r.lowerBound]) }
            let mine = users[me]?.handle
            let names = n.components(separatedBy: "--").filter { $0 != mine }
                .map { h in byHandle[h].flatMap { users[$0]?.short } ?? h }
            return names.isEmpty ? "Group" : names.joined(separator: ", ")
        default:
            return "#" + c.name
        }
    }

    private func sub(_ c: SlackChat) -> String {
        switch c.kind {
        case "im": return "Slack"
        case "mpim": return "Slack · group"
        default: return c.members.map { "Slack · \($0) members" } ?? "Slack"
        }
    }

    private func initials(_ s: String) -> String {
        let words = s.replacingOccurrences(of: "#", with: "").split(whereSeparator: { $0 == " " || $0 == "," }).prefix(2)
        let t = words.compactMap { $0.first.map { String($0) } }.joined().uppercased()
        return t.isEmpty ? "S" : t
    }

    private func color(_ id: String) -> String {
        let n = id.unicodeScalars.reduce(0) { ($0 &* 31 &+ Int($1.value)) & 0x7fffffff }
        return Self.palette[n % Self.palette.count]
    }

    private func previewText(_ m: SlackMsg) -> String {
        let raw = SlackRich.blank(m.text) ? (m.brief ?? "") : m.text
        let ns = raw as NSString
        var out = ""
        var last = 0
        for r in Self.token.matches(in: raw, range: NSRange(location: 0, length: ns.length)) {
            out += ns.substring(with: NSRange(location: last, length: r.range.location - last))
            let bits = ns.substring(with: r.range(at: 1)).split(separator: "|", maxSplits: 1).map(String.init)
            let a = bits.first ?? "", label: String? = bits.count > 1 ? bits[1] : nil
            if a.hasPrefix("@") {
                out += "@" + (users[String(a.dropFirst())]?.short ?? label ?? "someone")
            } else if a.hasPrefix("#") {
                out += "#" + (label ?? "channel")
            } else if a.hasPrefix("!") {
                out += label ?? ("@" + (a.dropFirst().split(separator: "^").first.map(String.init) ?? ""))
            } else {
                out += label ?? a
            }
            last = r.range.location + r.range.length
        }
        out += ns.substring(from: last)
        let t = out.replacingOccurrences(of: "&lt;", with: "<").replacingOccurrences(of: "&gt;", with: ">")
            .replacingOccurrences(of: "&amp;", with: "&").replacingOccurrences(of: "\n", with: " ")
            .trimmingCharacters(in: .whitespaces)
        if t.isEmpty, let f = m.files.first { return f.image ? "📷 Photo" : "📎 " + f.name }
        return String(t.prefix(160))
    }

    private func line() {
        if !problemLine.isEmpty {
            setupLine = problemLine.prefix(1).uppercased() + problemLine.dropFirst()
        } else if hasKey {
            var s = "Connected"
            if !team.isEmpty { s += " to \(team)" }
            s += " · \(chats.count) chats"
            if liveOn { s += " · live" } else if SlackKey.live != nil { s += " · live updates connecting" }
            if searchOff { s += " · replies sent while the app was closed need the search:read scope" }
            setupLine = s
        } else {
            setupLine = ""
        }
    }

    private func reindex() {
        byHandle = Dictionary(users.values.map { ($0.handle, $0.id) }, uniquingKeysWith: { a, _ in a })
    }

    private func loadSaved() {
        guard let s = SlackCache.load(Saved.self, "state.json") else { return }
        me = s.me; team = s.team; users = s.users; usersAt = s.usersAt; chats = s.chats; teamId = s.teamId ?? ""
        hidden = Set(s.hidden); hiddenCount = hidden.count
        threadSeen = s.threadSeen ?? [:]
        parents = s.parents ?? [:]; linesSeen = s.linesSeen ?? [:]; threadsAt = s.threadsAt
        reindex()
        line()
    }

    private func flush() {
        for id in dirty { if let list = msgs[id] { SlackCache.save(Array(list.suffix(200)), "m-\(id).json") } }
        dirty.removeAll()
        for id in linesDirty { if let l = lines[id] { SlackCache.save(l, "t-\(id).json") } }
        linesDirty.removeAll()
    }

    private func save() {
        guard SlackKey.ready else { return }
        SlackCache.save(Saved(me: me, team: team, users: users, usersAt: usersAt, chats: chats, hidden: Array(hidden),
                              threadSeen: threadSeen, teamId: teamId,
                              parents: parents.count > 300 ? Dictionary(uniqueKeysWithValues: parents.sorted { $0.value.at > $1.value.at }.prefix(300).map { ($0.key, $0.value) }) : parents,
                              linesSeen: linesSeen, threadsAt: threadsAt), "state.json")
        flush()
    }

    func connect(user: String, live liveKey: String) async {
        let u = user.trimmingCharacters(in: .whitespacesAndNewlines)
        let l = liveKey.trimmingCharacters(in: .whitespacesAndNewlines)
        guard u.hasPrefix("xoxp-") else { setupLine = "That isn't a user token: it starts with xoxp-"; return }
        if !l.isEmpty && !l.hasPrefix("xapp-") { setupLine = "The live token starts with xapp-"; return }
        do {
            let a = try await SlackAPI.call("auth.test", [:], token: u)
            if !l.isEmpty { _ = try await SlackAPI.call("apps.connections.open", [:], token: l) }
            if let old = SlackKey.user, old != u {
                _ = try? await SlackAPI.call("auth.revoke", [:], token: old)
                wipe()
            }
            guard SlackKey.set("user", u), SlackKey.set("live", l.isEmpty ? nil : l) else {
                SlackKey.forget()
                setupLine = "Couldn't keep the key in this phone's Keychain"
                return
            }
            me = (a["user_id"] as? String) ?? ""
            team = (a["team"] as? String) ?? ""
            teamId = (a["team_id"] as? String) ?? ""
            hasKey = true
            problemLine = ""
            lastSync = .distantPast
            line()
            live.stop()
            if active { start() }
        } catch {
            setupLine = "Not saved: " + SlackError.line(error)
        }
    }

    func remove() async {
        _ = try? await SlackAPI.call("auth.revoke")
        live.stop()
        SlackKey.forget()
        wipe()
        hasKey = false
        setupLine = "Removed: the key is signed out at Slack and the Slack chats kept here are gone."
        pushList()
        js("window.MooSlack && window.MooSlack.close()")
    }

    private func wipe() {
        SlackCache.wipe()
        me = ""; team = ""; users = [:]; byHandle = [:]; usersAt = .distantPast; chats = [:]; msgs = [:]; more = [:]
        dirty = []; hidden = []; hiddenCount = 0; seenReplies = []; threadSeen = [:]; openId = nil; openThread = nil; threadMsgs = []
        lastSync = .distantPast; problemLine = ""
        teamId = ""; rosterSent = false; noMark = []; look = nil
        lines = [:]; linesDirty = []; parents = [:]; fetchingParent = []; linesSeen = [:]; threadsAt = nil; searchOff = false
    }

    static func owner(_ why: String) async -> Bool {
        let ctx = LAContext()
        var err: NSError?
        guard ctx.canEvaluatePolicy(.deviceOwnerAuthentication, error: &err) else {
            return (err?.code ?? 0) == LAError.passcodeNotSet.rawValue
        }
        return (try? await ctx.evaluatePolicy(.deviceOwnerAuthentication, localizedReason: why)) ?? false
    }
}

struct SlackSetupSection: View {
    @ObservedObject private var slack = SlackStore.shared
    @State private var userKey = ""
    @State private var liveKey = ""
    @State private var replacing = false
    @State private var busy = false
    @State private var asking = false

    var body: some View {
        Section {
            if slack.hasKey && !replacing {
                LabeledContent("Key", value: "Saved, ends in " + SlackKey.tail)
                LabeledContent("Live updates", value: slack.liveOn ? "On" : SlackKey.live == nil ? "No live key" : "Connecting")
                if !slack.setupLine.isEmpty { Text(slack.setupLine).font(.footnote).foregroundStyle(.secondary) }
                if slack.hiddenCount > 0 {
                    Button("Show \(slack.hiddenCount) hidden chat\(slack.hiddenCount == 1 ? "" : "s") again") { slack.unhideAll() }
                }
                Button("Replace keys") {
                    Task { if await SlackStore.owner("Replace your Slack keys") { replacing = true } }
                }
                Button("Remove Slack", role: .destructive) { asking = true }
                    .confirmationDialog("Remove Slack from this phone?", isPresented: $asking, titleVisibility: .visible) {
                        Button("Remove Slack", role: .destructive) {
                            Task { if await SlackStore.owner("Remove Slack from this phone") { await slack.remove() } }
                        }
                    } message: {
                        Text("Signs the key out at Slack (it stops working) and wipes the Slack chats kept on this phone.")
                    }
            } else {
                SecureField("User token (xoxp-…)", text: $userKey)
                    .textInputAutocapitalization(.never).autocorrectionDisabled()
                SecureField("Live token (xapp-…), for live updates", text: $liveKey)
                    .textInputAutocapitalization(.never).autocorrectionDisabled()
                Button(busy ? "Checking…" : "Connect") {
                    busy = true
                    Task {
                        await slack.connect(user: userKey, live: liveKey)
                        userKey = ""
                        liveKey = ""
                        busy = false
                        if slack.hasKey && !slack.setupLine.hasPrefix("Not saved") { replacing = false }
                    }
                }
                .disabled(busy || !userKey.trimmingCharacters(in: .whitespaces).hasPrefix("xoxp-"))
                if replacing {
                    Button("Cancel") { replacing = false; userKey = ""; liveKey = "" }
                }
                if !slack.setupLine.isEmpty { Text(slack.setupLine).font(.footnote).foregroundStyle(.secondary) }
            }
        } header: { Text("Slack") } footer: {
            Text("Your Slack chats in Chats: direct messages as personal chats, channels and group DMs as group chats, threads as chats of their own. The keys stay in this phone's Keychain and only ever go to Slack. Remove Slack signs the key out and wipes the Slack chats kept here.")
        }
    }
}
