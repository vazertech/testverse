#if targetEnvironment(simulator)
import SwiftUI

extension V2Shots {
    static func health(_ name: String) -> AnyView? {
        guard name.hasPrefix("v2health") || name.hasPrefix("v2weight") || name.hasPrefix("v2targets") else { return nil }
        madeUpHealth()
        let shut: () -> Void = {}
        switch name {
        case "v2health": return AnyView(V2Health())
        case "v2healthlow": return AnyView(V2Health().defaultScrollAnchor(.bottom))
        case "v2weight": return AnyView(V2Weight(back: shut))
        case "v2weightlow": return AnyView(V2Weight(back: shut).defaultScrollAnchor(.bottom))
        case "v2weightlist": return AnyView(V2Weight(back: shut, at: [.weighIns]))
        case "v2weightmiles": return AnyView(V2Weight(back: shut, at: [.milestones]))
        case "v2weightpace": return AnyView(V2Weight(back: shut, at: [.pace]))
        case "v2weightlog": return AnyView(V2LogWeight(day: V2HealthDay.today))
        case "v2targets": return AnyView(V2Targets(back: shut))
        case "v2targetspast": return AnyView(V2Targets(back: shut, day: V2HealthDay.add(V2HealthDay.today, -2)))
        case "v2targetsweek": return AnyView(V2Targets(back: shut, weeks: true))
        case "v2targetsone": return AnyView(V2Targets(back: shut, goal: .protein))
        default: return nil
        }
    }

    private static func madeUpHealth() {
        let now = V2HealthDay.today
        let store = BodyStore.shared
        store.fields = ["goal": "build_muscle", "goal_weight_kg": "66", "weight_kg": "64"]
        store.pending = [:]
        store.mine = [:]
        store.targets = BodyStore.Targets(kcal: 2100, why: "", protein: 110, water: 2.5, sleep: 8)
        var list: [BodyStore.Weight] = []
        for i in 0...28 {
            let ago = (28 - i) * 3
            let wave: Double = sin(Double(i) * 2.1) * 0.2
            let kg: Double = 64.4 - Double(ago) * 0.036 + wave
            list.append(BodyStore.Weight(day: V2HealthDay.add(now, -ago), kg: (kg * 10).rounded() / 10))
        }
        store.weights = list

        var past: [String: [String: Double]] = [:]
        for ago in 1...75 {
            let x = Double(ago)
            let a: Double = sin(x * 1.7), b: Double = sin(x * 2.3 + 1), c: Double = cos(x * 1.1)
            let more: Double = ago < 8 ? 1.06 : 1
            var row: [String: Double] = [:]
            row["kcal"] = (2050 + 190 * a) * more
            row["protein"] = (104 + 17 * b) * more
            row["water"] = 2.2 + 0.5 * c
            row["steps"] = (8200 + 2900 * a) * more
            row["sleep"] = 7.1 + 0.9 * b
            past[V2HealthDay.add(now, -ago)] = row
        }
        past[now] = ["water": 1.25, "steps": 5480, "sleep": 6.8]
        V2HealthBook.shared.pretend(past)
        GymBook.shared.pretend(madeUpGym())
    }

    private static func madeUpGym() -> GymSaved {
        var s = GymSaved()
        s.perWeek = 3
        for (i, ago) in [25, 23, 20, 18, 16, 13, 11, 9, 6, 4, 2].enumerated() {
            let start = Date().addingTimeInterval(-Double(ago) * 86400)
            let sets: [GymSet] = (0..<3).map { n in GymSet(kg: 40, reps: 8, done: start.addingTimeInterval(Double(n) * 180)) }
            let one = GymEx(lib: "0122", name: "Squat", part: "legs", sets: sets, rest: 90)
            var x = GymSession(start: start, parts: ["legs"], place: "Gym", minutes: 60, intensity: "steady", exercises: [one])
            x.day = GymPlan.days[i % GymPlan.days.count].id
            x.end = start.addingTimeInterval(3300)
            x.sync.done = true
            s.sessions.append(x)
        }
        return s
    }
}
#endif
