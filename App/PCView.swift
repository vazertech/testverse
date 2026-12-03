import Charts
import SwiftUI

struct PCView: View {
    var inTab = false
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var look = Look.shared
    @State private var sleepIn = 0
    @State private var countdown: Timer?
    @State private var boardTick = 0
    @State private var day = ""
    @State private var past: DayRecord?
    @State private var pastKept = false
    @State private var pastLoading = false
    @ObservedObject private var tabs = TabState.shared

    private struct Slice: Identifiable {
        let id: Int
        let app: String
        let seconds: Double
        let color: Color
    }

    var body: some View {
        NavigationStack {
            VStack(spacing: 0) {
            if inTab { TopTitle("PC") }
            ScrollViewReader { proxy in
            ScrollView {
                VStack(alignment: .leading, spacing: PageKit.gap) {
                    VStack(alignment: .leading, spacing: 12) {
                        if !inTab { Text("Her PC").font(.system(size: 28, weight: .semibold)).padding(.top, 6) }
                        nowSection
                    }
                    daySection.id("day")
                    moreRows
                }
                .padding(.horizontal, 16)
                .padding(.top, inTab ? 18 : 0)
                .padding(.bottom, 24)
            }
            .onAppear { focus(proxy) }
            .onChange(of: tabs.pcFocus) { _, _ in focus(proxy) }
            }
            .background(Paper.page)
            .clipShape(UnevenRoundedRectangle(topLeadingRadius: inTab ? 24 : 0, bottomLeadingRadius: 0, bottomTrailingRadius: 0,
                                              topTrailingRadius: inTab ? 24 : 0, style: .continuous))
            .toolbar(.hidden, for: .navigationBar)
            .safeAreaInset(edge: .bottom) { Color.clear.frame(height: 0) }
            .refreshable {
                await link.refresh()
                if link.on { await link.loadToday() }
                if !day.isEmpty { await loadPast() }
            }
            .onReceive(NotificationCenter.default.publisher(for: .mooBoard)) { _ in boardTick += 1 }
            .task(id: day) { await loadPast() }
            }
            .background(inTab ? Color.black : Paper.page)
        }
    }

    private func focus(_ proxy: ScrollViewProxy) {
        guard let f = tabs.pcFocus else { return }
        tabs.pcFocus = nil
        if f == "day" { day = "" }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.35) {
            withAnimation(.snappy(duration: 0.3)) { proxy.scrollTo(f, anchor: .top) }
        }
    }

    private var nowSection: some View {
        PageSection("Now", icon: "power", rule: false) {
            hero
        }
    }

    private var hero: some View {
        let v = link.view
        let notes = [link.on ? "" : v.line, v.note, link.sleepNote, link.waitLine].filter { !$0.isEmpty }
        return VStack(alignment: .leading, spacing: 14) {
            HStack(spacing: 14) {
                Art(kind: link.on ? .monitor : .monitorAsleep, tint: look.accent.color)
                    .frame(width: 66, height: 66)
                VStack(alignment: .leading, spacing: 3) {
                    Text(stateWord).font(.system(size: 22, weight: .semibold)).lineLimit(1).minimumScaleFactor(0.7)
                    Text(stateSub).font(.subheadline).foregroundStyle(.secondary)
                        .lineLimit(3).fixedSize(horizontal: false, vertical: true)
                }
                Spacer(minLength: 0)
            }
            .accessibilityElement(children: .combine)
            if link.paired { button(v) }
            if !notes.isEmpty || !link.paired || !link.problem.isEmpty {
                VStack(alignment: .leading, spacing: 4) {
                    ForEach(notes, id: \.self) { Text($0) }
                    if !link.paired { Text("Pair this phone in Setup first.") }
                    if !link.problem.isEmpty { Text(link.problem).foregroundStyle(.orange) }
                }
                .font(.footnote).foregroundStyle(.secondary)
                .fixedSize(horizontal: false, vertical: true)
            }
        }
        .miniCard()
    }

    private var stateWord: String {
        if sleepIn > 0 { return "Going to sleep" }
        guard link.status != nil else { return link.paired ? "Checking…" : "Not paired" }
        if link.on { return "On" }
        return link.view.note.hasPrefix("The desk phone pressed a key") ? "Off" : "Asleep"
    }

    private var stateSub: String {
        if sleepIn > 0 { return "In \(sleepIn) s. Tap the button to keep her on." }
        guard link.status != nil else { return link.paired ? "Asking the relay" : "Pair this phone in Setup" }
        if link.on {
            if let t = link.today, isToday(t.day), let f = t.first { return "Online · at the keys since \(f)" }
            return "Online now"
        }
        let s = link.stateLine.replacingOccurrences(of: "away · ", with: "")
        if s == "away" { return "Not online" }
        return s.prefix(1).uppercased() + s.dropFirst()
    }

    @ViewBuilder private func button(_ v: WakeView) -> some View {
        if sleepIn > 0 {
            bigButton("Sleeping in \(sleepIn) · tap to cancel", "xmark", fill: Color.orange.opacity(0.16), ink: Color.orange) {
                stopCountdown()
            }
        } else if link.on {
            bigButton("Sleep", "moon.fill", fill: Color.primary, ink: Paper.page) { startCountdown() }
                .disabled(link.busy)
        } else {
            bigButton(link.busy ? "Asking the desk phone…" : v.button ? "Wake" : "Waking her…", "power",
                      fill: look.accent.color, ink: Color.white) {
                UIImpactFeedbackGenerator(style: .heavy).impactOccurred()
                Task { await link.wake() }
            }
            .disabled(link.busy || !v.button)
            .opacity(v.button || link.busy ? 1 : 0.6)
            .accessibilityLabel("Wake her PC")
        }
    }

    private func bigButton(_ title: String, _ icon: String, fill: Color, ink: Color, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Label(title, systemImage: icon)
                .font(.headline)
                .foregroundStyle(ink)
                .frame(maxWidth: .infinity, minHeight: 50)
                .background(Capsule().fill(fill))
                .contentShape(Capsule())
        }
        .buttonStyle(.plain)
    }

    private static let dayF: DateFormatter = {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd"
        return f
    }()
    private static let chipF: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "EEE d"
        return f
    }()
    private static let clockF: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "HH:mm"
        return f
    }()
    private static let dateF: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "d MMM"
        return f
    }()

    private static func ymd(_ d: Date) -> String { dayF.string(from: d) }

    private static func lastDays() -> [String] {
        let now = Date()
        return (0..<14).compactMap { Calendar.current.date(byAdding: .day, value: -$0, to: now) }.map { ymd($0) }
    }

    private func isToday(_ d: String) -> Bool { d == Self.ymd(Date()) }

    private var shown: Today? { day.isEmpty ? link.today : past?.today }

    private var shownLaptops: [Laptop] {
        if day.isEmpty { return link.laptops }
        return (past?.laptops ?? []).filter { $0.today?.day == day }
    }

    private var dayLaptops: [Today] {
        let d: String = shown?.day ?? (day.isEmpty ? Self.ymd(Date()) : day)
        return shownLaptops.compactMap(\.today).filter { $0.day == d && $0.active > 0 }
    }

    private var shownAll: Today? { Today.joined(shown, dayLaptops) }

    private var daySection: some View {
        PageSection("The day", icon: "calendar", note: dayNote) {
            dayStrip
            DayCard(day: day.isEmpty ? Self.ymd(Date()) : day, pc: shown, laptops: shownLaptops.compactMap(\.today))
            VStack(alignment: .leading, spacing: PageKit.inner) {
                if let t = shownAll { dayCards(t) } else { emptyCard }
            }
            .contentShape(Rectangle())
            .onSideSwipe { step in moveDay(step) }
            if let n = sourceNote {
                Text(n).font(.footnote).foregroundStyle(.secondary).padding(.horizontal, 4)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
    }

    private var dayNote: String {
        if day.isEmpty { return "Today" }
        return Self.dayF.date(from: day).map { Self.chipF.string(from: $0) } ?? day
    }

    private func moveDay(_ step: Int) {
        let days: [String] = Self.lastDays()
        guard !days.isEmpty else { return }
        let at: Int = day.isEmpty ? 0 : (days.firstIndex(of: day) ?? 0)
        let next: Int = min(days.count - 1, max(0, at - step))
        guard next != at else { return }
        Haptic.tap()
        day = next == 0 ? "" : days[next]
    }

    private var dayStrip: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                ForEach(Self.lastDays(), id: \.self) { d in dayChip(d) }
            }
            .padding(.horizontal, 16)
        }
        .padding(.horizontal, -16)
    }

    private func dayChip(_ d: String) -> some View {
        let key = isToday(d) ? "" : d
        let name = key.isEmpty ? "Today" : (Self.dayF.date(from: d).map { Self.chipF.string(from: $0) } ?? d)
        return FilterPill(title: name, on: key == day) { day = key }
    }

    private func loadPast() async {
        let d = day
        guard !d.isEmpty else {
            past = nil
            pastLoading = false
            return
        }
        past = DayStore.get(d)
        pastKept = past != nil
        pastLoading = true
        let got = await link.loadDay(d)
        guard !Task.isCancelled, d == day else { return }
        pastLoading = false
        if let got {
            past = got.record
            pastKept = got.kept
        }
    }

    private var sourceNote: String? {
        if day.isEmpty { return asOf }
        guard let r = past, pastKept else { return nil }
        let at = Self.clockF.string(from: r.today.fetched)
        if Self.ymd(r.today.fetched) == r.today.day {
            return "Kept on the phone at \(at) that day: it may miss the day's end."
        }
        return "Kept on the phone at \(at) on \(Self.dateF.string(from: r.today.fetched))."
    }

    private var asOf: String? {
        guard let t = link.today else { return nil }
        let dayName = isToday(t.day) ? "" : t.day
        let at = link.on ? "" : "as of " + Self.clockF.string(from: t.fetched)
        let s = [dayName, at].filter { !$0.isEmpty }.joined(separator: " · ")
        return s.isEmpty ? nil : s.prefix(1).uppercased() + s.dropFirst()
    }

    @ViewBuilder private var emptyCard: some View {
        if !day.isEmpty && pastLoading {
            ProgressView().frame(maxWidth: .infinity, minHeight: 60).miniCard()
        } else if day.isEmpty {
            ArtCard(link.on ? .monitor : .monitorAsleep, title: link.on ? "Loading…" : "Nothing kept yet",
                    text: link.on ? "" : "It shows once her PC has answered.")
        } else {
            ArtCard(.calendar, title: "Nothing kept for this day",
                    text: "The phone keeps each day it sees from now on, and her PC answers for older days when it's on.")
        }
    }

    private func cardLabel(_ s: String) -> some View {
        Text(s).font(.subheadline.weight(.semibold)).foregroundStyle(.secondary).lineLimit(1)
    }

    @ViewBuilder private func dayCards(_ t: Today) -> some View {
        screenCard(t)
        if t.hours != nil {
            HStack(spacing: PageKit.inner) {
                MiniStat(label: "Active", value: Today.span(t.active), icon: "circle.fill", tint: Color.primary)
                MiniStat(label: "Idle", value: Today.span(t.away), icon: "circle.fill", tint: Color.gray)
                MiniStat(label: "Busy", value: Today.span(t.busySeconds), icon: "circle.fill", tint: look.accent.color)
            }
            if let hours = t.hours, hours.count == 24 { hoursCard(t, hours) }
        }
    }

    private func slices(_ t: Today) -> [Slice] {
        let shades: [Double] = [1, 0.68, 0.44, 0.26]
        let named = t.apps.filter { $0.app != "Other" && $0.seconds > 0 }.sorted { $0.seconds > $1.seconds }
        var out: [Slice] = []
        for (i, a) in named.prefix(shades.count).enumerated() {
            out.append(Slice(id: i, app: a.app, seconds: a.seconds, color: look.accent.color.opacity(shades[i])))
        }
        let all = t.apps.reduce(0.0) { $0 + $1.seconds }
        let rest = all - out.reduce(0.0) { $0 + $1.seconds }
        if rest >= 60 { out.append(Slice(id: 99, app: "Everything else", seconds: rest, color: Color.gray.opacity(0.3))) }
        return out
    }

    private func screenCard(_ t: Today) -> some View {
        let parts = slices(t)
        return VStack(alignment: .leading, spacing: 14) {
            HStack {
                cardLabel("Screen time")
                Spacer()
                if let f = t.first, let l = t.last {
                    Text("\(f) – \(l)").font(.footnote).foregroundStyle(.secondary).monospacedDigit()
                }
            }
            HStack(alignment: .center, spacing: 16) {
                VStack(alignment: .leading, spacing: 6) {
                    bigSpan(t.active)
                    Text(dayLaptops.isEmpty ? "at the keys on her PC" : "at the keys, her PC and your laptop")
                        .font(.footnote).foregroundStyle(.secondary)
                    if !dayLaptops.isEmpty {
                        Text(split).font(.footnote.weight(.semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.8)
                    }
                }
                Spacer(minLength: 0)
                if !parts.isEmpty { donut(parts) }
            }
            if !parts.isEmpty {
                VStack(spacing: 10) {
                    ForEach(parts) { p in
                        HStack(spacing: 9) {
                            Circle().fill(p.color).frame(width: 9, height: 9)
                            Text(p.app).font(.subheadline).lineLimit(1)
                            Spacer(minLength: 8)
                            Text(Today.span(p.seconds)).font(.subheadline).foregroundStyle(.secondary).monospacedDigit()
                        }
                    }
                }
            }
        }
        .miniCard()
    }

    private var split: String {
        let lap: Double = dayLaptops.reduce(0.0) { $0 + $1.active }
        return "PC \(Today.span(shown?.active ?? 0)) · Laptop \(Today.span(lap))"
    }

    private func bigSpan(_ s: Double) -> some View {
        let m = Int(s / 60)
        return HStack(alignment: .firstTextBaseline, spacing: 3) {
            if m >= 60 {
                Text("\(m / 60)").font(.system(size: 36, weight: .semibold)).monospacedDigit()
                Text("h").font(.system(size: 17, weight: .semibold)).foregroundStyle(.secondary).padding(.trailing, 5)
            }
            Text("\(m % 60)").font(.system(size: 36, weight: .semibold)).monospacedDigit()
            Text("m").font(.system(size: 17, weight: .semibold)).foregroundStyle(.secondary)
        }
        .lineLimit(1)
        .minimumScaleFactor(0.6)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Today.span(s))
    }

    private func donut(_ parts: [Slice]) -> some View {
        Chart(parts) { p in
            SectorMark(angle: .value("Time", p.seconds), innerRadius: .ratio(0.64), angularInset: 1.5)
                .cornerRadius(4)
                .foregroundStyle(p.color)
        }
        .chartLegend(.hidden)
        .frame(width: 96, height: 96)
        .accessibilityHidden(true)
    }

    private func hoursCard(_ t: Today, _ hours: [Today.Hour]) -> some View {
        let slots: [DialHour] = Self.dial(hours)
        return VStack(alignment: .leading, spacing: 12) {
            cardLabel("By the hour")
            HStack(alignment: .center, spacing: 16) {
                DayDial(hours: slots, now: nowHour(t), color: look.accent.color)
                    .frame(width: 124, height: 124)
                VStack(alignment: .leading, spacing: 8) {
                    dialKey("Busy", Self.count(slots, .busy), look.accent.color)
                    dialKey("At the keys", Self.count(slots, .active), Color.primary.opacity(0.78))
                    dialKey("Idle", Self.count(slots, .idle), Color.gray.opacity(0.4))
                    dialKey("Off", Self.count(slots, .off), Color.primary.opacity(0.1))
                }
                .frame(maxWidth: .infinity, alignment: .leading)
            }
            .accessibilityElement(children: .combine)
            distribution(hours)
            Text(t.busySpans.isEmpty ? "No busy hour yet: busy is an hour with 50 minutes or more at the keys."
                 : "Busy \(t.busySpans): hours with 50 minutes or more at the keys. Idle: no key or mouse for a while, or locked.")
                .font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
        }
        .miniCard()
    }

    private static func dial(_ hours: [Today.Hour]) -> [DialHour] {
        var out: [DialHour] = Array(repeating: DialHour(), count: 24)
        for h in hours where h.hour >= 0 && h.hour < 24 {
            let share: Double = min(1, max(0, h.active / 3600))
            if h.busy {
                out[h.hour] = DialHour(kind: .busy, share: 1)
            } else if h.active >= 60 && h.active >= h.idle {
                out[h.hour] = DialHour(kind: .active, share: share)
            } else if h.idle >= 60 || h.active >= 60 {
                out[h.hour] = DialHour(kind: .idle, share: share)
            }
        }
        return out
    }

    private static func count(_ slots: [DialHour], _ kind: DialHour.Kind) -> Int {
        slots.filter { $0.kind == kind }.count
    }

    private func nowHour(_ t: Today) -> Double? {
        guard day.isEmpty, isToday(t.day) else { return nil }
        let c = Calendar.current.dateComponents([.hour, .minute], from: Date())
        return Double(c.hour ?? 0) + Double(c.minute ?? 0) / 60
    }

    private func dialKey(_ name: String, _ hours: Int, _ tint: Color) -> some View {
        HStack(spacing: 8) {
            RoundedRectangle(cornerRadius: 3, style: .continuous).fill(tint).frame(width: 10, height: 10)
            Text(name).font(.footnote).foregroundStyle(.secondary).lineLimit(1)
            Spacer(minLength: 6)
            Text("\(hours) h").font(.footnote.weight(.semibold)).monospacedDigit()
        }
    }

    private func distribution(_ hours: [Today.Hour]) -> some View {
        Chart {
            ForEach(hours, id: \.hour) { h in
                BarMark(x: .value("Hour", String(h.hour)), y: .value("Minutes", h.active / 60))
                    .foregroundStyle(by: .value("Kind", h.busy ? "Busy" : "Active"))
                BarMark(x: .value("Hour", String(h.hour)), y: .value("Minutes", h.idle / 60))
                    .foregroundStyle(by: .value("Kind", "Idle"))
            }
        }
        .chartForegroundStyleScale(["Active": Color.primary.opacity(0.78), "Busy": look.accent.color, "Idle": Color.gray.opacity(0.28)])
        .chartXAxis { AxisMarks(values: ["0", "6", "12", "18", "23"]) }
        .chartYScale(domain: 0...60)
        .chartYAxis { AxisMarks(values: [0, 30, 60]) }
        .chartLegend(.hidden)
        .frame(height: 110)
    }

    @ViewBuilder private var moreRows: some View {
        let lap = !shownLaptops.isEmpty
        if lap || inTab {
            VStack(spacing: 0) {
                if lap {
                    NavigationLink { subPage("Office laptop") { laptopSection } } label: {
                        moreRow("Office laptop", "laptopcomputer",
                                shownLaptops.first?.today.map { Today.span($0.active) + " at the keys" } ?? "Its day")
                    }
                }
                if lap && inTab { Divider().padding(.leading, 54) }
                if inTab {
                    NavigationLink { subPage("Widgets") { widgets } } label: {
                        moreRow("Widgets", "square.grid.2x2", "What's on your Home Screen")
                    }
                }
            }
            .buttonStyle(.plain)
            .miniCard(0)
        }
    }

    private func moreRow(_ title: String, _ icon: String, _ sub: String) -> some View {
        HStack(spacing: 12) {
            Image(systemName: icon).font(.system(size: 15, weight: .semibold)).foregroundStyle(.secondary).frame(width: 30)
            VStack(alignment: .leading, spacing: 2) {
                Text(title).font(.body.weight(.semibold))
                Text(sub).font(.footnote).foregroundStyle(.secondary).lineLimit(1)
            }
            Spacer(minLength: 8)
            Image(systemName: "chevron.right").font(.footnote.weight(.semibold)).foregroundStyle(.tertiary)
        }
        .padding(.horizontal, 12)
        .padding(.vertical, 12)
        .contentShape(Rectangle())
    }

    private func subPage<C: View>(_ title: String, @ViewBuilder _ c: () -> C) -> some View {
        ScrollView {
            VStack(alignment: .leading, spacing: PageKit.gap) { c() }
                .padding(.horizontal, 16)
                .padding(.bottom, 24)
        }
        .background(Paper.page)
        .navigationTitle(title)
        .navigationBarTitleDisplayMode(.inline)
        .toolbar(.visible, for: .navigationBar)
    }

    private var laptopSection: some View {
        PageSection("Office laptop", icon: "laptopcomputer") {
            ForEach(shownLaptops) { laptopCard($0) }
        }
    }

    private func laptopCard(_ l: Laptop) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack(alignment: .center, spacing: 14) {
                Art(kind: .laptop, tint: look.accent.color).frame(width: 58, height: 58)
                VStack(alignment: .leading, spacing: 3) {
                    cardLabel(l.name)
                    if let t = l.today {
                        Text(Today.span(t.active)).font(.system(size: 22, weight: .semibold)).monospacedDigit()
                            .lineLimit(1).minimumScaleFactor(0.7)
                        laptopLine(t)
                    }
                }
                Spacer(minLength: 0)
            }
            .accessibilityElement(children: .combine)
            if let t = l.today {
                ForEach(t.apps.prefix(3), id: \.self) { a in
                    HStack {
                        Text(a.app).lineLimit(1)
                        Spacer()
                        Text(Today.span(a.seconds)).foregroundStyle(.secondary).monospacedDigit()
                    }
                    .font(.subheadline)
                }
            } else {
                Text("Nothing from it yet: MooLaptop.bat sends its day every 5 minutes.")
                    .font(.subheadline).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            if let s = l.synced {
                Text("Sent to her PC at \(s).").font(.footnote).foregroundStyle(.secondary)
            }
        }
        .miniCard()
    }

    @ViewBuilder private func laptopLine(_ t: Today) -> some View {
        let text: String = laptopText(t)
        if !text.isEmpty {
            Text(text).font(.footnote).foregroundStyle(.secondary).monospacedDigit().lineLimit(1)
        }
    }

    private func laptopText(_ t: Today) -> String {
        var bits: [String] = []
        if let f = t.first, let e = t.last { bits.append("\(f) – \(e)") }
        if !isToday(t.day) { bits.append(t.day) }
        return bits.joined(separator: " · ")
    }

    private var widgets: some View {
        let e = MooEntry(date: Date(), board: Board.saved(), linked: MooGroup.defaults != nil, accent: look.accent.color,
                         game: GameBoard.saved())
        return PageSection("Widgets", icon: "square.grid.2x2", trailing: {
            SectionLink(title: "All") { MooRoute.open("widgets") }
        }, content: {
            HStack(spacing: 12) {
                WidgetFrame(size: .small, opens: "gym") { GymView(entry: e, family: .systemSmall) }
                WidgetFrame(size: .small, opens: "updates") { TodoView(entry: e, family: .systemSmall) }
            }
            .id(boardTick)
            .frame(maxWidth: .infinity)
            HStack(spacing: PageKit.inner) {
                entryTile("Widgets", "All of them, and how to add them", .tiles) { MooRoute.open("widgets") }
                entryTile("Tools", "\(ToolList.all.count) that work on the phone", .toolbox) { MooRoute.open("tools") }
            }
        })
    }

    private func entryTile(_ title: String, _ sub: String, _ kind: ArtKind, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            VStack(alignment: .leading, spacing: 8) {
                HStack(alignment: .top) {
                    Art(kind: kind, tint: look.accent.color).frame(width: 42, height: 42)
                    Spacer()
                    Image(systemName: "chevron.right").font(.footnote.weight(.semibold)).foregroundStyle(.tertiary)
                }
                VStack(alignment: .leading, spacing: 2) {
                    Text(title).font(.headline)
                    Text(sub).font(.footnote).foregroundStyle(.secondary).lineLimit(2).multilineTextAlignment(.leading)
                        .fixedSize(horizontal: false, vertical: true)
                }
            }
            .foregroundStyle(Color.primary)
            .miniCard()
            .contentShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
        }
        .buttonStyle(.plain)
        .accessibilityLabel(title + ", " + sub)
    }

    private func startCountdown() {
        UIImpactFeedbackGenerator(style: .medium).impactOccurred()
        sleepIn = 5
        countdown?.invalidate()
        countdown = Timer.scheduledTimer(withTimeInterval: 1, repeats: true) { _ in
            Task { @MainActor in
                sleepIn -= 1
                if sleepIn <= 0 {
                    stopCountdown()
                    await link.sleepPC()
                }
            }
        }
    }

    private func stopCountdown() {
        countdown?.invalidate()
        countdown = nil
        sleepIn = 0
    }
}

extension Today {
    static func joined(_ pc: Today?, _ others: [Today]) -> Today? {
        let all: [Today] = (pc.map { [$0] } ?? []) + others
        guard let base = all.first else { return nil }
        if all.count == 1 { return base }
        var secs: [String: Double] = [:]
        for t in all { for a in t.apps { secs[a.app, default: 0] += a.seconds } }
        let apps: [Use] = secs.map { Use(app: $0.key, seconds: $0.value) }.sorted { $0.seconds > $1.seconds }
        var hours: [Hour]? = nil
        var idle: Double = all.reduce(0.0) { $0 + $1.away }
        if all.contains(where: { $0.hours != nil }) {
            var act = [Double](repeating: 0, count: 24), idl = [Double](repeating: 0, count: 24)
            for t in all {
                for h in t.hours ?? [] where h.hour >= 0 && h.hour < 24 {
                    act[h.hour] += h.active
                    idl[h.hour] += h.idle
                }
            }
            let joined: [Hour] = (0..<24).map { i in
                let a: Double = min(3600, act[i])
                return Hour(hour: i, active: a, idle: min(max(0, 3600 - a), idl[i]))
            }
            hours = joined
            idle = joined.reduce(0.0) { $0 + $1.idle }
        }
        return Today(joinedDay: base.day, active: all.reduce(0.0) { $0 + $1.active },
                     first: all.compactMap(\.first).min(), last: all.compactMap(\.last).max(), apps: apps,
                     fetched: all.map(\.fetched).max() ?? base.fetched, idle: idle, hours: hours)
    }

    private init(joinedDay day: String, active: Double, first: String?, last: String?, apps: [Use], fetched: Date,
                 idle: Double, hours: [Hour]?) {
        self.day = day
        self.active = active
        self.first = first
        self.last = last
        self.apps = apps
        self.fetched = fetched
        self.idle = idle
        self.locked = 0
        self.hours = hours
    }
}
