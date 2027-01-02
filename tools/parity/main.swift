import Foundation

struct Step: Decodable {
    var what: String
    var block: String?
    var at: String?
    var mins: Int?
    var every: Bool?
    var only: String?
    var days: [String]?
    var name: String?
    var covers: [String]?
    var minutes: Int?
    var short: Bool?
}
struct Case: Decodable {
    var name: String
    var day: String
    var type: String
    var done: [String]
    var steps: [Step]
    var want: [String]
}

let data = try! Data(contentsOf: URL(fileURLWithPath: CommandLine.arguments[1]))
let cases = try! JSONDecoder().decode([Case].self, from: data)
var bad = 0
for c in cases {
    var p = RoutinePlan(day: c.day, type: c.type, settings: RoutineSettings(), data: RoutineDay(), done: Set(c.done))
    for s in c.steps {
        let every = s.every ?? false
        switch s.what {
        case "move": p.move(s.block!, to: s.at!, every: every)
        case "length": p.length(s.block!, s.mins!, every: every)
        case "extra":
            p.setExtra(RoutineExtra(id: s.block!, name: s.name!, at: s.at!, mins: s.mins!, ring: true, days: s.days ?? [], only: s.only ?? ""))
        case "extra_off": p.removeExtra(s.block!)
        case "event":
            p.data.events = (p.data.events ?? []) + [RoutineEvent(id: s.block!, name: s.name!, at: s.at!, mins: s.mins!, covers: s.covers ?? [])]
        case "shift": p.data.shift = s.minutes!; p.data.pauses = nil
        case "sunday": p.data.sunStart = s.at!; p.data.pauses = nil
        case "late": p.lateStart(s.at!.isEmpty ? nil : RoutineLate(wake: s.at!, short: s.short ?? true))
        case "reset": p.reset(every: every)
        default: fatalError(s.what)
        }
    }
    let got = p.blocks().map { "\($0.at)-\($0.endClock) \($0.id)\(p.isOff($0) ? " off" : "")" }.sorted()
    if got != c.want.sorted() {
        bad += 1
        print("DIFFERENT \(c.name)\n  moo   \(c.want.filter { !got.contains($0) })\n  phone \(got.filter { !c.want.contains($0) })")
    }
}
print("parity: \(cases.count - bad) of \(cases.count) the same")

func wake(_ bed: String, _ fn: (inout RoutinePlan) -> Void = { _ in }) -> String {
    var p = RoutinePlan(day: "2027-01-05", type: "rest", settings: RoutineSettings(), data: RoutineDay())
    fn(&p)
    return p.lateWake(bed: bed).map { $0.wake + ($0.short ? " short" : "") } ?? "-"
}
func event(_ at: String) -> (inout RoutinePlan) -> Void {
    { $0.data.events = [RoutineEvent(id: "ev-1", name: "Visit", at: at, mins: 60, covers: [])] }
}
let hand: [(String, String, String)] = [
    ("on time", wake("00:45"), "-"), ("before midnight", wake("23:30"), "-"), ("a little late", wake("02:00"), "-"),
    ("02:20", wake("02:20"), "09:50"), ("03:30", wake("03:30"), "11:00 short"), ("03:33", wake("03:33"), "11:05 short"),
    ("04:00", wake("04:00"), "11:30 short"), ("05:55", wake("05:55"), "13:25 short"),
    ("a visit at 10:45", wake("03:30", event("10:45")), "10:15 short"), ("a visit at 10:00", wake("03:30", event("10:00")), "-"),
    ("he set the wake-up himself", wake("03:30") { $0.data.moves["wake"] = "08:00" }, "-"),
    ("already late", wake("04:00") { $0.data.late = RoutineLate(wake: "11:00") }, "11:30 short"),
]
for h in hand where h.1 != h.2 { bad += 1; print("WRONG \(h.0): \(h.1), not \(h.2)") }
print("late wake-ups: \(hand.count) tried")
let list = Routine.quickItems(RoutineSettings().morning)
print("quick morning: \(list)")
if list.isEmpty || list.contains(where: { $0.lowercased().contains("shower") || $0.lowercased().contains("gargle") }) { bad += 1; print("WRONG quick list") }

func rung(_ day: String, _ type: String, from: String = "06:00", most: Int = 200) -> [String] {
    let p = RoutinePlan(day: day, type: type, settings: RoutineSettings(), data: RoutineDay())
    let all = p.blocks().filter { $0.ring && !p.isOff($0) }.map { (day: day, b: $0, at: RTime.moment(day, $0.at)!) }
    return Routine.rings(all, repeats: [10, 20, 30], now: RTime.moment(day, from)!, most: most).map {
        RTime.hhmm(rtParts($0.at)) + " " + $0.block.id + ($0.n > 0 ? "+\($0.n)" : "")
    }
}
func rtParts(_ d: Date) -> Int {
    let c = Calendar.current.dateComponents([.hour, .minute], from: d)
    return c.hour! * 60 + c.minute!
}
let gym = rung("2027-01-06", "gym")
let want = ["09:30 wake", "09:40 bath", "09:50 wake+2", "10:00 wake+3", "10:10 bath+3", "10:15 breakfast",
            "10:25 breakfast+1", "10:35 breakfast+2", "10:45 breakfast+3", "10:50 aw1", "11:00 aw1+1", "11:10 aw1+2", "11:20 aw1+3",
            "12:20 brk1", "12:30 aw2", "12:40 aw2+1", "12:50 aw2+2", "13:00 team", "13:10 team+1", "13:20 team+2", "13:30 lunch"]
let firsts = gym.filter { !$0.contains("+") }
if Array(gym.prefix(want.count)) != want { bad += 1; print("WRONG rings: \(gym.prefix(want.count))") }
if firsts.count != 22 || firsts.last != "00:45 bed" { bad += 1; print("WRONG: \(firsts.count) blocks ring: \(firsts)") }
if !gym.contains("19:30 gym+3") || !gym.contains("18:10 game+1") || !gym.contains("01:15 bed+3") || gym.contains("18:00 snack+3")
    || gym.contains(where: { $0.contains("brk1+") }) || !gym.contains("15:50 brk2+1") || !gym.contains("17:55 brk3+1")
    || gym.contains(where: { $0.contains("brk2+2") }) { bad += 1; print("WRONG: \(gym)") }
let few = rung("2027-01-06", "gym", most: 30)
if few.count != 30 || !firsts.allSatisfy({ few.contains($0) }) || !few.contains("10:00 wake+3") { bad += 1; print("WRONG when iOS takes 30: \(few)") }
print("rings on a gym day: \(gym.count), \(firsts.count) blocks")

do {
    let day = "2027-01-06"
    let p = RoutinePlan(day: day, type: "gym", settings: RoutineSettings(), data: RoutineDay(), gymCancelled: true)
    let list = p.blocks()
    if list.contains(where: { $0.id == "shake" }) || list.first(where: { $0.id == "dinner" })?.at != "21:00"
        || !p.isOff(list.first { $0.id == "gym" }!) { bad += 1; print("WRONG cancelled gym") }
}
func follows(_ id: String, from: String) -> [String] {
    let day = "2027-01-06", p = RoutinePlan(day: day, type: "gym", settings: RoutineSettings(), data: RoutineDay())
    let all = p.blocks().filter { $0.ring && !p.isOff($0) }.map { (day: day, b: $0, at: RTime.moment(day, $0.at)!) }
    let w = all.first { $0.b.id == id }!.b
    return Routine.rings(Routine.follow(all, day: day, plan: p, after: w, from: RTime.rel(from)), repeats: [10, 20, 30],
                         now: RTime.moment(day, "06:00")!, most: 200).map { RTime.hhmm(rtParts($0.at)) + " " + $0.block.id + ($0.n > 0 ? "+\($0.n)" : "") }
}
let upLate = follows("wake", from: "10:00"), teamLate = follows("team", from: "13:08"), workLate = follows("f1", from: "14:40")
let waited: [(String, Bool)] = [
    ("still in bed", Array(upLate.prefix(7)) == ["09:30 wake", "09:40 wake+1", "09:50 wake+2", "10:00 wake+3", "10:10 bath", "10:20 bath+1", "10:30 bath+2"]
        && upLate.contains("10:45 breakfast") && !upLate.contains("10:15 breakfast")),
    ("a call begun late", teamLate.contains("13:38 lunch") && !teamLate.contains("13:30 lunch")),
    ("as a late start", workLate.contains("16:10 brk2") && workLate.contains("16:20 f2") && !workLate.contains(where: { $0.hasPrefix("15:40 brk2") })),
    ("the game keeps its time", workLate.contains("18:00 game")),
    ("never five minutes apart", !upLate.contains("10:15 breakfast") && !workLate.contains("16:15 f2")),
    ("nothing late", follows("wake", from: "09:30") == gym),
    ("never earlier", follows("f1", from: "14:00") == gym),
]
for w in waited where !w.1 { bad += 1; print("WRONG follows, \(w.0): \(w.0 == "still in bed" ? upLate : w.0 == "a call begun late" ? teamLate : workLate)") }
print("follows: \(waited.count) tried")

do {
    let day = "2027-01-06", tomorrow = RTime.add(day, 1)
    func time(_ clock: String) -> Date { RTime.moment(day, clock)! }
    func slot(_ name: String, _ kind: String, _ at: String, _ mins: Int = 60) -> Routine.AlarmSlot {
        (day, RBlock(id: name, at: at, mins: mins, kind: kind, title: name), time(at))
    }
    let current = slot("active", "work", "12:00")
    func window(_ b: RBlock, _ from: String, open: Date? = nil) -> Routine.ActiveWindow {
        let t = RTime.rel(from)
        return Routine.ActiveWindow(RoutineOn(day: day, block: b, from: t, until: Routine.until(b, from: t)), openUntil: open)
    }
    let running = window(current.b, "12:04")
    let previous = slot("previous", "work", "12:15")
    let rest = slot("rest", "brk", "12:20", 15)
    let alarm = slot("meeting", "event", "12:25")
    let repeats = [10,20,30]
    var pending: [String: Routine.WaitingAlarm] = [:], tried = 0
    func expect(_ ok: Bool, _ name: String) {
        tried += 1
        if !ok { bad += 1; print("WRONG active alarms: \(name)") }
    }
    func queue(_ items: [Routine.AlarmSlot], _ now: String, _ active: [Routine.ActiveWindow]) -> [Routine.AlarmSlot] {
        Routine.afterActive(items, day: day, now: time(now), active: active, repeats: repeats, waiting: &pending)
    }
    expect(running.end == time("13:00"), "no half hour more")
    let mixed = [previous, rest, alarm]
    let initial = queue(mixed, "12:04", [running])
    expect(initial.map(\.at) == ["13:00","13:01","13:02"].map(time), "active through its planned end, a minute apart")
    let planned = Routine.rings(initial, repeats: repeats, now: time("12:04"))
    expect(planned.count >= 3 && planned.allSatisfy { $0.at >= running.end }, "no advance repeats")
    pending = try! JSONDecoder().decode([String: Routine.WaitingAlarm].self, from: JSONEncoder().encode(pending))
    expect(queue(mixed, "12:58", [running]).map(\.at) == initial.map(\.at), "relaunch")
    let extended = window(slot("active", "work", "12:00", 75).b, "12:04")
    expect(queue(mixed, "12:59", [extended])[0].at == time("13:15"), "+15 min")
    let released = queue(mixed, "12:40", [])
    expect(released.map(\.at) == ["12:41","12:42","12:43"].map(time), "early Done")
    expect(queue(mixed, "12:48", []).map(\.at) == released.map(\.at), "refresh never replays a delivered alarm")
    pending = [:]
    _ = queue(mixed, "12:04", [running])
    expect(queue(mixed, "12:18", []).map(\.at) == ["12:19","12:20","12:25"].map(time), "respect nearby upcoming alarms")
    pending = [:]
    _ = queue(mixed, "12:04", [running])
    expect(queue(mixed, "12:11", []).map(\.at) == mixed.map(\.at), "Done before anything was due")
    pending = [:]
    _ = queue(mixed, "12:04", [running])
    expect(queue(mixed, "13:02", []).map(\.at) == initial.map(\.at), "automatic end keeps the queue")
    pending = [:]
    _ = queue([previous], "12:04", [running])
    expect(queue([slot("previous","work","14:10")], "12:07", [running])[0].at == time("14:10") && pending.isEmpty, "move later")
    _ = queue([rest], "12:04", [running])
    expect(queue([], "12:22", []).isEmpty && pending.isEmpty, "cancel while waiting")
    for kind in ["event","game","call","bed","wind","habit","gym","meal","wake","brk","work"] {
        pending = [:]
        let b = slot(kind, kind, "12:10", 10)
        expect(queue([b], "12:04", [running])[0].at == running.end, kind + " waits")
        pending = [:]
        let active = window(b.b, "12:10")
        expect(queue([previous], "12:10", [active])[0].at == active.end, kind + " active")
    }
    pending = [:]
    let split = RBlock(id: "nextPiece", at: "12:10", mins: 20, kind: "work", title: "Work", of: "active")
    let nextDay: Routine.AlarmSlot = (tomorrow, previous.b, RTime.moment(tomorrow, previous.b.at)!)
    let others = queue([current, (day,split,time("12:10")), nextDay], "12:05", [running])
    expect(others.map(\.at) == [current.at,running.end,nextDay.at], "same block, split piece, tomorrow")
    pending = [:]
    let replay = queue([slot("old","work","09:00"),slot("again","work","11:55")], "12:04", [running])
    expect(replay.map(\.at) == [time("09:00"),running.end], "remaining repeat held, expired task untouched")
    pending = [:]
    let outing = window(slot("gym","gym","12:00").b,"12:00",open: time("16:00"))
    expect(queue([rest], "12:10", [running,outing])[0].at == time("16:00"), "longest overlapping activity")
    pending = [:]
    let night = window(slot("night","work","23:40").b,"23:40")
    expect(queue([slot("bed","bed","00:30")],"00:10",[night])[0].at == time("00:40"), "midnight")
    pending = [:]
    _ = queue([rest], "12:04", [running])
    let later = window(slot("later","work","15:00").b, "15:00")
    expect(queue([rest], "15:02", [later])[0].at == running.end, "no replay after suspension")
    expect(!Routine.lapsed(rest.b, cur: RTime.rel("13:44"), rang: RTime.rel("13:30")) &&
           Routine.lapsed(rest.b, cur: RTime.rel("13:45"), rang: RTime.rel("13:30")), "held break gets its full length")
    let kinds = ["event","game","call","bed","wind","habit","gym","meal","wake","brk","work"]
    for kind in kinds {
        let source = window(slot("running",kind,"15:00",15).b, "15:00")
        for other in kinds {
            pending = [:]
            let slots = queue([slot("other",other,"15:05",15)], "15:04", [source])
            let rings = Routine.rings(slots, repeats: repeats, now: time("15:04"))
            expect(!rings.isEmpty && rings.allSatisfy { $0.at >= source.end }, "\(other) waits for \(kind)")
        }
    }
    print("active alarms: \(tried) tried")
}

do {
    let day = "2027-01-06"
    let p = RoutinePlan(day: day, type: "gym", settings: RoutineSettings(), data: RoutineDay())
    let list = p.blocks()
    func find(_ id: String, in l: [RBlock] = list) -> RBlock { l.first { $0.id == id }! }
    var tried = 0
    func check(_ ok: Bool, _ label: String) {
        tried += 1
        if !ok { bad += 1; print("WRONG next up: \(label)") }
    }
    let aw1 = find("aw1"), brk1 = find("brk1")
    func none(_ b: RBlock) -> Bool { false }
    check(Routine.nextUp(aw1, in: p, gone: none)?.id == "brk1", "right after it")
    check(Routine.nextUp(aw1, in: p) { $0.id == "brk1" }?.id == "aw2", "called off is passed over")
    check(Routine.nextUp(find("brk3"), in: p, gone: none)?.id == "game", "the game too")
    check(list.allSatisfy { b in Routine.nextUp(b, in: p, gone: none).map { !RoutinePlan.isSmall($0) && $0.start > b.start } ?? true }, "never a short one")
    check(Routine.earlyTo(brk1, at: brk1.start - 43) == (brk1.start - 43) / 5 * 5, "begun early it moves there")
    check(Routine.earlyTo(brk1, at: brk1.start - 5) == nil, "a few minutes early: on time")
    check(Routine.earlyTo(find("bed"), at: find("bed").start - 60) == nil, "bed has its own rules")
    let on = RoutineOn(day: day, block: aw1, from: aw1.start, until: aw1.end)
    check(Routine.stretch([on], next: brk1, to: RTime.rel("12:45")).map(\.mins) == [115], "Later on the next makes it longer")
    check(Routine.stretch([on], next: brk1, to: RTime.rel("12:20")).isEmpty, "to its own time: nothing")
    check(Routine.stretch([on], next: find("team"), to: RTime.rel("13:30")).isEmpty, "not right after it")
    check(Routine.stretch([on], next: aw1, to: RTime.rel("12:45")).isEmpty, "its own Later")
    let brk3 = find("brk3"), before = RoutineOn(day: day, block: brk3, from: brk3.start, until: brk3.end)
    check(Routine.stretch([before], next: find("game"), to: RTime.rel("18:20")).isEmpty, "never into a fixed one")
    var q = p
    _ = q.length("aw1", 115)
    _ = q.delay("brk1", to: "12:45", reason: "", note: "", now: "12:25")
    let after = q.blocks()
    check(find("aw1", in: after).at == "10:50" && find("aw1", in: after).mins == 115, "it ends where the next begins")
    check(find("brk1", in: after).at == "12:45" && find("brk1", in: after).mins == brk1.mins, "the next keeps its length")
    check(find("aw2", in: after).at == "12:55" && find("aw2", in: after).mins == 30 && !after.contains { $0.of == "aw2" }, "what follows isn't cut")
    check(find("team", in: after).at == "13:25" && find("game", in: after).at == "18:00", "the rest follows, the game stays")
    print("next up: \(tried) tried")
}

do {
    let day = "2027-01-06"
    func time(_ clock: String) -> Date { RTime.moment(day, clock)! }
    let now = time("12:00").addingTimeInterval(37)
    let b = RBlock(id: "x", at: "12:00", mins: 45, kind: "work", title: "Task")
    var tried = 0
    func check(_ ok: Bool, _ label: String) {
        tried += 1
        if !ok { bad += 1; print("WRONG silence: \(label)") }
    }
    var data = RoutineDay()
    check(data.alarmTime(day, b, heldUntil: nil) == time("12:00") && data.alarmEnabled(b), "as planned")
    check(data.alarmTime(day, b, heldUntil: RTime.rel("12:30")) == time("12:30"), "after a call")
    data.alarmChanges = [b.id: RoutineAlarmChange(silence: b, day: day, now: now)!]
    let saved = try! JSONDecoder().decode(RoutineDay.self, from: JSONEncoder().encode(data))
    check(saved.alarmTime(day, b, heldUntil: RTime.rel("15:00")) == nil && !saved.alarmEnabled(b) && saved.silenced(b), "silence sticks on restart")
    check(RoutineAlarmChange(silence: b, day: RTime.add(day, 1), now: now) == nil, "today only")
    check(data.moves.isEmpty && data.finished == nil && RoutineDay().alarmEnabled(b), "the activity and tomorrow untouched")
    var other = b
    other.id = "second"
    check(saved.alarmEnabled(other), "another piece")
    other = b
    other.at = "12:30"
    check(saved.alarmEnabled(other), "moved: it rings again")
    let old = try! JSONDecoder().decode(RoutineAlarmChange.self, from: Data(#"{"planned":"12:00","fire":820000000}"#.utf8))
    var was = RoutineDay()
    was.alarmChanges = ["x": old, "y": RoutineAlarmChange(silence: RBlock(id: "y", at: "13:00", mins: 30, kind: "work", title: "Y"), day: day, now: now)!]
    check(was.alarmTime(day, b, heldUntil: nil) == time("12:00") && was.alarmEnabled(b), "an old delay moves nothing")
    check(was.dropAlarmDelays() && was.alarmChanges?["x"] == nil && was.alarmChanges?["y"] != nil, "old delays dropped, silence kept")
    check(!was.dropAlarmDelays(), "once")
    let before = [RoutineSet(id:"live", at:0, day:day, block:b.id, says:"x"),
                  RoutineSet(id:"repeat", at:600, day:day, block:b.id, says:"x")]
    let diff = Routine.changes(have:before,want:[],now:37,live:nil) { _ in saved.alarmEnabled(b) }
    check(diff.drop == before && diff.add.isEmpty && diff.keep.isEmpty,"silence takes down the ring and its repeats")
    print("silence: \(tried) tried")
}

func one(_ id: String, _ at: Int, _ block: String, _ says: String = "a") -> RoutineSet { RoutineSet(id: id, at: at, day: "d", block: block, says: says) }
func diff(_ have: [RoutineSet], _ want: [RoutineSet], live: Set<String>? = nil, open: Bool = true) -> String {
    let r = Routine.changes(have: have, want: want, now: 10_000, live: live) { _ in open }
    return "keep " + r.keep.map { $0.id }.joined(separator: " ") + " drop " + r.drop.map { $0.id }.joined(separator: " ")
        + " add " + r.add.map { $0.block + "@\($0.at)" }.joined(separator: " ")
}
let now = [one("1", 20_000, "lunch"), one("2", 20_600, "lunch"), one("3", 30_000, "f1")]
let next = [one("", 20_000, "lunch"), one("", 20_600, "lunch"), one("", 30_000, "f1")]
let sets: [(String, String, String)] = [
    ("nothing changed", diff(now, next), "keep 1 2 3 drop  add "),
    ("from nothing", diff([], next), "keep  drop  add lunch@20000 lunch@20600 f1@30000"),
    ("one moved", diff(now, [next[0], next[1], one("", 31_000, "f1")]), "keep 1 2 drop 3 add f1@31000"),
    ("other words or sound", diff(now, [next[0], next[1], one("", 30_000, "f1", "b")]), "keep 1 2 drop 3 add f1@30000"),
    ("an older app's", diff([one("9", 20_000, "lunch", "")], [next[0]]), "keep  drop 9 add lunch@20000"),
    ("the iPhone lost one", diff(now, next, live: ["1", "3"]), "keep 1 3 drop 2 add lunch@20600"),
    ("ringing, still open", diff([one("8", 9_700, "snack")] + now, next), "keep 8 1 2 3 drop  add "),
    ("ringing, started", diff([one("8", 9_700, "snack")] + now, next, open: false), "keep 1 2 3 drop 8 add "),
    ("rang long ago", diff([one("8", 9_000, "snack")] + now, next), "keep 1 2 3 drop 8 add "),
    ("set twice", diff([now[0], one("7", 20_000, "lunch")], [next[0]]), "keep 1 drop 7 add "),
]
for t in sets where t.1 != t.2 { bad += 1; print("WRONG alarms, \(t.0): \(t.1), not \(t.2)") }
print("alarms set: \(sets.count) tried")

let gymDay = RoutinePlan(day: "2027-01-06", type: "gym", settings: RoutineSettings(), data: RoutineDay()).blocks()
func says(_ id: String, _ at: String, begun: Bool = false) -> String {
    let b = gymDay.first { $0.id == id }!, ring = RoutineRinging(secs: 60, every: 10, times: 3, pc: true)
    let p = Routine.phase(b, begun: begun, cur: RTime.rel(at), ring: ring)
    return p.rawValue + ": " + Routine.buttons(b.kind, p).map { $0.1 }.joined(separator: ", ")
}
let words: [(String, String)] = [
    (says("lunch", "13:30"), "start: Eating as planned, Something else, Not eating"),
    (says("lunch", "14:14"), "start: Eating as planned, Something else, Not eating"),
    (says("lunch", "14:15"), "over: Ate as planned, Something else, Didn't eat"),
    (says("f1", "14:10"), "start: Start, Doing something else"), (says("f1", "14:22", begun: true), "on: Doing something else"),
    (says("f1", "15:40", begun: true), "on: Doing something else"), (says("f1", "16:10", begun: true), "over: Did it, Did something else"),
    (says("brk2", "15:41"), "start: Start"),
    (says("gym", "19:05"), "start: Going, Move gym"), (says("game", "18:30"), "start: Start"), (says("game", "19:00"), "over: Played, Ran over"),
    (says("bed", "00:50"), "start: Going to bed"),
]
for w in words where w.0 != w.1 { bad += 1; print("WRONG words: \(w.0), not \(w.1)") }
for (kind, list) in Routine.choices {
    for p in [Routine.Phase.start, .on, .over] {
        for b in Routine.buttons(kind, p) where b.0 != "start" && !list.contains(where: { $0.0 == b.0 }) { bad += 1; print("WRONG button \(kind) \(p): \(b.0)") }
    }
}
func tickable(_ id: String, _ at: String) -> Bool { Routine.canTick(gymDay.first { $0.id == id }!, cur: RTime.rel(at)) }
let ticks: [(String, Bool, Bool)] = [
    ("waking up", tickable("wake", "07:00"), false), ("lunch ahead", tickable("lunch", "09:00"), true), ("lunch, missed", tickable("lunch", "17:00"), true),
    ("the gym ahead", tickable("gym", "09:00"), true), ("bed ahead", tickable("bed", "23:00"), true), ("bed, its time came", tickable("bed", "01:30"), false),
    ("a piece of work that goes on", gymDay.filter { !$0.of.isEmpty }.contains { Routine.canTick($0, cur: 0) }, false),
    ("it is over with its last piece", gymDay.filter { !$0.of.isEmpty }.allSatisfy { Routine.planEnd(gymDay, $0.of) >= $0.end }, true),
]
for t in ticks where t.1 != t.2 { bad += 1; print("WRONG tick: \(t.0)") }
for kind in Routine.choices.keys {
    if let c = Routine.planned(kind), !Routine.choices[kind]!.contains(where: { $0.0 == c }) { bad += 1; print("WRONG tick: \(kind) says \(c)") }
}
print("ticks: \(ticks.count) tried")

let shorts: [(String, String)] = [
    (Routine.deficit(kcal: 534, protein: 20.6), "530 kcal, 21 g protein"), (Routine.deficit(kcal: 12, protein: 8), "8 g protein"),
    (Routine.deficit(kcal: 300, protein: -4), "300 kcal"), (Routine.deficit(kcal: 9, protein: 1), "None, you're on plan"),
    (Routine.deficit(kcal: -118, protein: 0), "None, 120 kcal over the plan"), (Routine.deficitFrom(meal: 412, before: 118), "410 kcal short at this meal, 120 kcal short from earlier"),
    (Routine.deficitFrom(meal: 412, before: -90), "410 kcal short at this meal, 90 kcal extra from earlier"), (Routine.deficitFrom(meal: 5, before: 0), ""),
]
for s in shorts where s.0 != s.1 { bad += 1; print("WRONG deficit: \(s.0), not \(s.1)") }
print("deficits: \(shorts.count) tried")

func clock(_ t: String) -> Int { RTime.rel(t) }
func pick(_ id: String) -> RBlock { gymDay.first { $0.id == id }! }
func lapsed(_ id: String, _ at: String, rang: String? = nil) -> Bool { Routine.lapsed(pick(id), cur: clock(at), rang: rang.map(clock)) }
func lateTo(_ id: String, _ at: String) -> String { Routine.lateTo(pick(id), at: clock(at)).map { RTime.clock($0) } ?? "-" }
func sat(_ list: [(String, String)], begun: String? = nil, busy: String = "06:00") -> String {
    Routine.sitting(list.map { (from: clock($0.0), to: clock($0.1)) }, for: pick("game"), begun: begun.map(clock), busy: clock(busy)).map { RTime.clock($0.from) + "-" + RTime.clock($0.to) } ?? "-"
}
func beside(_ list: [(String, String)], _ game: (String, String)?) -> String {
    let own = Routine.sittings(list.map { (from: clock($0.0), to: clock($0.1)) }, beside: game.map { (from: clock($0.0), to: clock($0.1)) })
    return own.isEmpty ? "-" : own.map { RTime.clock($0.from) + "-" + RTime.clock($0.to) }.joined(separator: " ")
}
func played(_ id: String, _ from: String, _ to: String, _ look: [String], type: String = "gym") -> String {
    var p = RoutinePlan(day: "2027-01-06", type: type, settings: RoutineSettings(), data: RoutineDay())
    if id == "game" {
        p.length(id, Routine.playRoom)
        p.move(id, to: from)
    } else {
        p.data.events = [RoutineEvent(id: id, name: "Game", at: from, mins: Routine.playRoom)]
        p.length(id, Routine.playRoom)
    }
    let first = p.blocks().first { $0.id == id }.map { $0.at + "-" + $0.endClock } ?? "gone"
    p.length(id, clock(to) - clock(from))
    let list = p.blocks()
    return first + look.map { x in " " + x + " " + (list.first { $0.id == x }.map { $0.at + "-" + $0.endClock } ?? "gone") }.joined()
}
func before(_ list: [(String, String)], begun: String? = nil) -> String {
    Routine.sittingBefore(list.map { (from: clock($0.0), to: clock($0.1)) }, for: pick("game"), begun: begun.map(clock)).map { RTime.clock($0.from) + "-" + RTime.clock($0.to) } ?? "-"
}
func moved(_ at: String, _ mins: Int) -> String {
    var p = RoutinePlan(day: "2027-01-06", type: "gym", settings: RoutineSettings(), data: RoutineDay())
    let was = p.blocks()
    p.data.events = [RoutineEvent(id: "ev-play-2242", name: "Game", at: at, mins: mins)]
    let now = p.blocks(), new = now.filter { !was.contains($0) }, gone = was.filter { !now.contains($0) }
    return (new.map { $0.id + " " + $0.at + "-" + $0.endClock } + gone.map { "not " + $0.id }).joined(separator: " ")
}
func late(_ id: String, _ at: String, _ look: [String]) -> String {
    var p = RoutinePlan(day: "2027-01-06", type: "gym", settings: RoutineSettings(), data: RoutineDay())
    guard let to = Routine.lateTo(p.blocks().first { $0.id == id }!, at: clock(at)) else { return "-" }
    p.delay(id, to: RTime.clock(to), reason: "", note: "", now: at)
    let list = p.blocks(), b = list.first { $0.id == id }!
    return "due " + (p.data.due(b).map { RTime.clock($0) } ?? "-") + look.map { x in " " + x + " " + (list.first { $0.id == x }.map { $0.at + "-" + $0.endClock } ?? "gone") }.joined()
}
let rules: [(String, String, String)] = [
    ("a break still on", "\(lapsed("brk1", "12:25"))", "false"), ("a break over", "\(lapsed("brk1", pick("brk1").endClock))", "true"),
    ("it rang after a call", "\(lapsed("brk2", "16:00", rang: "15:58"))", "false"), ("work is never cancelled", "\(lapsed("aw1", "23:00"))", "false"),
    ("a meal neither", "\(lapsed("snack", "23:00"))", "false"),
    ("nine minutes late", lateTo("brk2", "15:49"), "-"), ("twelve", lateTo("brk2", "15:52"), "15:50"), ("bed", lateTo("bed", "02:00"), "-"), ("waking up", lateTo("wake", "10:30"), "-"),
    ("he played on time", sat([("18:07", "19:24")]), "18:07-19:24"), ("in the afternoon", sat([("14:00", "15:30")]), "14:00-15:30"),
    ("in the afternoon, working since", sat([("14:00", "15:30")], busy: "15:40"), "-"), ("opened for a moment at noon", sat([("12:00", "12:06")]), "-"),
    ("nothing beside it", beside([("18:07", "19:24")], ("18:07", "19:24")), "-"), ("a second time", beside([("14:00", "15:30"), ("18:20", "19:10"), ("21:00", "21:04")], ("14:00", "15:30")), "18:20-19:10"),
    ("no Game that day", beside([("14:00", "15:30"), ("11:00", "11:20")], nil), "11:00-11:20 14:00-15:30"),
    ("an activity of its own", played("ev-play-1403", "14:00", "15:35", ["ev-play-1403", "f1", "brk2", "f2", "snack", "game"]), "14:00-14:15 ev-play-1403 14:00-15:35 f1 15:35-17:05 brk2 17:05-17:15 f2 17:15-17:45 snack 17:45-18:00 game 18:00-19:00"),
    ("the Game in the afternoon", played("game", "14:00", "15:35", ["game", "f1", "brk2", "f2", "snack", "gym"]), "14:00-14:15 game 14:00-15:35 f1 15:35-17:05 brk2 17:05-17:15 f2 17:15-18:45 snack 18:45-19:00 gym 19:00-21:00"),
    ("the same without gym", played("ev-play-1403", "14:00", "15:35", ["ev-play-1403", "f1", "brk2", "snack", "game"], type: "rest"), "14:00-14:15 ev-play-1403 14:00-15:35 f1 15:35-17:05 brk2 17:05-17:15 snack 17:25-18:00 game 18:00-19:00"),
    ("the Game, without gym", played("game", "14:00", "15:35", ["game", "f1", "brk2", "aw2", "snack", "f2"], type: "rest"), "14:00-14:15 game 14:00-15:35 f1 15:35-17:05 brk2 17:05-17:15 aw2 17:15-18:45 snack 18:45-19:20 f2 19:20-20:50"),
    ("that and the Game", sat([("14:00", "15:30"), ("18:20", "19:10")]), "18:20-19:10"), ("just opened it", sat([("18:00", "18:06")]), "-"),
    ("late at night", sat([("22:10", "23:40")]), "22:10-23:40"), ("he pressed Start", sat([("18:12", "19:40")], begun: "18:05"), "18:12-19:40"),
    ("he pressed Start, not on the PC", sat([("14:00", "15:30")], begun: "18:05"), "-"),
    ("the day before, in the Game's time", before([("15:56", "17:11"), ("18:20", "19:10")]), "18:20-19:10"), ("the day before, in the evening", before([("15:56", "17:11"), ("22:42", "23:32")]), "-"),
    ("the day before, he pressed Start", before([("15:56", "17:11"), ("18:12", "19:40")], begun: "18:05"), "18:12-19:40"), ("nothing else moves there", moved("22:40", 55), "ev-play-2242 22:40-23:35"),
    ("nor in the middle of work", moved("15:55", 75), "ev-play-2242 15:55-17:10"),
    ("he wrote it down", "\(["Gaming", "played a bit", "Game with a friend"].map(Routine.saysPlay))", "[true, true, true]"), ("he wrote something else", "\(["Assigned work", "gamble", "", "display ads"].map(Routine.saysPlay))", "[false, false, false, false]"),
    ("a break begun late", late("brk2", "15:52", ["brk2"]), "due 15:40 brk2 15:50-16:05"),
    ("work begun late", late("aw1", "11:27", ["aw1"]), "due 10:50 aw1 11:25-" + RTime.clock(clock("11:25") + pick("aw1").mins)),
]
for r in rules where r.1 != r.2 { bad += 1; print("WRONG \(r.0): \(r.1), not \(r.2)") }
print("late, not taken, played: \(rules.count) tried")
print("after work begun at 11:27: " + late("aw1", "11:27", ["brk1", "aw2", "team", "lunch", "f1", "brk2", "snack", "game"]))

let nights: [(Int?, Int)] = [(Routine.slept(bed: "01:20", woke: "09:40", asleep: Routine.settle(5)), 485), (Routine.slept(bed: "23:30", woke: "07:00", asleep: 0), 450),
                             (Routine.slept(bed: "03:30", woke: "11:00", asleep: Routine.settle(4)), 410)]
for n in nights where n.0 != n.1 { bad += 1; print("WRONG night: \(n.0 ?? -1), not \(n.1)") }
print("words and nights: \(words.count + nights.count) tried")
exit(bad == 0 ? 0 : 1)
