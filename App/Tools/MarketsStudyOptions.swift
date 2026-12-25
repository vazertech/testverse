import SwiftUI

@MainActor final class MktChainBook: ObservableObject {
    @Published private(set) var dates: [String] = []
    @Published private(set) var lot: Double?
    @Published private(set) var chain: MktChain?
    @Published private(set) var busy = false
    @Published private(set) var why: String?
    @Published var day = ""

    func open(_ i: MktItem) async {
        busy = true; why = nil; chain = nil; dates = []
        defer { busy = false }
        do {
            let e = try await Markets.shared.expiries(i)
            dates = e.days; lot = e.lot
            guard let d = e.days.first else { why = "No options are traded on this one."; return }
            day = d
            chain = try await Markets.shared.chain(i, d)
        } catch { why = (error as? MktFault)?.says ?? "The options did not load." }
    }
    func pick(_ i: MktItem, _ d: String) async {
        guard d != day || chain == nil else { return }
        day = d; busy = true; why = nil
        defer { busy = false }
        do { let c = try await Markets.shared.chain(i, d); if day == d { chain = c } }
        catch { why = (error as? MktFault)?.says ?? "The options did not load." }
    }
    func left(_ m: Mkt) -> Double {
        guard let end = MktClock.date(day, m == .india ? 930 : 960, m) else { return 30 }
        return max(end.timeIntervalSince(Markets.now) / 86_400, 0.05)
    }
}

struct MktExpiryMenu: View {
    @ObservedObject var book: MktChainBook
    let item: MktItem
    var body: some View {
        FilterMenu(title: book.day.isEmpty ? "Expiry" : "Ends \(MktWhen.day(book.day, item.market))") {
            ForEach(book.dates.prefix(12), id: \.self) { d in FilterTick(title: MktWhen.day(d, item.market), on: d == book.day) { Task { await book.pick(item, d) } } }
        }
    }
}

struct MktIdeasPage: View {
    @State var items: [MktItem]
    @StateObject private var book = MktChainBook()
    @ObservedObject private var box = Markets.shared
    @State private var recipe = MktRecipe.call
    @State private var legs: [MktLeg] = []
    @State private var lots = 1.0
    @State private var later = 0.0
    @State private var more = 0.0
    @State private var at: Int?
    @State private var info: MktInfo?

    var body: some View {
        MktStudy(.ideas, $items) {
            if let i = items.first, let now = book.chain?.now ?? box.quote(i)?.price, !legs.isEmpty { top(i, now) }
            else { MktWait(busy: book.busy, why: book.why, height: 240) }
        } sheet: {
            if let i = items.first, let now = book.chain?.now ?? box.quote(i)?.price, !legs.isEmpty {
                recipes
                FilterRow {
                    MktExpiryMenu(book: book, item: i)
                }
                MktQuiet(text: recipe.wants)
                numbers(i, now)
                MktHead("The parts") { MktInfoDot { info = parts } }
                legCards(i, now)
                MktHead("What if")
                MktCard {
                    MktStep(name: "Days from now", value: $later, step: 0.125, range: 0...1) { v in v >= 1 ? "Last day" : v == 0 ? "Today" : "\(Int((v * book.left(i.market)).rounded()))" }
                    Divider()
                    MktStep(name: "Expected swing", value: $more, step: 2, range: -20...40) { v in v == 0 ? "As now" : String(format: "%+.0f points", v) }
                    Divider()
                    MktStep(name: "Lots", value: $lots, step: 1, range: 1...50) { "\(Int($0))" }
                }
                MktQuiet(text: "Worked out with the usual option sum (Black and Scholes), without brokerage or tax. Real prices differ, most of all far from the current price.")
            }
        }
        .task(id: items) { if let i = items.first { at = nil; await box.refreshPrices([i]); await book.open(i); build() } }
        .onChange(of: book.chain) { _, _ in build() }
        .onChange(of: recipe) { _, _ in at = nil; build() }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
    }

    private var rate: Double { items.first?.market == .us ? box.rates.newest["us.sofr"]?.value ?? 4 : box.rates.newest["in.call"]?.value ?? 5.5 }

    private func build() {
        guard let i = items.first, let c = book.chain, let now = c.now ?? box.quote(i)?.price else { return }
        let rows = c.rows.sorted { $0.strike < $1.strike }
        var gap = MktRecipe.step(now)
        if let k = rows.firstIndex(where: { $0.strike >= now }), k > 0 { gap = max(rows[k].strike - rows[k - 1].strike, 0.01) }
        let days = book.left(i.market)
        var usual = 20.0
        if let near = rows.min(by: { a, b in abs(a.strike - now) < abs(b.strike - now) }), let s = near.call?.swing ?? near.put?.swing { usual = s }
        legs = recipe.legs(now: now, step: gap, days: days, swing: usual, rate: rate) { kind, strike in
            guard let row = rows.first(where: { abs($0.strike - strike) < 0.005 }), let side = kind == .call ? row.call : row.put, let p = side.price, p > 0 else { return nil }
            return (paid: p, swing: side.swing ?? usual)
        }
    }
    private func idea(_ i: MktItem) -> MktIdea { MktIdea(legs: legs, lot: (book.lot ?? 1) * lots) }

    @ViewBuilder private func top(_ i: MktItem, _ now: Double) -> some View {
        let x = idea(i), days = book.left(i.market)
        let most: Double = legs.map(\.swing).max() ?? 20
        let spread: Double = now * 0.01 * most * (days / 365).squareRoot() * 2.2
        let width: Double = max(now * 0.04, spread)
        let prices: [Double] = (0...80).map { now - width + 2 * width * Double($0) / 80 }
        let end: [Double] = prices.map { x.end($0) }
        let mid: [Double] = prices.map { x.on($0, days: max(days * (1 - later), 0.02), rate: rate, more: more) }
        let k = min(at ?? 40, 80)
        MktTopLine(big: MktSay.money(end[k], i.market, whole: true), sub: "on the last day, if \(i.symbol) is at \(MktSay.price(prices[k], i.market))", value: end[k])
        MktPay(end: end, mid: mid, at: $at).frame(height: 170)
        HStack {
            Text(MktSay.loose(prices[0], i.market)); Spacer(); Text("now \(MktSay.loose(now, i.market))"); Spacer(); Text(MktSay.loose(prices[80], i.market))
        }
        .font(.system(size: 13)).monospacedDigit().foregroundStyle(.white.opacity(0.6))
        HStack(spacing: 16) {
            key(MktInk.upTop, "Last day"); key(.white.opacity(0.6), later == 0 ? "Today" : later >= 1 ? "Last day" : "In \(Int((later * days).rounded())) days")
            Text(MktSay.money(mid[k], i.market, whole: true)).font(.system(size: 14, weight: .medium)).monospacedDigit().foregroundStyle(.white)
        }
    }
    private func key(_ c: Color, _ t: String) -> some View {
        HStack(spacing: 6) { Pill().fill(c).frame(width: 14, height: 3); Text(t).font(.system(size: 14)).foregroundStyle(.white.opacity(0.7)) }
    }
    private var recipes: some View {
        FilterRow { ForEach(MktRecipe.allCases) { r in FilterPill(title: r.name, on: recipe == r) { recipe = r } } }
    }
    private func numbers(_ i: MktItem, _ now: Double) -> some View {
        let x = idea(i), m = i.market, c = x.cost
        var l: [MktLines.Line] = []
        l.append(.init(name: c <= 0 ? "You pay" : "You receive", value: MktSay.money(abs(c), m, whole: true), sub: legs.contains { $0.kind == .share } ? "with the shares themselves" : nil))
        l.append(.init(name: "Most it can make", value: x.best.map { MktSay.money($0, m, whole: true) } ?? "No limit"))
        l.append(.init(name: "Most it can lose", value: x.worst.map { MktSay.money(abs($0), m, whole: true) } ?? "No limit", info: MktInfo(title: "Most it can lose", badge: nil, parts: [
            ("What it is", "The largest loss on the last day, at any price of the share."),
            ("No limit", "A sold option without a bought one behind it can lose more than was ever received. Brokers ask for a large deposit for that.")])))
        if !x.evens.isEmpty { l.append(.init(name: "Breaks even at", value: x.evens.map { MktSay.loose($0, m) }.joined(separator: " and "))) }
        if let p = x.chance(now: now, days: book.left(m), swing: legs.map(\.swing).max() ?? 20, rate: rate) {
            l.append(.init(name: "Chance of a gain", value: String(format: "%.0f%%", p), info: MktInfo(title: "Chance of a gain", badge: nil, parts: [
                ("What it is", "How often the last day ends above zero, if prices move the way the option market expects right now."),
                ("How far to trust it", "It is a sum, not a forecast. Large jumps happen more often than it assumes, and it says nothing about how large a loss is.")])))
        }
        return MktLines(l)
    }
    private var parts: MktInfo {
        MktInfo(title: "The parts", badge: nil, parts: [
            ("Moves with the share", "How much the option changes when the share moves by 1."),
            ("Per day", "What a day of waiting costs, or brings, when nothing else changes."),
            ("Per point of swing", "What it gains or loses when the expected swing changes by one point.")])
    }
    private func legCards(_ i: MktItem, _ now: Double) -> some View {
        VStack(spacing: 10) {
            ForEach($legs) { $leg in
                MktCard {
                    HStack {
                        Text("\(leg.count > 0 ? "Bought" : "Sold") \(leg.kind == .share ? "share" : leg.kind == .call ? "call" : "put")").font(.system(size: 16, weight: .medium))
                        Spacer()
                        Text(MktSay.price(leg.paid, i.market)).font(.system(size: 16, weight: .medium)).monospacedDigit()
                    }
                    .padding(.vertical, 8)
                    if leg.kind != .share {
                        MktStep(name: "Strike", value: strike($leg), step: gap, range: gap...max(now * 3, gap * 2)) { MktSay.loose($0, i.market) }
                        if let w = MktOption.worth(call: leg.kind == .call, now: now, strike: leg.strike, days: book.left(i.market), swing: leg.swing, rate: rate) {
                            Text(String(format: "Moves with the share %.2f, per day %.2f, per point of swing %.2f", w.delta * Double(leg.count), w.theta * Double(leg.count), w.vega * Double(leg.count)))
                                .font(.system(size: 13)).monospacedDigit().foregroundStyle(.secondary).frame(maxWidth: .infinity, alignment: .leading).padding(.vertical, 6)
                        }
                    }
                }
            }
        }
    }
    private var gap: Double {
        let s = (book.chain?.rows.map(\.strike) ?? []).sorted(), now = book.chain?.now ?? s.last ?? 100
        guard let k = s.firstIndex(where: { $0 >= now }), k > 0 else { return MktRecipe.step(now) }
        return max(s[k] - s[k - 1], 0.01)
    }
    private func strike(_ leg: Binding<MktLeg>) -> Binding<Double> {
        Binding(get: { leg.wrappedValue.strike }, set: { v in
            var l = leg.wrappedValue
            l.strike = v
            let row = book.chain?.rows.first { abs($0.strike - v) < 0.005 }, side = l.kind == .call ? row?.call : row?.put
            if let s = side?.swing { l.swing = s }
            if let p = side?.price, p > 0 { l.paid = p }
            else if let i = items.first, let now = book.chain?.now, let w = MktOption.worth(call: l.kind == .call, now: now, strike: v, days: book.left(i.market), swing: l.swing, rate: rate) { l.paid = w.price }
            leg.wrappedValue = l
        })
    }
}

struct MktPay: View {
    let end: [Double], mid: [Double]
    @Binding var at: Int?
    var body: some View {
        GeometryReader { g in
            let all: [Double] = end + mid + [0]
            let hi = all.max() ?? 1, lo = all.min() ?? -1, r = max(hi - lo, 1e-9), h = g.size.height, w = g.size.width
            let y: (Double) -> CGFloat = { h * 0.05 + h * 0.9 * CGFloat((hi - $0) / r) }
            let x: (Int) -> CGFloat = { w * CGFloat($0) / CGFloat(max(end.count - 1, 1)) }
            let zero = y(0)
            ZStack(alignment: .topLeading) {
                area(end, x, y, zero).fill(MktInk.upTop.opacity(0.22)).mask(alignment: .top) { Rectangle().frame(height: max(zero, 0)) }
                area(end, x, y, zero).fill(MktInk.downTop.opacity(0.28)).mask(alignment: .bottom) { Rectangle().frame(height: max(h - zero, 0)) }
                Path { p in p.move(to: CGPoint(x: 0, y: zero)); p.addLine(to: CGPoint(x: w, y: zero)) }.stroke(.white.opacity(0.3), lineWidth: 1)
                Path { p in p.move(to: CGPoint(x: w / 2, y: 0)); p.addLine(to: CGPoint(x: w / 2, y: h)) }.stroke(.white.opacity(0.25), style: StrokeStyle(lineWidth: 1, dash: [3, 4]))
                line(mid, x, y).stroke(.white.opacity(0.6), style: StrokeStyle(lineWidth: 1.5, lineCap: .round, lineJoin: .round, dash: [5, 4]))
                line(end, x, y).stroke(MktInk.upTop, style: StrokeStyle(lineWidth: 2.5, lineCap: .round, lineJoin: .round))
                if let k = at, k < end.count {
                    Path { p in p.move(to: CGPoint(x: x(k), y: 0)); p.addLine(to: CGPoint(x: x(k), y: h)) }.stroke(.white.opacity(0.5), lineWidth: 1)
                    Circle().fill(.white).frame(width: 10, height: 10).position(x: x(k), y: y(end[k]))
                }
            }
            .contentShape(Rectangle())
            .gesture(DragGesture(minimumDistance: 0).onChanged { v in
                let k = min(max(Int((v.location.x / max(w, 1) * CGFloat(end.count - 1)).rounded()), 0), end.count - 1)
                if k != at { Haptic.tap(); at = k }
            }.onEnded { _ in at = nil })
        }
        .accessibilityElement().accessibilityLabel("Gain and loss by price")
    }
    private func line(_ v: [Double], _ x: (Int) -> CGFloat, _ y: (Double) -> CGFloat) -> Path {
        Path { p in for (k, a) in v.enumerated() { let q = CGPoint(x: x(k), y: y(a)); if k == 0 { p.move(to: q) } else { p.addLine(to: q) } } }
    }
    private func area(_ v: [Double], _ x: (Int) -> CGFloat, _ y: (Double) -> CGFloat, _ zero: CGFloat) -> Path {
        var p = line(v, x, y)
        p.addLine(to: CGPoint(x: x(max(v.count - 1, 0)), y: zero)); p.addLine(to: CGPoint(x: 0, y: zero)); p.closeSubpath()
        return p
    }
}

struct MktCrowdPage: View {
    enum Show: String, CaseIterable { case open = "Open now", new = "New today", swing = "Expected swing" }
    @State var items: [MktItem]
    @StateObject private var book = MktChainBook()
    @State private var show = Show.open
    @State private var wide = false
    @State private var at: Int?
    @State private var info: MktInfo?

    var body: some View {
        MktStudy(.crowd, $items) {
            if let i = items.first, let c = book.chain, let now = c.now { top(i, c, now) } else { MktWait(busy: book.busy, why: book.why, height: 200) }
            MktSegments(all: Show.allCases.map(\.rawValue), on: show.rawValue) { show = Show(rawValue: $0) ?? .open; at = nil }
        } sheet: {
            if let i = items.first, let c = book.chain, let now = c.now {
                FilterRow {
                    MktExpiryMenu(book: book, item: i)
                    FilterPill(title: "Near the price", on: !wide) { wide = false }
                    FilterPill(title: "All strikes", on: wide) { wide = true }
                }
                if show == .swing { smile(i, c, now) } else { bars(i, c, now) }
                MktHead("In numbers")
                MktLines(lines(i, c, now))
            }
        }
        .task(id: items) { if let i = items.first { await book.open(i) } }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
    }

    private func near(_ c: MktChain, _ now: Double) -> [MktStrike] {
        let s = c.rows.sorted { $0.strike < $1.strike }
        guard !wide, let k = s.enumerated().min(by: { a, b in abs(a.element.strike - now) < abs(b.element.strike - now) })?.offset else { return s }
        return Array(s[max(0, k - 8)...min(s.count - 1, k + 8)])
    }
    @ViewBuilder private func top(_ i: MktItem, _ c: MktChain, _ now: Double) -> some View {
        let x = MktCrowd.of(c)
        if show == .swing {
            let near = c.rows.min(by: { a, b in abs(a.strike - now) < abs(b.strike - now) })
            let s = near?.call?.swing ?? near?.put?.swing
            MktTopLine(big: s.map { String(format: "%.1f%%", $0) } ?? "–", sub: "expected swing a year, next to the price", value: s ?? 0)
        } else {
            MktTopLine(big: x.ratio.map { String(format: "%.2f", $0) } ?? "–", sub: "open puts for each open call", value: x.ratio ?? 0)
        }
        HStack {
            MktChip(stamp: c.stamp, market: i.market, board: .derivatives, top: true)
            Spacer()
            Text("\(i.symbol) \(MktSay.price(now, i.market))").font(.system(size: 15, weight: .medium)).monospacedDigit().foregroundStyle(.white)
        }
    }
    private func size(_ s: MktOptionSide?) -> Double {
        guard let s, let o = s.openInterest else { return 0 }
        return show == .open ? o : o - (s.openInterestBefore ?? o)
    }
    private func bars(_ i: MktItem, _ c: MktChain, _ now: Double) -> some View {
        let r = near(c, now)
        let full = max(r.flatMap { [abs(size($0.call)), abs(size($0.put))] }.max() ?? 1, 1)
        let next = r.firstIndex { $0.strike >= now }
        return VStack(spacing: 0) {
            HStack { Text("Puts"); Spacer(); Text("Strike"); Spacer(); Text("Calls") }.font(.system(size: 13)).foregroundStyle(.secondary).padding(.bottom, 6)
            ForEach(Array(r.enumerated()), id: \.offset) { k, s in
                if k == next {
                    HStack(spacing: 8) { Rectangle().fill(Color.secondary.opacity(0.4)).frame(height: 1); Text("now \(MktSay.loose(now, i.market))").font(.system(size: 12, weight: .medium)).fixedSize(); Rectangle().fill(Color.secondary.opacity(0.4)).frame(height: 1) }.padding(.vertical, 3)
                }
                HStack(spacing: 8) {
                    bar(size(s.put), full, .trailing, MktInk.down, i.market)
                    Text(MktSay.loose(s.strike, i.market)).font(.system(size: 14, weight: .medium)).monospacedDigit().frame(width: 72)
                    bar(size(s.call), full, .leading, MktInk.up, i.market)
                }
                .frame(height: 28)
            }
            if show == .new { MktQuiet(text: "Pale bars are options that were closed today.") }
        }
    }
    private func bar(_ v: Double, _ full: Double, _ side: Alignment, _ c: Color, _ m: Mkt) -> some View {
        GeometryReader { g in
            ZStack(alignment: side) {
                RoundedRectangle(cornerRadius: 5, style: .continuous).fill(c.opacity(v < 0 ? 0.22 : 0.75)).frame(width: max(v == 0 ? 0 : 3, g.size.width * CGFloat(min(abs(v) / full, 1))), height: 18)
                Text(MktSay.many(abs(v), m)).font(.system(size: 11)).monospacedDigit().foregroundStyle(Color.primary.opacity(v == 0 ? 0 : 0.75)).padding(.horizontal, 5)
            }
            .frame(width: g.size.width, height: g.size.height, alignment: side)
        }
    }
    private func swing(_ s: MktStrike, _ now: Double) -> Double? {
        if s.strike < now { return s.put?.swing ?? s.call?.swing }
        return s.call?.swing ?? s.put?.swing
    }
    @ViewBuilder private func smile(_ i: MktItem, _ c: MktChain, _ now: Double) -> some View {
        let r: [MktStrike] = near(c, now).filter { swing($0, now) != nil }
        let v: [Double] = r.compactMap { swing($0, now) }
        if v.count > 2 {
            MktCard {
                HStack {
                    Text(at.map { "Strike \(MktSay.loose(r[min($0, r.count - 1)].strike, i.market))" } ?? "By strike").font(.system(size: 16, weight: .medium)); Spacer()
                    if let k = at { Text(String(format: "%.1f%%", v[min(k, v.count - 1)])).font(.system(size: 16, weight: .medium)).monospacedDigit() }
                }
                .padding(.vertical, 8)
                MktChart(values: v, split: r.firstIndex { $0.strike >= now }, color: .primary, under: Color(.secondarySystemBackground), fill: false, inScroll: true, at: $at).frame(height: 150)
                HStack { Text(MktSay.loose(r[0].strike, i.market)); Spacer(); Text(MktSay.loose(r[r.count - 1].strike, i.market)) }.font(.system(size: 13)).monospacedDigit().foregroundStyle(.secondary).padding(.vertical, 6)
            }
            MktQuiet(text: "Left of the dashed line are puts below the price, right of it calls above it. A steep left side means protection against a fall is dear.")
        } else { MktQuiet(text: "This source gives no expected swing for these options.") }
    }
    private func lines(_ i: MktItem, _ c: MktChain, _ now: Double) -> [MktLines.Line] {
        let x = MktCrowd.of(c), m = i.market
        var l: [MktLines.Line] = []
        if let v = x.move { l.append(.init(name: "Move priced in", value: String(format: "± %.1f%%", v), sub: "until \(MktWhen.day(c.expiry, m))", info: MktInfo(title: "Move priced in", badge: nil, parts: [("What it is", "What a call and a put next to the price cost together, as a part of the price."), ("How to read it", "Someone who buys both needs a larger move than this to gain. It has no direction.")]))) }
        if let v = x.pain { l.append(.init(name: "Least paid out at", value: MktSay.loose(v, m), sub: MktSay.change((v / now - 1) * 100, 1) + " from now", info: MktInfo(title: "Least paid out at", badge: nil, parts: [("What it is", "The closing price at which all open options together would pay their owners least. Often called max pain."), ("How far to trust it", "Little. Some believe prices drift there before expiry, but tests show a weak effect at best, and the point moves every day.")]))) }
        if let v = x.topCall { l.append(.init(name: "Most calls at", value: MktSay.loose(v, m))) }
        if let v = x.topPut { l.append(.init(name: "Most puts at", value: MktSay.loose(v, m))) }
        if let v = x.tilt { l.append(.init(name: "Puts dearer by", value: String(format: "%.1f points", v), info: MktInfo(title: "Puts dearer by", badge: nil, parts: [("What it is", "The expected swing of puts 5% below the price, less that of calls 5% above."), ("How to read it", "Above zero is normal for shares: more people pay for protection than for a jump. A rising number means more worry.")]))) }
        l.append(.init(name: "Open calls", value: MktSay.many(x.calls, m))); l.append(.init(name: "Open puts", value: MktSay.many(x.puts, m)))
        return l
    }
}
