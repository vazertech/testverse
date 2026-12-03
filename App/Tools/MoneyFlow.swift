import Charts
import SwiftUI

struct MoneyFlowPoint: Identifiable {
    let id: Int
    let at: Date
    let spent: Double
    let earned: Double
}

enum MoneyFlow {
    static func points(_ st: MoneyStats, hourly: Bool) -> (points: [MoneyFlowPoint], unit: Calendar.Component) {
        let cal = Calendar.current
        let days = cal.dateComponents([.day], from: st.start, to: st.end).day ?? 0
        let unit: Calendar.Component = hourly ? .hour : days > 200 ? .month : days > 62 ? .weekOfYear : .day
        let stop = min(st.end, max(st.start, Date()))
        let outs = st.outs.sorted { $0.at < $1.at }
        let ins = st.ins.sorted { $0.at < $1.at }
        var out = [MoneyFlowPoint(id: 0, at: st.start, spent: 0, earned: 0)]
        var a = st.start, s = 0.0, e = 0.0, i = 0, j = 0
        while a < stop && out.count < 420 {
            let b = min(cal.date(byAdding: unit, value: 1, to: a) ?? st.end, st.end)
            while i < outs.count && outs[i].at < b { s += outs[i].amount; i += 1 }
            while j < ins.count && ins[j].at < b { e += ins[j].amount; j += 1 }
            out.append(MoneyFlowPoint(id: out.count, at: b, spent: s, earned: e))
            if b <= a { break }
            a = b
        }
        return (out, unit)
    }
}

struct MoneyFlowChart: View {
    let points: [MoneyFlowPoint]
    let unit: Calendar.Component
    @State private var picked: Date?

    private var last: MoneyFlowPoint? { points.last }
    private let spentInk = Color.primary
    private let earnedInk = MoneyLook.inInk

    private var near: MoneyFlowPoint? {
        guard let picked else { return nil }
        return points.min { abs($0.at.timeIntervalSince(picked)) < abs($1.at.timeIntervalSince(picked)) }
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack(spacing: 18) {
                legend("Earned", near?.earned ?? last?.earned ?? 0, earnedInk)
                legend("Spent", near?.spent ?? last?.spent ?? 0, spentInk)
                Spacer(minLength: 0)
                Text(near.map { stamp($0.at) } ?? "so far")
                    .font(.caption)
                    .foregroundStyle(.secondary)
                    .monospacedDigit()
            }
            Chart {
                ForEach(points) { p in
                    AreaMark(x: .value("When", p.at), y: .value("Rupees", p.earned), series: .value("Line", "Earned"),
                             stacking: .unstacked)
                        .foregroundStyle(LinearGradient(colors: [earnedInk.opacity(0.16), earnedInk.opacity(0)],
                                                        startPoint: .top, endPoint: .bottom))
                        .interpolationMethod(.monotone)
                    LineMark(x: .value("When", p.at), y: .value("Rupees", p.earned), series: .value("Line", "Earned"))
                        .foregroundStyle(earnedInk)
                        .lineStyle(StrokeStyle(lineWidth: 2.5, lineCap: .round, lineJoin: .round))
                        .interpolationMethod(.monotone)
                    LineMark(x: .value("When", p.at), y: .value("Rupees", p.spent), series: .value("Line", "Spent"))
                        .foregroundStyle(spentInk)
                        .lineStyle(StrokeStyle(lineWidth: 2.5, lineCap: .round, lineJoin: .round))
                        .interpolationMethod(.monotone)
                }
                if let n = near {
                    RuleMark(x: .value("When", n.at))
                        .foregroundStyle(Color.secondary.opacity(0.35))
                        .lineStyle(StrokeStyle(lineWidth: 1))
                    PointMark(x: .value("When", n.at), y: .value("Rupees", n.earned))
                        .foregroundStyle(earnedInk)
                        .symbolSize(50)
                    PointMark(x: .value("When", n.at), y: .value("Rupees", n.spent))
                        .foregroundStyle(spentInk)
                        .symbolSize(50)
                }
            }
            .chartXSelection(value: $picked)
            .chartYAxis {
                AxisMarks(position: .leading, values: .automatic(desiredCount: 3)) { v in
                    AxisGridLine(stroke: StrokeStyle(lineWidth: 0.5)).foregroundStyle(Color.secondary.opacity(0.25))
                    AxisValueLabel {
                        if let d = v.as(Double.self) { Text(MoneyFmt.short(d)).font(.caption2) }
                    }
                }
            }
            .chartXAxis {
                AxisMarks(values: .automatic(desiredCount: 5)) { v in
                    AxisValueLabel {
                        if let d = v.as(Date.self) { Text(axis(d)).font(.caption2) }
                    }
                }
            }
            .frame(height: 180)
            .accessibilityElement(children: .ignore)
            .accessibilityLabel("Earned \(MoneyFmt.short(last?.earned ?? 0)), spent \(MoneyFmt.short(last?.spent ?? 0)) so far")
        }
    }

    private func legend(_ name: String, _ value: Double, _ ink: Color) -> some View {
        VStack(alignment: .leading, spacing: 2) {
            HStack(spacing: 5) {
                Capsule().fill(ink).frame(width: 12, height: 3)
                Text(name).font(.caption).foregroundStyle(.secondary)
            }
            Text(MoneyFmt.short(value))
                .font(.system(size: 19, weight: .semibold))
                .monospacedDigit()
                .foregroundStyle(ink == spentInk ? Color.primary : ink)
                .contentTransition(.numericText())
        }
    }

    private func axis(_ d: Date) -> String {
        switch unit {
        case .hour: return d.formatted(.dateTime.hour())
        case .month: return d.formatted(.dateTime.month(.abbreviated))
        default: return d.formatted(.dateTime.day().month(.abbreviated))
        }
    }

    private func stamp(_ d: Date) -> String {
        switch unit {
        case .hour: return "by " + d.formatted(.dateTime.hour().minute())
        case .month: return "by " + d.formatted(.dateTime.month(.abbreviated).year())
        default: return "by " + d.formatted(.dateTime.day().month(.abbreviated))
        }
    }
}
