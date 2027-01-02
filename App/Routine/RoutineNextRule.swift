import Foundation

enum RtNextRule {
    static let from = "23:00"
    static let most = 8
    static let room = 300

    static func asks(_ b: RBlock, cur: Int) -> Bool {
        b.kind == "work" && b.work == "mixed" && (b.key == "mx2" || max(b.start, cur) >= RTime.rel(from))
    }

    struct Kind: Equatable, Identifiable {
        var work: String
        var name: String
        var keys: [String]
        var times: [String]
        var id: String { work }
    }

    static func kinds(_ blocks: [RBlock]) -> [Kind] {
        var out: [Kind] = []
        for b in blocks where b.kind == "work" && b.of.isEmpty && !b.work.isEmpty {
            if let i = out.firstIndex(where: { $0.work == b.work }) {
                out[i].keys.append(b.key); out[i].times.append(b.at)
                out[i].name = Routine.workNames[b.work] ?? out[i].name
            } else {
                out.append(Kind(work: b.work, name: b.title.components(separatedBy: " · ")[0], keys: [b.key], times: [b.at]))
            }
        }
        return out
    }

    static func tidy(_ lines: [String]) -> [String] {
        var out: [String] = []
        for t in lines.map(RtInputsRule.short) where !t.isEmpty && !out.contains(t) { out.append(t) }
        return Array(out.prefix(most))
    }

    enum Slot: Equatable { case open, off, said([String]) }

    static func share(_ lines: [String], _ slots: [Slot]) -> (each: [[String]], left: [String]) {
        var left = lines, each: [[String]] = []
        for (i, s) in slots.enumerated() {
            switch s {
            case .off: each.append([])
            case .said(let had):
                each.append(lines.filter { had.contains($0) })
                left.removeAll { had.contains($0) }
            case .open:
                let more = slots[i...].filter { $0 == .open }.count
                var mine: [String] = [], size = 0
                for t in left.prefix((left.count + more - 1) / more) {
                    size += t.count + RtInputsRule.sep.count
                    if size > room { break }
                    mine.append(t)
                }
                left.removeFirst(mine.count)
                each.append(mine.isEmpty ? Array(lines.suffix(1)) : mine)
            }
        }
        return (each, left)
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
