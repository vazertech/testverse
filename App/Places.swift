import BackgroundTasks
import CoreLocation
import Foundation
import SwiftUI
import UIKit
import UserNotifications

@MainActor
final class Places: NSObject, ObservableObject, CLLocationManagerDelegate {
    static let shared = Places()
    struct Place: Codable, Identifiable, Hashable {
        let id: String
        var name: String
        var kind: String?
        var lat: Double
        var lon: Double
        var radius: Int?
        var isGym: Bool { kind == "gym" || name.range(of: "gym", options: .caseInsensitive) != nil }
        var coord: CLLocationCoordinate2D { CLLocationCoordinate2D(latitude: lat, longitude: lon) }
        var kindID: String { isGym ? "gym" : kind ?? "other" }
    }
    struct Kind: Identifiable { let id: String; let label: String }
    static func icon(_ kind: String) -> String {
        switch kind { case "gym": return "dumbbell.fill"; case "office": return "building.2.fill"; case "home": return "house.fill"; default: return "mappin" }
    }
    static func tint(_ kind: String) -> Color {
        switch kind { case "gym": return .orange; case "office": return .blue; case "home": return .green; default: return .purple }
    }
    static let kinds = [Kind(id: "gym", label: "Gym"), Kind(id: "office", label: "Office"), Kind(id: "home", label: "Home"),
                        Kind(id: "other", label: "Other")]

    @Published private(set) var places: [Place] = Places.load()
    @Published private(set) var note = ""
    @Published private(set) var here: CLLocation?
    @Published private(set) var blocked = false
    @Published private(set) var syncNote = ""
    @Published private(set) var auth = 0
    @Published private(set) var said: [String: Bool] = [:]
    private let mgr = CLLocationManager()
    private var wanted: ((CLLocation) -> Void)?
    private var waitingAuth = false
    private var askedAt = Date.distantPast
    private var watching = false
    private var version = Int64(UserDefaults.standard.integer(forKey: "moo.places.v"))
    private var syncedAt = Date.distantPast
    private var pushed = Int64(UserDefaults.standard.integer(forKey: "moo.places.pushed"))

    override init() {
        super.init()
        mgr.delegate = self
        if mgr.authorizationStatus == .authorizedAlways { mgr.startMonitoringVisits() }
        if version == 0 && !places.isEmpty {
            version = Int64(Date().timeIntervalSince1970 * 1000)
            UserDefaults.standard.set(Int(version), forKey: "moo.places.v")
        }
    }

    var status: String {
        let a: String
        switch mgr.authorizationStatus {
        case .authorizedAlways: a = "Always"
        case .authorizedWhenInUse: a = "While using (set Always so arrivals log with the app closed)"
        case .denied, .restricted: a = "Off"
        default: a = "not asked yet"
        }
        let precise = mgr.accuracyAuthorization == .fullAccuracy ? "precise" : "Precise Location off"
        return "Location: \(a) · \(precise) · watching \(mgr.monitoredRegions.count) of \(places.count)"
            + (syncNote.isEmpty ? " · not on Moo yet" : " · " + syncNote)
    }

    var atGym: Bool {
        let gyms = places.filter(\.isGym)
        guard !gyms.isEmpty else { return true }
        if let near = nearGym { return near }
        let s = mgr.authorizationStatus
        guard s == .authorizedAlways || s == .authorizedWhenInUse else { return true }
        return gyms.contains { said[$0.id] ?? (UserDefaults.standard.object(forKey: "moo.place.since." + $0.id) != nil) }
    }

    var atHome: Bool? {
        let homes = places.filter { $0.kindID == "home" }
        guard !homes.isEmpty, mgr.authorizationStatus == .authorizedAlways else { return nil }
        let all = homes.map { said[$0.id] ?? (UserDefaults.standard.object(forKey: "moo.place.in." + $0.id) as? Bool) }
        return all.contains(true) ? true : all.contains(nil) ? nil : false
    }
    var hasHome: Bool { places.contains { $0.kindID == "home" } }
    var always: Bool { mgr.authorizationStatus == .authorizedAlways }
    func askAlways() {
        if mgr.authorizationStatus == .notDetermined { mgr.requestAlwaysAuthorization() } else if let u = URL(string: UIApplication.openSettingsURLString) {
            UIApplication.shared.open(u)
        }
    }

    var nearGym: Bool? {
        guard let l = here, Date().timeIntervalSince(l.timestamp) < 600, l.horizontalAccuracy >= 0, l.horizontalAccuracy <= 250
        else { return nil }
        return places.filter(\.isGym).contains {
            CLLocation(latitude: $0.lat, longitude: $0.lon).distance(from: l) <= Double($0.radius ?? 150) + 100 + min(l.horizontalAccuracy, 120)
        }
    }

    func checkHere() {
        checkGym()
        once()
    }

    func checkGym() {
        let gyms = Set(places.filter { $0.isGym || $0.kindID == "home" }.map(\.id))
        for r in mgr.monitoredRegions where gyms.contains(r.identifier) { mgr.requestState(for: r) }
    }

    private func heard(_ id: String, inside: Bool) {
        guard said[id] != inside else { return }
        said[id] = inside
        TabState.shared.tellGym()
        if places.contains(where: { $0.id == id && $0.kindID == "home" }) {
            UserDefaults.standard.set(inside, forKey: "moo.place.in." + id)
            if !crossing { RoutineStore.shared.homeSaid(inside: inside) }
        }
    }

    private static func load() -> [Place] {
        UserDefaults.standard.data(forKey: "moo.places").flatMap { try? JSONDecoder().decode([Place].self, from: $0) } ?? []
    }
    private func store() { UserDefaults.standard.set(try? JSONEncoder().encode(places), forKey: "moo.places") }

    private func changed() {
        version = Int64(Date().timeIntervalSince1970 * 1000)
        UserDefaults.standard.set(Int(version), forKey: "moo.places.v")
        store()
        watch()
        Task { await self.sync(now: true) }
    }

    private func watch() {
        for r in mgr.monitoredRegions { mgr.stopMonitoring(for: r) }
        for p in places {
            let r = CLCircularRegion(center: p.coord, radius: CLLocationDistance(p.radius ?? 150), identifier: p.id)
            r.notifyOnEntry = true
            r.notifyOnExit = true
            mgr.startMonitoring(for: r)
        }
        mgr.startMonitoringVisits()
    }

    func sync(now: Bool = false) async {
        guard now || pushed < version || Date().timeIntervalSince(syncedAt) > 600 else { return }
        let have = await MooLink.shared.placesCall(nil)
        guard let data = have.data, let got = try? JSONDecoder().decode(Remote.self, from: data) else {
            if pushed < version { syncNote = "not on Moo yet (" + (have.why.isEmpty ? "her answer didn't read" : have.why) + ")" }
            return
        }
        syncedAt = Date()
        defer { if pushed == version { syncNote = "kept on Moo" } }
        if pushed == 0 && got.v > 0 && version > got.v {
            places = got.places + places.filter { p in !got.places.contains { $0.id == p.id } }
            store()
            watch()
        }
        if got.v > version {
            places = got.places
            version = got.v
            UserDefaults.standard.set(Int(version), forKey: "moo.places.v")
            store()
            watch()
            mark(got.v)
        } else if version > got.v {
            guard let body = try? JSONEncoder().encode(Remote(v: version, places: places)) else { return }
            let sent = await MooLink.shared.placesCall(body)
            guard let back = sent.data, let kept = try? JSONDecoder().decode(Remote.self, from: back), kept.v == version else {
                syncNote = "not on Moo yet (" + (sent.why.isEmpty ? "she kept an older list" : sent.why) + ")"
                return
            }
            mark(version)
        } else {
            mark(version)
        }
    }
    private struct Remote: Codable { let v: Int64; let places: [Place] }
    private func mark(_ v: Int64) { pushed = v; UserDefaults.standard.set(Int(v), forKey: "moo.places.pushed") }

    func locate(then: ((CLLocation) -> Void)? = nil) {
        if let then { wanted = then; note = "Finding where you are…" }
        switch mgr.authorizationStatus {
        case .notDetermined:
            waitingAuth = true
            mgr.requestWhenInUseAuthorization()
            return
        case .denied, .restricted:
            blocked = true
            wanted = nil
            note = "Location is off for Kosmos. Turn it on in Settings › Kosmos › Location (Always, Precise Location)."
            return
        default: break
        }
        blocked = false
        if mgr.accuracyAuthorization == .reducedAccuracy {
            mgr.requestTemporaryFullAccuracyAuthorization(withPurposeKey: "places")
        }
        askedAt = Date()
        mgr.desiredAccuracy = kCLLocationAccuracyBest
        mgr.distanceFilter = kCLDistanceFilterNone
        if !watching { watching = true; mgr.startUpdatingLocation() }
        if let l = here, Date().timeIntervalSince(l.timestamp) < 60 { found(l) }
    }

    func once() {
        let s = mgr.authorizationStatus
        guard s == .authorizedAlways || s == .authorizedWhenInUse else { return }
        mgr.requestLocation()
    }

    var permission: String {
        switch mgr.authorizationStatus {
        case .authorizedAlways, .authorizedWhenInUse: return "ok"
        case .denied, .restricted: return "off"
        default: return "ask"
        }
    }

    func stopLocating() {
        if watching { mgr.stopUpdatingLocation(); watching = false }
        wanted = nil
    }

    func add(_ name: String, kind: String, at c: CLLocationCoordinate2D) {
        places.append(Place(id: UUID().uuidString, name: name, kind: kind, lat: c.latitude, lon: c.longitude, radius: 150))
        note = "\(name) saved."
        changed()
        if mgr.authorizationStatus == .authorizedWhenInUse { mgr.requestAlwaysAuthorization() }
    }

    func update(_ p: Place) {
        guard let i = places.firstIndex(where: { $0.id == p.id }) else { return }
        places[i] = p
        changed()
    }

    func remove(_ p: Place) {
        places.removeAll { $0.id == p.id }
        changed()
    }

    private func found(_ l: CLLocation) {
        guard l.horizontalAccuracy >= 0 else { return }
        let was = atGym
        here = l
        if atGym != was { TabState.shared.tellGym() }
        guard let then = wanted else { return }
        if l.horizontalAccuracy > 100 {
            if Date().timeIntervalSince(askedAt) < 20 { note = "Finding where you are… (±\(Int(l.horizontalAccuracy)) m)"; return }
            wanted = nil
            note = mgr.accuracyAuthorization == .reducedAccuracy
                ? "Precise Location is off for Kosmos: Settings › Kosmos › Location › Precise Location."
                : "Your location is rough right now (±\(Int(l.horizontalAccuracy)) m): try again near a window or outside, or pick the place from the list."
            return
        }
        wanted = nil
        note = ""
        then(l)
    }

    private var crossing = false

    private func crossed(_ id: String, entered: Bool) {
        guard let p = places.first(where: { $0.id == id }) else { return }
        crossing = true
        heard(id, inside: entered)
        crossing = false
        let store = RoutineStore.shared
        let gym: String? = p.kindID == "home" ? entered ? store.backHome() : store.leftHome() : nil
        if entered && p.isGym { store.reachedGym() }
        if p.kindID == "home" { RoutineAlarms.shared.reschedule() }
        let key = "moo.place.since." + id
        var text = (entered ? "Got to " : "Left ") + p.name
        if entered {
            UserDefaults.standard.set(Date(), forKey: key)
        } else if let since = UserDefaults.standard.object(forKey: key) as? Date {
            text += " (\(Today.span(Date().timeIntervalSince(since))) there)"
            UserDefaults.standard.removeObject(forKey: key)
        }
        let body = try? JSONSerialization.data(withJSONObject: ["kind": "did", "text": text])
        if Outbox.add(method: "POST", path: "/api/journal", query: nil, body: body) != nil {
            MooLink.shared.outboxChanged()
            Task { await MooLink.shared.flush() }
        }
        if entered && p.isGym && GymStart.arrived(p.name) { return }
        let c = UNMutableNotificationContent()
        c.body = gym ?? "Logged: " + text
        if gym != nil { c.userInfo = ["open": "routine/" + RTime.today() + "/gym"] }
        UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: UUID().uuidString, content: c, trigger: nil))
    }

    nonisolated func locationManager(_ m: CLLocationManager, didUpdateLocations locs: [CLLocation]) {
        guard let l = locs.last else { return }
        Task { @MainActor in self.found(l) }
    }
    nonisolated func locationManager(_ m: CLLocationManager, didFailWithError e: Error) {
        let code = (e as? CLError)?.code
        Task { @MainActor in
            if code == .locationUnknown { return }
            if code == .denied {
                self.blocked = true
                self.note = "Location is off for Kosmos. Turn it on in Settings › Kosmos › Location."
            } else if self.wanted != nil {
                self.note = "Couldn't find where you are: pick the place from the list instead."
            }
            self.wanted = nil
        }
    }
    nonisolated func locationManagerDidChangeAuthorization(_ m: CLLocationManager) {
        Task { @MainActor in
            self.auth += 1
            let s = self.mgr.authorizationStatus
            if self.waitingAuth && s != .notDetermined {
                self.waitingAuth = false
                self.locate(then: self.wanted)
            }
        }
    }
    nonisolated func locationManager(_ m: CLLocationManager, didVisit v: CLVisit) {
        let a = v.arrivalDate, d = v.departureDate, c = v.coordinate
        Task { @MainActor in DayLog.shared.add(arrived: a, left: d, at: c) }
    }
    nonisolated func locationManager(_ m: CLLocationManager, didEnterRegion r: CLRegion) {
        let id = r.identifier
        Task { @MainActor in self.crossed(id, entered: true) }
    }
    nonisolated func locationManager(_ m: CLLocationManager, didDetermineState s: CLRegionState, for r: CLRegion) {
        guard s != .unknown else { return }
        let id = r.identifier, inside = s == .inside
        Task { @MainActor in self.heard(id, inside: inside) }
    }
    nonisolated func locationManager(_ m: CLLocationManager, didExitRegion r: CLRegion) {
        let id = r.identifier
        Task { @MainActor in self.crossed(id, entered: false) }
    }
}

enum Background {
    static let id = "app.moo.phone.refresh"

    static func register() {
        BGTaskScheduler.shared.register(forTaskWithIdentifier: id, using: nil) { task in
            schedule()
            let work = Task { @MainActor in
                await MooLink.shared.refresh(wait: true)
                await MooLink.shared.flush()
                await RoutineSync.shared.pull()
                await RoutineAlarms.shared.apply()
                await WidgetBoard.wait()
                if PulseKey.ready { await PulseInbox.shared.refresh() }
                if SlackKey.ready { await SlackStore.shared.backgroundLook() }
                await BriefStore.shared.refresh()
                await Markets.shared.watchAlerts()
                await Markets.shared.watchNews()
            }
            task.expirationHandler = { work.cancel() }
            Task {
                _ = await work.value
                task.setTaskCompleted(success: true)
            }
        }
    }

    static func schedule() {
        let r = BGAppRefreshTaskRequest(identifier: id)
        r.earliestBeginDate = Date(timeIntervalSinceNow: 15 * 60)
        try? BGTaskScheduler.shared.submit(r)
    }
}
