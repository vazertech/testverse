import Charts
import SwiftUI

enum PCStats {
    static func peakLine(_ hours: [Today.Hour], first: String?, last: String?) -> String {
        var act: [Double] = Array(repeating: 0, count: 24)
        for h in hours where h.hour >= 0 && h.hour < 24 { act[h.hour] += h.active }
        var best: Int = 0
        var top: Double = 0
        for h in 0..<23 {
            let s: Double = act[h] + act[h + 1]
            if s > top {
                top = s
                best = h
            }
        }
        var bits: [String] = [top < 120 ? "Hardly at the keys" : "Most at the keys " + clock(best) + "–" + clock(best + 2)]
        if let f = first, let l = last { bits.append("first key " + f + ", last " + l) }
        return bits.joined(separator: " · ")
    }

    static func clock(_ h: Int) -> String { String(format: "%02d:00", h % 24) }

    static func minutes(_ s: String?) -> Double? {
        guard let s else { return nil }
        let p: [Double] = s.split(separator: ":").compactMap { Double($0) }
        guard p.count >= 2 else { return nil }
        return p[0] * 60 + p[1]
    }

    static func hhmm(_ m: Double) -> String {
        let v: Int = Int(m.rounded())
        return String(format: "%02d:%02d", (v / 60) % 24, v % 60)
    }

    static func apps(_ ds: [Today]) -> [Today.Use] {
        Today.Use.sum(ds.flatMap(\.apps))
    }

    static func averageHours(_ ds: [Today]) -> [Today.Hour] {
        let withHours: [Today] = ds.filter { $0.hours != nil }
        guard !withHours.isEmpty else { return [] }
        var act: [Double] = Array(repeating: 0, count: 24)
        var idl: [Double] = Array(repeating: 0, count: 24)
        for t in withHours {
            for h in t.hours ?? [] where h.hour >= 0 && h.hour < 24 {
                act[h.hour] += h.active
                idl[h.hour] += h.idle
            }
        }
        let n: Double = Double(withHours.count)
        return (0..<24).map { (i: Int) -> Today.Hour in Today.Hour(hour: i, active: act[i] / n, idle: idl[i] / n) }
    }

    static func percent(_ x: Double) -> String { String(Int((x * 100).rounded())) + "%" }
}

struct PCStatsView: View {
    let days: [Today]
    let focus: String
    @State private var span: Span
    @State private var allApps = false

    enum Span: String, CaseIterable, Identifiable {
        case day = "Day"
        case week = "7 days"
        case fortnight = "14 days"
        var id: String { rawValue }
    }

    init(days: [Today], focus: String) {
        self.days = days
        self.focus = focus
        _span = State(initialValue: days.contains { $0.day == focus && $0.active >= 60 } ? .day : .week)
    }

    private static let dayF: DateFormatter = {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd"
        return f
    }()
    private static let nameF: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "EEE d MMM"
        return f
    }()
    private static let letterF: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "EEEEE"
        return f
    }()

    private func dayName(_ d: String) -> String {
        if d == Self.dayF.string(from: Date()) { return "Today" }
        return Self.dayF.date(from: d).map { Self.nameF.string(from: $0) } ?? d
    }

    private func letter(_ d: String) -> String {
        Self.dayF.date(from: d).map { Self.letterF.string(from: $0) } ?? ""
    }

    private var picked: [Today] {
        switch span {
        case .day:
            return days.filter { $0.day == focus }
        case .week:
            let from: String = Self.dayF.string(from: Calendar.current.date(byAdding: .day, value: -6, to: Date()) ?? Date())
            return days.filter { $0.day >= from }
        case .fortnight:
            return days
        }
    }

    var body: some View {
        let ds: [Today] = picked.filter { $0.active >= 60 }
        ScrollView {
            VStack(alignment: .leading, spacing: 12) {
                Picker("Days", selection: $span) {
                    ForEach(Span.allCases) { s in Text(s.rawValue).tag(s) }
                }
                .pickerStyle(.segmented)
                .padding(.top, 8)
                if ds.isEmpty {
                    noData
                } else {
                    totalsCard(ds)
                    appsCard(ds)
                    activityCard(ds)
                    hoursCard(ds)
                    if span != .day && ds.count > 1 { daysCard(ds) }
                }
            }
            .padding(.horizontal, 16)
            .padding(.bottom, 28)
        }
        .background(PCLook.ground)
        .navigationTitle("Screen time").v2Bar()
        .navigationBarTitleDisplayMode(.inline)
        .toolbar(.visible, for: .navigationBar)
    }

    private var noData: some View {
        VStack(alignment: .leading, spacing: 0) {
            HealthHead(title: "Screen time", icon: "hourglass", tint: PCLook.screen)
            Text("No Data").font(.system(size: 24, weight: .semibold)).padding(.top, 20)
            Text(span == .day ? "Nothing kept for this day yet." : "Nothing kept for these days yet: the phone keeps each day it sees, and her PC answers for older ones when it's on.")
                .font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true).padding(.top, 4)
        }
        .healthCard()
    }

    private func totalsCard(_ ds: [Today]) -> some View {
        let total: Double = ds.reduce(0.0) { $0 + $1.active }
        let firsts: [Double] = ds.compactMap { PCStats.minutes($0.first) }
        let lasts: [Double] = ds.compactMap { PCStats.minutes($0.last) }
        let first: String = firsts.isEmpty ? "–" : PCStats.hhmm(firsts.reduce(0, +) / Double(firsts.count))
        let last: String = lasts.isEmpty ? "–" : PCStats.hhmm(lasts.reduce(0, +) / Double(lasts.count))
        let busiest: Today? = ds.max { $0.active < $1.active }
        let busyHours: Int = ds.reduce(0) { $0 + ($1.hours ?? []).filter(\.busy).count }
        let one: Bool = span == .day
        let note: String = one ? "At the keys on her PC and your laptop."
            : "Over \(ds.count) days with screen time" + mostLine(busiest) + "."
        return VStack(alignment: .leading, spacing: 0) {
            HealthHead(title: one ? dayName(focus) : "Last " + span.rawValue, icon: "hourglass", tint: PCLook.screen)
            big(total).padding(.top, 20)
            Text(note).font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true).padding(.top, 4)
            HStack(spacing: 0) {
                stat(one ? "First key" : "Usual start", first)
                stat(one ? "Last key" : "Usual end", last)
                if one {
                    stat("Busy hours", "\(busyHours)")
                } else {
                    stat("A day", Today.span(total / Double(ds.count)))
                }
            }
            .padding(.top, 14)
        }
        .healthCard()
    }

    private func appsCard(_ ds: [Today]) -> some View {
        let apps: [Today.Use] = PCStats.apps(ds)
        let total: Double = max(1, apps.reduce(0.0) { $0 + $1.seconds })
        let top: Double = max(1, apps.first?.seconds ?? 1)
        let shown: [Today.Use] = allApps ? apps : Array(apps.prefix(8))
        return VStack(alignment: .leading, spacing: 0) {
            HealthHead(title: "Apps", icon: "square.grid.2x2.fill", tint: PCLook.screen, when: apps.count == 1 ? "1 app" : "\(apps.count) apps")
            VStack(spacing: 12) {
                ForEach(shown, id: \.app) { a in
                    appRow(a, share: a.seconds / total, width: a.seconds / top)
                }
            }
            .padding(.top, 14)
            if apps.count > 8 {
                let label: String = allApps ? "Show fewer" : "Show all " + String(apps.count)
                Button(label) {
                    withAnimation(.snappy(duration: 0.25)) { allApps.toggle() }
                }
                .font(.subheadline.weight(.semibold))
                .foregroundStyle(PCLook.screen)
                .padding(.top, 12)
            }
        }
        .healthCard()
    }

    private func appRow(_ a: Today.Use, share: Double, width: Double) -> some View {
        VStack(alignment: .leading, spacing: 5) {
            HStack(spacing: 8) {
                Text(a.app).font(.subheadline).lineLimit(1)
                Spacer(minLength: 8)
                Text(Today.span(a.seconds)).font(.subheadline).foregroundStyle(.secondary).monospacedDigit()
                Text(PCStats.percent(share)).font(.caption).foregroundStyle(.tertiary).monospacedDigit()
                    .frame(width: 40, alignment: .trailing)
            }
            GeometryReader { g in
                ZStack(alignment: .leading) {
                    Pill().fill(Color.primary.opacity(0.06))
                    Pill().fill(PCLook.screen.opacity(0.85)).frame(width: max(4, g.size.width * CGFloat(width)))
                }
            }
            .frame(height: 5)
            if let p = a.parts { PCParts(parts: p).padding(.top, 3) }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(a.app + ", " + Today.span(a.seconds) + ", " + PCStats.percent(share))
    }

    private func activityCard(_ ds: [Today]) -> some View {
        let active: Double = ds.reduce(0.0) { $0 + $1.active }
        let busy: Double = min(active, ds.reduce(0.0) { $0 + $1.busySeconds })
        let idle: Double = ds.reduce(0.0) { $0 + $1.away }
        let calm: Double = max(0, active - busy)
        let all: Double = max(1, active + idle)
        let line: String = PCStats.percent(active / all) + " of her on-time was at the keys"
            + (active >= 60 ? ", " + PCStats.percent(busy / active) + " of that in busy hours." : ".")
        return VStack(alignment: .leading, spacing: 0) {
            HealthHead(title: "Active and idle", icon: "keyboard", tint: PCLook.keys)
            GeometryReader { g in
                let w: CGFloat = max(0, g.size.width - 4)
                HStack(spacing: 2) {
                    PCLook.busy.frame(width: w * CGFloat(busy / all))
                    PCLook.keys.frame(width: w * CGFloat(calm / all))
                    Color.gray.opacity(0.3).frame(width: w * CGFloat(idle / all))
                }
            }
            .frame(height: 12)
            .clipShape(Pill())
            .padding(.top, 14)
            .accessibilityHidden(true)
            HStack(spacing: 0) {
                legend("Busy hours", busy, PCLook.busy)
                legend("Other active", calm, PCLook.keys)
                legend("Idle", idle, Color.gray.opacity(0.5))
            }
            .padding(.top, 12)
            Text(line).font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true).padding(.top, 10)
        }
        .healthCard()
    }

    private func hoursCard(_ ds: [Today]) -> some View {
        let hours: [Today.Hour] = PCStats.averageHours(ds)
        let one: Bool = span == .day
        return VStack(alignment: .leading, spacing: 0) {
            HealthHead(title: one ? "By the hour" : "An average day", icon: "clock.fill", tint: PCLook.busy)
            if hours.isEmpty {
                Text("No hours kept for these days.").font(.footnote).foregroundStyle(.secondary).padding(.top, 12)
            } else {
                Text(PCStats.peakLine(hours, first: one ? ds.first?.first : nil, last: one ? ds.first?.last : nil))
                    .font(.subheadline.weight(.semibold))
                    .fixedSize(horizontal: false, vertical: true)
                    .padding(.top, 12)
                Chart {
                    ForEach(hours, id: \.hour) { h in
                        BarMark(x: .value("Hour", String(h.hour)), y: .value("Minutes", h.active / 60))
                            .foregroundStyle(h.busy ? PCLook.busy : PCLook.keys)
                        BarMark(x: .value("Hour", String(h.hour)), y: .value("Minutes", h.idle / 60))
                            .foregroundStyle(Color.gray.opacity(0.28))
                    }
                }
                .chartXAxis { AxisMarks(values: ["0", "6", "12", "18", "23"]) }
                .chartYScale(domain: 0...60)
                .chartYAxis {
                    AxisMarks(values: [0, 30, 60]) { v in
                        AxisGridLine().foregroundStyle(Color.primary.opacity(0.06))
                        AxisValueLabel { Text("\(v.as(Int.self) ?? 0) m").font(.caption2) }
                    }
                }
                .frame(height: 150)
                .padding(.top, 12)
                .accessibilityHidden(true)
                Text(one ? "Minutes at the keys in each hour (orange: busy), idle on top in gray."
                     : "Each hour's minutes at the keys, averaged over the days, idle on top in gray.")
                    .font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                    .padding(.top, 10)
            }
        }
        .healthCard()
    }

    private func daysCard(_ ds: [Today]) -> some View {
        let sorted: [Today] = ds.sorted { $0.day < $1.day }
        let avg: Double = ds.reduce(0.0) { $0 + $1.active } / Double(max(1, ds.count))
        return VStack(alignment: .leading, spacing: 0) {
            HealthHead(title: "Day by day", icon: "calendar", tint: PCLook.screen, when: "avg " + Today.span(avg))
            Chart {
                ForEach(sorted, id: \.day) { t in
                    BarMark(x: .value("Day", t.day), y: .value("Hours", t.active / 3600), width: .ratio(0.6))
                        .cornerRadius(4)
                        .foregroundStyle(t.day == focus ? PCLook.screen : PCLook.screen.opacity(0.35))
                }
                RuleMark(y: .value("Average", avg / 3600))
                    .lineStyle(StrokeStyle(lineWidth: 1, dash: [3, 3]))
                    .foregroundStyle(Color.secondary.opacity(0.6))
            }
            .chartXAxis {
                AxisMarks(values: sorted.map(\.day)) { v in
                    AxisValueLabel { Text(letter(v.as(String.self) ?? "")).font(.caption2) }
                }
            }
            .chartYAxis {
                AxisMarks(position: .trailing, values: .automatic(desiredCount: 3)) { v in
                    AxisGridLine().foregroundStyle(Color.primary.opacity(0.06))
                    AxisValueLabel { Text("\(Int((v.as(Double.self) ?? 0).rounded())) h").font(.caption2) }
                }
            }
            .frame(height: 150)
            .padding(.top, 14)
            .accessibilityHidden(true)
        }
        .healthCard()
    }

    private func mostLine(_ t: Today?) -> String {
        guard let t else { return "" }
        return " · the most on " + dayName(t.day) + ", " + Today.span(t.active)
    }

    private func big(_ s: Double) -> some View {
        let m: Int = Int(s / 60)
        return HStack(alignment: .firstTextBaseline, spacing: 3) {
            if m >= 60 {
                Text("\(m / 60)").font(.system(size: 34, weight: .semibold)).monospacedDigit()
                Text("h").font(.system(size: 17, weight: .semibold)).foregroundStyle(.secondary).padding(.trailing, 5)
            }
            Text("\(m % 60)").font(.system(size: 34, weight: .semibold)).monospacedDigit()
            Text("m").font(.system(size: 17, weight: .semibold)).foregroundStyle(.secondary)
        }
        .lineLimit(1)
        .minimumScaleFactor(0.6)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Today.span(s))
    }

    private func stat(_ name: String, _ value: String) -> some View {
        VStack(alignment: .leading, spacing: 3) {
            Text(name).font(.footnote).foregroundStyle(.secondary).lineLimit(1)
            Text(value).font(.system(size: 17, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.7)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .accessibilityElement(children: .combine)
    }

    private func legend(_ name: String, _ seconds: Double, _ tint: Color) -> some View {
        VStack(alignment: .leading, spacing: 3) {
            HStack(spacing: 5) {
                Circle().fill(tint).frame(width: 7, height: 7)
                Text(name).font(.footnote).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.8)
            }
            Text(Today.span(seconds)).font(.system(size: 17, weight: .semibold)).monospacedDigit().lineLimit(1)
                .minimumScaleFactor(0.7)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .accessibilityElement(children: .combine)
    }
}

struct PCParts: View {
    let parts: [Today.Use.Part]

    var body: some View {
        VStack(spacing: 6) {
            ForEach(parts.filter { $0.seconds >= 60 }.prefix(6), id: \.name) { p in
                HStack(spacing: 8) {
                    Text(p.name).lineLimit(1)
                    Spacer(minLength: 8)
                    Text("~" + Today.span(p.seconds)).monospacedDigit()
                }
                .font(.footnote).foregroundStyle(.secondary)
                .accessibilityElement(children: .combine)
            }
        }
    }
}
