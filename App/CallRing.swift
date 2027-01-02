import CallKit
import Foundation
import UIKit
import UserNotifications

struct MooRing: Equatable {
    let id: String
    let chat: String
    let title: String

    init?(_ d: [String: Any]?) {
        guard let d, let id = d["id"] as? String, let chat = d["chat"] as? String else { return nil }
        self.id = id
        self.chat = chat
        self.title = d["title"] as? String ?? "Moo"
    }
}

@MainActor
final class CallRing: NSObject, CXProviderDelegate {
    static let shared = CallRing()
    nonisolated static let sound = "moo-ring.wav"

    private let provider: CXProvider
    private var current: (uuid: UUID, ring: MooRing)?
    private var done = Set<String>()
    private var later: (chat: String, at: Date)?
    private var alerted: String?
    nonisolated static let ringNow = "moo.ringnow"

    override init() {
        let c = CXProviderConfiguration()
        c.supportsVideo = false
        c.maximumCallGroups = 1
        c.maximumCallsPerCallGroup = 1
        c.supportedHandleTypes = [.generic]
        c.includesCallsInRecents = false
        c.ringtoneSound = Self.sound
        if let mark = UIImage(systemName: "bubble.left.fill")?.withConfiguration(UIImage.SymbolConfiguration(pointSize: 34)) {
            c.iconTemplateImageData = mark.pngData()
        }
        provider = CXProvider(configuration: c)
        super.init()
        provider.setDelegate(self, queue: nil)
        NotificationCenter.default.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil,
                                               queue: .main) { _ in
            MainActor.assumeIsolated { CallRing.shared.inFront() }
        }
    }

    private func inFront() {
        guard let l = later else { return }
        later = nil
        if Date().timeIntervalSince(l.at) < 120 { Self.startCall(in: l.chat) }
    }

    func check() async {
        guard let got = await MooLink.shared.getJSON("/api/ring") else { return }
        let ring = MooRing(got["ring"] as? [String: Any])
        if let a = alerted, ring?.id != a {
            alerted = nil
            UNUserNotificationCenter.current().removeDeliveredNotifications(withIdentifiers: [Self.ringNow])
        }
        if let r = ring, current == nil, !done.contains(r.id) {
            show(r)
        } else if let c = current, ring?.id != c.ring.id {
            provider.reportCall(with: c.uuid, endedAt: Date(), reason: .unanswered)
            current = nil
        }
    }

    private func show(_ r: MooRing) {
        let id = UUID()
        current = (id, r)
        let u = CXCallUpdate()
        u.remoteHandle = CXHandle(type: .generic, value: "Moo")
        u.localizedCallerName = r.title == "Moo" ? "Moo" : "Moo · " + r.title
        u.hasVideo = false
        u.supportsHolding = false
        u.supportsGrouping = false
        u.supportsUngrouping = false
        u.supportsDTMF = false
        provider.reportNewIncomingCall(with: id, update: u) { [weak self] error in
            guard let error else { return }
            let code = (error as NSError).code
            Task { @MainActor in
                guard let self, self.current?.uuid == id else { return }
                self.current = nil
                self.alert(r, code: code)
            }
        }
    }

    private func alert(_ r: MooRing, code: Int) {
        done.insert(r.id)
        alerted = r.id
        let n = UNMutableNotificationContent()
        n.title = "Moo"
        n.body = r.title == "Moo" ? "Calling you" : "Calling you · " + r.title
        n.sound = UNNotificationSound(named: UNNotificationSoundName(Self.sound))
        n.interruptionLevel = .timeSensitive
        n.categoryIdentifier = PlannedCalls.category
        n.userInfo = ["call": r.chat]
        UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: Self.ringNow, content: n, trigger: nil))
        Task { _ = await MooLink.shared.getJSON("/api/ring?err=callkit-\(code)") }
    }

    func answerFromAlert(chat: String) async {
        let ring = MooRing((await MooLink.shared.getJSON("/api/ring"))?["ring"] as? [String: Any])
        if let r = ring {
            done.insert(r.id)
            if let c = current, c.ring.id == r.id {
                provider.reportCall(with: c.uuid, endedAt: Date(), reason: .answeredElsewhere)
                current = nil
            }
            Self.startCall(in: r.chat)
        } else {
            Self.open(chat)
        }
    }

    func declineFromAlert() async {
        guard let r = MooRing((await MooLink.shared.getJSON("/api/ring"))?["ring"] as? [String: Any]) else { return }
        done.insert(r.id)
        _ = await MooLink.shared.pairedPost("/api/ring/\(r.id)/decline")
    }

    nonisolated func providerDidReset(_ provider: CXProvider) {
        Task { @MainActor in self.current = nil }
    }

    nonisolated func provider(_ provider: CXProvider, perform action: CXAnswerCallAction) {
        let id = action.callUUID
        action.fulfill()
        Task { @MainActor in self.answered(id) }
    }

    nonisolated func provider(_ provider: CXProvider, perform action: CXEndCallAction) {
        let id = action.callUUID
        action.fulfill()
        Task { @MainActor in
            guard let c = self.current, c.uuid == id else { return }
            self.done.insert(c.ring.id)
            self.current = nil
            _ = await MooLink.shared.pairedPost("/api/ring/\(c.ring.id)/decline")
        }
    }

    private func answered(_ id: UUID) {
        guard let c = current, c.uuid == id else { return }
        done.insert(c.ring.id)
        current = nil
        provider.reportCall(with: c.uuid, endedAt: Date(), reason: .answeredElsewhere)
        if UIApplication.shared.applicationState == .active {
            Task {
                try? await Task.sleep(nanoseconds: 700_000_000)
                Self.startCall(in: c.ring.chat)
            }
            return
        }
        later = (c.ring.chat, Date())
        let n = UNMutableNotificationContent()
        n.title = "Moo"
        n.body = "She's on the line. Open Kosmos to talk."
        n.interruptionLevel = .timeSensitive
        n.userInfo = ["call": c.ring.chat]
        UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: "moo.callnow", content: n, trigger: nil))
    }

    private static func open(_ chat: String) {
        TabState.shared.pc = false
        MooLink.shared.openChat = chat
        MooLink.shared.tab = "moo"
        NotificationCenter.default.post(name: .mooOpenChat, object: nil)
    }

    static func startCall(in chat: String) {
        open(chat)
        guard let q = try? JSONSerialization.data(withJSONObject: [chat]), let arg = String(data: q, encoding: .utf8) else { return }
        MooLink.shared.runJS = "(function (id) { var n = 0; (function go() {"
            + " var cur = (typeof S !== 'undefined' && S.cur && S.cur.meta) ? S.cur.meta.id : null;"
            + " if (cur === id && typeof openCall === 'function') { openCall(); return; }"
            + " if (++n < 60) setTimeout(go, 200); })(); })(\(arg)[0]);"
        NotificationCenter.default.post(name: .mooRunJS, object: nil)
    }
}

@MainActor
enum PlannedCalls {
    nonisolated static let category = "moo.call"
    nonisolated static let answer = "moo.call.answer"
    nonisolated static let decline = "moo.call.decline"
    private static let prefix = "moo.call."
    private static var syncedAt = Date.distantPast

    nonisolated static func categories() -> UNNotificationCategory {
        UNNotificationCategory(identifier: category, actions: [
            UNNotificationAction(identifier: answer, title: "Answer", options: [.foreground]),
            UNNotificationAction(identifier: decline, title: "Decline", options: [.destructive])
        ], intentIdentifiers: [], options: [])
    }

    static func sync() async {
        guard Date().timeIntervalSince(syncedAt) > 300,
              let got = await MooLink.shared.getJSON("/api/calls/planned?days=3"),
              let calls = got["calls"] as? [[String: Any]] else { return }
        syncedAt = Date()
        let late = (got["late_s"] as? Double) ?? 20
        let center = UNUserNotificationCenter.current()
        var want: [String: UNNotificationRequest] = [:]
        for c in calls {
            guard let id = c["id"] as? String, let ts = c["ts"] as? Double, let chat = c["chat"] as? String else { continue }
            let at = Date(timeIntervalSince1970: ts + late)
            guard at > Date().addingTimeInterval(5) else { continue }
            let title = c["title"] as? String ?? ""
            let n = UNMutableNotificationContent()
            n.title = "Moo"
            n.body = title.isEmpty ? "Calling you" : "Calling you · " + title
            n.sound = UNNotificationSound(named: UNNotificationSoundName(CallRing.sound))
            n.interruptionLevel = .timeSensitive
            n.categoryIdentifier = category
            n.threadIdentifier = category
            n.userInfo = ["call": chat]
            let when = Calendar.current.dateComponents([.year, .month, .day, .hour, .minute, .second], from: at)
            want[prefix + id] = UNNotificationRequest(identifier: prefix + id, content: n,
                                                      trigger: UNCalendarNotificationTrigger(dateMatching: when, repeats: false))
        }
        let pending = await center.pendingNotificationRequests().map(\.identifier).filter { $0.hasPrefix(prefix) }
        let gone = pending.filter { want[$0] == nil }
        if !gone.isEmpty { center.removePendingNotificationRequests(withIdentifiers: gone) }
        for (id, req) in want where !pending.contains(id) {
            try? await center.add(req)
        }
    }
}
