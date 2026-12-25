import SwiftUI

struct MktCalendarPage: View {
    @ObservedObject private var box = Markets.shared
    @StateObject private var daily = MktDaily()
    @State private var on: Mkt?
    @State private var kind: MktDue.Kind?
    @State private var biggest = false
    @State private var all = false
    @State private var before: [MktDueDays] = []
    @State private var info: MktInfo?

    private var ahead: [MktDue] { MktDue.ahead(Markets.now).filter { on == nil || $0.market == on } }
    private var shown: [MktDue] {
        let l = ahead.filter { kind == nil || $0.kind == kind }
        return biggest ? l.sorted { $0.weight != $1.weight ? $0.weight > $1.weight : $0.day < $1.day } : l
    }
    private var figures: [MktFigure] { MktFigure.allCases.filter { on == nil || $0.market == on } }

    var body: some View {
        MktStudy(.calendar, .constant([]), most: 0) {
            if let e = ahead.first(where: { $0.weight == 3 }) ?? ahead.first {
                MktTopLine(big: e.leftSays(Markets.now), sub: "\(e.name). \(Self.when(e))")
            } else {
                MktTopLine(big: "No dates yet", sub: "The offices have not published the next ones.")
            }
            MktSegments(all: ["Both", Mkt.india.name, Mkt.us.name], on: on?.name ?? "Both") { pick in
                on = Mkt.allCases.first { $0.name == pick }
                all = false
            }
        } sheet: {
            MktHead("Newest figures")
            LazyVGrid(columns: [GridItem(.flexible(), spacing: 10), GridItem(.flexible(), spacing: 10)], spacing: 10) {
                ForEach(figures) { card($0) }
            }
            if let why = box.faults["economy"], box.economy.isEmpty { MktQuiet(text: why) }
            if on != .india, !before.isEmpty { moved }
            MktHead("Dates ahead")
            filters
            dates
            MktQuiet(text: foot)
        }
        .task {
            await box.refreshEconomy()
            await daily.load([Markets.main(.us)])
            look()
        }
        .refreshable { await box.refreshEconomy(true) }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
    }

    private func card(_ f: MktFigure) -> some View {
        let l = box.economy.line(f)
        return NavigationLink { MktFigurePage(figure: f) } label: {
            MktCard {
                HStack(alignment: .top, spacing: 6) {
                    Text(f.name).font(.system(size: 14)).foregroundStyle(.secondary).lineLimit(2, reservesSpace: true).multilineTextAlignment(.leading)
                    Spacer(minLength: 0)
                    Text(f.market == .india ? "India" : "US").font(.system(size: 12)).foregroundStyle(.secondary)
                }
                Text(l.last.map { f.text($0.value) } ?? "–")
                    .font(.system(size: 22, weight: .medium)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.7).padding(.top, 4)
                HStack(alignment: .bottom) {
                    Text((l.last?.says ?? "Not read yet").replacingOccurrences(of: " to ", with: "–")).font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.8)
                    Spacer(minLength: 6)
                    if l.count > 2 { MiniLine(values: Array(l.suffix(24)).map(\.value), color: .secondary, fill: false).frame(width: 40, height: 18) }
                }
                .padding(.top, 2)
            }
        }
        .buttonStyle(.plain)
    }

    private func look() {
        let main = Markets.main(.us), bars = daily.bars[main.id] ?? []
        guard !bars.isEmpty else { return }
        before = [MktDue.Kind.rate, .prices].compactMap { MktDueDays.of($0, bars: bars, now: Markets.now) }
    }
    private var moved: some View {
        VStack(alignment: .leading, spacing: 10) {
            MktHead("What the index did on such days")
            VStack(spacing: 0) {
                ForEach(before) { d in
                    NavigationLink { MktDueDaysPage(days: d) } label: {
                        HStack(spacing: 12) {
                            VStack(alignment: .leading, spacing: 2) {
                                Text(d.name).font(.system(size: 16, weight: .medium))
                                Text("\(d.list.count) days. An ordinary day: \(MktDueDays.size(d.usual))").font(.system(size: 14)).foregroundStyle(.secondary)
                            }
                            Spacer(minLength: 8)
                            Text(MktDueDays.size(d.typical)).font(.system(size: 17, weight: .medium)).monospacedDigit()
                            Image(systemName: "chevron.right").font(.system(size: 12, weight: .semibold)).foregroundStyle(.tertiary)
                        }
                        .padding(.vertical, 12).contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }

    private var filters: some View {
        FilterRow {
            FilterMenu(title: biggest ? "Biggest first" : "Soonest first", on: biggest) {
                FilterTick(title: "Soonest first", on: !biggest) { biggest = false }
                FilterTick(title: "Biggest first", on: biggest) { biggest = true }
            }
            FilterPill(title: "All", count: ahead.count, on: kind == nil) { kind = nil }
            ForEach(MktDue.Kind.allCases) { k in
                let n = ahead.filter { $0.kind == k }.count
                if n > 0 { FilterPill(title: k.rawValue, count: n, on: kind == k) { kind = kind == k ? nil : k } }
            }
        }
        .padding(.horizontal, -16)
    }
    private var dates: some View {
        let l = shown, part = all ? l : Array(l.prefix(12))
        return VStack(alignment: .leading, spacing: 0) {
            ForEach(Array(part.enumerated()), id: \.element.id) { n, e in
                if !biggest, n == 0 || Self.month(part[n - 1]) != Self.month(e) {
                    Text(Self.month(e)).font(.system(size: 14)).foregroundStyle(.secondary).padding(.top, n == 0 ? 0 : 14).padding(.bottom, 2)
                }
                row(e)
            }
            if l.count > part.count {
                Button { Haptic.tap(); withAnimation(.snappy) { all = true } } label: {
                    Text("Show all \(l.count)").font(.system(size: 15, weight: .medium)).frame(maxWidth: .infinity).padding(.vertical, 12).contentShape(Rectangle())
                }
                .buttonStyle(.plain)
            }
        }
    }
    private func row(_ e: MktDue) -> some View {
        let d = Self.moment(e)
        return HStack(spacing: 14) {
            VStack(spacing: 0) {
                Text(MktWhen.show(d, "d")).font(.system(size: 20, weight: .medium)).monospacedDigit()
                Text(MktWhen.show(d, biggest ? "MMM" : "EEE")).font(.system(size: 12)).foregroundStyle(.secondary)
            }
            .frame(width: 36)
            VStack(alignment: .leading, spacing: 2) {
                Text(e.name).font(.system(size: 16, weight: .medium)).fixedSize(horizontal: false, vertical: true)
                Text(line(e)).font(.system(size: 14)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            Spacer(minLength: 4)
            HStack(spacing: 3) {
                ForEach(0..<3, id: \.self) { k in Circle().fill(k < e.weight ? Color.primary : Color.secondary.opacity(0.25)).frame(width: 5, height: 5) }
            }
            .accessibilityElement().accessibilityLabel(e.weighs)
            MktInfoDot { info = Self.about(e) }
        }
        .padding(.vertical, 10)
    }
    private func line(_ e: MktDue) -> String {
        var s = e.market == .india ? "India" : "US"
        if !e.about.isEmpty { s += ", \(e.about)" }
        if let at = e.at { s += ", \(MktWhen.show(at, "HH:mm"))" }
        if e.sure == .guess { s += ", date not announced" }
        return s
    }
    private var foot: String {
        var s = "Times are on your phone's clock. "
        if let d = MktDue.until(.us) { s += "US dates are known until \(MktWhen.day(d, .us))" }
        if let d = MktDue.until(.india) { s += ", India's until \(MktWhen.day(d, .india))" }
        s += ". Three dots: often moves the whole market. Kosmos has no forecasts of the numbers."
        return s
    }

    static func moment(_ e: MktDue) -> Date { e.at ?? MktClock.date(e.day, 720, e.market) ?? Markets.now }
    static func month(_ e: MktDue) -> String { MktWhen.show(moment(e), "MMMM yyyy") }
    static func when(_ e: MktDue) -> String { MktWhen.show(moment(e), e.at == nil ? "EEEE d MMMM" : "EEEE d MMMM, HH:mm") }
    static func about(_ e: MktDue) -> MktInfo {
        var parts: [(head: String, text: String)] = []
        parts.append((head: "When", text: when(e) + (e.at == nil ? "" : ", on your phone's clock")))
        if !e.about.isEmpty { parts.append((head: "Covers", text: e.about)) }
        parts.append((head: "Why it matters", text: e.kind.why))
        parts.append((head: "How sure the date is", text: e.sure == .firm ? "Published by the office itself." : e.sure == .loose ? "Published, but the office says it can still move." : "Not announced yet. This is the day it usually falls on."))
        return MktInfo(title: e.name, badge: (text: e.weighs, color: .secondary), parts: parts, links: [e.source])
    }
}

struct MktDueDays: Identifiable {
    let kind: MktDue.Kind
    let list: [MktImpact]
    let typical: Double
    let usual: Double
    var id: String { kind.rawValue }
    var name: String { kind == .rate ? "Fed decisions" : "US inflation figures" }

    static func of(_ k: MktDue.Kind, bars: [MktBar], now: Date) -> MktDueDays? {
        let l = MktDue.past(k).compactMap { MktImpact.on($0, .us, bars: bars, now: now) }
        guard l.count >= 5 else { return nil }
        let usual = l.compactMap(\.ordinary)
        guard !usual.isEmpty else { return nil }
        return MktDueDays(kind: k, list: l, typical: middle(l.map { abs($0.move) }), usual: middle(usual))
    }
    static func middle(_ v: [Double]) -> Double {
        let s: [Double] = v.sorted(), n: Int = s.count, half: Int = n / 2
        guard n > 0 else { return 0 }
        return n % 2 == 1 ? s[half] : (s[half - 1] + s[half]) / 2
    }
    static func size(_ v: Double) -> String { String(format: "%.1f%%", v) }
}

struct MktDueDaysPage: View {
    let days: MktDueDays
    @State private var at: Int?

    var body: some View {
        let l = days.list, k = min(max(at ?? l.count - 1, 0), l.count - 1), d = l[k]
        MktPage(title: days.name) {
            MktTopLine(big: MktSay.change(d.move), sub: "\(MktWhen.day(d.day, .us)). \(Markets.main(.us).name) that day", value: d.move)
            MktBars(values: l.map(\.move), names: l.map { String($0.day.suffix(5).prefix(2)) }, at: $at).frame(height: 150)
        } sheet: {
            MktLines([
                MktLines.Line(name: "Usual size of the move", value: MktDueDays.size(days.typical), sub: "The middle one of \(l.count) days, up or down"),
                MktLines.Line(name: "An ordinary day", value: MktDueDays.size(days.usual)),
                MktLines.Line(name: "Days it went up", value: "\(l.filter { $0.move > 0 }.count) of \(l.count)")
            ])
            MktHead("Each day")
            MktLines(l.reversed().map { x in
                MktLines.Line(name: MktWhen.day(x.day, .us), value: MktSay.change(x.move), sub: x.after[5].map { "\(MktSay.change($0)) in the five days after" })
            })
            MktQuiet(text: "Other news came out on the same days, so not all of the move belongs to this one. Past days do not say what the next one will do.")
        }
    }
}

struct MktFigurePage: View {
    let figure: MktFigure
    @ObservedObject private var box = Markets.shared
    @State private var at: Int?

    var body: some View {
        let l = box.economy.line(figure)
        MktPage(title: figure.name, folds: true) {
            if l.count > 1 {
                let p = l[min(max(at ?? l.count - 1, 0), l.count - 1)]
                VStack(alignment: .leading, spacing: 12) {
                MktTopLine(big: figure.text(p.value), sub: "\(p.says). \(figure.says)", value: p.value)
                MktChart(values: l.map(\.value), color: .white, dim: .white.opacity(0.45), under: MktInk.ground, at: $at).frame(height: 150)
                    .mktSmall(figure.name, figure.text(p.value), change: p.says, line: l.map(\.value)).padding(.horizontal, -16)
                }
                .padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 16)
            } else {
                MktWait(busy: box.busy.contains("economy"), why: box.faults["economy"] ?? "No figures yet. Pull down to try again.")
            }
        } sheet: {
            Text(figure.why).font(.system(size: 15)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            if let e = next {
                MktLines([MktLines.Line(name: "Next one", value: e.leftSays(Markets.now), sub: MktCalendarPage.when(e), info: MktCalendarPage.about(e))])
            }
            if !l.isEmpty {
                MktHead(figure == .usGrowth || figure == .inGrowth ? "By quarter" : "By month")
                MktLines(l.suffix(18).reversed().map { MktLines.Line(name: $0.says, value: figure.text($0.value)) })
            }
            MktQuiet(text: foot)
        }
        .task { await box.refreshEconomy() }
        .refreshable { await box.refreshEconomy(true) }
    }
    private var next: MktDue? {
        let kind: MktDue.Kind
        switch figure {
        case .usPrices, .usCore, .inPrices: kind = .prices
        case .usJobless, .usHired, .usPay: kind = .jobs
        case .usGrowth, .inGrowth: kind = .growth
        }
        return MktDue.ahead(Markets.now).first { $0.market == figure.market && $0.kind == kind }
    }
    private var foot: String {
        var s = "From \(figure.source)"
        if let d = box.economy.read { s += ", read \(MktWhen.ago(d))" }
        s += ". Where a month is missing, the office has no figure to compare it with."
        if figure.link.contains("bls.gov") { s += " BLS.gov cannot vouch for the data or analyses derived from these data after the data have been retrieved from BLS.gov." }
        return s
    }
}
