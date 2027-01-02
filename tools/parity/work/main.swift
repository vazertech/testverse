import Foundation

typealias W = WorkRule
let d1 = "2027-01-04", d2 = "2027-01-05"
func item(_ id: String, _ work: String = "assigned", _ mins: Int? = 30, from: String = d1) -> WorkItem { WorkItem(id: id, title: id, work: work, from: from, mins: mins) }
func slot(_ key: String, _ at: String, _ mins: Int, _ work: String = "assigned", _ day: String = d1, fixed: Bool = false) -> WorkSlot {
    WorkSlot(day: day, key: key, at: at, mins: mins, work: work, fixed: fixed)
}
func t(_ key: String, _ day: String = d1) -> String { W.tag(day, key) }
let a1 = slot("aw1", "10:50", 90), a2 = slot("aw2", "15:55", 90), b1 = slot("aw1", "10:50", 90, "assigned", d2)

var items = [item("A", "assigned", 45), item("B", "assigned", 45), item("C"), item("D", "assigned", 60), item("E")]
var l = W.lay("assigned", items, [b1, a2, a1])
precondition(l.each[t("aw1")] == ["A", "B"] && l.each[t("aw2")] == ["C", "D"] && l.each[t("aw1", d2)] == ["E"] && l.over.isEmpty)
precondition(l.ends["E"] == t("aw1", d2))

items[0].done = t("aw1")
l = W.lay("assigned", items, [a1, a2, b1])
precondition(l.each[t("aw1")] == ["B"] && l.each[t("aw2")] == ["C", "D"])
items[1].done = t("aw1")
l = W.lay("assigned", items, [a2, b1])
precondition(l.each[t("aw2")] == ["C", "D"] && !l.each.values.flatMap { $0 }.contains("B"))

l = W.lay("assigned", [item("A"), item("B")], [a2])
precondition(l.each[t("aw2")] == ["A", "B"])
l = W.lay("assigned", [item("A"), item("B")], [b1])
precondition(l.each[t("aw1", d2)] == ["A", "B"])

l = W.lay("assigned", [item("A", "assigned", 150), item("B")], [a1, a2])
precondition(l.each[t("aw1")] == ["A"] && l.each[t("aw2")] == ["A", "B"] && l.ends["A"] == t("aw2"))
l = W.lay("assigned", [item("A", "assigned", 300)], [a1, a2])
precondition(l.over == ["A"] && l.ends["A"] == nil)

precondition(W.lay("team", items, [a1, a2]).each.isEmpty)
l = W.lay("assigned", [item("A", from: d2), item("B")], [a1, b1])
precondition(l.each[t("aw1")] == ["B"] && l.each[t("aw1", d2)] == ["A"])

var p = [item("A", "assigned", 90), item("B"), item("C")]
p[2].pin = t("aw1")
l = W.lay("assigned", p, [a1, a2])
precondition(l.each[t("aw1")] == ["C", "A"] && l.each[t("aw2")] == ["A", "B"])
p[0].pin = t("aw1")
l = W.lay("assigned", p, [a1, a2])
precondition(l.each[t("aw1")] == ["A", "C"] && l.each[t("aw2")] == ["B", "C"])
p[0].pin = nil
p[2].pin = t("aw2")
l = W.lay("assigned", p, [a1, a2])
precondition(l.each[t("aw1")] == ["A"] && l.each[t("aw2")] == ["C", "B"])
l = W.lay("assigned", p, [b1])
precondition(l.each[t("aw1", d2)] == ["A"])
l = W.lay("assigned", [p[2]], [b1])
precondition(l.each[t("aw1", d2)] == ["C"])

var q = [item("A"), item("B")]
q[0].after = t("aw1")
l = W.lay("assigned", q, [a1, a2])
precondition(l.each[t("aw1")] == ["B"] && l.each[t("aw2")] == ["A"])
l = W.lay("assigned", q, [a1, b1])
precondition(l.each[t("aw1", d2)] == ["A"])
q[0].after = t("aw2")
precondition(W.lay("assigned", q, [a1, a2]).over == ["A"])

precondition(W.need(item("A", "focus", nil), []) == 60 && W.need(item("A", "focus", 20), []) == 20)
precondition(W.guess("team", [item("1", "team", 10), item("2", "team", 45), item("3", "team", 50), item("4", "focus", 5)]) == 45)
precondition(W.about(45) == "about 45 min" && W.about(130) == "about 2 h 15 min" && W.about(60) == "about 1 h")
precondition(W.steps == W.steps.sorted() && W.steps.first == 5)

let day = [a1, slot("team", "12:35", 55, "team"), slot("f1", "14:20", 90, "focus"), a2, slot("f2", "18:00", 90, "focus"),
           slot("mx1", "21:30", 30, "mixed"), slot("mx2", "23:05", 60, "mixed", fixed: true)]
let loads = W.loads(["assigned": 300, "team": 0], day)
precondition(loads.map(\.work) == W.kinds && loads[0] == W.Load(work: "assigned", need: 300, have: 180) && loads[0].short == 120 && loads[1].spare == 55)

var turn = W.turns(["assigned": 300, "team": 0, "focus": 170, "mixed": 60], day)
precondition(turn == [W.Turn(slot: t("team"), from: "team", to: "assigned"), W.Turn(slot: t("mx1"), from: "mixed", to: "assigned")], "\(turn)")
turn = W.turns(["assigned": 300, "team": 40, "focus": 60, "mixed": 90], day)
precondition(turn.count == 1 && turn[0].from == "focus" && turn[0].to == "assigned")
precondition(W.loads(["assigned": 300, "team": 40, "focus": 60, "mixed": 90], W.turned(day, turn))[2].have == 90)
precondition(W.turned(day, turn).map(\.at) == day.map(\.at) && W.turned(day, turn).map(\.mins) == day.map(\.mins))

precondition(W.turns(["assigned": 180, "team": 55], day).isEmpty && W.turns([:], day).isEmpty && W.turns(["assigned": 190], day).isEmpty)
precondition(W.turns(["assigned": 400, "team": 55, "focus": 180, "mixed": 90], day).isEmpty)
precondition(!W.turns(["assigned": 2000], day).contains { $0.slot == t("mx2") } && W.turns(["assigned": 2000], day).count == 2 && W.turns(["assigned": 2000], day, most: 9).count == 3)
turn = W.turns(["assigned": 2000], day, most: 9)
precondition(W.turned(day, turn).filter { $0.work == "focus" }.count == 1, "\(turn)")
turn = W.turns(["team": 200, "assigned": 220, "focus": 90, "mixed": 90], day)
precondition(turn.map(\.to) == ["team"] && turn[0].from == "focus")

let moved = W.move(["assigned": ["A", "B"], "mixed": ["C"]], day: d1, said: ["aw1": "A; my own words"])
precondition(moved.map(\.title) == ["A", "B", "C"] && moved[0].done == t("aw1") && moved[1].done == nil && moved[2].work == "mixed")
var old = item("A"); old.done = "2025-12-01|aw1"
precondition(W.trim([old, moved[0], item("B")], today: d1).count == 2)

var data = RoutineDay()
data.works = ["team": "focus", "f1": "assigned"]
let plan = RoutinePlan(day: d2, type: "normal", settings: RoutineSettings(), data: data).blocks(), was = RoutinePlan(day: d2, type: "normal", settings: RoutineSettings(), data: RoutineDay()).blocks()
let n1 = plan.first { $0.id == "team" }!, o1 = was.first { $0.id == "team" }!, n2 = plan.first { $0.id == "f1" }!
precondition(n1.work == "focus" && n1.title == "Focus work" && n1.rate == "focus" && n1.at == o1.at && n1.mins == o1.mins && n1.ring == o1.ring)
precondition(n2.work == "assigned" && n2.rate.isEmpty && n2.project.isEmpty && plan.count == was.count && plan.map(\.at) == was.map(\.at))
print("work: ok")
