import SwiftUI

struct StoryBar: Hashable {
    var label: String
    var value: Double
    var note = ""
    var hot = false
}

struct StoryRow: Hashable {
    var key: String
    var title: String
    var note = ""
    var hot = false
}

enum StorySlide: Hashable {
    case big(kicker: String, number: String, caption: String, bars: [StoryBar])
    case bars(kicker: String, title: String, bars: [StoryBar])
    case list(kicker: String, title: String, rows: [StoryRow])
}

struct Story {
    let id: String
    let title: String
    let icon: String
    let colors: [Color]
    let slides: [StorySlide]
    let at: Date?
    var look: StoryLook = .night
    var art: PixelShape = .wave
}

struct StoryOpen: Identifiable {
    let stories: [Story]
    let at: Int
    let start: Int
    var prev = false
    var more = false
    var id: String { stories.map(\.id).joined(separator: ",") + "@\(at)" }
}

enum Stories {
    static let all: [(String, String)] = [("work", "My work"), ("review", "Review"), ("projects", "Projects"),
                                          ("team", "Team"), ("ships", "Shipped")]
    static let workAll = 0
    static let workFirst = 1
    static let workReview = 2

    static func mark(_ id: String, _ s: PulseStats) -> String {
        switch id {
        case "work":
            return "\(s.mineTotal)-\(s.mine.filter(\.overdue).count)-\(s.mine.filter { $0.state == "in_review" }.count)"
        case "review": return "\(s.reviewTotal)"
        case "projects": return "\(s.openTotal)"
        case "team": return s.feed.first.map { "\($0.who) \($0.at?.timeIntervalSince1970 ?? 0)" } ?? ""
        default: return s.ships.first.map { "\($0.key) \($0.at?.timeIntervalSince1970 ?? 0)" } ?? ""
        }
    }

    static func make(_ id: String, _ s: PulseStats, _ l: PulseLists?) -> Story {
        switch id {
        case "review":
            return Story(id: id, title: "Review", icon: "eye.fill", colors: [rgb(255, 138, 61), rgb(255, 79, 123)],
                         slides: review(s), at: s.at, look: .paper, art: .eye)
        case "projects":
            return Story(id: id, title: "Projects", icon: "folder.fill", colors: [rgb(19, 181, 200), rgb(47, 123, 255)],
                         slides: projects(s), at: s.at, look: .night, art: .stairs)
        case "team":
            return Story(id: id, title: "Team", icon: "person.2.fill", colors: [rgb(34, 197, 94), rgb(14, 165, 164)],
                         slides: team(s), at: s.at, look: .paper, art: .pair)
        case "ships":
            return Story(id: id, title: "Shipped", icon: "paperplane.fill", colors: [rgb(244, 63, 94), rgb(245, 158, 11)],
                         slides: ships(s), at: s.at, look: .night, art: .arrow)
        default:
            return Story(id: "work", title: "My work", icon: "briefcase.fill", colors: [rgb(79, 107, 255), rgb(154, 91, 255)],
                         slides: work(s, l), at: s.at, look: .volt, art: .wave)
        }
    }

    private static func work(_ s: PulseStats, _ l: PulseLists?) -> [StorySlide] {
        let mine = s.mine
        let doing = mine.filter { $0.state == "in_progress" }.count
        let inReview = mine.filter { $0.state == "in_review" }
        let late = mine.filter(\.overdue).count
        let hot = mine.filter(\.hot).count
        let first = mine.filter { $0.overdue || $0.hot }.sorted(by: rank)
        var out: [StorySlide] = [
            .big(kicker: "Assigned to you", number: String(s.mineTotal),
                 caption: "\(doing) in progress · \(inReview.count) in review · \(late) overdue", bars: byState(mine)),
            .list(kicker: "Needs you first", title: first.isEmpty ? "Nothing overdue or high priority" : "\(late) overdue · \(hot) high priority",
                  rows: first.prefix(6).map { row($0, who: false) }),
            .list(kicker: "In review", title: inReview.isEmpty ? "Nothing of yours waits for review" : "\(inReview.count) of yours wait for review",
                  rows: inReview.prefix(6).map { row($0, who: false) }),
            .bars(kicker: "By project", title: "Where your work is", bars: perProject(mine.map(\.project), s)),
        ]
        if let l, !l.today.isEmpty {
            let rows = l.today.prefix(6).map { StoryRow(key: $0.done ? "DONE" : "", title: $0.text, note: $0.meta) }
            out.append(.list(kicker: "Today's List", title: "\(l.todayOpen) of \(l.today.count) left · \(l.status)", rows: Array(rows)))
        }
        return out
    }

    private static func review(_ s: PulseStats) -> [StorySlide] {
        let r = s.review
        let late = r.filter(\.overdue).count
        let urgent = r.filter { $0.priority == "urgent" }.count
        let who = tally(r.map { $0.who.isEmpty ? "No one" : $0.who }).prefix(8).map { StoryBar(label: $0.0, value: Double($0.1)) }
        return [
            .big(kicker: "Waiting for review", number: String(s.reviewTotal), caption: "\(urgent) urgent · \(late) past due",
                 bars: Array(perProject(r.map(\.project), s).prefix(5))),
            .bars(kicker: "Who's waiting", title: "In review, by person", bars: Array(who)),
            .list(kicker: "Review first", title: "Past due and urgent first", rows: r.sorted(by: rank).prefix(6).map { row($0, who: true) }),
        ]
    }

    private static func projects(_ s: PulseStats) -> [StorySlide] {
        let open = s.open.isEmpty ? s.mine : s.open
        let per = tally(open.map(\.project))
        let bars = per.prefix(8).map { p -> StoryBar in
            let doing = open.filter { $0.project == p.0 && $0.state == "in_progress" }.count
            return StoryBar(label: s.projects[p.0] ?? p.0, value: Double(p.1), note: doing > 0 ? "\(doing) in progress" : "")
        }
        var out: [StorySlide] = [.bars(kicker: "Open work", title: "\(max(s.openTotal, open.count)) open items by project", bars: Array(bars))]
        if let top = per.first {
            let items = open.filter { $0.project == top.0 }
            let review = items.filter { $0.state == "in_review" }.count
            out.append(.big(kicker: "Busiest project", number: String(top.1),
                            caption: "\(s.projects[top.0] ?? top.0): open items, \(review) in review", bars: byState(items)))
        }
        out.append(.bars(kicker: "Shipped lately", title: "By project, \(since(s.ships))",
                         bars: perProject(s.ships.map { $0.key.components(separatedBy: "-").first ?? "" }, s)))
        return out
    }

    private static func team(_ s: PulseStats) -> [StorySlide] {
        let active = tally(s.feed.map(\.who)).prefix(8).map { StoryBar(label: $0.0, value: Double($0.1)) }
        let shipped = tally(s.ships.map(\.who)).prefix(8).map { StoryBar(label: $0.0, value: Double($0.1)) }
        let carrying = s.people.filter { $0.open + $0.doing > 0 }.sorted { $0.open > $1.open }.prefix(8)
            .map { StoryBar(label: $0.name, value: Double($0.open), note: $0.doing > 0 ? "\($0.doing) in progress" : "") }
        let duty = s.people.filter(\.posts)
        let posted = duty.filter(\.posted).count
        return [
            .bars(kicker: "Most active", title: "Updates, new items and merges \(since(s.feed))", bars: Array(active)),
            .bars(kicker: "Shipped most", title: "Merges, completions and releases \(since(s.ships))", bars: Array(shipped)),
            .bars(kicker: "Carrying most", title: "Open work, by person", bars: Array(carrying)),
            .big(kicker: "Daily 3-liners", number: "\(posted)/\(duty.count)", caption: "posted today",
                 bars: duty.isEmpty ? [] : [StoryBar(label: "Posted", value: Double(posted)),
                                            StoryBar(label: "Not yet", value: Double(duty.count - posted), hot: duty.count > posted)]),
        ]
    }

    private static func ships(_ s: PulseStats) -> [StorySlide] {
        let cal = Calendar.current
        let f = DateFormatter()
        f.dateFormat = "EEE d"
        var days: [StoryBar] = []
        for back in (0..<7).reversed() {
            guard let d = cal.date(byAdding: .day, value: -back, to: Date()) else { continue }
            let n = s.ships.filter { e in e.at.map { cal.isDate($0, inSameDayAs: d) } ?? false }.count
            days.append(StoryBar(label: back == 0 ? "Today" : f.string(from: d), value: Double(n)))
        }
        let week = Int(days.reduce(0) { $0 + $1.value })
        let rows = s.ships.prefix(6).map { e in
            StoryRow(key: e.key, title: e.title.isEmpty ? e.what : e.title, note: "\(e.who) · \(e.what)\(ago(e.at))")
        }
        return [
            .big(kicker: "Shipped", number: String(week), caption: "merges, completions and releases in 7 days", bars: days),
            .list(kicker: "Latest", title: "What went out", rows: Array(rows)),
        ]
    }

    static func rgb(_ r: Double, _ g: Double, _ b: Double) -> Color { Color(red: r / 255, green: g / 255, blue: b / 255) }

    private static func tally(_ keys: [String]) -> [(String, Int)] {
        var c: [String: Int] = [:]
        for k in keys where !k.isEmpty { c[k, default: 0] += 1 }
        return c.sorted { $0.value != $1.value ? $0.value > $1.value : $0.key < $1.key }.map { ($0.key, $0.value) }
    }

    private static func perProject(_ keys: [String], _ s: PulseStats) -> [StoryBar] {
        tally(keys).prefix(8).map { StoryBar(label: s.projects[$0.0] ?? $0.0, value: Double($0.1)) }
    }

    private static let flow = ["backlog", "todo", "in_progress", "in_review", "blocked"]

    private static func state(_ s: String) -> String {
        switch s {
        case "in_progress": return "In progress"
        case "in_review": return "In review"
        case "todo": return "To do"
        default: return s.prefix(1).uppercased() + s.dropFirst()
        }
    }

    private static func byState(_ items: [PulseItem]) -> [StoryBar] {
        flow.compactMap { st in
            let n = items.filter { $0.state == st }.count
            return n == 0 ? nil : StoryBar(label: state(st), value: Double(n), hot: st == "blocked")
        }
    }

    private static let prio = ["urgent": 0, "high": 1, "medium": 2, "low": 3]

    private static func rank(_ a: PulseItem, _ b: PulseItem) -> Bool {
        if a.overdue != b.overdue { return a.overdue }
        let pa = prio[a.priority] ?? 4
        let pb = prio[b.priority] ?? 4
        if pa != pb { return pa < pb }
        return (a.due.isEmpty ? "9" : a.due) < (b.due.isEmpty ? "9" : b.due)
    }

    private static func row(_ i: PulseItem, who: Bool) -> StoryRow {
        var bits: [String] = []
        if who && !i.who.isEmpty { bits.append(i.who) }
        bits.append(state(i.state))
        if !i.priority.isEmpty { bits.append(i.priority) }
        if !i.due.isEmpty { bits.append(i.overdue ? "overdue, \(day(i.due))" : "due \(day(i.due))") }
        return StoryRow(key: i.key, title: i.title, note: bits.joined(separator: " · "), hot: i.overdue || i.priority == "urgent")
    }

    static func day(_ ymd: String) -> String {
        guard let d = Board.dayF.date(from: ymd) else { return ymd }
        let f = DateFormatter()
        f.dateFormat = "d MMM"
        return f.string(from: d)
    }

    private static func since(_ evs: [PulseEvent]) -> String {
        guard let first = evs.compactMap(\.at).min() else { return "lately" }
        if Calendar.current.isDateInToday(first) { return "today" }
        let f = DateFormatter()
        f.dateFormat = "EEE d MMM"
        return "since " + f.string(from: first)
    }

    private static func ago(_ d: Date?) -> String {
        guard let d else { return "" }
        let m = Int(Date().timeIntervalSince(d) / 60)
        if m < 60 { return " · \(max(m, 1))m ago" }
        if m < 24 * 60 { return " · \(m / 60)h ago" }
        return " · \(m / 1440)d ago"
    }
}

struct StoryView: View {
    let open: StoryOpen
    @Environment(\.dismiss) private var dismiss
    @State private var at = 0
    @State private var index = 0
    @State private var progress = 0.0
    @State private var paused = false
    @State private var shot: Image?
    @State private var started = false
    @State private var edge = Edge.trailing

    private var story: Story { open.stories[min(at, open.stories.count - 1)] }
    private var count: Int { story.slides.count }
    private var chrome: Color { story.look == .paper ? .black : .white }

    var body: some View {
        GeometryReader { g in
            ZStack(alignment: .top) {
                Group {
                    StoryCard(story: story, index: index, animated: true).id(index)
                }
                .id(at)
                .transition(.asymmetric(insertion: .move(edge: edge), removal: .move(edge: edge == .trailing ? .leading : .trailing)))
                    .contentShape(Rectangle())
                    .onTapGesture(coordinateSpace: .local) { p in
                        if p.x < g.size.width / 3 { back() } else { next() }
                    }
                    .simultaneousGesture(
                        DragGesture(minimumDistance: 0)
                            .onChanged { _ in paused = true }
                            .onEnded { v in
                                paused = false
                                let w = v.translation.width, h = v.translation.height
                                if h > 90 && h > abs(w) { close() }
                                else if abs(w) > 60 && abs(w) > abs(h) { if w < 0 { nextStory() } else { prevStory() } }
                            }
                    )
                VStack(spacing: 12) {
                    segments
                    HStack(spacing: 22) {
                        Spacer()
                        if story.id == MarketsStory.id {
                            Button("Open markets") { close(); MarketsStory.enter() }
                                .font(.system(size: 14, weight: .medium))
                                .padding(.horizontal, 12).frame(height: 26)
                                .background(chrome.opacity(0.14), in: Capsule())
                        }
                        if let shot {
                            ShareLink(item: shot, preview: SharePreview(story.title, image: shot)) {
                                Image(systemName: "square.and.arrow.up")
                            }
                        }
                        Button { close() } label: { Image(systemName: "xmark") }
                    }
                    .font(.title3.weight(.semibold))
                    .foregroundStyle(chrome)
                }
                .padding(.horizontal, 14)
                .padding(.top, 8)
            }
        }
        .statusBarHidden()
        .onAppear { StatusBar.hide(true) }
        .onDisappear { StatusBar.hide(false) }
        .onAppear {
            if !started {
                started = true
                at = min(max(open.at, 0), open.stories.count - 1)
                index = min(max(open.start, 0), max(count - 1, 0))
            }
        }
        .onChange(of: at) { PulseStore.shared.seen(story.id) }
        .task(id: "\(at)-\(index)") { await run() }
    }

    private var segments: some View {
        HStack(spacing: 4) {
            ForEach(0..<count, id: \.self) { i in
                GeometryReader { g in
                    ZStack(alignment: .leading) {
                        Pill().fill(chrome.opacity(0.3))
                        Pill().fill(chrome).frame(width: g.size.width * fill(i))
                    }
                }
                .frame(height: 3)
            }
        }
    }

    private func fill(_ i: Int) -> CGFloat {
        if i < index { return 1 }
        if i > index { return 0 }
        return CGFloat(min(progress, 1))
    }

    private func run() async {
        progress = 0
        shot = render(index)
        let total: Double = 7
        while progress < 1 {
            try? await Task.sleep(nanoseconds: 50_000_000)
            if Task.isCancelled { return }
            if !paused { progress += 0.05 / total }
        }
        next()
    }

    private func next() {
        if index + 1 < count { index += 1 } else { nextStory() }
    }

    private func back() {
        if index > 0 { index -= 1 } else { prevStory() }
    }

    private func nextStory() {
        if at + 1 < open.stories.count { go(at + 1, slide: 0) } else { finish(forward: true) }
    }

    private func prevStory() {
        if at > 0 { go(at - 1, slide: max(open.stories[at - 1].slides.count - 1, 0)) }
        else if open.prev { finish(forward: false) }
        else { progress = 0 }
    }

    private func go(_ to: Int, slide: Int) {
        edge = to > at ? .trailing : .leading
        DispatchQueue.main.async {
            withAnimation(.easeInOut(duration: 0.3)) { at = to; index = slide }
        }
    }

    private func finish(forward: Bool) {
        let id = story.id
        if forward ? open.more : open.prev {
            dismiss()
            PulseStore.shared.handOff(id, forward: forward)
        } else {
            close()
        }
    }

    private func close() {
        TabState.shared.story = false
        dismiss()
    }

    private func render(_ i: Int) -> Image? {
        let r = ImageRenderer(content: StoryCard(story: story, index: i, animated: false).frame(width: 390, height: 844).clipped())
        r.scale = 3
        return r.uiImage.map { Image(uiImage: $0) }
    }
}

struct StoryCard: View {
    let story: Story
    let index: Int
    let animated: Bool

    private var look: StoryLook { story.look }
    private var slide: StorySlide? { story.slides.indices.contains(index) ? story.slides[index] : nil }

    private var when: String {
        guard let d = story.at else { return "Pulse" }
        let f = DateFormatter()
        f.dateFormat = Calendar.current.isDateInToday(d) ? "'today' HH:mm" : "d MMM HH:mm"
        return (story.id == MarketsStory.id ? "Updated " : "Pulse · ") + f.string(from: d)
    }

    private var voltParts: (String, String, String, [StoryBar])? {
        guard look == .volt, let slide, case let .big(kicker, number, caption, bars) = slide else { return nil }
        return (kicker, number, caption, bars)
    }

    var body: some View {
        Group {
            if let v = voltParts {
                volt(v.0, v.1, v.2, v.3)
            } else {
                VStack(alignment: .leading, spacing: 0) {
                    header.padding(.top, 54)
                    Spacer(minLength: 14)
                    if let slide { SlideBody(slide: slide, look: look, art: story.art, animated: animated) }
                    Spacer(minLength: 14)
                    footer
                }
                .padding(.horizontal, 24)
                .padding(.bottom, 22)
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        .foregroundStyle(look.ink)
        .background { backdrop.ignoresSafeArea() }
    }

    private var header: some View {
        HStack(spacing: 10) {
            Image(systemName: story.icon)
                .font(.system(size: 15, weight: .semibold))
                .foregroundStyle(look.onAccent)
                .frame(width: 36, height: 36)
                .background(look.accent, in: Circle())
            VStack(alignment: .leading, spacing: 1) {
                Text(story.title).font(.headline)
                Text(when).font(.caption).opacity(0.7)
            }
        }
    }

    private var footer: some View {
        HStack {
            Text("\(index + 1) of \(story.slides.count) · \(story.id == MarketsStory.id ? "Kosmos" : "Moo")")
            Spacer()
            Text(story.title.uppercased()).tracking(1.2)
        }
        .font(.caption2.weight(.semibold))
        .opacity(0.55)
    }

    @ViewBuilder private var backdrop: some View {
        if look == .paper {
            Color.white
        } else {
            ZStack {
                StoryLook.navy
                GridLines().stroke(Color.white.opacity(0.07), lineWidth: 1)
            }
        }
    }

    private func volt(_ kicker: String, _ number: String, _ caption: String, _ bars: [StoryBar]) -> some View {
        VStack(spacing: 0) {
            VStack(alignment: .leading, spacing: 0) {
                header.padding(.top, 54)
                PixelArt(shape: story.art, ink: .white, animated: animated)
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                    .padding(.vertical, 26)
            }
            .padding(.horizontal, 24)
            VStack(alignment: .leading, spacing: 6) {
                HStack(alignment: .firstTextBaseline) {
                    Text(kicker).font(.subheadline.weight(.semibold))
                    Spacer()
                    Text(String(format: "%02d-%02d", index + 1, story.slides.count)).font(.title3).monospacedDigit()
                }
                Text(number)
                    .font(.system(size: 112, weight: .regular))
                    .minimumScaleFactor(0.4)
                    .lineLimit(1)
                Text(caption).font(.callout.weight(.semibold)).opacity(0.72)
                if !bars.isEmpty {
                    ThinBars(bars: Array(bars.prefix(3)), ink: StoryLook.navy, track: StoryLook.navy.opacity(0.14))
                        .padding(.top, 10)
                }
                footer.padding(.top, 12)
            }
            .foregroundStyle(StoryLook.navy)
            .padding(.horizontal, 24)
            .padding(.top, 22)
            .padding(.bottom, 24)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(StoryLook.lime.ignoresSafeArea(edges: .bottom))
        }
    }
}

enum StoryLook {
    case night, paper, volt

    static let navy = Color(red: 10 / 255, green: 26 / 255, blue: 43 / 255)
    static let lime = Color(red: 223 / 255, green: 1, blue: 5 / 255)
    static let coral = Color(red: 1, green: 0.42, blue: 0.45)

    var ink: Color { self == .paper ? .black : .white }
    var accent: Color { self == .paper ? .black : StoryLook.lime }
    var onAccent: Color { self == .paper ? .white : StoryLook.navy }
}

enum PixelShape {
    case wave, eye, stairs, pair, arrow

    func open(_ x: Double, _ y: Double, _ a: Double) -> Bool {
        switch self {
        case .wave:
            return abs(y - (0.5 + 0.27 * sin(2 * .pi * (x / a * 0.95 + 0.12)))) < 0.13
        case .eye:
            let d = hypot(x - a / 2, (y - 0.5) * 1.35)
            return (d > 0.3 && d < 0.43) || d < 0.13
        case .stairs:
            let k = min(4, Int(x / a * 5))
            let top = 0.78 - Double(k) * 0.15
            return y >= top && y <= top + 0.17
        case .pair:
            let one = hypot(x - a * 0.4, y - 0.56) < 0.3
            let two = hypot(x - a * 0.6, y - 0.44) < 0.3
            return one != two
        case .arrow:
            let t = x / a
            let line = abs((1 - y) - t) < 0.11 && t < 0.94
            let head = (abs(y - 0.08) < 0.07 && t > 0.62) || (abs(t - 0.93) < 0.05 && y < 0.4)
            return line || head
        }
    }
}

struct PixelArt: View {
    let shape: PixelShape
    let ink: Color
    let animated: Bool
    @State private var start = Date()

    var body: some View {
        if animated {
            TimelineView(.animation) { t in
                field(min(1, t.date.timeIntervalSince(start) / 0.9))
            }
        } else {
            field(1)
        }
    }

    private func field(_ p: Double) -> some View {
        Canvas { ctx, size in
            let cell: CGFloat = 11, sq: CGFloat = 8
            let cols = Int(size.width / cell), rows = Int(size.height / cell)
            guard cols > 2, rows > 2 else { return }
            let ox = (size.width - CGFloat(cols) * cell + (cell - sq)) / 2
            let oy = (size.height - CGFloat(rows) * cell + (cell - sq)) / 2
            let a = Double(cols) / Double(rows)
            for r in 0..<rows {
                var c = 0
                while c < cols {
                    let x = (Double(c) + 0.5) / Double(rows), y = (Double(r) + 0.5) / Double(rows)
                    let h = PixelArt.noise(c, r)
                    let edge = Double(min(c, cols - 1 - c, r, rows - 1 - r))
                    let sweep = Double(c) / Double(cols) * 0.75 + Double(r) / Double(rows) * 0.25
                    if sweep > p * 1.05 || shape.open(x, y, a) || (edge < 2 && h < 0.45 - edge * 0.15) {
                        c += 1
                        continue
                    }
                    var w = sq
                    if h > 0.93, c + 1 < cols, !shape.open((Double(c) + 1.5) / Double(rows), y, a) {
                        w = sq + cell
                    }
                    let rect = CGRect(x: ox + CGFloat(c) * cell, y: oy + CGFloat(r) * cell, width: w, height: sq)
                    ctx.fill(Path(roundedRect: rect, cornerRadius: 1.6), with: .color(ink.opacity(h > 0.97 ? 0.5 : 1)))
                    c += w > sq ? 2 : 1
                }
            }
        }
        .accessibilityHidden(true)
    }

    static func noise(_ c: Int, _ r: Int) -> Double {
        let v = sin(Double(c) * 12.9898 + Double(r) * 78.233) * 43758.5453
        return v - floor(v)
    }
}

private struct GridLines: Shape {
    func path(in r: CGRect) -> Path {
        var p = Path()
        for f in [0.06, 0.32, 0.68, 0.94] {
            p.move(to: CGPoint(x: r.width * f, y: 0))
            p.addLine(to: CGPoint(x: r.width * f, y: r.height))
        }
        return p
    }
}

struct SlideBody: View {
    let slide: StorySlide
    let look: StoryLook
    let art: PixelShape
    let animated: Bool

    var body: some View {
        switch slide {
        case let .big(kicker, number, caption, bars):
            if look == .paper { paperBig(kicker, number, caption, bars) } else { nightBig(kicker, number, caption, bars) }
        case let .bars(kicker, title, bars):
            VStack(alignment: .leading, spacing: 8) {
                Kicker(text: kicker)
                Text(title).font(look == .paper ? Font.system(size: 30, weight: .light) : Font.title2.weight(.semibold))
                    .fixedSize(horizontal: false, vertical: true)
                if bars.isEmpty {
                    Text("Nothing yet").opacity(0.7).padding(.top, 10)
                } else if look == .paper {
                    paperBars(bars).padding(.top, 14)
                } else {
                    PixelBars(bars: Array(bars.prefix(8)), look: look, animated: animated).padding(.top, 16)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        case let .list(kicker, title, rows):
            VStack(alignment: .leading, spacing: 8) {
                Kicker(text: kicker)
                Text(title).font(look == .paper ? Font.system(size: 30, weight: .light) : Font.title2.weight(.semibold))
                    .fixedSize(horizontal: false, vertical: true)
                VStack(alignment: .leading, spacing: 14) {
                    ForEach(rows, id: \.self) { StoryRowView(row: $0, look: look) }
                }
                .padding(.top, 14)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        }
    }

    private func nightBig(_ kicker: String, _ number: String, _ caption: String, _ bars: [StoryBar]) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            PixelArt(shape: art, ink: .white, animated: animated)
                .frame(height: bars.isEmpty ? 190 : 120)
                .padding(.bottom, 10)
            ForEach(Array(SlideBody.lines(kicker).enumerated()), id: \.offset) { _, w in
                Text(w.uppercased())
                    .font(.system(size: 34, weight: .semibold))
                    .lineLimit(1)
                    .minimumScaleFactor(0.5)
                    .foregroundStyle(StoryLook.navy)
                    .padding(.horizontal, 18)
                    .padding(.vertical, 6)
                    .background(Color.white, in: RoundedRectangle(cornerRadius: Skin.r(26), style: .continuous))
            }
            Text(number)
                .font(.system(size: 64, weight: .medium))
                .lineLimit(1)
                .minimumScaleFactor(0.4)
                .foregroundStyle(StoryLook.navy)
                .padding(.horizontal, 20)
                .padding(.vertical, 4)
                .background(StoryLook.lime, in: RoundedRectangle(cornerRadius: Skin.r(30), style: .continuous))
            Text(caption).font(.callout.weight(.semibold)).opacity(0.75).padding(.top, 4)
            if !bars.isEmpty {
                PixelColumns(bars: Array(bars.prefix(8)), animated: animated).frame(height: 128).padding(.top, 12)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    private func paperBig(_ kicker: String, _ number: String, _ caption: String, _ bars: [StoryBar]) -> some View {
        let total = bars.reduce(0) { $0 + $1.value }
        return VStack(alignment: .leading, spacing: 6) {
            Kicker(text: kicker)
            HStack(alignment: .top, spacing: 4) {
                Text(number)
                    .font(.system(size: 112, weight: .light))
                    .lineLimit(1)
                    .minimumScaleFactor(0.4)
                Image(systemName: "arrow.up.right").font(.system(size: 26, weight: .light)).padding(.top, 18)
            }
            Text(caption).font(.title3).opacity(0.7).fixedSize(horizontal: false, vertical: true)
            if let first = bars.first, total > 0 {
                TickDial(part: first.value / total, value: "\(Int((first.value / total * 100).rounded()))%", label: first.label)
                    .frame(width: 220, height: 220)
                    .frame(maxWidth: .infinity)
                    .padding(.top, 20)
                if bars.count > 1 {
                    ThinBars(bars: Array(bars.prefix(3)), ink: .black, track: Color.black.opacity(0.08)).padding(.top, 14)
                }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    private func paperBars(_ bars: [StoryBar]) -> some View {
        VStack(alignment: .leading, spacing: 18) {
            HStack(spacing: 14) {
                ForEach(Array(bars.prefix(2).enumerated()), id: \.offset) { i, b in
                    VStack(spacing: 2) {
                        Text(String(Int(b.value.rounded()))).font(.system(size: 30, weight: .regular)).monospacedDigit()
                        Text(b.label).font(.caption.weight(.semibold)).lineLimit(1).minimumScaleFactor(0.7)
                    }
                    .foregroundStyle(i == 0 ? Color.white : Color.black)
                    .padding(10)
                    .frame(width: i == 0 ? 128 : 112, height: i == 0 ? 128 : 112)
                    .background(Circle().fill(i == 0 ? Color.black : Color.black.opacity(0.07)))
                }
            }
            if bars.count > 2 {
                ThinBars(bars: Array(bars.dropFirst(2).prefix(6)), ink: .black, track: Color.black.opacity(0.08))
            }
        }
    }

    static func lines(_ s: String) -> [String] {
        let w = s.split(separator: " ").map(String.init)
        guard w.count > 1 else { return [s] }
        var best = 1, gap = Int.max
        for k in 1..<w.count {
            let a = w[..<k].joined(separator: " ").count, b = w[k...].joined(separator: " ").count
            if abs(a - b) < gap { gap = abs(a - b); best = k }
        }
        return [w[..<best].joined(separator: " "), w[best...].joined(separator: " ")]
    }
}

private struct Kicker: View {
    let text: String
    var body: some View {
        Text(text.uppercased()).font(.caption.weight(.semibold)).tracking(1.2).opacity(0.7)
    }
}

private struct StoryRowView: View {
    let row: StoryRow
    let look: StoryLook
    var body: some View {
        HStack(alignment: .top, spacing: 10) {
            RoundedRectangle(cornerRadius: 1.5)
                .fill(row.hot ? StoryLook.coral : look.ink.opacity(0.4))
                .frame(width: 7, height: 7)
                .padding(.top, 8)
            VStack(alignment: .leading, spacing: 3) {
                if !row.key.isEmpty {
                    Text(row.key)
                        .font(.caption.weight(.semibold))
                        .foregroundStyle(look.onAccent)
                        .padding(.horizontal, 7)
                        .padding(.vertical, 2)
                        .background(look.accent, in: Pill())
                }
                Text(row.title).font(.body.weight(.semibold)).lineLimit(2)
                if !row.note.isEmpty { Text(row.note).font(.caption).opacity(0.65).lineLimit(1) }
            }
        }
    }
}

private struct PixelBars: View {
    let bars: [StoryBar]
    let look: StoryLook
    let animated: Bool
    @State private var start = Date()

    private var top: Double { max(bars.map(\.value).max() ?? 1, 1) }

    var body: some View {
        if animated {
            TimelineView(.animation) { t in rows(min(1, t.date.timeIntervalSince(start) / 0.8)) }
        } else {
            rows(1)
        }
    }

    private func rows(_ p: Double) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            ForEach(Array(bars.enumerated()), id: \.offset) { _, b in
                VStack(alignment: .leading, spacing: 5) {
                    HStack(alignment: .firstTextBaseline, spacing: 8) {
                        Text(b.label).font(.subheadline.weight(.semibold)).lineLimit(1)
                        Spacer(minLength: 6)
                        if !b.note.isEmpty { Text(b.note).font(.caption).opacity(0.65).lineLimit(1) }
                        Text(String(Int(b.value.rounded()))).font(.subheadline.weight(.semibold)).monospacedDigit()
                    }
                    PixelTrack(share: b.value / top * p, lit: b.hot ? StoryLook.coral : look.accent, dim: look.ink.opacity(0.13),
                               any: b.value > 0)
                        .frame(height: 7)
                }
            }
        }
    }
}

private struct PixelTrack: View {
    let share: Double
    let lit: Color
    let dim: Color
    let any: Bool

    var body: some View {
        Canvas { ctx, size in
            let cell: CGFloat = 9, sq: CGFloat = 6.5
            let n = Int(size.width / cell)
            let on = max(Int((share * Double(n)).rounded()), any ? 1 : 0)
            for i in 0..<n {
                let r = CGRect(x: CGFloat(i) * cell, y: 0, width: sq, height: sq)
                ctx.fill(Path(roundedRect: r, cornerRadius: 1.2), with: .color(i < on ? lit : dim))
            }
        }
    }
}

private struct PixelColumns: View {
    let bars: [StoryBar]
    let animated: Bool
    @State private var start = Date()

    private var top: Double { max(bars.map(\.value).max() ?? 1, 1) }

    var body: some View {
        if animated {
            TimelineView(.animation) { t in cols(min(1, t.date.timeIntervalSince(start) / 0.8)) }
        } else {
            cols(1)
        }
    }

    private func cols(_ p: Double) -> some View {
        HStack(alignment: .bottom, spacing: 10) {
            ForEach(Array(bars.enumerated()), id: \.offset) { _, b in
                VStack(spacing: 6) {
                    Text(String(Int(b.value.rounded()))).font(.caption2.weight(.semibold)).monospacedDigit().opacity(0.8)
                    PixelColumn(share: b.value / top * p, lit: b.hot ? StoryLook.coral : StoryLook.lime, any: b.value > 0)
                    Text(b.label).font(.caption2.weight(.semibold)).lineLimit(1).minimumScaleFactor(0.6).opacity(0.75)
                }
                .frame(maxWidth: .infinity)
            }
        }
    }
}

private struct PixelColumn: View {
    let share: Double
    let lit: Color
    let any: Bool

    var body: some View {
        Canvas { ctx, size in
            let cell: CGFloat = 8, sq: CGFloat = 6
            let n = Int(size.height / cell), across = max(1, Int(size.width / cell))
            let on = max(Int((share * Double(n)).rounded()), any ? 1 : 0)
            for r in 0..<n {
                for c in 0..<across {
                    let rect = CGRect(x: CGFloat(c) * cell, y: size.height - CGFloat(r + 1) * cell, width: sq, height: sq)
                    ctx.fill(Path(roundedRect: rect, cornerRadius: 1.2), with: .color(r < on ? lit : Color.white.opacity(0.1)))
                }
            }
        }
    }
}

private struct ThinBars: View {
    let bars: [StoryBar]
    let ink: Color
    let track: Color

    private var top: Double { max(bars.map(\.value).max() ?? 1, 1) }

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            ForEach(Array(bars.enumerated()), id: \.offset) { _, b in
                VStack(alignment: .leading, spacing: 4) {
                    HStack(alignment: .firstTextBaseline) {
                        Text(b.label).font(.subheadline.weight(.semibold)).lineLimit(1)
                        Spacer(minLength: 6)
                        Text(String(Int(b.value.rounded()))).font(.subheadline.weight(.semibold)).monospacedDigit()
                    }
                    GeometryReader { g in
                        ZStack(alignment: .leading) {
                            Pill().fill(track)
                            Pill().fill(b.hot ? StoryLook.coral : ink)
                                .frame(width: max(4, g.size.width * CGFloat(b.value / top)))
                        }
                    }
                    .frame(height: 4)
                }
            }
        }
    }
}

private struct TickDial: View {
    let part: Double
    let value: String
    let label: String

    var body: some View {
        ZStack {
            Canvas { ctx, size in
                let c = CGPoint(x: size.width / 2, y: size.height / 2)
                let r = min(size.width, size.height) / 2
                let lit = Int((min(max(part, 0), 1) * 60).rounded())
                for i in 0..<60 {
                    let a = Double(i) / 60 * 2 * .pi - .pi / 2
                    var p = Path()
                    p.move(to: CGPoint(x: c.x + cos(a) * (r - 12), y: c.y + sin(a) * (r - 12)))
                    p.addLine(to: CGPoint(x: c.x + cos(a) * r, y: c.y + sin(a) * r))
                    ctx.stroke(p, with: .color(i < lit ? .black : Color.black.opacity(0.15)),
                               style: StrokeStyle(lineWidth: 2, lineCap: .round))
                }
            }
            VStack(spacing: 2) {
                Text(value).font(.system(size: 26, weight: .regular)).monospacedDigit()
                Text(label.uppercased()).font(.caption2.weight(.semibold)).tracking(1).lineLimit(1).minimumScaleFactor(0.6)
                    .opacity(0.8)
            }
            .foregroundStyle(.white)
            .padding(12)
            .frame(width: 116, height: 116)
            .background(Circle().fill(Color.black))
        }
        .accessibilityElement(children: .combine)
    }
}
