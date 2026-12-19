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

func held(_ id: String, until: String) -> [String] {
    let day = "2027-01-06", p = RoutinePlan(day: day, type: "gym", settings: RoutineSettings(), data: RoutineDay())
    let all = p.blocks().filter { $0.ring && !p.isOff($0) }.map { (day: day, b: $0, at: RTime.moment(day, $0.at)!) }
    let w = all.first { $0.b.id == id }!.b
    return Routine.rings(Routine.waits(all, day: day, after: w, until: RTime.moment(day, until)!), repeats: [10, 20, 30],
                         now: RTime.moment(day, "06:00")!, most: 200).map { RTime.hhmm(rtParts($0.at)) + " " + $0.block.id + ($0.n > 0 ? "+\($0.n)" : "") }
}
let upLate = held("wake", until: "10:10"), teamLate = held("team", until: "13:38"), workLate = held("f1", until: "18:30")
let waited: [(String, Bool)] = [
    ("still in bed", Array(upLate.prefix(6)) == ["09:30 wake", "09:40 wake+1", "09:50 wake+2", "10:00 wake+3", "10:10 bath", "10:15 breakfast"]),
    ("a call begun late", teamLate.contains("13:38 lunch") && !teamLate.contains("13:30 lunch")),
    ("the game keeps its time", workLate.contains("18:00 game") && !workLate.contains(where: { $0.hasPrefix("15:40 brk2") })),
    ("nothing late", held("wake", until: "09:30") == gym),
]
for w in waited where !w.1 { bad += 1; print("WRONG waits, \(w.0): \(w.0 == "still in bed" ? upLate : w.0 == "a call begun late" ? teamLate : workLate)") }
print("waits: \(waited.count) tried")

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
    (says("f1", "14:10"), "start: Start, Doing something else"), (says("f1", "14:22", begun: true), "on: Done, Doing something else"),
    (says("f1", "15:40", begun: true), "on: Done, Doing something else"), (says("f1", "16:10", begun: true), "over: Done, Did something else"),
    (says("brk2", "15:41"), "start: Start"),
    (says("gym", "19:05"), "start: Going, Tomorrow"), (says("game", "18:30"), "start: Start"), (says("game", "19:00"), "over: Done, Ran over"),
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
func sat(_ list: [(String, String)], begun: String? = nil) -> String {
    Routine.sitting(list.map { (from: clock($0.0), to: clock($0.1)) }, for: pick("game"), begun: begun.map(clock)).map { RTime.clock($0.from) + "-" + RTime.clock($0.to) } ?? "-"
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
    ("he played on time", sat([("18:07", "19:24")]), "18:07-19:24"), ("in the afternoon", sat([("14:00", "15:30")]), "-"),
    ("that and the Game", sat([("14:00", "15:30"), ("18:20", "19:10")]), "18:20-19:10"), ("just opened it", sat([("18:00", "18:06")]), "-"),
    ("late at night", sat([("22:10", "23:40")]), "22:10-23:40"), ("he pressed Start", sat([("18:12", "19:40")], begun: "18:05"), "18:12-19:40"),
    ("he pressed Start, not on the PC", sat([("14:00", "15:30")], begun: "18:05"), "-"),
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
