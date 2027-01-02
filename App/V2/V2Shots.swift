#if targetEnvironment(simulator)
import SwiftUI

@MainActor
enum V2Shots {
    private static func nudge(_ name: String) -> String? {
        func sat(_ a: Double, _ b: Double) -> RoutinePlay.Sitting { RoutinePlay.Sitting(from: Date().addingTimeInterval(-a * 60), to: Date().addingTimeInterval(-b * 60)) }
        let day = RTime.today()
        switch name {
        case "v2rooton": workOn(day); return "chats"
        case "v2rootsmall": workOn(day); return "health+small"
        case "v2rootaway": workOn(day); return "money"
        case "v2rootawaychats": workOn(day); return "chats"
        case "v2rootplay":
            workOn(day)
            RoutinePlay.shared.pretend([sat(4, 0)])
            return "you"
        case "v2rootgame":
            workOn(day)
            RoutinePlay.shared.pretend([sat(170, 110), sat(20, 0)])
            RoutineStore.shared.played()
            return "health"
        case "v2rootgym":
            var s = madeUpWeek()
            let sets: [GymSet] = (0..<3).map { _ in GymSet(kg: 40, reps: 8) }
            let ex = [GymEx(lib: "0122", name: "Squat", part: "legs", sets: sets, rest: 90), GymEx(lib: "0025", name: "Bench press", part: "chest", sets: sets, rest: 90)]
            s.sessions.append(GymSession(start: Date().addingTimeInterval(-1380), parts: ["legs"], place: "Gym", minutes: 60, intensity: "steady", exercises: ex))
            GymBook.shared.pretend(s)
            return "money"
        case "v2rootnight": return "health"
        default: return nil
        }
    }

    static func view(_ name: String) -> AnyView? {
        guard name.hasPrefix("v2") else { return nil }
        for k in [Nudge.dayKey, Nudge.gymKey] { UserDefaults.standard.removeObject(forKey: k) }
        if let tab = nudge(name) { return view("v2root-" + tab) }
        if name.hasPrefix("v2root-") {
            let tab = String(name.dropFirst(7)).replacingOccurrences(of: "+small", with: "")
            return AnyView(Root().task {
                try? await Task.sleep(nanoseconds: 700_000_000)
                MooLink.shared.tab = "moo"
                let want = tab == "pulse" ? "chats" : tab
                TabState.shared.select(want)
                if tab == "pulse" { TabState.shared.pulse = true }
                if tab == "small" || name.hasSuffix("+small") { V2Bar.shared.set(true) }
                if Shots.name.hasPrefix("v2rootaway") {
                    UserDefaults.standard.set(GymBook.shared.live.map { Nudge.gymTag($0) } ?? "", forKey: Nudge.gymKey)
                    UserDefaults.standard.set(RoutineStore.shared.mini()?.tag ?? "", forKey: Nudge.dayKey)
                }
                while !Task.isCancelled, ["health", "updates", "you"].contains(want) {
                    try? await Task.sleep(nanoseconds: 1_000_000_000)
                    if TabState.shared.tab != want { TabState.shared.select(want); V2Bar.shared.set(name.hasSuffix("+small")) }
                }
            })
        }
        switch name {
        case "v2setup": return AnyView(SetupView())
        case "v2playown":
            RoutinePlay.shared.pretend([RoutinePlay.Sitting(from: Date().addingTimeInterval(-10200), to: Date().addingTimeInterval(-6600)),
                                        RoutinePlay.Sitting(from: Date().addingTimeInterval(-2580), to: Date())])
            RoutineStore.shared.played()
            return today("v2today")
        case "v2sheet": return AnyView(Color.gray.ignoresSafeArea().sheet(isPresented: .constant(true)) { SetupView() })
        default: return today(name) ?? health(name) ?? money(name) ?? live(name) ?? brief(name) ?? chief(name) ?? story(name) ?? AnyView(Text(name))
        }
    }
}
#endif
