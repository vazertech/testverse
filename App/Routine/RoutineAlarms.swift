import ActivityKit
import AlarmKit
import AppIntents
import Foundation
import SwiftUI
import UserNotifications

@MainActor
final class RoutineAlarms: ObservableObject {
    static let shared = RoutineAlarms()
    @Published var state = ""
    @Published private(set) var count = 0
    @Published private(set) var missed = 0
    private var repeats: [Int] {
        let r = RoutineStore.shared.settings.ringSet
        return r.times > 0 ? (1...r.times).map { $0 * r.every } : []
    }

    private var sets: [RoutineSet] {
        get {
            if let d = UserDefaults.standard.data(forKey: "routine.sets"), let l = try? JSONDecoder().decode([RoutineSet].self, from: d) { return l }
            return (UserDefaults.standard.stringArray(forKey: "routine.alarms") ?? []).compactMap { s in
                let p = s.split(separator: "|").map(String.init)
                guard p.count == 4, let t = Int(p[1]) else { return nil }
                return RoutineSet(id: p[0], at: t, day: p[2], block: p[3], says: "")
            }
        }
        set { UserDefaults.standard.set(try? JSONEncoder().encode(newValue), forKey: "routine.sets") }
    }
    private var notes: [String] {
        get { UserDefaults.standard.stringArray(forKey: "routine.notes") ?? [] }
        set { UserDefaults.standard.set(newValue, forKey: "routine.notes") }
    }
    var enabled: Bool {
        get { UserDefaults.standard.object(forKey: "routine.on") as? Bool ?? true }
        set { UserDefaults.standard.set(newValue, forKey: "routine.on"); reschedule() }
    }

    private var pending: Task<Void, Never>?
    func reschedule() {
        pending?.cancel()
        pending = Task { [weak self] in
            let hold = UIApplication.shared.beginBackgroundTask(withName: "routine.alarms")
            try? await Task.sleep(nanoseconds: 400_000_000)
            if !Task.isCancelled { await self?.apply() }
            UIApplication.shared.endBackgroundTask(hold)
        }
    }

    private var running: Task<Void, Never>?
    private var dirty = false
    func apply() async {
        dirty = true
        if let r = running { await r.value; return }
        let t = Task { @MainActor in
            while self.dirty {
                self.dirty = false
                await self.setAll()
            }
            self.running = nil
        }
        running = t
        await t.value
        if UIApplication.shared.applicationState == .background { RoutineKeep.shared.begin() }
    }

    func nextLook(_ now: Date = Date()) -> Double {
        let t = Int(now.timeIntervalSince1970), long = RoutineStore.shared.settings.ringSet.secs
        if sets.contains(where: { $0.at <= t && t - $0.at < (long > 0 ? long + 20 : 600) }) { return 3 }
        if RoutineCalls.shared.since != nil { return 20 }
        guard let next = sets.filter({ $0.at > t }).map(\.at).min() else { return 300 }
        let gap = Double(next - t)
        if gap <= 20 { return 3 }
        return min(gap - 15, !RoutineStore.shared.toAnswer(now).isEmpty && gap < 900 ? 15 : 300)
    }

    func rings(now: Date = Date()) -> [(day: String, block: RBlock, at: Date, n: Int)] {
        Routine.rings(schedule(now), repeats: repeats, now: now).filter { Routine.aloud($0.block) }
    }

    func schedule(_ now: Date) -> [(day: String, b: RBlock, at: Date)] {
        let store = RoutineStore.shared, today = RTime.today(now)
        var out: [(day: String, b: RBlock, at: Date)] = []
        for day in [today, RTime.add(today, 1)] {
            let ans = store.answers(day)
            for b in store.blocks(day) where b.ring && ans[b.key] == nil && !store.isOff(b, day) && !store.settled(day, b) {
                if !b.of.isEmpty && Routine.stays.contains(b.kind) { continue }
                guard let at = store.dayData(day).alarmTime(day, b, heldUntil: store.ringsAt(day, b, now)) else { continue }
                out.append((day, b, at))
            }
        }
        var original: [String:Int] = [:]
        for d in store.dayData(today).delays ?? [] {
            original[d.block] = min(original[d.block] ?? 1440, RTime.rel(d.from))
        }
        let plan = store.plan(today)
        for h in holds(now) {
            let first = min(h.after.start, original[h.after.key] ?? h.after.start)
            out = Routine.follow(out, day: today, plan: plan, after: h.after, from: h.from, originalStart: first, originalTimes: original)
        }
        var waiting = deferred
        let result = Routine.afterActive(out, day: today, now: now, active: activeWindows(now), repeats: repeats, waiting: &waiting)
        if waiting != deferred {
            deferred = waiting
            UserDefaults.standard.set(try? JSONEncoder().encode(waiting), forKey: Self.deferredKey)
        }
        return result
    }

    private static let deferredKey = "routine.waitingAlarms"
    private var deferred: [String: Routine.WaitingAlarm] = {
        UserDefaults.standard.removeObject(forKey: "routine.deferredAlarms")
        guard let data = UserDefaults.standard.data(forKey: RoutineAlarms.deferredKey) else { return [:] }
        return (try? JSONDecoder().decode([String: Routine.WaitingAlarm].self, from: data)) ?? [:]
    }()

    private func activeWindows(_ now: Date) -> [Routine.ActiveWindow] {
        let store = RoutineStore.shared, today = RTime.today(now)
        return store.on(now).map { on in
            var openUntil: Date?
            switch on.open {
            case "out":
                if let left = store.dayData(today).away?.left {
                    openUntil = RTime.moment(today, left)?.addingTimeInterval(Double(Routine.longest) * 60)
                }
            case "game":
                openUntil = RoutinePlay.shared.sittings.last?.to.addingTimeInterval(Double(Routine.playGap) * 60)
                if let end = openUntil { openUntil = Date(timeIntervalSince1970: ceil(end.timeIntervalSince1970 / 60) * 60) }
            case "call": openUntil = RoutineCalls.shared.hold(now)
            default: break
            }
            return Routine.ActiveWindow(on, openUntil: openUntil)
        }
    }

    private func holds(_ now: Date) -> [(after: RBlock, from: Int)] {
        let store = RoutineStore.shared, day = RTime.today(now), ans = store.answers(day)
        func plain(_ b: RBlock) -> Bool { !RoutinePlan.isSmall(b) && !Routine.fixed.contains(b.kind) }
        var out: [(after: RBlock, from: Int)] = []
        for b in store.blocks(day) where b.ring && b.of.isEmpty && plain(b) && ans[b.key] == nil && store.startedAt(day, b) == nil
            && !store.isOff(b, day) && !store.settled(day, b) {
            guard let at = store.dayData(day).alarmTime(day, b, heldUntil: store.ringsAt(day, b, now)) else { continue }
            let delayed = store.dayData(day).delays?.last { $0.block == b.key }
            if at > now {
                if delayed?.to == b.at || at > (RTime.moment(day, b.at) ?? at) { out.append((b, RTime.nowRel(at))) }
                continue
            }
            let last = (Routine.asks(b) ? repeats : repeats.filter { $0 < b.mins }).max() ?? 0
            let stop = store.stops(day, b).last.flatMap { RTime.moment(day, $0) } ?? at
            let begin = max(stop, at.addingTimeInterval(Double(last) * 60))
            if begin.addingTimeInterval(Double(b.mins) * 60) > now { out.append((b, RTime.nowRel(begin))) }
        }
        return out
    }

    private func toSet(_ now: Date = Date()) -> [Routine.Ring] {
        activeEnds = activeWindows(now).map(\.end)
        let list = rings(now: now)
        holding = RoutineCalls.shared.hold(now)
        return holding.map { Routine.held(list, until: $0) } ?? list
    }
    private var holding: Date?
    private var activeEnds: [Date] = []
    var stale: Bool { RoutineCalls.shared.hold() != holding || (enabled && activeWindows(Date()).map(\.end) != activeEnds) }

    func again(_ day: String, _ block: RBlock) -> Date? {
        guard enabled, day == RTime.today() || day == RTime.add(RTime.today(), 1) else { return nil }
        return rings().first { $0.day == day && $0.block.id == block.id }?.at
    }

    private func setAll() async {
        #if targetEnvironment(simulator)
        if Shots.on { return }
        #endif
        guard enabled else {
            if #available(iOS 26.0, *) { for s in sets { if let id = UUID(uuidString: s.id) { try? AlarmManager.shared.cancel(id: id) } } }
            sets = []
            count = 0
            missed = 0
            setNotes(loud: [])
            return
        }
        guard #available(iOS 26.0, *) else { state = "old"; setNotes(loud: toSet()); return }
        let manager = AlarmManager.shared
        var auth = manager.authorizationState
        if auth == .notDetermined { auth = (try? await manager.requestAuthorization()) ?? .denied }
        guard auth == .authorized else { state = "off"; count = 0; setNotes(loud: toSet()); return }
        state = ""
        let refused = await setAlarms()
        missed = refused.count
        setNotes(loud: refused)
    }

    @available(iOS 26.0, *)
    private func setAlarms() async -> [Routine.Ring] {
        let manager = AlarmManager.shared, store = RoutineStore.shared, now = Date()
        let stamp = Int(now.timeIntervalSince1970), secs = store.settings.ringSet.secs
        var ring: [String: Routine.Ring] = [:]
        var want: [RoutineSet] = []
        for r in toSet(now).sorted(by: { (Routine.rank($0, now), $0.at) < (Routine.rank($1, now), $1.at) }) {
            let says = Self.title(r.block, store: store, again: r.n, day: r.day) + "|" + Routine.press(r.block.kind).text + "|\(secs)|v3"
            let s = RoutineSet(at: Int(r.at.timeIntervalSince1970), day: r.day, block: r.block.id, says: says)
            ring[s.key] = r
            want.append(s)
        }
        let there = try? manager.alarms
        let adjusted = schedule(now)
        let active = activeWindows(now)
        let plan = Routine.changes(have: sets, want: want, now: stamp, live: there.map { Set($0.map { $0.id.uuidString }) }) { s in
            if active.contains(where: { $0.id != s.block }) { return false }
            guard let b = store.blocks(s.day).first(where: { $0.id == s.block }), Routine.aloud(b) else { return false }
            guard let due = adjusted.first(where: { $0.day == s.day && $0.b.id == b.id }), due.at <= now else { return false }
            return store.answers(s.day)[b.key] == nil && !store.settled(s.day, b) && !store.isOff(b, s.day) && b.start <= RTime.nowRel(now)
        }
        let ringing = Set((there ?? []).filter { $0.state == .alerting }.map { $0.id.uuidString })
        for d in plan.drop {
            guard let id = UUID(uuidString: d.id) else { continue }
            if ringing.contains(d.id) { try? manager.stop(id: id) }
            try? manager.cancel(id: id)
        }
        var kept = plan.keep
        sets = kept
        let others = Set((UserDefaults.standard.stringArray(forKey: "alarmtest.ids") ?? []) + [UserDefaults.standard.string(forKey: "routine.try") ?? ""])
        for a in there ?? [] where a.state != .alerting && !others.contains(a.id.uuidString) && !kept.contains(where: { $0.id == a.id.uuidString }) {
            try? manager.cancel(id: a.id)
        }
        var refused: [Routine.Ring] = [], fails = 0
        for s in plan.add {
            guard let r = ring[s.key] else { continue }
            var made: String?
            if fails < 3 { made = try? await put(r, secs) }
            if made == nil && fails < 3 {
                let mine = Routine.rank(r, now)
                let later = kept.indices.compactMap { i -> (i: Int, rank: Int, at: Int)? in
                    guard let o = ring[kept[i].key] else { return nil }
                    let n = Routine.rank(o, now)
                    return n > mine ? (i, n, kept[i].at) : nil
                }
                let last = later.max { $0.rank == $1.rank ? $0.at < $1.at : $0.rank < $1.rank }?.i
                if let last, let id = UUID(uuidString: kept[last].id) {
                    try? manager.cancel(id: id)
                    if let gone = ring[kept[last].key] { refused.append(gone) }
                    kept.remove(at: last)
                }
                made = try? await put(r, secs)
            }
            guard let made else { refused.append(r); fails += 1; continue }
            fails = 0
            var set = s
            set.id = made
            kept.append(set)
            sets = kept
        }
        sets = kept
        UserDefaults.standard.removeObject(forKey: "routine.alarms")
        count = kept.filter { $0.at > stamp }.count
        return refused
    }

    @available(iOS 26.0, *)
    private func put(_ r: Routine.Ring, _ secs: Int) async throws -> String {
        let id = UUID(), press = Routine.press(r.block.kind)
        let alert = Self.alert(Self.title(r.block, store: RoutineStore.shared, again: r.n, day: r.day),
                               yes: AlarmButton(text: LocalizedStringResource(stringLiteral: press.text), textColor: .black, systemImageName: press.icon))
        let attributes = AlarmAttributes<RoutineRing>(presentation: AlarmPresentation(alert: alert),
                                                      metadata: RoutineRing(day: r.day, block: r.block.id), tintColor: Skin.c(.orange))
        let go: any LiveActivityIntent = r.block.kind == "bed" ? RoutineRingBed(alarmID: id.uuidString, day: r.day, block: r.block.id)
            : RoutineRingStart(alarmID: id.uuidString, day: r.day, block: r.block.id)
        let config = AlarmManager.AlarmConfiguration<RoutineRing>(
            countdownDuration: nil, schedule: .fixed(r.at), attributes: attributes,
            stopIntent: RoutineRingStop(alarmID: id.uuidString, day: r.day, block: r.block.id),
            secondaryIntent: go, sound: Self.sound(secs))
        _ = try await AlarmManager.shared.schedule(id: id, configuration: config)
        return id.uuidString
    }

    @available(iOS 26.0, *)
    static func alert(_ title: String, yes: AlarmButton?) -> AlarmPresentation.Alert {
        let says = LocalizedStringResource(stringLiteral: title)
        if #available(iOS 26.1, *) {
            return AlarmPresentation.Alert(title: says, secondaryButton: yes, secondaryButtonBehavior: yes == nil ? nil : .custom)
        }
        return AlarmPresentation.Alert(title: says, stopButton: AlarmButton(text: "Stop", textColor: .white, systemImageName: "stop.fill"),
                                       secondaryButton: yes, secondaryButtonBehavior: yes == nil ? nil : .custom)
    }

    static let lengths = [30, 60, 120, 300, 0]
    static func soundFile(_ secs: Int) -> String? { lengths.contains(secs) && secs > 0 ? "kosmos-ring-\(secs).caf" : nil }

    @available(iOS 26.0, *)
    static func sound(_ secs: Int) -> AlertConfiguration.AlertSound { soundFile(secs).map { .named($0) } ?? .default }

    func tryIt() async -> Bool {
        guard #available(iOS 26.0, *) else { return false }
        let manager = AlarmManager.shared
        var auth = manager.authorizationState
        if auth == .notDetermined { auth = (try? await manager.requestAuthorization()) ?? .denied }
        guard auth == .authorized else { state = "off"; return false }
        let alert = Self.alert("This is how it rings", yes: nil)
        let attributes = AlarmAttributes<RoutineRing>(presentation: AlarmPresentation(alert: alert),
                                                      metadata: RoutineRing(day: "", block: ""), tintColor: Skin.c(.orange))
        let config = AlarmManager.AlarmConfiguration<RoutineRing>(
            countdownDuration: nil, schedule: .fixed(Date().addingTimeInterval(10)), attributes: attributes,
            stopIntent: nil, secondaryIntent: nil, sound: Self.sound(RoutineStore.shared.settings.ringSet.secs))
        let id = UUID()
        UserDefaults.standard.set(id.uuidString, forKey: "routine.try")
        return (try? await manager.schedule(id: id, configuration: config)) != nil
    }

    func silence(_ day: String, _ block: String, at t: Date = Date()) {
        let store = RoutineStore.shared
        if let b = store.blocks(day).first(where: { $0.id == block }) {
            if Routine.stays.contains(b.kind) { store.stop(day, id: block, at: t) } else { store.start(day, id: block, at: t) }
        }
        guard #available(iOS 26.0, *) else { return }
        for s in sets where s.day == day && s.block == block && s.at <= Int(Date().timeIntervalSince1970) {
            if let id = UUID(uuidString: s.id) { try? AlarmManager.shared.stop(id: id) }
        }
    }

    func goodNight(_ day: String) {
        guard let a = RoutineStore.shared.answers(day)["bed"], a.choice == "bed" else { return }
        let n = UNMutableNotificationContent()
        n.title = "In bed since " + a.at
        n.body = RoutineStore.shared.wakeTime(after: day).map { "The alarm is at " + $0 + "." } ?? "Good night"
        n.interruptionLevel = .passive
        n.userInfo = ["open": "routine/\(day)/bed"]
        UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: "routine.night", content: n, trigger: nil))
    }

    static func title(_ b: RBlock, store: RoutineStore, again: Int, day: String) -> String {
        var t = b.title
        if b.kind == "meal" { let m = store.plateText(day, b); if !m.isEmpty { t += " · " + m } }
        if b.kind == "bed" { t = "Bed · lights out by " + RTime.hhmm((RTime.mins(b.at) ?? 0) + 15) }
        if b.kind == "wake", let tip = store.tip(b, day) { t = "Good morning · " + tip.line }
        if b.kind == "bed" && again > 0 { return "Sleep delayed · bed was " + store.bedSince(day) }
        if b.kind == "gym", let tip = store.tip(b, day) { t += " · " + tip.line }
        if b.kind == "wind" { t = "PC off by " + RTime.hhmm((RTime.mins(b.at) ?? 0) + 10) + " · night routine" }
        else if b.kind == "brk" { t += " · " + Routine.span(b.mins) }
        else if !Routine.stays.contains(b.kind) {
            let about = b.kind == "work" ? RtNextRule.brief(store.noteOn(day, b)) : ""
            t += (b.project.isEmpty ? "" : " · " + b.project) + " · " + (about.isEmpty ? "until " + b.endClock : about)
        }

        return again == 0 ? t : b.title + " · delayed, was " + b.at
    }

    private func setNotes(loud: [Routine.Ring]) {
        let store = RoutineStore.shared
        let now = Date(), today = RTime.today(now)
        var list: [(Date, String, String, String, String)] = []
        let active = activeWindows(now)
        let adjusted = enabled ? schedule(now) : []
        let ringing = Routine.rings(adjusted, repeats: repeats, now: now).filter { Routine.aloud($0.block) }.map { $0.at }
        for day in [today, RTime.add(today, 1)] {
            let ans = store.answers(day)
            for b in store.blocks(day) where !(b.ring && Routine.stays.contains(b.kind)) && Routine.aloud(b) && !store.isOff(b, day) && ans[b.key] == nil {
                if store.ticked(day, b) || (b.ring && !store.dayData(day).alarmEnabled(b)) { continue }
                let on = store.onNow(day, b, now)
                let shifted = adjusted.first { $0.day == day && $0.b.id == b.id }?.at
                guard store.dayData(day).finished?[b.id] == nil, let at = on?.start ?? shifted ?? RTime.moment(day, b.at) else { continue }
                let end = on?.end ?? at.addingTimeInterval(Double(b.mins) * 60)
                let proj = b.project.isEmpty ? "" : " · " + b.project
                let about = store.aboutWork(day, b)
                let focus = about.isEmpty ? store.tip(b, day).map { " · " + $0.line } ?? "" : " · " + about
                let span = "\(b.at)–\(b.endClock)" + focus
                let before = list.count
                switch b.kind {
                case "work":
                    if b.of.isEmpty && !b.ring {
                        list.append((at, "routine.s.\(day).\(b.id)", b.title + proj, span, "routine/\(day)/\(b.id)"))
                    }
                    for m in [30, 60] where Int(end.timeIntervalSince(at) / 60) >= m + 20 {
                        list.append((at.addingTimeInterval(Double(m) * 60), "routine.u.\(day).\(b.id).\(m)", "Stand up · 2 min",
                                     "Look away, stretch, water", ""))
                    }
                case "game": break
                case "wind":
                    if !b.ring { list.append((at, "routine.s.\(day).\(b.id)", "PC off by " + RTime.hhmm((RTime.mins(b.at) ?? 0) + 10),
                                 "Night routine, then bed", "routine/\(day)/\(b.id)")) }
                case "event":
                    if !b.ring { list.append((at, "routine.s.\(day).\(b.id)", b.title, span, "routine/\(day)/\(b.id)")) }
                default:
                    if !b.ring { list.append((at, "routine.s.\(day).\(b.id)", b.title, span, "routine/\(day)/\(b.id)")) }
                }
                if day == today, let limit = active.filter({ $0.id != b.id }).map(\.end).max() {
                    for index in (before..<list.count).reversed() where list[index].0 < limit { list.remove(at: index) }
                }
            }
        }
        let horizon = now.addingTimeInterval(30 * 3600)
        var made: [String] = []
        let quiet = UNNotificationSound(named: UNNotificationSoundName("kosmos-quiet.caf"))
        let home = enabled ? store.nudges(now).filter { n in
            !active.contains { $0.id != "gym" && n.at < $0.end } && !ringing.contains { abs($0.timeIntervalSince(n.at)) < 60 }
        } : []
        for (i, n) in home.enumerated() {
            let id = "routine.n.\(today).\(i)"
            add(id, at: n.at, title: n.title, body: n.body, open: "routine/\(today)/gym", how: .timeSensitive, sound: quiet)
            made.append(id)
        }
        for x in adjusted where !Routine.aloud(x.b) {
            for r in Routine.bedReminders(x.at, now: now) where r.at < now.addingTimeInterval(30 * 3600) {
                let id = RtBedNote.name(x.day, r.n)
                add(id, at: r.at, title: Self.title(x.b, store: store, again: r.n, day: x.day), body: "Mark it once you're in bed.",
                    open: "routine/\(x.day)/\(x.b.id)", how: .timeSensitive, sound: quiet, category: RtBedNote.category)
                made.append(id)
            }
        }
        RtBedNote.clear([RTime.add(today, -1)] + (store.answers(today)["bed"] == nil ? [] : [today]))
        if enabled, let hold = holding {
            for r in rings(now: now) where r.at < hold && r.n == 0 {
                let id = "routine.c.\(r.day).\(r.block.id)"
                add(id, at: r.at, title: r.block.title, body: "You're on a call, so it rings after that.", open: "routine/\(r.day)/\(r.block.id)", how: .timeSensitive, sound: quiet)
                made.append(id)
            }
        }
        for r in loud.sorted(by: { $0.at < $1.at }).prefix(30 - min(made.count, 12)) {
            let id = "routine.ring.\(r.day).\(r.block.id).\(r.n)"
            add(id, at: r.at, title: Self.title(r.block, store: store, again: r.n, day: r.day), body: "Tap to start or cancel it",
                open: "routine/\(r.day)/\(r.block.id)", how: .timeSensitive)
            made.append(id)
        }
        let checks = enabled ? list.filter { $0.0 > now && $0.0 < horizon } : []
        for n in checks.sorted(by: { $0.0 < $1.0 }).prefix(50 - made.count) {
            add(n.1, at: n.0, title: n.2, body: n.3, open: n.4, how: .active)
            made.append(n.1)
        }
        let gone = Set(notes).subtracting(made)
        UNUserNotificationCenter.current().removePendingNotificationRequests(withIdentifiers: Array(gone))
        notes = made
    }

    private func add(_ id: String, at: Date, title: String, body: String, open: String, how: UNNotificationInterruptionLevel,
                     sound: UNNotificationSound = .default, category: String = "") {
        let n = UNMutableNotificationContent()
        n.title = title
        n.body = body
        n.categoryIdentifier = category
        if how != .passive { n.sound = sound }
        n.interruptionLevel = how
        if !open.isEmpty { n.userInfo = ["open": open] }
        let parts = Calendar.current.dateComponents([.year, .month, .day, .hour, .minute, .second], from: at)
        UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: id, content: n,
                                                                     trigger: UNCalendarNotificationTrigger(dateMatching: parts, repeats: false)))
    }
}

enum RtBedNote {
    static let category = "routine.bed", go = "routine.bed.go"
    static func categories() -> UNNotificationCategory {
        UNNotificationCategory(identifier: category, actions: [UNNotificationAction(identifier: go, title: "Going to bed", options: [])],
                               intentIdentifiers: [], options: [])
    }
    static func name(_ day: String, _ n: Int) -> String { "routine.b.\(day).\(n)" }
    static func clear(_ days: [String]) {
        UNUserNotificationCenter.current().removeDeliveredNotifications(withIdentifiers: days.flatMap { d in Routine.bedNudges.indices.map { name(d, $0) } })
    }
    static func night(_ open: String?) -> String? {
        let p = (open ?? "").components(separatedBy: "/")
        return p.count == 3 && p[1] == RTime.today() ? p[1] : nil
    }
    @MainActor static func went(_ day: String, _ block: String = "bed") async {
        RoutineStore.shared.start(day, id: block)
        await RoutineAlarms.shared.apply()
        RoutineAlarms.shared.goodNight(day)
        await LiveTimer.settled()
        await RoutineSync.shared.hush(day, block)
        await RoutineStore.shared.flush()
    }
}

@available(iOS 26.0, *)
struct RoutineRing: AlarmMetadata {
    var day: String
    var block: String
}

@available(iOS 26.0, *)
struct RoutineRingOptions: LiveActivityIntent {
    static let title: LocalizedStringResource = "Later"
    static let openAppWhenRun = true
    @Parameter(title: "Alarm") var alarmID: String
    @Parameter(title: "Day") var day: String
    @Parameter(title: "Block") var block: String
    init(alarmID: String, day: String, block: String) { self.alarmID = alarmID; self.day = day; self.block = block }
    init() {}
    func perform() async throws -> some IntentResult {
        let d = day, b = block
        if let id = UUID(uuidString: alarmID) { try? AlarmManager.shared.stop(id: id) }
        await MainActor.run {
            RoutineStore.shared.askDay = d
            RoutineStore.shared.askBlock = b
            RoutineStore.shared.askWhat = "why"
            MooLink.shared.tab = "routineask"
        }
        await RoutineSync.shared.hush(d, b)
        return .result()
    }
}

@available(iOS 26.0, *)
struct RoutineRingAnswer: LiveActivityIntent {
    static let title: LocalizedStringResource = "Answer"
    static let openAppWhenRun = true
    @Parameter(title: "Alarm") var alarmID: String
    @Parameter(title: "Day") var day: String
    @Parameter(title: "Block") var block: String
    init(alarmID: String, day: String, block: String) { self.alarmID = alarmID; self.day = day; self.block = block }
    init() {}
    func perform() async throws -> some IntentResult {
        if let id = UUID(uuidString: alarmID) { try? AlarmManager.shared.stop(id: id) }
        let d = day, b = block
        await MainActor.run {
            RoutineStore.shared.start(d, id: b)
            RtInputs.shared.want(d, b)
        }
        await RoutineAlarms.shared.apply()
        await RoutineSync.shared.hush(d, b)
        return .result()
    }
}

@available(iOS 26.0, *)
struct RoutineRingStart: LiveActivityIntent {
    static let title: LocalizedStringResource = "Start"
    static var supportedModes: IntentModes { [.background, .foreground(.deferred)] }
    @Parameter(title: "Alarm") var alarmID: String
    @Parameter(title: "Day") var day: String
    @Parameter(title: "Block") var block: String
    init(alarmID: String, day: String, block: String) { self.alarmID = alarmID; self.day = day; self.block = block }
    init() {}
    func perform() async throws -> some IntentResult {
        if let id = UUID(uuidString: alarmID) { try? AlarmManager.shared.stop(id: id) }
        let d = day, b = block
        await MainActor.run {
            RoutineStore.shared.start(d, id: b)
            RtInputs.shared.want(d, b)
        }
        await RoutineAlarms.shared.apply()
        await LiveTimer.settled()
        await MainActor.run {
            RtInputs.after {
                await RoutineSync.shared.hush(d, b)
                await RoutineStore.shared.flush()
            }
        }
        return .result()
    }
}

@available(iOS 26.0, *)
struct RoutineRingBed: LiveActivityIntent {
    static let title: LocalizedStringResource = "Going to bed"
    @Parameter(title: "Alarm") var alarmID: String
    @Parameter(title: "Day") var day: String
    @Parameter(title: "Block") var block: String
    init(alarmID: String, day: String, block: String) { self.alarmID = alarmID; self.day = day; self.block = block }
    init() {}
    func perform() async throws -> some IntentResult {
        if let id = UUID(uuidString: alarmID) { try? AlarmManager.shared.stop(id: id) }
        await RtBedNote.went(day, block)
        return .result()
    }
}

@available(iOS 26.0, *)
struct RoutineRingStop: LiveActivityIntent {
    static let title: LocalizedStringResource = "Stop"
    @Parameter(title: "Alarm") var alarmID: String
    @Parameter(title: "Day") var day: String
    @Parameter(title: "Block") var block: String
    init(alarmID: String, day: String, block: String) { self.alarmID = alarmID; self.day = day; self.block = block }
    init() {}
    func perform() async throws -> some IntentResult {
        if let id = UUID(uuidString: alarmID) { try? AlarmManager.shared.stop(id: id) }
        let d = day, b = block
        await MainActor.run { RoutineStore.shared.stop(d, id: b) }
        await RoutineAlarms.shared.apply()
        await MainActor.run { RoutineStore.shared.live() }
        await LiveTimer.settled()
        await RoutineSync.shared.hush(d, b)
        return .result()
    }
}
