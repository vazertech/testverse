#if targetEnvironment(simulator)
import SwiftUI

extension V2Shots {
    static func live(_ name: String) -> AnyView? {
        switch name {
        case "v2liveswipe": return board("Swipes") { swipes }
        case "v2livelists": return board("Lists") { lists }
        case "v2liveset": return board("Set and log") { sets }
        case "v2liveread": return board("Read") { reads }
        case "v2livebudget": return AnyView(LiveBudget(now: 60000, spent: 38240, save: { _ in }, type: {}))
        case "v2livetimer": return AnyView(NavigationStack {
            ToolPage(title: "Timer") {
                timer(300, 300, on: false)
                timer(174, 300, on: true)
            }
        })
        case "v2livewater": return AnyView(NavigationStack { WaterTool() })
        case "v2livesleep": return AnyView(NavigationStack { SleepTool() })
        case "v2livepc": return AnyView(NavigationStack { ToolPage(title: "PC") { work } })
        case "v2livedeadline":
            Deadlines.shared.put(made)
            return AnyView(NavigationStack { DeadlineDetail(id: made.id) })
        default: return nil
        }
    }

    private static func board<C: View>(_ title: String, @ViewBuilder _ c: () -> C) -> AnyView {
        let inner = c()
        return AnyView(VStack(spacing: 0) {
            V2OpenedTop(title, sub: "", backIcon: "xmark", back: {}, trailing: { EmptyView() })
            ScrollView { VStack(spacing: 12) { inner } }.background(Skin.page)
        })
    }

    @ViewBuilder private static var swipes: some View {
        LiveAsk(icon: "fork.knife", title: "Rice, dal and two eggs", line: "Lunch, 640 kcal, 31 g protein", side: "13:00", live: true,
                yes: LiveWay("Ate as planned", "checkmark") {}, no: LiveWay("Something else", "square.and.pencil") {}, hold: 170)
        LivePulse(item: item, hold: -110, move: { _ in }, open: {})
        LiveStep(item: made, step: made.steps[1], hold: 110, tick: {}, open: {})
    }

    @ViewBuilder private static var lists: some View {
        LiveSort(list: pays, guess: { _ in "food" }, when: { _ in "Yesterday" }, hold: 120, take: { _, _ in }, edit: { _ in }, all: {})
        LiveMail(list: mails, time: { _ in "09:20" }, done: { _ in }, open: { _ in })
        LiveAsk(icon: "power", title: "Her PC is asleep", line: "Ready about a minute after you wake it", yes: LiveWay("Wake it", "power") {})
    }

    @ViewBuilder private static var sets: some View {
        LiveWater(have: 1.25, goal: 2.5, hold: 500, add: { _ in }, undo: {}, open: {})
        LiveNights(days: V2Shots.week, hours: nights, goal: 7.5, asks: true, log: { _ in }, open: {})
    }

    @ViewBuilder private static var reads: some View {
        LiveNights(days: V2Shots.week, hours: nights, goal: 7.5, pick: 3, log: { _ in }, open: {})
        V2Section("Day by day", link: "Report", go: {}) {
            LiveSpent(daily: spent, today: 22, pick: 9) { n in "Day \(n + 1)" }
        }
    }

    private static func timer(_ left: Double, _ whole: Double, on: Bool) -> some View {
        LiveTimerCard(icon: "timer", title: on ? "Ends at 13:04" : "Ready", left: left, whole: whole, on: on, held: false, set: .constant(whole), step: 60,
                      most: 5400, nudge: { _ in }, start: {}, pause: {}, stop: {})
    }

    private static var work: some View {
        let m: [Double] = [310, 402, 0, 0, 455, 380, 420, 365, 298, 60, 0, 440, 395, 205]
        let d = ["M", "T", "W", "T", "F", "S", "S"]
        let bars: [LiveColumns.Bar] = m.enumerated().map { n, v in
            LiveColumns.Bar(id: "\(n)", name: d[n % 7], value: v, said: DayLog.span(v), red: n == 13)
        }
        return LiveTime(icon: "briefcase.fill", title: "Work time", main: DayLog.span(440), rest: "Friday, 1 h 10 m over your average", bars: bars,
                        pick: .constant(11), foot: "29 h in the last 7 days, 33 h in the 7 before", inset: true, side: { EmptyView() })
    }

    private static var week: [String] { (0..<7).reversed().map { V2HealthDay.add(V2HealthDay.today, -$0) } }
    private static let nights: [Double?] = [7.25, 6.5, 8, 5.75, nil, 7.75, 7]
    private static let spent: [Double] = [1200, 340, 0, 2100, 560, 890, 0, 1490, 310, 8600, 240, 0, 720, 1800, 95, 430, 0, 2400, 650, 180, 900, 520, 880, 0, 0, 0, 0, 0, 0, 0]
    private static var pays: [MoneyEntry] {
        ["Corner Cafe", "Blue Door", "Kite Store"].map { MoneyEntry(amount: 520, income: false, category: "other", payee: $0, at: Date()) }
    }
    private static let item = PulseItem(key: "AB-12", title: "Sign-up page: say what went wrong", state: "in_progress", priority: "high")
    private static let mails: [GmailRow] = [
        GmailRow(id: "m1", key: "m1", newest: "m1", from: "Green Grocer", subject: "Your order comes at 18:00", snippet: "Two bags, one of them cold. Someone should be home.",
                 at: 0, unread: true, count: 1),
        GmailRow(id: "m2", key: "m2", newest: "m2", from: "Hill Lodge", subject: "Your stay", snippet: "", at: 0, unread: true, count: 1)
    ]
    private static var made: Deadline {
        let steps: [DeadlineStep] = ["Pages", "Pictures for the shop", "Words", "Try it on a phone", "Go live"].enumerated().map { i, t in
            DeadlineStep(title: t, done: i < 1)
        }
        return Deadline(id: "v2live1", title: "Website launch", day: V2HealthDay.add(V2HealthDay.today, 5), steps: steps, made: V2HealthDay.add(V2HealthDay.today, -10))
    }
}
#endif
