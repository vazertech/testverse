import AVFoundation
import CoreLocation
import CoreMotion
import SwiftUI
import UserNotifications

enum Grant: String { case yes = "Allowed", no = "Denied", ask = "Not asked", part = "Only while using" }

@MainActor
final class Permissions: NSObject, ObservableObject, CLLocationManagerDelegate {
    @Published var mic = Grant.ask
    @Published var camera = Grant.ask
    @Published var location = Grant.ask
    @Published var notify = Grant.ask
    @Published var motion = Grant.ask
    @Published var refresh = Grant.ask
    private let where_ = CLLocationManager()
    private let activity = CMMotionActivityManager()

    override init() {
        super.init()
        where_.delegate = self
        check()
    }

    func check() {
        mic = Self.av(AVCaptureDevice.authorizationStatus(for: .audio))
        camera = Self.av(AVCaptureDevice.authorizationStatus(for: .video))
        switch where_.authorizationStatus {
        case .authorizedAlways: location = .yes
        case .authorizedWhenInUse: location = .part
        case .denied, .restricted: location = .no
        default: location = .ask
        }
        switch CMMotionActivityManager.authorizationStatus() {
        case .authorized: motion = .yes
        case .denied, .restricted: motion = .no
        default: motion = .ask
        }
        switch UIApplication.shared.backgroundRefreshStatus {
        case .available: refresh = .yes
        default: refresh = .no
        }
        UNUserNotificationCenter.current().getNotificationSettings { s in
            let g: Grant = switch s.authorizationStatus {
            case .authorized, .provisional, .ephemeral: .yes
            case .denied: .no
            default: .ask
            }
            Task { @MainActor in self.notify = g }
        }
    }

    private static func av(_ s: AVAuthorizationStatus) -> Grant {
        switch s {
        case .authorized: return .yes
        case .denied, .restricted: return .no
        default: return .ask
        }
    }

    func askMic() { AVCaptureDevice.requestAccess(for: .audio) { _ in Task { @MainActor in self.check() } } }
    func askCamera() { AVCaptureDevice.requestAccess(for: .video) { _ in Task { @MainActor in self.check() } } }
    func askNotify() {
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge]) { _, _ in
            Task { @MainActor in self.check() }
        }
    }
    func askLocation() {
        if where_.authorizationStatus == .notDetermined { where_.requestWhenInUseAuthorization() }
        else { where_.requestAlwaysAuthorization() }
    }
    func askMotion() {
        let now = Date()
        activity.queryActivityStarting(from: now.addingTimeInterval(-60), to: now, to: .main) { _, _ in
            Task { @MainActor in self.check() }
        }
    }
    func openSettings() {
        if let u = URL(string: UIApplication.openSettingsURLString) { UIApplication.shared.open(u) }
    }

    nonisolated func locationManagerDidChangeAuthorization(_ m: CLLocationManager) {
        Task { @MainActor in self.check() }
    }
}
