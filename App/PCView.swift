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
    @ObservedObject private var log = DayLog.shared
    @State private var records: [String: DayRecord] = [:]

    private struct Slice: Identifiable {
        let id: Int
        let app: String
        let seconds: Double
        let color: Color
    }

    var body: some View {
        NavigationStack {
            VStack(spacing: 0) {
            if inTab { TopTitle("PC") { powerButton } }
            ScrollViewReader { proxy in
            ScrollView {
                VStack(alignment: .leading, spacing: 12) {
                    if !inTab {
                        HStack {
                            Text("Her PC").font(.system(size: 28, weight: .semibold))
                            Spacer()
                            powerButton
                        }
                        .padding(.top, 6)
                    }
                    pageHead("Now")
                    stateCard
                    pageHead("Work time")
                    workCard.id("day")
                    pageHead(dayTitle)
                    daySection
                    moreRows
                }
                .padding(.horizontal, 16)
                .padding(.top, 4)
                .padding(.bottom, 24)
            }
            .onAppear { focus(proxy) }
            .onChange(of: tabs.pcFocus) { _, _ in focus(proxy) }
            }
            .background(PCLook.ground)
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
            .task { await fillWeeks() }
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

    private func pageHead(_ s: String) -> some View {
        Text(s).font(.system(size: 22, weight: .semibold)).padding(.horizontal, 4).padding(.top, 8)
            .accessibilityAddTraits(.isHeader)
    }

    private var away: Bool { link.status != nil && !link.on }

    private var stateTint: Color { sleepIn > 0 ? .orange : link.on ? .green : .gray }

    private var stateCard: some View {
        VStack(alignment: .leading, spacing: 0) {
            HealthHead(title: "Her PC", icon: "desktopcomputer", tint: stateTint, when: stateWhen)
            HStack(alignment: .firstTextBaseline, spacing: 6) {
                Text(stateWord).font(.system(size: 34, weight: .semibold)).lineLimit(1).minimumScaleFactor(0.6)
                if sleepIn > 0 {
                    Text("in \(sleepIn) s").font(.system(size: 17, weight: .semibold)).foregroundStyle(.secondary).monospacedDigit()
                }
            }
            .padding(.top, 20)
            VStack(alignment: .leading, spacing: 4) {
                ForEach(stateNotes, id: \.self) { Text($0) }
                if !link.problem.isEmpty { Text(link.problem).foregroundStyle(.orange) }
            }
            .font(.footnote).foregroundStyle(.secondary)
            .fixedSize(horizontal: false, vertical: true)
            .padding(.top, 6)
        }
        .healthCard()
        .animation(.easeInOut(duration: 0.25), value: stateWord)
        .accessibilityElement(children: .combine)
    }

    private var stateWhen: String {
        guard link.status != nil else { return "" }
        if link.on { return "Now" }
        let s = link.stateLine, seen = "away · last seen "
        return s.hasPrefix(seen) ? "Seen " + s.dropFirst(seen.count) : ""
    }

    private var stateNotes: [String] {
        guard link.paired else { return ["Pair this phone in Setup first."] }
        let v = link.view
        var out: [String] = []
        if sleepIn > 0 {
            out.append("Tap the power button to keep her on.")
        } else if link.on {
            if let t = link.today, isToday(t.day), let f = t.first { out.append("At the keys since \(f) today.") }
            out.append("The power button puts her to sleep, with 5 s to change your mind.")
        } else if link.status != nil {
            if !v.line.isEmpty { out.append(v.line.prefix(1).uppercased() + v.line.dropFirst()) }
            else if v.button { out.append("The power button wakes her through the desk phone.") }
        }
        out += [v.note, link.sleepNote, link.waitLine].filter { !$0.isEmpty }
        return out
    }

    @ViewBuilder private var powerButton: some View {
        if link.paired {
            let canWake = link.view.button
            Button {
                if sleepIn > 0 {
                    stopCountdown()
                } else if link.on {
                    startCountdown()
                } else {
                    UIImpactFeedbackGenerator(style: .heavy).impactOccurred()
                    Task { await link.wake() }
                }
            } label: {
                ZStack {
                    Circle().fill(sleepIn > 0 ? Color.orange : away ? look.accent.color : Color.white.opacity(0.14))
                    if link.busy {
                        ProgressView().tint(.white)
                    } else if sleepIn > 0 {
                        Text("\(sleepIn)").font(.system(size: 17, weight: .semibold)).monospacedDigit().foregroundStyle(.white)
                    } else {
                        Image(systemName: "power").font(.system(size: 17, weight: .semibold)).foregroundStyle(.white)
                    }
                }
                .frame(width: 40, height: 40)
                .contentShape(Circle())
            }
            .buttonStyle(.plain)
            .disabled(link.busy || (!link.on && sleepIn == 0 && !canWake))
            .opacity(!link.on && !canWake && !link.busy ? 0.5 : 1)
            .accessibilityLabel(sleepIn > 0 ? "Keep her on" : link.on ? "Put her PC to sleep" : "Wake her PC")
        }
    }

    private var stateWord: String {
        if sleepIn > 0 { return "Going to sleep" }
        guard link.status != nil else { return link.paired ? "Checking…" : "Not paired" }
        if link.on { return "On" }
        return link.view.note.hasPrefix("The desk phone pressed a key") ? "Off" : "Asleep"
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
    private static let longF: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "EEEE d MMM"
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
        VStack(alignment: .leading, spacing: PageKit.inner) {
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

    private var dayTitle: String {
        if day.isEmpty { return "Today" }
        if let y = Calendar.current.date(byAdding: .day, value: -1, to: Date()), day == Self.ymd(y) { return "Yesterday" }
        return Self.dayF.date(from: day).map { Self.longF.string(from: $0) } ?? day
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

    private struct WorkDay: Identifiable {
        let id: String
        let minutes: Double
    }

    private func parts(_ d: String) -> (Today?, [Today]) {
        if isToday(d) {
            let pc = link.today.flatMap { $0.day == d ? $0 : nil }
            return (pc, link.laptops.compactMap(\.today).filter { $0.day == d })
        }
        guard let r = (d == day ? past : nil) ?? records[d] else { return (nil, []) }
        return (r.today.day == d ? r.today : nil, r.laptops.compactMap(\.today).filter { $0.day == d })
    }

    private var workDays: [WorkDay] {
        Self.lastDays().reversed().map { d in
            let (pc, laps) = parts(d)
            let w: Double = pc == nil && laps.isEmpty ? 0 : DayLog.totals(log.hours(day: d, pc: pc, laptops: laps)).work
            return WorkDay(id: d, minutes: w)
        }
    }

    private static let letterF: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "EEEEE"
        return f
    }()

    private var workCard: some View {
        let days: [WorkDay] = workDays
        let sel: String = day.isEmpty ? Self.ymd(Date()) : day
        let worked: [Double] = days.map(\.minutes).filter { $0 >= 1 }
        let avg: Double = worked.isEmpty ? 0 : worked.reduce(0, +) / Double(worked.count)
        let cur: Double = days.first { $0.id == sel }?.minutes ?? 0
        let tint: Color = PCLook.work
        let last7: Double = days.suffix(7).reduce(0.0) { $0 + $1.minutes }
        let before7: Double = days.prefix(max(0, days.count - 7)).reduce(0.0) { $0 + $1.minutes }
        return VStack(alignment: .leading, spacing: 0) {
            HealthHead(title: "Work time", icon: "briefcase.fill", tint: tint, when: dayNote)
            bigSpan(cur * 60).padding(.top, 20)
            Text(againstAverage(cur, avg, today: sel == Self.ymd(Date())))
                .font(.footnote).foregroundStyle(.secondary)
                .fixedSize(horizontal: false, vertical: true)
                .padding(.top, 4)
            Chart {
                ForEach(days) { w in
                    BarMark(x: .value("Day", w.id), y: .value("Hours", max(w.minutes, 6) / 60), width: .ratio(0.6))
                        .cornerRadius(4)
                        .foregroundStyle(w.id == sel ? tint : tint.opacity(w.minutes >= 1 ? 0.26 : 0.1))
                }
                if avg > 0 {
                    RuleMark(y: .value("Average", avg / 60))
                        .lineStyle(StrokeStyle(lineWidth: 1, dash: [3, 3]))
                        .foregroundStyle(Color.secondary.opacity(0.6))
                }
            }
            .chartXAxis {
                AxisMarks(values: days.map(\.id)) { v in
                    AxisValueLabel {
                        let d: String = v.as(String.self) ?? ""
                        Text(Self.dayF.date(from: d).map { Self.letterF.string(from: $0) } ?? "")
                            .font(.caption2.weight(d == sel ? .bold : .regular))
                            .foregroundStyle(d == sel ? Color.primary : Color.secondary)
                    }
                }
            }
            .chartYAxis {
                AxisMarks(position: .trailing, values: .automatic(desiredCount: 3)) { v in
                    AxisGridLine().foregroundStyle(Color.primary.opacity(0.06))
                    AxisValueLabel { Text("\(v.as(Double.self).map { Int($0.rounded()) } ?? 0) h").font(.caption2) }
                }
            }
            .chartOverlay { proxy in
                GeometryReader { g in
                    Rectangle().fill(Color.clear).contentShape(Rectangle())
                        .gesture(SpatialTapGesture().onEnded { e in
                            guard let plot = proxy.plotFrame else { return }
                            let x: CGFloat = e.location.x - g[plot].origin.x
                            if let d: String = proxy.value(atX: x) { pick(d) }
                        })
                }
            }
            .frame(height: 140)
            .padding(.top, 14)
            .accessibilityElement(children: .ignore)
            .accessibilityLabel("Work time, last two weeks. " + dayNote + ": " + DayLog.span(cur))
            .accessibilityAdjustableAction { dir in moveDay(dir == .increment ? 1 : -1) }
            if last7 + before7 >= 1 {
                HStack(spacing: 0) {
                    smallStat("Last 7 days", DayLog.span(last7), tint)
                    smallStat("The 7 before", DayLog.span(before7), .secondary)
                }
                .padding(.top, 14)
            }
        }
        .healthCard()
    }

    private func againstAverage(_ cur: Double, _ avg: Double, today: Bool) -> String {
        let mean: String = avg >= 1 ? "your two-week average of " + DayLog.span(avg) : ""
        if today { return mean.isEmpty ? "So far today." : "So far today. That's against " + mean + "." }
        if cur < 1 { return "No work time this day." }
        guard !mean.isEmpty else { return "Time at her PC or your laptop." }
        let d: Double = cur - avg
        if abs(d) < 10 { return "About " + mean + "." }
        return DayLog.span(abs(d)) + (d > 0 ? " over " : " under ") + mean + "."
    }

    private func smallStat(_ name: String, _ value: String, _ tint: Color) -> some View {
        VStack(alignment: .leading, spacing: 3) {
            HStack(spacing: 5) {
                Circle().fill(tint).frame(width: 7, height: 7)
                Text(name).font(.footnote).foregroundStyle(.secondary).lineLimit(1)
            }
            Text(value).font(.system(size: 17, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.7)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .accessibilityElement(children: .combine)
    }

    private func pick(_ d: String) {
        let key = isToday(d) ? "" : d
        guard key != day else { return }
        Haptic.tap()
        withAnimation(.snappy(duration: 0.25)) { day = key }
    }

    private func fillWeeks() async {
        records = DayStore.all()
        let days: [String] = Array(Self.lastDays().dropFirst())
        for d in days where !PCWeeks.asked.contains(d) {
            guard records[d] == nil || d == days.first else { continue }
            PCWeeks.asked.insert(d)
            guard let got = await link.loadDay(d) else { continue }
            if Task.isCancelled { return }
            records[d] = got.record
        }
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
            ProgressView().frame(maxWidth: .infinity, minHeight: 60).healthCard()
        } else {
            VStack(alignment: .leading, spacing: 0) {
                HealthHead(title: "Screen time", icon: "hourglass", tint: PCLook.screen)
                Text(day.isEmpty && link.on ? "Loading…" : "No Data").font(.system(size: 24, weight: .semibold)).padding(.top, 20)
                let why: String = !day.isEmpty
                    ? "The phone keeps each day it sees from now on, and her PC answers for older days when it's on."
                    : link.on ? "" : "It shows once her PC has answered."
                if !why.isEmpty {
                    Text(why).font(.footnote).foregroundStyle(.secondary)
                        .fixedSize(horizontal: false, vertical: true).padding(.top, 4)
                }
            }
            .healthCard()
        }
    }

    @ViewBuilder private func dayCards(_ t: Today) -> some View {
        screenCard(t)
        if t.hours != nil {
            keysCard(t)
            if let hours = t.hours, hours.count == 24 { hoursCard(t, hours) }
        }
    }

    private func slices(_ t: Today) -> [Slice] {
        let shades: [Double] = [1, 0.66, 0.42, 0.24]
        let named = t.apps.filter { $0.app != "Other" && $0.seconds > 0 }.sorted { $0.seconds > $1.seconds }
        var out: [Slice] = []
        for (i, a) in named.prefix(shades.count).enumerated() {
            out.append(Slice(id: i, app: a.app, seconds: a.seconds, color: PCLook.screen.opacity(shades[i])))
        }
        let all = t.apps.reduce(0.0) { $0 + $1.seconds }
        let rest = all - out.reduce(0.0) { $0 + $1.seconds }
        if rest >= 60 { out.append(Slice(id: 99, app: "Everything else", seconds: rest, color: Color.gray.opacity(0.3))) }
        return out
    }

    private func screenCard(_ t: Today) -> some View {
        let parts = slices(t)
        let span: String = t.first.flatMap { f in t.last.map { f + " – " + $0 } } ?? ""
        return VStack(alignment: .leading, spacing: 0) {
            HealthHead(title: "Screen time", icon: "hourglass", tint: PCLook.screen, when: span)
            bigSpan(t.active).padding(.top, 20)
            Text(dayLaptops.isEmpty ? "At the keys on her PC." : split)
                .font(.footnote).foregroundStyle(.secondary).monospacedDigit()
                .lineLimit(1).minimumScaleFactor(0.8)
                .padding(.top, 4)
            if !parts.isEmpty {
                appBar(parts).padding(.top, 14)
                VStack(spacing: 10) {
                    ForEach(parts) { p in
                        HStack(spacing: 9) {
                            Circle().fill(p.color).frame(width: 9, height: 9)
                            Text(p.app).font(.subheadline).lineLimit(1)
                            Spacer(minLength: 8)
                            Text(Today.span(p.seconds)).font(.subheadline).foregroundStyle(.secondary).monospacedDigit()
                        }
                        .accessibilityElement(children: .combine)
                    }
                }
                .padding(.top, 14)
            }
        }
        .healthCard()
    }

    private var split: String {
        let lap: Double = dayLaptops.reduce(0.0) { $0 + $1.active }
        return "Her PC \(Today.span(shown?.active ?? 0)) · your laptop \(Today.span(lap))"
    }

    private func bigSpan(_ s: Double) -> some View {
        let m = Int(s / 60)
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

    private func appBar(_ parts: [Slice]) -> some View {
        let total: Double = max(1, parts.reduce(0.0) { $0 + $1.seconds })
        return GeometryReader { g in
            let room: CGFloat = max(0, g.size.width - CGFloat(parts.count - 1) * 2)
            HStack(spacing: 2) {
                ForEach(parts) { p in
                    p.color.frame(width: max(3, room * CGFloat(p.seconds / total)))
                }
            }
        }
        .frame(height: 10)
        .clipShape(Capsule())
        .accessibilityHidden(true)
    }

    private func keysCard(_ t: Today) -> some View {
        VStack(alignment: .leading, spacing: 0) {
            HealthHead(title: "At the keys", icon: "keyboard", tint: PCLook.keys)
            HStack(spacing: 0) {
                smallStat("Active", Today.span(t.active), Color.primary.opacity(0.78))
                smallStat("Idle", Today.span(t.away), Color.gray.opacity(0.4))
                smallStat("Busy", Today.span(t.busySeconds), PCLook.busy)
            }
            .padding(.top, 14)
        }
        .healthCard()
    }

    private func hoursCard(_ t: Today, _ hours: [Today.Hour]) -> some View {
        let slots: [DialHour] = Self.dial(hours)
        return VStack(alignment: .leading, spacing: 12) {
            HealthHead(title: "By the hour", icon: "clock.fill", tint: PCLook.busy, when: t.busySpans.isEmpty ? "" : "Busy " + t.busySpans)
            HStack(alignment: .center, spacing: 16) {
                DayDial(hours: slots, now: nowHour(t), color: PCLook.busy)
                    .frame(width: 124, height: 124)
                VStack(alignment: .leading, spacing: 8) {
                    dialKey("Busy", Self.count(slots, .busy), PCLook.busy)
                    dialKey("At the keys", Self.count(slots, .active), Color.primary.opacity(0.78))
                    dialKey("Idle", Self.count(slots, .idle), Color.gray.opacity(0.4))
                    dialKey("Off", Self.count(slots, .off), Color.primary.opacity(0.1))
                }
                .frame(maxWidth: .infinity, alignment: .leading)
            }
            .accessibilityElement(children: .combine)
            distribution(hours)
            Text(t.busySpans.isEmpty ? "No busy hour yet: busy is an hour with 50 minutes or more at the keys."
                 : "Busy: an hour with 50 minutes or more at the keys. Idle: no key or mouse for a while, or locked.")
                .font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
        }
        .healthCard()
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
        .chartForegroundStyleScale(["Active": Color.primary.opacity(0.78), "Busy": PCLook.busy, "Idle": Color.gray.opacity(0.28)])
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
            .healthCard(0)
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
        .background(PCLook.ground)
        .navigationTitle(title)
        .navigationBarTitleDisplayMode(.inline)
        .toolbar(.visible, for: .navigationBar)
    }

    private var laptopSection: some View {
        VStack(alignment: .leading, spacing: 12) {
            ForEach(shownLaptops) { laptopCard($0) }
        }
        .padding(.top, 8)
    }

    private func laptopCard(_ l: Laptop) -> some View {
        VStack(alignment: .leading, spacing: 0) {
            HealthHead(title: l.name, icon: "laptopcomputer", tint: PCLook.screen, when: l.today.map(laptopText) ?? "")
            if let t = l.today {
                bigSpan(t.active).padding(.top, 20)
                VStack(spacing: 10) {
                    ForEach(t.apps.prefix(3), id: \.self) { a in
                        HStack {
                            Text(a.app).lineLimit(1)
                            Spacer()
                            Text(Today.span(a.seconds)).foregroundStyle(.secondary).monospacedDigit()
                        }
                        .font(.subheadline)
                    }
                }
                .padding(.top, 14)
            } else {
                Text("No Data").font(.system(size: 24, weight: .semibold)).padding(.top, 20)
                Text("MooLaptop.bat sends its day every 5 minutes while it's on.")
                    .font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true).padding(.top, 4)
            }
            if let s = l.synced {
                Text("Sent at \(s).").font(.footnote).foregroundStyle(.secondary).padding(.top, 10)
            }
        }
        .healthCard()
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
            .healthCard()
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

enum PCLook {
    static let ground = Color(uiColor: .systemGroupedBackground)
    static let work = Color.blue
    static let screen = Color.indigo
    static let keys = Color.teal
    static let busy = Color.orange
}

private enum PCWeeks {
    static var asked = Set<String>()
}

struct HealthHead: View {
    let title: String
    let icon: String
    let tint: Color
    var when = ""
    var opens = false

    var body: some View {
        HStack(spacing: 6) {
            Image(systemName: icon).font(.system(size: 15, weight: .semibold))
            Text(title).font(.system(size: 16, weight: .semibold)).lineLimit(1)
            Spacer(minLength: 8)
            if !when.isEmpty {
                Text(when).font(.subheadline).foregroundStyle(.secondary).monospacedDigit().lineLimit(1)
            }
            if opens {
                Image(systemName: "chevron.right").font(.system(size: 13, weight: .semibold)).foregroundStyle(.tertiary)
            }
        }
        .foregroundStyle(tint)
    }
}

extension View {
    func healthCard(_ pad: CGFloat = 16) -> some View {
        padding(.horizontal, pad)
            .padding(.vertical, pad == 0 ? 0 : 14)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(RoundedRectangle(cornerRadius: 18, style: .continuous).fill(Paper.card))
    }
}
