import CoreLocation
import Foundation
import SwiftUI

@MainActor
final class RoutineKeep: NSObject, ObservableObject, CLLocationManagerDelegate {
    static let shared = RoutineKeep()
    @Published private(set) var auth = 0
    private let mgr = CLLocationManager()
    private var loop: Task<Void, Never>?
    private var since = Date.distantPast
    private static let patience: TimeInterval = 3 * 3600

    private static let mode = (Bundle.main.object(forInfoDictionaryKey: "UIBackgroundModes") as? [String])?.contains("location") ?? false

    var on: Bool {
        get { UserDefaults.standard.object(forKey: "routine.keep") as? Bool ?? true }
        set { objectWillChange.send(); UserDefaults.standard.set(newValue, forKey: "routine.keep"); if !newValue { end() } }
    }
    var allowed: Bool { mgr.authorizationStatus == .authorizedAlways }
    private var ready: Bool {
        on && Self.mode && allowed && RoutineAlarms.shared.enabled
            && (!RoutineSync.shared.pcs.isEmpty || (RoutinePlay.shared.enabled && MooLink.shared.paired))
    }

    override init() {
        super.init()
        mgr.delegate = self
    }

    func begin() {
        since = Date()
        guard loop == nil, ready else { return }
        mgr.desiredAccuracy = kCLLocationAccuracyHundredMeters
        mgr.distanceFilter = kCLDistanceFilterNone
        mgr.pausesLocationUpdatesAutomatically = false
        mgr.allowsBackgroundLocationUpdates = true
        mgr.startUpdatingLocation()
        loop = Task { [weak self] in
            var full = Date.distantPast
            while !Task.isCancelled, let me = self, me.ready {
                let sync = RoutineSync.shared, whole = Date().timeIntervalSince(full) >= 290
                if whole { full = Date() }
                let news = whole ? await sync.look() : await sync.pull()
                if Task.isCancelled { return }
                await RoutinePlay.shared.look()
                if Task.isCancelled { return }
                RoutineStore.shared.tick()
                if news || RoutineAlarms.shared.stale { await RoutineAlarms.shared.apply() }
                guard sync.pcHere || RoutinePlay.shared.pcHere() || RoutineCalls.shared.since != nil || RoutineStore.shared.callSoon() || RoutinePlay.shared.on() || Date().timeIntervalSince(me.since) < Self.patience else { break }
                let rest = min(RoutineAlarms.shared.nextLook(), RoutinePlay.shared.on() ? 60 : 300)
                try? await Task.sleep(nanoseconds: UInt64(rest * 1_000_000_000))
            }
            if !Task.isCancelled { self?.rest() }
        }
    }

    func end() {
        loop?.cancel()
        rest()
    }

    private func rest() {
        loop = nil
        mgr.stopUpdatingLocation()
        if Self.mode { mgr.allowsBackgroundLocationUpdates = false }
    }

    nonisolated func locationManager(_ m: CLLocationManager, didUpdateLocations locs: [CLLocation]) {}
    nonisolated func locationManager(_ m: CLLocationManager, didFailWithError e: Error) {}
    nonisolated func locationManagerDidChangeAuthorization(_ m: CLLocationManager) {
        Task { @MainActor in self.auth += 1 }
    }
}

struct RtKeepRow: View {
    @ObservedObject private var keep = RoutineKeep.shared

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Toggle("Answering on the PC stops this phone", isOn: Binding(get: { keep.on }, set: { keep.on = $0 })).tint(Skin.on)
            Text(keep.allowed || !keep.on ? "Keeps Kosmos awake in the background, which uses some battery. It rests once your PC has been off for a while."
                 : "This needs Location set to Always for Kosmos. It only keeps the app awake; your location isn't saved or sent.")
                .font(.subheadline).foregroundStyle(keep.allowed || !keep.on ? Color.secondary : Skin.c(.orange))
                .fixedSize(horizontal: false, vertical: true)
            if keep.on && !keep.allowed, let u = URL(string: UIApplication.openSettingsURLString) {
                Button("Open Settings") { UIApplication.shared.open(u) }.font(.subheadline.weight(.semibold))
            }
        }
    }
}
