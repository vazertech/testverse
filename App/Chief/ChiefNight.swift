import Foundation
import UserNotifications

@MainActor
enum ChiefNight {
    static let evening = 20
    private static let keyOn = "chief.night", keyTalk = "chief.talked"
    private static func id(_ day: String) -> String { "chief.night." + day }

    static var on: Bool {
        get { UserDefaults.standard.object(forKey: keyOn) as? Bool ?? true }
        set {
            UserDefaults.standard.set(newValue, forKey: keyOn)
            plan()
        }
    }

    static func talked() {
        UserDefaults.standard.set(Date().timeIntervalSince1970, forKey: keyTalk)
        plan()
    }

    static func met(_ day: String) -> Bool {
        if BriefStore.shared.days[day]?.met.isEmpty == false { return true }
        guard let d = Board.dayF.date(from: day), let from = Calendar.current.date(bySettingHour: evening, minute: 0, second: 0, of: d) else { return false }
        let at = UserDefaults.standard.double(forKey: keyTalk)
        return at >= from.timeIntervalSince1970 && at < from.timeIntervalSince1970 + 15 * 3600
    }

    static func plan() {
        let cal = Calendar.current, now = Date(), center = UNUserNotificationCenter.current(), store = ChiefStore.shared
        var nights: [(day: String, at: Date)] = []
        for n in -1..<7 {
            guard let d = cal.date(byAdding: .day, value: n, to: now), let e = cal.date(byAdding: .day, value: 1, to: cal.startOfDay(for: d)), e > now else { continue }
            nights.append((Board.dayF.string(from: d), e))
        }
        let want = on && store.known && !ChiefStore.shared.tasks.isEmpty ? nights.filter { !met($0.day) } : []
        let drop = nights.map(\.day).filter { d in !want.contains { $0.day == d } }.map(id)
        if !drop.isEmpty { center.removePendingNotificationRequests(withIdentifiers: drop) }
        guard !want.isEmpty else { return }
        let who = store.name
        center.getNotificationSettings { s in
            guard [.authorized, .provisional, .ephemeral].contains(s.authorizationStatus) else { return }
            for w in want {
                let c = UNMutableNotificationContent()
                c.title = who
                c.body = "Too busy tonight? Pick one thing of each kind for tomorrow, I'll do the rest."
                c.sound = .default
                c.userInfo = ["open": "chief"]
                let at = cal.dateComponents([.year, .month, .day, .hour, .minute], from: w.at)
                UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: "chief.night." + w.day, content: c, trigger: UNCalendarNotificationTrigger(dateMatching: at, repeats: false)))
            }
        }
    }

    static func allow() {
        #if targetEnvironment(simulator)
        return
        #else
        guard on else { return }
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound]) { ok, _ in
            guard ok else { return }
            Task { @MainActor in plan() }
        }
        #endif
    }

    static func settle(_ now: Date = Date()) {
        let store = ChiefStore.shared, hour = Calendar.current.component(.hour, from: now)
        guard on, store.known, hour < 11 else { return }
        let target = Board.dayF.string(from: now), before = BriefTime.add(target, -1)
        guard !met(before), !store.lines.contains(where: { $0.day == target && $0.picks != nil }) else { return }
        let picks = choices(target)
        guard !picks.isEmpty else { return }
        let early = hour < 6
        store.add(ChiefLine(who: .her, text: early ? "Too busy tonight? No problem. Pick one of each for tomorrow, and I put them first in your slots." : "We didn't talk last night. Pick one of each for today, and I put them first in your slots.",
                            at: Calendar.current.startOfDay(for: now).timeIntervalSince1970, picks: picks, day: target))
    }

    static func choices(_ day: String) -> [ChiefPick] {
        let routine = RoutineStore.shared
        let kinds = Set(routine.workSlots(day).map(\.work))
        return WorkRule.kinds.filter(kinds.contains).flatMap { k -> [ChiefPick] in
            var seen = Set<String>(), out: [ChiefPick] = []
            func put(_ id: String, _ title: String, _ mins: Int) {
                guard out.count < 3, seen.insert(title.lowercased()).inserted else { return }
                out.append(ChiefPick(id: id, title: title, work: k, mins: mins))
            }
            for t in ChiefStore.shared.tasks where t.work == k { put("t:" + t.id, t.title, t.mins) }
            for w in routine.work where w.work == k && w.done == nil { put("k:" + w.id, w.title, WorkRule.need(w, routine.work)) }
            return out
        }
    }

    static func take(_ line: ChiefLine, _ picked: [String: String]) {
        guard let day = line.day, let all = line.picks, !picked.isEmpty else { return }
        let routine = RoutineStore.shared
        for p in all where picked[p.work] == p.id {
            let ahead = Set(routine.workBoard.slots.map(\.id))
            let tag = routine.workSlots(day).first { $0.work == p.work && ahead.contains($0.id) }?.id
            let have = routine.work.first { $0.done == nil && ($0.id == String(p.id.dropFirst(2)) || $0.title.lowercased() == p.title.lowercased()) }?.id
            if let id = have ?? routine.addWork(p.title, p.work, from: day, mins: p.mins > 0 ? p.mins : nil), let tag { routine.first(id, tag) }
            ChiefStore.shared.note("pick", p.title, from: "chat", about: p.id, work: p.work, day: day)
        }
        ChiefStore.shared.change(line.id) { $0.picked = picked }
        ChiefStore.shared.add(ChiefLine(who: .her, text: picked.count == 1 ? "Done, it stands first in its slot. Sleep well." : "Done, they stand first in their slots. Sleep well."))
        talked()
    }
}

@MainActor
enum ChiefFill {
    private static let keyOn = "chief.fill", keyHad = "chief.filled", keyDone = "chief.toldDone"

    static var on: Bool {
        get { UserDefaults.standard.object(forKey: keyOn) as? Bool ?? true }
        set {
            UserDefaults.standard.set(newValue, forKey: keyOn)
            if newValue { run() }
        }
    }

    static func run() {
        guard on else { return }
        let keep = UserDefaults.standard, routine = RoutineStore.shared
        var had = keep.stringArray(forKey: keyHad) ?? []
        let today = RTime.today()
        for day in [today, RTime.add(today, 1)] {
            guard let b = BriefStore.shared.days[day], !b.slots.isEmpty else { continue }
            let slots = routine.workSlots(day), ahead = Set(routine.workBoard.slots.map(\.id))
            for s in b.slots where WorkRule.kinds.contains(s.work) {
                let same = slots.filter { $0.work == s.work && ahead.contains($0.id) }
                let tag = (same.first { $0.at == s.at } ?? same.first)?.id
                for i in s.items where !i.done {
                    let mark = day + "|" + i.title
                    guard !had.contains(mark) else { continue }
                    had.append(mark)
                    let key = pulse(i.link)
                    if routine.work.contains(where: { $0.title.lowercased() == i.title.lowercased() || (key != nil && $0.pulse == key) }) { continue }
                    if let tag { routine.addWork(i.title, s.work, from: day, tag: tag, pulse: key, mins: i.mins > 0 ? i.mins : nil) }
                    else { routine.addWork(i.title, s.work, from: day, pulse: key, mins: i.mins > 0 ? i.mins : nil) }
                }
            }
        }
        keep.set(Array(had.suffix(400)), forKey: keyHad)
    }

    static func pulse(_ u: URL?) -> String? {
        guard let p = u?.path.split(separator: "/").map(String.init), let n = p.firstIndex(of: "i"), n + 1 < p.count,
              p[n + 1].range(of: #"^[A-Z]{2,6}-[0-9]{1,6}$"#, options: .regularExpression) != nil else { return nil }
        return p[n + 1]
    }

    static func tell() {
        let keep = UserDefaults.standard
        var told = keep.stringArray(forKey: keyDone) ?? []
        let hers = Set(ChiefStore.shared.tasks.map { $0.title.lowercased() })
        for w in RoutineStore.shared.work where w.done != nil && !told.contains(w.id) && hers.contains(w.title.lowercased()) {
            told.append(w.id)
            ChiefStore.shared.note("done", w.title, from: "chat", about: w.pulse ?? "", work: w.work, day: w.done.map { WorkRule.day($0) } ?? "")
        }
        keep.set(Array(told.suffix(300)), forKey: keyDone)
    }
}
