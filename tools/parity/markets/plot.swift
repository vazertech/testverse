import Foundation

func checkPlot() {
    func near(_ a: Double, _ b: Double) -> Bool { abs(a - b) < 1e-6 }
    let s = MktPlot.scale([100, 90, 95], [110, 104, 120], height: 228)
    ok("scale holds the lowest and highest", s.lo == 90 && s.hi == 120)
    ok("the highest is at the top, the lowest at the foot", near(s.y(120), 14) && near(s.y(90), 214))
    ok("height and price go both ways", [91.3, 100, 119.99].allSatisfy { near(s.value(s.y($0)), $0) })
    ok("one point of height", near(s.point, 30.0 / 200))
    let n = MktPlot.scale([100, 90], [110, 120], also: [130], height: 228)
    ok("a near alert stretches it", n.hi == 130 && n.lo == 90)
    let f = MktPlot.scale([100, 90], [110, 120], also: [200, 10], height: 228)
    ok("a far alert does not", f.hi == 120 && f.lo == 90)
    let flat = MktPlot.scale([50, 50], [50, 50], height: 100)
    ok("a flat line still has room", flat.hi > 50 && flat.lo < 50 && near(flat.y(50), 50))
    ok("no bars: no crash", MktPlot.scale([], [], height: 0).y(0.5).isFinite)

    ok("round numbers", [0.13, 0.3, 4, 8, 1200].map(MktPlot.round) == [0.1, 0.2, 5, 10, 1000], "\([0.13, 0.3, 4, 8, 1200].map(MktPlot.round))")
    ok("round of nothing", MktPlot.round(0) == 1 && MktPlot.round(.nan) == 1)
    ok("price lines", MktPlot.steps(2871, 2946) == [2880, 2900, 2920, 2940], "\(MktPlot.steps(2871, 2946))")
    for (a, b) in [(0.011, 0.019), (99.0, 101.0), (24100.0, 24710.0), (1.0, 9000.0), (187.2, 187.9)] {
        let v = MktPlot.steps(a, b)
        ok("price lines \(a) to \(b)", v.count >= 2 && v.count <= 6 && v.allSatisfy { $0 >= a - 1e-6 && $0 <= b + 1e-6 }, "\(v)")
    }
    ok("no price lines without a range", MktPlot.steps(5, 5).isEmpty)

    var tcs = Markets_item("TCS", .india), apple = Markets_item("AAPL", .us)
    tcs.tick = 0.1; apple.tick = nil
    ok("the exchange's own step", MktPlot.tick(tcs) == 0.1 && MktPlot.tick(apple) == 0.01)
    ok("minus and plus", near(MktPlot.nudge(tcs, 2900), 1) && near(MktPlot.nudge(apple, 190), 0.1) && near(MktPlot.nudge(apple, 3), 0.01), "\(MktPlot.nudge(tcs, 2900)) \(MktPlot.nudge(apple, 190)) \(MktPlot.nudge(apple, 3))")
    ok("one step up lands on a round price", near(MktPlot.moved(2914.3, true, tcs, 2900), 2915) && near(MktPlot.moved(2914.3, false, tcs, 2900), 2914))
    ok("from a round price to the next", near(MktPlot.moved(2915, true, tcs, 2900), 2916) && near(MktPlot.moved(2915, false, tcs, 2900), 2914))
    ok("ten up and ten down come back", { var v = 187.4; for _ in 0..<10 { v = MktPlot.moved(v, true, apple, 187) }; for _ in 0..<10 { v = MktPlot.moved(v, false, apple, 187) }; return near(v, 187.4) }())
    ok("never to nothing", MktPlot.moved(0.01, false, apple, 0.01) == 0.01 && MktPlot.fit(0, apple) == 0.01 && MktPlot.fit(-4, tcs) == 0.1)
    ok("a typed price is brought to a step", near(MktPlot.fit(2914.37, tcs), 2914.4))
    ok("snap leaves no tail", MktPlot.snap(0.1 + 0.2, 0.1) == 0.3)
    ok("a finger's step is at least one point", MktPlot.grain(tcs, s) >= 0.1 && MktPlot.grain(apple, MktPlot.scale([24100], [24700], height: 228)) == 2, "\(MktPlot.grain(apple, MktPlot.scale([24100], [24700], height: 228)))")
    ok("over, under or the price itself", MktPlot.over(101, 100) == true && MktPlot.over(99, 100) == false && MktPlot.over(100, 100) == nil)
    ok("how far away", near(MktPlot.away(105, 100), 5) && near(MktPlot.away(95, 100), -5) && MktPlot.away(5, 0) == 0)
    let day = MktPlot.scale([2880], [2920], height: 300), at = MktPlot.start(tcs, 2914.3, day)
    ok("a new alert starts above the price, near it", at > 2914.3 && at <= 2934.3 && MktPlot.scale([2880], [2920], also: [at], height: 300).shows(at), "\(at)")
    let still = MktPlot.start(apple, 190, MktPlot.scale([190], [190], height: 300))
    ok("also when nothing moved", still > 190 && still < 192, "\(still)")
    ok("the nearest line under the finger", MktPlot.grab(100, [60, 95, 110]) == 1 && MktPlot.grab(100, [60, 140]) == nil && MktPlot.grab(100, []) == nil)

    let row = MktPlot.Row(count: 60, width: 330, pad: 4)
    ok("a finger finds the bar it is on", (0..<60).allSatisfy { row.index(row.x($0)) == $0 } && row.x(0) == 4 && near(row.x(59), 326))
    ok("a finger beside the chart takes the end", row.index(-50) == 0 && row.index(9000) == 59 && MktPlot.Row(count: 1, width: 10).index(5) == 0 && MktPlot.Row(count: 0, width: 0).index(5) == 0)

    let a = MktPlot.average([1, 2, 3, 4, 5], 3)
    ok("average", a[0] == nil && a[1] == nil && a[2] == 2 && a[4] == 4)
    ok("average of more than there is", MktPlot.average([1, 2], 5).allSatisfy { $0 == nil } && MktPlot.average([], 5).isEmpty)

    let ses = days(10, from: "2026-06-01", .us)
    func bar(_ k: Int, _ c: Double) -> MktBar { MktBar(start: ses[k].open, end: ses[k].close, open: c - 1, high: c + 2, low: c - 3, close: c, volume: 10) }
    let ten = (0..<10).map { bar($0, 100 + Double($0)) }
    let c = MktPlot.candles(ten, most: 4)
    ok("candles put together", c.count == 4 && c.map(\.from) == [0, 1, 4, 7] && c.map(\.to) == [0, 3, 6, 9], "\(c.map { [$0.from, $0.to] })")
    ok("first open, last close, the whole reach, all the volume", c[3].bar.open == 106 && c[3].bar.close == 109 && c[3].bar.high == 111 && c[3].bar.low == 104 && c[3].bar.volume == 30)
    ok("few bars stay as they are", MktPlot.candles(ten, most: 50).map(\.bar) == ten && MktPlot.candles([], most: 5).isEmpty)

    let other = [0, 2, 4, 6, 8].map { bar($0, 1000 + Double($0) * 10) }
    let b = MktPlot.beside(ten, other)
    ok("the index starts at the same price", b.count == 10 && b[0] == 100)
    ok("and holds its last known price, never a later one", near(b[1], 100) && near(b[2], 102) && near(b[3], 102) && near(b[9], 108), "\(b)")
    ok("nothing to put beside", MktPlot.beside(ten, []).isEmpty && MktPlot.beside([], other).isEmpty && MktPlot.beside([ten[0], ten[1]], [bar(5, 9)]).isEmpty)

    var ny = Calendar(identifier: .gregorian); ny.timeZone = TimeZone(identifier: "America/New_York")!
    let open = MktClock.session("2026-06-01", .us)!.open
    let five = (0..<78).map { MktBar(start: open.addingTimeInterval(Double($0) * 300), end: open.addingTimeInterval(Double($0 + 1) * 300), open: 1, high: 1, low: 1, close: 1) }
    let h = MktPlot.marks(five, .day, ny, most: 6)
    ok("the day by the hour", h.count == 6 && h[0] == 6 && ny.component(.minute, from: five[h[0]].start) == 0, "\(h)")
    ok("not more than asked", MktPlot.marks(five, .day, ny, most: 3).count <= 3)
    let two = days(520, from: "2024-06-03", .us).map { MktBar(start: $0.open, end: $0.close, open: 1, high: 1, low: 1, close: 1) }
    ok("years", MktPlot.marks(two, .five, ny).map { ny.component(.year, from: two[$0].start) } == [2025, 2026], "\(MktPlot.marks(two, .five, ny))")
    let months = MktPlot.marks(Array(two.suffix(252)), .year, ny)
    ok("a year by the month", months.count >= 3 && months.count <= 5, "\(months)")
    ok("one bar has no marks", MktPlot.marks([two[0]], .year, ny).isEmpty)

    ok("open at the page's top", MktPlot.fold(0, full: 330, small: 56) == (330, 0) && MktPlot.fold(-80, full: 330, small: 56) == (330, 0))
    ok("half way", MktPlot.fold(137, full: 330, small: 56) == (193, 0.5))
    ok("small, and no smaller", MktPlot.fold(274, full: 330, small: 56) == (56, 1) && MktPlot.fold(5000, full: 330, small: 56) == (56, 1))
    ok("a top that is small already", MktPlot.fold(40, full: 50, small: 56) == (50, 0) && MktPlot.fold(9, full: 0, small: 56) == (0, 0))
    ok("let go: back or on", MktPlot.rest(60, full: 330, small: 56, reach: 900) == 0 && MktPlot.rest(200, full: 330, small: 56, reach: 900) == 274)
    ok("already at rest", MktPlot.rest(0, full: 330, small: 56, reach: 900) == nil && MktPlot.rest(274, full: 330, small: 56, reach: 900) == nil && MktPlot.rest(600, full: 330, small: 56, reach: 900) == nil)
    ok("a short page is left alone", MktPlot.rest(100, full: 330, small: 56, reach: 200) == nil)
    ok("tags that don't touch stay", MktPlot.apart([10, 50, 90], fixed: 0, gap: 23) == [10, 50, 90] && MktPlot.apart([], gap: 23).isEmpty && MktPlot.apart([5], fixed: 0, gap: 23) == [5])
    ok("the price keeps its place, the alerts make room", MktPlot.apart([100, 104, 95], fixed: 0, gap: 23) == [100, 123, 77], "\(MktPlot.apart([100, 104, 95], fixed: 0, gap: 23))")
    ok("a row of alerts", MktPlot.apart([100, 101, 102, 103], fixed: 0, gap: 20) == [100, 120, 140, 160] && MktPlot.apart([50, 50], gap: 20) == [30, 50])
    ok("names of levels stand above their lines", MktPlot.names([100, 200]) == [97, 197] && MktPlot.names([]).isEmpty)
    ok("two levels close together: the lower name goes below", MktPlot.names([22, 20]) == [38, 17], "\(MktPlot.names([22, 20]))")
    ok("no room for a third name, none over another", MktPlot.names([100, 101, 102]) == [97, 117, nil] && MktPlot.names([4]) == [20], "\(MktPlot.names([100, 101, 102]))")
    ok("ramp and mix", MktPlot.ramp(0.5, 0.25, 0.75) == 0.5 && MktPlot.ramp(0, 0.2, 1) == 0 && MktPlot.ramp(2, 0.2, 1) == 1 && MktPlot.mix(10, 20, 0.25) == 12.5)
}
