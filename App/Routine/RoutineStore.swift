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
    }
    struct Op: Codable { var path: String; var body: Data }

    @Published private(set) var saved = Saved()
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
    }

    var settings: RoutineSettings { saved.settings }

    private func write() {
        if let data = try? JSONEncoder().encode(saved) { try? data.write(to: file, options: .atomic) }
        RoutineAlarms.shared.reschedule()
        RoutineSync.shared.changed()
        tellPage()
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
        if wd == "sun" { return "sunday" }
        return gymDays().contains(wd) ? "gym" : "rest"
    }

    func plan(_ day: String) -> RoutinePlan {
        let done = Set(answers(day).filter { $0.value.choice != "going" }.map { $0.key })
        return RoutinePlan(day: day, type: type(day), settings: settings, data: dayData(day), done: done)
    }

    private func bare(_ day: String) -> RoutinePlan { RoutinePlan(day: day, type: type(day), settings: settings, data: dayData(day)) }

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
        return RoutineTips.tip(b, day: day, bed: bedTime(day))
    }

    func toAnswer(_ now: Date = Date()) -> [RBlock] {
        let day = RTime.today(now), ans = answers(day), cur = RTime.nowRel(now)
        return blocks(day).filter { Routine.asks($0) && $0.start <= cur && ans[$0.id] == nil && !isOff($0, day) }
    }

    func next(_ now: Date = Date()) -> RBlock? {
        let day = RTime.today(now), cur = RTime.nowRel(now), ans = answers(day)
        return blocks(day).first { b in
            b.end > cur && !isOff(b, day) && (ans[b.key] == nil || ans[b.key]?.choice == "going")
        }
    }

    func sleepDelayed(_ now: Date = Date()) -> (bed: RBlock, since: String)? {
        let day = RTime.today(now)
        guard let b = blocks(day).first(where: { $0.id == "bed" }), answers(day)["bed"] == nil, !isOff(b, day) else { return nil }
        let since = bedSince(day)
        return RTime.nowRel(now) >= RTime.rel(since) + b.mins ? (b, since) : nil
    }

    func bedSince(_ day: String) -> String {
        let at = bedTime(day), was = (dayData(day).delays ?? []).first { $0.block == "bed" }?.from ?? at
        return RTime.rel(was) < RTime.rel(at) ? was : at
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
        guard let a = answers(RTime.today(now))["bed"], a.choice == "bed", next(now) == nil else { return nil }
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

    func answer(_ day: String, _ block: RBlock, _ choice: String, project: String = "", rating: Int? = nil,
                items: [String] = [], note: String = "", at: String? = nil, reason: String = "") {
        let when = at ?? RTime.hhmm(Calendar.current.component(.hour, from: Date()) * 60 + Calendar.current.component(.minute, from: Date()))
        var a = RoutineAnswer(day: day, block: block.key, choice: choice, project: project, rating: rating, items: items, note: note, at: when)
        if !reason.isEmpty { a.reason = reason }
        if dayData(day).type == nil { let t = type(day); change(day) { $0.type = t } }
        saved.answers.append(a)
        if block.kind == "gym" && choice == "tomorrow" {
            let next = RTime.add(day, 1)
            change(next) { $0.type = "gym" }
            send("/api/routine/change", ["what": "type", "day": next, "type": "gym"])
        }
        var body: [String: Any] = ["day": day, "block": block.key, "choice": choice, "project": project, "items": items,
                                   "note": note, "at": when]
        if let r = rating { body["rating"] = r }
        if !reason.isEmpty { body["reason"] = reason }
        send("/api/routine/answer", body)
        Haptic.done()
        write()
    }

    func undo(_ a: RoutineAnswer) {
        guard let i = saved.answers.firstIndex(where: { $0.id == a.id }) else { return }
        saved.answers[i].gone = true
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

    func begin(_ day: String, _ b: RBlock) {
        guard !Routine.stays.contains(b.kind), !begun(day, b) else { return }
        change(day) { $0.begun = ($0.begun ?? [:]).merging([b.id: b.at]) { $1 } }
        write()
    }
    func begin(_ day: String, id: String) {
        if let b = blocks(day).first(where: { $0.id == id }) { begin(day, b) }
    }
    func begun(_ day: String, _ b: RBlock) -> Bool { saved.days[day]?.begun?[b.id] == b.at }

    func delay(_ day: String, _ block: RBlock, to at: String, reason: String, note: String = "") {
        var p = plan(day)
        guard p.delay(block.key, to: at, reason: reason, note: note, now: RTime.clock(RTime.nowRel())) else { return }
        take(p)
        send("/api/routine/change", ["what": "delay", "day": day, "block": block.key, "at": at, "reason": reason, "note": note])
        Haptic.done()
        write()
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
            answer(day, b, choice, project: b.project, at: when)
            if b.id == "bed", let when, let l = lateWake(day, bed: when) { lateStart(RTime.add(day, 1), l) }
        case "cancel":
            guard open else { return false }
            cancel(day, b, reason: reason, note: note)
        case "delay": delay(day, b, to: at, reason: reason, note: note)
        case "move": move(day, b, to: at, every: false, push: true)
        case "length":
            guard let n = (act["mins"] as? NSNumber)?.intValue else { return false }
            length(day, b, n, every: false)
        default: return false
        }
        return true
    }

    func isLate(_ day: String, _ b: RBlock, _ now: Date = Date()) -> Bool {
        guard Routine.asks(b), day == RTime.today(now), answers(day)[b.key] == nil, !isOff(b, day) else { return false }
        return RTime.nowRel(now) >= b.start + settings.ringSet.every
    }

    func cancel(_ day: String, _ block: RBlock, reason: String = "", note: String = "") {
        if block.kind == "event" { removeEvent(day, block.id); return }
        answer(day, block, Routine.cancelChoice(block.kind), note: note, reason: reason)
    }

    func saveEvent(_ day: String, _ ev: RoutineEvent) {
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
        Haptic.done()
        write()
        if let b = blocks(day).first(where: { $0.id == e.id }), let end = RTime.moment(day, b.at)?.addingTimeInterval(Double(b.mins) * 60), end <= Date() {
            answer(day, b, "done", at: b.endClock)
        }
    }

    func removeEvent(_ day: String, _ id: String) {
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
        var late: [String] = [] }

    func week(ending day: String = RTime.today()) -> [WeekDay] {
        (0..<7).reversed().map { i in
            let d = RTime.add(day, -i), list = blocks(d), ans = answers(d)
            var work: [String: Int] = [:]
            for b in list where b.kind == "work" {
                guard let a = ans[b.key], a.choice == "done" else { continue }
                let p = a.project.isEmpty ? b.project : a.project
                let k = (Routine.workNames[b.work] ?? "Work") + ((b.work == "focus" || b.work == "mixed") && !p.isEmpty ? " · " + p : "")
                work[k, default: 0] += b.mins
            }
            let rings = list.filter { Routine.asks($0) && (ans[$0.id] != nil || !isOff($0, d)) }
            let events = list.filter { $0.kind == "event" }.map { $0.mins }.reduce(0, +)
            return WeekDay(day: d, type: type(d), off: dayData(d).off, answered: rings.filter { ans[$0.id] != nil }.count,
                           rings: rings.count, work: work, events: events, sleep: ans["wake"]?.rating,
                           focus: list.filter { $0.rate == "focus" && $0.of.isEmpty }.compactMap { ans[$0.id]?.rating },
                           late: (dayData(d).delays ?? []).map { $0.reason } + ans.values.compactMap { $0.reason })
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
        let c = card()
        if c != told { told = c; TabState.shared.tellRoutine(c) }
    }

    func tellPage() {
        told = card()
        if !told.isEmpty { TabState.shared.tellRoutine(told) }
    }

    private func card() -> String {
        let day = RTime.today(), n = next(), wait = toAnswer(), off = dayData(day).off
        var card: [String: Any] = ["day": day, "type": type(day), "wait": wait.map { $0.title },
                                   "open": wait.map { ["id": $0.id, "title": $0.title, "at": $0.at, "late": isLate(day, $0)] as [String: Any] }]
        if let n { card["next"] = ["title": n.title, "at": n.at, "end": n.endClock, "kind": n.kind] }
        if let off { card["off"] = Routine.reasonName(off.reason).lowercased() }
        if let s = sleepDelayed() {
            card["night"] = "Sleep delayed since " + s.since
        } else if let a = inBed() { card["night"] = "In bed since " + a.at + (wakeTime(after: day).map { " · up at " + $0 } ?? "") }
        guard let data = try? JSONSerialization.data(withJSONObject: card, options: .sortedKeys) else { return "" }
        return String(data: data, encoding: .utf8) ?? ""
    }
}
