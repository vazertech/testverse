#if targetEnvironment(simulator)
import SwiftUI

extension V2Shots {
    static func today(_ name: String) -> AnyView? {
        guard name.hasPrefix("v2today") else { return nil }
        let day = RTime.today()
        var made = madeUpToday(day)
        switch name {
        case "v2today": return todayPage(V2Today(made: made))
        case "v2todayon":
            workOn(day)
            return todayPage(V2Today(made: made))
        case "v2todaynone":
            nothingOn(day)
            return todayPage(V2Today(made: made))
        case "v2todayday": return todayPage(V2Today(day: RTime.add(day, 1), made: made))
        case "v2todaywork":
            Shots.planWork(RTime.add(day, 1))
            return todayPage(V2Today(day: RTime.add(day, 1), made: made))
        case "v2todaycard":
            Shots.planWork(day)
            workOn(day)
            made.work = Shots.work
            return todayPage(V2Today(made: made))
        case "v2todayplan":
            let next = RTime.add(day, 1)
            RoutineStore.shared.pretend(day, type: "normal")
            Shots.planWork(next)
            nothingOn(day)
            made.work = Shots.work
            return todayPage(V2Today(made: made))
        case "v2todaypast":
            let was = RTime.add(day, -1), store = RoutineStore.shared
            store.pretend(was, type: "gym")
            func at(_ t: String) -> Date { RTime.moment(was, t) ?? Date() }
            if let f = store.blocks(was).first(where: { $0.id == "f1" }) { store.answer(was, f, "other", note: "Gaming", at: f.endClock, filed: true) }
            RoutinePlay.shared.pretend([.init(from: at("15:00"), to: at("16:10")), .init(from: at("22:42"), to: at("23:32"))])
            store.played()
            return AnyView(todayPage(V2Today(day: was, made: made)).defaultScrollAnchor(.bottom))
        case "v2todaylow":
            workOn(day)
            return todayPage(V2Today(at: "next", made: made))
        case "v2todayticks", "v2todayedit":
            workOn(day)
            let store = RoutineStore.shared
            if let a = store.answers(day)["brk1"] { store.undo(a) }
            let later = store.blocks(day).filter { $0.start > RTime.nowRel() && store.canTick(day, $0) }
            store.tick(day, Dictionary(later.dropFirst().prefix(2).map { ($0.key, true) }, uniquingKeysWith: { $1 }))
            made.editing = name == "v2todayedit"
            return todayPage(V2Today(at: "next", made: made))
        case "v2todayinputs":
            RoutineStore.shared.start(day, id: "lunch")
            return AnyView(todayPage(V2Today(made: made)).task { RtInputs.shared.want(day, "lunch") })
        case "v2todayreopen":
            RoutineStore.shared.start(day, id: "lunch")
            return AnyView(todayPage(V2Today(made: made)).task { _ = RtInputs.shared.reopen(day, "lunch") })
        case "v2todayopen", "v2todayopenlow":
            workOn(day)
            Shots.unsaid(day)
            return todayPage(V2Today(at: name == "v2todayopen" ? "" : "next", made: made))
        case "v2todayswipe":
            workOn(day)
            let ahead = RoutineStore.shared.blocks(day).filter { $0.start > RTime.nowRel() }
            if let a = ahead.first { RoutinePage.held[a.id] = 128 }
            if ahead.count > 1 { RoutinePage.held[ahead[1].id] = -128 }
            return todayPage(V2Today(at: "next", made: made))
        case "v2todaytasks":
            workOn(day)
            return todayPage(V2Today(at: "list", made: made))
        case "v2todayred":
            RoutinePage.held["now"] = 176
            return todayPage(V2Today(made: made))
        case "v2todayleft":
            workOn(day)
            RoutinePage.held["now"] = -176
            return todayPage(V2Today(made: made))
        case "v2todaygoals":
            workOn(day)
            _ = Shots.year("")
            return todayPage(V2Today(at: "year", made: made))
        case "v2todaymonth": return days(.month)
        case "v2todayyear": return days(.year)
        case "v2todaylife": return days(.life)
        case "v2todaylow2":
            workOn(day)
            return todayPage(V2Today(at: "insights", made: made))
        default: return nil
        }
    }

    private static func todayPage(_ page: V2Today) -> AnyView {
        AnyView(page.onAppear { StatusBar.base(dark: UITraitCollection.current.userInterfaceStyle != .dark) })
    }

    private static func days(_ span: V2Days.Span) -> AnyView {
        var counts: [String: Int] = [:]
        for i in 0..<260 where i % 9 != 4 { counts[RTime.add(RTime.today(), -i)] = 1 + (i * 7) % 6 }
        return AnyView(V2Days(back: {}, pick: { _ in }, span: span, made: (born: "1995-05-12", counts: counts)))
    }

    static func workOn(_ day: String) {
        let store = RoutineStore.shared, cur = RTime.nowRel(), from = cur - 34
        func at(_ id: String, _ m: Int) {
            guard let b = store.blocks(day).first(where: { $0.id == id }) else { return }
            store.move(day, b, to: RTime.clock(max(0, m)), every: false, push: false)
        }
        if let a = store.answers(day)["f1"] { store.undo(a) }
        for b in store.blocks(day) where b.start >= from - 4 && b.start < cur - 2 && b.of.isEmpty && !["f1", "lunch", "brk1"].contains(b.id) {
            at(b.id, from - 6 - b.mins)
        }
        at("lunch", cur + 25)
        at("f1", from - 4)
        store.start(day, id: "f1", at: RTime.moment(day, RTime.clock(from)) ?? Date())
    }

    private static func nothingOn(_ day: String) {
        let store = RoutineStore.shared
        if let b = store.blocks(day).first(where: { $0.id == "lunch" }) { _ = store.drop(day, b) }
        for o in store.on() { store.finish(day, o.block) }
    }

    private static func madeUpToday(_ day: String) -> V2TodayMade {
        V2Highlights.shared.pretend(madeUpCovers)
        V2Notes.shared.pretend([V2Notes.Note(id: "1", kind: .chat, title: "Design team", line: "The new form is ready to look at", count: 3),
                                V2Notes.Note(id: "ok", kind: .ok, title: "Waiting for your OK", line: "2 things she wants to remember", count: 2)])
        BodyStore.shared.targets = BodyStore.Targets(kcal: 2100, why: "", protein: 120, water: 2.5, sleep: 8)
        var past: [String: [String: Double]] = [:]
        for (i, g) in [46.0, 92, 118, 78, 101, 88, 95].enumerated() { past[RTime.add(day, -i)] = ["protein": g] }
        V2HealthBook.shared.pretend(past)
        GymBook.shared.pretend(madeUpWeek())

        var made = V2TodayMade()
        made.lists = madeUpLists()
        made.deadlines = madeUpDeadlines(day)
        var g = GameBoard()
        g.level = 4
        g.xp = 93
        g.need = 300
        g.todayXP = 29
        g.day = LifeDay.key()
        made.game = g
        let key = Board.dayF.string(from: Date())
        made.days = [madeUpScreen(key, 1), madeUpScreen(RTime.add(key, -1), 1.12)].compactMap { $0 }
        return made
    }

    private static var madeUpCovers: [V2Cover] {
        [V2Cover(id: "a", name: "Your morning", line: "10 min more than your average", big: "6 h 50", icon: "sun.max.fill", parts: 3, fresh: 3,
                 art: .bars([5.2, 6.4, 4.6, 7.1, 5.8, 6.5, 7.6], lit: 6)),
         V2Cover(id: "b", name: "My work", line: "2 due today", big: "12", unit: "open", icon: "checklist", parts: 4, fresh: 2, art: .blocks(12, hot: 2)),
         V2Cover(id: "c", name: "Markets", line: "Nifty, 13:20", big: "\u{2212}0.3", unit: "%", icon: "chart.line.uptrend.xyaxis", parts: 5, fresh: 5,
                 art: .line([2, 3, 5, 7, 8, 7, 6, 6.4, 5.8, 5, 4, 2.6, 3])),
         V2Cover(id: "d", name: "Learning", line: "A page a day", icon: "book.fill", parts: 2)]
    }

    private static func madeUpLists() -> PulseLists {
        var l = PulseLists()
        l.status = "posted"
        l.posted = true
        l.at = Date()
        l.today = [PulseLine(id: "1", text: "Fix the header on small phones", done: false, meta: "WEB-214"),
                   PulseLine(id: "2", text: "Write the release note", done: false, meta: "APP-140"),
                   PulseLine(id: "3", text: "Check the new form", done: false, meta: "carried over"),
                   PulseLine(id: "4", text: "Call the bank", done: true),
                   PulseLine(id: "5", text: "Send the invoice", done: true)]
        l.todos = [PulseLine(id: "6", text: "Renew the domain", done: false, meta: "due " + Board.dayF.string(from: Date())),
                   PulseLine(id: "7", text: "Plan next week", done: false)]
        return l
    }

    private static func madeUpDeadlines(_ day: String) -> [Deadline] {
        let steps: [DeadlineStep] = ["Copy", "Pictures", "Check", "Links", "Launch"].enumerated().map { i, t in DeadlineStep(title: t, done: i < 3) }
        var l = [Deadline(id: "a", title: "Library books", day: RTime.add(day, 2), made: RTime.add(day, -12)),
                 Deadline(id: "b", title: "Site launch", day: RTime.add(day, 9), steps: steps, made: RTime.add(day, -20)),
                 Deadline(id: "c", title: "Passport", day: RTime.add(day, 24), made: RTime.add(day, -10))]
        for i in 0..<3 { l.append(Deadline(id: "m\(i)", title: "Later", day: RTime.add(day, 40 + i))) }
        return l
    }

    private static func madeUpScreen(_ day: String, _ more: Double) -> Today? {
        let hours: [Double] = [2400, 2800, 2200, 700, 200, 150, 260, 420, 3100, 2500, 3300, 2050]
        let list: [[String: Any]] = hours.enumerated().map { i, s in ["hour": 9 + i, "active": s * more, "idle": 0.0] }
        let all: Double = hours.reduce(0, +) * more
        let apps: [[String: Any]] = [["app": "Editor", "seconds": all * 0.6], ["app": "Browser", "seconds": all * 0.4]]
        return Today(day: ["day": day, "active": all, "idle": 0.0, "locked": 0.0, "hours": list, "apps": apps], at: Date())
    }

    static func madeUpWeek() -> GymSaved {
        var s = GymSaved()
        s.perWeek = 3
        for ago in [4, 2] {
            let start = Date().addingTimeInterval(-Double(ago) * 86400)
            let sets: [GymSet] = (0..<3).map { n in GymSet(kg: 40, reps: 8, done: start.addingTimeInterval(Double(n) * 180)) }
            var x = GymSession(start: start, parts: ["legs"], place: "Gym", minutes: 60, intensity: "steady",
                               exercises: [GymEx(lib: "0122", name: "Squat", part: "legs", sets: sets, rest: 90)])
            x.end = start.addingTimeInterval(3300)
            x.sync.done = true
            s.sessions.append(x)
        }
        return s
    }
}
#endif
