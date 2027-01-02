import Foundation

typealias R = RtInputsRule

let tasks = ["Fix the header", "Write the release note", R.short("One; two\nthree")]
precondition(tasks[2] == "One, two three")
let note = R.join([tasks[1], tasks[0]], " and the tests ")
precondition(note == "Write the release note; Fix the header; and the tests")
let back = R.split(note, tasks)
precondition(back.picked == [tasks[1], tasks[0]] && back.own == "and the tests")
precondition(R.split("Just words", tasks).picked.isEmpty && R.split("Just words", tasks).own == "Just words")
precondition(R.split("", tasks).picked.isEmpty && R.split("", tasks).own == "")
precondition(R.join([], "  ") == "" && R.join(["A"], "") == "A")
let own = "a; b; Fix the header; c"
precondition(R.split(own, tasks).own == "a; b; c")
let long = String(repeating: "word ", count: 40)
precondition(R.short(long).count <= 80 && R.short(R.short(long)) == R.short(long))

let day = RTime.today(), now = Date()
func mark(_ ago: Double, _ d: String) -> R.Mark { R.Mark(day: d, block: "lunch", at: now.addingTimeInterval(-ago)) }
let m = mark(60, day)
precondition(R.Mark(m.text)?.block == "lunch" && R.Mark(m.text)?.day == day)
precondition(R.Mark("") == nil && R.Mark("a|b") == nil && R.Mark("a|b|c") == nil)
precondition(R.due(m, kind: "meal", now: now) && R.due(mark(0, day), kind: "work", now: now))
precondition(!R.due(mark(1900, day), kind: "meal", now: now) && R.due(mark(1900, day), kind: "wake", now: now))
precondition(!R.due(mark(7300, day), kind: "wake", now: now))
precondition(!R.due(mark(60, RTime.add(day, -1)), kind: "meal", now: now))

func block(_ id: String, _ kind: String, _ mins: Int, _ items: String = "") -> RBlock {
    RBlock(id: id, at: "10:00", mins: mins, kind: kind, title: id, items: items)
}
precondition(!R.asks(block("bed", "bed", 10)) && !R.asks(block("go", "brk", 30)) && !R.asks(block("minoxidil", "habit", 5)))
precondition(R.asks(block("lunch", "meal", 30)) && R.asks(block("f1", "work", 90)) && R.asks(block("wake", "wake", 5)))
precondition(R.question(block("bath", "bath", 40, "morning")) == "Skipping anything?")
precondition(R.question(block("lunch", "meal", 30)) == "What are you eating?")
precondition(R.question(block("wake", "wake", 5)) == "How did you sleep?")
precondition(R.question(block("lunch", "meal", 30), over: true) == "What did you eat?" && R.question(block("f1", "work", 90), over: true) == R.question(block("f1", "work", 90)))
precondition(R.asks(block("shake", "meal", 5)))

let meal = block("lunch", "meal", 30)
for c in ["planned", "other"] { precondition(R.allDay(meal, choice: c, day: day, now: now) && !R.allDay(meal, choice: c, day: RTime.add(day, -1), now: now)) }
precondition(!R.allDay(meal, choice: nil, day: day, now: now) && !R.allDay(meal, choice: "none", day: day, now: now))
precondition(!R.allDay(block("f1", "work", 90), choice: "done", day: day, now: now))
var said = RoutineAnswer(day: day, block: "lunch", choice: "planned", project: "", rating: nil, items: [], note: "", at: "14:10")
precondition(!said.isOpen)
let old = try! JSONDecoder().decode(RoutineAnswer.self, from: JSONEncoder().encode(said))
precondition(!old.isOpen && old.open == nil)
said.open = true
precondition(try! JSONDecoder().decode(RoutineAnswer.self, from: JSONEncoder().encode(said)).isOpen)
said.choice = "other"
precondition(!said.isOpen)

precondition(!Routine.aloud(block("bed", "bed", 10)) && Routine.aloud(block("wake", "wake", 5)) && Routine.aloud(meal))
precondition(Routine.bedReminders(now, now: now.addingTimeInterval(-60)).count == 4)
precondition(Routine.bedReminders(now, now: now.addingTimeInterval(20 * 60)).count == 2)
precondition(Routine.bedReminders(now, now: now.addingTimeInterval(3700)).isEmpty)
print("Details after a yes passed")
