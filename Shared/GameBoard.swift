import Foundation

struct GameBoard: Codable, Equatable {
    var level = 1
    var xp = 0
    var need = 300
    var total = 0
    var streak = 0
    var best = 0
    var weekDone = 0
    var weekPlanned = 0
    var todayXP = 0
    var badges = 0
    var session = ""
    var focus = ""
    var sessionDone = false
    var day = ""
    var at: Date?

    var pct: Double { need > 0 ? min(1, max(0, Double(xp) / Double(need))) : 0 }
    var isToday: Bool { day == Board.dayF.string(from: Date()) }

    init() {}

    init?(page d: [String: Any]) {
        func n(_ k: String) -> Int? { (d[k] as? NSNumber)?.intValue }
        guard let lv = n("level") else { return nil }
        level = max(1, lv)
        xp = n("xp") ?? 0
        need = max(1, n("need") ?? 300)
        total = n("total") ?? 0
        streak = n("streak") ?? 0
        best = n("best") ?? 0
        weekDone = n("weekDone") ?? 0
        weekPlanned = n("weekPlanned") ?? 0
        todayXP = n("todayXP") ?? 0
        badges = n("badges") ?? 0
        session = (d["session"] as? String) ?? ""
        focus = (d["focus"] as? String) ?? ""
        sessionDone = (d["sessionDone"] as? Bool) ?? false
        day = (d["day"] as? String) ?? ""
    }

    private static var store: UserDefaults { MooGroup.defaults ?? .standard }

    static func saved() -> GameBoard? {
        store.data(forKey: "moo.game").flatMap { try? JSONDecoder().decode(GameBoard.self, from: $0) }
    }

    func save() { Self.store.set(try? JSONEncoder().encode(self), forKey: "moo.game") }

    @discardableResult
    static func take(_ d: [String: Any]) -> Bool {
        guard var g = GameBoard(page: d) else { return false }
        var old = saved()
        old?.at = nil
        guard old != g else { return false }
        g.at = Date()
        g.save()
        return true
    }

    static var sample: GameBoard {
        var g = GameBoard()
        g.level = 3; g.xp = 210; g.need = 450; g.total = 885; g.streak = 2; g.best = 4; g.weekDone = 1; g.weekPlanned = 3
        g.todayXP = 60; g.badges = 3; g.session = "Push"; g.focus = "chest, shoulders, triceps"
        g.day = Board.dayF.string(from: Date()); g.at = Date()
        return g
    }
}

extension Notification.Name {
    static let mooBoard = Notification.Name("moo.board")
}
