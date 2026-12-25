import SwiftUI
import WebKit

@MainActor final class StoryVoice {
    static weak var live: StoryVoice?
    private static let muteKey = "stories.muted"

    var changed: () -> Void = {}
    private(set) var muted = UserDefaults.standard.bool(forKey: muteKey)
    private(set) var on = false
    private(set) var done = false
    private var path = "", cues: [(at: Double, text: String)] = []
    private var t = 0.0, length = 0.0, heardAt = 0.0, asked = 0.0
    private var going = false, waiting = false

    var part: Double {
        guard on else { return 0 }
        if length <= 0 { if CACurrentMediaTime() - asked > 5 { on = false }; return 0 }
        let now = going ? t + CACurrentMediaTime() - heardAt : t
        return StoryMath.clamp(now / length)
    }
    var caption: String {
        let p = part
        guard on, length > 0, let i = StoryMath.cue(cues.map(\.at), at: p) else { return "" }
        return cues[i].text
    }

    func play(_ v: Tale.Voice?) {
        stop()
        guard let v, v.path.range(of: #"^/api/highlights/[0-9-]+/[a-z0-9]+$"#, options: .regularExpression) != nil, TabState.shared.web != nil else { return }
        Self.live = self
        path = v.path; cues = v.cues
        on = true; done = false; going = false; waiting = false
        t = 0; length = 0; asked = CACurrentMediaTime()
        js("say('\(path)', \(muted))")
    }
    func again() { if on { done = false; js("seek(0)") } }
    func wait(_ w: Bool) {
        guard on, waiting != w else { return }
        waiting = w
        js(w ? "hush()" : "go()")
    }
    func toggle() {
        muted.toggle()
        UserDefaults.standard.set(muted, forKey: Self.muteKey)
        js("mute(\(muted))")
        changed()
    }
    func take(muted m: Bool) { muted = m; UserDefaults.standard.set(m, forKey: Self.muteKey) }
    func stop() {
        if on || !path.isEmpty { js("stop()") }
        on = false; done = false; going = false; path = ""
    }

    func heard(_ d: [String: Any]) {
        guard on, (d["path"] as? String) == path else { return }
        t = (d["t"] as? NSNumber)?.doubleValue ?? t
        let l = (d["d"] as? NSNumber)?.doubleValue ?? 0
        if l.isFinite, l > 0 { length = l }
        heardAt = CACurrentMediaTime()
        switch d["s"] as? String {
        case "play": going = true
        case "end": going = false; done = true; t = length
        case "fail": on = false; going = false
        default: going = false
        }
    }

    private func js(_ call: String) { TabState.shared.web?.evaluateJavaScript("window.MooTales && window.MooTales.\(call)", completionHandler: nil) }
}
