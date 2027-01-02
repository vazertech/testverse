import Foundation
import UserNotifications

@MainActor
enum BriefNote {
    static let hour = 22
    private static let key = "brief.note"
    private static func id(_ day: String) -> String { "brief." + day }

    static var on: Bool {
        get { UserDefaults.standard.object(forKey: key) as? Bool ?? true }
        set {
            UserDefaults.standard.set(newValue, forKey: key)
            plan()
        }
    }

    struct Words: Equatable { let title: String; let body: String }

    static let plain = Words(title: "Today's briefing", body: "Tap to read it. If it isn't there yet, the page says why.")

    static func words(_ d: BriefDay?, open: Int) -> Words {
        guard let d else { return plain }
        var line = d.opening
        if line.isEmpty { line = d.cards.isEmpty ? "Nothing to report today." : d.cards.count == 1 ? "One thing today." : "\(d.cards.count) things today." }
        if open > 0 { line += open == 1 ? " One needs you." : " \(open) need you." }
        return Words(title: plain.title, body: line)
    }

    static func plan() {
        let cal = Calendar.current, now = Date(), store = BriefStore.shared
        let center = UNUserNotificationCenter.current()
        var evenings: [(day: String, when: Date, words: Words)] = []
        for n in 0..<7 {
            guard let d = cal.date(byAdding: .day, value: n, to: now), let when = cal.date(bySettingHour: hour, minute: 0, second: 0, of: d), when > now else { continue }
            let day = Board.dayF.string(from: d)
            evenings.append((day, when, words(store.days[day], open: store.open(day))))
        }
        guard on, store.known, MooLink.shared.paired else {
            center.removePendingNotificationRequests(withIdentifiers: evenings.map { id($0.day) })
            return
        }
        center.getNotificationSettings { s in
            guard [.authorized, .provisional, .ephemeral].contains(s.authorizationStatus) else { return }
            for e in evenings {
                let c = UNMutableNotificationContent()
                c.title = e.words.title
                c.body = e.words.body
                c.sound = .default
                c.userInfo = ["open": "brief/" + e.day]
                let at = cal.dateComponents([.year, .month, .day, .hour, .minute], from: e.when)
                center.add(UNNotificationRequest(identifier: "brief." + e.day, content: c, trigger: UNCalendarNotificationTrigger(dateMatching: at, repeats: false)))
            }
        }
    }

    static func allow() {
        #if targetEnvironment(simulator)
        if Shots.on { return }
        #endif
        guard on else { return }
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound]) { ok, _ in
            guard ok else { return }
            Task { @MainActor in plan() }
        }
    }
}
