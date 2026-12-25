#if targetEnvironment(simulator)
import SwiftUI

extension V2Shots {
    static func money(_ name: String) -> AnyView? {
        switch name {
        case "v2money":
            MoneyStore.shared.applyRemote(madeBook())
            return AnyView(NavigationStack { V2Money() })
        case "v2moneylow":
            MoneyStore.shared.applyRemote(madeBook())
            return AnyView(NavigationStack { V2Money() }.defaultScrollAnchor(.bottom))
        case "v2moneyempty":
            MoneyStore.shared.applyRemote(MoneyBook())
            return AnyView(NavigationStack { V2Money() })
        case "v2you":
            madeYou()
            return AnyView(V2You())
        case "v2youlow":
            madeYou()
            return AnyView(V2You().defaultScrollAnchor(.bottom))
        default:
            return nil
        }
    }

    private static func ago(_ days: Int, _ hour: Int, _ minute: Int = 0) -> Date {
        let cal = Calendar.current, now = Date()
        let day: Date = max(MoneyMath.monthStart(now), cal.date(byAdding: .day, value: -days, to: now) ?? now)
        return min(now, cal.date(bySettingHour: hour, minute: minute, second: 0, of: day) ?? day)
    }

    private static func pay(_ amount: Double, _ kind: String, _ payee: String, _ at: Date, income: Bool = false) -> MoneyEntry {
        MoneyEntry(amount: amount, income: income, category: kind, payee: payee, at: at)
    }

    private static func madeBook() -> MoneyBook {
        var b = MoneyBook()
        b.budget = 60000
        b.plans = ["saved": 20000, "invested": 10000, "btrip": 12000]
        b.buckets = [MoneyBucket(id: "btrip", name: "Trip", icon: "airplane")]
        b.cats = [MoneyCat(id: "ctrip", name: "Trip", icon: "airplane", bucket: "btrip")]
        b.people = ["asha": "Asha", "dev": "Dev"]
        b.dues = [MoneyDue(amount: 1450, payee: "Power bill", on: Calendar.current.date(byAdding: .day, value: 2, to: Date())),
                  MoneyDue(amount: 899, payee: "Home internet", on: Calendar.current.date(byAdding: .day, value: 4, to: Date()))]
        b.entries = thisMonth() + monthsBefore()
        return b
    }

    private static func thisMonth() -> [MoneyEntry] {
        var l: [MoneyEntry] = [
            pay(240, "food", "Corner Cafe", ago(0, 13, 10)),
            pay(640, "groceries", "Green Grocer", ago(0, 9, 30)),
            pay(1200, "people", "Asha", ago(1, 20, 5), income: true),
            pay(180, "travel", "City Cab", ago(1, 18, 40)),
            pay(520, "other", "Blue Door", ago(2, 12)),
            pay(900, "shopping", "Book Corner", ago(3, 17, 20))
        ]
        l.append(pay(650, "people", "Dev", ago(4, 21)))
        l.append(pay(310, "other", "Kite Store", ago(5, 11)))
        l.append(pay(1490, "other", "North Counter", ago(6, 15)))
        l.append(pay(8600, "ctrip", "Hill Lodge", ago(7, 10)))
        l.append(pay(2400, "bills", "Power bill", ago(9, 10)))
        l.append(pay(10000, "invest", "Index fund", ago(12, 10)))
        l.append(pay(24000, "rent", "Rent", ago(20, 9)))
        l.append(pay(80000, "salary", "Monthly pay", ago(21, 9), income: true))
        return l
    }

    private static func monthsBefore() -> [MoneyEntry] {
        let spent: [Double] = [41000, 44500, 39000, 47200, 43000]
        let start: Date = MoneyMath.monthStart(Date())
        var l: [MoneyEntry] = []
        for (i, v) in spent.enumerated() {
            let m: Date = Calendar.current.date(byAdding: .month, value: -(i + 1), to: start) ?? start
            let at: Date = m.addingTimeInterval(4 * 86400)
            l.append(pay(78000, "salary", "Monthly pay", at, income: true))
            l.append(pay(v, "rent", "Rent and home", at))
            l.append(pay(10000, "invest", "Index fund", at))
        }
        return l
    }

    private static func madeYou() {
        let cal = Calendar.current, now = Date()
        func day(_ n: Int) -> String { Board.dayF.string(from: cal.date(byAdding: .day, value: n, to: now) ?? now) }
        let steps: [DeadlineStep] = ["Pages", "Pictures", "Words", "Try it on a phone", "Go live"].enumerated().map { i, t in
            DeadlineStep(title: t, done: i < 4)
        }
        Deadlines.shared.put(Deadline(id: "v2shot1", title: "Website launch", day: day(5), steps: steps, made: day(-10)))
        Deadlines.shared.put(Deadline(id: "v2shot2", title: "Trip papers", day: day(19), made: day(-3)))
        V2YouFacts.made = madeFacts()
        V2Highlights.shared.pretend(madeCovers())
    }

    private static func madeFacts() -> V2YouFacts {
        var f = V2YouFacts()
        f.streak = 14
        f.slept = "6 h 50 last night"
        f.workouts = 42
        f.workoutsSince = "Since 12 Aug"
        f.workDone = 128
        f.workOpen = 5
        f.screen = 412 * 3600
        f.screenSince = "Since 1 Sep"
        let hours: [Double] = [0.2, 0.7, 0.9, 0.4, 0.1, 0.8, 0.6, 1, 0.5]
        f.tiles = [
            V2Tiles.Tile(label: "Screen time", icon: "clock.fill", value: "3 h 40", art: .bars(hours, lit: 8), open: {}),
            V2Tiles.Tile(label: "Journal", icon: "book.fill", value: "14", unit: "days in a row", art: .steps(7, of: 7), open: {}),
            V2Tiles.Tile(label: "PC", icon: "desktopcomputer", value: "Awake", unit: "since 09:35", art: .part(0.7), open: {}),
            V2Tiles.Tile(label: "Place", icon: "house.fill", value: "Home", unit: "since 19:40", open: {})
        ]
        return f
    }

    private static func madeCovers() -> [V2Cover] {
        [
            V2Cover(id: "gym", name: "Gym", line: "Lifted today", big: "11,482", unit: "kg", icon: "dumbbell.fill", parts: 3, fresh: 3,
                    art: .bars([6, 9, 7, 11], lit: 3)),
            V2Cover(id: "news", name: "News", line: "What happened while you slept", big: "8", unit: "stories", icon: "newspaper.fill", parts: 8, fresh: 5),
            V2Cover(id: "sleep", name: "Sleep", line: "Longer than last week", big: "6 h 50", icon: "moon.fill", fresh: 1, art: .line([6, 6.4, 5.8, 7, 6.8])),
            V2Cover(id: "money", name: "Money", line: "Left this month", big: "21,580", icon: "creditcard.fill", parts: 2)
        ]
    }
}
#endif
