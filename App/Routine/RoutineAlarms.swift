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
    private var repeats: [Int] {
        let r = RoutineStore.shared.settings.ringSet
        return r.times > 0 ? (1...r.times).map { $0 * r.every } : []
    }

    private var ids: [String] {
        get { UserDefaults.standard.stringArray(forKey: "routine.alarms") ?? [] }
        set { UserDefaults.standard.set(newValue, forKey: "routine.alarms") }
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
            try? await Task.sleep(nanoseconds: 400_000_000)
            guard !Task.isCancelled else { return }
            await self?.setAll()
        }
    }

    func rings(now: Date = Date()) -> [(day: String, block: RBlock, at: Date, n: Int)] {
        let store = RoutineStore.shared, today = RTime.today(now)
        var out: [(day: String, b: RBlock, at: Date)] = []
        for day in [today, RTime.add(today, 1)] {
            let ans = store.answers(day)
            for b in store.blocks(day) where b.ring && ans[b.key] == nil && !store.isOff(b, day) && !store.begun(day, b) {
                if !b.of.isEmpty && Routine.stays.contains(b.kind) { continue }
                if let at = RTime.moment(day, b.at) { out.append((day, b, at)) }
            }
        }
        return Routine.rings(out, repeats: repeats, now: now)
    }

    func again(_ day: String, _ block: RBlock) -> Date? {
        guard enabled, day == RTime.today() || day == RTime.add(RTime.today(), 1) else { return nil }
        return rings().first { $0.day == day && $0.block.id == block.id }?.at
    }

    private func setAll() async {
        #if targetEnvironment(simulator)
        if Shots.on { return }
        #endif
        let store = RoutineStore.shared
        clearNotes()
        await clearAlarms()
        guard enabled else { return }
        await setNotes(store)
        guard #available(iOS 26.0, *) else { state = "old"; await setFallback(); return }
        let manager = AlarmManager.shared
        var auth = manager.authorizationState
        if auth == .notDetermined { auth = (try? await manager.requestAuthorization()) ?? .denied }
        guard auth == .authorized else { state = "off"; await setFallback(); return }
        state = ""
        var made = ids
        let start = Date()
        for r in rings(now: start).sorted(by: { (Routine.rank($0, start), $0.at) < (Routine.rank($1, start), $1.at) }) {
            let id = UUID(), late = r.n > 0, asks = Routine.asks(r.block)
            let title = Self.title(r.block, store: store, again: r.n, day: r.day)
            let alert = AlarmPresentation.Alert(
                title: LocalizedStringResource(stringLiteral: title),
                stopButton: !asks ? AlarmButton(text: "Start", textColor: .white, systemImageName: "play.fill")
                    : late ? AlarmButton(text: "Say why", textColor: .white, systemImageName: "text.bubble.fill")
                    : AlarmButton(text: "Stop", textColor: .white, systemImageName: "stop.fill"),
                secondaryButton: late && !asks ? AlarmButton(text: "Say why", textColor: .black, systemImageName: "text.bubble.fill")
                    : AlarmButton(text: "Answer", textColor: .black, systemImageName: "checkmark"),
                secondaryButtonBehavior: .custom)
            let attributes = AlarmAttributes<RoutineRing>(presentation: AlarmPresentation(alert: alert),
                                                          metadata: RoutineRing(day: r.day, block: r.block.id), tintColor: .orange)
            let why = RoutineRingWhy(alarmID: id.uuidString, day: r.day, block: r.block.id)
            let quiet: any LiveActivityIntent = late && asks ? why
                : RoutineRingStop(alarmID: id.uuidString, day: r.day, block: r.block.id)
            let open: any LiveActivityIntent = late && !asks ? why
                : RoutineRingAnswer(alarmID: id.uuidString, day: r.day, block: r.block.id)
            let config = AlarmManager.AlarmConfiguration<RoutineRing>(
                countdownDuration: nil, schedule: .fixed(r.at), attributes: attributes,
                stopIntent: quiet,
                secondaryIntent: open,
                sound: Self.sound(store.settings.ringSet.secs))
            if (try? await manager.schedule(id: id, configuration: config)) != nil {
                made.append("\(id.uuidString)|\(Int(r.at.timeIntervalSince1970))|\(r.day)|\(r.block.id)")
            }
        }
        ids = made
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
        let alert = AlarmPresentation.Alert(title: "This is how it rings",
                                            stopButton: AlarmButton(text: "Stop", textColor: .white, systemImageName: "stop.fill"))
        let attributes = AlarmAttributes<RoutineRing>(presentation: AlarmPresentation(alert: alert),
                                                      metadata: RoutineRing(day: "", block: ""), tintColor: .orange)
        let config = AlarmManager.AlarmConfiguration<RoutineRing>(
            countdownDuration: nil, schedule: .fixed(Date().addingTimeInterval(10)), attributes: attributes,
            stopIntent: nil, secondaryIntent: nil, sound: Self.sound(RoutineStore.shared.settings.ringSet.secs))
        return (try? await manager.schedule(id: UUID(), configuration: config)) != nil
    }

    func silence(_ day: String, _ block: String) {
        RoutineStore.shared.begin(day, id: block)
        guard #available(iOS 26.0, *) else { return }
        for s in ids {
            let p = s.split(separator: "|").map(String.init)
            guard p.count == 4, p[2] == day, p[3] == block, let t = Double(p[1]), t <= Date().timeIntervalSince1970,
                  let id = UUID(uuidString: p[0]) else { continue }
            try? AlarmManager.shared.stop(id: id)
        }
    }

    static func title(_ b: RBlock, store: RoutineStore, again: Int, day: String) -> String {
        var t = b.title
        if b.kind == "meal", let m = store.settings.meals[b.meal], !m.isEmpty { t += " · " + m }
        if b.kind == "bed" { t = "Bed · lights out by " + RTime.hhmm((RTime.mins(b.at) ?? 0) + 15) }
        if b.kind == "wake", let tip = store.tip(b, day) { t = "Good morning · " + tip.line }
        if b.kind == "bed" && again > 0 { return "Sleep delayed · bed was " + store.bedSince(day) }
        if b.kind == "gym", let tip = store.tip(b, day) { t += " · " + tip.line }
        if b.kind == "wind" { t = "PC off by " + RTime.hhmm((RTime.mins(b.at) ?? 0) + 10) + " · night routine" }
        else if b.kind == "brk" { t += " · " + Routine.span(b.mins) }
        else if !Routine.stays.contains(b.kind) { t += (b.project.isEmpty ? "" : " · " + b.project) + " · until " + b.endClock }
        return again == 0 ? t : b.title + (Routine.asks(b) ? " · not answered yet" : " · not started yet")
    }

    private func clearAlarms() async {
        guard #available(iOS 26.0, *) else { ids = []; return }
        let now = Date().timeIntervalSince1970, back = UIApplication.shared.applicationState == .background
        let store = RoutineStore.shared
        var left: [String] = []
        for s in ids {
            let p = s.split(separator: "|").map(String.init)
            guard let id = UUID(uuidString: p[0]) else { continue }
            if back, p.count == 4, let t = Double(p[1]), t <= now, t > now - 900, store.answers(p[2])[p[3]] == nil,
               let b = store.blocks(p[2]).first(where: { $0.id == p[3] }), !store.isOff(b, p[2]), b.start <= RTime.nowRel() {
                left.append(s)
            } else { try? AlarmManager.shared.cancel(id: id) }
        }
        ids = left
    }

    private func clearNotes() {
        UNUserNotificationCenter.current().removePendingNotificationRequests(withIdentifiers: notes)
        notes = []
    }

    private func setFallback() async {
        var made = notes
        for r in rings() {
            let id = "routine.ring.\(r.day).\(r.block.id).\(r.n)"
            add(id, at: r.at, title: Self.title(r.block, store: RoutineStore.shared, again: r.n, day: r.day),
                body: r.n > 0 ? "Answer it, or say why not" : "Tap to answer",
                open: "routine/\(r.day)/\(r.block.id)" + (r.n > 0 ? "/why" : ""), loud: true)
            made.append(id)
        }
        notes = made
    }

    private func setNotes(_ store: RoutineStore) async {
        let now = Date(), today = RTime.today(now)
        var list: [(Date, String, String, String, String)] = []
        for day in [today, RTime.add(today, 1)] {
            let ans = store.answers(day)
            for b in store.blocks(day) where !(b.ring && Routine.stays.contains(b.kind)) && !store.isOff(b, day) && ans[b.key] == nil {
                guard let at = RTime.moment(day, b.at) else { continue }
                let end = at.addingTimeInterval(Double(b.mins) * 60)
                let proj = b.project.isEmpty ? "" : " · " + b.project
                let focus = store.tip(b, day).map { " · " + $0.line } ?? ""
                let span = "\(b.at)–\(b.endClock)" + focus
                switch b.kind {
                case "work":
                    if b.of.isEmpty && !b.ring {
                        list.append((at, "routine.s.\(day).\(b.id)", b.title + proj, span, "routine/\(day)/\(b.id)"))
                    }
                    for m in [30, 60] where b.mins >= m + 20 {
                        list.append((at.addingTimeInterval(Double(m) * 60), "routine.u.\(day).\(b.id).\(m)", "Stand up · 2 min",
                                     "Look away, stretch, water", ""))
                    }
                    list.append((end, "routine.e.\(day).\(b.id)", "How did " + b.title + " go?", "Tap to mark it", "routine/\(day)/\(b.key)"))
                case "game":
                    list.append((end, "routine.e.\(day).\(b.id)", "Game time is up", "Gym or work next", "routine/\(day)/\(b.id)"))
                case "wind":
                    if !b.ring { list.append((at, "routine.s.\(day).\(b.id)", "PC off by " + RTime.hhmm((RTime.mins(b.at) ?? 0) + 10),
                                 "Night routine, then bed", "routine/\(day)/\(b.id)")) }
                case "event":
                    if !b.ring { list.append((at, "routine.s.\(day).\(b.id)", b.title, span, "routine/\(day)/\(b.id)")) }
                    list.append((end, "routine.e.\(day).\(b.id)", b.title + " done?", "Tap to mark it", "routine/\(day)/\(b.id)"))
                default:
                    if !b.ring { list.append((at, "routine.s.\(day).\(b.id)", b.title, span, "routine/\(day)/\(b.id)")) }
                }
            }
        }
        let horizon = now.addingTimeInterval(30 * 3600)
        var made: [String] = []
        for n in list.filter({ $0.0 > now && $0.0 < horizon }).sorted(by: { $0.0 < $1.0 }).prefix(50) {
            add(n.1, at: n.0, title: n.2, body: n.3, open: n.4, loud: false)
            made.append(n.1)
        }
        notes = made
    }

    private func add(_ id: String, at: Date, title: String, body: String, open: String, loud: Bool) {
        let n = UNMutableNotificationContent()
        n.title = title
        n.body = body
        n.sound = .default
        if loud { n.interruptionLevel = .timeSensitive }
        if !open.isEmpty { n.userInfo = ["open": open] }
        let parts = Calendar.current.dateComponents([.year, .month, .day, .hour, .minute], from: at)
        UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: id, content: n,
                                                                     trigger: UNCalendarNotificationTrigger(dateMatching: parts, repeats: false)))
    }
}

@available(iOS 26.0, *)
struct RoutineRing: AlarmMetadata {
    var day: String
    var block: String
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
            RoutineStore.shared.askDay = d
            RoutineStore.shared.askBlock = b
            RoutineStore.shared.askWhat = ""
            RoutineStore.shared.begin(d, id: b)
            MooLink.shared.tab = "routineask"
        }
        return .result()
    }
}

@available(iOS 26.0, *)
struct RoutineRingWhy: LiveActivityIntent {
    static let title: LocalizedStringResource = "Say why"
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
            RoutineStore.shared.askDay = d
            RoutineStore.shared.askBlock = b
            RoutineStore.shared.askWhat = "why"
            RoutineStore.shared.begin(d, id: b)
            MooLink.shared.tab = "routineask"
        }
        await RoutineSync.shared.hush(d, b)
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
        await MainActor.run { RoutineStore.shared.begin(d, id: b) }
        await RoutineSync.shared.hush(d, b)
        return .result()
    }
}
