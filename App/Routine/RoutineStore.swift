import Foundation
import SwiftUI

@MainActor
final class RoutineStore: ObservableObject {
    static let shared = RoutineStore()

    struct Saved: Codable {
        var settings = RoutineSettings()
        var days: [String: RoutineDay] = [:]
        var answers: [RoutineAnswer] = []
        var queue: [Op] = []
        var weekRules: [RtWeekRule]?
        var noEggs: Bool?
        var fuller: Bool?
        var work: [WorkItem]?
    }
    struct Op: Codable { var path: String; var body: Data }

    @Published private(set) var saved = Saved() { didSet { filled = nil; board = nil } }
    var filled: (day: String, at: Int, all: [String: [RtPart]])?
    var board: WorkBoard?
    @Published var askBlock: String?
    @Published var askDay: String?
    @Published var askWhat = ""

    private let file: URL = {
        let dir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        return dir.appendingPathComponent("routine.json")
    }()

    init() {
        if let data = try? Data(contentsOf: file), let s = try? JSONDecoder().decode(Saved.self, from: data) { saved = s }
        let first = saved.settings.morning
        if first == Routine.oldMorning || first == Routine.morning85 { saved.settings.morning = Routine.morning }
        if !UserDefaults.standard.bool(forKey: "routine.minoxidil") {
            UserDefaults.standard.set(true, forKey: "routine.minoxidil")
            if !saved.settings.morning.contains("Minoxidil") {
                let at = saved.settings.morning.firstIndex(of: "Shower").map { $0 + 1 } ?? saved.settings.morning.count
                saved.settings.morning.insert("Minoxidil", at: at)
                if let d = try? JSONSerialization.data(withJSONObject: ["morning": saved.settings.morning]) {
                    saved.queue.append(Op(path: "/api/routine/settings", body: d))
                }
            }
        }
        if saved.settings.night == Routine.oldNight { saved.settings.night = Routine.night }
        for day in Array(saved.days.keys) {
            if var d = saved.days[day], d.dropAlarmDelays() { saved.days[day] = d }
        }
        if saved.fuller != true {
            saved.fuller = true
            var plan: [String: String] = [:]
            for (m, old) in Routine.oldMeals where old.contains(saved.settings.meals[m] ?? "") { plan[m] = Routine.meals[m] }
            for a in saved.answers where a.choice == "planned" && !a.isOpen && plan[a.block] != nil && saved.days[a.day]?.meals?[a.block] == nil {
                var d = saved.days[a.day] ?? RoutineDay()
                d.meals = (d.meals ?? [:]).merging([a.block: defaultFood(a.day, a.block)]) { $1 }
                saved.days[a.day] = d
            }
            if !plan.isEmpty {
                saved.settings.meals.merge(plan) { $1 }
                if let d = try? JSONSerialization.data(withJSONObject: ["meals": plan]) { saved.queue.append(Op(path: "/api/routine/settings", body: d)) }
            }
            if let data = try? JSONEncoder().encode(saved) { try? data.write(to: file, options: .atomic) }
        }
        if saved.work == nil {
            var all: [WorkItem] = []
            let today = RTime.today(), last = saved.days.filter { $0.key < today && $0.key >= RTime.add(today, -7) && $0.value.tasks != nil }.keys.max()
            for (day, d) in saved.days.sorted(by: { $0.key < $1.key }) {
                guard let t = d.tasks else { continue }
                let said = saved.answers.filter { $0.day == day && !$0.gone && $0.choice == "done" }
                let lines = WorkRule.move(t, day: day, said: Dictionary(said.map { ($0.block, $0.note) }, uniquingKeysWith: { $1 }))
                if day >= today { all += lines } else if day == last { all += lines.filter { $0.done == nil } }
                saved.days[day]?.tasks = nil
            }
            saved.work = all
            if let data = try? JSONEncoder().encode(saved) { try? data.write(to: file, options: .atomic) }
        }
        if saved.noEggs != true {
            saved.noEggs = true
            saved.weekRules = RtWeekRule.usual(saved.weekRules ?? [], start: RTime.today())
            if let data = try? JSONEncoder().encode(saved) { try? data.write(to: file, options: .atomic) }
        }
    }

    var settings: RoutineSettings { saved.settings }

    var weekRules: [RtWeekRule] { saved.weekRules ?? [] }
    func rules(_ day: String) -> [RtWeekRule] { weekRules.filter { $0.applies(day) } }

    private func keepMeal(_ day: String, _ b: RBlock) {
        var meals = dayData(day).meals ?? [:]
        for key in Self.foodKeys(b) { meals[key] = food(day, key) }
        change(day) { $0.meals = meals }
    }
    func setWeekRules(_ rules: [RtWeekRule]) {
        let day = RTime.today(), answered = answers(day)
        for b in blocks(day) where b.kind == "meal" && b.of.isEmpty && answered[b.key]?.choice == "planned" && answered[b.key]?.isOpen == false {
            keepMeal(day, b)
        }
        saved.weekRules = rules
        for date in aheadDays where date >= day {
            for b in blocks(date) where b.kind == "meal" && ticked(date, b) && food(date, b).isEmpty { untick(date, b) }
        }
        write()
    }

    private func write() {
        if let data = try? JSONEncoder().encode(saved) { try? data.write(to: file, options: .atomic) }
        RoutineAlarms.shared.reschedule()
        RoutineSync.shared.changed()
        tellPage()
        live()
    }

    func gymDays() -> Set<String> {
        let v = BodyStore.shared.value("gym_days")
        let set = Set(v.split(separator: ",").map { $0.trimmingCharacters(in: .whitespaces) }.filter { !$0.isEmpty })
        return set.isEmpty ? ["mon", "wed", "fri"] : set
    }

    func dayData(_ day: String) -> RoutineDay { saved.days[day] ?? RoutineDay() }

    func type(_ day: String) -> String {
        let d = dayData(day)
        if let t = d.type { return t }
        let wd = RTime.weekday(day), o = settings.office
        if o.enabled && o.days.contains(wd) { return "office" }
        if gymDays().contains(wd) { return "gym" }
        return wd == "sun" ? "sunday" : "rest"
    }

    func gymCancelled(_ day: String) -> Bool {
        guard let choice = answers(day)["gym"]?.choice else { return false }
        return ["skip", "tomorrow"].contains(choice)
    }

    func setGymDays(_ selected: Set<String>) async {
        guard !selected.isEmpty else { return }
        await BodyStore.shared.save(["gym_days": selected.sorted().joined(separator: ",")])
        write()
    }

    func plan(_ day: String) -> RoutinePlan {
        let done = Set(answers(day).filter { $0.value.choice != "going" }.map { $0.key })
        return RoutinePlan(day: day, type: type(day), settings: settings, data: dayData(day), gymCancelled: gymCancelled(day), done: done)
    }

    private func bare(_ day: String) -> RoutinePlan { RoutinePlan(day: day, type: type(day), settings: settings, data: dayData(day), gymCancelled: gymCancelled(day)) }

    private func take(_ p: RoutinePlan) {
        saved.settings = p.settings
        saved.days[p.day] = p.data
    }

    func blocks(_ day: String) -> [RBlock] { bare(day).blocks() }

    func answers(_ day: String) -> [String: RoutineAnswer] {
        var out: [String: RoutineAnswer] = [:]
        for a in saved.answers where a.day == day && !a.gone { out[a.block] = a }
        return out
    }

    func isOff(_ b: RBlock, _ day: String) -> Bool { bare(day).isOff(b) }

    func covering(_ b: RBlock, _ day: String) -> RoutineEvent? { bare(day).covering(b) }

    func bedTime(_ day: String) -> String { blocks(day).first { $0.id == "bed" }?.at ?? "00:45" }
    func tip(_ b: RBlock, _ day: String) -> RTip? {
        if b.kind == "wake", dayData(day).late?.short == true {
            return RTip(line: "Quick face wash, eat, then work.", why: "The night started late, so the morning is short. The shower waits for tomorrow.")
        }
        return RoutineTips.tip(b, day: day, bed: bedTime(day), eggs: b.kind != "meal" || food(day, b).lowercased().contains("egg"))
    }

    private func effectiveToday(_ now: Date) -> [RBlock] {
        let day = RTime.today(now)
        let schedule = RoutineAlarms.shared.schedule(now)
        var times: [String:String] = [:]
        for r in schedule where r.day == day && RTime.today(r.at) == day {
            times[r.b.id] = RTime.clock(RTime.nowRel(r.at))
        }
        return blocks(day).map { block -> RBlock in
            var b = block
            b.ring = dayData(day).alarmEnabled(block)
            if let at = times[b.id] { b.at = at }
            return b
        }.sorted { $0.start < $1.start }
    }

    func toAnswer(_ now: Date = Date()) -> [RBlock] {
        let day = RTime.today(now), ans = answers(day), cur = RTime.nowRel(now)
        return effectiveToday(now).filter { b in
            guard b.ring, b.start <= cur, ans[b.key] == nil, !isOff(b, day) else { return false }
            guard !settled(day, b) else { return false }
            return Routine.stays.contains(b.kind) ? b.of.isEmpty : cur < b.end
        }
    }

    func waiting(_ now: Date = Date(), bed: Bool = false) -> RBlock? {
        let day = RTime.today(now)
        return toAnswer(now).last { (bed || $0.id != "bed") && phase(day, $0, now) == .start }
    }

    func next(_ now: Date = Date()) -> RBlock? {
        let day = RTime.today(now), cur = RTime.nowRel(now), ans = answers(day)
        return effectiveToday(now).first { b in b.end > cur && !isOff(b, day) && ans[b.key] == nil && !begun(day, b) }
    }

    func upcoming(_ now: Date = Date()) -> RBlock? {
        let day = RTime.today(now), cur = RTime.nowRel(now), ans = answers(day)
        return effectiveToday(now).first { b in b.start > cur && !isOff(b, day) && ans[b.key] == nil && !begun(day, b) }
    }

    func sleepDelayed(_ now: Date = Date()) -> (bed: RBlock, since: String)? {
        let day = RTime.today(now)
        guard let b = blocks(day).first(where: { $0.id == "bed" }), answers(day)["bed"] == nil, !isOff(b, day) else { return nil }
        let since = bedSince(day)
        return RTime.nowRel(now) >= RTime.rel(since) + b.mins ? (b, since) : nil
    }

    func sleepNow(_ day: String, _ now: Date = Date()) -> (left: Int, up: String)? {
        guard let up = lateWake(day, bed: RTime.clock(RTime.nowRel(now)))?.wake ?? wakeTime(after: day), let at = RTime.moment(RTime.add(day, 1), up) else { return nil }
        let left = Int(at.timeIntervalSince(now) / 60) / 5 * 5
        return left > 0 ? (left, up) : nil
    }
    func sleepLine(_ day: String, _ now: Date = Date()) -> String {
        sleepNow(day, now).map { "Go now and you get " + Routine.span($0.left) + ", up at " + $0.up + "." } ?? ""
    }

    func bedSince(_ day: String) -> String {
        let at = bedTime(day), was = (dayData(day).delays ?? []).first { $0.block == "bed" }?.from ?? at
        return RTime.rel(was) < RTime.rel(at) ? was : at
    }

    func slept(_ day: String) -> Int? {
        guard let w = answers(day)["wake"], w.choice == "up", let b = answers(RTime.add(day, -1))["bed"], b.choice == "bed" else { return nil }
        return Routine.slept(bed: b.at, woke: w.at, asleep: w.asleep ?? 0)
    }

    static func nightLine(bed: String, woke: String, asleep: Int) -> String {
        "In bed " + bed + (asleep > 0 ? ", asleep about " + RTime.hhmm((RTime.mins(bed) ?? 0) + asleep) : "") + ", up " + woke
    }

    func sleepGuess(_ day: String, bed: String, woke: String) -> Int? {
        let planned = bedSince(RTime.add(day, -1))
        if RTime.rel(bed) - RTime.rel(planned) >= 75 { return 1 }
        var p = bare(day)
        p.data.late = nil
        guard let b = RTime.mins(bed), let w = RTime.mins(woke), let pb = RTime.mins(planned),
              let wake = p.blocks().first(where: { $0.id == "wake" }), let pw = RTime.mins(wake.at) else { return nil }
        let slept = (w - b + 1440) % 1440, usual = (pw - pb + 1440) % 1440
        return slept > usual - 45 ? nil : pw - w >= 45 ? 2 : 3
    }

    func lateLine(_ day: String, _ l: RoutineLate) -> String {
        var p = plan(day)
        p.lateStart(nil)
        let was: Int = p.blocks().filter { $0.kind == "work" }.map { $0.mins }.reduce(0, +)
        p.lateStart(l)
        let list: [RBlock] = p.blocks().filter { $0.kind == "work" }
        guard let first = list.first else { return "" }
        let less: Int = was - list.map { $0.mins }.reduce(0, +)
        return "Work starts at " + first.at + (less > 0 ? ", " + Routine.span(less) + " less than usual." : ".")
    }

    func inBed(_ now: Date = Date()) -> RoutineAnswer? {
        guard let a = answers(RTime.today(now))["bed"], a.choice == "bed", next(now) == nil, on(now).isEmpty else { return nil }
        return a
    }

    func wakeTime(after day: String) -> String? { blocks(RTime.add(day, 1)).first { $0.id == "wake" }?.at }

    func lateWake(_ day: String, bed: String) -> RoutineLate? {
        let next = RTime.add(day, 1)
        guard answers(next)["wake"] == nil, let l = bare(next).lateWake(bed: bed), let at = RTime.moment(next, l.wake), at > Date() else { return nil }
        return l
    }

    func lateStart(_ day: String, _ late: RoutineLate?) {
        var p = plan(day)
        p.lateStart(late)
        take(p)
        send("/api/routine/change", ["what": "late", "day": day, "wake": late?.wake ?? "", "short": late?.short ?? true])
        write()
    }

    private func change(_ day: String, _ fn: (inout RoutineDay) -> Void) {
        var d = dayData(day)
        fn(&d)
        saved.days[day] = d
    }

    func answer(_ day: String, _ asked: RBlock, _ choice: String, project: String = "", rating: Int? = nil,
                items: [String] = [], note: String = "", at: String? = nil, reason: String = "", asleep: Int? = nil, filed: Bool = false, open: Bool = false, gymTarget: String? = nil) {
        let unsaid = open && asked.kind == "meal" && choice == "planned", before = answers(day)[asked.key]
        if asked.kind == "meal" && choice == "planned" && !unsaid {
            if !food(day, asked).isEmpty { keepMeal(day, asked) }
        }
        let when = at ?? RTime.hhmm(Calendar.current.component(.hour, from: Date()) * 60 + Calendar.current.component(.minute, from: Date()))
        let fresh = !filed && day == RTime.today() && Routine.starts(asked.kind, choice) && phase(day, asked) != .over && startedAt(day, asked) == nil
        let pressed = dayData(day).started?[asked.id].flatMap { RTime.rel($0) >= asked.start - 60 ? $0 : nil }
        let block = fresh ? retime(day, asked, at: pressed ?? when) : asked
        var a = RoutineAnswer(day: day, block: block.key, choice: choice, project: project, rating: rating, items: items, note: note, at: when)
        if !reason.isEmpty { a.reason = reason }
        a.asleep = asleep
        if unsaid { a.open = true }
        let ran = startedAt(day, block) != nil
        let begins = !filed && day == RTime.today() && Routine.starts(block.kind, choice) && phase(day, block) != .over
        if dayData(day).type == nil { let t = type(day); change(day) { $0.type = t } }
        if block.kind == "gym" && choice == "tomorrow" {
            let dest = gymTarget ?? RTime.add(day,1)
            a.movedGymTo = dest
            a.previousGymType = dayData(dest).type
        }
        saved.answers.append(a)
        untick(day, block)
        if choice != "none" && choice != "skip" { countOnTime(day, block, at: startedAt(day, block) ?? when) }
        if begins {
            change(day) { d in
                if d.started?[block.id].map({ RTime.rel($0) < block.start - 60 }) ?? true {
                    d.started = (d.started ?? [:]).merging([block.id: when]) { $1 }
                }
                d.finished?[block.id] = nil
            }
        } else if ran && !filed {
            change(day) { $0.finished = ($0.finished ?? [:]).merging([block.id: when]) { $1 } }
        }
        if block.kind == "gym" && gymCancelled(day) {
            change(day) { d in
                d.away = nil
                d.started?["gym"] = nil
                d.begun?["gym"] = nil
                d.held?["shake"] = nil
                if d.call == nil { d.held?["dinner"] = nil }
            }
        }
        if block.kind == "gym" && choice == "tomorrow" {
            let next = gymTarget ?? RTime.add(day, 1)
            change(next) { $0.type = "gym" }
            send("/api/routine/change", ["what": "type", "day": next, "type": "gym"])
        }
        var body: [String: Any] = ["day": day, "block": block.key, "choice": choice, "project": project, "items": items,
                                   "note": note, "at": when]
        if block.kind == "meal", choice == "planned", !unsaid {
            let t = food(day, block)
            if t != settings.meals[block.meal], !t.isEmpty { body["choice"] = "other"; body["note"] = String(t.prefix(300)) }
        }
        if let gymTarget { body["gym_target"] = gymTarget }
        if let r = rating { body["rating"] = r }
        if !reason.isEmpty { body["reason"] = reason }
        if let n = asleep { body["asleep"] = n }
        if !unsaid { send("/api/routine/answer", body) } else if let before, !before.isOpen, before.choice != "none" {
            body["choice"] = "none"
            send("/api/routine/answer", body)
        }
        if !silent { Haptic.done() }
        write()
        if begins || (choice == "bed" && day == RTime.today() && !filed) { finishOthers(day, block, at: when) }
    }

    func record(_ day: String, _ b: RBlock, _ choice: String, from: String?, to: String?, project: String = "", rating: Int? = nil,
                items: [String] = [], note: String = "", reason: String = "", at: String? = nil, asleep: Int? = nil, open: Bool = false) {
        let ids = from == nil ? blocks(day).filter { $0.key == b.key }.map { $0.id } + [b.id] : [b.id]
        change(day) { d in
            for id in ids { d.begun?[id] = nil; d.started?[id] = nil; d.finished?[id] = nil }
            d.details?[b.key] = nil
            if let from {
                d.begun = (d.begun ?? [:]).merging([b.id: b.at]) { $1 }
                d.started = (d.started ?? [:]).merging([b.id: from]) { $1 }
            }
            if let to { d.finished = (d.finished ?? [:]).merging([b.id: to]) { $1 } }
        }
        let when = at ?? to ?? (day == RTime.today() ? nil : b.at)
        answer(day, b, choice, project: project, rating: rating, items: items, note: String(note.prefix(300)), at: when,
               reason: reason, asleep: asleep, filed: true, open: open)
    }

    func began(_ day: String, _ b: RBlock, at: String) {
        change(day) { $0.started = ($0.started ?? [:]).merging([b.id: at]) { $1 } }
        if let a = answers(day)[b.key] {
            answer(day, b, a.choice, project: a.project, rating: a.rating, items: a.items, note: a.note, at: at, reason: a.reason ?? "", asleep: a.asleep, filed: true, open: a.isOpen)
        } else {
            countOnTime(day, b, at: at)
            write()
        }
    }
    private var silent = false

    func undo(_ a: RoutineAnswer) {
        guard saved.answers.contains(where: { $0.id == a.id }) else { return }
        for i in saved.answers.indices where saved.answers[i].day == a.day && saved.answers[i].block == a.block { saved.answers[i].gone = true }
        if let target = a.movedGymTo, dayData(target).type == "gym", answers(target).isEmpty,
           (dayData(target).started ?? [:]).isEmpty {
            change(target) { $0.type = a.previousGymType }
            send("/api/routine/change", ["what":"type","day":target,"type":type(target)])
        }
        let ids = blocks(a.day).filter { $0.key == a.block }.map { $0.id }
        change(a.day) { d in for id in ids { d.finished?[id] = nil } }
        if ["wake", "meal"].contains(blocks(a.day).first { $0.key == a.block }?.kind ?? "") {
            change(a.day) { d in for id in ids { d.begun?[id] = nil } }
        } else if !on().contains(where: { $0.day == a.day && $0.block.key == a.block }) {
            change(a.day) { d in for id in ids { d.begun?[id] = nil; d.started?[id] = nil } }
        }
        let next = RTime.add(a.day, 1)
        if a.block == "bed", dayData(next).late != nil, answers(next)["wake"] == nil { lateStart(next, nil) }
        write()
    }

    func move(_ day: String, _ block: RBlock, to at: String, every: Bool, push: Bool) {
        var p = plan(day)
        guard p.move(block.id, to: at, every: every, push: push) else { return }
        take(p)
        send("/api/routine/change", ["what": "move", "day": day, "block": block.id, "at": at,
                                     "scope": every && block.kind != "event" ? "every" : "today", "push": push])
        write()
    }

    func length(_ day: String, _ block: RBlock, _ mins: Int, every: Bool) {
        var p = plan(day)
        guard p.length(block.id, mins, every: every) else { return }
        take(p)
        send("/api/routine/change", ["what": "length", "day": day, "block": block.id, "minutes": mins,
                                     "scope": every && block.kind != "event" ? "every" : "today"])
        write()
    }

    func begun(_ day: String, _ b: RBlock) -> Bool { saved.days[day]?.begun?[b.id] == b.at }

    func start(_ day: String, id: String, at t: Date = Date()) {
        guard let was = blocks(day).first(where: { $0.id == id }), answers(day)[was.key] == nil else { return }
        let at = RTime.hhmm(rtMinutes(t)), b = begun(day, was) ? was : retime(day, was, at: at)
        switch b.kind {
        case "bed": toBed(day, b, at: at)
        case "gym": answer(day, b, "going", at: at)
        case "wake": answer(day, b, "up", at: at)
        case "meal": answer(day, b, "planned", at: at, open: true)
        default:
            guard !begun(day, b) else { return }
            change(day) { d in
                d.begun = (d.begun ?? [:]).merging([b.id: b.at]) { $1 }
                d.started = (d.started ?? [:]).merging([b.id: at]) { $1 }
                d.finished?[b.id] = nil
            }
            untick(day, b)
            countOnTime(day, b, at: at)
            write()
            finishOthers(day, b, at: at)
        }
    }

    private func retime(_ day: String, _ b: RBlock, at: String) -> RBlock {
        guard day == RTime.today(), answers(day)[b.key] == nil,
              !blocks(day).contains(where: { $0.key == b.key && $0.id != b.id }) else { return b }
        if let to = Routine.earlyTo(b, at: RTime.rel(at)) { return early(day, b, to: to) }
        guard let to = Routine.lateTo(b, at: RTime.rel(at)) else { return b }
        let there = RTime.clock(to)
        stretchBefore(day, b, to: there)
        var p = plan(day)
        guard p.delay(b.key, to: there, reason: "", note: "", now: at) else { return b }
        take(p)
        send("/api/routine/change", ["what": "delay", "day": day, "block": b.key, "at": there, "reason": "", "note": ""])
        return blocks(day).first { $0.id == b.id } ?? b
    }

    private func early(_ day: String, _ b: RBlock, to: Int) -> RBlock {
        for o in on() where o.day == day && o.open.isEmpty && !RoutinePlan.isSmall(o.block) && o.block.end > to
            && o.block.start < to && !blocks(day).contains(where: { $0.key == o.block.key && $0.id != o.block.id }) {
            length(day, o.block, max(5, to - o.block.start), every: false)
        }
        move(day, b, to: RTime.clock(to), every: false, push: true)
        return blocks(day).first { $0.id == b.id } ?? b
    }

    private func countOnTime(_ day: String, _ b: RBlock, at: String) {
        var p = plan(day)
        guard p.onTime(b.key, at: at) else { return }
        take(p)
        send("/api/routine/change", ["what": "on_time", "day": day, "block": b.key, "at": at])
    }

    func on(_ now: Date = Date()) -> [RoutineOn] {
        let day = RTime.today(now), d = dayData(day), ans = answers(day)
        guard !(d.started ?? [:]).isEmpty || ans.values.contains(where: { $0.choice == "going" }) else { return [] }
        let cur = RTime.nowRel(now), p = bare(day)
        var out: [RoutineOn] = []
        for b in p.blocks() where d.finished?[b.id] == nil && !p.isOff(b) {
            guard let s = startedAt(day, b) else { continue }
            let a = ans[b.key]
            if let a, !Routine.starts(b.kind, a.choice) { continue }
            let from = RTime.rel(s), until = Routine.until(b, from: from)
            let open = openEnd(day, b, now)
            guard !open.isEmpty || (RoutinePlan.isSmall(b) ? cur < until : begunAfter(day, b, from, in: p) == nil) else { continue }
            let mine = d.details?[b.key] ?? RoutineDetail()
            var o = RoutineOn(day: day, block: b, from: from, until: until, note: [b.project, noteOn(day, b)].filter { !$0.isEmpty }.joined(separator: ", "))
            o.open = open
            o.due = d.due(b)
            o.then = Routine.nextUp(b, in: p) { n in
                ans[n.key] != nil || startedAt(day, n) != nil || (d.ahead ?? []).contains(n.key)
                    || Routine.phase(n, begun: false, cur: cur, ring: settings.ringSet) == .over
            }
            if b.kind == "meal" { o.note = a?.isOpen == true ? "Add what you eat" : a?.choice == "planned" ? food(day, b) : a?.note ?? "" }
            if !mine.instead.isEmpty {
                o.instead = mine.instead
                o.note = "Instead of " + Self.low(b.title)
            }
            if b.kind == "work", let a, a.choice == "other" {
                o.instead = a.note.isEmpty ? "Something else" : a.note
                o.note = "Instead of " + Self.low(b.title)
            }
            out.append(o)
        }
        return out.sorted {
            let x = RoutinePlan.isSmall($0.block), y = RoutinePlan.isSmall($1.block)
            return x != y ? y : ($0.from, $0.block.start) > ($1.from, $1.block.start)
        }
    }

    func onNow(_ day: String, _ b: RBlock, _ now: Date = Date()) -> RoutineOn? { on(now).first { $0.day == day && $0.block.id == b.id } }

    func begunAfter(_ day: String, _ b: RBlock, _ from: Int, in p: RoutinePlan) -> Int? {
        let bed = answers(day)["bed"].flatMap { $0.choice == "bed" ? RTime.rel($0.at) : nil }
        let rest = p.blocks().compactMap { n -> Int? in
            guard n.id != b.id, n.kind != "wake", n.kind != "bed", !RoutinePlan.isSmall(n), !p.isOff(n), let s = startedAt(day, n) else { return nil }
            let at = RTime.rel(s)
            return (at, n.start) > (from, b.start) ? at : nil
        }
        return (rest + [bed].compactMap { $0 }.filter { $0 >= from }).min()
    }

    private func goesOn(_ day: String, _ b: RBlock) -> Bool { blocks(day).contains { $0.key == b.key && $0.start > b.start } }

    func finish(_ day: String, _ b: RBlock, at: String? = nil) {
        let when = at ?? RTime.hhmm(rtMinutes(Date())), said = answers(day)[b.key]
        guard goesOn(day, b) || (said != nil && said?.choice != "going") else {
            wrapUp(day, b, at: when)
            return
        }
        change(day) { $0.finished = ($0.finished ?? [:]).merging([b.id: when]) { $1 } }
        if !silent { Haptic.done() }
        write()
    }

    private func wrapUp(_ day: String, _ b: RBlock, at: String) {
        let d = detail(day, b)
        if d.instead.isEmpty {
            answer(day, b, "done", project: b.project, items: usualItems(day, b), note: workSaid(day, b) ?? noteOn(day, b), at: at)
        } else { insteadOf(day, b, d.instead, work: d.work, project: d.project, at: at) }
    }
    func setWork(_ fn: (inout [WorkItem]) -> Void) {
        var l = saved.work ?? []
        fn(&l)
        guard l != saved.work ?? [] else { return }
        saved.work = WorkRule.trim(l, today: RTime.today())
        write()
    }
    func setWorks(_ day: String, _ new: [String: String?], set: Bool = false) {
        change(day) { d in
            var w = d.works ?? [:]
            for (k, v) in new { w[k] = v }
            d.works = w.isEmpty ? nil : w
            if set { d.worksSet = true }
        }
        write()
    }
    func setDetail(_ day: String, _ b: RBlock, _ d: RoutineDetail) {
        change(day) { $0.details = ($0.details ?? [:]).merging([b.key: d]) { $1 } }
        write()
    }
    func setFood(_ day: String, _ meal: String, _ text: String?) {
        change(day) { d in
            var m = d.meals ?? [:]
            m[meal] = text
            d.meals = m.isEmpty ? nil : m
        }
        write()
    }
    func addProject(_ p: String) {
        saved.settings.projects.append(p)
        send("/api/routine/settings", ["projects": saved.settings.projects])
        write()
    }

    func setListed(_ day: String, _ b: RBlock, _ items: [String]) { UserDefaults.standard.set([day + "|" + b.key: items], forKey: "routine.listed") }

    func usualItems(_ day: String, _ b: RBlock) -> [String] {
        if !b.items.isEmpty, let own = UserDefaults.standard.dictionary(forKey: "routine.listed")?[day + "|" + b.key] as? [String] { return own }
        switch b.items {
        case "morning": return dayData(day).late?.short == true ? Routine.quickItems(settings.morning) : settings.morning
        case "night": return settings.night
        default: return []
        }
    }

    private func finishOthers(_ day: String, _ b: RBlock, at: String) {
        guard !RoutinePlan.isSmall(b) else { return }
        let was = silent, p = bare(day), ans = answers(day), d = dayData(day)
        silent = true; defer { silent = was }
        for o in p.blocks() where o.key != b.key && o.kind != "wake" && o.kind != "bed" && d.finished?[o.id] == nil && !p.isOff(o) {
            guard let s = startedAt(day, o), ans[o.key].map({ Routine.starts(o.kind, $0.choice) }) ?? true else { continue }
            let from = RTime.rel(s), small = RoutinePlan.isSmall(o)
            guard from <= RTime.rel(at) else { continue }
            let end = small ? min(RTime.rel(at), Routine.until(o, from: from)) : begunAfter(day, o, from, in: p) ?? RTime.rel(at)
            finish(day, o, at: RTime.clock(max(from, end)))
        }
    }

    func partly(_ day: String, _ b: RBlock) -> Bool { b.kind == "meal" && answers(day)[b.key]?.choice == "planned" && answers(day)[b.key]?.isOpen == false && food(day, b) != usualFood(day, b) }
    var aheadDays: [String] { saved.days.filter { !($0.value.ahead ?? []).isEmpty }.map { $0.key }.sorted() }
    func setAhead(_ day: String, _ marks: [String: Bool]) {
        change(day) { d in
            var keys = Set(d.ahead ?? [])
            for (k, on) in marks { if on { keys.insert(k) } else { keys.remove(k) } }
            d.ahead = keys.isEmpty ? nil : keys.sorted()
        }
        write()
    }
    private func untick(_ day: String, _ b: RBlock) {
        guard dayData(day).ahead != nil else { return }
        change(day) { d in d.ahead = d.ahead?.filter { $0 != b.key } }
    }

    func closeOver(_ now: Date = Date()) {
        fileAhead(now)
        let day = RTime.today(now), cur = RTime.nowRel(now), ans = answers(day)
        let was = silent
        silent = true; defer { silent = was }
        lapse(day, cur, now)
        for b in blocks(day) where dayData(day).finished?[b.id] == nil && !isOff(b, day) {
            guard b.kind != "wake", b.kind != "bed", ans[b.key] == nil || ans[b.key]?.choice == "going", let s = startedAt(day, b) else { continue }
            if !openEnd(day, b, now).isEmpty { continue }
            let from = RTime.rel(s), until = Routine.until(b, from: from)
            if b.kind == "gym" && cur >= until + Routine.grace(b) && neverLeft(day) { unstart(day, b); continue }
            guard let end = RoutinePlan.isSmall(b) ? (cur >= until ? until : nil) : begunAfter(day, b, from, in: bare(day)) else { continue }
            finish(day, b, at: RTime.clock(max(from, end)))
        }
    }

    private func lapse(_ day: String, _ cur: Int, _ now: Date) {
        guard day != RTime.today(now) || RoutineCalls.shared.since == nil else { return }
        let said = answers(day)
        var adjusted: [Routine.AlarmSlot]?
        for b in blocks(day) where said[b.key] == nil && Routine.lapsed(b, cur: cur, rang: dayData(day).held?[b.key].map { RTime.rel($0) }) {
            if adjusted == nil { adjusted = RoutineAlarms.shared.schedule(now) }
            if let due = adjusted?.first(where: { $0.day == day && $0.b.id == b.id }),
               now < due.at.addingTimeInterval(Double(b.mins) * 60) { continue }
            guard startedAt(day, b) == nil, !ticked(day, b), !isOff(b, day), waitsHome(day, b, now).map({ cur >= $0 }) ?? true,
                  !(dayData(day).lapsed ?? []).contains(b.key) else { continue }
            change(day) { $0.lapsed = ($0.lapsed ?? []) + [b.key] }
            answer(day, b, Routine.cancelChoice(b.kind), note: "Not taken", at: b.endClock, filed: true)
        }
    }

    func setAway(_ day: String, _ a: RoutineAway?, started at: String? = nil) {
        change(day) { d in
            d.away = a
            if let at { d.started = (d.started ?? [:]).merging(["gym": at]) { $1 } }
        }
        write()
    }
    func setCall(_ day: String, _ c: RoutineAway?, held: [String: String] = [:]) {
        change(day) { d in
            d.call = c
            if !held.isEmpty { d.held = (d.held ?? [:]).merging(held) { $1 } }
        }
        write()
    }
    #if targetEnvironment(simulator)
    func pretend(_ day: String, type t: String) { change(day) { $0.type = t }; write() }
    #endif
    func setGymPlace(_ on: Bool) { saved.settings.gymPlace = on ? nil : false; write() }
    func quietly(_ f: () -> Void) {
        let was = silent
        silent = true; defer { silent = was }
        f()
    }

    func canAdd(_ o: RoutineOn) -> Bool { o.open.isEmpty && !RoutinePlan.isSmall(o.block) && o.block.kind != "wind" && !goesOn(o.day, o.block) }
    func more(_ day: String, id: String, by n: Int = 15, now: Date = Date()) {
        guard let o = on(now).first(where: { $0.day == day && $0.block.id == id }), canAdd(o) else { return }
        let all = blocks(day).filter { $0.key == o.block.key }.sorted { $0.start < $1.start }
        guard let first = all.first else { return }
        let to = (max(o.until, RTime.nowRel(now)) + n + 4) / 5 * 5
        length(day, first, all.map { $0.mins }.reduce(0, +) + max(5, to - o.block.end), every: false)
        Haptic.done()
    }

    func unstart(_ day: String, _ b: RBlock) {
        if let a = answers(day)[b.key], a.choice == "going" { undo(a) }
        change(day) { d in d.begun?[b.id] = nil; d.started?[b.id] = nil; d.finished?[b.id] = nil }
        write()
    }

    func rate(_ day: String, _ b: RBlock, _ stars: Int?) {
        guard let a = answers(day)[b.key], a.choice == "done" else { return }
        answer(day, b, a.choice, project: a.project, rating: stars, items: a.items, note: a.note, at: a.at, filed: true)
    }
    static func asksStars(_ b: RBlock) -> Bool { b.rate == "focus" || b.rate == "workout" }

    func live() {
        #if targetEnvironment(simulator)
        if Shots.on { return }
        #endif
        let keep = UserDefaults.standard
        let o = on().first
        guard let n = waiting(bed: true).map({ waitCard($0, o) }) ?? o.map({ liveCard($0) }) else {
            if keep.data(forKey: LiveTimer.dayKey) != nil {
                keep.removeObject(forKey: LiveTimer.dayKey)
                LiveTimer.show("day", start: false)
            }
            return
        }
        guard let data = try? JSONEncoder().encode(n) else { return }
        keep.set(data, forKey: LiveTimer.dayKey)
        LiveTimer.show("day", start: keep.string(forKey: LiveTimer.dayShown) != n.tag)
    }
    func liveCard(_ o: RoutineOn) -> DayNow {
        let next = o.then.map { wait(o.day, $0, o) }
        if !o.open.isEmpty {
            return DayNow(tag: o.tag, title: o.title, icon: Routine.icon(o.block), line: o.open == "out" ? "Ends when you're back home" : o.open == "game" ? "Ends when you stop" : "Ends when you hang up",
                          more: false, gym: o.block.kind == "gym", start: o.start,
                          end: o.start.addingTimeInterval(Double(Routine.longest) * 60), open: o.open, next: next)
        }
        let then = o.then.map { "then " + Self.low($0.title) }
        return DayNow(tag: o.tag, title: o.title, icon: Routine.icon(o.block), line: "Until " + RTime.clock(o.last) + (then.map { ", " + $0 } ?? ""),
                      more: canAdd(o), gym: o.block.kind == "gym", start: o.start, end: o.to, next: next)
    }
    func waitCard(_ b: RBlock, _ o: RoutineOn?) -> DayNow {
        let day = RTime.today(), w = wait(day, b, o), at = RTime.moment(day, b.at) ?? Date()
        return DayNow(tag: w.tag, title: w.title, icon: w.icon, line: w.line, more: false, gym: false, start: at,
                      end: at.addingTimeInterval(Double(Routine.longest) * 60), wait: w)
    }
    private func wait(_ day: String, _ b: RBlock, _ o: RoutineOn?) -> DayWait {
        let eats = b.kind == "meal" ? food(day, b) : ""
        return DayWait(tag: day + "|" + b.id, title: b.bare, icon: Routine.icon(b), line: !eats.isEmpty ? eats : o.map { $0.title + " is still on" } ?? "Until " + b.endClock,
                       at: b.at, yes: Routine.press(b.kind).text, early: startWord(b))
    }
    func startWord(_ b: RBlock) -> String { b.kind == "bed" ? Routine.press(b.kind).text : "Start " + Self.low(b.bare) }
    static func low(_ title: String) -> String {
        let t = title.components(separatedBy: " · ")[0]
        return t.hasPrefix("PC ") ? t : t.prefix(1).lowercased() + t.dropFirst()
    }

    func liveButton(_ tag: String, _ act: String) async {
        closeOver()
        let p = tag.split(separator: "|").map(String.init)
        if p.count > 1, p[0] == RTime.today(), let b = blocks(p[0]).first(where: { $0.id == p[1] }) {
            switch act {
            case "more": if on().contains(where: { $0.tag == tag }) { more(p[0], id: b.id) }
            case "start":
                start(p[0], id: b.id)
                RtInputs.shared.want(p[0], b.id)
            case "cancel" where answers(p[0])[b.key] == nil:
                cancel(p[0], b)
                if answers(p[0])[b.key] != nil { askWhy(p[0], b) }
            default: break
            }
            RtInputs.after { await RoutineSync.shared.hush(p[0], b.key) }
        }
        live()
        await RoutineAlarms.shared.apply()
        await LiveTimer.settled()
        RtInputs.after { await RoutineStore.shared.flush() }
    }

    func startNow(_ day: String, id: String) -> Bool {
        guard day == RTime.today(), let b = blocks(day).first(where: { $0.id == id }), step(day, b).direct else { return false }
        start(day, id: id)
        Haptic.done()
        RtInputs.shared.want(day, id)
        Task { await RoutineSync.shared.hush(day, b.key) }
        return true
    }

    func toBed(_ day: String, _ b: RBlock, at: String) {
        answer(day, b, "bed", at: at)
        if let l = lateWake(day, bed: at) { lateStart(RTime.add(day, 1), l) }
    }

    @discardableResult
    func silence(_ day: String, _ block: RBlock, now: Date = Date()) -> Bool {
        guard let b = blocks(day).first(where: { $0.id == block.id }), b.at == block.at,
              answers(day)[b.key] == nil, !settled(day, b), !isOff(b, day),
              let edit = RoutineAlarmChange(silence: b, day: day, now: now) else { return false }
        change(day) { d in d.alarmChanges = (d.alarmChanges ?? [:]).merging([b.id: edit]) { $1 } }
        write()
        return true
    }

    func stop(_ day: String, id: String, at t: Date = Date()) {
        guard let b = blocks(day).first(where: { $0.id == id }), answers(day)[b.key] == nil, !begun(day, b) else { return }
        let at = RTime.hhmm(rtMinutes(t))
        guard dayData(day).stopped?[b.id]?.last != at else { return }
        change(day) { d in
            var all = d.stopped ?? [:]
            all[b.id] = Array((all[b.id] ?? []).suffix(9)) + [at]
            d.stopped = all
        }
        write()
    }
    func stops(_ day: String, _ b: RBlock) -> [String] {
        (dayData(day).stopped?[b.id] ?? []).filter { RTime.rel($0) >= b.start }
    }
    func startedAt(_ day: String, _ b: RBlock) -> String? {
        if begun(day, b) { return dayData(day).started?[b.id] }
        guard let a = answers(day)[b.key] else { return nil }
        if let s = dayData(day).started?[b.id], RTime.rel(s) >= b.start - 60 { return s }
        return a.choice == "going" && b.of.isEmpty ? a.at : nil
    }
    func ranLine(_ day: String, _ b: RBlock) -> String? {
        guard let s = startedAt(day, b), let e = dayData(day).finished?[b.id] else { return nil }
        let n = RTime.rel(e) - RTime.rel(s)
        return n > 0 ? s + " to " + e + ", " + Routine.span(n) : nil
    }
    func startedLine(_ day: String, _ b: RBlock) -> String? {
        guard let s = startedAt(day, b) else { return nil }
        let by = RTime.rel(s) - (dayData(day).due(b) ?? b.start)
        return "Started " + s + (by > Routine.onTime ? ", " + Routine.span(by) + " late" : "")
    }

    func phase(_ day: String, _ b: RBlock, _ now: Date = Date()) -> Routine.Phase {
        let today = RTime.today(now)
        if b.kind == "bed", RTime.add(day, 1) == today, answers(today)["wake"] == nil,
           let up = wakeTime(after: day), RTime.nowRel(now) < RTime.rel(up) { return .start }
        if day != today { return day < today ? .over : .start }
        if startedAt(day, b) != nil, onNow(day, b, now) != nil { return .on }
        if b.kind == "bed" || b.kind == "wake" { return .start }
        if dayData(day).finished?[b.id] != nil || startedAt(day, b) != nil { return .over }
        return Routine.phase(b, begun: false, cur: RTime.nowRel(now), ring: settings.ringSet)
    }

    func step(_ day: String, _ b: RBlock, _ now: Date = Date()) -> (title: String, direct: Bool) {
        let p = phase(day, b, now)
        if p == .over && b.kind != "bed" && b.kind != "wake" { return ("Log it", false) }
        if p == .on { return ("Details", false) }
        return (Routine.press(b.kind).text, b.kind != "bed")
    }

    func explain(_ day: String, _ b: RBlock, reason: String, note: String) {
        if reason.isEmpty && note.isEmpty { stop(day, id: b.id) } else { delay(day, b, to: b.at, reason: reason, note: note) }
    }

    func settleDay(_ now: Date = Date()) {
        let day = RTime.add(RTime.today(now), -1), key = "routine.settled"
        guard UserDefaults.standard.string(forKey: key) != day else { return }
        UserDefaults.standard.set(day, forKey: key)
        quietly { lapse(day, 1440, now) }
        let ans = answers(day)
        for b in blocks(day) where b.of.isEmpty && (ans[b.key] == nil || ans[b.key]?.choice == "going") && startedAt(day, b) != nil && !isOff(b, day) {
            wrapUp(day, b, at: dayData(day).finished?[b.id] ?? b.endClock)
        }
    }

    func delay(_ day: String, _ block: RBlock, to at: String, reason: String, note: String = "") {
        stretchBefore(day, block, to: at)
        var p = plan(day)
        guard p.delay(block.key, to: at, reason: reason, note: note, now: RTime.clock(RTime.nowRel())) else { return }
        take(p)
        untick(day, block)
        send("/api/routine/change", ["what": "delay", "day": day, "block": block.key, "at": at, "reason": reason, "note": note])
        if !silent { Haptic.done() }
        write()
    }

    private func stretchBefore(_ day: String, _ next: RBlock, to at: String) {
        guard day == RTime.today() else { return }
        let n = blocks(day).first { $0.id == next.id } ?? next
        for s in Routine.stretch(on().filter { $0.day == day }, next: n, to: RTime.rel(at)) {
            length(day, s.block, s.mins, every: false)
        }
    }

    func saveExtra(_ day: String, _ x: RoutineExtra) {
        var e = x
        e.name = String(x.name.trimmingCharacters(in: .whitespacesAndNewlines).prefix(60))
        e.mins = max(5, min(x.mins, 960, 1440 - RTime.rel(x.at)))
        guard !e.name.isEmpty, RTime.mins(e.at) != nil else { return }
        guard (settings.extra ?? []).count < 40 || (settings.extra ?? []).contains(where: { $0.id == e.id }) else { return }
        var p = plan(day)
        p.setExtra(e)
        take(p)
        send("/api/routine/change", ["what": "extra", "day": day, "id": e.id, "name": e.name, "at": e.at, "minutes": e.mins,
                                     "ring": e.ring, "days": e.days, "only": e.only])
        Haptic.done()
        write()
    }

    func removeExtra(_ day: String, _ id: String) {
        var p = plan(day)
        p.removeExtra(id)
        take(p)
        send("/api/routine/change", ["what": "extra_off", "day": day, "id": id])
        write()
    }

    func resetTimes(_ day: String, every: Bool) {
        var p = plan(day)
        p.reset(every: every)
        take(p)
        send("/api/routine/change", ["what": "reset", "day": day, "scope": every ? "every" : "today"])
        Haptic.done()
        write()
    }

    func setRinging(_ r: RoutineRinging) {
        saved.settings.ringing = r
        send("/api/routine/settings", ["ringing": ["secs": r.secs, "every": r.every, "times": r.times, "pc": r.pc]])
        write()
    }

    @discardableResult
    func apply(_ act: [String: Any]) -> Bool {
        guard let what = act["what"] as? String, let day = act["day"] as? String, let id = act["block"] as? String,
              RTime.date(day) != nil, let b = blocks(day).first(where: { $0.id == id }) ?? blocks(day).first(where: { $0.key == id }) else { return false }
        let at = act["at"] as? String ?? "", reason = act["reason"] as? String ?? "", note = act["note"] as? String ?? ""
        let open = answers(day)[b.key].map { $0.choice == "going" } ?? true
        switch what {
        case "answer":
            let choice = act["choice"] as? String ?? ""
            guard open, (Routine.choices[b.kind] ?? []).contains(where: { $0.0 == choice }) else { return false }
            let when = (act["t"] as? NSNumber).map { RTime.hhmm(rtMinutes(Date(timeIntervalSince1970: $0.doubleValue / 1000))) }
            if b.id == "bed" && choice == "bed", let when { toBed(day, b, at: when) } else { answer(day, b, choice, project: b.project, note: choice == "done" ? noteOn(day, b) : "", at: when, open: choice == "planned") }
        case "cancel":
            guard open else { return false }
            cancel(day, b, reason: reason, note: note)
        case "delay":
            if at == b.at { explain(day, b, reason: reason, note: note) } else { delay(day, b, to: at, reason: reason, note: note) }
        case "move": move(day, b, to: at, every: false, push: true)
        case "length":
            guard let n = (act["mins"] as? NSNumber)?.intValue else { return false }
            length(day, b, n, every: false)
        default: return false
        }
        return true
    }

    func isLate(_ day: String, _ b: RBlock, _ now: Date = Date()) -> Bool {
        guard b.ring, b.of.isEmpty, day == RTime.today(now), answers(day)[b.key] == nil, !settled(day, b), !isOff(b, day) else { return false }
        let cur = RTime.nowRel(now)
        guard cur > b.start + Routine.onTime else { return false }
        return cur >= b.start + settings.ringSet.every || (cur >= b.start && !stops(day, b).isEmpty)
    }

    func cancel(_ day: String, _ block: RBlock, reason: String = "", note: String = "") {
        if block.kind == "event" && offTheDay(day, block) { removeEvent(day, block.id); return }
        answer(day, block, Routine.cancelChoice(block.kind), note: note, reason: reason)
    }
    func offTheDay(_ day: String, _ b: RBlock) -> Bool {
        guard b.kind == "event", answers(day)[b.key] == nil, phase(day, b) != .over, let e = (dayData(day).events ?? []).first(where: { $0.id == b.id }) else { return false }
        return day != RTime.today() || b.start > RTime.nowRel() || !e.covers.isEmpty || (dayData(day).pauses ?? [:]).contains { $0.value.by == e.id }
    }
    func drop(_ day: String, _ b: RBlock) -> Bool {
        let a = answers(day)[b.key]
        if a == nil || a?.choice == "going" || onNow(day, b) != nil { withAnimation { cancel(day, b) } }
        Task { await RoutineSync.shared.hush(day, b.key) }
        return answers(day)[b.key] != nil
    }
    func askWhy(_ day: String, _ b: RBlock) {
        RtInputs.shared.close()
        askDay = day
        askBlock = b.id
        askWhat = "cancel"
        MooLink.shared.tab = "routineask"
    }

    func saveEvent(_ day: String, _ ev: RoutineEvent, told: Bool = true) {
        var e = ev
        e.name = String(ev.name.trimmingCharacters(in: .whitespacesAndNewlines).prefix(60))
        e.mins = max(5, min(ev.mins, 960, 1440 - RTime.rel(ev.at)))
        guard !e.name.isEmpty, RTime.mins(e.at) != nil else { return }
        change(day) { d in
            var list = (d.events ?? []).filter { $0.id != e.id }
            list.append(e)
            d.events = list
        }
        send("/api/routine/change", ["what": "event", "day": day, "id": e.id, "name": e.name, "at": e.at, "minutes": e.mins, "covers": e.covers])
        if told { Haptic.done() }
        write()
        guard told else { return }
        if let b = blocks(day).first(where: { $0.id == e.id }), let end = RTime.moment(day, b.at)?.addingTimeInterval(Double(b.mins) * 60), end <= Date() {
            answer(day, b, "done", at: b.endClock)
        }
    }

    func removeEvent(_ day: String, _ id: String) {
        if id.hasPrefix(Routine.playID) { RoutinePlay.shared.forget(day, id) }
        change(day) { d in
            d.events = (d.events ?? []).filter { $0.id != id }
            d.pauses = (d.pauses ?? [:]).filter { $0.value.by != id }
        }
        send("/api/routine/change", ["what": "event_off", "day": day, "id": id])
        write()
    }

    func uncover(_ day: String, _ block: RBlock) {
        guard var e = covering(block, day) else { return }
        e.covers.removeAll { $0 == block.key }
        saveEvent(day, e)
    }

    func endDay(_ day: String, from block: RBlock?, reason: String, note: String, keep: Bool) {
        var from = ""
        if day == RTime.today() {
            let cur = RTime.nowRel(), ans = answers(day)
            let open = blocks(day).first { $0.end > cur && ans[$0.key] == nil && $0.kind != "event" }
            from = RTime.clock(min(cur, open?.start ?? cur))
        }
        if let b = block, !(keep && Routine.kept.contains(b.kind)), b.kind == "event" || answers(day)[b.key] == nil { cancel(day, b) }
        setOff([day], reason: reason, note: note, from: from, keep: keep)
    }

    func shift(_ day: String, by minutes: Int) {
        change(day) { $0.shift = max(-240, min(360, minutes)); $0.pauses = nil }
        send("/api/routine/change", ["what": "shift", "day": day, "minutes": minutes])
        write()
    }

    func sundayStart(_ day: String, at: String) {
        guard type(day) == "sunday", RTime.mins(at) != nil else { return }
        change(day) { $0.sunStart = at; $0.pauses = nil }
        send("/api/routine/change", ["what": "sunday", "day": day, "at": at])
        write()
    }

    func setProject(_ day: String, _ block: RBlock, _ project: String, every: Bool) {
        let p = String(project.trimmingCharacters(in: .whitespacesAndNewlines).prefix(60))
        if every {
            saved.settings.focusProject = p
            send("/api/routine/settings", ["focus_project": p])
        } else {
            change(day) { $0.projects[block.key] = p }
            send("/api/routine/change", ["what": "project", "day": day, "block": block.key, "project": p])
        }
        if !p.isEmpty && !saved.settings.projects.contains(p) {
            saved.settings.projects.append(p)
            send("/api/routine/settings", ["projects": saved.settings.projects])
        }
        write()
    }

    func setOff(_ days: [String], reason: String, note: String, from: String, keep: Bool) {
        for (i, d) in days.enumerated() { change(d) { $0.off = RoutineOff(reason: reason, note: note, from: i == 0 ? from : "", keep: keep) } }
        send("/api/routine/change", ["what": "off", "days": days, "reason": reason, "note": note, "start": from, "keep": keep])
        write()
    }

    func back(_ day: String) {
        change(day) { $0.off = nil }
        send("/api/routine/change", ["what": "back", "day": day])
        write()
    }

    func setList(_ which: String, _ items: [String]) {
        let clean = items.map { $0.trimmingCharacters(in: .whitespaces) }.filter { !$0.isEmpty }
        if which == "morning" { saved.settings.morning = clean } else { saved.settings.night = clean }
        send("/api/routine/settings", [which: clean])
        write()
    }

    func setMeal(_ meal: String, _ text: String) {
        saved.settings.meals[meal] = text
        send("/api/routine/settings", ["meals": [meal: text]])
        write()
    }

    func setRing(_ block: String, _ on: Bool) {
        saved.settings.ring[block] = on
        send("/api/routine/settings", ["ring": [block: on]])
        write()
    }

    func setOffice(_ o: RoutineOffice) {
        saved.settings.office = o
        send("/api/routine/settings", ["office": ["enabled": o.enabled, "days": o.days, "start": o.start, "end": o.end, "travel": o.travel]])
        write()
    }

    struct WeekDay: Identifiable { var id: String { day }; let day: String; let type: String; let off: RoutineOff?
        let answered: Int; let rings: Int; let work: [String: Int]; let events: Int; let sleep: Int?; let focus: [Int]
        var late: [String] = []
        var slept: Int? }

    func week(ending day: String = RTime.today()) -> [WeekDay] {
        (0..<7).reversed().map { i in
            let d = RTime.add(day, -i), list = blocks(d), ans = answers(d)
            var work: [String: Int] = [:]
            for b in list {
                guard let a = ans[b.key] else { continue }
                if a.isInstead && a.items.contains(RoutineAnswer.workMark) {
                    work[a.note.components(separatedBy: ": ")[0], default: 0] += b.mins
                    continue
                }
                guard b.kind == "work", a.choice == "done" else { continue }
                let p = a.project.isEmpty ? b.project : a.project
                let k = (Routine.workNames[b.work] ?? "Work") + ((b.work == "focus" || b.work == "mixed") && !p.isEmpty ? " · " + p : "")
                work[k, default: 0] += b.mins
            }
            let rings = list.filter { Routine.asks($0) && (ans[$0.id] != nil || !isOff($0, d)) }
            let events = list.filter { $0.kind == "event" }.map { $0.mins }.reduce(0, +)
            return WeekDay(day: d, type: type(d), off: dayData(d).off, answered: rings.filter { ans[$0.id] != nil }.count,
                           rings: rings.count, work: work, events: events, sleep: ans["wake"]?.rating,
                           focus: list.filter { $0.rate == "focus" && $0.of.isEmpty }.compactMap { ans[$0.id]?.rating },
                           late: (dayData(d).delays ?? []).map { $0.reason } + ans.values.compactMap { $0.reason }, slept: slept(d))
        }
    }

    private func send(_ path: String, _ body: [String: Any]) {
        guard let data = try? JSONSerialization.data(withJSONObject: body) else { return }
        saved.queue.append(Op(path: path, body: data))
        if saved.queue.count > 400 { saved.queue.removeFirst(saved.queue.count - 400) }
        Task { await flush() }
    }

    private var flushing = false
    func flush() async {
        guard !flushing else { return }
        flushing = true
        defer { flushing = false }
        while let op = saved.queue.first {
            guard let body = (try? JSONSerialization.jsonObject(with: op.body)) as? [String: Any] else { saved.queue.removeFirst(); continue }
            let got = await MooLink.shared.postJSON(op.path, body)
            let gone = got.code == 404 && got.why.lowercased().contains("no such")
            if got.code == 200 || gone || (got.code >= 400 && got.code < 500 && got.code != 404 && got.code != 401) {
                saved.queue.removeFirst()
            } else { break }
        }
        if let data = try? JSONEncoder().encode(saved) { try? data.write(to: file, options: .atomic) }
    }

    private var told = ""
    func tick() {
        RoutineCalls.shared.look()
        closeCall()
        played()
        closeOver()
        let c = card()
        if c != told { told = c; TabState.shared.tellRoutine(c); live() }
    }

    func tellPage() {
        told = card()
        if !told.isEmpty { TabState.shared.tellRoutine(told) }
    }

    func cardLine(_ day: String, _ b: RBlock) -> String {
        if b.kind == "meal", !food(day, b).isEmpty { return RtPlan.text(parts(day, b)) }
        return ["wake", "bed"].contains(b.kind) ? "" : Routine.span(b.mins) + ", until " + b.endClock
    }

    func after(_ b: RBlock) -> RBlock? {
        let day = RTime.today(), ans = answers(day)
        return blocks(day).first { x in x.start > b.start && x.id != b.id && !isOff(x, day) && ans[x.key] == nil && !begun(day, x) }
    }

    private func card() -> String {
        let day = RTime.today(), run = on(), n = run.isEmpty ? next() : upcoming(), wait = toAnswer(), off = dayData(day).off
        var card: [String: Any] = ["day": day, "type": type(day), "wait": wait.map { $0.title },
                                   "open": wait.map { b -> [String: Any] in
                                       let s = step(day, b)
                                       return ["id": b.id, "title": b.title, "at": b.at, "late": isLate(day, b), "go": s.title, "direct": s.direct, "sub": cardLine(day, b)]
                                   }]
        if let n {
            card["next"] = ["id": n.id, "title": n.title, "low": Self.low(n.title), "at": n.at, "kind": n.kind, "sub": cardLine(day, n),
                            "start": Int((RTime.moment(day, n.at) ?? Date()).timeIntervalSince1970 * 1000)] as [String: Any]
            if run.isEmpty, let m = after(n) { card["then"] = ["title": m.title, "low": Self.low(m.title), "at": m.at] }
        }
        card["on"] = run.map { o -> [String: Any] in
            ["id": o.block.id, "title": o.title, "note": o.note, "line": o.line, "more": canAdd(o), "open": o.open,
             "start": Int(o.start.timeIntervalSince1970 * 1000), "end": Int(o.end.timeIntervalSince1970 * 1000)]
        }
        if let off { card["off"] = Routine.reasonName(off.reason).lowercased() }
        if let s = sleepDelayed() {
            card["night"] = "Sleep delayed since " + s.since
        } else if let a = inBed() { card["night"] = "In bed since " + a.at + (wakeTime(after: day).map { " · up at " + $0 } ?? "") }
        card["gymCancelled"] = gymCancelled(day)
        card["week"] = week(ending:day).map { row -> [String:Any] in
            let d = row.day
            let meals = blocks(d).filter { $0.kind == "meal" && $0.of.isEmpty && !isOff($0,d) && (d != day || $0.start <= RTime.nowRel()) }
            let foods = meals.flatMap { ate(d,$0) }
            var gap = 0.0
            if let last = meals.last {
                let portion = ate(d,last)
                let value = short(d,last,kcal:portion.map(\.kcal).reduce(0,+),protein:portion.map(\.protein).reduce(0,+))
                gap = value.meal + value.before
            }
            return ["day":d,"work":row.work,"protein":Int(foods.map(\.protein).reduce(0,+).rounded()),
                    "logged":!foods.isEmpty,"gap":Int(gap.rounded())]
        }
        guard let data = try? JSONSerialization.data(withJSONObject: card, options: .sortedKeys) else { return "" }
        return String(data: data, encoding: .utf8) ?? ""
    }
}
