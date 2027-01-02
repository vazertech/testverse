import CoreLocation
import SwiftUI

struct RingClock: View {
    let frac: Double
    let text: String
    let label: String
    var size: CGFloat = 250
    @ObservedObject private var look = Look.shared

    var body: some View {
        let chars = max(4, text.count)
        let dot = min(5.4, (size * 0.66) / (CGFloat(chars) * 6 * 1.45))
        ZStack {
            Circle().stroke(Color.primary.opacity(0.08), lineWidth: 10)
            Circle().trim(from: 0, to: max(0.001, min(1, frac)))
                .stroke(look.accent.color, style: StrokeStyle(lineWidth: 10, lineCap: .round))
                .rotationEffect(.degrees(-90))
                .animation(.linear(duration: 0.25), value: frac)
            VStack(spacing: 12) {
                DotDigits(text: text, dot: dot, gap: dot * 0.45)
                Text(label).font(.footnote.weight(.semibold)).foregroundStyle(.secondary)
            }
        }
        .frame(width: size, height: size)
        .frame(maxWidth: .infinity)
        .padding(.vertical, 6)
    }
}

struct CountdownTool: View {
    let key: String
    let title: String
    let presets: [Double]
    let step: Double
    let done: String
    let note: String
    @AppStorage private var len: Double
    @AppStorage private var end: Double
    @AppStorage private var left: Double
    @State private var now = Date()
    @State private var rang = false

    init(key: String, title: String, presets: [Double], step: Double, start: Double, done: String, note: String) {
        self.key = key
        self.title = title
        self.presets = presets
        self.step = step
        self.done = done
        self.note = note
        _len = AppStorage(wrappedValue: start, "tools.\(key).len")
        _end = AppStorage(wrappedValue: 0, "tools.\(key).end")
        _left = AppStorage(wrappedValue: 0, "tools.\(key).left")
    }

    private var running: Bool { end > 0 }
    private var paused: Bool { !running && left > 0 }
    private func remaining(_ d: Date) -> Double {
        if running { return max(0, end - d.timeIntervalSince1970) }
        return paused ? left : len
    }

    var body: some View {
        let r = remaining(now)
        ToolPage(title: title) {
            if Skin.v2 {
                LiveTimerCard(icon: "timer", title: label, left: r, whole: max(len, r), on: running, held: paused, set: $len, step: step,
                              most: max(presets.max() ?? 0, 3600) * 1.5, nudge: nudge, start: start, pause: pause, stop: reset)
                if !running && !paused { ChipPicker(items: presets, pick: $len) { Fmt.short($0) } }
                if let w = LiveTimer.missing(key) { Text(w).font(.caption).foregroundStyle(.secondary).multilineTextAlignment(.center) }
            } else { ToolCard {
                RingClock(frac: len > 0 ? r / max(len, r) : 0, text: Fmt.clock(r), label: label)
                if let w = LiveTimer.missing(key) {
                    Text(w).font(.caption).foregroundStyle(.secondary).multilineTextAlignment(.center)
                }
                if !running && !paused {
                    ChipPicker(items: presets, pick: $len) { Fmt.short($0) }
                }
                HStack(spacing: 10) {
                    WideButton(title: "− " + Fmt.short(step), quiet: true) { nudge(-step) }
                    WideButton(title: "+ " + Fmt.short(step), quiet: true) { nudge(step) }
                }
                HStack(spacing: 10) {
                    if running {
                        WideButton(title: "Pause", icon: "pause.fill") { pause() }
                    } else {
                        WideButton(title: paused ? "Go on" : "Start", icon: "play.fill") { start() }
                    }
                    if running || paused { WideButton(title: "Reset", quiet: true) { reset() } }
                }
            } }
            ToolFootnote(text: note)
        }
        .onAppear { LiveTimer.show(key, start: false) }
        .onReceive(ToolClock.tick) { d in
            now = d
            if running && end <= d.timeIntervalSince1970 { finish() }
        }
    }

    private var label: String {
        if running {
            let f = DateFormatter()
            f.timeStyle = .short
            return "Ends at " + f.string(from: Date(timeIntervalSince1970: end))
        }
        if paused { return "Paused" }
        return rang ? done : "Ready"
    }

    private func start() {
        let secs = paused ? left : len
        guard secs > 0 else { return }
        let e = Date().addingTimeInterval(secs)
        end = e.timeIntervalSince1970
        left = 0
        rang = false
        now = Date()
        Haptic.bump()
        LiveTimer.ringCountdown(key, title: done, len: len, at: e)
        LiveTimer.show(key)
    }

    private func pause() {
        left = remaining(Date())
        end = 0
        Notify.cancel(["tools.\(key)"])
        LiveTimer.show(key)
    }

    private func reset() {
        end = 0
        left = 0
        rang = false
        Notify.cancel(["tools.\(key)"])
        LiveTimer.show(key)
    }

    private func finish() {
        end = 0
        left = 0
        rang = true
        Haptic.done()
        LiveTimer.show(key)
    }

    private func nudge(_ d: Double) {
        if running {
            end = max(Date().timeIntervalSince1970 + 1, end + d)
            LiveTimer.ringCountdown(key, title: done, len: len, at: Date(timeIntervalSince1970: end))
        } else if paused {
            left = max(1, left + d)
        } else {
            len = max(step, len + d)
        }
        Haptic.tap()
        LiveTimer.show(key)
    }
}

struct FocusTool: View {
    @AppStorage("tools.focus.len") private var focusMin: Double = 25
    @AppStorage("tools.focus.short") private var shortMin: Double = 5
    @AppStorage("tools.focus.long") private var longMin: Double = 15
    @AppStorage("tools.focus.phase") private var phase = "focus"
    @AppStorage("tools.focus.end") private var end: Double = 0
    @AppStorage("tools.focus.left") private var left: Double = 0
    @AppStorage("tools.focus.round") private var round = 0
    @State private var now = Date()
    @ObservedObject private var look = Look.shared

    private var mins: Double { phase == "focus" ? focusMin : phase == "short" ? shortMin : longMin }
    private var len: Double { min(1440, max(1, mins)) * 60 }
    private var running: Bool { end > 0 }
    private var paused: Bool { !running && left > 0 }
    private func remaining(_ d: Date) -> Double { running ? max(0, end - d.timeIntervalSince1970) : paused ? left : len }
    private var name: String { phase == "focus" ? "Focus" : phase == "short" ? "Short break" : "Long break" }

    var body: some View {
        let r = remaining(now)
        let today = UserDefaults.standard.integer(forKey: "tools.focus.\(ToolDay.key(now))")
        ToolPage(title: "Focus") {
            ToolCard {
                RingClock(frac: r / max(len, r), text: Fmt.clock(r), label: running ? name : paused ? "\(name), paused" : "Next: \(name)")
                HStack(spacing: 8) {
                    ForEach(0..<4, id: \.self) { i in
                        Circle().fill(i < round ? look.accent.color : Color.primary.opacity(0.12)).frame(width: 10, height: 10)
                    }
                    Text("A long break after 4").font(.caption).foregroundStyle(.secondary).padding(.leading, 4)
                }
                .frame(maxWidth: .infinity)
                HStack(spacing: 10) {
                    if running {
                        WideButton(title: "Pause", icon: "pause.fill") { pause() }
                    } else {
                        WideButton(title: paused ? "Go on" : "Start", icon: "play.fill") { start() }
                    }
                    WideButton(title: "Skip", quiet: true) { skip() }
                }
            }
            ToolCard(title: "Today") {
                HStack(alignment: .lastTextBaseline, spacing: 8) {
                    DotDigits(text: "\(today)", dot: 4.6, gap: 2)
                    Text(today == 1 ? "focus block" : "focus blocks").font(.headline).foregroundStyle(.secondary)
                }
                Text(today > 0 ? "About \(Fmt.short(Double(today) * min(1440, max(1, focusMin)) * 60)) of focus." : "Start one: a notice tells you when to stop.")
                    .font(.footnote).foregroundStyle(.secondary)
            }
            if !running {
                ToolCard(title: "Lengths") {
                    NumField(label: "Focus", value: $focusMin, unit: "min")
                    Divider()
                    NumField(label: "Short break", value: $shortMin, unit: "min")
                    Divider()
                    NumField(label: "Long break", value: $longMin, unit: "min")
                }
            }
        }
        .onAppear { LiveTimer.show("focus", start: false) }
        .onReceive(ToolClock.tick) { d in
            now = d
            if running && end <= d.timeIntervalSince1970 { finish(counted: true) }
        }
    }

    private func start() {
        let secs = paused ? left : len
        let e = Date().addingTimeInterval(secs)
        end = e.timeIntervalSince1970
        left = 0
        now = Date()
        Haptic.bump()
        LiveTimer.ringFocus(phase, at: e)
        LiveTimer.show("focus")
    }

    private func pause() {
        left = remaining(Date())
        end = 0
        Notify.cancel(["tools.focus"])
        LiveTimer.show("focus")
    }

    private func skip() {
        Notify.cancel(["tools.focus"])
        finish(counted: false)
    }

    private func finish(counted: Bool) {
        end = 0
        left = 0
        if phase == "focus" {
            if counted {
                let k = "tools.focus.\(ToolDay.key())"
                UserDefaults.standard.set(UserDefaults.standard.integer(forKey: k) + 1, forKey: k)
                round = min(4, round + 1)
                Haptic.done()
            }
            phase = round >= 4 ? "long" : "short"
        } else {
            if phase == "long" { round = 0 }
            phase = "focus"
            if counted { Haptic.done() }
        }
        LiveTimer.show("focus")
    }
}

struct WorldTool: View {
    @AppStorage("tools.world.zones") private var raw = "Europe/London,America/New_York,Asia/Dubai,Asia/Singapore,Australia/Sydney"
    @State private var shift: Double = 0
    @State private var adding = false
    @State private var now = Date()
    @ObservedObject private var look = Look.shared

    private var zones: [TimeZone] { raw.split(separator: ",").compactMap { TimeZone(identifier: String($0)) } }

    static func city(_ id: String) -> String {
        (id.split(separator: "/").last.map(String.init) ?? id).replacingOccurrences(of: "_", with: " ")
    }

    static var twelveHour: Bool { (DateFormatter.dateFormat(fromTemplate: "j", options: 0, locale: .current) ?? "").contains("a") }

    var body: some View {
        let at = now.addingTimeInterval(shift * 3600)
        ToolPage(title: "World clock") {
            ToolCard(title: "Here · " + Self.city(TimeZone.current.identifier)) {
                HStack(alignment: .lastTextBaseline, spacing: 8) {
                    DotDigits(text: clockText(at), dot: 5.4, gap: 2.4)
                    if Self.twelveHour {
                        Text(Calendar.current.component(.hour, from: at) < 12 ? "AM" : "PM").font(.headline).foregroundStyle(.secondary)
                    }
                }
                Text(shiftText(at))
                    .font(.footnote).foregroundStyle(.secondary)
            }
            ToolCard(title: "Plan a time") {
                Slider(value: $shift, in: -12...12, step: 0.5)
                HStack {
                    Text(shift == 0 ? "Slide to see a time ahead or back." : "Everyone below at that time.")
                        .font(.footnote).foregroundStyle(.secondary)
                    Spacer()
                    if shift != 0 { Button("Now") { shift = 0 }.font(.subheadline.weight(.semibold)) }
                }
            }
            ToolCard(title: "Cities") {
                ForEach(zones, id: \.identifier) { z in
                    row(z, at: at)
                        .contentShape(Rectangle())
                        .contextMenu {
                            Button("Remove", systemImage: "trash", role: .destructive) { remove(z.identifier) }
                        }
                    if z.identifier != zones.last?.identifier { Divider() }
                }
                Button {
                    adding = true
                } label: {
                    Label("Add a city", systemImage: "plus").font(.subheadline.weight(.semibold))
                }
                .padding(.top, 4)
                Text("Press and hold a city to remove it.").font(.caption).foregroundStyle(.secondary)
            }
        }
        .sheet(isPresented: $adding) {
            ZonePicker { id in
                var list = raw.split(separator: ",").map(String.init).filter { $0 != id }
                list.append(id)
                raw = list.joined(separator: ",")
            }
        }
        .onReceive(ToolClock.tick) { d in
            if Int(d.timeIntervalSince1970) / 15 != Int(now.timeIntervalSince1970) / 15 { now = d }
        }
    }

    private func clockText(_ d: Date) -> String {
        let f = DateFormatter()
        f.dateFormat = Self.twelveHour ? "h:mm" : "HH:mm"
        return f.string(from: d)
    }

    private func dayText(_ d: Date) -> String {
        let f = DateFormatter()
        f.dateFormat = "EEEE, d MMMM"
        return f.string(from: d)
    }

    private func shiftText(_ d: Date) -> String {
        if shift == 0 { return dayText(d) }
        let sign = shift > 0 ? "+" : "−"
        return "\(dayText(d)) · \(sign)\(Fmt.n(abs(shift), 1)) h from now"
    }

    private func row(_ z: TimeZone, at d: Date) -> some View {
        let f = DateFormatter()
        f.timeZone = z
        f.timeStyle = .short
        let hour = Calendar.current.dateComponents(in: z, from: d).hour ?? 12
        let day = hour >= 6 && hour < 18
        let diff = Double(z.secondsFromGMT(for: d) - TimeZone.current.secondsFromGMT(for: d)) / 3600
        return HStack(spacing: 12) {
            Image(systemName: day ? "sun.max.fill" : "moon.fill")
                .foregroundStyle(day ? look.accent.color : Color.secondary).frame(width: 24)
            VStack(alignment: .leading, spacing: 2) {
                Text(Self.city(z.identifier)).font(.headline)
                Text(dayWord(z, d) + ", " + offset(diff)).font(.caption).foregroundStyle(.secondary)
            }
            Spacer()
            Text(f.string(from: d)).font(.system(size: 28, weight: .light, design: .rounded)).monospacedDigit()
                .lineLimit(1).minimumScaleFactor(0.7)
        }
        .padding(.vertical, 4)
    }

    private func dayWord(_ z: TimeZone, _ d: Date) -> String {
        var c = Calendar(identifier: .gregorian)
        let here = c.dateComponents([.year, .month, .day], from: d)
        c.timeZone = z
        let there = c.dateComponents([.year, .month, .day], from: d)
        let g = Calendar(identifier: .gregorian)
        guard let a = g.date(from: here), let b = g.date(from: there) else { return "Today" }
        let k = g.dateComponents([.day], from: a, to: b).day ?? 0
        return k == 0 ? "Today" : k == 1 ? "Tomorrow" : k == -1 ? "Yesterday" : "\(k) days"
    }

    private func offset(_ h: Double) -> String {
        if h == 0 { return "same time" }
        let a = abs(h), whole = Int(a), mins = Int(((a - Double(whole)) * 60).rounded())
        let s = mins == 0 ? "\(whole) h" : "\(whole) h \(mins) min"
        return h > 0 ? s + " ahead" : s + " behind"
    }

    private func remove(_ id: String) {
        raw = raw.split(separator: ",").map(String.init).filter { $0 != id }.joined(separator: ",")
    }
}

struct ZonePicker: View {
    let pick: (String) -> Void
    @State private var q = ""
    @Environment(\.dismiss) private var dismiss

    private var list: [String] {
        let all = TimeZone.knownTimeZoneIdentifiers.filter { $0.contains("/") && !$0.hasPrefix("Etc/") }
        let t = q.trimmingCharacters(in: .whitespaces).lowercased()
        return t.isEmpty ? all : all.filter { $0.lowercased().replacingOccurrences(of: "_", with: " ").contains(t) }
    }

    var body: some View {
        NavigationStack {
            List(list, id: \.self) { id in
                Button {
                    pick(id)
                    dismiss()
                } label: {
                    HStack {
                        Text(WorldTool.city(id)).foregroundStyle(.primary)
                        Spacer()
                        Text(id.split(separator: "/").first.map(String.init) ?? "").foregroundStyle(.secondary)
                    }
                }
            }
            .paperList()
            .searchable(text: $q, prompt: "City")
            .navigationTitle("Add a city").v2Bar()
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } } }
        }
    }
}

struct DatesTool: View {
    @State private var from = Calendar.current.startOfDay(for: Date())
    @State private var to = Calendar.current.date(byAdding: .day, value: 100, to: Calendar.current.startOfDay(for: Date())) ?? Date()
    @State private var base = Date()
    @State private var add: Double = 90
    @State private var back = false
    @AppStorage("tools.dates.born") private var born: Double = 0
    @ObservedObject private var look = Look.shared

    private static let long: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "EEEE, d MMMM yyyy"
        return f
    }()

    var body: some View {
        let c = Calendar.current
        let a = c.startOfDay(for: min(from, to)), b = c.startOfDay(for: max(from, to))
        let days = c.dateComponents([.day], from: a, to: b).day ?? 0
        let ymd = c.dateComponents([.year, .month, .day], from: a, to: b)
        let weeks = days % 7 > 0 ? "\(days / 7) weeks and \(days % 7) days" : "\(days / 7) weeks"
        let between = "\(words(ymd)) · \(weeks) · \(workdays(a, days)) weekdays"
        ToolPage(title: "Dates") {
            ToolCard(title: "Days between") {
                DatePicker("From", selection: $from, displayedComponents: .date)
                DatePicker("To", selection: $to, displayedComponents: .date)
                HStack(alignment: .lastTextBaseline, spacing: 8) {
                    DotDigits(text: "\(days)", dot: 4.6, gap: 2)
                    Text(days == 1 ? "day" : "days").font(.headline).foregroundStyle(.secondary)
                }
                .padding(.top, 4)
                Text(between)
                    .font(.footnote).foregroundStyle(.secondary)
            }
            ToolCard(title: "Add or take days") {
                DatePicker("Start", selection: $base, displayedComponents: .date)
                Picker("Which way", selection: $back) {
                    Text("Add").tag(false)
                    Text("Take away").tag(true)
                }
                .pickerStyle(.segmented)
                NumField(label: "Days", value: $add)
                let n = Int(max(0, min(200_000, abs(add))))
                let out = c.date(byAdding: .day, value: back ? -n : n, to: base) ?? base
                Text(Self.long.string(from: out)).font(.title3.weight(.semibold))
            }
            ToolCard(title: "Age") {
                DatePicker("Born", selection: bornDate, in: ...Date(), displayedComponents: .date)
                if born != 0 { age }
                else { Text("Pick a birthday: it stays on the phone.").font(.footnote).foregroundStyle(.secondary) }
            }
        }
    }

    private var bornDate: Binding<Date> {
        Binding(get: { born != 0 ? Date(timeIntervalSince1970: born) : Calendar.current.date(byAdding: .year, value: -25, to: Date()) ?? Date() },
                set: { born = $0.timeIntervalSince1970 })
    }

    @ViewBuilder private var age: some View {
        let c = Calendar.current
        let start = c.startOfDay(for: Date(timeIntervalSince1970: born)), today = c.startOfDay(for: Date())
        let ymd = c.dateComponents([.year, .month, .day], from: start, to: today)
        let lived = c.dateComponents([.day], from: start, to: today).day ?? 0
        let md = c.dateComponents([.month, .day], from: start)
        let next = c.nextDate(after: today.addingTimeInterval(-1), matching: md, matchingPolicy: .nextTimePreservingSmallerComponents) ?? today
        let until = c.dateComponents([.day], from: today, to: next).day ?? 0
        HStack(alignment: .lastTextBaseline, spacing: 8) {
            DotDigits(text: "\(ymd.year ?? 0)", dot: 4.6, gap: 2)
            Text("years, \(ymd.month ?? 0) months, \(ymd.day ?? 0) days").font(.headline).foregroundStyle(.secondary)
        }
        HStack(spacing: 6) {
            if until == 0 { Image(systemName: "birthday.cake.fill").accessibilityHidden(true) }
            Text(until == 0 ? "Happy birthday!" : "Next birthday in \(until) days, on a \(weekday(next)).")
        }
        .font(.subheadline.weight(.semibold)).foregroundStyle(look.accent.color)
        Text("\(Fmt.n(Double(lived))) days lived.").font(.footnote).foregroundStyle(.secondary)
    }

    private func weekday(_ d: Date) -> String {
        let f = DateFormatter()
        f.dateFormat = "EEEE"
        return f.string(from: d)
    }

    private func words(_ c: DateComponents) -> String {
        var out: [String] = []
        if let y = c.year, y > 0 { out.append(y == 1 ? "1 year" : "\(y) years") }
        if let m = c.month, m > 0 { out.append(m == 1 ? "1 month" : "\(m) months") }
        if let d = c.day, d > 0 || out.isEmpty { out.append(d == 1 ? "1 day" : "\(d) days") }
        return out.joined(separator: " ")
    }

    private func workdays(_ start: Date, _ days: Int) -> Int {
        guard days > 0, days <= 4000 else { return days > 0 ? days * 5 / 7 : 0 }
        let c = Calendar.current
        var n = 0
        for k in 0..<days {
            let d = c.date(byAdding: .day, value: k, to: start) ?? start
            let wd = c.component(.weekday, from: d)
            if wd != 1 && wd != 7 { n += 1 }
        }
        return n
    }
}

enum SunCalc {
    static let rad = Double.pi / 180

    static func jd(_ d: Date) -> Double { d.timeIntervalSince1970 / 86400 + 2440587.5 }
    static func date(_ j: Double) -> Date { Date(timeIntervalSince1970: (j - 2440587.5) * 86400) }

    struct Day {
        let transit: Double
        let decl: Double
        let lat: Double

        var noon: Date { SunCalc.date(transit) }

        func at(_ h: Double) -> (am: Date, pm: Date)? {
            let phi = lat * SunCalc.rad
            let c = (sin(h * SunCalc.rad) - sin(phi) * sin(decl)) / (cos(phi) * cos(decl))
            guard c >= -1, c <= 1 else { return nil }
            let f = acos(c) / (2 * Double.pi)
            return (SunCalc.date(transit - f), SunCalc.date(transit + f))
        }

        func height(_ d: Date) -> Double {
            let phi = lat * SunCalc.rad
            let angle = (SunCalc.jd(d) - transit) * 2 * Double.pi
            return asin(sin(phi) * sin(decl) + cos(phi) * cos(decl) * cos(angle)) / SunCalc.rad
        }
    }

    static func day(_ d: Date, lat: Double, lon: Double) -> Day {
        let noon = Calendar.current.date(bySettingHour: 12, minute: 0, second: 0, of: d) ?? d
        let n = (jd(noon) - 2451545.0 + lon / 360).rounded()
        let jStar = n - lon / 360
        var m = (357.5291 + 0.98560028 * jStar).truncatingRemainder(dividingBy: 360)
        if m < 0 { m += 360 }
        let c = 1.9148 * sin(m * rad) + 0.02 * sin(2 * m * rad) + 0.0003 * sin(3 * m * rad)
        let l = (m + c + 180 + 102.9372).truncatingRemainder(dividingBy: 360)
        let transit = 2451545.0 + jStar + 0.0053 * sin(m * rad) - 0.0069 * sin(2 * l * rad)
        let decl = asin(sin(l * rad) * sin(23.4397 * rad))
        return Day(transit: transit, decl: decl, lat: lat)
    }
}

struct SunArc: View {
    let day: SunCalc.Day
    let date: Date
    let now: Date
    let acc: Color

    var body: some View {
        Canvas { ctx, size in
            let cal = Calendar.current
            let start = cal.startOfDay(for: date)
            let top = max(12, day.height(day.noon)) + 8
            let bottom = -28.0
            let pad: CGFloat = 16
            let plotH = size.height - pad
            func y(_ h: Double) -> CGFloat { CGFloat((top - h) / (top - bottom)) * plotH }
            func x(_ t: Double) -> CGFloat { CGFloat(t / 86400) * size.width }
            var curve = Path()
            for k in 0...96 {
                let t = Double(k) * 900
                let p = CGPoint(x: x(t), y: y(day.height(start.addingTimeInterval(t))))
                if k == 0 { curve.move(to: p) } else { curve.addLine(to: p) }
            }
            var fill = curve
            fill.addLine(to: CGPoint(x: size.width, y: y(0)))
            fill.addLine(to: CGPoint(x: 0, y: y(0)))
            fill.closeSubpath()
            var above = ctx
            above.clip(to: Path(CGRect(x: 0, y: 0, width: size.width, height: y(0))))
            above.fill(fill, with: .color(acc.opacity(0.14)))
            var golden = ctx
            golden.clip(to: Path(CGRect(x: 0, y: y(6), width: size.width, height: y(-4) - y(6))))
            golden.stroke(curve, with: .color(Skin.c(.orange)), style: StrokeStyle(lineWidth: 5, lineCap: .round))
            var horizon = Path()
            horizon.move(to: CGPoint(x: 0, y: y(0)))
            horizon.addLine(to: CGPoint(x: size.width, y: y(0)))
            ctx.stroke(horizon, with: .color(Color.primary.opacity(0.3)), style: StrokeStyle(lineWidth: 1, dash: [2, 4]))
            ctx.stroke(curve, with: .color(acc), style: StrokeStyle(lineWidth: 2.5, lineCap: .round, lineJoin: .round))
            for hr in [6, 12, 18] {
                ctx.draw(Text(String(format: "%02d", hr)).font(.system(size: 11, weight: .semibold)).monospacedDigit()
                            .foregroundStyle(Color.secondary),
                         at: CGPoint(x: x(Double(hr) * 3600), y: size.height - 6))
            }
            if cal.isDate(now, inSameDayAs: date) {
                let h = day.height(now)
                let c = CGPoint(x: x(now.timeIntervalSince(start)), y: y(h))
                ctx.fill(Path(ellipseIn: CGRect(x: c.x - 11, y: c.y - 11, width: 22, height: 22)), with: .color(acc.opacity(0.2)))
                ctx.fill(Path(ellipseIn: CGRect(x: c.x - 6, y: c.y - 6, width: 12, height: 12)), with: .color(h > 0 ? acc : Color.secondary))
            }
        }
        .accessibilityHidden(true)
    }
}

struct SunTool: View {
    @ObservedObject private var loc = ToolLocation.shared
    @AppStorage("tools.sun.lat") private var lat: Double = 0
    @AppStorage("tools.sun.lon") private var lon: Double = 0
    @AppStorage("tools.sun.known") private var known = false
    @State private var date = Date()
    @State private var now = Date()
    @ObservedObject private var look = Look.shared

    private static let time: DateFormatter = {
        let f = DateFormatter()
        f.timeStyle = .short
        return f
    }()

    var body: some View {
        ToolPage(title: "Sun") {
            if known {
                let d = SunCalc.day(date, lat: lat, lon: lon)
                let rise = d.at(-0.833)
                ToolCard {
                    HStack {
                        DatePicker("Day", selection: $date, displayedComponents: .date).labelsHidden()
                        Spacer()
                        if !Calendar.current.isDateInToday(date) { Button("Today") { date = Date() }.font(.subheadline.weight(.semibold)) }
                    }
                    SunArc(day: d, date: date, now: now, acc: look.accent.color).frame(height: 150)
                    if let r = rise {
                        HStack(spacing: 0) {
                            big("Sunrise", r.am, "sunrise.fill")
                            big("Sunset", r.pm, "sunset.fill")
                        }
                        Text("\(Fmt.short(r.pm.timeIntervalSince(r.am))) of daylight · the sun peaks at \(Self.time.string(from: d.noon)), \(Int(d.height(d.noon).rounded()))° up")
                            .font(.footnote).foregroundStyle(.secondary)
                    } else {
                        Text(d.height(d.noon) > 0 ? "The sun doesn't set that day." : "The sun doesn't rise that day.")
                            .font(.headline)
                    }
                }
                ToolCard(title: "Light for photos") {
                    span("Golden hour, morning", d.at(-4)?.am, d.at(6)?.am)
                    Divider()
                    span("Golden hour, evening", d.at(6)?.pm, d.at(-4)?.pm)
                    Divider()
                    span("Blue hour, morning", d.at(-6)?.am, d.at(-4)?.am)
                    Divider()
                    span("Blue hour, evening", d.at(-4)?.pm, d.at(-6)?.pm)
                    Divider()
                    span("First and last light", d.at(-6)?.am, d.at(-6)?.pm)
                }
                ToolFootnote(text: "Worked out on the phone for \(Fmt.n(abs(lat), 2))° \(lat >= 0 ? "N" : "S"), \(Fmt.n(abs(lon), 2))° \(lon >= 0 ? "E" : "W"): no internet needed. Golden light is in orange on the curve.")
            } else {
                LocationNeed()
            }
        }
        .onAppear {
            loc.start()
            if let l = loc.location { keep(l.coordinate.latitude, l.coordinate.longitude) }
        }
        .onDisappear { loc.stop() }
        .onChange(of: loc.location) { _, l in
            if let l { keep(l.coordinate.latitude, l.coordinate.longitude) }
        }
        .onReceive(ToolClock.tick) { d in
            if d.timeIntervalSince(now) > 30 { now = d }
        }
    }

    private func keep(_ la: Double, _ lo: Double) {
        lat = (la * 100).rounded() / 100
        lon = (lo * 100).rounded() / 100
        known = true
    }

    private func big(_ name: String, _ d: Date, _ icon: String) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Label(name, systemImage: icon).font(.caption.weight(.semibold)).foregroundStyle(.secondary)
            Text(Self.time.string(from: d)).font(.system(size: 30, weight: .light, design: .rounded)).monospacedDigit()
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    private func span(_ name: String, _ a: Date?, _ b: Date?) -> some View {
        HStack {
            Text(name).font(.subheadline)
            Spacer()
            if let a, let b {
                Text("\(Self.time.string(from: a)) – \(Self.time.string(from: b))").font(.subheadline.weight(.semibold).monospacedDigit())
            } else {
                Text("Not that day").font(.subheadline).foregroundStyle(.secondary)
            }
        }
    }
}
