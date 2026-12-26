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
print("Weekday rules passed")
