import Foundation

enum MoneyMeta {
    static func value(_ key: String, _ b: MoneyBook, _ enc: JSONEncoder) -> Data? {
        switch key {
        case "cats": return try? enc.encode(b.cats)
        case "people": return try? enc.encode(b.people)
        case "budget": return try? enc.encode(b.budget)
        case "plans": return try? enc.encode(b.plans)
        case "buckets": return try? enc.encode(b.buckets)
        case "payees": return try? enc.encode(b.payees)
        case "limits": return try? enc.encode(b.limits)
        case "kindBucket": return try? enc.encode(b.kindBucket)
        case "balances": return try? enc.encode(b.balances)
        case "dues": return try? enc.encode(b.dues)
        default: return nil
        }
    }

    static func take(_ key: String, _ json: Any, into b: inout MoneyBook) -> Bool {
        guard let data = try? JSONSerialization.data(withJSONObject: json, options: .fragmentsAllowed) else { return false }
        let dec = MoneySync.decoder
        switch key {
        case "cats": guard let v = try? dec.decode([MoneyCat].self, from: data) else { return false }; b.cats = v
        case "people": guard let v = try? dec.decode([String: String].self, from: data) else { return false }; b.people = v
        case "budget": guard let v = try? dec.decode(Double.self, from: data) else { return false }; b.budget = v
        case "plans": guard let v = try? dec.decode([String: Double].self, from: data) else { return false }; b.plans = v
        case "buckets": guard let v = try? dec.decode([MoneyBucket].self, from: data) else { return false }; b.buckets = v
        case "payees": guard let v = try? dec.decode([String: String].self, from: data) else { return false }; b.payees = v
        case "limits": guard let v = try? dec.decode([String: Double].self, from: data) else { return false }; b.limits = v
        case "kindBucket": guard let v = try? dec.decode([String: String].self, from: data) else { return false }; b.kindBucket = v
        case "balances": guard let v = try? dec.decode([String: MoneyBalance].self, from: data) else { return false }; b.balances = v
        case "dues": guard let v = try? dec.decode([MoneyDue].self, from: data) else { return false }; b.dues = v
        default: return false
        }
        return true
    }
}

@MainActor
enum MoneySync {
    private(set) static var running = false
    private(set) static var last: Date?
    private(set) static var note = ""
    private static var waiting: Task<Void, Never>?

    static let encoder: JSONEncoder = {
        let e = JSONEncoder()
        e.dateEncodingStrategy = .iso8601
        e.outputFormatting = .sortedKeys
        return e
    }()
    static let decoder: JSONDecoder = {
        let d = JSONDecoder()
        d.dateDecodingStrategy = .iso8601
        return d
    }()

    static func soon() {
        waiting?.cancel()
        waiting = Task {
            try? await Task.sleep(nanoseconds: 4_000_000_000)
            if !Task.isCancelled { await run() }
        }
    }

    static func run() async {
        let link = MooLink.shared
        guard !running, link.on else { return }
        running = true
        defer { running = false }
        let store = MoneyStore.shared
        var rounds = 0
        while rounds < 20 {
            rounds += 1
            let b = store.book
            guard !b.dirty.isEmpty || !b.dirtyMeta.isEmpty else { break }
            let ids = Array(b.dirty.prefix(1000))
            var byID: [String: MoneyEntry] = [:]
            for e in b.entries { byID[e.id] = e }
            var list: [[String: Any]] = []
            for id in ids {
                if let e = byID[id], var d = entryJSON(e) {
                    d["updated"] = e.updated.timeIntervalSince1970
                    d["deleted"] = false
                    list.append(d)
                } else if let at = b.removed[id] {
                    list.append(["id": id, "updated": at.timeIntervalSince1970, "deleted": true])
                }
            }
            var meta: [String: Any] = [:]
            let keys = ids.count < b.dirty.count ? [] : b.dirtyMeta
            for k in keys {
                guard let data = MoneyMeta.value(k, b, encoder),
                      let v = try? JSONSerialization.jsonObject(with: data, options: .fragmentsAllowed) else { continue }
                meta[k] = ["value": v, "updated": (b.metaAt[k] ?? Date()).timeIntervalSince1970]
            }
            let r = await link.postJSON("/api/money", ["entries": list, "meta": meta])
            guard r.code == 200 else {
                note = r.code == 0 ? "" : "Her PC said \(r.code)" + (r.why.isEmpty ? "" : ": " + r.why)
                return
            }
            var nb = store.book
            var sentAt: [String: Date] = [:]
            for id in ids { sentAt[id] = byID[id]?.updated ?? b.removed[id] }
            var nowAt: [String: Date] = nb.removed
            for e in nb.entries { nowAt[e.id] = e.updated }
            nb.dirty.removeAll { id in sentAt[id] != nil && nowAt[id] == sentAt[id] }
            for id in ids where byID[id] == nil && nb.removed[id] == sentAt[id] { nb.removed[id] = nil }
            if !keys.isEmpty { nb.dirtyMeta.removeAll { keys.contains($0) } }
            store.applyRemote(nb)
        }
        var pages = 0
        while pages < 50 {
            pages += 1
            guard let got = await link.getJSON("/api/money?since=\(store.book.syncV)") else { return }
            var nb = store.book
            var byID: [String: Int] = [:]
            for (i, e) in nb.entries.enumerated() { byID[e.id] = i }
            var drop = Set<String>()
            for raw in got["entries"] as? [[String: Any]] ?? [] {
                guard let id = raw["id"] as? String else { continue }
                let upd = Date(timeIntervalSince1970: (raw["updated"] as? NSNumber)?.doubleValue ?? 0)
                if nb.dirty.contains(id) { continue }
                if raw["deleted"] as? Bool == true {
                    if let i = byID[id], nb.entries[i].updated <= upd { drop.insert(id) }
                    continue
                }
                var d = raw
                d["updated"] = nil
                d["deleted"] = nil
                guard let data = try? JSONSerialization.data(withJSONObject: d),
                      var e = try? decoder.decode(MoneyEntry.self, from: data) else { continue }
                e.updated = upd
                if let i = byID[id] {
                    if nb.entries[i].updated.timeIntervalSince1970 + 0.001 < upd.timeIntervalSince1970 { nb.entries[i] = e }
                } else if nb.removed[id] == nil {
                    byID[id] = nb.entries.count
                    nb.entries.append(e)
                }
            }
            if !drop.isEmpty { nb.entries.removeAll { drop.contains($0.id) } }
            for (k, m) in got["meta"] as? [String: [String: Any]] ?? [:] {
                guard !nb.dirtyMeta.contains(k), let v = m["value"] else { continue }
                let upd = Date(timeIntervalSince1970: (m["updated"] as? NSNumber)?.doubleValue ?? 0)
                if (nb.metaAt[k] ?? .distantPast) < upd, MoneyMeta.take(k, v, into: &nb) { nb.metaAt[k] = upd }
            }
            nb.syncV = (got["v"] as? NSNumber)?.intValue ?? nb.syncV
            store.applyRemote(nb)
            if got["more"] as? Bool != true { break }
        }
        last = Date()
        note = ""
    }

    static func entryJSON(_ e: MoneyEntry) -> [String: Any]? {
        guard let data = try? encoder.encode(e) else { return nil }
        return (try? JSONSerialization.jsonObject(with: data)) as? [String: Any]
    }
}
