import CallKit
import Foundation
import SwiftUI

@MainActor
final class RoutineCalls: NSObject, ObservableObject, CXCallObserverDelegate {
    static let shared = RoutineCalls()
    @Published private(set) var since: Date?
    private let phone = CXCallObserver()
    private let key = "routine.call.since"
    private var real: Task<Void, Never>?

    var enabled: Bool {
        get { UserDefaults.standard.object(forKey: "routine.call.waits") as? Bool ?? true }
        set {
            objectWillChange.send()
            UserDefaults.standard.set(newValue, forKey: "routine.call.waits")
            look()
            RoutineAlarms.shared.reschedule()
        }
    }

    override init() {
        super.init()
        let t = UserDefaults.standard.double(forKey: key)
        if t > 0 { since = Date(timeIntervalSince1970: t) }
        phone.setDelegate(self, queue: nil)
        Task { @MainActor in self.look() }
    }

    nonisolated func callObserver(_ callObserver: CXCallObserver, callChanged call: CXCall) {
        Task { @MainActor in self.look() }
    }

    func look(_ now: Date = Date()) {
        #if targetEnvironment(simulator)
        if Shots.on { return }
        #endif
        let store = RoutineStore.shared
        let on = enabled && (RoutineSync.shared.pcCall || phone.calls.contains { $0.hasConnected && !$0.hasEnded })
        if on, let t = since {
            let mine = store.dayData(RTime.today(now)).call
            if now.timeIntervalSince(t) >= Double(Routine.realCall) * 60, mine == nil || mine?.back != nil { store.callOn(t, now) }
        } else if on {
            since = now
            UserDefaults.standard.set(now.timeIntervalSince1970, forKey: key)
            RoutineAlarms.shared.reschedule()
            real?.cancel()
            real = Task { [weak self] in
                try? await Task.sleep(nanoseconds: UInt64(Routine.realCall * 60 + 1) * 1_000_000_000)
                if !Task.isCancelled { self?.look() }
            }
        } else if let t = since {
            since = nil
            real?.cancel()
            UserDefaults.standard.removeObject(forKey: key)
            store.callOff(from: t, now)
        }
    }

    func hold(_ now: Date = Date()) -> Date? {
        guard since != nil else { return nil }
        return Date(timeIntervalSinceReferenceDate: (now.timeIntervalSinceReferenceDate / 600).rounded(.up) * 600 + 600)
    }

    #if targetEnvironment(simulator)
    func pretend(_ t: Date?) { since = t }
    #endif
}

struct RtCallRow: View {
    @ObservedObject private var calls = RoutineCalls.shared

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Toggle("Wait while I'm on a call", isOn: Binding(get: { calls.enabled }, set: { calls.enabled = $0 })).tint(Skin.on)
            Text("What comes due vibrates once and rings when you hang up.")
                .font(.subheadline).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
        }
    }
}
