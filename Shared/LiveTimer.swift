import ActivityKit
import AppIntents
import Foundation
import UserNotifications

struct LiveTimerAttributes: ActivityAttributes {
    let kind: String

    struct ContentState: Codable, Hashable {
        var line: String
        var after: String
        var start: Date
        var end: Date
        var frozen: Double? = nil
        var left: Double = 1
        var allFrom: Date? = nil
        var allTo: Date? = nil
        var chars: Int = 5
        var accent: String = "green"
        var gym: GymNow? = nil
        var day: DayNow? = nil
    }

    var name: String { LiveTimer.name(kind) }
    var icon: String { LiveTimer.icon(kind) }
    var up: Bool { kind == "stopwatch" }
}

enum LiveTimer {
    typealias State = LiveTimerAttributes.ContentState

    static let kinds = ["countdown", "rest", "focus", "interval", "stopwatch", "gym", "day"]

    static let dayKey = "routine.live.now", dayShown = "routine.live.shown"
    @MainActor static var dayAct: (@MainActor (String, String) async -> Void)?
    static var dayNow: DayNow? {
        UserDefaults.standard.data(forKey: dayKey).flatMap { try? JSONDecoder().decode(DayNow.self, from: $0) }
    }

    static var gymOn: Bool { UserDefaults.standard.bool(forKey: "gym.live.on") }

    @MainActor static var gymDone: (@MainActor () -> Void)?

    static func name(_ kind: String) -> String {
        switch kind {
        case "rest": return "Rest timer"
        case "focus": return "Focus"
        case "interval": return "Intervals"
        case "stopwatch": return "Stopwatch"
        case "gym": return "Workout"
        case "day": return "Your day"
        default: return "Timer"
        }
    }

    static func icon(_ kind: String) -> String {
        switch kind {
        case "rest": return "timer"
        case "focus": return "brain.head.profile"
        case "interval": return "bolt.heart"
        case "stopwatch": return "stopwatch"
        case "gym": return "dumbbell.fill"
        case "day": return "calendar"
        default: return "hourglass"
        }
    }

    static func url(_ kind: String) -> URL? { URL(string: kind == "gym" ? "mooapp://gymlive" : "mooapp://tools/\(kind)") }

    static func doneTitle(_ kind: String) -> String { kind == "rest" ? "Rest's over" : "Time's up" }

    static func content(_ kind: String, now: Date = Date()) -> ActivityContent<State>? {
        let d = UserDefaults.standard, t = now.timeIntervalSince1970
        let acc = d.string(forKey: "moo.accent") ?? Accent.current.rawValue
        func num(_ k: String, _ fallback: Double) -> Double {
            guard d.object(forKey: k) != nil else { return fallback }
            let v = d.double(forKey: k)
            return v.isFinite ? v : fallback
        }
        func at(_ s: Double) -> Date { now.addingTimeInterval(s) }

        switch kind {
        case "countdown", "rest":
            if kind == "rest" && gymOn { return nil }
            let len = max(1, num("tools.\(kind).len", kind == "rest" ? 90 : 300))
            let end = num("tools.\(kind).end", 0), left = num("tools.\(kind).left", 0)
            if end > t {
                let e = Date(timeIntervalSince1970: end), span = max(len, end - t)
                let s = State(line: "Ends at " + hm(e), after: doneTitle(kind), start: e.addingTimeInterval(-span), end: e,
                              chars: chars(span), accent: acc)
                return ActivityContent(state: s, staleDate: e)
            }
            guard end == 0, left > 0 else { return nil }
            let span = max(len, left)
            let s = State(line: "Paused", after: doneTitle(kind), start: now, end: at(left), frozen: left, left: left / span,
                          chars: chars(span), accent: acc)
            return ActivityContent(state: s, staleDate: nil)

        case "focus":
            let phase = d.string(forKey: "tools.focus.phase") ?? "focus"
            let mins = phase == "focus" ? num("tools.focus.len", 25) : phase == "short" ? num("tools.focus.short", 5) : num("tools.focus.long", 15)
            let len = min(1440, max(1, mins)) * 60
            let round = d.integer(forKey: "tools.focus.round")
            let what = phase == "focus" ? "Round \(min(4, round + 1)) of 4" : phase == "short" ? "Short break" : "Long break"
            let after = phase == "focus" ? "Focus block done" : "Break's over"
            let end = num("tools.focus.end", 0), left = num("tools.focus.left", 0)
            if end > t {
                let e = Date(timeIntervalSince1970: end), span = max(len, end - t)
                let s = State(line: what, after: after, start: e.addingTimeInterval(-span), end: e, chars: chars(span), accent: acc)
                return ActivityContent(state: s, staleDate: e)
            }
            guard end == 0, left > 0 else { return nil }
            let span = max(len, left)
            let s = State(line: "Paused · " + what, after: after, start: now, end: at(left), frozen: left, left: left / span,
                          chars: chars(span), accent: acc)
            return ActivityContent(state: s, staleDate: nil)

        case "interval":
            let plan = IntervalPlan.stored
            let since = num("tools.interval.since", 0), base = num("tools.interval.base", 0)
            guard since > 0 || base > 0 else { return nil }
            let el = base + (since > 0 ? max(0, t - since) : 0)
            guard el < plan.total else { return nil }
            let p = plan.phase(el)
            if since > 0 {
                let e = at(p.left)
                let what = p.round > 0 ? "\(p.name) · \(p.round) of \(plan.n)" : "\(p.name) · \(plan.n) rounds"
                let s = State(line: what, after: "Intervals done", start: e.addingTimeInterval(-p.length), end: e,
                              allFrom: at(-el), allTo: at(plan.total - el), chars: chars(max(p.length, plan.total - el)), accent: acc)
                return ActivityContent(state: s, staleDate: e)
            }
            let what = p.round > 0 ? "\(p.name), round \(p.round) of \(plan.n)" : p.name
            let s = State(line: "Paused · " + what, after: "Intervals done", start: now, end: at(p.left), frozen: p.left,
                          left: p.left / max(1, p.length), chars: chars(p.length), accent: acc)
            return ActivityContent(state: s, staleDate: nil)

        case "stopwatch":
            let since = num("tools.stopwatch.since", 0), base = num("tools.stopwatch.base", 0)
            let el = base + (since > 0 ? max(0, t - since) : 0)
            guard since > 0 || el > 0 else { return nil }
            let laps = (d.string(forKey: "tools.stopwatch.laps") ?? "").split(separator: ",").count
            let lap = laps > 0 ? "Lap \(laps + 1)" : nil
            let st = at(-el)
            if since > 0 {
                let s = State(line: lap ?? "Running", after: "", start: st, end: st.addingTimeInterval(86_400),
                              chars: el >= 3000 ? 7 : 5, accent: acc)
                return ActivityContent(state: s, staleDate: nil)
            }
            let s = State(line: lap.map { "Paused · " + $0 } ?? "Paused", after: "", start: st, end: now, frozen: el,
                          chars: el >= 3600 ? 7 : 5, accent: acc)
            return ActivityContent(state: s, staleDate: nil)

        case "gym":
            guard gymOn, let raw = d.data(forKey: "gym.live.now"), let g = try? JSONDecoder().decode(GymNow.self, from: raw)
            else { return nil }
            let len = max(1, num("tools.rest.len", 90)), end = num("tools.rest.end", 0), held = num("gym.rest.held", 0)
            if end > t {
                let e = Date(timeIntervalSince1970: end), span = max(len, end - t)
                let s = State(line: "Rest", after: doneTitle("rest"), start: e.addingTimeInterval(-span), end: e,
                              chars: chars(span), accent: acc, gym: g)
                return ActivityContent(state: s, staleDate: e)
            }
            if held > 0 {
                let span = max(len, held)
                let s = State(line: "Rest paused", after: doneTitle("rest"), start: now, end: at(held), frozen: held,
                              left: held / span, chars: chars(span), accent: acc, gym: g)
                return ActivityContent(state: s, staleDate: nil)
            }
            let zero = Date(timeIntervalSince1970: 0)
            return ActivityContent(state: State(line: "", after: "", start: zero, end: zero, chars: 4, accent: acc, gym: g), staleDate: nil)

        case "day":
            guard let n = dayNow, !(n.gym && gymOn) else { return nil }
            let s = State(line: n.line, after: n.line, start: n.start, end: n.end, chars: chars(n.end.timeIntervalSince(now)), accent: acc, day: n)
            return ActivityContent(state: s, staleDate: n.end > now ? n.end : now)

        default:
            return nil
        }
    }

    static func chars(_ s: Double) -> Int { !s.isFinite ? 5 : s >= 3599.5 ? 7 : s >= 599.5 ? 5 : 4 }

    static func range(_ a: Date, _ b: Date) -> ClosedRange<Date> {
        let x = a.timeIntervalSinceReferenceDate, y = b.timeIntervalSinceReferenceDate
        guard x.isFinite, y.isFinite else { let n = Date(); return n...n }
        return x <= y ? a...b : b...a
    }

    static func clock(_ s: Double, up: Bool = false) -> String {
        guard s.isFinite, abs(s) < 1e9 else { return "–" }
        let t = max(0, Int(up ? s.rounded(.down) : s.rounded(.up)))
        let h = t / 3600, m = (t % 3600) / 60, sec = t % 60
        return h > 0 ? String(format: "%d:%02d:%02d", h, m, sec) : String(format: "%d:%02d", m, sec)
    }

    static func short(_ s: Double) -> String {
        guard s.isFinite, abs(s) < 1e12 else { return "–" }
        let t = max(0, Int(s.rounded()))
        if t < 60 { return "\(t) s" }
        if t < 3600 { return t % 60 == 0 ? "\(t / 60) min" : String(format: "%d:%02d", t / 60, t % 60) }
        let h = t / 3600, m = (t % 3600) / 60
        return m == 0 ? "\(h) h" : "\(h) h \(m) min"
    }

    static func hm(_ d: Date) -> String {
        let f = DateFormatter()
        f.timeStyle = .short
        return f.string(from: d)
    }

    static func toggle(_ kind: String, now: Date = Date()) {
        let d = UserDefaults.standard, t = now.timeIntervalSince1970
        switch kind {
        case "countdown", "rest", "focus":
            let ek = "tools.\(kind).end", lk = "tools.\(kind).left"
            let end = d.double(forKey: ek), left = d.double(forKey: lk)
            if end > t {
                d.set(end - t, forKey: lk)
                d.set(0.0, forKey: ek)
                unring(["tools.\(kind)"])
            } else if end == 0 && left > 0 {
                let e = now.addingTimeInterval(left)
                d.set(e.timeIntervalSince1970, forKey: ek)
                d.set(0.0, forKey: lk)
                if kind == "focus" {
                    ringFocus(d.string(forKey: "tools.focus.phase") ?? "focus", at: e)
                } else {
                    let len = d.object(forKey: "tools.\(kind).len") == nil ? (kind == "rest" ? 90 : 300) : d.double(forKey: "tools.\(kind).len")
                    ringCountdown(kind, title: doneTitle(kind), len: len, at: e)
                }
            }
        case "interval":
            let since = d.double(forKey: "tools.interval.since"), base = d.double(forKey: "tools.interval.base")
            if since > 0 {
                d.set(base + max(0, t - since), forKey: "tools.interval.base")
                d.set(0.0, forKey: "tools.interval.since")
                unring(intervalIDs)
            } else {
                let plan = IntervalPlan.stored
                guard base > 0, base < plan.total else { return }
                d.set(t, forKey: "tools.interval.since")
                ringIntervals(plan, from: base)
            }
        case "stopwatch":
            let since = d.double(forKey: "tools.stopwatch.since"), base = d.double(forKey: "tools.stopwatch.base")
            if since > 0 {
                d.set(base + max(0, t - since), forKey: "tools.stopwatch.base")
                d.set(0.0, forKey: "tools.stopwatch.since")
            } else {
                d.set(t, forKey: "tools.stopwatch.since")
            }
        default:
            return
        }
    }

    static func stop(_ kind: String) {
        let d = UserDefaults.standard
        switch kind {
        case "countdown", "rest", "focus":
            d.set(0.0, forKey: "tools.\(kind).end")
            d.set(0.0, forKey: "tools.\(kind).left")
            unring(["tools.\(kind)"])
        case "interval":
            d.set(0.0, forKey: "tools.interval.since")
            d.set(0.0, forKey: "tools.interval.base")
            unring(intervalIDs)
        case "stopwatch":
            d.set(0.0, forKey: "tools.stopwatch.since")
            d.set(0.0, forKey: "tools.stopwatch.base")
            d.set("", forKey: "tools.stopwatch.laps")
        default:
            return
        }
    }

    static func refresh(_ kind: String) async {
        let mine = Activity<LiveTimerAttributes>.activities.filter {
            $0.attributes.kind == kind && ($0.activityState == .active || $0.activityState == .stale)
        }
        guard !mine.isEmpty else { return }
        let c = content(kind)
        for (i, a) in mine.enumerated() {
            if let c, i == 0 { await a.update(c) } else { await a.end(nil, dismissalPolicy: .immediate) }
        }
    }

    @MainActor private static var queue: Task<Void, Never>?

    @available(iOSApplicationExtension, unavailable)
    @MainActor static func show(_ kind: String, start: Bool = true) {
        let before = queue
        queue = Task { @MainActor in
            await before?.value
            await LiveTimer.place(kind, start: start)
        }
    }

    @available(iOSApplicationExtension, unavailable)
    @MainActor static func settled() async { await queue?.value }

    @available(iOSApplicationExtension, unavailable)
    @MainActor static func sweep() {
        let before = queue
        queue = Task { @MainActor in
            await before?.value
            for a in Activity<LiveTimerAttributes>.activities where !LiveTimer.kinds.contains(a.attributes.kind) {
                await a.end(nil, dismissalPolicy: .immediate)
            }
            for k in LiveTimer.kinds { await LiveTimer.place(k, start: false) }
        }
    }

    @available(iOSApplicationExtension, unavailable)
    @MainActor private static func place(_ kind: String, start: Bool) async {
        let mine = Activity<LiveTimerAttributes>.activities.filter {
            $0.attributes.kind == kind && ($0.activityState == .active || $0.activityState == .stale)
        }
        guard let c = content(kind) else {
            for a in mine { await a.end(nil, dismissalPolicy: .immediate) }
            return
        }
        if let a = mine.first {
            await a.update(c)
            if kind == "day" { UserDefaults.standard.set(c.state.day?.tag ?? "", forKey: dayShown) }
            for x in mine.dropFirst() { await x.end(nil, dismissalPolicy: .immediate) }
        } else if start && ActivityAuthorizationInfo().areActivitiesEnabled {
            do {
                _ = try Activity<LiveTimerAttributes>.request(attributes: LiveTimerAttributes(kind: kind), content: c, pushType: nil)
                UserDefaults.standard.removeObject(forKey: whyKey)
                if kind == "day" { UserDefaults.standard.set(c.state.day?.tag ?? "", forKey: dayShown) }
            } catch {
                UserDefaults.standard.set(String(describing: error), forKey: whyKey)
            }
        }
    }

    private static let whyKey = "moo.live.why"

    @available(iOSApplicationExtension, unavailable)
    static func missing(_ kind: String) -> String? {
        guard content(kind) != nil else { return nil }
        if Activity<LiveTimerAttributes>.activities.contains(where: { $0.attributes.kind == kind && $0.activityState == .active }) {
            return nil
        }
        if !ActivityAuthorizationInfo().areActivitiesEnabled {
            return "Not on the Lock Screen: Live Activities are off for Kosmos (Settings › Kosmos › Live Activities)."
        }
        if let w = UserDefaults.standard.string(forKey: whyKey), !w.isEmpty {
            return "Not on the Lock Screen: iOS said " + w
        }
        return nil
    }

    static func notice(at date: Date, id: String, title: String, body: String, open: String) {
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound]) { ok, _ in
            guard ok else { return }
            let n = UNMutableNotificationContent()
            n.title = title
            n.body = body
            n.sound = .default
            n.userInfo = ["open": open]
            let r = UNNotificationRequest(identifier: id, content: n,
                                          trigger: UNTimeIntervalNotificationTrigger(timeInterval: max(1, date.timeIntervalSinceNow), repeats: false))
            UNUserNotificationCenter.current().add(r)
        }
    }

    static func unring(_ ids: [String]) {
        UNUserNotificationCenter.current().removePendingNotificationRequests(withIdentifiers: ids)
    }

    static func ringCountdown(_ key: String, title: String, len: Double, at e: Date) {
        notice(at: e, id: "tools.\(key)", title: title, body: key == "rest" ? "Time for the next set." : short(len) + " is up.",
               open: "tools/\(key)")
    }

    static func ringFocus(_ phase: String, at e: Date) {
        notice(at: e, id: "tools.focus", title: phase == "focus" ? "Focus block done" : "Break's over",
               body: phase == "focus" ? "Take a break." : "Back to it.", open: "tools/focus")
    }

    static let intervalIDs = (0..<64).map { "tools.interval.\($0)" }

    static func ringIntervals(_ plan: IntervalPlan, from: Double) {
        unring(intervalIDs)
        let now = Date()
        var i = 0
        for m in plan.marks where m.at > from + 0.5 && i < 60 {
            notice(at: now.addingTimeInterval(m.at - from), id: "tools.interval.\(i)", title: m.title, body: m.body,
                   open: "tools/interval")
            i += 1
        }
    }
}

struct IntervalPlan {
    static let lead: Double = 5
    let n: Int
    let w: Double
    let r: Double

    init(work: Double, rest: Double, rounds: Double) {
        n = rounds.isFinite ? Int(min(60, max(1, rounds))) : 1
        w = work.isFinite ? max(1, work) : 1
        r = rest.isFinite ? max(0, rest) : 0
    }

    static var stored: IntervalPlan {
        let d = UserDefaults.standard
        func v(_ k: String, _ f: Double) -> Double { d.object(forKey: k) == nil ? f : d.double(forKey: k) }
        return IntervalPlan(work: v("tools.interval.work", 20), rest: v("tools.interval.rest", 10), rounds: v("tools.interval.rounds", 8))
    }

    var total: Double { Self.lead + Double(n) * (w + r) - r }

    struct Phase {
        let name: String
        let round: Int
        let left: Double
        let length: Double
    }

    func phase(_ t: Double) -> Phase {
        let lead = Self.lead
        if t < lead { return Phase(name: "Get ready", round: 0, left: lead - t, length: lead) }
        if t >= total { return Phase(name: "Done", round: n, left: 0, length: 1) }
        let x = t - lead, cycle = w + r
        let k = min(n - 1, Int(x / cycle))
        let inside = x - Double(k) * cycle
        if inside < w { return Phase(name: "Work", round: k + 1, left: w - inside, length: w) }
        return Phase(name: "Rest", round: k + 1, left: cycle - inside, length: r)
    }

    var marks: [(at: Double, title: String, body: String)] {
        var out: [(at: Double, title: String, body: String)] = []
        for k in 0..<n {
            let s = Self.lead + Double(k) * (w + r)
            out.append((at: s, title: "Work", body: "Round \(k + 1) of \(n)"))
            if r > 0 && k < n - 1 { out.append((at: s + w, title: "Rest", body: LiveTimer.short(r) + " rest")) }
        }
        out.append((at: total, title: "Intervals done", body: "\(n) rounds"))
        return out
    }
}

struct GymNow: Codable, Hashable {
    var ex: String
    var set: String
    var load: String
    var next: String
    var pos: String
    var all: Bool
}

struct LiveTimerToggle: LiveActivityIntent {
    static let title: LocalizedStringResource = "Pause or go on"
    static let isDiscoverable = false

    @Parameter(title: "Timer") var kind: String

    init() {}
    init(kind: String) { self.kind = kind }

    @MainActor func perform() async throws -> some IntentResult {
        LiveTimer.toggle(kind)
        await LiveTimer.refresh(kind)
        return .result()
    }
}

struct LiveTimerStop: LiveActivityIntent {
    static let title: LocalizedStringResource = "Stop the timer"
    static let isDiscoverable = false

    @Parameter(title: "Timer") var kind: String

    init() {}
    init(kind: String) { self.kind = kind }

    @MainActor func perform() async throws -> some IntentResult {
        LiveTimer.stop(kind)
        await LiveTimer.refresh(kind)
        return .result()
    }
}

struct GymSetDone: LiveActivityIntent {
    static let title: LocalizedStringResource = "Mark the set done"
    static let isDiscoverable = false

    init() {}

    @MainActor func perform() async throws -> some IntentResult {
        LiveTimer.gymDone?()
        await LiveTimer.refresh("gym")
        return .result()
    }
}
