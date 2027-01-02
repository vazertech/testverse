import Foundation

enum RtNextRule {
    static let from = "23:00"
    static let room = 300

    static func asks(_ b: RBlock, cur: Int) -> Bool {
        b.kind == "work" && b.work == "mixed" && (b.key == "mx2" || max(b.start, cur) >= RTime.rel(from))
    }

    static func parts(_ note: String) -> [String] {
        note.replacingOccurrences(of: "\n", with: " ").components(separatedBy: RtInputsRule.sep).filter { !$0.isEmpty }
    }
    static func brief(_ note: String, _ long: Int = 40) -> String {
        let p = parts(note)
        guard let first = p.first else { return "" }
        let one = first.count > long ? String(first.prefix(long - 1)).trimmingCharacters(in: .whitespaces) + "…" : first
        return one + (p.count > 1 ? " +\(p.count - 1) more" : "")
    }
}
