import Foundation

var bad = 0
func check(_ ok: Bool, _ what: String) { if !ok { bad += 1; print("WRONG:", what) } }

func go(_ s: StorySpring, _ x: inout Double, _ v: inout Double, _ goal: Double, _ dt: Double) { let n = s.step(x, v, to: goal, dt); x = n.x; v = n.v }

for s in [StorySpring.page, .side, .open, .shut] {
    for dt in [1.0 / 120, 1.0 / 60, 1.0 / 24] {
        var x = 0.0, v = 0.0, t = 0.0, most = 0.0
        while t < 3 { go(s, &x, &v, 346, dt); t += dt; most = max(most, x) }
        check(abs(x - 346) < 0.5 && abs(v) < 5, "spring \(s) at \(dt): \(x), \(v)")
        check(most < 346 * 1.12, "spring \(s) goes \(most - 346) past its end")
    }
    var a = 0.0, av = 900.0, b = 0.0, bv = 0.0
    go(s, &a, &av, 346, 0.05); go(s, &b, &bv, 346, 0.05)
    check(a > b + 12, "a flick is felt: \(a) against \(b)")
}
do {
    var a = 0.0, av = 0.0, b = 0.0, bv = 0.0
    go(.page, &a, &av, 100, 0.2)
    for _ in 0..<10 { go(.page, &b, &bv, 100, 0.02) }
    check(abs(a - b) < 0.01 && abs(av - bv) < 0.1, "one step or ten: \(a) \(b)")
}

check(StoryMath.snap(40, speed: 0, open: 346) == 0, "a small pull goes back")
check(StoryMath.snap(230, speed: 0, open: 346) == 346, "more than half opens")
check(StoryMath.snap(60, speed: 1200, open: 346) == 346, "a flick up opens")
check(StoryMath.snap(300, speed: -1200, open: 346) == 0, "a flick down closes")

check(StoryMath.closes(40, speed: 0, height: 874) == false, "a little down stays")
check(StoryMath.closes(200, speed: 0, height: 874), "far down closes")
check(StoryMath.closes(30, speed: 900, height: 874), "a flick down closes the story")
check(StoryMath.closes(200, speed: -500, height: 874) == false, "and back up again stays")

check(StoryMath.side(2.2, from: 2, speed: 0, count: 9) == 2 && StoryMath.side(2.6, from: 2, speed: 0, count: 9) == 3 && StoryMath.side(2.1, from: 2, speed: 4, count: 9) == 3, "on")
check(StoryMath.side(1.3, from: 2, speed: 0, count: 9) == 1 && StoryMath.side(-0.6, from: 0, speed: -3, count: 9) == 0 && StoryMath.side(8.7, from: 8, speed: 3, count: 9) == 8, "back and the ends")

check(StoryMath.reads(0, 75) == 0 && StoryMath.reads(1, 75) == 74 && StoryMath.reads(0.5, 75) == 37 && StoryMath.reads(2, 75) == 74 && StoryMath.reads(-1, 75) == 0 && StoryMath.reads(0.4, 1) == 0, "reads")
check(StoryMath.bar(0, 7) == 0 && StoryMath.bar(0.999, 7) == 6 && StoryMath.bar(1, 7) == 6 && StoryMath.bar(0.5, 7) == 3 && StoryMath.bar(0.5, 0) == 0, "bar")
check(StoryMath.cue([0, 0.3, 0.7], at: 0.3) == 1 && StoryMath.cue([0, 0.3], at: 0.99) == 1 && StoryMath.cue([0.2], at: 0.1) == nil, "cue")

var s = StorySeen()
check(s.fresh("a", "1"), "never seen is new")
s.see("a", "1", "2026-12-24")
check(!s.fresh("a", "1") && s.fresh("a", "2"), "new again when it says something else")
check(StorySeen.order([1, 2, 3, 4], fresh: { $0 % 2 == 0 }) == [2, 4, 1, 3], "new first, each part in its order")
s.tell("Banks lead a quiet morning as traders wait", "2026-12-24")
check(!s.old("Banks lead a quiet morning as traders wait", today: "2026-12-24"), "today's news stays today")
check(s.old("Banks lead a quiet morning as traders wait", today: "2026-12-25"), "yesterday's news is gone")
check(s.old("Banks lead quiet morning while traders wait", today: "2026-12-25"), "also in other words")
check(!s.old("Oil slips for a third day", today: "2026-12-25"), "other news isn't")
s.tidy(before: "2026-12-25")
check(s.told.isEmpty && s.marks.isEmpty, "old marks go")

print(bad == 0 ? "story sums: all right" : "story sums: \(bad) wrong")
exit(bad == 0 ? 0 : 1)
