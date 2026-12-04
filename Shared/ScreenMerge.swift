import Foundation

enum ScreenMerge {
    static func merge(deck: [String: Any]?, relay: [String: Any]?) -> [String: Any]? {
        let a = deck?["activity"] as? [String: Any]
        let b = relay?["activity"] as? [String: Any]
        if a == nil && b == nil { return nil }
        var act = a ?? [:]
        if !(act["today"] is [String: Any]), let t = b?["today"] as? [String: Any] { act["today"] = t }
        var byId: [String: [String: Any]] = [:]
        var order: [String] = []
        for l in (a?["laptops"] as? [[String: Any]] ?? []) + (b?["laptops"] as? [[String: Any]] ?? []) {
            guard let id = l["id"] as? String else { continue }
            if let old = byId[id] {
                if at(l) > at(old) { byId[id] = l }
            } else {
                byId[id] = l
                order.append(id)
            }
        }
        act["laptops"] = order.compactMap { byId[$0].map(withSynced) }
        var out = deck ?? [:]
        out["activity"] = act
        return out
    }

    private static func at(_ l: [String: Any]) -> Double {
        guard l["today"] is [String: Any] else { return -1 }
        return (l["at"] as? NSNumber)?.doubleValue ?? 0
    }

    private static func withSynced(_ l: [String: Any]) -> [String: Any] {
        guard l["synced"] as? String == nil, let t = (l["at"] as? NSNumber)?.doubleValue, t > 0 else { return l }
        var x = l
        x["synced"] = hm.string(from: Date(timeIntervalSince1970: t))
        return x
    }

    private static let hm: DateFormatter = {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "HH:mm"
        return f
    }()
}
