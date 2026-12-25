import SwiftUI

enum MktPeriod: String, CaseIterable, Identifiable {
    case day = "Today", week = "Week", month = "Month", quarter = "3 months", year = "Year"
    var id: String { rawValue }
    var says: String { switch self { case .day: "today"; case .week: "in a week"; case .month: "in a month"; case .quarter: "in 3 months"; case .year: "in a year" } }
    var full: Double { switch self { case .day: 3; case .week: 6; case .month: 10; case .quarter: 18; case .year: 40 } }
    func of(_ t: MktTraits) -> Double? {
        switch self { case .day: t.day; case .week: t.week; case .month: t.month; case .quarter: t.quarter; case .year: t.year }
    }
}

struct MktWhole<Top: View, Sheet: View>: View {
    let tool: MktTool
    @Binding var market: Mkt
    @ViewBuilder var top: ([MktTraits]) -> Top
    @ViewBuilder var sheet: ([MktTraits]) -> Sheet
    @ObservedObject private var pack = MktPack.shared
    @ObservedObject private var box = Markets.shared

    init(_ tool: MktTool, _ market: Binding<Mkt>, @ViewBuilder top: @escaping ([MktTraits]) -> Top, @ViewBuilder sheet: @escaping ([MktTraits]) -> Sheet) {
        self.tool = tool; _market = market; self.top = top; self.sheet = sheet
    }

    var body: some View {
        let t = pack.now(market)
        MktStudy(tool, .constant([]), most: 0) {
            MktSegments(all: Mkt.allCases.map(\.name), on: market.name) { n in market = n == Mkt.india.name ? .india : .us }
            if t.isEmpty { MktWait(busy: box.prices(market) && pack.why[market] == nil, why: why, height: 200) } else { top(t) }
        } sheet: {
            if !box.prices(market) { MktKeyCard() }
            if !t.isEmpty {
                sheet(t)
                MktQuiet(text: foot(t.count))
            }
        }
        .task(id: market) { await pack.load(market) }
        .refreshable { await pack.load(market, force: true) }
    }
    private var why: String {
        if !box.prices(market) { return "Prices for \(market == .india ? "India" : "the US") need their key." }
        return pack.why[market] ?? "Reading the prices."
    }
    private func foot(_ n: Int) -> String {
        var s = "\(n) big companies, not the whole market."
        if let l = pack.left[market], l > 0 { s += " \(l) more are being read." }
        if let w = pack.why[market] { s += " " + w }
        return s
    }
}

struct MktTraitRow: View {
    let t: MktTraits
    var sub: String? = nil
    let big: String
    var small: String? = nil
    var value: Double? = nil
    var body: some View {
        NavigationLink { MarketsDetail(item: t.item) } label: {
            HStack(spacing: 12) {
                VStack(alignment: .leading, spacing: 3) {
                    Text(t.item.name).font(.system(size: 16, weight: .medium)).foregroundStyle(.primary).lineLimit(1)
                    Text(sub ?? t.item.sector ?? t.item.symbol).font(.system(size: 14)).foregroundStyle(.secondary).lineLimit(1)
                }
                Spacer(minLength: 8)
                VStack(alignment: .trailing, spacing: 3) {
                    Text(big).font(.system(size: 16, weight: .medium)).monospacedDigit().foregroundStyle(value.map { MktInk.of($0) } ?? .primary)
                    Text(small ?? MktSay.price(t.price, t.item.market)).font(.system(size: 14)).monospacedDigit().foregroundStyle(.secondary)
                }
                .lineLimit(1)
            }
            .padding(.vertical, 11).contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

private func industries(_ t: [MktTraits]) -> [String] { Set(t.compactMap { $0.item.sector }).sorted() }

struct MktMapPage: View {
    @State var market: Mkt = .india
    @ObservedObject private var pack = MktPack.shared
    @State private var period = MktPeriod.day
    @State private var even = false
    @State private var only: String?
    @State private var info: MktInfo?

    var body: some View {
        MktWhole(.map, $market) { t in
            let up = t.filter { (period.of($0) ?? 0) > 0 }.count, down = t.filter { (period.of($0) ?? 0) < 0 }.count
            MktTopLine(big: "\(up) up, \(down) down", sub: middle(t))
            GeometryReader { g in map(t, g.size) }.frame(height: 380).padding(.horizontal, -8)
        } sheet: { t in
            FilterRow {
                FilterMenu(title: period.rawValue, on: period != .day) {
                    ForEach(MktPeriod.allCases) { p in FilterTick(title: p.rawValue, on: p == period) { period = p } }
                }
                FilterMenu(title: only ?? "All industries", on: only != nil) {
                    FilterTick(title: "All industries", on: only == nil) { only = nil }
                    ForEach(industries(t), id: \.self) { s in FilterTick(title: s, on: only == s) { only = s } }
                }
                FilterPill(title: "Same size", on: even) { even.toggle() }
            }
            strength(t)
        }
        .onChange(of: market) { only = nil }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
    }
    private func middle(_ t: [MktTraits]) -> String {
        guard let m = MktSums.cut(t.compactMap { period.of($0) }, 0.5) else { return "" }
        return "The middle company moved \(MktSay.change(m)) \(period.says)"
    }

    private struct Spot: Identifiable { let id: String; let t: MktTraits; let r: CGRect }
    private struct Plot: Identifiable { let id: String; let r: CGRect; let spots: [Spot] }

    private func size(_ t: MktTraits) -> Double { even ? 1 : max(pack.traded[t.id] ?? 0, 1) }
    private func plots(_ all: [MktTraits], _ s: CGSize) -> [Plot] {
        let t = all.filter { only == nil || $0.item.sector == only }
        var groups: [(name: String, of: [MktTraits], size: Double)] = []
        for (k, v) in Dictionary(grouping: t, by: { $0.item.sector ?? "Other" }) {
            let sum = v.reduce(0.0) { (a: Double, x: MktTraits) -> Double in a + size(x) }
            groups.append((name: k, of: v.sorted { size($0) > size($1) }, size: sum))
        }
        groups.sort { $0.size > $1.size }
        let boxes = MktTree.lay(groups.map { $0.size }, MktTree.Box(x: 0, y: 0, w: Double(s.width), h: Double(s.height)))
        var out: [Plot] = []
        for (g, b) in zip(groups, boxes) {
            let head: Double = b.w > 54 && b.h > 44 ? 15 : 0
            let inner = MktTree.lay(g.of.map { size($0) }, MktTree.Box(x: b.x + 1.5, y: b.y + 1.5 + head, w: max(b.w - 3, 1), h: max(b.h - 3 - head, 1)))
            var spots: [Spot] = []
            for (x, r) in zip(g.of, inner) { spots.append(Spot(id: x.id, t: x, r: CGRect(x: r.x, y: r.y, width: r.w, height: r.h))) }
            out.append(Plot(id: g.name, r: CGRect(x: b.x, y: b.y, width: b.w, height: head), spots: spots))
        }
        return out
    }
    private func map(_ t: [MktTraits], _ s: CGSize) -> some View {
        ZStack(alignment: .topLeading) {
            ForEach(plots(t, s)) { p in
                if p.r.height > 0 {
                    Text(p.id).font(.system(size: 10.5, weight: .medium)).foregroundStyle(MktInk.quiet).lineLimit(1)
                        .frame(width: max(p.r.width - 6, 1), height: p.r.height, alignment: .leading).offset(x: p.r.minX + 3, y: p.r.minY)
                        .allowsHitTesting(false)
                }
                ForEach(p.spots) { x in spot(x) }
            }
        }
        .environment(\.colorScheme, .dark)
    }
    private func tone(_ v: Double?) -> Color {
        guard let v, abs(v) >= period.full * 0.02 else { return Color.white.opacity(0.13) }
        let k = min(abs(v) / period.full, 1)
        if Skin.v2 { return v > 0 ? Color.white.opacity(0.16 + 0.34 * k) : Skin.red.opacity(0.34 + 0.62 * k) }
        return (v > 0 ? Color(red: 0.07, green: 0.55, blue: 0.27) : Color(red: 0.80, green: 0.22, blue: 0.17)).opacity(0.32 + 0.68 * k)
    }
    private func spot(_ x: Spot) -> some View {
        let v = period.of(x.t), w = max(x.r.width - 2, 1), h = max(x.r.height - 2, 1)
        return NavigationLink { MarketsDetail(item: x.t.item) } label: {
            VStack(spacing: 1) {
                if w > 34, h > 18 { Text(x.t.item.symbol).font(.system(size: min(15, max(9, w / 6)), weight: .semibold)) }
                if w > 34, h > 34 { Text(v.map { MktSay.change($0, 1) } ?? "–").font(.system(size: min(13, max(9, w / 7)))).monospacedDigit() }
            }
            .lineLimit(1).minimumScaleFactor(0.6).foregroundStyle(.white).padding(.horizontal, 2)
            .frame(width: w, height: h)
            .background(RoundedRectangle(cornerRadius: min(6, w / 5), style: .continuous).fill(tone(v)))
        }
        .buttonStyle(.plain)
        .offset(x: x.r.minX + 1, y: x.r.minY + 1)
        .accessibilityLabel("\(x.t.item.name) \(v.map { MktSay.change($0) } ?? "")")
    }

    @ViewBuilder private func strength(_ t: [MktTraits]) -> some View {
        let s = MktStrength.of(t)
        if s.count > 2 {
            let far = max(s.map { max(abs($0.long), abs($0.short)) }.max() ?? 1, 1)
            MktHead("Industries against the market") {
                MktInfoDot {
                    info = MktInfo(title: "Industries against the market", parts: [
                        (head: "What it shows", text: "How many points an industry's companies did better or worse than all companies here, over 3 months and over the last month."),
                        (head: "How to read it", text: "Ahead and still gaining means better in both. Ahead, losing pace means better over 3 months but worse in the last one."),
                        (head: "How far to trust it", text: "Every company counts the same, and some industries have only two or three. It describes the past; industries change places often.")])
                }
            }
            MktCard(pad: 6) {
                VStack(spacing: 0) {
                    HStack(spacing: 6) {
                        Text("Industry").frame(maxWidth: .infinity, alignment: .leading)
                        Text("3 months").frame(width: 72); Text("Month").frame(width: 72)
                    }
                    .font(.system(size: 12)).foregroundStyle(.secondary).padding(.horizontal, 8).padding(.vertical, 6)
                    ForEach(s) { x in
                        Button { Haptic.tap(); only = only == x.name ? nil : x.name } label: {
                            HStack(spacing: 6) {
                                VStack(alignment: .leading, spacing: 2) {
                                    Text(x.name).font(.system(size: 15, weight: .medium)).foregroundStyle(.primary).lineLimit(1)
                                    Text("\(x.place), \(x.count) \(x.count == 1 ? "company" : "companies")").font(.system(size: 12.5)).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.8)
                                }
                                .frame(maxWidth: .infinity, alignment: .leading)
                                MktCell(text: String(format: "%+.1f", x.long), value: x.long, full: far).frame(width: 72)
                                MktCell(text: String(format: "%+.1f", x.short), value: x.short, full: far).frame(width: 72)
                            }
                            .padding(.horizontal, 8).padding(.vertical, 7).contentShape(Rectangle())
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
        }
    }
}

struct MktMoversPage: View {
    enum Kind: String, CaseIterable, Identifiable {
        case up = "Up most", down = "Down most", odd = "Unusual", busy = "Busiest", high = "Near year's high", low = "Near year's low"
        var id: String { rawValue }
        var timed: Bool { self == .up || self == .down }
        var says: String {
            switch self {
            case .up, .down: "By how far the price moved."
            case .odd: "Today's move against that share's own ordinary day. 3 means three times as far as it usually moves."
            case .busy: "Shares changing hands on the last full day against the average of 20 days."
            case .high: "How far under the highest price of the past year."
            case .low: "How far over the lowest price of the past year."
            }
        }
    }
    @State var market: Mkt = .india
    @State var kind = Kind.up
    @State private var period = MktPeriod.day
    @State private var only: String?

    var body: some View {
        MktWhole(.movers, $market) { t in
            let v = t.compactMap { period.of($0) }
            let up = v.filter { $0 > 0 }.count, down = v.filter { $0 < 0 }.count
            MktTopLine(big: "\(up) up, \(down) down", sub: "of \(v.count) big companies, \(period.says)")
            bar(up, v.count - up - down, down)
        } sheet: { t in
            FilterRow { ForEach(Kind.allCases) { k in FilterPill(title: k.rawValue, on: k == kind) { kind = k } } }
            FilterRow {
                FilterMenu(title: period.rawValue, on: period != .day) {
                    ForEach(MktPeriod.allCases) { p in FilterTick(title: p.rawValue, on: p == period) { period = p } }
                }
                FilterMenu(title: only ?? "All industries", on: only != nil) {
                    FilterTick(title: "All industries", on: only == nil) { only = nil }
                    ForEach(industries(t), id: \.self) { s in FilterTick(title: s, on: only == s) { only = s } }
                }
            }
            MktQuiet(text: kind.says)
            let rows = list(t)
            if rows.isEmpty { MktQuiet(text: "None fits right now.") }
            LazyVStack(spacing: 0) { ForEach(rows) { x in row(x) } }
        }
        .onChange(of: market) { only = nil }
    }
    private func bar(_ a: Int, _ b: Int, _ c: Int) -> some View {
        GeometryReader { g in
            let all = CGFloat(max(a + b + c, 1)), w = g.size.width - 6
            HStack(spacing: 3) {
                Pill().fill(MktInk.up).frame(width: max(w * CGFloat(a) / all, 2))
                Pill().fill(Color.white.opacity(0.3)).frame(width: max(w * CGFloat(b) / all, 2))
                Pill().fill(MktInk.downTop).frame(width: max(w * CGFloat(c) / all, 2))
            }
        }
        .frame(height: 8).accessibilityHidden(true)
    }
    private func number(_ t: MktTraits) -> Double? {
        switch kind { case .up, .down: period.of(t); case .odd: t.odd; case .busy: t.busy; case .high: t.top; case .low: t.low }
    }
    private func list(_ t: [MktTraits]) -> [MktTraits] {
        var x: [(t: MktTraits, v: Double)] = []
        for i in t where only == nil || i.item.sector == only {
            guard let v = number(i) else { continue }
            if kind == .up, v <= 0 { continue }
            if kind == .down, v >= 0 { continue }
            x.append((t: i, v: v))
        }
        switch kind {
        case .up, .busy, .high: x.sort { $0.v > $1.v }
        case .down, .low: x.sort { $0.v < $1.v }
        case .odd: x.sort { abs($0.v) > abs($1.v) }
        }
        return x.prefix(25).map { $0.t }
    }
    @ViewBuilder private func row(_ t: MktTraits) -> some View {
        let v = number(t) ?? 0
        switch kind {
        case .up, .down: MktTraitRow(t: t, big: MktSay.change(v), value: v)
        case .odd: MktTraitRow(t: t, big: String(format: "%.1f times", abs(v)), small: t.day.map { MktSay.change($0) + " today" }, value: t.day)
        case .busy: MktTraitRow(t: t, big: String(format: "%.1f times", v), small: t.day.map { MktSay.change($0) + " today" })
        case .high: MktTraitRow(t: t, big: v > -0.05 ? "At its high" : MktSay.change(v))
        case .low: MktTraitRow(t: t, big: v < 0.05 ? "At its low" : MktSay.change(v))
        }
    }
}

struct MktScreenPage: View {
    @State var market: Mkt = .india
    @ObservedObject private var box = Markets.shared
    @State private var sort = MktSieve.Field.year
    @State private var least = false
    @State private var only: String?
    @State private var info: MktInfo?

    var body: some View {
        MktWhole(.screen, $market) { t in
            let n = fits(t).count
            MktTopLine(big: "\(n) of \(t.count)", sub: box.settings.sieves.isEmpty ? "Add a line below to narrow it down" : "big companies fit every line below")
            MktGauge(part: Double(n) / Double(max(t.count, 1)), low: "None", high: "All").environment(\.colorScheme, .dark)
        } sheet: { t in
            if !box.settings.sieves.isEmpty { MktCard(pad: 4) { VStack(spacing: 0) { ForEach(box.settings.sieves) { s in line(s) } } } }
            FilterRow {
                FilterMenu(title: "Add a line") {
                    ForEach(MktSieve.Field.allCases) { f in Button(f.name) { Haptic.tap(); add(f) } }
                }
                FilterMenu(title: "Start from") {
                    Button("Calm and rising") { set([(.swing, false, 25), (.long, true, 0), (.quarter, true, 0)]) }
                    Button("Close to the year's high") { set([(.top, true, -5), (.busy, true, 1)]) }
                    Button("Fallen far, now turning") { set([(.top, false, -20), (.month, true, 0)]) }
                    Button("Empty") { set([]) }
                }
                FilterMenu(title: only ?? "All industries", on: only != nil) {
                    FilterTick(title: "All industries", on: only == nil) { only = nil }
                    ForEach(industries(t), id: \.self) { s in FilterTick(title: s, on: only == s) { only = s } }
                }
                FilterMenu(title: "Sort: \(sort.name.lowercased())", on: true) {
                    ForEach(MktSieve.Field.allCases) { f in FilterTick(title: f.name, on: f == sort) { sort = f } }
                }
                FilterPill(title: "Lowest first", on: least) { least.toggle() }
            }
            let rows = sorted(fits(t))
            if rows.isEmpty { MktQuiet(text: "No company fits every line. Loosen one.") }
            LazyVStack(spacing: 0) {
                HStack { Text("Company"); Spacer(); Text(sort.name) }.font(.system(size: 13)).foregroundStyle(.secondary)
                ForEach(rows) { x in MktTraitRow(t: x, big: sort.of(x).map { sort.text($0) } ?? "–") }
            }
            MktQuiet(text: "This only sorts by what prices did. It says nothing about whether a share is worth buying.")
        }
        .onChange(of: market) { only = nil }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
    }
    private func fits(_ t: [MktTraits]) -> [MktTraits] {
        t.filter { x in (only == nil || x.item.sector == only) && box.settings.sieves.allSatisfy { $0.takes(x) } }
    }
    private func sorted(_ t: [MktTraits]) -> [MktTraits] {
        let f = sort
        let known = t.filter { f.of($0) != nil }, rest = t.filter { f.of($0) == nil }
        let k = known.sorted { (a: MktTraits, b: MktTraits) -> Bool in
            let x = f.of(a) ?? 0, y = f.of(b) ?? 0
            return least ? x < y : x > y
        }
        return k + rest
    }
    private func add(_ f: MktSieve.Field) {
        box.settings.sieves.append(MktSieve(field: f, over: f != .swing, value: f.start)); sort = f
    }
    private func set(_ x: [(MktSieve.Field, Bool, Double)]) {
        Haptic.tap()
        box.settings.sieves = x.map { MktSieve(field: $0.0, over: $0.1, value: $0.2) }
    }
    private func change(_ id: UUID, _ f: (inout MktSieve) -> Void) {
        guard let k = box.settings.sieves.firstIndex(where: { $0.id == id }) else { return }
        Haptic.tap(); f(&box.settings.sieves[k])
    }
    private func shift(_ s: MktSieve, _ by: Int) {
        let all = s.field.steps
        var near = 0
        for (k, v) in all.enumerated() where abs(v - s.value) < abs(all[near] - s.value) { near = k }
        let to = min(max(near + by, 0), all.count - 1)
        change(s.id) { $0.value = all[to] }
    }
    private func line(_ s: MktSieve) -> some View {
        HStack(spacing: 8) {
            VStack(alignment: .leading, spacing: 3) {
                HStack(spacing: 4) {
                    Text(s.field.name).font(.system(size: 15, weight: .medium)).lineLimit(1).minimumScaleFactor(0.8)
                    MktInfoDot { info = MktInfo(title: s.field.name, parts: [(head: "What it is", text: s.field.why)]) }
                }
                Button { change(s.id) { $0.over.toggle() } } label: {
                    Text(s.over ? "at least" : "at most").font(.system(size: 14)).foregroundStyle(.secondary).underline(true, pattern: .dot)
                }
                .buttonStyle(.plain).accessibilityHint("Changes between at least and at most")
            }
            Spacer(minLength: 4)
            round("minus", "Lower") { shift(s, -1) }
            Text(s.field.text(s.value)).font(.system(size: 15, weight: .medium)).monospacedDigit().frame(minWidth: 66)
            round("plus", "Higher") { shift(s, 1) }
            round("xmark", "Remove") { Haptic.tap(); box.settings.sieves.removeAll { $0.id == s.id } }
        }
        .padding(.horizontal, 10).padding(.vertical, 8)
    }
    private func round(_ icon: String, _ name: String, _ act: @escaping () -> Void) -> some View {
        Button(action: act) {
            Image(systemName: icon).font(.system(size: 13, weight: .semibold)).foregroundStyle(icon == "xmark" ? Color.secondary : Color.primary)
                .frame(width: 32, height: 36).contentShape(Rectangle())
        }
        .buttonStyle(.plain).accessibilityLabel(name)
    }
}

struct MktTogetherPage: View {
    @State var items: [MktItem]
    @StateObject private var daily = MktDaily()
    @State private var reach = MktReach.two
    @State private var pick: [Int] = []

    private struct Pair { let a: Int, b: Int, v: Double }

    var body: some View {
        let m = weeks, p = pairs(m)
        let on: Pair? = p.first { pick == [$0.a, $0.b] } ?? p.first
        MktStudy(.together, $items, most: 8) {
            if let on, on.a < items.count, on.b < items.count {
                MktTopLine(big: String(format: "%.2f", on.v), sub: "\(items[on.a].name) and \(items[on.b].name): \(word(on.v))")
                MktDots(x: m[on.a], y: m[on.b]).frame(height: 170)
                Text("Each dot is one week: sideways \(items[on.a].symbol), upwards \(items[on.b].symbol).").font(.system(size: 13)).foregroundStyle(MktInk.quiet)
            } else { MktWait(busy: daily.busy, why: daily.why ?? "Two shares with half a year of prices are needed.", height: 200) }
            MktSegments(all: [MktReach.year, .two, .five].map(\.rawValue), on: reach.rawValue) { reach = MktReach(rawValue: $0) ?? .two }
        } sheet: {
            if !p.isEmpty {
                grid(m)
                ends(p)
                MktQuiet(text: "Tap a box to see that pair. In a crash most shares fall together, whatever this table says in quiet times.")
            }
        }
        .task(id: items) { pick = []; await daily.load(items) }
    }
    private var weeks: [[Double]] {
        let all = items.map { MktSums.weekly(daily.closes($0, reach.days)) }
        guard all.count > 1, all.allSatisfy({ $0.count > 12 }) else { return [] }
        return MktSums.shared(all).closes.map { MktSums.moves($0) }
    }
    private func pairs(_ m: [[Double]]) -> [Pair] {
        var out: [Pair] = []
        for a in m.indices { for b in m.indices where b > a { if let v = MktSums.together(m[a], m[b]) { out.append(Pair(a: a, b: b, v: v)) } } }
        return out.sorted { $0.v > $1.v }
    }
    private func word(_ v: Double) -> String {
        if v > 0.8 { return "almost the same" }
        if v > 0.5 { return "often the same way" }
        if v > 0.2 { return "a little alike" }
        return v > -0.2 ? "nothing in common" : "often opposite ways"
    }
    private func grid(_ m: [[Double]]) -> some View {
        MktCard(pad: 10) {
            VStack(spacing: 4) {
                HStack(spacing: 4) {
                    Text("").frame(width: 62)
                    ForEach(m.indices, id: \.self) { b in short(b).frame(maxWidth: .infinity) }
                }
                ForEach(m.indices, id: \.self) { a in
                    HStack(spacing: 4) {
                        short(a).frame(width: 62, alignment: .leading)
                        ForEach(m.indices, id: \.self) { b in
                            let v: Double? = a == b ? nil : MktSums.together(m[a], m[b])
                            Button { Haptic.tap(); pick = [min(a, b), max(a, b)] } label: { MktCell(text: v.map { String(format: "%.2f", $0) } ?? "", value: v, full: 1) }
                                .buttonStyle(.plain).disabled(a == b)
                        }
                    }
                }
            }
        }
    }
    private func short(_ k: Int) -> some View {
        Text(k < items.count ? items[k].symbol : "").font(.system(size: 11, weight: .medium)).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.6)
    }
    @ViewBuilder private func ends(_ p: [Pair]) -> some View {
        if p.count > 2, let a = p.first, let b = p.last, let mean = MktSums.mean(p.map(\.v)) {
            MktLines([
                MktLines.Line(name: "Most alike", value: String(format: "%.2f", a.v), sub: "\(items[a.a].name) and \(items[a.b].name)"),
                MktLines.Line(name: "Least alike", value: String(format: "%.2f", b.v), sub: "\(items[b.a].name) and \(items[b.b].name)"),
                MktLines.Line(name: "All pairs, on average", value: String(format: "%.2f", mean), sub: nil)])
        }
    }
}
