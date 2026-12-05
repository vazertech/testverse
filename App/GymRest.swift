import Foundation

@MainActor
enum GymRest {
    private static var d: UserDefaults { .standard }
    static var end: Double { d.double(forKey: "tools.rest.end") }
    static let autoKey = "gym.rest.auto"
    static var auto: Bool { d.bool(forKey: autoKey) }
    private static var kind: String { LiveTimer.gymOn ? "gym" : "rest" }
    static var len: Double { max(1, d.double(forKey: "tools.rest.len")) }

    static func start(_ secs: Double) {
        d.set(0.0, forKey: "gym.rest.held")
        let e = Date().addingTimeInterval(secs)
        d.set(secs, forKey: "tools.rest.len")
        d.set(e.timeIntervalSince1970, forKey: "tools.rest.end")
        d.set(0.0, forKey: "tools.rest.left")
        LiveTimer.ringCountdown("rest", title: LiveTimer.doneTitle("rest"), len: secs, at: e)
        LiveTimer.show(kind)
    }

    static func add(_ s: Double) {
        let t = Date().timeIntervalSince1970
        guard end > t else { return }
        let n = max(t + 1, end + s)
        d.set(n, forKey: "tools.rest.end")
        d.set(max(len, n - t), forKey: "tools.rest.len")
        LiveTimer.ringCountdown("rest", title: LiveTimer.doneTitle("rest"), len: len, at: Date(timeIntervalSince1970: n))
        LiveTimer.show(kind)
    }

    static func stop() {
        d.set(0.0, forKey: "gym.rest.held")
        LiveTimer.stop("rest")
        LiveTimer.show(kind)
    }

    static var held: Double { d.double(forKey: "gym.rest.held") }

    static func hold() {
        let h = held
        if h > 0 {
            start(h)
            return
        }
        let left = end - Date().timeIntervalSince1970
        guard left > 0 else { return }
        stop()
        d.set(left, forKey: "gym.rest.held")
        if kind == "gym" { LiveTimer.show(kind) }
    }
}
