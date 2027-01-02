import Foundation

typealias N = RtNextRule

func day(_ kind: String) -> [RBlock] { Routine.template(kind, office: RoutineOffice()) }
func find(_ kind: String, _ id: String) -> RBlock { day(kind).first { $0.id == id }! }
let late = RTime.rel("23:00")

for kind in ["gym", "normal"] { precondition(N.asks(find(kind, "mx2"), cur: RTime.rel("23:05"))) }
precondition(N.asks(find("normal", "mx2"), cur: 0))
let mixed = find("normal", "mx1")
precondition(!N.asks(mixed, cur: RTime.rel("21:30")) && !N.asks(mixed, cur: late - 1))
precondition(N.asks(mixed, cur: late) && N.asks(mixed, cur: RTime.rel("00:40")))
for kind in ["gym", "normal", "sunday", "office"] {
    for b in day(kind) where b.work != "mixed" { precondition(!N.asks(b, cur: RTime.rel("23:30")), b.id) }
}

let note = RtInputsRule.join(["Fix the header", "Write the release note", "Call the client"], "")
precondition(N.parts(note) == ["Fix the header", "Write the release note", "Call the client"] && N.parts("").isEmpty)
precondition(N.brief(note) == "Fix the header +2 more" && N.brief("Fix the header") == "Fix the header" && N.brief("") == "")
precondition(N.brief(String(repeating: "word ", count: 15)).count <= 40)

let today = RTime.today(), now = Date()
let m = RtInputsRule.Mark(day: today, block: "mx2", at: now.addingTimeInterval(-5000))
precondition(RtInputsRule.due(m, kind: "work", long: true, now: now) && !RtInputsRule.due(m, kind: "work", now: now))
print("next: ok")
