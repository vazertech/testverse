import Foundation
import WebKit

@MainActor
enum YouTotals {
    private static var sentAt = Date.distantPast
    private static var triedAt = Date.distantPast
    private static var pulling = false
    private static let ledgerKey = "moo.you.screen"
    private static let doneKey = "moo.you.pulseDone"
    private static let doneAtKey = "moo.you.pulseDoneAt"

    static func tell() {
        if Date().timeIntervalSince(sentAt) >= 15 { send() }
        refreshPulse()
    }

    static func send() {
        sentAt = Date()
        guard let data = try? JSONSerialization.data(withJSONObject: forPage),
              let json = String(data: data, encoding: .utf8) else { return }
        TabState.shared.web?.evaluateJavaScript("window.__mooTotals = \(json); dispatchEvent(new Event('moo:totals'))")
    }

    static var forPage: [String: Any] {
        let gym: [String] = Array(GymBook.shared.workoutDays).sorted()
        return ["gym": gym, "screen": screen(), "pulse": pulse()]
    }

    private static func screen() -> [String: Any] {
        let defaults = UserDefaults.standard
        let raw: [String: Any] = defaults.dictionary(forKey: ledgerKey) ?? [:]
        var led: [String: Double] = raw.compactMapValues { (v: Any) -> Double? in (v as? NSNumber)?.doubleValue }
        var changed = false
        func note(_ key: String, _ sec: Double) {
            if sec > (led[key] ?? 0) {
                led[key] = sec
                changed = true
            }
        }
        for (_, r) in DayStore.all() {
            note("pc|" + r.today.day, r.today.active)
            for l in r.laptops {
                if let t = l.today { note("lap:" + l.id + "|" + t.day, t.active) }
            }
        }
        let link = MooLink.shared
        if let t = link.today { note("pc|" + t.day, t.active) }
        for l in link.laptops {
            if let t = l.today { note("lap:" + l.id + "|" + t.day, t.active) }
        }
        if changed { defaults.set(led, forKey: ledgerKey) }

        var byDay: [String: Double] = [:]
        for (key, sec) in led {
            guard let bar = key.lastIndex(of: "|") else { continue }
            let day = String(key[key.index(after: bar)...])
            byDay[day, default: 0] += sec
        }
        let days: [String] = byDay.keys.filter { (byDay[$0] ?? 0) >= 60 }.sorted()
        let back: Date = Calendar.current.date(byAdding: .day, value: -84, to: Date()) ?? Date()
        let cut: String = GymBook.dayF.string(from: back)
        var recent: [String: Double] = [:]
        var total: Double = 0
        for day in days {
            let s: Double = byDay[day] ?? 0
            total += s
            if day >= cut { recent[day] = s.rounded() }
        }
        return ["sec": total.rounded(), "since": days.first ?? "", "days": days.count, "recent": recent]
    }

    private static func pulse() -> [String: Any] {
        let defaults = UserDefaults.standard
        var done: Any = NSNull()
        if defaults.object(forKey: doneKey) != nil { done = defaults.integer(forKey: doneKey) }
        var open: Any = NSNull()
        if let s = PulseStore.shared.stats { open = s.mineTotal }
        return ["key": PulseKey.ready, "done": done, "open": open]
    }

    private static func refreshPulse() {
        guard PulseKey.ready, !pulling else { return }
        let at: Double = UserDefaults.standard.double(forKey: doneAtKey)
        guard Date().timeIntervalSince1970 - at > 1800, Date().timeIntervalSince(triedAt) > 300 else { return }
        pulling = true
        triedAt = Date()
        Task { @MainActor in
            let text: String? = try? await PulseClient.shared.call("pulse_list_items",
                                                                    ["state": "done", "assignee": "me", "limit": 1])
            Self.pulling = false
            guard let t = text, let n = Self.doneCount(t) else { return }
            UserDefaults.standard.set(n, forKey: Self.doneKey)
            UserDefaults.standard.set(Date().timeIntervalSince1970, forKey: Self.doneAtKey)
            Self.send()
        }
    }

    static func doneCount(_ text: String) -> Int? {
        if let s = PulseText.first(PulseText.totalRe, text), let n = Int(s) { return n }
        let lines: [String] = text.components(separatedBy: "\n")
            .map { $0.trimmingCharacters(in: .whitespaces) }
            .filter { !$0.isEmpty }
        guard let top = lines.first else { return 0 }
        if PulseText.groups(PulseText.workRe, top) == nil {
            let nums: [Int] = top.components(separatedBy: CharacterSet.decimalDigits.inverted).compactMap { Int($0) }
            if let n = nums.max() { return n }
        }
        return PulseText.items(text).items.isEmpty ? 0 : nil
    }
}
