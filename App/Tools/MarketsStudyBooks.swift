import SwiftUI

@MainActor final class MktBooksKeeper: ObservableObject {
    @Published private(set) var books: MktBooks?
    @Published private(set) var owners: [MktOwner] = []
    @Published private(set) var busy = false
    @Published private(set) var why: String?

    func load(_ i: MktItem?) async {
        guard let i else { return }
        if books?.item != i.id { books = nil; owners = [] }
        busy = true; why = nil
        do { books = try await Markets.shared.books(i) } catch { if !(error is CancellationError) { why = (error as? MktFault)?.says ?? "The accounts could not be read just now." } }
        if !Task.isCancelled { owners = await Markets.shared.owners(i) }
        busy = false
    }
}

struct MktBars: View {
    let values: [Double]
    let names: [String]
    @Binding var at: Int?

    var body: some View {
        GeometryReader { g in
            let hi = max(values.max() ?? 0, 0), lo = min(values.min() ?? 0, 0), span = max(hi - lo, 1e-9)
            let wide = g.size.width / CGFloat(max(values.count, 1)), high = g.size.height - 20
            ZStack(alignment: .topLeading) {
                ForEach(values.indices, id: \.self) { n in
                    let v = values[n], on = n == (at ?? values.count - 1)
                    let h: CGFloat = max(CGFloat(abs(v) / span) * high, 2), top: CGFloat = CGFloat((hi - max(v, 0)) / span) * high
                    let up: Color = on ? MktInk.upTop : Color.white.opacity(0.28)
                    let ink: Color = v < 0 ? MktInk.downTop.opacity(on ? 1 : 0.45) : up
                    let thick: CGFloat = max(wide * 0.68, 3), left: CGFloat = wide * (CGFloat(n) + 0.16)
                    RoundedRectangle(cornerRadius: min(6, wide / 5), style: .continuous)
                        .fill(ink)
                        .frame(width: thick, height: h)
                        .offset(x: left, y: top)
                    if values.count <= 8 || (values.count - 1 - n) % 4 == 0 {
                        Text(names[n]).font(.system(size: 12, weight: on ? .semibold : .regular)).foregroundStyle(.white.opacity(on ? 1 : 0.5)).lineLimit(1).fixedSize()
                            .frame(width: wide).offset(x: wide * CGFloat(n), y: high + 5)
                    }
                }
            }
            .contentShape(Rectangle())
            .gesture(DragGesture(minimumDistance: 0).onChanged { d in
                guard !values.isEmpty else { return }
                let n = min(max(Int(d.location.x / max(wide, 1)), 0), values.count - 1)
                if n != at { at = n; Haptic.tap() }
            })
        }
        .animation(.snappy(duration: 0.3), value: values)
        .accessibilityElement()
        .accessibilityLabel(Text("Bars by period"))
    }
}

struct MktBooksPage: View {
    @State var items: [MktItem]
    @ObservedObject private var box = Markets.shared
    @StateObject private var keep = MktBooksKeeper()
    @State private var line: MktBookLine = .sales
    @State private var stretch = "Years"
    @State private var group = "All"
    @State private var at: Int?
    @State private var info: MktInfo?

    var body: some View {
        let points = shown(line)
        MktStudy(.accounts, $items) {
            if let b = keep.books, let i = items.first, !points.isEmpty {
                let n = min(at ?? points.count - 1, points.count - 1)
                let g = MktBooks.grew(points, n)
                MktTopLine(big: text(line, points[n].value, i.market), sub: "\(line.name), \(when(points[n], i.market))" + (g.map { ", \(MktSay.change($0, 1)) on a year before" } ?? ""), value: 0)
                MktBars(values: points.map(\.value), names: points.map { short($0.end) }, at: $at).frame(height: 170)
                if b.quarters(line).count > 1, b.years(line).count > 1 { MktSegments(all: ["Years", "Quarters"], on: stretch) { stretch = $0; at = nil }.environment(\.colorScheme, .dark) }
            } else { MktWait(busy: keep.busy, why: keep.why, height: 220) }
        } sheet: {
            if let b = keep.books, let i = items.first, !b.isEmpty {
                FilterRow { ForEach(["All"] + MktBookLine.Group.allCases.map(\.rawValue), id: \.self) { g in FilterPill(title: g, on: group == g) { group = g } } }
                MktCard(pad: 6) {
                    ForEach(b.lines.filter { group == "All" || $0.group.rawValue == group }) { l in row(l, b, i.market) }
                }
                ratios(b, i)
                if !keep.owners.isEmpty { people }
                MktQuiet(text: foot(b, i.market))
            }
        }
        .task(id: items) { at = nil; await keep.load(items.first); await box.refreshPrices(items) }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
    }

    private func shown(_ l: MktBookLine) -> [MktBookPoint] {
        guard let b = keep.books else { return [] }
        let y = b.years(l), q = b.quarters(l)
        if stretch == "Quarters", !q.isEmpty { return Array(q.suffix(12)) }
        return y.isEmpty ? Array(q.suffix(12)) : Array(y.suffix(8))
    }
    private func text(_ l: MktBookLine, _ v: Double, _ m: Mkt) -> String {
        l.each ? MktSay.money(v, m) : l == .shares ? MktSay.many(v, m) : MktSay.big(v, m)
    }
    private func short(_ end: String) -> String {
        let p = end.split(separator: "-")
        guard p.count == 3, let m = Int(p[1]), (1...12).contains(m) else { return end }
        let month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1]
        return stretch == "Quarters" ? "\(month) \(p[0].suffix(2))" : String(p[0])
    }
    private func when(_ p: MktBookPoint, _ m: Mkt) -> String {
        let e = p.end.split(separator: "-").compactMap { Int($0) }
        let names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
        let d: String = e.count == 3 && (1...12).contains(e[1]) ? "\(e[2]) \(names[e[1] - 1]) \(e[0])" : p.end
        return p.days == 0 ? "on \(d)" : p.days > 300 ? "year to \(d)" : "three months to \(d)"
    }

    private func row(_ l: MktBookLine, _ b: MktBooks, _ m: Mkt) -> some View {
        let p = shown(l), g = p.isEmpty ? nil : MktBooks.grew(p, p.count - 1), on = l == line
        return HStack(spacing: 10) {
            Button { line = l; at = nil; Haptic.tap() } label: {
                HStack(spacing: 10) {
                    VStack(alignment: .leading, spacing: 2) {
                        Text(l.name).font(.system(size: 16, weight: on ? .semibold : .medium)).foregroundStyle(.primary)
                        if let g { Text("\(MktSay.change(g, 1)) on a year before").font(.system(size: 14)).foregroundStyle(.secondary) }
                    }
                    Spacer(minLength: 8)
                    Text(p.last.map { text(l, $0.value, m) } ?? "").font(.system(size: 16, weight: .medium)).monospacedDigit().foregroundStyle(.primary)
                }
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            MktInfoDot { info = MktInfo(title: l.name, parts: [(head: "What it is", text: l.why), (head: "How much it is used", text: l.used)]) }
        }
        .padding(.horizontal, 10).padding(.vertical, 9)
        .background(RoundedRectangle(cornerRadius: Skin.r(14), style: .continuous).fill(on ? Color.primary.opacity(0.07) : .clear))
    }

    @ViewBuilder private func ratios(_ b: MktBooks, _ i: MktItem) -> some View {
        let l = sums(b, i)
        if !l.isEmpty {
            MktHead("Worked out from these")
            MktLines(l)
        }
    }
    private func sums(_ b: MktBooks, _ i: MktItem) -> [MktLines.Line] {
        let m = i.market
        var out: [MktLines.Line] = []
        func add(_ name: String, _ value: String, _ what: String, _ used: String) {
            out.append(MktLines.Line(name: name, value: value, sub: nil, info: MktInfo(title: name, parts: [(head: "What it is", text: what), (head: "How much it is used", text: used)])))
        }
        if let x = b.ratio(.profit, .sales) {
            add("Profit from every \(m.sign)100 of sales", MktSay.money(x, m), "Profit divided by sales, over the newest twelve months. Shops keep a little of each sale and software makers a lot, so compare companies of one kind only.", "Very widely.")
        }
        if let x = b.ratio(.profit, .equity) {
            add("Profit on the owners' part", String(format: "%.1f%%", x), "A year of profit divided by the owners' part of the balance sheet. Loans and buying back shares push it up, so read it together with the debt.", "Widely, above all for banks.")
        }
        if let x = b.ratio(.debt, .equity) {
            add("Long loans against the owners' part", String(format: "%.0f%%", x), "Long loans divided by the owners' part. Power and phone companies always carry more than others.", "Widely.")
        }
        if let x = b.free {
            let gap = b.recent(.spent) == nil
            add(gap ? "Cash from the business" : "Free cash", MktSay.big(x, m), gap ? "Cash the business brought in over twelve months. The spending on equipment is not in this source, so it is not taken off." : "Cash from the business less what went into equipment, over the newest twelve months. It can pay dividends, loans or new plans.", "Widely, and the base of most sums about what a company is worth.")
        }
        if let e = b.recent(.perShare), e > 0, let p = box.quote(i)?.price, !box.settings.sample || p > 0 {
            add("Price for every \(m.sign)1 of yearly profit", String(format: "%.1f", p / e), "The share price divided by the profit per share of the newest twelve months. Called P/E. A high figure means people expect growth, a low one that they do not. It says nothing when a profit was a one-off.", "The most quoted figure of all.")
        }
        return out
    }
    private func held(_ o: MktOwner) -> String {
        let now = String(format: "%.1f%%", o.part)
        guard let b = o.before, abs(o.part - b) >= 0.05 else { return now }
        return now + String(format: ", was %.1f%%", b)
    }
    private var people: some View {
        VStack(alignment: .leading, spacing: 12) {
            MktHead("Who owns it")
            MktCard {
                ForEach(keep.owners) { o in
                    MktBar2(name: o.name, text: held(o), part: o.part / 100)
                }
            }
        }
    }
    private func foot(_ b: MktBooks, _ m: Mkt) -> String {
        if box.settings.sample { return "Made-up accounts, to show the page." }
        let from = m == .us ? "From the company's reports to the US regulator (SEC)" : "From Upstox, whole group, in the company's own yearly and quarterly results"
        return from + (b.filed.map { ", newest filed \(MktWhen.day($0, m))" } ?? "") + ". After a share split, older figures per share may not match the newer ones."
    }
}

struct MktWorthPage: View {
    @State var items: [MktItem]
    @ObservedObject private var box = Markets.shared
    @StateObject private var keep = MktBooksKeeper()
    @State private var g = MktGuess()
    @State private var start: MktGuess?
    @State private var missing: [String] = []
    @State private var at: Int?
    private let grid: [Double] = Array(stride(from: -5.0, through: 30.0, by: 0.5))

    var body: some View {
        let m = items.first?.market ?? .us
        let price = items.first.flatMap { box.quote($0)?.price }
        MktStudy(.worth, $items) {
            if start != nil, let price {
                let line = grid.map { g.worth($0) ?? 0 }
                if let at, grid.indices.contains(at) {
                    MktTopLine(big: MktSay.money(line[at], m), sub: "a share, if cash grows \(plain(grid[at]))% a year for \(g.years) years", value: 0)
                } else if let need = g.needs(price) {
                    MktTopLine(big: "\(plain(need))% a year", sub: "growth for \(g.years) years that fits today's price of \(MktSay.money(price, m))", value: 0)
                } else {
                    MktTopLine(big: "No fit", sub: g.cash > 0 ? "no growth between -50% and 100% a year gives today's price" : "it used more cash than it made, so these sums do not work", value: 0)
                }
                MktRace(lines: [line], flat: price, at: $at).frame(height: 150).padding(.horizontal, -16)
                HStack { Text("Cash shrinks 5%"); Spacer(); Text("Cash grows 30% a year") }.font(.system(size: 13)).foregroundStyle(.white.opacity(0.5))
            } else { MktWait(busy: keep.busy, why: keep.why ?? (keep.busy ? nil : "The accounts or the price are missing for this one."), height: 220) }
        } sheet: {
            if let s = start {
                MktHead("What you assume") { if g != s { Button("Put back") { withAnimation(.snappy) { g = s }; Haptic.tap() }.font(.system(size: 15, weight: .medium)) } }
                MktCard {
                    MktStep(name: "Return asked for", value: $g.asks, step: 0.5, range: (g.after + 1)...25) { "\(plain($0))% a year" }
                    MktStep(name: "Growth used below", value: $g.grows, step: 1, range: -10...40) { "\(plain($0))% a year" }
                    MktStep(name: "Years of that growth", value: Binding(get: { Double(g.years) }, set: { g.years = Int($0) }), step: 1, range: 3...20) { "\(Int($0))" }
                    MktStep(name: "Growth ever after", value: $g.after, step: 0.5, range: 0...min(6, g.asks - 1)) { "\(plain($0))% a year" }
                }
                MktHead("From the accounts")
                MktCard {
                    MktStep(name: "Free cash in a year", value: $g.cash, step: hop(s.cash), range: cash(s)) { MktSay.big($0, m) }
                    MktStep(name: s.debt < 0 ? "Loans less cash (it has more cash)" : "Loans less cash", value: $g.debt, step: hop(s.debt), range: loans(s)) { MktSay.big($0, m) }
                }
                if let w = g.worth() { MktLines([MktLines.Line(name: "The sums give, a share", value: MktSay.money(w, m), sub: "with \(plain(g.grows))% growth", info: about)]) }
                MktQuiet(text: note)
            }
        }
        .task(id: items) {
            start = nil; at = nil
            await box.refreshPrices(items)
            await keep.load(items.first)
            if let x = keep.books?.guess() { g = x.guess; start = x.guess; missing = x.missing }
        }
    }
    private func plain(_ v: Double) -> String { MktSay.trim(String(format: "%.1f", v)) }
    private func hop(_ v: Double) -> Double {
        let a = max(abs(v) * 0.05, 1), p = pow(10, floor(log10(a)))
        return (a / p).rounded() * p
    }
    private func cash(_ s: MktGuess) -> ClosedRange<Double> {
        let low: Double = min(s.cash, 0) * 3
        let high: Double = max(s.cash, 0) * 3 + abs(s.cash) + 1
        return low...high
    }
    private func loans(_ s: MktGuess) -> ClosedRange<Double> {
        let low: Double = min(s.debt, 0) * 3 - 1
        let high: Double = max(s.debt, 0) * 3 + max(abs(s.debt), abs(s.cash))
        return low...high
    }
    private var about: MktInfo {
        MktInfo(title: "What the sums give", parts: [
            (head: "How it is worked out", text: "The free cash grows as you set it. Each later year counts for less, by the return you ask for. The years after the last one are added as one sum. Loans are taken off and the rest is divided by the shares."),
            (head: "How much it is used", text: "Every analyst uses some form of it. Two people rarely get the same figure."),
            (head: "How far to trust it", text: "Not far as a price. One percent more or less in two of the lines can double the answer. It is better read the other way round: what must come true for today's price?")])
    }
    private var note: String {
        var t = box.settings.sample ? "Made-up accounts, to show the page. " : ""
        if !missing.isEmpty { t += "This source does not give " + missing.joined(separator: ", nor ") + ". Set those yourself. " }
        return t + "It does not fit banks and insurers, whose cash belongs to their customers. This shows what a price assumes. It is not a view on what to buy."
    }
}
