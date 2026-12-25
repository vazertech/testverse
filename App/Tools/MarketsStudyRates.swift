import SwiftUI

struct MktCurvePage: View {
    enum Back: String, CaseIterable, Identifiable {
        case week = "A week ago", month = "A month ago", quarter = "3 months ago", half = "6 months ago"
        var id: String { rawValue }
        var days: Int { switch self { case .week: 7; case .month: 30; case .quarter: 91; case .half: 182 } }
    }
    private struct Point: Identifiable {
        let rate: MktRate, days: Int, before: Double?
        var id: String { rate.id }
        var years: Double { Double(days) / 365.25 }
        var short: String { days < 360 ? "\(Int((Double(days) / 30.4).rounded()))m" : "\(Int((years).rounded()))y" }
    }
    @State var market: Mkt = .us
    @ObservedObject private var box = Markets.shared
    @State private var back = Back.month
    @State private var at: Int?
    @State private var info: MktInfo?

    var body: some View {
        let p = points
        MktStudy(.curve, .constant([]), most: 0) {
            MktSegments(all: Mkt.allCases.map(\.name), on: market.name) { n in at = nil; market = n == Mkt.india.name ? .india : .us }
            if p.count > 1 { top(p) } else { MktWait(busy: box.busy.contains("rates"), why: "No rates yet. Pull down to try again.") }
        } sheet: {
            if p.count > 1 {
                FilterRow { ForEach(Back.allCases) { b in FilterPill(title: b.rawValue, on: b == back) { back = b } } }
                table(p)
                gaps(p)
                later(p)
                MktQuiet(text: foot(p))
            }
        }
        .task { await box.refreshRates() }
        .refreshable { await box.refreshRates(true) }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
    }

    private var points: [Point] {
        var out: [Point] = []
        for r in box.rates.newest.values where r.market == market && (r.group == .bills || r.group == .bonds) {
            guard let d = r.days, !r.id.hasPrefix("us.bill") else { continue }
            out.append(Point(rate: r, days: d, before: old(r)))
        }
        return out.sorted { $0.days < $1.days }
    }
    private func old(_ r: MktRate) -> Double? {
        guard let n = MktSums.number(r.day) else { return nil }
        let want = MktSums.text(n - back.days)
        let line = box.rates.line(r.id)
        guard let first = line.first, first.day <= want else { return nil }
        return line.last { $0.day <= want }?.value
    }
    private func pc(_ v: Double) -> String { String(format: "%.2f%%", v) }
    private func pts(_ v: Double) -> String { abs(v) < 0.005 ? "0.00" : String(format: "%+.2f", v).replacingOccurrences(of: "-", with: "−") }

    @ViewBuilder private func top(_ p: [Point]) -> some View {
        let on = p[min(max(at ?? p.count - 1, 0), p.count - 1)]
        let now = p.map(\.rate.value), then = p.compactMap(\.before)
        MktTopLine(big: pc(on.rate.value), sub: "\(on.rate.name)\(on.before.map { ", \(pts(on.rate.value - $0)) points since \(back.rawValue.lowercased().replacingOccurrences(of: " ago", with: "")) ago" } ?? "")", value: on.rate.value)
        MktRace(lines: then.count == now.count ? [now, then] : [now], at: $at).frame(height: 170)
        HStack(spacing: 0) {
            ForEach(Array(p.enumerated()), id: \.element.id) { k, x in
                Text(x.short).font(.system(size: 12)).foregroundStyle(MktInk.quiet)
                if k < p.count - 1 { Spacer(minLength: 0) }
            }
        }
        if then.count == now.count {
            HStack(spacing: 14) {
                key(MktHue.at(0), "Now"); key(MktHue.at(1), back.rawValue)
            }
        }
    }
    private func key(_ c: Color, _ t: String) -> some View {
        HStack(spacing: 6) { Circle().fill(c).frame(width: 8, height: 8); Text(t).font(.system(size: 13)).foregroundStyle(.white.opacity(0.7)) }
    }
    private func table(_ p: [Point]) -> some View {
        MktCard(pad: 6) {
            VStack(spacing: 0) {
                HStack { Text("Lent for").frame(maxWidth: .infinity, alignment: .leading); Text("Now").frame(width: 72, alignment: .trailing); Text("Change").frame(width: 78) }
                    .font(.system(size: 12)).foregroundStyle(.secondary).padding(.horizontal, 8).padding(.vertical, 6)
                ForEach(p) { x in
                    NavigationLink { MktRatePage(rate: x.rate) } label: {
                        HStack {
                            Text(x.rate.name).font(.system(size: 15, weight: .medium)).foregroundStyle(.primary).frame(maxWidth: .infinity, alignment: .leading)
                            Text(pc(x.rate.value)).font(.system(size: 15)).monospacedDigit().foregroundStyle(.primary).frame(width: 72, alignment: .trailing)
                            MktCell(text: x.before.map { pts(x.rate.value - $0) } ?? "–", value: x.before.map { x.rate.value - $0 }, full: 0.6).frame(width: 78)
                        }
                        .padding(.horizontal, 8).padding(.vertical, 6).contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }
    private func curve(_ p: [Point]) -> [(years: Double, rate: Double)] { p.map { (years: $0.years, rate: $0.rate.value) } }

    @ViewBuilder private func gaps(_ p: [Point]) -> some View {
        let c = curve(p)
        let pairs: [(a: Double, b: Double, name: String)] = [(0.25, 10, "10 years less 3 months"), (2, 10, "10 years less 2 years"), (0.25, 0.997, "1 year less 3 months")]
        let rows = pairs.compactMap { x -> MktLines.Line? in
            guard let a = MktCurve.at(x.a, c), let b = MktCurve.at(x.b, c) else { return nil }
            return MktLines.Line(name: x.name, value: pts(b - a), sub: b < a ? "The longer loan pays less than the shorter one" : nil, info: MktInfo(title: x.name, parts: [
                (head: "What it is", text: "How many points more a year the longer loan pays."),
                (head: "Why people watch it", text: "Lending for longer usually pays more. When it pays less, people expect rates to fall. In the US that came before most recessions, but the wait was anywhere from half a year to two years, and it has given false alarms.")]))
        }
        if !rows.isEmpty { MktHead("Long against short"); MktLines(rows) }
    }
    @ViewBuilder private func later(_ p: [Point]) -> some View {
        let c = curve(p)
        let spans: [(a: Double, b: Double, name: String)] = [
            (0.25, 0.5, "3 months, starting in 3 months"), (0.5, 0.997, "6 months, starting in 6 months"), (1, 2, "1 year, starting in 1 year"),
            (2, 5, "3 years, starting in 2 years"), (5, 10, "5 years, starting in 5 years"), (10, 29.9, "20 years, starting in 10 years")]
        let rows = spans.compactMap { x -> MktLines.Line? in
            MktCurve.ahead(x.a, x.b, c).map { MktLines.Line(name: x.name, value: pc($0), sub: nil) }
        }
        if !rows.isEmpty {
            MktHead("Later rates") {
                MktInfoDot {
                    info = MktInfo(title: "Later rates", parts: [
                        (head: "What they are", text: "Lending for two years pays the same as lending for one year twice, only if the second year pays this rate. So today's curve already holds a rate for later."),
                        (head: "How far to trust it", text: "It is arithmetic, not a forecast. Part of a long rate is simply pay for waiting, so later rates have mostly turned out too high. Between two official lengths the rate is read on a straight line.")])
                }
            }
            MktLines(rows)
        }
    }
    private func foot(_ p: [Point]) -> String {
        let day = p.map(\.rate.day).max() ?? ""
        let who = p.first?.rate.source ?? ""
        return "\(who), \(MktWhen.day(day, market))." + (market == .india ? " For India only bills up to a year have a free official source." : "")
    }
}

@MainActor final class MktMoneyBook: ObservableObject {
    static let shared = MktMoneyBook()
    @Published private(set) var days: [MktMoneyDay] = MktDisk.read("money-days.json", [MktMoneyDay].self) ?? []
    @Published private(set) var busy = false
    @Published private(set) var why: String?
    private var at: Date?

    func load(force: Bool = false) async {
        if Markets.shared.settings.sample { days = Self.made(); return }
        guard !busy, force || at == nil || Date().timeIntervalSince(at!) > 3 * 3600 else { return }
        busy = true; defer { busy = false }
        do {
            let d = try await MktNet.shared.get(MktRates.money(from: Markets.back(Date(), 370, .us)))
            let got = MktRates.money(d)
            guard !got.isEmpty else { throw MktFault(says: "No currency rates came back") }
            days = got; why = nil; at = Date()
            MktDisk.write("money-days.json", got)
        } catch { why = (error as? MktFault)?.says ?? "The currency rates could not be read" }
    }
    func line(_ a: String, _ b: String) -> [(day: String, value: Double)] {
        days.compactMap { d in MktMoney.cross(a, b, d.per).map { (day: d.day, value: $0) } }
    }
    static func made() -> [MktMoneyDay] {
        var g = SeededMoney(), per: [String: Double] = ["USD": 1, "INR": 86.1, "EUR": 0.88, "GBP": 0.76, "JPY": 148, "CNY": 7.12, "SGD": 1.31, "AUD": 1.53, "CAD": 1.38, "CHF": 0.82, "HKD": 7.8, "THB": 32.8]
        var out: [MktMoneyDay] = []
        let from = MktSums.number(Markets.back(Markets.now, 370, .us)) ?? 0, to = MktSums.number(MktClock.key(Markets.now, .us)) ?? 0
        guard to > from else { return [] }
        for n in from...to {
            let k = MktSums.text(n)
            guard MktClock.session(k, .us, .shares) != nil else { continue }
            for c in per.keys.sorted() where c != "USD" {
                let swing: Double = c == "HKD" ? 0.0002 : 0.0042, drift: Double = c == "INR" ? 0.00012 : 0
                let luck: Double = Double.random(in: -1...1, using: &g)
                per[c] = (per[c] ?? 1) * (1 + swing * luck + drift)
            }
            out.append(MktMoneyDay(day: k, per: per))
        }
        return out
    }
}
private struct SeededMoney: RandomNumberGenerator {
    var s: UInt64 = 0x9E37_79B9_7F4A_7C15
    mutating func next() -> UInt64 { s &+= 0x9E37_79B9_7F4A_7C15; var z = s; z = (z ^ (z >> 30)) &* 0xBF58_476D_1CE4_E5B9; z = (z ^ (z >> 27)) &* 0x94D0_49BB_1331_11EB; return z ^ (z >> 31) }
}

struct MktMoneyPage: View {
    @ObservedObject private var book = MktMoneyBook.shared
    @ObservedObject private var box = Markets.shared
    @State private var a = "USD"
    @State private var b = "INR"
    @State private var amount = "1"
    @State private var reach = MktReach.year
    @State private var at: Int?
    @State private var most = false
    @FocusState private var typing: Bool

    var body: some View {
        let l = line
        MktStudy(.money, .constant([]), most: 0) {
            if l.count > 1 { top(l) } else { MktWait(busy: book.busy, why: book.why ?? "No rates yet. Pull down to try again.") }
        } sheet: {
            if l.count > 1 {
                convert(l)
                table
                ahead(l)
                cross
                MktQuiet(text: "European Central Bank reference rates, one a working day, by way of Frankfurter. A bank or card adds its own margin. \(book.why ?? "")")
            }
        }
        .task { await book.load(); await box.refreshRates() }
        .refreshable { await book.load(force: true) }
        .toolbar { ToolbarItemGroup(placement: .keyboard) { Spacer(); Button("Done") { typing = false } } }
    }
    private var line: [(day: String, value: Double)] { Array(book.line(a, b).suffix(reach.days)) }
    private func name(_ c: String) -> String { MktRates.world.first { $0.code == c }?.name ?? c }
    private func show(_ v: Double) -> String {
        let form: String = v >= 1000 ? "%.0f" : v >= 20 ? "%.2f" : v >= 0.05 ? "%.4f" : "%.6f"
        return String(format: form, v)
    }

    @ViewBuilder private func top(_ l: [(day: String, value: Double)]) -> some View {
        let k = min(max(at ?? l.count - 1, 0), l.count - 1), v = l[k].value, f = l[0].value
        MktTopLine(big: "\(show(v)) \(b)", sub: "for 1 \(name(a)), \(MktWhen.day(l[k].day, .us) == "Today" ? "today" : MktWhen.day(l[k].day, .us)). \(MktSay.change((v / f - 1) * 100)) in \(reach.says)", value: v)
        MktChart(values: l.map(\.value), color: .white, dim: .white.opacity(0.45), under: MktInk.ground, at: $at).frame(height: 150).padding(.horizontal, -16)
        MktSegments(all: [MktReach.quarter, .half, .year].map(\.rawValue), on: reach.rawValue) { at = nil; reach = MktReach(rawValue: $0) ?? .year }
    }
    private func menu(_ now: String, _ pick: @escaping (String) -> Void) -> some View {
        FilterMenu(title: now, on: true) { ForEach(MktRates.world, id: \.code) { c in FilterTick(title: "\(c.code)  \(c.name)", on: c.code == now) { at = nil; pick(c.code) } } }
    }
    private func convert(_ l: [(day: String, value: Double)]) -> some View {
        let typed: Double = Double(amount.replacingOccurrences(of: ",", with: "")) ?? 0
        let sum: Double = typed * (l.last?.value ?? 0), home: Mkt = b == "INR" ? .india : .us
        return MktCard {
            VStack(spacing: 12) {
                HStack {
                    TextField("1", text: $amount).keyboardType(.decimalPad).focused($typing).font(.system(size: 24, weight: .medium)).monospacedDigit()
                    menu(a) { if $0 == b { b = a }; a = $0 }
                }
                HStack {
                    Text(MktSay.loose(sum, home))
                        .font(.system(size: 24, weight: .medium)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.6).contentTransition(.numericText())
                    Spacer()
                    Button { Haptic.tap(); at = nil; let was = a; a = b; b = was } label: { Image(systemName: "arrow.up.arrow.down").font(.system(size: 14, weight: .semibold)).frame(width: 40, height: 36).contentShape(Rectangle()) }
                        .buttonStyle(.plain).accessibilityLabel("Swap")
                    menu(b) { if $0 == a { a = b }; b = $0 }
                }
            }
        }
    }
    private struct Row: Identifiable { let id: String; let name: String; let value: Double; let move: Double }
    private var rows: [Row] {
        var out: [Row] = []
        for c in MktRates.world where c.code != a {
            let l = book.line(c.code, a).suffix(reach.days)
            guard let f = l.first?.value, let v = l.last?.value, f > 0 else { continue }
            out.append(Row(id: c.code, name: c.name, value: v, move: (v / f - 1) * 100))
        }
        return most ? out.sorted { $0.move > $1.move } : out
    }
    @ViewBuilder private var table: some View {
        MktHead("Against the \(name(a).components(separatedBy: " ").last ?? a)")
        FilterRow {
            FilterPill(title: "Main ones first", on: !most) { most = false }
            FilterPill(title: "Strongest first", on: most) { most = true }
        }
        MktCard(pad: 6) {
            VStack(spacing: 0) {
                ForEach(rows) { r in
                    Button { Haptic.tap(); at = nil; let was = a; a = r.id; b = was } label: {
                        HStack {
                            VStack(alignment: .leading, spacing: 2) {
                                Text(r.name).font(.system(size: 15, weight: .medium)).foregroundStyle(.primary)
                                Text("1 \(r.id) is \(show(r.value)) \(a)").font(.system(size: 13)).monospacedDigit().foregroundStyle(.secondary)
                            }
                            Spacer()
                            MktCell(text: MktSay.change(r.move, 1), value: r.move, full: 12).frame(width: 78)
                        }
                        .padding(.horizontal, 8).padding(.vertical, 6).contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }
    @ViewBuilder private func ahead(_ l: [(day: String, value: Double)]) -> some View {
        if Set([a, b]) == Set(["USD", "INR"]), let spot = MktMoney.cross("USD", "INR", book.days.last?.per ?? [:]) {
            let rows = [(91, "In 3 months"), (182, "In 6 months"), (364, "In a year")].compactMap { x -> MktLines.Line? in
                guard let h = rate(.india, x.0), let u = rate(.us, x.0) else { return nil }
                let f = MktMoney.later(spot, home: h, away: u, days: Double(x.0), awayYear: 365)
                return MktLines.Line(name: x.1, value: String(format: "₹%.2f", f), sub: String(format: "From %.2f%% in India and %.2f%% in the US", h, u))
            }
            if !rows.isEmpty {
                MktHead("A dollar at a later date")
                MktLines(rows)
                MktQuiet(text: "The price at which it makes no difference where the money waits. Arithmetic from two bill rates, not a forecast, and not a bank's offer.")
            }
        }
    }
    private func rate(_ m: Mkt, _ days: Int) -> Double? {
        let all = box.rates.newest.values.filter { $0.market == m && $0.group == .bills && $0.days != nil }
        guard let r = all.min(by: { (x: MktRate, y: MktRate) -> Bool in abs((x.days ?? 0) - days) < abs((y.days ?? 0) - days) }), abs((r.days ?? 0) - days) < 25 else { return nil }
        return r.value
    }
    private func one(_ x: String, _ y: String, _ per: [String: Double]) -> String {
        guard let v = MktMoney.cross(x, y, per) else { return "–" }
        let form: String = v >= 100 ? "%.1f" : v >= 10 ? "%.2f" : "%.4f"
        return String(format: form, v)
    }
    private var cross: some View {
        let codes = ["USD", "INR", "EUR", "GBP", "JPY"], per = book.days.last?.per ?? [:]
        return VStack(alignment: .leading, spacing: 10) {
            MktHead("Each in each other")
            MktCard(pad: 10) {
                VStack(spacing: 8) {
                    HStack(spacing: 4) {
                        Text("1 of").frame(width: 38, alignment: .leading)
                        ForEach(codes, id: \.self) { c in Text(c).frame(maxWidth: .infinity, alignment: .trailing) }
                    }
                    .font(.system(size: 12)).foregroundStyle(.secondary)
                    ForEach(codes, id: \.self) { x in
                        HStack(spacing: 4) {
                            Text(x).font(.system(size: 13, weight: .medium)).frame(width: 38, alignment: .leading)
                            ForEach(codes, id: \.self) { y in
                                Text(x == y ? "" : one(x, y, per))
                                    .font(.system(size: 13)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.7).frame(maxWidth: .infinity, alignment: .trailing)
                            }
                        }
                        .padding(.vertical, 3)
                    }
                }
            }
        }
    }
}

struct MktBondPage: View {
    @State private var bond = MktBond()
    @State private var yield = 6.6
    @State private var price = 102.9
    @State private var fromPrice = false
    @State private var at: Int?

    private let shifts: [Double] = [-3, -2, -1, -0.5, 0, 0.5, 1, 2, 3]
    private var now: Double { fromPrice ? bond.yield(price) ?? yield : yield }

    var body: some View {
        MktStudy(.bond, .constant([]), most: 0) { top } sheet: { sheet }
    }
    private var curve: [(yield: Double, price: Double)] {
        stride(from: max(0.1, now - 6), through: now + 6, by: 0.2).compactMap { y in bond.worth(y).map { (yield: y, price: $0.clean) } }
    }
    @ViewBuilder private var top: some View {
        let c = curve
        MktSegments(all: ["From the yield", "From the price"], on: fromPrice ? "From the price" : "From the yield") { s in
            at = nil
            let p = s == "From the price"
            if p, !fromPrice, let w = bond.worth(yield) { price = (w.clean * 100).rounded() / 100 }
            if !p, fromPrice, let y = bond.yield(price) { yield = (y * 100).rounded() / 100 }
            fromPrice = p
        }
        if let w = bond.worth(now) {
            if let at, c.indices.contains(at) {
                MktTopLine(big: String(format: "%.2f", c[at].price), sub: String(format: "for each 100, if it yields %.2f%%", c[at].yield), value: c[at].price)
            } else if fromPrice {
                MktTopLine(big: String(format: "%.2f%%", now), sub: String(format: "a year, if bought at %.2f and kept to the end", price), value: now)
            } else {
                MktTopLine(big: String(format: "%.2f", w.clean), sub: String(format: "for each 100, at a yield of %.2f%%", now), value: w.clean)
            }
        }
        let here: Double = fromPrice ? (bond.yield(price) ?? yield) : yield
        let near: Int? = c.indices.min { abs(c[$0].yield - here) < abs(c[$1].yield - here) }
        MktChart(values: c.map(\.price), before: 100, color: .white, dim: .white.opacity(0.45), under: MktInk.ground, fill: false, rest: near, at: $at).frame(height: 150).padding(.horizontal, -16)
        HStack {
            Text(String(format: "%.1f%% yield", c.first?.yield ?? 0)); Spacer(); Text(String(format: "%.1f%% yield", c.last?.yield ?? 0))
        }
        .font(.system(size: 12)).foregroundStyle(MktInk.quiet)
    }
    @ViewBuilder private var sheet: some View {
        MktCard {
            VStack(spacing: 14) {
                if fromPrice { MktStep(name: "Price for each 100", value: $price, step: 0.25, range: 20...200) { String(format: "%.2f", $0) } }
                else { MktStep(name: "Yield", value: $yield, step: 0.05, range: 0.1...25) { String(format: "%.2f%%", $0) } }
                MktStep(name: "Pays a year", value: $bond.pays, step: 0.25, range: 0...20) { String(format: "%.2f%%", $0) }
                MktStep(name: "Years left", value: $bond.years, step: 0.5, range: 0.5...40) { MktSay.trim(String(format: "%.1f", $0)) }
            }
        }
        FilterRow {
            ForEach([(1.0, "Pays once a year"), (2.0, "Twice"), (4.0, "Four times")], id: \.0) { t in FilterPill(title: t.1, on: bond.times == t.0) { bond.times = t.0 } }
        }
        if let w = bond.worth(now) {
            MktLines([
                MktLines.Line(name: "Price without built-up interest", value: String(format: "%.2f", w.clean), sub: nil, info: MktInfo(title: "Price without built-up interest", parts: [(head: "What it is", text: "The price that is quoted. Over 100 means the bond pays more than the yield asked today; under 100 means less.")])),
                MktLines.Line(name: "Interest built up", value: String(format: "%.2f", w.owed), sub: nil, info: MktInfo(title: "Interest built up", parts: [(head: "What it is", text: "Interest since the last payment. The buyer pays it to the seller on top of the quoted price.")])),
                MktLines.Line(name: "What a buyer pays", value: String(format: "%.2f", w.full), sub: nil),
                MktLines.Line(name: "Loses if yields rise 1 point", value: String(format: "about %.1f%%", w.length), sub: nil, info: MktInfo(title: "Loses if yields rise 1 point", parts: [
                    (head: "What it is", text: "Called modified duration. The longer the bond and the less it pays, the harder its price reacts."),
                    (head: "How it is used", text: "The first number people look at for the risk of a bond or a bond fund.")])),
                MktLines.Line(name: "Bend", value: String(format: "%.1f", w.bend), sub: nil, info: MktInfo(title: "Bend", parts: [(head: "What it is", text: "Called convexity. A bond gains a little more when yields fall than it loses when they rise by the same amount. The higher this number, the bigger that difference.")])),
                MktLines.Line(name: "0.01 point of yield changes", value: String(format: "%.3f", w.point), sub: nil)])
            MktHead("If yields move")
            MktCard(pad: 6) {
                VStack(spacing: 0) {
                    ForEach(shifts, id: \.self) { s in
                        if let x = bond.worth(max(now + s, 0.01)), now + s > 0 {
                            let moved: Double = (x.full / w.full - 1) * 100
                            HStack {
                                Text(s == 0 ? "As now" : String(format: "%+.1f points", s).replacingOccurrences(of: "-", with: "−")).font(.system(size: 15)).foregroundStyle(s == 0 ? .secondary : .primary)
                                Spacer()
                                Text(String(format: "%.2f", x.clean)).font(.system(size: 15)).monospacedDigit()
                                MktCell(text: s == 0 ? "" : MktSay.change(moved, 1), value: s == 0 ? nil : moved, full: 25).frame(width: 78)
                            }
                            .padding(.horizontal, 8).padding(.vertical, 4)
                        }
                    }
                }
            }
        }
        MktQuiet(text: "Every payment made smaller by the yield, added up. It leaves out tax, the chance of not being paid, and the exact day count of a real bond.")
    }
}
