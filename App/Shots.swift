#if targetEnvironment(simulator)
import SwiftUI

@MainActor
enum Shots {
    nonisolated static var name: String { ProcessInfo.processInfo.environment["MOO_SHOT"] ?? "" }
    nonisolated static var on: Bool { !name.isEmpty }

    static func clean() {
        let dir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        try? FileManager.default.removeItem(at: dir.appendingPathComponent("routine.json"))
    }
}

struct ShotView: View {
    @State private var view: AnyView?

    var body: some View {
        ZStack {
            Paper.page.ignoresSafeArea()
            if let view { view }
        }
        .onAppear { if view == nil { view = make() } }
    }

    @MainActor private func make() -> AnyView {
        Shots.clean()
        let store = RoutineStore.shared, day = RTime.today(), cur = RTime.nowRel()
        func find(_ id: String) -> RBlock { store.blocks(day).first { $0.id == id } ?? store.blocks(day)[0] }
        store.setProject(day, find("f1"), "Project A", every: true)
        if let lunch = store.blocks(day).first(where: { $0.id == "lunch" }) {
            store.move(day, lunch, to: RTime.clock(max(0, cur - 2)), every: false, push: false)
        }
        for b in store.blocks(day) where b.start < cur - 2 && b.id != "lunch" && b.of.isEmpty {
            let c = Routine.choices[b.kind]?.first?.0 ?? "done"
            store.answer(day, b, b.id == "brk1" ? "none" : c, project: b.project, rating: b.rate.isEmpty ? nil : 4, at: b.at)
        }
        let lunch = find("lunch"), focus = find("f1"), bed = find("bed"), wake = store.blocks(RTime.add(day, 1)).first { $0.id == "wake" } ?? lunch
        let next = RTime.add(day, 1)
        func nav<V: View>(_ v: V) -> AnyView { AnyView(NavigationStack { v }) }
        switch Shots.name {
        case "answer": return AnyView(BlockSheet(day: day, block: lunch, full: true))
        case "focus": return AnyView(BlockSheet(day: day, block: focus))
        case "bath": return AnyView(BlockSheet(day: day, block: find("bath")).onAppear { if let a = store.answers(day)["bath"] { store.undo(a) } })
        case "bed": return AnyView(BlockSheet(day: day, block: bed))
        case "tomorrow": return AnyView(BlockSheet(day: next, block: wake))
        case "cancel": return nav(RtCancel(day: day, block: lunch) {})
        case "event": return nav(RtEventForm(day: day, block: find("f1")) {})
        case "endday": return nav(RtEndDay(day: day, block: lunch) {})
        case "time": return nav(RtTimeSheet(day: day, block: lunch) {})
        case "off": return nav(OffSheet(day: day))
        case "settings": return nav(RoutineSettingsView())
        case "week": return nav(RoutineWeek())
        case "busy":
            store.saveEvent(day, RoutineEvent(id: "ev-shot", name: "Doctor", at: RTime.clock(cur + 60), mins: 90, covers: ["f1", "brk2"]))
            return AnyView(RoutinePage())
        case "busyend", "covered", "offevent":
            let ev = RoutineEvent(id: "ev-shot", name: "Doctor", at: RTime.clock(cur + 60), mins: 90, covers: ["f1", "brk2"])
            store.saveEvent(day, ev)
            if Shots.name == "covered" { return AnyView(BlockSheet(day: day, block: find("f1"), full: true)) }
            if Shots.name == "offevent" { return nav(RtCancel(day: day, block: find("ev-shot")) {}) }
            return AnyView(RoutinePage().defaultScrollAnchor(.bottom))
        case "done": return AnyView(BlockSheet(day: day, block: find("wake"), full: true))
        case "dayoffend":
            store.endDay(day, from: lunch, reason: "unwell", note: "", keep: true)
            return AnyView(RoutinePage().defaultScrollAnchor(.bottom))
        case "dayoff":
            store.endDay(day, from: lunch, reason: "unwell", note: "", keep: true)
            return AnyView(RoutinePage())
        default: return AnyView(RoutinePage())
        }
    }
}
#endif
