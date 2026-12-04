import Foundation

struct SlackCardButton: Codable {
    var label: String
    var url: String
    var main: Bool?
}

struct SlackCardPart: Codable {
    var t: String
    var x: String?
    var xs: [String]?
}

struct SlackCard: Codable {
    var kind: String
    var color: String?
    var pre: String?
    var by: String?
    var title: String?
    var link: String?
    var parts: [SlackCardPart]?
    var buttons: [SlackCardButton]?
    var people: [String]?
    var live: Bool?
    var start: Double?
    var end: Double?
    var missed: Bool?
    var name: String?
}

enum SlackRich {
    struct Read {
        var text: String
        var cards: [SlackCard] = []
        var note: String?
        var brief: String?
    }

    static let noteSubs: Set<String> = ["channel_topic", "group_topic", "channel_purpose", "group_purpose", "channel_name",
                                        "group_name", "channel_archive", "group_archive", "channel_unarchive",
                                        "group_unarchive", "pinned_item", "channel_convert_to_private",
                                        "channel_convert_to_public"]

    static func read(_ d: [String: Any]) -> Read {
        let sub = (d["subtype"] as? String) ?? ""
        let raw = (d["text"] as? String) ?? ""
        var r = Read(text: raw)
        if noteSubs.contains(sub) {
            r.text = ""
            r.note = noteLine(d, raw, sub)
            r.brief = r.note
            return r
        }
        if let room = d["room"] as? [String: Any], let c = huddle(room) {
            r.text = ""
            r.cards = [c]
            r.brief = brief([c])
            return r
        }
        let blocks: [[String: Any]] = (d["blocks"] as? [Any] ?? []).compactMap { $0 as? [String: Any] }
        let richOnly = blocks.allSatisfy { ($0["type"] as? String) == "rich_text" }
        if !blocks.isEmpty && !richOnly {
            let made = fromBlocks(blocks, color: nil)
            if !made.isEmpty {
                r.cards += made
                r.text = ""
            }
        } else if blank(raw) && !blocks.isEmpty {
            r.text = blocks.map { richText($0) }.filter { !blank($0) }.joined(separator: "\n")
        }
        let atts: [[String: Any]] = (d["attachments"] as? [Any] ?? []).compactMap { $0 as? [String: Any] }
        for a in atts.prefix(8) { r.cards += attachment(a) }
        let bot = ((d["bot_profile"] as? [String: Any])?["name"] as? String) ?? (d["username"] as? String) ?? ""
        r.cards = Array(r.cards.prefix(6)).map { refine($0, bot: bot) }
        if blank(r.text) {
            r.brief = brief(r.cards)
            let files = (d["files"] as? [Any]) ?? []
            if r.cards.isEmpty && files.isEmpty {
                let fb = atts.compactMap { $0["fallback"] as? String }
                    .first { !blank($0) && !$0.lowercased().contains("no preview available") }
                if let f = fb { r.text = cap(f) }
            }
        }
        return r
    }

    static func fileVerb(_ d: [String: Any]) -> String {
        let sub = ((d["subtype"] as? String) ?? "").lowercased()
        return sub.contains("edit") || sub.contains("update") || sub.contains("change") ? "edited" : "shared"
    }

    static func safeURL(_ v: Any?) -> String? {
        guard let s = (v as? String)?.trimmingCharacters(in: .whitespacesAndNewlines), !s.isEmpty, s.count <= 2000,
              let u = URL(string: s), u.scheme?.lowercased() == "https", let h = u.host, !h.isEmpty else { return nil }
        return s
    }

    static func blank(_ s: String) -> Bool { s.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty }

    private static func cap(_ s: String, _ n: Int = 3000) -> String { s.count > n ? String(s.prefix(n)) + "…" : s }

    private static func unent(_ s: String) -> String {
        s.replacingOccurrences(of: "&lt;", with: "<").replacingOccurrences(of: "&gt;", with: ">")
            .replacingOccurrences(of: "&amp;", with: "&")
    }

    private static func escape(_ s: String) -> String {
        s.replacingOccurrences(of: "&", with: "&amp;").replacingOccurrences(of: "<", with: "&lt;")
            .replacingOccurrences(of: ">", with: "&gt;")
    }

    private static func plain(_ s: String) -> String { escape(unent(s)) }

    private static func words(_ v: Any?) -> String {
        var s = ""
        if let x = v as? String { s = x } else if let o = v as? [String: Any], let x = o["text"] as? String { s = x }
        return unent(s).trimmingCharacters(in: .whitespacesAndNewlines)
    }

    private static func textObj(_ v: Any?) -> String {
        guard let o = v as? [String: Any], let s = o["text"] as? String else { return "" }
        return (o["type"] as? String) == "plain_text" ? plain(s) : s
    }

    private static func mlink(_ url: String, _ label: String) -> String {
        let u = url.replacingOccurrences(of: "|", with: "%7C").replacingOccurrences(of: ">", with: "%3E")
            .replacingOccurrences(of: "<", with: "%3C")
        return label.isEmpty ? "<" + u + ">" : "<" + u + "|" + label + ">"
    }

    private static func isUser(_ s: String) -> Bool { s.range(of: "^[UW][A-Z0-9]{2,20}$", options: .regularExpression) != nil }

    private static func num(_ v: Any?) -> Double? {
        if let n = v as? NSNumber { return n.doubleValue }
        if let s = v as? String { return Double(s) }
        return nil
    }

    private static func uniq(_ a: [String]) -> [String] {
        var seen = Set<String>()
        return a.filter { seen.insert($0).inserted }
    }

    static func richText(_ b: [String: Any]) -> String {
        guard (b["type"] as? String) == "rich_text" else { return "" }
        let els: [[String: Any]] = (b["elements"] as? [Any] ?? []).compactMap { $0 as? [String: Any] }
        return els.map { richElement($0) }.filter { !$0.isEmpty }.joined(separator: "\n")
    }

    private static func richElement(_ e: [String: Any]) -> String {
        let els: [[String: Any]] = (e["elements"] as? [Any] ?? []).compactMap { $0 as? [String: Any] }
        switch (e["type"] as? String) ?? "" {
        case "rich_text_section":
            return inlines(els, code: false)
        case "rich_text_preformatted":
            return "```" + inlines(els, code: true) + "```"
        case "rich_text_quote":
            return inlines(els, code: false).components(separatedBy: "\n").map { "&gt; " + $0 }.joined(separator: "\n")
        case "rich_text_list":
            let ordered = (e["style"] as? String) == "ordered"
            let depth = Int(min(max(num(e["indent"]) ?? 0, 0), 6))
            let pad = String(repeating: "\u{2003}", count: depth)
            let from = Int(min(max(num(e["offset"]) ?? 0, 0), 10000))
            var lines: [String] = []
            for (i, item) in els.enumerated() {
                lines.append(pad + (ordered ? "\(from + i + 1). " : "• ") + richElement(item))
            }
            return lines.joined(separator: "\n")
        default:
            return ""
        }
    }

    private static func inlines(_ els: [[String: Any]], code: Bool) -> String {
        var s = ""
        for x in els {
            switch (x["type"] as? String) ?? "" {
            case "text":
                let t = plain((x["text"] as? String) ?? "")
                if !code, let st = x["style"] as? [String: Any] { s += styled(t, st) } else { s += t }
            case "link":
                guard let u = x["url"] as? String, !u.isEmpty else { continue }
                let label = plain((x["text"] as? String) ?? "")
                s += code ? (label.isEmpty ? plain(u) : label) : mlink(u, label)
            case "user":
                if let u = x["user_id"] as? String, isUser(u) { s += "<@" + u + ">" }
            case "channel":
                if let c = x["channel_id"] as? String { s += "<#" + c + ">" }
            case "usergroup":
                s += "@group"
            case "broadcast":
                if let r = x["range"] as? String, ["here", "channel", "everyone"].contains(r) { s += "<!" + r + ">" }
            case "emoji":
                s += emoji(x)
            case "date":
                if let f = x["fallback"] as? String, !f.isEmpty { s += plain(f) } else if let t = num(x["timestamp"]) {
                    s += DateFormatter.localizedString(from: Date(timeIntervalSince1970: t), dateStyle: .medium, timeStyle: .short)
                }
            case "color":
                s += plain((x["value"] as? String) ?? "")
            default:
                break
            }
        }
        return s
    }

    private static func styled(_ t: String, _ st: [String: Any]) -> String {
        let core = t.trimmingCharacters(in: .whitespaces)
        guard !core.isEmpty, !core.contains("\n") else { return t }
        let lead = String(t.prefix(while: { $0 == " " }))
        let trail = String(repeating: " ", count: t.reversed().prefix(while: { $0 == " " }).count)
        var c = core
        if st["code"] as? Bool == true { c = "`" + c + "`" }
        if st["italic"] as? Bool == true { c = "_" + c + "_" }
        if st["bold"] as? Bool == true { c = "*" + c + "*" }
        if st["strike"] as? Bool == true { c = "~" + c + "~" }
        return lead + c + trail
    }

    private static func emoji(_ x: [String: Any]) -> String {
        if let u = x["unicode"] as? String {
            let scalars: [Unicode.Scalar] = u.split(separator: "-").compactMap { UInt32($0, radix: 16) }.compactMap { Unicode.Scalar($0) }
            if !scalars.isEmpty {
                var s = ""
                s.unicodeScalars.append(contentsOf: scalars)
                return s
            }
        }
        guard let n = x["name"] as? String, n.range(of: "^[a-z0-9_+\\-']{1,60}$", options: .regularExpression) != nil else { return "" }
        if let tone = num(x["skin_tone"]).flatMap({ Int(exactly: $0) }), (2...6).contains(tone) { return ":" + n + "::skin-tone-\(tone):" }
        return ":" + n + ":"
    }

    private static func fromBlocks(_ blocks: [[String: Any]], color: String?) -> [SlackCard] {
        var card = SlackCard(kind: "card")
        card.color = color
        var parts: [SlackCardPart] = []
        var buttons: [SlackCardButton] = []
        var calls: [SlackCard] = []
        for b in blocks.prefix(50) {
            switch (b["type"] as? String) ?? "" {
            case "header":
                let t = textObj(b["text"])
                if !blank(t) { parts.append(SlackCardPart(t: "h", x: cap(t, 300))) }
            case "section":
                let t = textObj(b["text"])
                if !blank(t) { parts.append(SlackCardPart(t: "p", x: cap(t))) }
                let fs: [String] = ((b["fields"] as? [Any]) ?? []).map { textObj($0) }.filter { !blank($0) }.prefix(10).map { cap($0, 600) }
                if !fs.isEmpty { parts.append(SlackCardPart(t: "f", xs: fs)) }
                buttons += elementButtons(b["accessory"])
            case "context":
                let t = ((b["elements"] as? [Any]) ?? []).map { textObj($0) }.filter { !blank($0) }.joined(separator: " · ")
                if !blank(t) { parts.append(SlackCardPart(t: "c", x: cap(t, 600))) }
            case "divider":
                if let last = parts.last, last.t != "hr" { parts.append(SlackCardPart(t: "hr")) }
            case "actions":
                for e in ((b["elements"] as? [Any]) ?? []) { buttons += elementButtons(e) }
            case "rich_text":
                let t = richText(b)
                if !blank(t) { parts.append(SlackCardPart(t: "p", x: cap(t))) }
            case "markdown":
                var t = plain((b["text"] as? String) ?? "")
                t = t.replacingOccurrences(of: "\\[([^\\]\\n]+)\\]\\((https://[^)\\s|]+)\\)", with: "<$2|$1>", options: .regularExpression)
                t = t.replacingOccurrences(of: "\\*\\*([^*\\n]+)\\*\\*", with: "*$1*", options: .regularExpression)
                t = t.replacingOccurrences(of: "(?m)^#{1,6}[ \\t]+(.+)$", with: "*$1*", options: .regularExpression)
                if !blank(t) { parts.append(SlackCardPart(t: "p", x: cap(t))) }
            case "video":
                let t = words(b["title"])
                if let u = safeURL(b["title_url"]) ?? safeURL(b["video_url"]) {
                    parts.append(SlackCardPart(t: "p", x: "*" + mlink(u, escape(t.isEmpty ? "Video" : t)) + "*"))
                } else if !t.isEmpty {
                    parts.append(SlackCardPart(t: "p", x: "*" + escape(t) + "*"))
                }
                let about = words(b["description"])
                if !about.isEmpty { parts.append(SlackCardPart(t: "c", x: cap(escape(about), 400))) }
            case "call":
                if let c = call(b) { calls.append(c) }
            default:
                break
            }
        }
        while let last = parts.last, last.t == "hr" { parts.removeLast() }
        var out: [SlackCard] = []
        if !parts.isEmpty || !buttons.isEmpty {
            card.parts = parts.isEmpty ? nil : Array(parts.prefix(40))
            card.buttons = buttons.isEmpty ? nil : Array(buttons.prefix(8))
            out.append(card)
        }
        return out + calls
    }

    private static func elementButtons(_ v: Any?) -> [SlackCardButton] {
        guard let e = v as? [String: Any] else { return [] }
        switch (e["type"] as? String) ?? "" {
        case "button":
            guard let u = safeURL(e["url"]) else { return [] }
            let label = words(e["text"])
            return [SlackCardButton(label: label.isEmpty ? "Open" : cap(label, 60), url: u,
                                    main: (e["style"] as? String) == "primary" ? true : nil)]
        case "overflow":
            let opts: [[String: Any]] = (e["options"] as? [Any] ?? []).compactMap { $0 as? [String: Any] }
            return opts.prefix(5).compactMap { o -> SlackCardButton? in
                guard let u = safeURL(o["url"]) else { return nil }
                let label = words(o["text"])
                return SlackCardButton(label: label.isEmpty ? "Open" : cap(label, 60), url: u, main: nil)
            }
        default:
            return []
        }
    }

    private static func colour(_ v: Any?) -> String? {
        guard var s = (v as? String)?.trimmingCharacters(in: .whitespaces).lowercased(), !s.isEmpty else { return nil }
        switch s {
        case "good": return "#2EB67D"
        case "warning": return "#ECB22E"
        case "danger": return "#E01E5A"
        default: break
        }
        if s.hasPrefix("#") { s.removeFirst() }
        if s.count == 3 { s = s.map { String($0) + String($0) }.joined() }
        guard s.count == 6, s.allSatisfy({ $0.isHexDigit }) else { return nil }
        return "#" + s.uppercased()
    }

    private static func attachment(_ a: [String: Any]) -> [SlackCard] {
        let color = colour(a["color"])
        let pre = ((a["pretext"] as? String) ?? "")
        let blocks: [[String: Any]] = (a["blocks"] as? [Any] ?? []).compactMap { $0 as? [String: Any] }
        if !blocks.isEmpty {
            var made = fromBlocks(blocks, color: color)
            if !made.isEmpty {
                if !blank(pre) { made[0].pre = cap(pre, 1000) }
                return made
            }
        }
        var c = SlackCard(kind: "card")
        c.color = color
        if !blank(pre) { c.pre = cap(pre, 1000) }
        let unfurl = a["from_url"] != nil || a["original_url"] != nil || (a["is_app_unfurl"] as? Bool) == true
        let shared = (a["is_msg_unfurl"] as? Bool) == true || (a["is_share"] as? Bool) == true
        let by = [words(a["service_name"]), words(a["author_name"])].filter { !$0.isEmpty }
        if !by.isEmpty { c.by = cap(uniq(by).joined(separator: " · "), 100) }
        if let t = a["title"] as? String, !blank(t) { c.title = cap(t, 300) }
        c.link = safeURL(a["title_link"])
        var parts: [SlackCardPart] = []
        if let t = a["text"] as? String, !blank(t) { parts.append(SlackCardPart(t: "p", x: cap(t, unfurl && !shared ? 400 : 3000))) }
        let fields: [[String: Any]] = (a["fields"] as? [Any] ?? []).compactMap { $0 as? [String: Any] }
        let fs: [String] = fields.prefix(10).compactMap { f -> String? in
            let k = (f["title"] as? String) ?? "", v = (f["value"] as? String) ?? ""
            if blank(k) && blank(v) { return nil }
            if blank(k) { return cap(v, 600) }
            return blank(v) ? "*" + k + "*" : "*" + k + "*\n" + cap(v, 600)
        }
        if !fs.isEmpty { parts.append(SlackCardPart(t: "f", xs: fs)) }
        if let f = a["footer"] as? String, !blank(f) { parts.append(SlackCardPart(t: "c", x: cap(f, 300))) }
        c.parts = parts.isEmpty ? nil : parts
        let acts: [[String: Any]] = (a["actions"] as? [Any] ?? []).compactMap { $0 as? [String: Any] }
        let btns: [SlackCardButton] = acts.prefix(8).compactMap { x -> SlackCardButton? in
            guard let u = safeURL(x["url"]) else { return nil }
            let label = words(x["text"])
            return SlackCardButton(label: label.isEmpty ? "Open" : cap(label, 60), url: u,
                                   main: (x["style"] as? String) == "primary" ? true : nil)
        }
        c.buttons = btns.isEmpty ? nil : btns
        if shared { c.kind = "share" } else if unfurl {
            c.kind = "link"
            if c.link == nil { c.link = safeURL(a["from_url"]) ?? safeURL(a["original_url"]) }
        }
        guard c.title != nil || c.parts != nil || c.buttons != nil else { return [] }
        return [c]
    }

    private static let meetHosts = ["meet.google.com", "zoom.us", "teams.microsoft.com", "teams.live.com", "webex.com",
                                    "whereby.com", "gotomeeting.com", "chime.aws"]
    private static let calHosts: Set<String> = ["calendar.google.com", "outlook.office.com", "outlook.office365.com",
                                                "outlook.live.com", "calendar.app.google"]

    private static func host(_ s: String) -> String { URL(string: s)?.host?.lowercased() ?? "" }

    private static func isMeet(_ s: String) -> Bool {
        let h = host(s)
        return !h.isEmpty && meetHosts.contains { h == $0 || h.hasSuffix("." + $0) }
    }

    private static func urls(in s: String) -> [String] {
        guard let re = try? NSRegularExpression(pattern: "https://[^\\s|<>\"]+") else { return [] }
        let ns = s as NSString
        return re.matches(in: s, range: NSRange(location: 0, length: ns.length)).prefix(20).map { unent(ns.substring(with: $0.range)) }
    }

    private static func refine(_ card: SlackCard, bot: String) -> SlackCard {
        var c = card
        guard c.kind == "card" || c.kind == "link" else { return c }
        var texts: [String] = [c.title ?? "", c.pre ?? ""]
        for p in c.parts ?? [] { texts.append(p.x ?? ""); texts += p.xs ?? [] }
        var links: [String] = []
        if let l = c.link { links.append(l) }
        links += (c.buttons ?? []).map { $0.url }
        for t in texts { links += urls(in: t) }
        let hosts: [String] = links.map { host($0) }
        let b = bot.lowercased()
        let calHost: Bool = hosts.contains { calHosts.contains($0) }
        let calPath: Bool = links.contains { $0.contains("google.com/calendar") }
        let calLink = calHost || calPath
        let docLink = c.link.map { l -> Bool in
            let h = host(l)
            return h == "docs.google.com" || h == "drive.google.com" || h.hasSuffix(".sharepoint.com")
        } ?? false
        if c.kind == "card" && (b.contains("calendar") || calLink) {
            c.kind = "cal"
        } else if b.contains("google drive") || b.contains("google docs") || docLink {
            c.kind = "doc"
            if c.by == nil, !bot.isEmpty { c.by = bot }
        }
        var btns = c.buttons ?? []
        if let i = btns.firstIndex(where: { isMeet($0.url) }) {
            var j = btns.remove(at: i)
            j.main = true
            btns.insert(j, at: 0)
        } else if c.kind == "cal", let m = links.first(where: { isMeet($0) }) {
            btns.insert(SlackCardButton(label: "Join", url: m, main: true), at: 0)
        }
        var hadMain = false
        for i in btns.indices {
            if btns[i].main == true {
                if hadMain { btns[i].main = nil }
                hadMain = true
            }
        }
        c.buttons = btns.isEmpty ? nil : Array(btns.prefix(8))
        return c
    }

    private static func huddle(_ room: [String: Any]) -> SlackCard? {
        let ended = (room["has_ended"] as? Bool) ?? false
        let start = num(room["date_start"]), end = num(room["date_end"])
        let live = !ended && (end ?? 0) <= 0
        func ids(_ k: String) -> [String] { ((room[k] as? [Any]) ?? []).compactMap { $0 as? String }.filter { isUser($0) } }
        let now = ids("participants"), all = ids("participant_history")
        var who: [String] = live ? (now.isEmpty ? all : now) : (all.isEmpty ? now : all)
        if who.isEmpty, let by = room["created_by"] as? String, isUser(by) { who = [by] }
        var c = SlackCard(kind: "huddle")
        c.people = who.isEmpty ? nil : Array(uniq(who).prefix(30))
        c.live = live
        if let s = start, s > 0 { c.start = s }
        if ended, let e = end, e > 0 { c.end = e }
        if (room["was_missed"] as? Bool) == true || (room["was_rejected"] as? Bool) == true { c.missed = true }
        if let n = room["name"] as? String, !blank(n) { c.name = cap(unent(n), 120) }
        if live, let j = safeURL(room["huddle_link"]) ?? safeURL(room["join_url"]) {
            c.buttons = [SlackCardButton(label: "Join", url: j, main: true)]
        }
        return c
    }

    private static func call(_ b: [String: Any]) -> SlackCard? {
        guard let v1 = (b["call"] as? [String: Any])?["v1"] as? [String: Any] else { return nil }
        let ended = (v1["has_ended"] as? Bool) ?? false
        let start = num(v1["date_start"]), end = num(v1["date_end"])
        let live = !ended && (end ?? 0) <= 0
        func ids(_ k: String) -> [String] {
            let list: [[String: Any]] = (v1[k] as? [Any] ?? []).compactMap { $0 as? [String: Any] }
            return list.compactMap { $0["slack_id"] as? String }.filter { isUser($0) }
        }
        let now = ids("active_participants"), all = ids("all_participants")
        let who: [String] = live ? (now.isEmpty ? all : now) : (all.isEmpty ? now : all)
        var c = SlackCard(kind: "call")
        c.name = (v1["name"] as? String).flatMap { n -> String? in blank(n) ? nil : cap(unent(n), 120) } ?? "Call"
        c.people = who.isEmpty ? nil : Array(uniq(who).prefix(30))
        c.live = live
        if let s = start, s > 0 { c.start = s }
        if ended, let e = end, e > 0 { c.end = e }
        if (v1["was_missed"] as? Bool) == true || (v1["was_rejected"] as? Bool) == true { c.missed = true }
        if live, let j = safeURL(v1["join_url"]) { c.buttons = [SlackCardButton(label: "Join", url: j, main: true)] }
        return c
    }

    private static func noteLine(_ d: [String: Any], _ raw: String, _ sub: String) -> String? {
        let u: String? = (d["user"] as? String).flatMap { s -> String? in isUser(s) ? s : nil }
        let who = u.map { "<@" + $0 + ">" } ?? "Someone"
        func one(_ s: String) -> String { cap(s.replacingOccurrences(of: "\n", with: " "), 300) }
        switch sub {
        case "channel_topic", "group_topic":
            let t = (d["topic"] as? String) ?? ""
            return blank(t) ? who + " cleared the topic" : who + " set the topic: " + one(t)
        case "channel_purpose", "group_purpose":
            let t = (d["purpose"] as? String) ?? ""
            return blank(t) ? who + " cleared the description" : who + " changed the description: " + one(t)
        case "channel_name", "group_name":
            let n = (d["name"] as? String) ?? ""
            return blank(n) ? who + " renamed the channel" : who + " renamed the channel to #" + plain(n)
        case "channel_archive", "group_archive":
            return who + " archived the channel"
        case "channel_unarchive", "group_unarchive":
            return who + " brought the channel back"
        case "pinned_item":
            return who + ((d["item_type"] as? String) == "F" ? " pinned a file" : " pinned a message")
        case "channel_convert_to_private":
            return who + " made the channel private"
        case "channel_convert_to_public":
            return who + " made the channel public"
        default:
            return blank(raw) ? nil : one(raw)
        }
    }

    private static func brief(_ cards: [SlackCard]) -> String? {
        guard let c = cards.first else { return nil }
        switch c.kind {
        case "huddle":
            return c.missed == true ? "🎧 Missed huddle" : c.live == true ? "🎧 Huddle started" : "🎧 Huddle ended"
        case "call":
            return "📞 " + (c.name ?? "Call")
        default:
            break
        }
        var texts: [String] = [c.title ?? ""]
        for p in c.parts ?? [] where p.t != "hr" { texts.append(p.x ?? ""); texts += p.xs ?? [] }
        texts.append(c.pre ?? "")
        texts.append(c.by ?? "")
        var line = ""
        if c.kind == "cal", let re = try? NSRegularExpression(pattern: "<https?://[^|>]+\\|([^>]+)>") {
            for t in texts {
                let ns = t as NSString
                if let m = re.firstMatch(in: t, range: NSRange(location: 0, length: ns.length)) {
                    line = ns.substring(with: m.range(at: 1))
                    break
                }
            }
        }
        if blank(line) { line = texts.first { !blank($0) } ?? "" }
        line = (line.components(separatedBy: "\n").first { !blank($0) } ?? line).replacingOccurrences(of: "*", with: "")
        guard !blank(line) else { return nil }
        let mark = c.kind == "cal" ? "📅 " : c.kind == "doc" ? "📄 " : ""
        return mark + cap(line.trimmingCharacters(in: .whitespaces), 200)
    }
}

extension SlackMsg {
    var allText: String {
        var t: [String] = [text, note ?? ""]
        for c in cards ?? [] {
            t.append(c.pre ?? ""); t.append(c.title ?? "")
            for p in c.parts ?? [] { t.append(p.x ?? ""); t += p.xs ?? [] }
        }
        return t.filter { !$0.isEmpty }.joined(separator: "\n")
    }

    var cardPeople: [String] { (cards ?? []).flatMap { $0.people ?? [] } }

    var hasBody: Bool {
        note != nil || !SlackRich.blank(text) || !files.isEmpty || !(cards ?? []).isEmpty
    }
}
