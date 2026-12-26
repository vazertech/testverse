import SwiftUI

extension YearGoal {
    var icon: String {
        if !many { return "flag.fill" }
        switch source {
        case "": return "calendar.badge.plus"
        case "gym": return "dumbbell.fill"
        case "up": return "sun.max.fill"
        case "bed": return "moon.stars.fill"
        default:
            if source.hasPrefix("work:") { return "briefcase.fill" }
            return V2HealthGoal.allCases.first { source == "track:" + $0.rawValue }?.icon ?? "repeat"
        }
    }
}

struct V2GoalLine: View {
    let day: String
    var yearly = false
    let tap: () -> Void
    @ObservedObject private var store = YearStore.shared

    var body: some View {
        let aim = YearRule.aim(store.aims, day, yearly: yearly)
        return Button { V2.haptic(); tap() } label: {
            HStack(spacing: 8) {
                Image(systemName: "target").font(.system(size: 15, weight: .semibold))
                Text(aim.text).font(.system(size: 16, weight: .semibold)).kerning(-0.1).lineLimit(1).minimumScaleFactor(0.8)
                Spacer(minLength: 8)
                Text(aim.word).font(.system(size: 14.5)).monospacedDigit().opacity(0.65).fixedSize()
            }
            .frame(minHeight: 36)
            .contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("Your goal for \(aim.word)")
        .accessibilityValue(aim.text)
        .accessibilityHint("Change it")
        .accessibilityAddTraits(.isButton)
    }
}

struct V2YearTiles: View {
    let goals: [YearGoal]
    @Binding var pick: String?
    let add: () -> Void
    @ObservedObject private var store = YearStore.shared

    var body: some View {
        ScrollViewReader { roll in
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 0) {
                    ForEach(Array(goals.enumerated()), id: \.element.id) { i, g in tile(g, i).id(g.id) }
                    Button { V2.haptic(); add() } label: {
                        VStack(spacing: 8) {
                            Image(systemName: "plus").font(.system(size: 19, weight: .semibold))
                            Text("Add").font(.system(size: 15, weight: .medium))
                        }
                        .frame(width: 92, height: 122)
                        .background(goals.count % 2 == 0 ? Skin.soft : Skin.soft2)
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("Add a resolution")
                }
            }
            .onAppear { if let pick { roll.scrollTo(pick, anchor: .leading) } }
        }
    }

    private func tile(_ g: YearGoal, _ i: Int) -> some View {
        let s = store.state(g), on = pick == g.id
        let ink = on ? Skin.page : Skin.ink, quiet = on ? Skin.page.opacity(0.75) : Skin.mut
        return Button {
            V2.haptic()
            withAnimation(.snappy(duration: 0.2)) { pick = on ? nil : g.id }
        } label: {
            VStack(alignment: .leading, spacing: 0) {
                Text(g.text).font(.system(size: 15.5, weight: .medium)).lineLimit(2).multilineTextAlignment(.leading)
                Spacer(minLength: 4)
                HStack(alignment: .firstTextBaseline, spacing: 5) {
                    Text(s.value).font(.system(size: g.many ? 26 : 21, weight: .semibold)).kerning(-0.6).monospacedDigit().layoutPriority(1)
                    if !s.unit.isEmpty { Text(s.unit).font(.system(size: 14.5, weight: .medium)).monospacedDigit().foregroundStyle(quiet) }
                }
                .lineLimit(1).minimumScaleFactor(0.7)
                V2Meter(s.part, on: ink, off: ink.opacity(0.18), height: 4).padding(.top, 8)
            }
            .foregroundStyle(ink)
            .padding(.leading, i == 0 ? V2.side : 16)
            .padding(.trailing, 14)
            .padding(.vertical, 14)
            .frame(width: i == 0 ? 164 : 156, height: 122, alignment: .topLeading)
            .background(on ? Skin.ink : i % 2 == 0 ? Skin.soft : Skin.soft2)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel(g.text)
        .accessibilityValue([s.value + " " + s.unit, s.line].joined(separator: ", "))
        .accessibilityAddTraits(on ? .isSelected : [])
    }
}

struct V2YearPicked: View {
    let goal: YearGoal
    let edit: () -> Void
    @ObservedObject private var store = YearStore.shared

    private var line: String {
        let s = store.state(goal)
        return [s.line.isEmpty ? "" : s.line + ".", YearStore.says(goal)].filter { !$0.isEmpty }.joined(separator: " ")
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            VStack(alignment: .leading, spacing: 3) {
                Text(goal.text).font(.system(size: 17, weight: .semibold))
                Text(line).font(.system(size: 15)).foregroundStyle(Skin.mut)
            }
            .fixedSize(horizontal: false, vertical: true)
            V2Button("Edit", .gray, action: edit)
        }
        .padding(.horizontal, V2.side)
        .padding(.top, 16)
        .padding(.bottom, 10)
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

struct V2YearSection: View {
    let open: (V2Days.Ask) -> Void
    @ObservedObject private var store = YearStore.shared

    private static let most = 4

    var body: some View {
        let today = RTime.today(), y = Int(today.prefix(4)) ?? 2026
        let mine = store.of(y), next = store.of(y + 1)
        let live = mine.filter { !store.state($0).met }
        let shown = Array(live.prefix(Self.most))
        let ends = today.dropFirst(5).prefix(2) == "12"
        return V2Section("Your year", link: "Open", go: { open(V2Days.Ask()) }) {
            V2Row(String(y), sub: Self.gone(y, today, mine), lead: .icon("calendar"), last: shown.isEmpty && !ends && !mine.isEmpty,
                  action: { open(V2Days.Ask()) })
            ForEach(Array(shown.enumerated()), id: \.element.id) { i, g in
                row(g, last: i == shown.count - 1 && !ends)
            }
            if ends {
                V2Row("Plan \(String(y + 1))", sub: next.isEmpty ? "What do you want from it?" : Self.count(next.count) + " ready",
                      lead: .icon(next.isEmpty ? "plus" : "flag.fill"), last: true,
                      action: { open(V2Days.Ask(day: "\(y + 1)-01-01", add: next.isEmpty && mine.isEmpty)) })
            } else if mine.isEmpty {
                V2Row("Add a resolution", sub: "What do you want from \(String(y))?", lead: .icon("plus"), last: true,
                      action: { open(V2Days.Ask(add: true)) })
            }
        }
        .onAppear { store.count() }
    }

    private func row(_ g: YearGoal, last: Bool) -> some View {
        let s = store.state(g)
        return V2Row(g.text, sub: g.many ? s.line : "\(s.value), \(RoutineStore.low(s.line))", lead: .icon(g.icon), last: last,
                     action: { open(V2Days.Ask(goal: g.id)) }) {
            V2Go(value: g.many && !g.source.isEmpty ? s.value + " " + s.unit : "")
        }
    }

    static func count(_ n: Int) -> String { n == 1 ? "1 resolution" : "\(n) resolutions" }

    static func gone(_ y: Int, _ today: String, _ mine: [YearGoal]) -> String {
        let all = YearRule.apart("\(y)-01-01", "\(y + 1)-01-01"), n = YearRule.apart("\(y)-01-01", today)
        let days = "\(n) of \(all) days passed"
        let met = mine.filter { YearStore.shared.state($0).met }.count
        return mine.isEmpty ? days : days + ", \(met) of \(mine.count) done"
    }
}
