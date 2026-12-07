import Foundation
import SwiftUI

struct PulseMention: Codable, Identifiable, Hashable {
    var id: String
    var key: String
    var title = ""
    var who: String
    var text: String
    var at: Date
    var ticket = false
    var reply: Bool? = nil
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
    var sections: [PulseSection] = []
    var full = false
    var at = Date()
}

struct PulseSection: Hashable {
    var title: String
    var lines: [String]
}

struct PulseTicketLine: Identifiable, Equatable {
    var key: String
    var subject = ""
    var status = ""
    var priority = ""
    var brand = ""
    var assignee = ""
    var filed = ""
    var link = ""
    var source = ""
    var filedBy = ""

    var id: String { key }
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
    static let ticketTotalRe = PulseText.re(#"^\s*(\d+) (?:tickets? )?match"#)
    static let personRe = PulseText.re(#"^- @(\S+) — (.+?) · "#)
    static let byRe = PulseText.re(#"<user-content[^>]* by ([^>]+)>"#)
    static let actRe = PulseText.re(#"You act as ([^;.\n]+)"#)
    static let atRe = PulseText.re(#"(?<![A-Za-z0-9])@[A-Za-z0-9_](?:[A-Za-z0-9._-]*[A-Za-z0-9_])?"#)
    private static let imageRe = PulseText.re(#"!\[[^\]]*\]\([^)]*\)"#)
    private static let cutImageRe = PulseText.re(#"!\[[^\]\n]*(?:\]\([^)\n]*)?$"#)
    private static let pictureRe = PulseText.re(
        #"!\[[^\]]*\]\((?:https?://[^/\s)]+)?/api/files/([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})"#)
    private static let linkRe = PulseText.re(#"\[([^\]]+)\]\((?:https?://|/)[^)]*\)"#)
    private static let gapRe = PulseText.re(#"\n{3,}"#)
    private static let capRe = PulseText.re(#"https?://cap\.yourtoken\.io/s/([A-Za-z0-9]+)[^\s)\]>]*"#)
    private static let capCutRe = PulseText.re(#"https?://cap\.yourtoken\.io/s/[A-Za-z0-9]+[^\s)\]>]*[ \t]*(?:[.,;:](?=\s|$))?[ \t]*"#)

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
                if !section.hasPrefix("description") && !section.hasPrefix("comments") {
                    t.sections.append(PulseSection(title: sectionTitle(String(l.dropFirst(3))), lines: []))
                    section = "+" + section
                }
            } else if section.hasPrefix("+") {
                let s = trim(l)
                if !s.isEmpty && !s.hasPrefix("<user-content") && !s.hasPrefix("</user-content") && !t.sections.isEmpty {
                    t.sections[t.sections.count - 1].lines.append(PulseText.decode(s))
                }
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

    static func sectionTitle(_ s: String) -> String {
        var t = trim(s)
        if let r = t.range(of: #"\s*\(.*\)$"#, options: .regularExpression) { t.removeSubrange(r) }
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

    static func ticketLines(_ text: String) -> (total: Int?, rows: [PulseTicketLine]) {
        let lines = text.components(separatedBy: "\n")
        var out: [PulseTicketLine] = []
        var i = 0
        while i < lines.count {
            guard let g = PulseText.groups(ticketRe, lines[i]) else {
                i += 1
                continue
            }
            var t = PulseTicketLine(key: g[1])
            ticketFacts(&t, g[2])
            if i + 1 < lines.count, lines[i + 1].contains("<user-content"), let b = block(lines, i + 1) {
                t.subject = b.text
                i = b.next
            } else {
                i += 1
            }
            out.append(t)
        }
        let head = lines.first(where: { !trim($0).isEmpty }) ?? ""
        var total: Int?
        if let n = PulseText.first(ticketTotalRe, head) { total = Int(n) } else if trim(head).hasPrefix("No ") { total = 0 }
        return (total, out)
    }

    private static func ticketFacts(_ t: inout PulseTicketLine, _ rest: String) {
        let parts = rest.components(separatedBy: " · ").map { PulseText.decode(trim($0)) }
        for (n, p) in parts.enumerated() {
            let low = p.lowercased()
            if n == 0 {
                t.status = p
            } else if low.hasPrefix("https://") || low.hasPrefix("http://") {
                t.link = p
            } else if low == "unassigned" {
                t.assignee = ""
            } else if low.hasPrefix("assigned ") {
                t.assignee = trim(String(p.dropFirst("assigned ".count)))
            } else if low.hasPrefix("brand ") {
                t.brand = trim(String(p.dropFirst("brand ".count)))
            } else if low.hasPrefix("filed by ") {
                t.filedBy = trim(String(p.dropFirst("filed by ".count)))
            } else if low == "manual" || low == "chatbot" {
                t.source = low
            } else if low.hasPrefix("filed ") {
                t.filed = String(trim(String(p.dropFirst("filed ".count))).prefix(10))
            } else if ["urgent", "high", "medium", "low"].contains(low) {
                t.priority = low
            }
        }
    }

    static func pictures(_ s: String) -> [String] {
        let ns = s as NSString
        var out: [String] = []
        for m in pictureRe.matches(in: s, range: NSRange(location: 0, length: ns.length)) {
            let id = ns.substring(with: m.range(at: 1)).lowercased()
            if !out.contains(id) { out.append(id) }
        }
        return out
    }

    static func caps(_ s: String) -> [String] {
        let ns = s as NSString
        var out: [String] = []
        for m in capRe.matches(in: s, range: NSRange(location: 0, length: ns.length)) {
            let id = ns.substring(with: m.range(at: 1))
            if !out.contains(id) { out.append(id) }
        }
        return out
    }

    static func uncap(_ s: String) -> String {
        let ns = s as NSString
        let out = capCutRe.stringByReplacingMatches(in: s, range: NSRange(location: 0, length: ns.length), withTemplate: "")
        return trim(out)
    }

    static func clean(_ s: String) -> String {
        var out = s
        var ns = out as NSString
        out = imageRe.stringByReplacingMatches(in: out, range: NSRange(location: 0, length: ns.length), withTemplate: "")
        ns = out as NSString
        out = cutImageRe.stringByReplacingMatches(in: out, range: NSRange(location: 0, length: ns.length), withTemplate: "")
        ns = out as NSString
        out = linkRe.stringByReplacingMatches(in: out, range: NSRange(location: 0, length: ns.length), withTemplate: "$1")
        ns = out as NSString
        out = gapRe.stringByReplacingMatches(in: out, range: NSRange(location: 0, length: ns.length), withTemplate: "\n\n")
        return trim(out)
    }

    static func split(_ s: String) -> (quote: String, main: String) {
        var q: [String] = []
        var m: [String] = []
        for line in uncap(clean(s)).components(separatedBy: "\n") {
            if line.hasPrefix(">") { q.append(trim(String(line.dropFirst()))) } else { m.append(line) }
        }
        let main = trim(m.joined(separator: "\n"))
        return (trim(q.filter { !$0.isEmpty }.joined(separator: "\n")), main)
    }

    static func snippet(_ s: String, photo: Bool = true) -> String {
        let p = split(s)
        let words = p.main.isEmpty ? p.quote : p.main
        guard words.isEmpty, photo else { return words }
        let n = pictures(s).count
        if n == 0 {
            let v = caps(s).count
            return v == 0 ? "" : v == 1 ? "Recording" : "\(v) recordings"
        }
        return n == 1 ? "Photo" : "\(n) photos"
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
