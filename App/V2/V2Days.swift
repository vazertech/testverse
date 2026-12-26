import SwiftUI

extension RoutineStore {
    func share(_ d: String, today: String) -> Double {
        guard d <= today else { return 0 }
        let said = answers(d), over = dayData(d).finished ?? [:]
        var n = 0, all = 0
        for b in blocks(d) where b.of.isEmpty {
            let told = said[b.key] != nil
            if !told && isOff(b, d) { continue }
            all += 1
            if told || over[b.id] != nil { n += 1 }
        }
        return all > 0 ? Double(n) / Double(all) : 0
    }
}

struct V2Days: View {
    enum Span: Hashable { case month, year, life }
    struct Ask: Identifiable {
        let id = UUID()
        var day = ""
        var goal: String?
        var add = false
    }
    private struct Form: Identifiable { let id = UUID(); let goal: YearGoal?; let year: Int }
    private struct Aim: Identifiable { let id = UUID(); let day: String; let yearly: Bool }

    let back: () -> Void
    let pick: (String) -> Void
    @ObservedObject private var store = RoutineStore.shared
    @ObservedObject private var goals = YearStore.shared
    @State private var chosen: String?
    @State private var form: Form?
    @State private var aim: Aim?
    @AppStorage("kosmos.born") private var born = ""
    @State private var span: Span
    @State private var focus: String
    @State private var counts: [String: Int]
    @State private var shares: [String: Double] = [:]
    @State private var logged: Set<String> = []
    @State private var decade: Int?
    @State private var picking = Calendar.current.date(byAdding: .year, value: -25, to: Date()) ?? Date()
    @State private var profile = ""
    private let today = RTime.today()
    private let made: Bool
    private let adds: Bool

    init(back: @escaping () -> Void, pick: @escaping (String) -> Void, span: Span = .year, ask: Ask = Ask(), made: (born: String, counts: [String: Int])? = nil) {
        self.back = back
        self.pick = pick
        self.made = made != nil
        _span = State(initialValue: span)
        let day = ask.day.isEmpty ? RTime.today() : ask.day
        _focus = State(initialValue: day)
        _chosen = State(initialValue: ask.goal)
        adds = ask.add
        _counts = State(initialValue: made?.counts ?? [:])
        _profile = State(initialValue: made?.born ?? "")
    }

    var body: some View {
        V2OpenedPage("Your days", back: back) {
            if span != .life && !isNow { V2TopButton("arrow.uturn.backward", "Back to now") { go(today) } }
        } content: {
            if let r = range { banner(r) }
            V2Names(names: [(Span.month, "Month"), (.year, "Year"), (.life, "Life")], pick: $span).padding(.top, 10)
            switch span {
            case .month: month
            case .year: year
            case .life: life
            }
        }
        .v2HealthDigits()
        .task { await load() }
        .task {
            guard adds else { return }
            try? await Task.sleep(nanoseconds: 450_000_000)
            form = Form(goal: nil, year: y)
        }
        .onChange(of: focus) { _, _ in fill() }
        .onChange(of: span) { _, s in if s != .life { decade = nil } }
        .onChange(of: y) { _, _ in chosen = nil }
        .sheet(item: $form) { f in
            NavigationStack { YearForm(f.goal, year: f.year) { form = nil } }.presentationDragIndicator(.visible)
        }
        .sheet(item: $aim) { a in
            NavigationStack { YearAimForm(a.day, yearly: a.yearly) { aim = nil } }.presentationDragIndicator(.visible)
        }
    }

    private var birthday: String { profile.isEmpty ? born : profile }
    private var y: Int { Int(focus.prefix(4)) ?? 2026 }
    private var m: Int { Int(focus.dropFirst(5).prefix(2)) ?? 1 }
    private var isNow: Bool { span == .month ? focus.prefix(7) == today.prefix(7) : focus.prefix(4) == today.prefix(4) }

    private static func text(_ y: Int, _ m: Int, _ d: Int = 1) -> String { String(format: "%04d-%02d-%02d", y, m, d) }
    private static func after(_ y: Int, _ m: Int) -> String { m == 12 ? text(y + 1, 1) : text(y, m + 1) }

    private var range: (from: String, end: String)? {
        switch span {
        case .month: return (Self.text(y, m), Self.after(y, m))
        case .year: return (Self.text(y, 1), Self.text(y + 1, 1))
        case .life: return birthday.isEmpty ? nil : (birthday, Self.age(birthday, 70))
        }
    }

    private static func age(_ born: String, _ n: Int) -> String {
        let y = (Int(born.prefix(4)) ?? 2000) + n, m = Int(born.dropFirst(5).prefix(2)) ?? 1, d = Int(born.suffix(2)) ?? 1
        let leap = y % 4 == 0 && (y % 100 != 0 || y % 400 == 0)
        return m == 2 && d == 29 && !leap ? text(y, 3, 1) : text(y, m, d)
    }

    private var picked: YearGoal? { goals.goals.first { $0.id == chosen } }
    private var hits: Set<String>? { picked.map { Set(goals.hits($0)) } }

    private func load() async {
        guard !made else { fill(); return }
        goals.count()
        profile = BodyStore.shared.value("birthday")
        if let d = ApiCache.get("/api/journal/timeline")?.0 { take((try? JSONSerialization.jsonObject(with: d)) as? [String: Any]) }
        fill()
        take(await MooLink.shared.getJSON("/api/journal/timeline"))
        fill()
    }

    private func take(_ d: [String: Any]?) {
        guard let rows = d?["counts"] as? [[Any]] else { return }
        var c: [String: Int] = [:]
        for r in rows { if let day = r.first as? String, r.count > 1, let n = r[1] as? NSNumber { c[day] = n.intValue } }
        counts = c
        if profile.isEmpty, let b = d?["birthday"] as? String, RTime.date(b) != nil { profile = b }
    }

    private func fill() {
        logged = Set(counts.filter { $0.value > 0 }.keys).union(store.saved.answers.filter { !$0.gone }.map(\.day))
        guard let r = span == .month ? range : nil else { return }
        for d in V2HealthDay.list(r.from, V2HealthDay.add(r.end, -1)) where d <= today && shares[d] == nil {
            shares[d] = made ? Double(counts[d] ?? 0) / 6 : store.share(d, today: today)
        }
    }

    private func go(_ d: String) { withAnimation(.snappy(duration: 0.2)) { focus = d } }

    private func step(_ n: Int) {
        if span == .year { go(Self.text(y + n, 1)); return }
        let k = y * 12 + m - 1 + n
        go(Self.text(k / 12, k % 12 + 1))
    }

    private func banner(_ r: (from: String, end: String)) -> some View {
        let all = max(1, V2HealthDay.apart(r.from, r.end))
        let gone = min(all, max(0, V2HealthDay.apart(r.from, today)))
        let left = all - gone
        let line: String = left == 0 ? "All \(Fmt.n(Double(all))) days passed"
            : gone == 0 ? "\(Fmt.n(Double(all))) days ahead" : "\(Fmt.n(Double(gone))) of \(Fmt.n(Double(all))) days passed, \(Fmt.n(Double(left))) left"
        return VStack(alignment: .leading, spacing: 0) {
            HStack(spacing: 4) {
                Text(title).font(.system(size: 28, weight: .semibold)).kerning(-0.6).lineLimit(1).minimumScaleFactor(0.8)
                Spacer(minLength: 8)
                if span == .life {
                    Text("\(Int((Double(gone) / Double(all) * 100).rounded(.down)))%").font(.system(size: 20, weight: .semibold)).monospacedDigit()
                } else {
                    arrow("chevron.left", "Before") { step(-1) }
                    arrow("chevron.right", "After") { step(1) }.padding(.trailing, -12)
                }
            }
            .frame(minHeight: 44)
            let of = span == .life ? today : focus
            V2GoalLine(day: of, yearly: span == .year) { aim = Aim(day: of, yearly: span == .year) }
            V2Meter(Double(gone) / Double(all), on: .white, off: .white.opacity(0.3), height: 5).padding(.top, 6)
            Text(line).font(.system(size: 15)).monospacedDigit().opacity(0.9).padding(.top, 9)
        }
        .foregroundStyle(.white)
        .padding(.horizontal, V2.side)
        .padding(.bottom, 18)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Skin.top)
    }

    private var title: String {
        switch span {
        case .month: return V2HealthDay.month(focus)
        case .year: return String(y)
        case .life: return "70 years"
        }
    }

    private func arrow(_ icon: String, _ label: String, _ go: @escaping () -> Void) -> some View {
        Button { V2.haptic(); go() } label: {
            Image(systemName: icon).font(.system(size: 17, weight: .semibold)).frame(width: 44, height: 44).contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
        .accessibilityLabel(label)
    }

    private var month: some View {
        let first = Self.text(y, m)
        let days = V2HealthDay.list(first, V2HealthDay.add(Self.after(y, m), -1))
        let empty = V2HealthDay.weekday(first)
        let all: [String] = (0..<empty).map { _ in "" } + days
        let own = hits
        let weeks: [[String]] = stride(from: 0, to: all.count, by: 7).map { a in (a..<(a + 7)).map { $0 < all.count ? all[$0] : "" } }
        return VStack(alignment: .leading, spacing: 0) {
            VStack(spacing: 2) {
                HStack(spacing: 0) {
                    ForEach(0..<7, id: \.self) { i in
                        Text(V2HealthDay.letters[i]).font(.system(size: 13.5)).foregroundStyle(Skin.mut).frame(maxWidth: .infinity, minHeight: 26)
                    }
                }
                ForEach(weeks.indices, id: \.self) { w in
                    HStack(spacing: 0) {
                        ForEach(0..<7, id: \.self) { i in slot(weeks[w][i], own) }
                    }
                }
            }
            .padding(.horizontal, 12)
            .padding(.top, 4)
            if let g = picked, let own {
                HStack(alignment: .firstTextBaseline) {
                    Text(g.text + ": \(days.filter { own.contains($0) }.count) this month").font(.system(size: 15)).foregroundStyle(Skin.mut)
                        .fixedSize(horizontal: false, vertical: true)
                    Spacer(minLength: 8)
                    V2Link("Show all") { withAnimation(.snappy(duration: 0.2)) { chosen = nil } }
                }
                .padding(.horizontal, V2.side).padding(.top, 8)
            } else {
                Text(monthLine(days)).font(.system(size: 15)).foregroundStyle(Skin.mut).fixedSize(horizontal: false, vertical: true)
                    .padding(.horizontal, V2.side).padding(.top, 14)
            }
            if MooLink.shared.paired {
                V2Row("Journal", sub: "What you wrote, newest first", lead: .icon("book.closed.fill"), last: true, action: { back(); V2Web.open("updates", "journal") })
                    .padding(.top, 10)
            }
        }
    }

    @ViewBuilder private func slot(_ d: String, _ own: Set<String>?) -> some View {
        if d.isEmpty { Color.clear.frame(maxWidth: .infinity, minHeight: 58, maxHeight: 58) } else { cell(d, own) }
    }

    private func cell(_ d: String, _ own: Set<String>?) -> some View {
        let now = d == today, ahead = d > today, n = counts[d] ?? 0
        let part: Double = own.map { $0.contains(d) ? 1 : 0 } ?? shares[d] ?? 0
        return Button { V2.haptic(); pick(d) } label: {
            VStack(spacing: 4) {
                Text(String(Int(d.suffix(2)) ?? 0)).font(.system(size: 17, weight: now ? .semibold : .medium)).monospacedDigit()
                    .foregroundStyle(now ? Color.white : ahead ? Skin.mut : Skin.ink)
                    .frame(width: 36, height: 36)
                    .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(now ? Skin.red : Color.clear))
                V2Meter(part, on: now ? Skin.red : Skin.ink, off: ahead ? Color.clear : Skin.soft2, height: 4).frame(width: 24)
            }
            .frame(maxWidth: .infinity, minHeight: 58)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel(V2HealthDay.full(d))
        .accessibilityValue(ahead ? "Ahead" : "\(Int((part * 100).rounded())) percent done" + (n > 0 ? ", \(n) in your journal" : ""))
    }

    private func monthLine(_ days: [String]) -> String {
        let n = days.reduce(0) { $0 + (counts[$1] ?? 0) }
        let tap = "The line is how much of a day you did. Tap a day to open it."
        return n > 0 ? "\(n) " + (n == 1 ? "entry" : "entries") + " in your journal this month. " + tap : tap
    }

    private var year: some View {
        let own = hits, mine = goals.of(y)
        return VStack(alignment: .leading, spacing: 0) {
            resolutions(mine)
            LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 18), count: 3), spacing: 18) {
                ForEach(1...12, id: \.self) { k in small(k, own, due(k, mine)) }
            }
            .padding(.horizontal, V2.side)
            .padding(.top, mine.isEmpty ? 14 : 18)
            legend
        }
    }

    @ViewBuilder private func resolutions(_ mine: [YearGoal]) -> some View {
        let now = Int(today.prefix(4)) ?? 2026, last = goals.of(y - 1).filter { $0.many || $0.done.isEmpty }
        let next = y == now && today.dropFirst(5).prefix(2) == "12"
        if !mine.isEmpty || y >= now {
            V2Section("Resolutions", count: mine.isEmpty || next ? "" : "\(mine.filter { goals.state($0).met }.count) of \(mine.count) done",
                      link: next ? "Plan \(String(y + 1))" : "", go: { step(1) }) {
                if mine.isEmpty {
                    V2Row("Add a resolution", sub: "What do you want from \(String(y))?", lead: .icon("plus"), last: last.isEmpty,
                          action: { form = Form(goal: nil, year: y) })
                    if !last.isEmpty {
                        V2Row("Take over \(String(y - 1))'s", sub: V2YearSection.count(last.count) + ", counted anew", lead: .icon("arrow.uturn.right"), last: true,
                              action: { withAnimation(.snappy(duration: 0.2)) { goals.carry(to: y) } })
                    }
                } else {
                    V2YearTiles(goals: mine, pick: $chosen, add: { form = Form(goal: nil, year: y) })
                    if let g = picked, g.year == y { V2YearPicked(goal: g) { form = Form(goal: g, year: y) } }
                }
            }
        }
    }

    private func due(_ k: Int, _ mine: [YearGoal]) -> Int {
        let there = mine.filter { !$0.many && $0.by == k && (chosen == nil || chosen == $0.id) }
        return there.isEmpty ? 0 : there.contains { $0.done.isEmpty } ? 1 : 2
    }

    private func small(_ k: Int, _ own: Set<String>?, _ due: Int) -> some View {
        let first = Self.text(y, k), n = V2HealthDay.apart(first, Self.after(y, k)), lead = V2HealthDay.weekday(first)
        let days = V2HealthDay.list(first, V2HealthDay.add(first, n - 1))
        let tones: [Int] = days.map { tone($0, own ?? logged) }
        return Button {
            V2.haptic()
            withAnimation(.snappy(duration: 0.2)) { focus = first; span = .month }
        } label: {
            VStack(alignment: .leading, spacing: 6) {
                HStack(spacing: 5) {
                    Text(V2HealthDay.mon(first)).font(.system(size: 16, weight: .semibold)).foregroundStyle(first > today ? Skin.mut : Skin.ink)
                    if due > 0 { Image(systemName: "flag.fill").font(.system(size: 11, weight: .semibold)).foregroundStyle(due == 1 ? Skin.act : Skin.mut) }
                }
                Canvas { c, s in
                    let w = s.width / 7
                    for (i, t) in tones.enumerated() {
                        let x = CGFloat((i + lead) % 7), row = CGFloat((i + lead) / 7), r = w * (t == 3 ? 0.42 : 0.32)
                        let at = CGRect(x: (x + 0.5) * w - r, y: (row + 0.5) * w - r, width: 2 * r, height: 2 * r)
                        c.fill(Path(ellipseIn: at), with: .color(Self.color(t)))
                    }
                }
                .aspectRatio(7 / 6, contentMode: .fit)
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
        .accessibilityLabel(V2HealthDay.month(first) + (due == 1 ? ", something to finish" : ""))
    }

    private func tone(_ d: String, _ own: Set<String>) -> Int { d == today ? 3 : d > today ? 0 : own.contains(d) ? 2 : 1 }

    private static func color(_ t: Int) -> Color {
        switch t {
        case 0: return Skin.soft2
        case 1: return Skin.mut.opacity(0.55)
        case 2: return Skin.ink
        default: return Skin.red
        }
    }

    private var legend: some View {
        let full = span == .year && picked != nil ? "Did it" : "Logged"
        return HStack(spacing: 16) {
            ForEach([(2, full), (1, "Passed"), (3, "Today"), (0, "Ahead")], id: \.0) { t, w in
                HStack(spacing: 6) {
                    Circle().fill(Self.color(t)).frame(width: 9, height: 9)
                    Text(w).font(.system(size: 14)).foregroundStyle(Skin.mut)
                }
            }
        }
        .padding(.horizontal, V2.side)
        .padding(.top, 20)
        .accessibilityHidden(true)
    }

    @ViewBuilder private var life: some View {
        if birthday.isEmpty {
            VStack(alignment: .leading, spacing: 6) {
                Text("When were you born?").font(.system(size: 17, weight: .semibold))
                Text("It starts your 70 years, one dot a day. The date stays on this phone.").font(.system(size: 15)).foregroundStyle(Skin.mut)
                    .fixedSize(horizontal: false, vertical: true)
                DatePicker("Birthday", selection: $picking, in: ...Date(), displayedComponents: .date).font(.system(size: 17)).tint(Skin.act).padding(.vertical, 8)
                V2Button("Show my life", .red) { born = Board.dayF.string(from: picking) }
            }
            .padding(.horizontal, V2.side)
            .padding(.top, 8)
        } else {
            let past = dots
            VStack(alignment: .leading, spacing: 20) {
                ForEach(0..<7, id: \.self) { k in
                    ten(k * 10, past)
                    if decade == k * 10 { years(k * 10) }
                }
            }
            .padding(.horizontal, V2.side)
            .padding(.top, 8)
            legend
        }
    }

    private var dots: Set<Int> { Set(logged.map { V2HealthDay.apart(birthday, $0) }) }

    private func ten(_ a: Int, _ past: Set<Int>) -> some View {
        let born = birthday
        let starts: [Int] = (a...(a + 10)).map { V2HealthDay.apart(born, Self.age(born, $0)) }
        let now = V2HealthDay.apart(born, today)
        let ahead = (starts.first ?? 0) > now
        return Button {
            V2.haptic()
            withAnimation(.snappy(duration: 0.25)) { decade = decade == a ? nil : a }
        } label: {
            VStack(alignment: .leading, spacing: 7) {
                HStack {
                    Text("Age \(a) to \(a + 9)").font(.system(size: 16, weight: .semibold)).foregroundStyle(ahead ? Skin.mut : Skin.ink)
                    Spacer()
                    Text(String(Self.age(born, a).prefix(4))).font(.system(size: 15)).foregroundStyle(Skin.mut)
                }
                Canvas { c, s in Self.draw(c, s, starts, now, past) }
                    .aspectRatio(122 / 30, contentMode: .fit)
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .disabled(ahead)
        .accessibilityLabel("Age \(a) to \(a + 9)")
    }

    private static func draw(_ c: GraphicsContext, _ s: CGSize, _ starts: [Int], _ now: Int, _ past: Set<Int>) {
        let w = s.width / 122
        var by: [Path] = Array(repeating: Path(), count: 4)
        for k in 0..<(starts.count - 1) {
            for n in starts[k]..<starts[k + 1] {
                let i = n - starts[k]
                let t = n == now ? 3 : n > now ? 0 : past.contains(n) ? 2 : 1
                let r = w * (t == 3 ? 1.1 : t == 2 ? 0.46 : 0.34)
                let x = (CGFloat(i % 122) + 0.5) * w, y = (CGFloat(k * 3 + i / 122) + 0.5) * w
                by[t].addRect(CGRect(x: x - r, y: y - r, width: 2 * r, height: 2 * r))
            }
        }
        for t in 0..<4 { c.fill(by[t], with: .color(color(t))) }
    }

    private func years(_ a: Int) -> some View {
        let from = Int(Self.age(birthday, a).prefix(4)) ?? 2000, to = min(from + 10, Int(today.prefix(4)) ?? 2026)
        return LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 8), count: 4), spacing: 8) {
            ForEach(Array(from...max(from, to)), id: \.self) { v in
                Button {
                    V2.haptic()
                    withAnimation(.snappy(duration: 0.2)) { focus = Self.text(v, 1); span = .year }
                } label: {
                    Text(String(v)).font(.system(size: 16, weight: .semibold)).monospacedDigit()
                        .frame(maxWidth: .infinity, minHeight: 44)
                        .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(Skin.soft))
                        .contentShape(Rectangle())
                }
                .buttonStyle(PressStyle())
            }
        }
    }
}
