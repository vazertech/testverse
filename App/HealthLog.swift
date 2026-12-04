import SwiftUI

@MainActor
enum HealthLog {
    private static var d: UserDefaults { .standard }
    private static var link: MooLink { MooLink.shared }
    private static var flushing = false

    static func waterKey(_ day: String = ToolDay.key()) -> String { "tools.water.\(day)" }
    static var waterML: Int { d.integer(forKey: waterKey()) }
    static var waterToMoo: Bool { d.object(forKey: "tools.water.moo") as? Bool ?? true }
    private static var waterLast: String {
        get { d.string(forKey: "tools.water.last") ?? "" }
        set { d.set(newValue, forKey: "tools.water.last") }
    }
    private static var waterWaiting: (day: String, ml: Int) {
        get {
            let p = (d.string(forKey: "tools.water.waiting") ?? "").split(separator: "|").map(String.init)
            return p.count == 2 ? (p[0], Int(p[1]) ?? 0) : ("", 0)
        }
        set { d.set(newValue.ml > 0 ? "\(newValue.day)|\(newValue.ml)" : nil, forKey: "tools.water.waiting") }
    }
    static var waterUndo: Bool { waterLast.split(separator: "|", omittingEmptySubsequences: false).last.map(String.init) == ToolDay.key() }

    static func addWater(_ ml: Int) async -> String {
        let day = ToolDay.key()
        d.set(waterML + ml, forKey: waterKey(day))
        waterLast = "\(ml)||\(day)"
        tell()
        guard waterToMoo, link.paired else { return "" }
        await flush()
        let got = await link.toolCall("/api/health/log", ["kind": "water", "text": "", "data": ["liters": Double(ml) / 1000]])
        if let id = got?["id"] as? Int {
            if waterLast == "\(ml)||\(day)" { waterLast = "\(ml)|\(id)|\(day)" }
            tell()
            return "Logged in Moo too."
        }
        if waterLast == "\(ml)||\(day)" {
            let w = waterWaiting
            waterWaiting = (day, (w.day == day ? w.ml : 0) + ml)
        }
        tell()
        return "Kept on the phone: Moo gets it when her PC is on."
    }

    static func undoWater() async {
        let p = waterLast.split(separator: "|", omittingEmptySubsequences: false).map(String.init)
        guard p.count == 3, p[2] == ToolDay.key(), let ml = Int(p[0]) else { waterLast = ""; return }
        d.set(max(0, waterML - ml), forKey: waterKey())
        waterLast = ""
        if let id = Int(p[1]) {
            tell()
            _ = await link.toolCall("/api/health/log/\(id)/undo", [:])
        } else {
            let w = waterWaiting
            if w.day == p[2] { waterWaiting = (w.day, max(0, w.ml - ml)) }
            tell()
        }
    }

    private static var sleepLast: String {
        get { d.string(forKey: "tools.sleep.last") ?? "" }
        set { d.set(newValue, forKey: "tools.sleep.last") }
    }
    private static var sleepParts: [String] { sleepLast.split(separator: "|", omittingEmptySubsequences: false).map(String.init) }
    static var sleepToday: (hours: Double, quality: Int)? {
        let p = sleepParts
        guard p.count > 2, p[2] == ToolDay.key(), let h = Double(p[0]) else { return nil }
        return (h, p.count > 3 ? Int(p[3]) ?? 0 : 0)
    }

    static func logSleep(_ hours: Double, quality: Int) async -> String {
        let p = sleepParts, day = ToolDay.key()
        let old = p.count > 2 && p[2] == day ? Int(p[1]) : nil
        sleepLast = "\(hours)||\(day)|\(quality)"
        tell()
        guard link.paired else { return "" }
        if let id = old { _ = await link.toolCall("/api/health/log/\(id)/undo", [:]) }
        if await sendSleep(hours, quality, day) { tell(); return "Logged in Moo: \(SleepTool.span(hours))." }
        tell()
        return "Kept on the phone: Moo gets it when her PC is on."
    }

    private static func sendSleep(_ hours: Double, _ quality: Int, _ day: String) async -> Bool {
        var data: [String: Any] = ["hours": hours]
        if quality > 0 { data["quality"] = quality }
        guard let id = await link.toolCall("/api/health/log", ["kind": "sleep", "text": "", "data": data])?["id"] as? Int else { return false }
        if sleepLast == "\(hours)||\(day)|\(quality)" { sleepLast = "\(hours)|\(id)|\(day)|\(quality)" }
        return true
    }

    static func undoSleep() async {
        let p = sleepParts
        guard p.count > 2, p[2] == ToolDay.key() else { sleepLast = ""; return }
        sleepLast = ""
        tell()
        if let id = Int(p[1]) { _ = await link.toolCall("/api/health/log/\(id)/undo", [:]) }
    }

    static func flush() async {
        guard !flushing, link.paired, link.on else { return }
        flushing = true
        defer { flushing = false }
        let day = ToolDay.key(), w = waterWaiting
        if w.day != day { waterWaiting = ("", 0) }
        else if w.ml > 0, waterToMoo,
                (await link.toolCall("/api/health/log", ["kind": "water", "text": "", "data": ["liters": Double(w.ml) / 1000]]))?["id"] != nil {
            if waterWaiting.day == day { waterWaiting = (day, max(0, waterWaiting.ml - w.ml)) }
        }
        let p = sleepParts
        if p.count > 2, p[2] == day, p[1].isEmpty, let h = Double(p[0]) {
            _ = await sendSleep(h, p.count > 3 ? Int(p[3]) ?? 0 : 0, day)
        }
    }

    static func handle(_ m: [String: Any]) {
        if m["ask"] != nil { tell(); Task { await flush(); tell() }; return }
        let kind = m["kind"] as? String ?? "", undo = m["undo"] as? Bool == true
        Task {
            var note = ""
            switch (kind, undo) {
            case ("water", true): await undoWater()
            case ("water", false):
                let ml = (m["ml"] as? NSNumber)?.intValue ?? 250
                guard (50...2000).contains(ml) else { return }
                note = await addWater(ml)
            case ("sleep", true): await undoSleep()
            case ("sleep", false):
                guard let h = (m["hours"] as? NSNumber)?.doubleValue, (0.5...12).contains(h) else { return }
                note = await logSleep(h, quality: (m["quality"] as? NSNumber)?.intValue ?? 0)
            default: return
            }
            tell(note: note, kind: kind)
        }
    }

    static func tell(note: String = "", kind: String = "") {
        let s = sleepToday
        var o: [String: Any] = [
            "day": ToolDay.key(), "water_ml": waterML, "water_undo": waterUndo,
            "water_goal_l": d.object(forKey: "tools.water.goal") as? Double ?? 3, "paired": link.paired,
        ]
        if let s { o["sleep_h"] = s.hours; o["sleep_q"] = s.quality; o["sleep_undo"] = true }
        if !note.isEmpty { o["note"] = note; o["note_kind"] = kind }
        guard let data = try? JSONSerialization.data(withJSONObject: o), let json = String(data: data, encoding: .utf8) else { return }
        TabState.shared.web?.evaluateJavaScript("window.__mooLocal = \(json); dispatchEvent(new Event('moo:local'))")
    }
}
