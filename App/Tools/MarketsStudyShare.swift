import SwiftUI

enum MktReach: String, CaseIterable {
    case quarter = "3M", half = "6M", year = "1Y", two = "2Y", five = "5Y"
    var days: Int { switch self { case .quarter: 63; case .half: 126; case .year: 252; case .two: 504; case .five: 1260 } }
    var says: String { switch self { case .quarter: "3 months"; case .half: "6 months"; case .year: "a year"; case .two: "2 years"; case .five: "5 years" } }
}

struct MktWait: View {
    let busy: Bool
    let why: String?
    var height: CGFloat = 150
    var body: some View {
        VStack(spacing: 10) {
            if busy { ProgressView().tint(.white) } else { Text(why ?? "Nothing to show yet.").font(.system(size: 15)).multilineTextAlignment(.center) }
        }
        .foregroundStyle(.white.opacity(0.7)).frame(maxWidth: .infinity).frame(height: height)
    }
}

struct MktTopLine: View {
    let big: String
    let sub: String
    var value: Double = 0
    var body: some View {
        VStack(alignment: .leading, spacing: 2) {
            MktBig(text: big, value: value, size: 34)
            Text(sub).font(.system(size: 15)).foregroundStyle(.white.opacity(0.7)).fixedSize(horizontal: false, vertical: true)
        }
    }
}

struct MktComparePage: View {
    @State var items: [MktItem]
    @StateObject private var daily = MktDaily()
    @ObservedObject private var box = Markets.shared
    @State private var reach = MktReach.year
    @State private var at: Int?
    @State private var order = "Largest move"
    @State private var ratioAt: Int?
    @State private var info: MktInfo?

    private struct Line: Identifiable { let item: MktItem; let hue: Int; let race: [Double]; let move: Double; let swing: Double?; let drop: Double?; var id: String { item.id } }

    var body: some View {
        let s = MktSums.shared(ready.map { daily.closes($0, reach.days + 1) })
        let l = lines(s.closes)
        MktStudy(.compare, $items, most: 5) {
            if let n = l.first?.race.count, n > 1 {
                Text(at.map { MktWhen.day(s.days[min($0, n - 1)], items[0].market) } ?? "Everything starts at 100, \(reach.says) ago")
                    .font(.system(size: 15)).foregroundStyle(.white.opacity(0.7))
                MktRace(lines: l.map(\.race), flat: 100, at: $at).frame(height: 170)
                legend(l)
            } else { MktWait(busy: daily.busy, why: daily.why, height: 200) }
            MktSegments(all: MktReach.allCases.map(\.rawValue), on: reach.rawValue) { reach = MktReach(rawValue: $0) ?? .year; at = nil }
        } sheet: {
            if !l.isEmpty {
                FilterRow {
                    FilterMenu(title: order) { ForEach(["Largest move", "Smallest move", "Calmest", "Smallest drop"], id: \.self) { o in FilterTick(title: o, on: order == o) { order = o } } }
                }
                MktCard { ForEach(sorted(l)) { x in row(x); if x.id != sorted(l).last?.id { Divider() } } }
                if l.count > 1 { ratio(s) }
                if Set(ready.map(\.market)).count > 1 { MktQuiet(text: "Each line is in its own currency. Only days on which all were open are used.") }
            }
        }
        .task(id: items) { box.settings.beside = items; await daily.load(items) }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
    }

    private var ready: [MktItem] { items.filter { daily.bars[$0.id] != nil } }
    private func lines(_ closes: [[Double]]) -> [Line] {
        var out: [Line] = []
        for (k, c) in closes.enumerated() where k < ready.count {
            guard c.count > 1, let a = c.first, let z = c.last, a > 0 else { continue }
            let race: [Double] = c.map { $0 / a * 100 }
            out.append(Line(item: ready[k], hue: k, race: race, move: (z / a - 1) * 100, swing: MktSums.swing(c), drop: MktSums.drop(c)?.percent))
        }
        return out
    }
    private func sorted(_ l: [Line]) -> [Line] {
        switch order {
        case "Smallest move": l.sorted { $0.move < $1.move }
        case "Calmest": l.sorted { ($0.swing ?? 999) < ($1.swing ?? 999) }
        case "Smallest drop": l.sorted { abs($0.drop ?? 999) < abs($1.drop ?? 999) }
        default: l.sorted { $0.move > $1.move }
        }
    }
    private func legend(_ l: [Line]) -> some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 16) {
                ForEach(l) { x in
                    HStack(spacing: 6) {
                        Circle().fill(MktHue.at(x.hue)).frame(width: 8, height: 8)
                        Text(x.item.symbol).foregroundStyle(.white.opacity(0.7))
                        Text(MktSay.change(x.race[min(at ?? x.race.count - 1, x.race.count - 1)] - 100, 1)).monospacedDigit().foregroundStyle(.white)
                    }
                    .font(.system(size: 14, weight: .medium))
                }
            }
        }
    }
    private func row(_ x: Line) -> some View {
        HStack(alignment: .firstTextBaseline) {
            VStack(alignment: .leading, spacing: 3) {
                Text(x.item.name).font(.system(size: 16, weight: .medium)).lineLimit(1)
                Text(sub(x)).font(.system(size: 14)).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.8)
            }
            Spacer(minLength: 8)
            Text(MktSay.change(x.move, 1)).font(.system(size: 16, weight: .medium)).monospacedDigit().foregroundStyle(MktInk.of(x.move))
        }
        .padding(.vertical, 9)
    }
    private func sub(_ x: Line) -> String {
        var p: [String] = []
        if let s = x.swing { p.append(String(format: "swings %.0f%% a year", s)) }
        if let d = x.drop { p.append(String(format: "worst drop %.0f%%", abs(d))) }
        return p.joined(separator: ", ")
    }
    @ViewBuilder private func ratio(_ s: (days: [String], closes: [[Double]])) -> some View {
        if s.closes.count > 1, let g = MktSums.gap(s.closes[0], s.closes[1]) {
            MktHead("\(ready[0].symbol) against \(ready[1].symbol)") {
                MktInfoDot { info = MktInfo(title: "One price against another", badge: nil, parts: [
                    ("What it shows", "The first price divided by the second, so it rises when the first does better."),
                    ("Distance from usual", "How far the ratio is from its average over the time chosen, counted in its own ordinary spread. Beyond 2 is rare."),
                    ("How far to trust it", "A gap can stay wide or grow. Two companies that moved together may stop doing so for a good reason.")]) }
            }
            MktCard {
                HStack {
                    Text(MktSay.trim(String(format: "%.4f", g.ratio[min(ratioAt ?? g.ratio.count - 1, g.ratio.count - 1)]))).font(.system(size: 22, weight: .semibold)).monospacedDigit()
                    Spacer()
                    Text(ratioAt.map { MktWhen.day(s.days[min($0, s.days.count - 1)], ready[0].market) } ?? far(g.now)).font(.system(size: 14)).foregroundStyle(.secondary)
                }
                .padding(.vertical, 8)
                MktChart(values: g.ratio, before: g.usual, color: .primary, under: Color(.secondarySystemBackground), fill: false, inScroll: true, at: $ratioAt).frame(height: 110).padding(.bottom, 8)
            }
        }
    }
    private func far(_ z: Double) -> String { abs(z) < 0.5 ? "close to its usual level" : String(format: "%.1f spreads %@ usual", abs(z), z > 0 ? "above" : "below") }
}

struct MktPastPage: View {
    @State var items: [MktItem]
    @StateObject private var daily = MktDaily()
    @State private var by = "Days"
    @State private var only = "All"
    @State private var order = "Newest first"
    @State private var shown = 40

    private struct Row: Identifiable { let id: String; let bar: MktBar; let move: Double? }

    var body: some View {
        let all = rows, r = filtered(all)
        MktStudy(.past, $items) {
            if let first = all.first {
                let up = all.filter { ($0.move ?? 0) > 0 }.count
                MktTopLine(big: MktSay.price(first.bar.close, items[0].market), sub: "\(up) of the last \(all.count) \(by.lowercased()) closed higher", value: first.bar.close)
            } else { MktWait(busy: daily.busy, why: daily.why, height: 80) }
            MktSegments(all: ["Days", "Weeks", "Months"], on: by) { by = $0; shown = 40 }
        } sheet: {
            if !all.isEmpty {
                FilterRow {
                    FilterMenu(title: order, on: order != "Newest first") { ForEach(["Newest first", "Largest rise", "Largest fall", "Busiest"], id: \.self) { o in FilterTick(title: o, on: order == o) { order = o } } }
                    ForEach(["Up", "Down"], id: \.self) { o in FilterPill(title: o, on: only == o) { only = only == o ? "All" : o } }
                }
                VStack(spacing: 0) {
                    ForEach(r.prefix(shown)) { x in row(x); Divider() }
                }
                if r.count > shown { Button { shown += 60 } label: { MktMore("Show more") }.buttonStyle(.plain) }
                MktQuiet(text: "Prices are corrected for splits where the source does so. Low and high are the ends of the thin line, open and close the ends of the thick one.")
            }
        }
        .task(id: items) { await daily.load(items) }
    }

    private var rows: [Row] {
        guard let i = items.first, let b = daily.bars[i.id], !b.isEmpty else { return [] }
        let key: (String) -> String = by == "Weeks" ? MktSums.week : by == "Months" ? { String($0.prefix(7)) } : { $0 }
        let j = MktSums.join(b, i.market, by: key)
        var out: [Row] = []
        for (n, x) in j.enumerated() { out.append(Row(id: x.key, bar: x.bar, move: n > 0 && j[n - 1].bar.close > 0 ? (x.bar.close / j[n - 1].bar.close - 1) * 100 : nil)) }
        return Array(out.suffix(by == "Days" ? 756 : 520).reversed())
    }
    private func filtered(_ r: [Row]) -> [Row] {
        let f = only == "All" ? r : r.filter { only == "Up" ? ($0.move ?? 0) > 0 : ($0.move ?? 0) < 0 }
        switch order {
        case "Largest rise": return f.sorted { ($0.move ?? -999) > ($1.move ?? -999) }
        case "Largest fall": return f.sorted { ($0.move ?? 999) < ($1.move ?? 999) }
        case "Busiest": return f.sorted { $0.bar.volume > $1.bar.volume }
        default: return f
        }
    }
    private func row(_ x: Row) -> some View {
        let m = items[0].market
        return HStack(spacing: 12) {
            VStack(alignment: .leading, spacing: 2) {
                Text(name(x.id)).font(.system(size: 16, weight: .medium)).lineLimit(1)
                if x.bar.volume > 0 { Text("\(MktSay.many(x.bar.volume, m)) shares").font(.system(size: 13)).foregroundStyle(.secondary) }
            }
            Spacer(minLength: 4)
            MktCandle(bar: x.bar).frame(width: 84, height: 18)
            VStack(alignment: .trailing, spacing: 2) {
                Text(MktSay.price(x.bar.close, m)).font(.system(size: 16, weight: .medium)).monospacedDigit()
                Text(x.move.map { MktSay.change($0) } ?? "").font(.system(size: 13)).monospacedDigit().foregroundStyle(MktInk.of(x.move ?? 0))
            }
            .frame(width: 104, alignment: .trailing)
        }
        .padding(.vertical, 9)
        .accessibilityElement(children: .combine)
    }
    private func name(_ k: String) -> String {
        let m = items[0].market
        if by == "Months" { return MktClock.date(k + "-01", 720, m).map { MktWhen.show($0, "MMMM yyyy") } ?? k }
        return by == "Weeks" ? "Week of \(MktWhen.day(k, m))" : MktWhen.day(k, m)
    }
}

struct MktCandle: View {
    let bar: MktBar
    var body: some View {
        GeometryReader { g in
            let r = max(bar.high - bar.low, 1e-9), w = g.size.width
            let x: (Double) -> CGFloat = { w * CGFloat((min(max($0, bar.low), bar.high) - bar.low) / r) }
            let a = x(min(bar.open, bar.close)), b = x(max(bar.open, bar.close)), c = bar.close >= bar.open ? MktInk.up : MktInk.down
            ZStack(alignment: .leading) {
                Pill().fill(Color.secondary.opacity(0.35)).frame(height: 2)
                Pill().fill(c).frame(width: max(3, b - a), height: 8).offset(x: min(a, w - 3))
            }
            .frame(height: g.size.height)
        }
        .accessibilityHidden(true)
    }
}

struct MktSwingPage: View {
    @State var items: [MktItem]
    @StateObject private var daily = MktDaily()
    @State private var window = 30
    @State private var at: Int?
    @State private var info: MktInfo?

    var body: some View {
        let c = items.first.map { daily.closes($0, 504 + window) } ?? []
        let line = pairs(c)
        let v = line.map(\.value)
        MktStudy(.swings, $items, folds: true) {
            if v.count > 1, let last = v.last {
                let i = min(at ?? v.count - 1, v.count - 1)
                MktTopLine(big: String(format: "%.1f%%", v[i]), sub: at == nil ? "a year, from the last \(window) days" : MktWhen.day(line[i].day, items[0].market), value: v[i])
                MktChart(values: v, before: MktSums.mean(v), color: .white, dim: .white.opacity(0.45), under: MktInk.ground, at: $at).frame(height: 150)
                    .mktSmall(items.first?.name ?? "", String(format: "%.1f%%", last), change: "\(window) days", line: v).padding(.horizontal, -16)
                    .accessibilityValue(String(format: "%.1f percent", last))
            } else { MktWait(busy: daily.busy, why: daily.why, height: 200) }
            MktSegments(all: ["10 days", "30 days", "90 days"], on: "\(window) days") { window = Int($0.prefix { $0.isNumber }) ?? 30; at = nil }
        } sheet: {
            if let now = v.last, v.count > 60, let lo = v.min(), let hi = v.max() {
                MktCard {
                    HStack(spacing: 6) {
                        Text("Now, against the last 2 years").font(.system(size: 16, weight: .medium)); Spacer()
                        MktInfoDot { info = MktTool.swings.info }
                    }
                    .padding(.vertical, 8)
                    MktGauge(part: hi > lo ? (now - lo) / (hi - lo) : 0.5, low: String(format: "%.0f%% lowest", lo), high: String(format: "%.0f%% highest", hi)).padding(.bottom, 6)
                    Text(String(format: "Calmer than now on %.0f of 100 days.", MktSums.rank(now, in: v) ?? 50)).font(.system(size: 15)).foregroundStyle(.secondary).padding(.vertical, 6)
                }
                MktHead("In plain numbers")
                MktLines(plain(c.map(\.close)))
            }
        }
        .task(id: items) { await daily.load(items) }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
    }
    private func pairs(_ c: [MktClose]) -> [(day: String, value: Double)] {
        let s = MktSums.swings(c.map(\.close), window)
        var out: [(day: String, value: Double)] = []
        for (k, x) in s.enumerated() where k < c.count { if let x { out.append((day: c[k].day, value: x)) } }
        return out
    }
    private func plain(_ c: [Double]) -> [MktLines.Line] {
        var out: [MktLines.Line] = []
        let year = Array(c.suffix(253)), moves: [Double] = MktSums.moves(year)
        guard moves.count > 40, let last = c.last, let m = items.first?.market else { return [] }
        let size: [Double] = moves.map { abs($0) }
        if let mid = MktSums.cut(size, 0.5) { out.append(.init(name: "An ordinary day", value: String(format: "%.1f%%", mid), sub: "about \(MktSay.price(last * mid / 100, m))")) }
        if let far = MktSums.cut(size, 0.95) { out.append(.init(name: "One day in twenty", value: String(format: "%.1f%% or more", far))) }
        if let up = moves.max() { out.append(.init(name: "Best day in a year", value: MktSay.change(up))) }
        if let down = moves.min() { out.append(.init(name: "Worst day in a year", value: MktSay.change(down))) }
        for n in [10, 30, 90, 252] { if let s = MktSums.swing(c, n) { out.append(.init(name: n == 252 ? "Over a year" : "Over \(n) days", value: String(format: "%.1f%% a year", s))) } }
        return out
    }
}

struct MktBetaPage: View {
    @State var items: [MktItem]
    @StateObject private var daily = MktDaily()
    @State private var reach = MktReach.two
    @State private var info: MktInfo?

    private var index: MktItem { items.first?.market == .us ? MktCompanies.start[4] : MktCompanies.start[0] }

    var body: some View {
        let s = weeks
        let b = s.count == 2 ? MktSums.beta(MktSums.moves(s[0]), MktSums.moves(s[1])) : nil
        MktStudy(.beta, $items) {
            if let b {
                MktTopLine(big: String(format: "%.2f", b.raw), sub: String(format: "When %@ moved 1%%, this moved about %.2f%%", index.name, b.raw), value: b.raw)
                MktDots(x: MktSums.moves(s[1]), y: MktSums.moves(s[0]), line: (start: b.start, slope: b.raw)).frame(height: 190)
                Text("Each dot is a week: the index sideways, the share upwards").font(.system(size: 13)).foregroundStyle(.white.opacity(0.6))
            } else { MktWait(busy: daily.busy, why: daily.why ?? (items.first == index ? "This is the index itself. Choose a share." : nil), height: 230) }
            MktSegments(all: ["1Y", "2Y", "5Y"], on: reach.rawValue) { reach = MktReach(rawValue: $0) ?? .two }
        } sheet: {
            if let b {
                MktLines([
                    .init(name: "Moves with the index", value: String(format: "%.2f", b.raw), info: MktTool.beta.info),
                    .init(name: "Settled", value: String(format: "%.2f", b.settled), info: MktInfo(title: "Settled number", badge: nil, parts: [
                        ("What it is", "Two thirds of the measured number and one third of 1."),
                        ("Why", "Measured numbers tend to drift towards 1 over time, so this is the usual guess for the years ahead.")])),
                    .init(name: "Explained by the index", value: String(format: "%.0f%%", b.fit), info: MktInfo(title: "Explained by the index", badge: nil, parts: [
                        ("What it is", "How much of the share's weekly movement follows the index. The rest is its own."),
                        ("How to read it", "Below about 20%, the first number says little.")])),
                    .init(name: "Weeks counted", value: "\(b.count)")])
            }
        }
        .task(id: items) { await daily.load(items + [index]) }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
    }
    private var weeks: [[Double]] {
        guard let i = items.first, i != index, daily.bars[i.id] != nil, daily.bars[index.id] != nil else { return [] }
        let a = MktSums.weekly(daily.closes(i, reach.days)), b = MktSums.weekly(daily.closes(index, reach.days))
        return MktSums.shared([a, b]).closes
    }
}

struct MktMonthsPage: View {
    @State var items: [MktItem]
    @StateObject private var daily = MktDaily()
    @State private var years = 10
    @State private var show = "Average"
    @State private var pick: Int?
    private let names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

    var body: some View {
        let s = season
        let v: [Double?] = show == "Average" ? s.average : s.up
        MktStudy(.months, $items) {
            if s.years.count > 1 {
                let k = pick ?? Calendar.current.component(.month, from: Markets.now) - 1
                MktTopLine(big: value(v[k]), sub: "\(names[k]), \(show == "Average" ? "the average of" : "up in this share of") \(s.years.count) years", value: v[k] ?? 0)
                bars(v, on: k)
            } else { MktWait(busy: daily.busy, why: daily.why ?? "Two whole years are needed.", height: 200) }
            MktSegments(all: ["Average", "How often up"], on: show) { show = $0 }
        } sheet: {
            if s.years.count > 1 {
                FilterRow { ForEach([5, 10, 20], id: \.self) { n in FilterPill(title: "\(n) years", on: years == n) { years = n } } }
                grid(s)
                MktQuiet(text: "\(s.years.count) years is a small number: each month has been seen \(s.years.count) times. A pattern this short is often chance.")
            }
        }
        .task(id: items) { await daily.load(items) }
    }
    private var season: MktSums.Season {
        let c = items.first.map { daily.closes($0) } ?? []
        let from = Calendar.current.component(.year, from: Markets.now) - years
        return MktSums.season(c.filter { (Int($0.day.prefix(4)) ?? 0) >= from })
    }
    private func whole(_ v: Double?) -> String {
        guard let v else { return "" }
        let n = Int(v.rounded())
        return n < 0 ? "−\(-n)" : "\(n)"
    }
    private func value(_ v: Double?) -> String { v.map { show == "Average" ? MktSay.change($0, 1) : String(format: "%.0f%%", $0) } ?? "–" }
    private func bars(_ v: [Double?], on: Int) -> some View {
        let base: Double = show == "Average" ? 0 : 50
        let top = max(v.compactMap { $0.map { abs($0 - base) } }.max() ?? 1, 0.1)
        return HStack(alignment: .center, spacing: 5) {
            ForEach(0..<12, id: \.self) { k in
                let x = (v[k] ?? base) - base
                VStack(spacing: 6) {
                    ZStack(alignment: x >= 0 ? .bottom : .top) {
                        Color.clear
                        RoundedRectangle(cornerRadius: 4, style: .continuous).fill(k == on ? (x >= 0 ? MktInk.upTop : MktInk.downTop) : Color.white.opacity(0.35))
                            .frame(height: max(3, 58 * CGFloat(abs(x) / top)))
                    }
                    .frame(height: 58).offset(y: x >= 0 ? 0 : 58)
                    .padding(.bottom, 58)
                    Text(names[k].prefix(1)).font(.system(size: 12, weight: .medium)).foregroundStyle(k == on ? .white : MktInk.quiet)
                }
                .frame(maxWidth: .infinity).contentShape(Rectangle())
                .onTapGesture { Haptic.tap(); pick = k }
                .accessibilityElement().accessibilityLabel("\(names[k]) \(value(v[k]))")
            }
        }
    }
    private func grid(_ s: MktSums.Season) -> some View {
        let every: [Double] = s.years.flatMap { $0.months.compactMap { $0 } }.map { abs($0) }
        let full = MktSums.cut(every, 0.9) ?? 10
        return VStack(spacing: 3) {
            HStack(spacing: 3) {
                Text("").frame(width: 38)
                ForEach(0..<12, id: \.self) { k in Text(names[k].prefix(1)).font(.system(size: 12)).foregroundStyle(.secondary).frame(maxWidth: .infinity) }
            }
            ForEach(s.years.reversed(), id: \.year) { y in
                HStack(spacing: 3) {
                    Text(String(y.year)).font(.system(size: 12, weight: .medium)).monospacedDigit().foregroundStyle(.secondary).frame(width: 38, alignment: .leading)
                    ForEach(0..<12, id: \.self) { k in MktCell(text: whole(y.months[k]), value: y.months[k], full: full, height: 28) }
                }
            }
        }
    }
}

struct MktDropsPage: View {
    @State var items: [MktItem]
    @StateObject private var daily = MktDaily()
    @State private var least = 10.0
    @State private var order = "Deepest"
    @State private var at: Int?

    var body: some View {
        let c = items.first.map { daily.closes($0) } ?? []
        let v = MktSums.under(c.map(\.close))
        MktStudy(.drops, $items, folds: true) {
            if v.count > 1 {
                let i = min(at ?? v.count - 1, v.count - 1)
                MktTopLine(big: v[i] > -0.05 ? "At its high" : String(format: "%.1f%% below", abs(v[i])), sub: at == nil ? "its highest close so far" : MktWhen.day(c[i].day, items[0].market), value: v[i])
                MktChart(values: v, color: MktInk.downTop, dim: .white.opacity(0.45), under: MktInk.ground, fill: false, at: $at).frame(height: 150)
                    .mktSmall(items.first?.name ?? "", String(format: "%.1f%%", v[v.count - 1]), change: "from its high", line: v, color: MktInk.downTop).padding(.horizontal, -16)
            } else { MktWait(busy: daily.busy, why: daily.why, height: 200) }
        } sheet: {
            if v.count > 1 {
                let d = sorted(MktSums.drops(c.map(\.close), least: least))
                FilterRow {
                    FilterMenu(title: order) { ForEach(["Deepest", "Newest", "Longest"], id: \.self) { o in FilterTick(title: o, on: order == o) { order = o } } }
                    ForEach([5.0, 10, 20, 30], id: \.self) { n in FilterPill(title: "Over \(Int(n))%", on: least == n) { least = n } }
                }
                if d.isEmpty { MktQuiet(text: "No drop of more than \(Int(least))% in \(span(0, c.count - 1, c)).") }
                ForEach(Array(d.prefix(12).enumerated()), id: \.offset) { _, x in card(x, c) }
                MktQuiet(text: "\(d.count) \(d.count == 1 ? "drop" : "drops") in \(span(0, c.count - 1, c)). A drop runs from the highest close to the day the price is back there.")
            }
        }
        .task(id: items) { await daily.load(items) }
    }
    private func sorted(_ d: [MktSums.Drop]) -> [MktSums.Drop] {
        switch order {
        case "Newest": d.sorted { $0.top > $1.top }
        case "Longest": d.sorted { ($0.back ?? .max) - $0.top > ($1.back ?? .max) - $1.top }
        default: d
        }
    }
    private func card(_ x: MktSums.Drop, _ c: [MktClose]) -> some View {
        let m = items[0].market
        return MktCard {
            HStack(alignment: .firstTextBaseline) {
                Text(String(format: "%.1f%%", abs(x.percent))).font(.system(size: 20, weight: .semibold)).monospacedDigit().foregroundStyle(MktInk.down)
                Spacer()
                Text(x.back == nil ? "Not back yet" : "Back after \(span(x.top, x.back ?? x.bottom, c))").font(.system(size: 15, weight: .medium))
            }
            .padding(.top, 6)
            Text("\(MktWhen.day(c[x.top].day, m)) to \(MktWhen.day(c[x.bottom].day, m)), \(span(x.top, x.bottom, c)) down").font(.system(size: 14)).foregroundStyle(.secondary).padding(.vertical, 5)
        }
    }
    private func span(_ a: Int, _ b: Int, _ c: [MktClose]) -> String {
        guard a < c.count, b < c.count, let x = MktSums.number(c[a].day), let y = MktSums.number(c[b].day) else { return "" }
        let n = max(y - x, 1)
        if n < 45 { return "\(n) days" }
        if n < 700 { return "\(Int((Double(n) / 30.4).rounded())) months" }
        return String(format: "%.1f years", Double(n) / 365.25)
    }
}
