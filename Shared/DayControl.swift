import AppIntents
import Foundation

struct OpenRoutineControl: AppIntent {
    static let title: LocalizedStringResource = "Open today's routine"
    static let openAppWhenRun = true
    static let isDiscoverable = false
    func perform() async throws -> some IntentResult {
        MooGroup.defaults?.set(Date().timeIntervalSince1970,forKey:"open.routine")
        NotificationCenter.default.post(name:Notification.Name("open.routine"),object:nil)
        return .result()
    }
}

struct OpenMoneyControl: AppIntent {
    static let title: LocalizedStringResource = "Open Money"
    static let openAppWhenRun = true
    static let isDiscoverable = false
    func perform() async throws -> some IntentResult {
        MooGroup.defaults?.set(Date().timeIntervalSince1970,forKey:"open.money")
        NotificationCenter.default.post(name:Notification.Name("open.routine"),object:nil)
        return .result()
    }
}

struct AwayControlIntent: AppIntent {
    static let title: LocalizedStringResource = "Away from the PC"
    static let openAppWhenRun = true
    static let isDiscoverable = false
    func perform() async throws -> some IntentResult {
        MooGroup.defaults?.set(Date().timeIntervalSince1970,forKey:"open.away")
        NotificationCenter.default.post(name:Notification.Name("open.routine"),object:nil)
        return .result()
    }
}

struct OpenPCControl: AppIntent {
    static let title: LocalizedStringResource = "Open PC"
    static let openAppWhenRun = true
    static let isDiscoverable = false
    func perform() async throws -> some IntentResult {
        MooGroup.defaults?.set(Date().timeIntervalSince1970,forKey:"open.pc")
        NotificationCenter.default.post(name:Notification.Name("open.routine"),object:nil)
        return .result()
    }
}
