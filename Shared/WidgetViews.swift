import Charts
import SwiftUI
import WidgetKit

enum RingKind: String, CaseIterable {
    case screen, work, diet, messages
    case slack

    static let today: [RingKind] = [.screen, .work, .slack, .messages]
}

struct MooEntry: TimelineEntry {
    let date: Date
    let board: Board
    let linked: Bool
    var accent: Color = Accent.current.color
    var game: GameBoard? = GameBoard.saved()
    var ring: RingKind = .screen
    var glance: PulseGlance? = PulseKey.ready ? PulseGlance.saved() : nil
    var messages: Int { glance?.unread ?? 0 }
    var slack: SlackGlance? = SlackGlance.saved()
    var slackCount: Int { slack.map { $0.on ? $0.unread : 0 } ?? 0 }
}

extension Board {
    static var sample: Board {
        var b = Board()
        b.day = Board.dayF.string(from: Date())
        b.at = Date()
        b.pcOn = true
        b.pc = 9_660
        b.laptop = 1_860
        b.busy = 7_200
        b.tasksOpen = 4
        b.tasksDone = 2
        b.tasks = [Line(title: "Review the release", detail: "Today", count: 0), Line(title: "Call the bank", detail: "To-do", count: 0)]
        b.unread = 2
        b.chats = [Line(title: "Moo", detail: "Khana kha liya?", count: 2)]
        b.hours = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 34, 52, 41, 28, 55, 47, 38, 21, 0, 0, 0, 0, 0, 0]
        b.apps = [Line(title: "Code", detail: "1h 25m", count: 5_100), Line(title: "Chrome", detail: "55m", count: 3_300),
                  Line(title: "Figma", detail: "32m", count: 1_920), Line(title: "Slack", detail: "14m", count: 840)]
        var t = Todo()
        t.today = [.init(title: "Ship the widget", due: nil, done: true), .init(title: "Review the release", due: nil),
                   .init(title: "Reply to the team", due: nil, done: true), .init(title: "Plan tomorrow", due: nil)]
        t.todos = [.init(title: "Call the bank", due: Board.dayF.string(from: Date())), .init(title: "Renew the domain", due: nil)]
        t.todosOpen = 2
        t.posted = true
        t.due = "11:00"
        t.at = Date()
        b.todo = t
        var d = Diet()
        d.day = b.day
        d.kcal = 1_340; d.protein = 82; d.carbs = 150; d.fat = 44; d.meals = 2; d.water = 1.5
        d.kcalGoal = 2_100; d.proteinGoal = 120; d.waterGoal = 3
        d.at = Date()
        b.diet = d
        var w = Work()
        w.open = 7; w.progress = 2; w.review = 1; w.top = "Fix the login page"; w.at = Date()
        b.work = w
        return b
    }
}

private func clock(_ d: Date?) -> String {
    guard let d else { return "never" }
    let f = DateFormatter()
    f.dateFormat = Calendar.current.isDateInToday(d) ? "HH:mm" : "d MMM HH:mm"
    return f.string(from: d)
}

private func upper(_ s: String) -> String { s.prefix(1).uppercased() + s.dropFirst() }

private func route(_ path: String) -> URL { URL(string: "mooapp://" + path) ?? URL(fileURLWithPath: "/") }

private let blue = Color(red: 0.039, green: 0.518, blue: 1)

enum Calm {
    private static let all: [(color: Color, near: [Accent])] = [
        (Color(red: 0.37, green: 0.36, blue: 0.84), [.blue, .purple]),
        (Color(red: 0.96, green: 0.69, blue: 0.22), [.orange]),
        (Color(red: 0.30, green: 0.69, blue: 0.93), [.blue, .teal]),
        (Color(red: 0.95, green: 0.48, blue: 0.45), [.pink, .orange]),
        (Color(red: 0.33, green: 0.78, blue: 0.62), [.green, .teal])
    ]

    static let other = Color.primary.opacity(0.2)
    static let track = Color.primary.opacity(0.08)

    static func colors(for accent: Color) -> [Color] {
        let his = Accent.allCases.first { $0.color == accent }
        let rest = all.filter { p in his.map { !p.near.contains($0) } ?? true }.map { $0.color }
        return [accent] + rest
    }
}

struct RingPart {
    var value: Double
    var color: Color
}

private struct RingArc {
    var from: CGFloat
    var to: CGFloat
    var color: Color
}

private func ringArcs(_ parts: [RingPart], total: Double) -> [RingArc] {
    let live = parts.filter { $0.value.isFinite && $0.value > 0 }
    let sum = live.reduce(0) { $0 + $1.value }
    let full = max(total.isFinite ? total : 0, sum)
    guard full > 0 else { return [] }
    let gap = live.count > 1 ? 0.014 : 0
    var at = 0.0
    var out: [RingArc] = []
    for p in live {
        let end = at + p.value / full
        let a = at + gap / 2, b = min(end, 1) - gap / 2
        if b > a { out.append(RingArc(from: CGFloat(a), to: CGFloat(b), color: p.color)) }
        at = end
    }
    return out
}

struct Donut<Center: View>: View {
    let parts: [RingPart]
    var total: Double = 0
    var line: CGFloat = 8
    @ViewBuilder var center: () -> Center

    var body: some View {
        let arcs = ringArcs(parts, total: total)
        let cap: CGLineCap = arcs.count == 1 ? .round : .butt
        ZStack {
            Circle().stroke(Calm.track, lineWidth: line)
            ForEach(Array(arcs.enumerated()), id: \.offset) { a in
                Circle().trim(from: a.element.from, to: a.element.to)
                    .stroke(a.element.color, style: StrokeStyle(lineWidth: line, lineCap: cap))
                    .rotationEffect(.degrees(-90))
            }
            center().padding(line / 2 + 4)
        }
        .padding(line / 2)
        .aspectRatio(1, contentMode: .fit)
    }
}

struct RingFace {
    struct Key: Hashable {
        var name: String
        var value: String
        var color: Color
    }

    var kind: RingKind
    var title: String
    var icon: String
    var value = "–"
    var note = ""
    var short = ""
    var parts: [RingPart] = []
    var total: Double = 0
    var keys: [Key] = []
    var opens: String

    var link: URL { route(opens) }
}

extension MooEntry {
    var isToday: Bool { board.day == Board.dayF.string(from: date) }

    var problem: String? {
        let b = board
        if !linked { return "Open Moo once to link the widget" }
        if b.isEmpty { return b.why.isEmpty ? "Open Moo once" : upper(b.why) }
        if let at = b.at, !b.why.isEmpty || date.timeIntervalSince(at) > 1800 {
            return "Her PC last answered \(Board.ago(at, now: date))"
        }
        return nil
    }

    func face(_ kind: RingKind) -> RingFace {
        switch kind {
        case .screen: return screenFace
        case .work: return workFace
        case .diet: return dietFace
        case .messages: return messagesFace
        case .slack: return slackFace
        }
    }

    private func slices(_ f: inout RingFace, _ from: [String: Int], _ n: Int) {
        let c = Calm.colors(for: accent)
        let list = from.filter { $0.value > 0 }.sorted { $0.value == $1.value ? $0.key < $1.key : $0.value > $1.value }
        guard !list.isEmpty else {
            f.parts = [RingPart(value: Double(n), color: accent)]
            return
        }
        var sum = 0
        for (i, w) in list.prefix(4).enumerated() {
            let col = c[min(i, c.count - 1)]
            f.parts.append(RingPart(value: Double(w.value), color: col))
            f.keys.append(.init(name: w.key, value: "\(w.value)", color: col))
            sum += w.value
        }
        if n > sum {
            f.parts.append(RingPart(value: Double(n - sum), color: Calm.other))
            f.keys.append(.init(name: "Others", value: "\(n - sum)", color: Calm.other))
        }
    }

    private var slackFace: RingFace {
        var f = RingFace(kind: .slack, title: "Slack", icon: "number", opens: "chats/slack")
        guard let g = slack, g.on else {
            f.note = "Add Slack in Setup"
            f.short = "No Slack"
            return f
        }
        let n = g.unread
        f.value = "\(n)"
        f.note = n == 0 ? "All caught up" : n == 1 ? "1 unread message" : "\(n) unread messages"
        f.short = n == 0 ? "All read" : "\(n) unread"
        guard n > 0 else { return f }
        slices(&f, g.from ?? [:], n)
        return f
    }

    private var screenFace: RingFace {
        let b = board, c = Calm.colors(for: accent)
        var f = RingFace(kind: .screen, title: "Screen time", icon: "desktopcomputer", opens: "pc/day")
        guard !b.isEmpty, isToday else {
            f.note = "Nothing from today yet"
            f.short = "Nothing yet"
            return f
        }
        f.value = Board.span(b.screen)
        f.short = b.busy > 0 ? "\(Board.span(b.busy)) busy" : "today"
        if b.laptop > 0 {
            f.note = "PC \(Board.span(b.pc)) · Laptop \(Board.span(b.laptop))"
        } else if let a = b.first, let z = b.last {
            f.note = "\(a) – \(z)"
        } else {
            f.note = "on her PC"
        }
        guard b.screen > 0 else { return f }
        let apps = b.apps.filter { $0.count > 0 }.prefix(4)
        if !apps.isEmpty {
            var sum = 0.0
            for (i, a) in apps.enumerated() {
                let col = c[min(i, c.count - 1)]
                f.parts.append(RingPart(value: Double(a.count), color: col))
                f.keys.append(.init(name: a.title, value: Board.span(Double(a.count)), color: col))
                sum += Double(a.count)
            }
            let rest = b.screen - sum
            if rest >= 60 {
                f.parts.append(RingPart(value: rest, color: Calm.other))
                f.keys.append(.init(name: "Other", value: Board.span(rest), color: Calm.other))
            }
        } else if b.laptop > 0 && b.pc > 0 {
            f.parts = [RingPart(value: b.pc, color: c[0]), RingPart(value: b.laptop, color: c[min(1, c.count - 1)])]
            f.keys = [.init(name: "PC", value: Board.span(b.pc), color: c[0]),
                      .init(name: "Laptop", value: Board.span(b.laptop), color: c[min(1, c.count - 1)])]
        } else {
            f.parts = [RingPart(value: b.screen, color: c[0])]
        }
        return f
    }

    private var workFace: RingFace {
        let b = board
        var f = RingFace(kind: .work, title: "Work done", icon: "checkmark.circle", opens: "updates")
        var done = 0, all = 0
        if let t = b.todo {
            if t.today.isEmpty {
                all = t.todosOpen
                f.note = all == 0 ? "Nothing open" : all == 1 ? "1 to-do open" : "\(all) to-dos open"
                f.short = all == 0 ? "Nothing open" : "\(all) open"
            } else {
                done = t.todayDone
                all = t.today.count
                f.note = "\(done) of \(all) done today"
                f.short = "\(done) of \(all) done"
            }
        } else if b.tasksOpen + b.tasksDone > 0 {
            done = b.tasksDone
            all = b.tasksOpen + b.tasksDone
            f.note = "\(done) of \(all) done"
            f.short = f.note
        } else {
            f.note = PulseKey.ready ? "Open Moo once" : "Add your Pulse key in Setup"
            f.short = PulseKey.ready ? "Open Moo once" : "No Pulse key"
            return f
        }
        guard all > 0 else { return f }
        f.value = "\(Int((Double(done) / Double(all) * 100).rounded()))%"
        f.parts = [RingPart(value: Double(done), color: accent)]
        f.total = Double(all)
        f.keys = [.init(name: "Done", value: "\(done)", color: accent),
                  .init(name: "Open", value: "\(all - done)", color: Calm.other)]
        return f
    }

    private var messagesFace: RingFace {
        var f = RingFace(kind: .messages, title: "Messages", icon: "bubble.left.and.bubble.right", opens: "pulse/mentions")
        guard PulseKey.ready else {
            f.note = "Add your Pulse key in Setup"
            f.short = "No Pulse key"
            return f
        }
        guard let g = glance else {
            f.note = "Open Pulse in Moo once"
            f.short = "Open Pulse once"
            return f
        }
        let n = g.unread
        f.value = "\(n)"
        f.note = n == 0 ? "All caught up" : n == 1 ? "1 active message" : "\(n) active messages"
        f.short = n == 0 ? "All read" : "\(n) active"
        guard n > 0 else { return f }
        slices(&f, g.from ?? [:], n)
        return f
    }

    private var dietFace: RingFace {
        let c = Calm.colors(for: accent)
        var f = RingFace(kind: .diet, title: "Diet", icon: "fork.knife", opens: "health")
        guard let d = board.diet, d.day == Board.dayF.string(from: date) else {
            f.note = board.isEmpty ? "Open Moo once" : "Nothing from today yet"
            f.short = "Nothing yet"
            return f
        }
        let kcal = max(0, d.kcal ?? 0)
        let grams: [(String, Double?, Double)] = [("Protein", d.protein, 4), ("Carbs", d.carbs, 4), ("Fat", d.fat, 9)]
        let known = grams.reduce(0.0) { $0 + max(0, $1.1 ?? 0) * $1.2 }
        f.value = kcal > 0 ? Int(kcal).formatted() : d.meals > 0 ? "?" : "0"
        if let g = d.kcalGoal, g > 0 {
            f.total = g
            f.note = "of \(Int(g).formatted()) kcal"
        } else {
            f.note = "kcal today"
        }
        if d.meals == 0 && kcal == 0 { f.note = "No food logged yet" }
        f.short = d.meals == 0 && kcal == 0 ? "Nothing logged" : f.note
        if known > 0 {
            let fit = kcal > 0 ? kcal / known : 1
            for (i, g) in grams.enumerated() {
                let v = max(0, g.1 ?? 0)
                let col = c[min(i, c.count - 1)]
                f.parts.append(RingPart(value: v * g.2 * fit, color: col))
                var text = "\(Int(v.rounded())) g"
                if i == 0, let goal = d.proteinGoal, goal > 0 { text = "\(Int(v.rounded()))/\(Int(goal.rounded())) g" }
                f.keys.append(.init(name: g.0, value: text, color: col))
            }
        } else if kcal > 0 {
            f.parts = [RingPart(value: kcal, color: c[0])]
        }
        return f
    }
}

private struct RingView: View {
    let face: RingFace
    var line: CGFloat = 8
    var size: CGFloat = 15

    var body: some View {
        Donut(parts: face.parts, total: face.total, line: line) {
            Text(face.value).font(.system(size: size, weight: .bold)).monospacedDigit()
                .foregroundStyle(Color.primary).lineLimit(1).minimumScaleFactor(0.5)
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("\(face.title) \(face.value)")
    }
}

private struct CardHead: View {
    let icon: String
    let title: String
    let accent: Color

    var body: some View {
        HStack(spacing: 5) {
            Image(systemName: icon).font(.system(size: 11, weight: .semibold)).foregroundStyle(accent)
            Text(title).font(.system(size: 13, weight: .semibold)).foregroundStyle(Color.primary).lineLimit(1)
        }
    }
}

private struct ProblemLine: View {
    let text: String?

    var body: some View {
        if let text {
            Text(text).font(.system(size: 10.5, weight: .medium)).foregroundStyle(Color.orange)
                .lineLimit(1).minimumScaleFactor(0.7)
        }
    }
}

struct RingCard: View {
    let entry: MooEntry
    let kind: RingKind

    var body: some View {
        let f = entry.face(kind)
        let bad = kind == .work || kind == .messages ? nil : entry.problem
        VStack(alignment: .leading, spacing: 6) {
            CardHead(icon: f.icon, title: f.title, accent: entry.accent)
            RingView(face: f, line: 10, size: 20).frame(maxWidth: .infinity, maxHeight: .infinity)
            Text(bad ?? f.note).font(.system(size: 11, weight: .medium))
                .foregroundStyle(bad == nil ? Color.secondary : Color.orange)
                .lineLimit(1).minimumScaleFactor(0.7).frame(maxWidth: .infinity)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .widgetURL(f.link)
    }
}

private struct RingColumn: View {
    let face: RingFace
    var ring: CGFloat?
    var note = true

    var body: some View {
        VStack(spacing: 5) {
            if let ring {
                RingView(face: face, line: 6.5, size: 12.5).frame(width: ring, height: ring)
            } else {
                RingView(face: face, line: 7.5, size: 13.5)
            }
            VStack(spacing: 0) {
                Text(face.title).font(.system(size: 12, weight: .semibold)).foregroundStyle(Color.primary).lineLimit(1)
                    .minimumScaleFactor(0.8)
                if note {
                    Text(face.short).font(.system(size: 10.5)).foregroundStyle(Color.secondary)
                        .lineLimit(1).minimumScaleFactor(0.75)
                }
            }
        }
        .frame(maxWidth: .infinity)
    }
}

private func dueChip(_ iso: String?) -> (text: String, tint: Color)? {
    guard let iso, let d = Board.dayF.date(from: iso) else { return nil }
    let now = Board.dayF.string(from: Date())
    if iso < now { return (Board.shortDay.string(from: d), .red) }
    if iso == now { return ("Today", .orange) }
    if Calendar.current.isDateInTomorrow(d) { return ("Tomorrow", blue) }
    return (Board.shortDay.string(from: d), .secondary)
}

private struct TodoRow: View {
    let item: Board.Todo.Item
    var size: CGFloat = 13
    let accent: Color

    var body: some View {
        HStack(spacing: 6) {
            Image(systemName: item.done ? "checkmark.circle.fill" : "circle")
                .font(.system(size: size, weight: .medium))
                .foregroundStyle(item.done ? accent : Color.secondary.opacity(0.7))
            Text(item.title).font(.system(size: size)).strikethrough(item.done)
                .foregroundStyle(item.done ? Color.secondary : Color.primary).lineLimit(1)
            Spacer(minLength: 4)
            if let d = dueChip(item.due) {
                Text(d.text).font(.system(size: size - 3, weight: .semibold)).foregroundStyle(d.tint)
                    .padding(.horizontal, 6).padding(.vertical, 2)
                    .background(Capsule().fill(d.tint.opacity(0.13)))
            }
        }
    }
}

private struct AddTodo: View {
    let accent: Color
    var size: CGFloat = 20

    var body: some View {
        Link(destination: route("todo/new")) {
            Image(systemName: "plus.circle.fill").font(.system(size: size, weight: .semibold)).foregroundStyle(accent)
        }
        .accessibilityLabel("New to-do")
    }
}

struct StatsView: View {
    let entry: MooEntry
    var family: WidgetFamily = .systemMedium

    private var b: Board { entry.board }
    private var accent: Color { entry.accent }
    private var screen: String { b.isEmpty || !entry.isToday ? "–" : Board.span(b.screen) }
    private var tasksLine: String { b.tasksOpen == 0 ? "No tasks open" : b.tasksOpen == 1 ? "1 task open" : "\(b.tasksOpen) tasks open" }
    private var open: [Board.Todo.Item] { (b.todo?.today.filter { !$0.done } ?? []) + (b.todo?.todos ?? []) }

    var body: some View {
        switch family {
        case .accessoryInline:
            Label("\(b.tasksOpen) open · \(screen) today", systemImage: "checklist")
                .widgetURL(route("todo/new"))
        case .accessoryCircular:
            circular
        case .accessoryRectangular:
            rectangular
        case .systemMedium:
            medium
        case .systemLarge:
            ViewThatFits(in: .vertical) {
                large(rows: 4)
                large(rows: 3)
                large(rows: 2)
                large(rows: 1)
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
        default:
            RingCard(entry: entry, kind: .screen)
        }
    }

    private var rectangular: some View {
        let p = entry.messages, s = entry.slackCount
        let hasS = entry.slack?.on == true, hasP = PulseKey.ready
        let parts = (hasS ? ["\(s) Slack"] : []) + (hasP || !hasS ? ["\(p) Pulse"] : [])
        let title = p + s == 0 ? "No new messages" : parts.joined(separator: " · ")
        return VStack(alignment: .leading, spacing: 3) {
            Text(title).font(.headline).lineLimit(1).minimumScaleFactor(0.8)
                .widgetAccentable()
                .accessibilityLabel(p + s == 0 ? "No new messages" : "\(s) Slack and \(p) Pulse messages")
            HStack(spacing: 4) {
                Image(systemName: "checklist").font(.system(size: 11, weight: .semibold))
                Text(workLine).font(.subheadline).lineLimit(1).minimumScaleFactor(0.8)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .widgetURL(route(p == 0 && s > 0 ? "chats/slack" : "pulse/mentions"))
    }

    private var workLine: String {
        guard let w = b.work else { return PulseKey.ready ? "Work items: open Moo once" : "No Pulse key" }
        let n = w.open == 0 ? "No work items open" : w.open == 1 ? "1 work item open" : "\(w.open) work items open"
        return w.progress > 0 ? n + " · \(w.progress) in progress" : n
    }

    private var circular: some View {
        let w = b.work
        let parts: [RingPart] = w.map { [RingPart(value: Double($0.progress), color: Color.primary),
                                         RingPart(value: Double($0.review), color: Color.primary.opacity(0.6)),
                                         RingPart(value: Double($0.other), color: Color.primary.opacity(0.32))] } ?? []
        return Donut(parts: parts, total: Double(w?.open ?? 0), line: 5) {
            VStack(spacing: -2) {
                Text(w.map { "\($0.open)" } ?? "–").font(.system(size: 19, weight: .semibold)).monospacedDigit()
                    .lineLimit(1).minimumScaleFactor(0.6)
                Text("open").font(.system(size: 8.5, weight: .medium)).foregroundStyle(.secondary)
            }
        }
        .widgetAccentable()
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(w.map { "\($0.open) work items open, \($0.progress) in progress, \($0.review) in review" } ?? "Work items")
        .widgetURL(route("pulse/work"))
    }

    private var head: some View {
        HStack(spacing: 6) {
            Text("Today").font(.system(size: 14, weight: .bold)).foregroundStyle(Color.primary)
            if let p = entry.problem {
                Spacer(minLength: 4)
                ProblemLine(text: p)
            } else {
                Text(Self.dayF.string(from: entry.date)).font(.system(size: 12, weight: .medium)).foregroundStyle(Color.secondary)
                Spacer(minLength: 4)
                if let on = b.pcOn { Circle().fill(on ? accent : Color.secondary.opacity(0.5)).frame(width: 6, height: 6) }
                Text(clock(b.at)).font(.system(size: 11, weight: .medium)).monospacedDigit().foregroundStyle(Color.secondary)
            }
        }
        .lineLimit(1)
    }

    private static let dayF: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "EEE d MMM"
        return f
    }()

    private var medium: some View {
        VStack(spacing: 8) {
            head
            HStack(alignment: .top, spacing: 10) {
                ForEach(RingKind.today, id: \.self) { k in column(entry.face(k)) }
            }
            .frame(maxHeight: .infinity)
        }
    }

    private func large(rows: Int) -> some View {
        let s = entry.face(.screen)
        return VStack(alignment: .leading, spacing: 8) {
            head
            HStack(alignment: .top, spacing: 10) {
                ForEach(RingKind.today, id: \.self) { k in column(entry.face(k), ring: 46, note: false) }
            }
            Link(destination: s.link) {
                VStack(alignment: .leading, spacing: 4) {
                    section("Screen time", s.note)
                    if hasChart { chart(height: 34) }
                    keys(s.keys)
                }
            }
            if let g = entry.glance, entry.messages > 0 {
                Link(destination: route("pulse/mentions")) {
                    VStack(alignment: .leading, spacing: 3) {
                        section("Pulse messages", entry.messages == 1 ? "1 active" : "\(entry.messages) active")
                        HStack(spacing: 6) {
                            Image(systemName: "bubble.left.fill").font(.system(size: 10, weight: .semibold)).foregroundStyle(accent)
                            Text(verbatim: g.who + ": " + g.text).font(.system(size: 12)).foregroundStyle(Color.primary).lineLimit(1)
                        }
                    }
                }
            }
            VStack(alignment: .leading, spacing: 4) {
                HStack(spacing: 6) {
                    section("To-do", b.todo.map { $0.todosOpen + $0.todayOpen == 0 ? "nothing open" : "\($0.todosOpen + $0.todayOpen) open" } ?? "")
                    AddTodo(accent: accent, size: 17)
                }
                Link(destination: route("updates")) {
                    VStack(alignment: .leading, spacing: 4) {
                        if open.isEmpty {
                            Text(entry.face(.work).note).font(.system(size: 12)).foregroundStyle(Color.secondary)
                                .frame(maxWidth: .infinity, alignment: .leading)
                        }
                        ForEach(Array(open.prefix(rows).enumerated()), id: \.offset) { TodoRow(item: $0.element, size: 12.5, accent: accent) }
                    }
                }
            }
            Link(destination: route("health")) { food }
        }
    }

    private func column(_ f: RingFace, ring: CGFloat? = nil, note: Bool = true) -> some View {
        Link(destination: f.link) { RingColumn(face: f, ring: ring, note: note) }
    }

    private func section(_ title: String, _ detail: String) -> some View {
        HStack(spacing: 6) {
            Text(title).font(.system(size: 12, weight: .semibold)).foregroundStyle(Color.primary)
            Spacer(minLength: 4)
            Text(detail).font(.system(size: 10.5)).monospacedDigit().foregroundStyle(Color.secondary)
        }
        .lineLimit(1)
    }

    @ViewBuilder private func keys(_ ks: [RingFace.Key]) -> some View {
        if !ks.isEmpty {
            let lines = stride(from: 0, to: ks.count, by: 3).map { Array(ks[$0..<min($0 + 3, ks.count)]) }
            VStack(alignment: .leading, spacing: 3) {
                ForEach(Array(lines.enumerated()), id: \.offset) { line in
                    HStack(spacing: 8) {
                        ForEach(Array(line.element.enumerated()), id: \.offset) { k in
                            HStack(spacing: 4) {
                                Circle().fill(k.element.color).frame(width: 6, height: 6)
                                Text(k.element.name).foregroundStyle(Color.primary).lineLimit(1)
                                Text(k.element.value).monospacedDigit().foregroundStyle(Color.secondary).lineLimit(1).fixedSize()
                            }
                            .frame(maxWidth: .infinity, alignment: .leading)
                        }
                        if line.element.count < 3 {
                            ForEach(0..<(3 - line.element.count), id: \.self) { _ in Color.clear.frame(maxWidth: .infinity, maxHeight: 1) }
                        }
                    }
                }
            }
            .font(.system(size: 10.5))
        }
    }

    private var food: some View {
        let f = entry.face(.diet)
        let d = b.diet.flatMap { $0.day == Board.dayF.string(from: entry.date) ? $0 : nil }
        let kcal = max(0, d?.kcal ?? 0)
        func bar(_ k: RingFace.Key, _ grams: Double?, _ perGram: Double, goal: Double?) -> some View {
            let g = max(0, grams ?? 0)
            let part = goal.map { $0 > 0 ? g / $0 : 0 } ?? (kcal > 0 ? g * perGram / kcal : 0)
            return VStack(alignment: .leading, spacing: 3) {
                HStack(spacing: 3) {
                    Text(k.name).font(.system(size: 10.5, weight: .medium)).foregroundStyle(Color.primary)
                    Spacer(minLength: 2)
                    Text(k.value).font(.system(size: 10.5)).monospacedDigit().foregroundStyle(Color.secondary)
                }
                .lineLimit(1)
                DotBar(value: part, lit: k.color, dim: Calm.track).frame(height: 4)
            }
            .frame(maxWidth: .infinity)
        }
        return Group {
            if let d, f.keys.count == 3 {
                HStack(spacing: 10) {
                    bar(f.keys[0], d.protein, 4, goal: d.proteinGoal)
                    bar(f.keys[1], d.carbs, 4, goal: nil)
                    bar(f.keys[2], d.fat, 9, goal: nil)
                }
            }
        }
    }

    private var hasChart: Bool { entry.isToday && b.hours.count == 24 && b.screen > 0 }

    private func chart(height: CGFloat) -> some View {
        Chart {
            ForEach(Array(b.hours.enumerated()), id: \.offset) { p in
                BarMark(x: .value("Hour", p.offset), y: .value("Minutes", min(p.element, 60)), width: .ratio(0.7))
                    .foregroundStyle(p.element >= 50 ? accent : accent.opacity(0.45))
                    .cornerRadius(2)
            }
        }
        .chartXAxis {
            AxisMarks(values: [0, 6, 12, 18]) { _ in AxisValueLabel().font(.system(size: 9)) }
        }
        .chartYAxis(.hidden)
        .chartXScale(domain: -1...24)
        .chartYScale(domain: 0...60)
        .frame(height: height)
    }
}

struct TodoView: View {
    let entry: MooEntry
    var family: WidgetFamily = .systemMedium

    private var t: Board.Todo? { entry.board.todo }
    private var accent: Color { entry.accent }
    private var open: [Board.Todo.Item] { (t?.today.filter { !$0.done } ?? []) + (t?.todos ?? []) }

    var body: some View {
        switch family {
        case .accessoryInline:
            Text(t.map { $0.today.isEmpty ? "\($0.todosOpen) to-dos open" : "\($0.todayOpen) left today · \($0.todosOpen) to-dos" } ?? "Pulse to-do")
                .widgetURL(route("updates"))
        case .accessoryRectangular:
            VStack(alignment: .leading, spacing: 1) {
                Text(big.map { "\($0.n) \($0.label)" } ?? "Pulse to-do").font(.headline).widgetAccentable()
                ForEach(Array(open.prefix(2).enumerated()), id: \.offset) { Text($0.element.title).font(.caption).lineLimit(1) }
                if let p = line { Text(p).font(.caption2).lineLimit(1) }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .widgetURL(route("updates"))
        case .systemMedium:
            medium.widgetURL(route("updates"))
        case .systemLarge:
            large.widgetURL(route("updates"))
        default:
            small.widgetURL(route("updates"))
        }
    }

    private var big: (n: Int, label: String)? {
        guard let t else { return nil }
        return t.today.isEmpty ? (t.todosOpen, t.todosOpen == 1 ? "to-do open" : "to-dos open") : (t.todayOpen, "left today")
    }

    private var small: some View {
        VStack(alignment: .leading, spacing: 5) {
            CardHead(icon: "checklist", title: "To-do", accent: accent)
            if let t, let g = big {
                HStack(alignment: .firstTextBaseline, spacing: 5) {
                    Text("\(g.n)").font(.system(size: 32, weight: .bold)).monospacedDigit()
                    Text(g.label).font(.system(size: 12, weight: .medium)).foregroundStyle(Color.secondary).lineLimit(1)
                        .minimumScaleFactor(0.8)
                }
                if !t.today.isEmpty {
                    DotBar(value: Double(t.todayDone) / Double(t.today.count), lit: accent, dim: Calm.track).frame(height: 5)
                }
                Spacer(minLength: 0)
                ForEach(Array(open.prefix(2).enumerated()), id: \.offset) { TodoRow(item: $0.element, size: 12, accent: accent) }
                if open.isEmpty { Text("All done").font(.system(size: 12, weight: .semibold)).foregroundStyle(accent) }
            } else {
                Spacer(minLength: 0)
            }
            ProblemLine(text: line)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }

    private var medium: some View {
        HStack(alignment: .top, spacing: 14) {
            Link(destination: route("updates")) {
                VStack(spacing: 6) {
                    RingView(face: entry.face(.work), line: 8, size: 15)
                    if let t { status(t).lineLimit(1) }
                }
                .frame(width: 84)
                .frame(maxHeight: .infinity)
            }
            VStack(alignment: .leading, spacing: 5) {
                HStack(spacing: 6) {
                    Text(open.isEmpty ? "Nothing open" : "Up next").font(.system(size: 13, weight: .semibold))
                    Spacer(minLength: 4)
                    AddTodo(accent: accent)
                }
                Link(destination: route("updates")) {
                    VStack(alignment: .leading, spacing: 5) {
                        ForEach(Array(open.prefix(4).enumerated()), id: \.offset) { TodoRow(item: $0.element, accent: accent) }
                    }
                    .frame(maxWidth: .infinity, alignment: .leading)
                }
                Spacer(minLength: 0)
                ProblemLine(text: line)
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        }
    }

    private var large: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack(spacing: 8) {
                CardHead(icon: "checklist", title: "Today's list", accent: accent)
                if let t { status(t) }
                Spacer(minLength: 4)
                AddTodo(accent: accent)
            }
            Link(destination: route("updates")) {
                VStack(alignment: .leading, spacing: 8) {
                    if let t {
                        if t.today.isEmpty {
                            Text("Nothing on Today's list yet").font(.subheadline).foregroundStyle(Color.secondary)
                        } else {
                            HStack(spacing: 8) {
                                DotBar(value: Double(t.todayDone) / Double(t.today.count), lit: accent, dim: Calm.track).frame(height: 5)
                                Text("\(t.todayDone) of \(t.today.count) done").font(.system(size: 12, weight: .semibold))
                                    .monospacedDigit().foregroundStyle(Color.secondary).fixedSize()
                            }
                            VStack(alignment: .leading, spacing: 5) {
                                ForEach(Array(t.today.prefix(5).enumerated()), id: \.offset) { TodoRow(item: $0.element, accent: accent) }
                                if t.today.count > 5 { more(t.today.count - 5) }
                            }
                        }
                        Rectangle().fill(Calm.track).frame(height: 1).padding(.vertical, 1)
                        HStack(spacing: 6) {
                            Text("To-do").font(.system(size: 13, weight: .semibold)).foregroundStyle(Color.primary)
                            Spacer(minLength: 0)
                            Text(t.todosOpen == 0 ? "none open" : "\(t.todosOpen) open").font(.system(size: 11, weight: .medium))
                                .foregroundStyle(Color.secondary)
                        }
                        VStack(alignment: .leading, spacing: 5) {
                            ForEach(Array(t.todos.prefix(5).enumerated()), id: \.offset) { TodoRow(item: $0.element, accent: accent) }
                            if t.todosOpen > 5 { more(t.todosOpen - 5) }
                        }
                    }
                }
                .frame(maxWidth: .infinity, alignment: .leading)
            }
            Spacer(minLength: 0)
            ProblemLine(text: line)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }

    @ViewBuilder private func status(_ t: Board.Todo) -> some View {
        Group {
            if t.posted {
                Label("Posted", systemImage: "checkmark.circle.fill").foregroundStyle(Color.green)
            } else if t.late {
                Label("Late", systemImage: "exclamationmark.circle.fill").foregroundStyle(Color.red)
            } else if let d = t.due {
                Label("Due \(d)", systemImage: "clock").foregroundStyle(Color.secondary)
            }
        }
        .font(.system(size: 10.5, weight: .semibold))
        .labelStyle(.titleAndIcon)
    }

    private func more(_ n: Int) -> some View {
        Text("+\(n) more").font(.system(size: 11, weight: .medium)).foregroundStyle(Color.secondary).padding(.leading, 19)
    }

    private var line: String? {
        if !entry.linked { return "Open Moo once to link the widget" }
        guard let t else { return PulseKey.ready ? "Open Moo once" : "Add your Pulse key in Moo › Setup" }
        if let at = t.at, entry.date.timeIntervalSince(at) > 3600 { return "Pulse last answered \(Board.ago(at, now: entry.date))" }
        return nil
    }
}

struct DotDigits: View {
    let text: String
    var dot: CGFloat = 3
    var gap: CGFloat = 1.6
    var color: Color = .primary
    var faint: Double = 0.12

    private var height: CGFloat { max(8, 7 * (dot + gap) - gap) }

    var body: some View {
        let size = (height / 0.78).rounded()
        Text(text).font(.system(size: size, weight: size >= 44 ? .semibold : .bold)).monospacedDigit()
            .foregroundStyle(color).lineLimit(1).fixedSize()
            .frame(height: height)
            .accessibilityLabel(text)
    }
}

struct DotBar: View {
    let value: Double
    var count = 16
    var lit: Color
    var dim: Color = Color.primary.opacity(0.12)

    var body: some View {
        let v = value.isFinite ? min(1, max(0, value)) : 0
        GeometryReader { geo in
            ZStack(alignment: .leading) {
                Capsule().fill(dim)
                if v > 0 {
                    Capsule().fill(lit).frame(width: max(geo.size.height, geo.size.width * CGFloat(v)))
                }
            }
        }
        .accessibilityHidden(true)
    }
}

struct GymView: View {
    let entry: MooEntry
    var family: WidgetFamily = .systemMedium

    private var g: GameBoard { entry.game ?? GameBoard() }
    private var has: Bool { entry.game != nil }
    private var pct: Int { Int((g.pct * 100).rounded()) }
    private var acc: Color { entry.accent }
    private var today: String {
        guard has else { return "Open the Gym page once" }
        guard g.isToday else { return "Open Moo for today" }
        if g.session.isEmpty { return "Rest day" }
        return g.sessionDone ? "\(g.session) done" : "\(g.session) today"
    }

    var body: some View {
        Group {
            switch family {
            case .accessoryInline:
                Text("Lv \(g.level) · \(pct)% · \(today)")
            case .accessoryCircular:
                Gauge(value: g.pct) { Text("LV") } currentValueLabel: { Text("\(g.level)") }
                    .gaugeStyle(.accessoryCircularCapacity)
            case .accessoryRectangular:
                VStack(alignment: .leading, spacing: 2) {
                    Text("Moo gym · Lv \(g.level)").font(.headline).widgetAccentable()
                    Text("\(today) · \(g.streak) in a row").font(.caption).lineLimit(1)
                    ProgressView(value: g.pct)
                }
            case .systemSmall:
                small
            default:
                medium
            }
        }
        .widgetURL(route("gym"))
    }

    private var chip: some View {
        Text("Lv \(g.level)").font(.system(size: 11, weight: .bold)).monospacedDigit().foregroundStyle(Color.primary)
            .padding(.horizontal, 8).padding(.vertical, 3.5)
            .background(Capsule().fill(acc.opacity(0.2)))
    }

    private func progress(size: CGFloat) -> some View {
        VStack(alignment: .leading, spacing: 7) {
            HStack(alignment: .firstTextBaseline, spacing: 5) {
                Text("\(pct)%").font(.system(size: size, weight: .bold)).monospacedDigit().lineLimit(1)
                Text("to Lv \(g.level + 1)").font(.system(size: 11.5, weight: .medium)).foregroundStyle(Color.secondary).lineLimit(1)
            }
            DotBar(value: g.pct, lit: acc, dim: Calm.track).frame(height: 6)
        }
    }

    private var small: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack { CardHead(icon: "dumbbell.fill", title: "Gym", accent: acc); Spacer(minLength: 4); chip }
            Spacer(minLength: 6)
            progress(size: 32)
            Spacer(minLength: 6)
            HStack(spacing: 4) {
                Image(systemName: "flame.fill").foregroundStyle(acc)
                Text("\(g.streak)").fontWeight(.bold).monospacedDigit()
                Text(today).foregroundStyle(Color.secondary).lineLimit(1).minimumScaleFactor(0.8)
            }
            .font(.system(size: 11.5, weight: .medium))
        }
    }

    private var medium: some View {
        HStack(alignment: .top, spacing: 14) {
            VStack(alignment: .leading, spacing: 0) {
                HStack { CardHead(icon: "dumbbell.fill", title: "Gym", accent: acc); Spacer(minLength: 4); chip }
                Spacer(minLength: 6)
                progress(size: 34)
                Spacer(minLength: 6)
                Text("\(g.xp) of \(g.need) XP").font(.system(size: 11.5, weight: .medium)).monospacedDigit()
                    .foregroundStyle(Color.secondary)
            }
            Rectangle().fill(Calm.track).frame(width: 1)
            VStack(alignment: .leading, spacing: 7) {
                row("flame.fill", "\(g.streak)", g.streak == 1 ? "session in a row" : "in a row")
                row("calendar", "\(g.weekDone)/\(max(g.weekPlanned, g.weekDone))", "this week")
                row("dumbbell.fill", g.session.isEmpty ? "Rest" : g.session,
                    has && g.isToday ? (g.sessionDone ? "done today" : "today") : "next")
                row("bolt.fill", "+\(has && g.isToday ? g.todayXP : 0)", "XP today")
            }
            .frame(width: 118, alignment: .leading)
        }
    }

    private func row(_ icon: String, _ value: String, _ caption: String) -> some View {
        HStack(spacing: 6) {
            Image(systemName: icon).font(.system(size: 10, weight: .bold)).foregroundStyle(acc).frame(width: 14)
            Text(value).font(.system(size: 14, weight: .bold)).monospacedDigit().lineLimit(1)
            Text(caption).font(.system(size: 10.5)).foregroundStyle(Color.secondary).lineLimit(1).minimumScaleFactor(0.8)
        }
    }
}
