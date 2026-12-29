import Foundation

struct RtWeekRule: Codable, Identifiable, Equatable {
    var id = UUID()
    var days: [String] = []
    var start: String
    var noteOnly = false
    var text = ""
    var swap = ""

    static let week = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]
    static let names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    var label: String { noteOnly ? text : "No " + text + (swap.isEmpty ? "" : " · use " + swap) }
    var when: String {
        days.count == 7 ? "Every day" : Self.week.filter { days.contains($0) }.map { $0.capitalized }.joined(separator: " · ")
    }
    func applies(_ day: String) -> Bool { day >= start && days.contains(RTime.weekday(day)) }

    private static func words(_ value: String) -> [String] {
        value.lowercased().split(whereSeparator: { !$0.isLetter }).map(String.init)
    }
    func matches(_ item: String) -> Bool {
        guard !noteOnly else { return false }
        let wanted = Self.words(text), have = Self.words(item)
        guard !wanted.isEmpty else { return false }
        if wanted == ["egg"] || wanted == ["eggs"] {
            return have.contains { ["egg", "eggs", "omelet", "omelets", "omelette", "omelettes", "anda", "ande"].contains($0) }
        }
        let base = wanted.joined(separator: " "), padded = " " + have.joined(separator: " ") + " "
        if padded.contains(" " + base + " ") { return true }
        let variant = base.hasSuffix("s") ? String(base.dropLast()) : base + "s"
        return variant.count > 1 && padded.contains(" " + variant + " ")
    }

    static func usual(_ rules: [Self], start: String) -> [Self] {
        rules.contains { $0.days.contains("tue") && $0.matches("eggs") } ? rules : rules + [Self(days: ["tue"], start: start, text: "eggs")]
    }

    static func applying(_ rules: [Self], to meal: String) -> String {
        guard rules.contains(where: { !$0.noteOnly }) else { return meal }
        var changed = false, added = Set<UUID>(), result: [String] = []
        for item in meal.split(whereSeparator: { ",+&;\n".contains($0) }) {
            let part = String(item).trimmingCharacters(in: .whitespaces)
            guard let rule = rules.first(where: { $0.matches(part) }) else {
                if !part.isEmpty { result.append(part) }
                continue
            }
            changed = true
            guard !rule.swap.isEmpty, added.insert(rule.id).inserted,
                  !rules.contains(where: { $0.matches(rule.swap) }) else { continue }
            result.append(rule.swap)
        }
        return changed ? result.joined(separator: ", ") : meal
    }
}
