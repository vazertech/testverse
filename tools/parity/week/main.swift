import Foundation

let tuesday = "2026-12-22"
let eggs = RtWeekRule(days: ["tue", "fri"], start: tuesday, text: "eggs")
let usual = "5 egg omelette, 2 roti, 1 banana"
precondition(eggs.applies(tuesday) && eggs.applies("2026-12-25"))
precondition(!eggs.applies("2026-12-23") && !eggs.applies("2026-12-15"))
precondition(RtWeekRule.applying([eggs], to: usual) == "2 roti, 1 banana")
precondition(RtWeekRule.applying([eggs], to: "eggplant + eggless cake") == "eggplant + eggless cake")
precondition(RtWeekRule.applying([eggs], to: "omelet + egg whites; 1 fried egg & anda") == "")
var swap = eggs
swap.swap = "1 bowl oats"
precondition(RtWeekRule.applying([swap], to: "2 eggs, egg bhurji, dal") == "1 bowl oats, dal")
let oats = RtWeekRule(days: ["tue"], start: tuesday, text: "oats", swap: "banana")
precondition(RtWeekRule.applying([swap, oats], to: usual) == "2 roti, 1 banana")
let note = RtWeekRule(days: ["tue"], start: tuesday, noteOnly: true, text: "egg")
precondition(RtWeekRule.applying([note], to: usual) == usual)
let encoded = try JSONEncoder().encode([eggs, swap, note])
let decoded = try JSONDecoder().decode([RtWeekRule].self, from: encoded)
precondition(decoded == [eggs, swap, note])

let given = RtWeekRule.usual([], start: "2026-12-29")
precondition(given.count == 1 && given[0].days == ["tue"] && !given[0].noteOnly)
precondition(given[0].applies("2026-12-29") && given[0].applies("2027-01-05") && !given[0].applies("2026-12-30"))
precondition(RtWeekRule.applying(given.filter { $0.applies("2026-12-29") }, to: usual) == "2 roti, 1 banana")
precondition(RtWeekRule.applying(given.filter { $0.applies("2026-12-30") }, to: usual) == usual)
precondition(RtWeekRule.usual(given, start: "2026-12-30") == given)
precondition(RtWeekRule.usual([swap], start: "2026-12-29") == [swap])
precondition(RtWeekRule.usual([note, oats], start: "2026-12-29").count == 3)
print("Weekday rules passed")
