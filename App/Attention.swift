import Foundation
import CryptoKit

@MainActor
enum Attention {
    private static var pending = Set<String>()
    static func check(_ source:String,_ id:String,_ at:Date,_ text:String) {
        guard (-60...3600).contains(-at.timeIntervalSinceNow) else { return }
        let low = text.lowercased()
        let critical = ["emergency","production down","outage","sev1","p0 incident","account compromised"].contains { low.contains($0) }
        guard source == "alarms" || critical || (["urgent","asap","immediately","blocked","needs you now"].contains { low.contains($0) } && !low.contains("not urgent")) else { return }
        let key = SHA256.hash(data:Data((source + "|" + id).utf8)).map { String(format:"%02x",$0) }.joined()
        let defaults = UserDefaults.standard, name = "attention.sent"
        let seen = defaults.stringArray(forKey:name) ?? []
        guard !seen.contains(key), !pending.contains(key), MooLink.shared.on else { return }
        pending.insert(key)
        Task {
            defer { pending.remove(key) }
            let r = await MooLink.shared.postJSON("/api/companion/notice",["key":key,"source":source,"critical":critical])
            if r.code == 200 {
                let done = defaults.stringArray(forKey:name) ?? []
                defaults.set(Array((done + [key]).suffix(256)),forKey:name)
            }
        }
    }
}
