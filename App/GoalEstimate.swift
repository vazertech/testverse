import SwiftUI

struct GoalEstimate {
    let from: Double
    let fromDay: Date
    let now: Double
    let nowDay: Date
    let goal: Double
    let by: Date?
    let perWeek: Double
    let real: Bool
    let plan: String
    let part: Double

    var reached: Bool { by == nil }
    var up: Bool { goal > now }

    static let dayF = Board.dayF

    var forPage: [String: Any] {
        ["from": from, "fromDay": Self.dayF.string(from: fromDay), "now": now, "nowDay": Self.dayF.string(from: nowDay),
         "goal": goal, "by": by.map { Self.dayF.string(from: $0) } ?? "", "perWeek": perWeek, "real": real,
         "plan": plan, "part": part]
    }

    var paceLine: String {
        let kg = String(format: "%+.2f", perWeek).replacingOccurrences(of: ".00", with: "")
        return real ? "\(kg) kg a week, your pace these four weeks" : "\(kg) kg a week, your \(plan)"
    }
}

extension BodyStore {
    var estimate: GoalEstimate? {
        guard let now = current, let goal = goalWeight else { return nil }
        let d = UserDefaults.standard
        let paceRaw = d.object(forKey: "body.pace") as? Int ?? 1
        let goalBy = d.double(forKey: "body.goalBy")
        let plan = GoalPlan.his(from: now, to: goal, paceRaw: paceRaw, goalBy: goalBy)
        let first = points.first
        let from = first?.kg ?? now
        let fromDay = first?.date ?? Date()
        let nowDay = points.last?.date ?? Date()
        let part = goalPart ?? 0
        let planName = plan.mine ? "date" : plan.pace.name.lowercased() + " pace"
        if plan.reached {
            return GoalEstimate(from: from, fromDay: fromDay, now: now, nowDay: nowDay, goal: goal, by: nil, perWeek: 0,
                                real: false, plan: planName, part: 1)
        }
        let need = goal - now
        let today = Calendar.current.startOfDay(for: Date())
        if let t = trend, t * need > 0, abs(t) >= 0.05, need / t <= 156 {
            let by = Calendar.current.date(byAdding: .day, value: Int((need / t * 7).rounded()), to: today) ?? today
            return GoalEstimate(from: from, fromDay: fromDay, now: now, nowDay: nowDay, goal: goal, by: by, perWeek: t,
                                real: true, plan: planName, part: part)
        }
        let by = plan.mine ? (plan.by ?? plan.end) : plan.end
        return GoalEstimate(from: from, fromDay: fromDay, now: now, nowDay: nowDay, goal: goal, by: by,
                            perWeek: plan.up ? plan.perWeek : -plan.perWeek, real: false, plan: planName, part: part)
    }
}

struct GoalEstimateCard: View {
    let e: GoalEstimate
    @ObservedObject private var look = Look.shared
    private var acc: Color { look.accent.color }

    private static let short: DateFormatter = { let f = DateFormatter(); f.dateFormat = "d MMM"; return f }()
    private static let year: DateFormatter = { let f = DateFormatter(); f.dateFormat = "yyyy"; return f }()

    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            Text(e.reached ? "You're at your goal weight" : "You'll be at your goal weight by")
                .font(.subheadline.weight(.medium)).foregroundStyle(.secondary)
            HStack(alignment: .firstTextBaseline, spacing: 8) {
                if let by = e.by {
                    Text(Self.short.string(from: by)).font(.system(size: 34, weight: .semibold)).monospacedDigit()
                    Text(Self.year.string(from: by)).font(.title3.weight(.medium)).foregroundStyle(.secondary)
                } else {
                    Text("Now").font(.system(size: 34, weight: .semibold))
                }
                Spacer(minLength: 8)
                Text("\(Fmt.n(e.goal, 1)) kg")
                    .font(.subheadline.weight(.semibold)).monospacedDigit()
                    .padding(.horizontal, 12).padding(.vertical, 6)
                    .background(Pill().fill(Color(uiColor: .systemBackground)))
            }
            TickBar(part: e.part, lit: acc)
                .frame(height: 30)
                .accessibilityHidden(true)
            HStack(alignment: .top) {
                mark(e.from, Self.short.string(from: e.fromDay), .leading)
                Spacer()
                mark(e.now, GoalEstimate.dayF.string(from: e.nowDay) == LifeDay.key() ? "Today" : Self.short.string(from: e.nowDay), .center)
                Spacer()
                mark(e.goal, e.by.map { Self.short.string(from: $0) } ?? "Now", .trailing)
            }
            if !e.reached {
                Text(e.paceLine + (e.real ? "" : ". Weigh in a few mornings a week and this follows your real pace."))
                    .font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
        }
        .padding(16)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(Color(uiColor: .secondarySystemBackground)))
        .accessibilityElement(children: .combine)
    }

    private func mark(_ kg: Double, _ when: String, _ a: HorizontalAlignment) -> some View {
        VStack(alignment: a, spacing: 2) {
            Text("\(Fmt.n(kg, 1)) kg").font(.subheadline.weight(.semibold)).monospacedDigit()
            Text(when).font(.caption).foregroundStyle(.secondary)
        }
    }
}

struct TickBar: View {
    let part: Double
    let lit: Color

    var body: some View {
        Canvas { ctx, size in
            let gap: CGFloat = 4, w: CGFloat = 2.4
            let n = max(1, Int((size.width + gap) / (w + gap)))
            let on = Int((Double(n) * min(1, max(0, part))).rounded())
            for i in 0..<n {
                let x = CGFloat(i) * (w + gap)
                let r = CGRect(x: x, y: 0, width: w, height: size.height)
                ctx.fill(Path(roundedRect: r, cornerRadius: w / 2), with: .color(i < on ? lit : Color.primary.opacity(0.12)))
            }
        }
    }
}
