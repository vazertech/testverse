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

struct LockShot: View {
    let n: DayNow
    @ObservedObject private var look = Look.shared
    @Environment(\.colorScheme) private var scheme
    var body: some View {
        VStack(spacing: 16) {
            ForEach([false, true], id: \.self) { over in
                DayFace(n: over ? late : n, over: over, acc: look.accent.color)
                    .background(RoundedRectangle(cornerRadius: 24, style: .continuous).fill(scheme == .dark ? Color.black : Color.white))
            }
            Spacer()
        }
        .padding(.horizontal, 14).padding(.top, 90)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(Color.gray.opacity(0.35).ignoresSafeArea())
    }
    private var late: DayNow {
        var x = n
        x.start = Date().addingTimeInterval(-6000)
        x.end = Date().addingTimeInterval(-400)
        return x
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

    @MainActor private func gym() -> AnyView {
        Shots.clean()
        let book = GymBook.shared
        var s = GymSaved()
        func did(_ d: GymDay, _ ago: Double) -> GymSession {
            let start = Date().addingTimeInterval(-ago * 86400)
            let w: [String: Double] = ["0122": 50, "0042": 40, "0025": 45, "k01": 12.5, "0211": 20, "0198": 15, "0118": 50, "k09": 45,
                                       "0080": 15, "0127": 100, "0018": 7, "0205": 20, "0227": 10]
            let list = d.slots.compactMap { p -> GymEx? in
                guard let l = GymLibrary.byID[p.lib] else { return nil }
                let reps = p.lib == "0042" ? p.hi : p.lo
                return GymEx(lib: p.lib, name: l.title, part: p.part,
                             sets: (0..<p.sets).map { GymSet(kg: w[p.lib] ?? 0, reps: reps, done: start.addingTimeInterval(Double($0) * 180)) }, rest: p.rest)
            }
            var x = GymSession(start: start, parts: ["legs", "chest", "back", "shoulders", "biceps", "triceps"], place: "Gym", minutes: d.minutes,
                               intensity: "steady", exercises: list)
            x.day = d.id
            x.end = start.addingTimeInterval(3900)
            x.sync.done = true
            return x
        }
        s.sessions = [did(GymPlan.days[0], 5), did(GymPlan.days[1], 2)]
        for x in s.sessions { for e in x.exercises { s.last[e.lib] = e.sets.last } }
        book.pretend(s)
        let next = book.planned(book.nextDay)
        switch Shots.name {
        case "gymhome": return AnyView(GymHome())
        case "gymplan": return AnyView(NavigationStack { GymPlanView() })
        case "gymplanb": return AnyView(NavigationStack { GymPlanView(start: "full_b") }.defaultScrollAnchor(.bottom))
        case "gymsetup": return AnyView(GymSessionSetup())
        case "gymlift": return AnyView(GymLiftSheet(lift: GymLibrary.byID["k02"] ?? GymLibrary.all[0]))
        case "gympick", "gympickown":
            let mine = Shots.name == "gympickown", d = GymPlan.days[0], s = d.slots[mine ? 3 : 0]
            return AnyView(GymPickSheet(title: "Swap", part: s.part, muscle: GymLibrary.byID[s.lib]?.muscle,
                                        skip: mine ? [s.lib] : Set(d.slots.map(\.lib)).subtracting([s.lib]).union(["0127"]), like: mine ? s.lib : "0127",
                                        slot: mine ? nil : s, note: mine ? nil : "Keeps 4 × 8–10 and its place, for today.") { _, _ in })
        case "gymdone": return AnyView(GymDoneView(session: s.sessions[1]) {})
        default:
            var x = GymSession(start: Date().addingTimeInterval(-300), parts: ["legs"], place: "Gym", minutes: 60, intensity: "steady", exercises: next)
            x.day = book.nextDay.id
            x.current = 1
            s.sessions.append(x)
            book.pretend(s)
            if Shots.name == "gymorder" { return AnyView(GymOrderSheet()) }
            return AnyView(GymWorkoutView { _ in })
        }
    }

    @MainActor private func make() -> AnyView {
        if Shots.name.hasPrefix("gym") { return gym() }
        Shots.clean()
        let store = RoutineStore.shared, day = RTime.today(), cur = RTime.nowRel()
        func find(_ id: String) -> RBlock { store.blocks(day).first { $0.id == id } ?? store.blocks(day)[0] }
        store.setProject(day, find("f1"), "Project A", every: true)
        if let v = night(store, day, cur) { return v }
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
        case "call": return AnyView(VideoCall(drawer: true))
        case "callfile":
            AvatarStore.save("momo.json", Data("{}".utf8), tag: nil)
            AvatarStore.save("momo.glb", Data(repeating: 7, count: 45_000_000), tag: nil)
            return AnyView(VideoCall(drawer: true))
        case "food": return AnyView(BlockSheet(day: day, block: lunch, full: true, plate: RtEaten()))
        case "foodpicked":
            return AnyView(BlockSheet(day: day, block: lunch, full: true, plate: RtEaten(n: ["roti": 2, "dal": 1], order: ["roti", "dal"], typed: ["home pickle"])))
        case "foodsearch": return AnyView(BlockSheet(day: day, block: lunch, full: true, plate: RtEaten(n: ["roti": 3], order: ["roti"], q: "pan")))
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
        case "alarms": return nav(RtAlarms())
        case "alarmsown":
            store.saveExtra(day, RoutineExtra(id: "ex-shot1", name: "Minoxidil", at: "21:40", mins: 5))
            store.saveExtra(day, RoutineExtra(id: "ex-shot2", name: "Walk", at: "20:30", mins: 30, days: ["tue", "thu", "sat"]))
            return nav(RtAlarms().defaultScrollAnchor(.bottom))
        case "ringing": return nav(RtRinging())
        case "add": return nav(RtAlarmAdd(day: day) {})
        case "preset": return nav(RtExtraEdit(day: day, extra: RoutineExtra(name: "Minoxidil", at: "21:40", mins: 5), fresh: true) {})
        case "longer": return nav(RtAlarmEdit(day: day, block: lunch, start: RTime.clock(cur + 45), long: lunch.mins + 30) {})
        case "yourpc": RoutineSync.shared.pretend([], nil); return AnyView(PCView())
        case "why", "whypicked", "late", "waits", "pc", "pcon":
            store.move(day, lunch, to: RTime.clock(max(0, cur - 14)), every: false, push: false)
            let l = find("lunch")
            if Shots.name == "why" { return nav(RtWhy(day: day, block: l, answer: {}) {}) }
            if Shots.name == "whypicked" { return nav(RtWhy(day: day, block: l, start: "food", answer: {}) {}) }
            if Shots.name == "late" { return AnyView(BlockSheet(day: day, block: l, full: true)) }
            if Shots.name == "pc" { RoutineSync.shared.pretend([], nil, "K7TQ4MXP"); return nav(RtTimerPage()) }
            let seen = Date().timeIntervalSince1970 - 8
            RoutineSync.shared.pretend([RoutineSync.PC(id: "a1", name: "Desktop", seen: seen)],
                                       RoutineSync.Clock(mode: "break", until: Date().addingTimeInterval(540), left: 0, pc: true))
            if Shots.name == "pcon" { return nav(RtTimerPage()) }
            return AnyView(RoutinePage())
        case "start", "started", "startday", "startedday", "workwhy":
            store.answer(day, lunch, "planned", at: lunch.at)
            store.move(day, focus, to: RTime.clock(max(0, cur - 12)), every: false, push: false)
            if Shots.name.hasPrefix("started") { store.start(day, id: "f1") } else { store.stop(day, id: "f1") }
            if Shots.name == "workwhy" { return nav(RtWhy(day: day, block: find("f1")) {}) }
            return Shots.name.hasSuffix("day") ? AnyView(RoutinePage()) : AnyView(BlockSheet(day: day, block: find("f1"), full: true))
        case "on", "onsheet", "onover", "onoversheet", "onwait", "onlist", "ondone", "onlock", "oninstead":
            store.answer(day, lunch, "planned", at: lunch.at)
            let over = Shots.name.hasPrefix("onover"), from = over ? cur - 96 : cur - 34
            store.move(day, focus, to: RTime.clock(max(0, from - 4)), every: false, push: false)
            store.start(day, id: "f1", at: RTime.moment(day, RTime.clock(from)) ?? Date())
            if Shots.name == "oninstead" { store.answer(day, find("f1"), "other", note: "Fixing the server") }
            if Shots.name == "onwait", let snack = store.blocks(day).first(where: { $0.id == "snack" }) {
                store.move(day, snack, to: RTime.clock(cur - 6), every: false, push: false)
            }
            if Shots.name == "ondone" { store.finish(day, find("f1")) }
            if Shots.name == "onlock", let o = store.on().first { return AnyView(LockShot(n: store.liveCard(o))) }
            if Shots.name == "onlist" { return AnyView(RoutinePage().defaultScrollAnchor(.center)) }
            return ["on", "onover", "onwait"].contains(Shots.name) ? AnyView(RoutinePage()) : AnyView(BlockSheet(day: day, block: find("f1"), full: true))
        case "onmeal", "onmealsheet":
            store.answer(day, lunch, "planned")
            return Shots.name == "onmeal" ? AnyView(RoutinePage()) : AnyView(BlockSheet(day: day, block: find("lunch"), full: true))
        case "plate": return AnyView(BlockSheet(day: day, block: lunch, full: true))
        case "plateswapped":
            store.setParts(day, lunch, RtPlan.parts("1 katori rice, 1 katori rajma, 1 katori sabzi, 1 katori curd", meal: "lunch"), every: false)
            return AnyView(BlockSheet(day: day, block: find("lunch"), full: true))
        case "swap", "swappaneer", "swapegg":
            let words = ["swap": "3 roti", "swappaneer": "100 g paneer", "swapegg": "5 egg omelette"][Shots.name] ?? ""
            return nav(RtSwap(part: RtPlan.parts(words, meal: "lunch").first, scopes: true) { _, _ in })
        case "swapadd": return nav(RtSwap(part: nil, scopes: true) { _, _ in })
        case "meals": return nav(RtMeals())
        case "details", "instead", "insteadpick", "insteadon", "insteadday", "detailsdone":
            store.answer(day, lunch, "planned", at: lunch.at)
            store.move(day, focus, to: RTime.clock(max(0, cur - 38)), every: false, push: false)
            store.start(day, id: "f1", at: RTime.moment(day, RTime.clock(cur - 34)) ?? Date())
            if Shots.name.hasPrefix("details") { store.setNote(day, find("f1"), "Export bug fixed, now the tests") }
            if Shots.name == "detailsdone" { store.finish(day, find("f1")) }
            if Shots.name == "instead" { return AnyView(BlockSheet(day: day, block: find("f1"), full: true, picking: RtOther())) }
            if Shots.name == "insteadpick" { return AnyView(BlockSheet(day: day, block: find("f1"), full: true, picking: RtOther(work: "Team time", project: "Website"))) }
            if Shots.name == "insteadday" || Shots.name == "insteadon" { store.instead(day, find("f1"), RtOther(work: "Team time", project: "Website", typed: "client call")) }
            return Shots.name == "insteadday" ? AnyView(RoutinePage()) : AnyView(BlockSheet(day: day, block: find("f1"), full: true))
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

    @MainActor private func night(_ store: RoutineStore, _ day: String, _ cur: Int) -> AnyView? {
        let last = RTime.add(day, -1)
        func find(_ id: String, _ d: String) -> RBlock { store.blocks(d).first { $0.id == id } ?? store.blocks(d)[0] }
        switch Shots.name {
        case "night", "nightbed", "nightin":
            for b in store.blocks(day) where b.id != "bed" && b.of.isEmpty {
                store.answer(day, b, Routine.choices[b.kind]?.first?.0 ?? "done", project: b.project, rating: b.rate.isEmpty ? nil : 4, at: b.at)
            }
            if Shots.name == "nightbed" { return AnyView(BlockSheet(day: day, block: find("bed", day), full: true)) }
            if Shots.name == "nightin" {
                let at = RTime.clock(cur)
                store.answer(day, find("bed", day), "bed", at: at)
                store.lateStart(RTime.add(day, 1), store.lateWake(day, bed: at))
            }
            return AnyView(RoutinePage())
        case "early": return AnyView(RoutinePage())
        case "lastbed":
            store.answer(day, find("wake", day), "up", rating: 5, at: "09:40")
            return AnyView(BlockSheet(day: last, block: find("bed", last), full: true))
        case "slept":
            store.answer(last, find("bed", last), "bed", at: "01:20")
            store.answer(day, find("wake", day), "up", rating: 5, at: "09:40", asleep: 15)
            return AnyView(BlockSheet(day: day, block: find("wake", day), full: true))
        case "up", "upplain", "quick", "quickday":
            if Shots.name != "upplain" { store.answer(last, find("bed", last), "bed", at: "03:30") }
            if Shots.name.hasPrefix("quick") {
                store.lateStart(day, RoutineLate(wake: RTime.clock(cur - 5)))
                store.answer(day, find("wake", day), "up", rating: 1, at: RTime.clock(cur - 5))
                if Shots.name == "quickday" { return AnyView(RoutinePage()) }
                return AnyView(BlockSheet(day: day, block: find("bath", day), full: true))
            }
            return AnyView(BlockSheet(day: day, block: find("wake", day), full: true))
        default: return nil
        }
    }
}
#endif
