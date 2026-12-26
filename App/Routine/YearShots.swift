#if targetEnvironment(simulator)
import SwiftUI

extension Shots {
    @MainActor static func year(_ name: String) -> AnyView {
        let today = RTime.today(), y = Int(today.prefix(4)) ?? 2026, n = YearRule.apart("\(y)-01-01", today)
        func when(_ keep: (Int) -> Bool) -> [String] { (0...n).filter(keep).map { RTime.add("\(y)-01-01", $0) } }
        let goals = [
            YearGoal(id: "gym", year: y, text: "Gym", target: 150, source: "gym"),
            YearGoal(id: "read", year: y, text: "Read", target: 200, source: "own:ex-read"),
            YearGoal(id: "swim", year: y, text: "Learn to swim properly", many: false),
            YearGoal(id: "water", year: y, text: "Water", target: 300, source: "track:water"),
            YearGoal(id: "up", year: y, text: "Up by 09:30", target: 250, source: "up", at: "09:30"),
            YearGoal(id: "shop", year: y, text: "Launch the new shop", many: false, by: 9, done: "\(y)-09-12"),
            YearGoal(id: "piano", year: y, text: "Play the piano", target: 100),
        ]
        let days = ["gym": when { $0 % 7 == 1 || $0 % 7 == 3 || ($0 % 7 == 5 && $0 > 120) }, "read": when { $0 % 2 == 0 && $0 % 9 != 4 },
                    "water": when { $0 % 5 != 2 && $0 > 40 }, "up": when { $0 % 3 != 0 }, "shop": ["\(y)-09-12"]]
        if name.hasPrefix("yearform") || name == "yearedit" {
            RoutineStore.shared.saveExtra(today, RoutineExtra(id: "ex-read", name: "Read", at: "23:10", mins: 30))
        }
        YearStore.shared.show(goals, days, [String(today.prefix(7)): "Open the new shop"])
        var counts: [String: Int] = [:]
        for i in 0..<330 where i % 9 != 4 { counts[RTime.add(today, -i)] = 1 + (i * 7) % 6 }
        func page(_ span: V2Days.Span = .year, _ ask: V2Days.Ask) -> AnyView {
            AnyView(V2Days(back: {}, pick: { _ in }, span: span, ask: ask, made: (born: "1995-05-12", counts: counts)))
        }
        func form(_ g: YearGoal?, _ year: Int) -> AnyView { AnyView(NavigationStack { YearForm(g, year: year) {} }) }
        switch name {
        case "yearpicked": return page(.year, V2Days.Ask(goal: "gym"))
        case "yearread": return page(.year, V2Days.Ask(goal: "read"))
        case "yearempty": return page(.year, V2Days.Ask(goal: "piano"))
        case "yearwater": return form(goals[3], y)
        case "yeardone": return form(goals[5], y)
        case "yearmonth": return page(.month, V2Days.Ask(goal: "gym"))
        case "yearnext": return page(.year, V2Days.Ask(day: "\(y + 1)-01-01"))
        case "yearform": return form(nil, y + 1)
        case "yearformonce": return form(YearGoal(year: y + 1, text: "Launch the new shop", many: false, by: 6), y + 1)
        case "yeargoal": return AnyView(NavigationStack { YearAimForm(today) {} })
        case "yearedit": return form(goals[1], y)
        default: return page(.year, V2Days.Ask())
        }
    }
}
#endif
