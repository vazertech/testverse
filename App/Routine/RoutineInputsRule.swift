import Foundation

enum RtInputsRule {
    static func asks(_ b: RBlock) -> Bool {
        if b.kind == "bed" || ["go", "back"].contains(b.id) { return false }
        if b.kind == "meal" { return true }
        return !(RoutinePlan.isSmall(b) && b.items.isEmpty)
    }

    static func question(_ b: RBlock, over: Bool = false) -> String {
        if !b.items.isEmpty { return "Skipping anything?" }
        if b.isPlay { return "What are you playing?" }
        switch b.kind {
        case "wake": return "How did you sleep?"
        case "meal": return over ? "What did you eat?" : "What are you eating?"
        case "work": return "What are you working on?"
        case "call": return "What's the call about?"
        case "brk": return "What are you doing?"
        case "gym": return "What are you training?"
        default: return "Any details?"
        }
    }

    static func allDay(_ b: RBlock, choice: String?, day: String, now: Date) -> Bool {
        b.kind == "meal" && (choice == "planned" || choice == "other") && day == RTime.today(now)
    }

    static let sep = "; "
    static func short(_ t: String) -> String {
        let one = t.replacingOccurrences(of: "\n", with: " ").replacingOccurrences(of: ";", with: ",").trimmingCharacters(in: .whitespacesAndNewlines)
        return one.count > 80 ? String(one.prefix(79)).trimmingCharacters(in: .whitespaces) + "…" : one
    }
    static func join(_ picked: [String], _ own: String) -> String {
        (picked + [own.trimmingCharacters(in: .whitespacesAndNewlines)]).filter { !$0.isEmpty }.joined(separator: sep)
    }
    static func split(_ note: String, _ lines: [String]) -> (picked: [String], own: String) {
        let parts = note.components(separatedBy: sep)
        return (parts.filter { lines.contains($0) }, parts.filter { !lines.contains($0) }.joined(separator: sep))
    }

    struct Mark: Equatable {
        var day: String
        var block: String
        var at: Date

        init(day: String, block: String, at: Date) { self.day = day; self.block = block; self.at = at }
        init?(_ text: String) {
            let p = text.components(separatedBy: "|")
            guard p.count == 3, let t = Double(p[2]) else { return nil }
            day = p[0]; block = p[1]; at = Date(timeIntervalSince1970: t)
        }
        var text: String { day + "|" + block + "|" + String(Int(at.timeIntervalSince1970)) }
    }
    static func due(_ m: Mark, kind: String, long: Bool = false, now: Date) -> Bool {
        let gone = now.timeIntervalSince(m.at)
        return m.day == RTime.today(now) && gone > -60 && gone <= (kind == "wake" || long ? 7200 : 1800)
    }
}
