import Foundation

typealias Y = YearRule
func goal(_ target: Int, _ source: String = "gym", at: String = "", year: Int = 2027) -> YearGoal {
    YearGoal(year: year, text: "x", target: target, source: source, at: at)
}
func line(_ g: YearGoal, _ days: [String], _ today: String) -> String { Y.state(g, days, today: today).line }

precondition(Y.early("06:58", "07:00") && Y.early("07:05", "07:00") && !Y.early("07:06", "07:00") && Y.early("05:10", "07:00"))
precondition(Y.early("23:50", "00:45") && Y.early("00:50", "00:45") && !Y.early("01:10", "00:45") && !Y.early("", "00:45"))

let facts: [String: YearFacts] = [
    "2027-01-04": YearFacts(gym: true, up: "06:55"), "2027-01-05": YearFacts(up: "09:20", bed: "23:40", did: ["work:Shop", "track:water"]),
    "2026-12-31": YearFacts(gym: true), "2027-02-01": YearFacts(gym: true, did: ["own:ex-1"]),
]
precondition(Y.days(goal(150, "gym"), facts) == ["2027-01-04", "2027-02-01"] && Y.days(goal(9, "track:water"), facts) == ["2027-01-05"])
precondition(Y.days(goal(200, "up", at: "07:00"), facts) == ["2027-01-04"] && Y.days(goal(200, "bed", at: "00:00"), facts) == ["2027-01-05"])
precondition(Y.days(goal(9, "work:Shop"), facts) == ["2027-01-05"] && Y.days(goal(9, "own:ex-1"), facts) == ["2027-02-01"])
precondition(Y.days(goal(9, ""), facts).isEmpty && Y.days(goal(9, "track:steps"), facts).isEmpty && line(goal(9, ""), [], "2027-01-01") == "Nothing counts for it yet")

precondition(line(goal(150), [], "2026-12-26") == "3 a week" && line(goal(150), [], "2027-01-01") == "3 a week from here")
precondition(line(goal(52), [], "2027-01-01") == "1 a week from here" && line(goal(12), [], "2027-01-01") == "1 a month from here")
precondition(line(goal(365), [], "2027-01-01") == "Every day from here" && line(goal(3), [], "2027-01-01") == "3 to go")
precondition(line(goal(150, "gym"), [], "2027-12-01") == "150 to go, 31 days left")
precondition(line(goal(3), ["2027-12-31"], "2027-12-31") == "2 to go, 0 days left" && line(goal(3), [], "2027-12-31") == "3 to go, 1 day left")
precondition(line(goal(3), ["2027-01-02"], "2028-01-01") == "2 short")
let met = Y.state(goal(2), ["2027-01-02", "2027-03-09", "2027-04-01"], today: "2027-05-01")
precondition(met.met && met.part == 1 && met.value == "3" && met.unit == "of 2" && met.line == "Reached on 9 Mar")
precondition(Y.apart("2027-01-01", "2027-12-31") == 364 && Y.apart("2028-02-28", "2028-03-01") == 2 && Y.apart("2026-12-31", "2027-01-01") == 1)

var launch = YearGoal(year: 2027, text: "Launch", many: false, by: 6)
precondition(line(launch, [], "2026-12-26") == "2027" && line(launch, [], "2027-01-10") == "5 months left" && line(launch, [], "2027-05-31") == "Next month")
precondition(line(launch, [], "2027-06-30") == "This month" && line(launch, [], "2027-07-01") == "Still open" && line(launch, [], "2028-02-01") == "Not done")
precondition(Y.state(launch, [], today: "2027-01-10").value == "By Jun")
launch.done = "2027-05-20"
precondition(Y.days(launch, facts) == ["2027-05-20"] && Y.state(launch, [], today: "2027-06-01") == Y.State(value: "Done", line: "On 20 May", part: 1, met: true))

let kept = try! JSONDecoder().decode([YearGoal].self, from: JSONEncoder().encode([launch, goal(150, "track:sleep")]))
precondition(kept[0] == launch && kept[1].source == "track:sleep")

precondition(YearRule.aim([:], "2026-12-26") == YearAim(text: "Reach your best self", word: "2026"))
let aims = YearRule.set(YearRule.set([:], "2026-12", " Open the shop "), "2027", "Run my own shop")
precondition(YearRule.aim(aims, "2026-12-26") == YearAim(text: "Open the shop", word: "December"))
precondition(YearRule.aim(aims, "2026-12-26", yearly: true) == YearAim(text: YearRule.best, word: "2026"))
precondition(YearRule.aim(aims, "2026-11-30").word == "2026" && YearRule.aim(aims, "2027-01-01").text == "Run my own shop")
precondition(YearRule.set(aims, "2026-12", "  ") == ["2027": "Run my own shop"] && YearRule.set(aims, "2027", YearRule.best)["2027"] == nil)
let file = try! JSONDecoder().decode(YearKept.self, from: JSONEncoder().encode(YearKept(goals: [launch], aims: aims)))
precondition(file.goals == [launch] && file.aims == aims)
precondition(try! JSONDecoder().decode(YearKept.self, from: Data("{\"goals\":[]}".utf8)).aims == nil)
print("year ok")
