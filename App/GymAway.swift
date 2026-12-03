import Foundation

@MainActor
enum GymAway {
    static let tab = "/api/gym"
    nonisolated static let changes: Set<String> = ["/api/gym/in", "/api/gym/set", "/api/gym/done", "/api/gym/skip", "/api/gym/out"]
    private static let localKey = "moo.gym.local"
    private static let countKey = "moo.gym.count"

    struct No: Error { let code: Int; let detail: String }

    static func handles(_ method: String, _ path: String) -> Bool {
        method == "POST" && (changes.contains(path) || localUndo(path) != nil)
    }

    nonisolated static func localUndo(_ path: String) -> Int? {
        let head = "/api/gym/set/", tail = "/undo"
        guard path.hasPrefix(head), path.hasSuffix(tail), path.count > head.count + tail.count else { return nil }
        guard let n = Int(path.dropFirst(head.count).dropLast(tail.count)), n < 0 else { return nil }
        return n
    }

    static func answer(path: String, body: Data?) -> (Int, Data) {
        do {
            var b: [String: Any] = [:]
            if let d = body, !d.isEmpty { b = ((try? JSONSerialization.jsonObject(with: d)) as? [String: Any]) ?? [:] }
            guard let kept = ApiCache.get(tab),
                  var state = (try? JSONSerialization.jsonObject(with: kept.0)) as? [String: Any] else {
                throw No(code: 503, detail: "The gym plan isn't on this phone yet: open the Gym tab once while her PC is on.")
            }
            if let sid = localUndo(path) { try undo(sid, &state) } else { try change(path, b, body, &state) }
            let out = try JSONSerialization.data(withJSONObject: state)
            ApiCache.put(tab, out)
            return (200, out)
        } catch let e as No {
            return (e.code, (try? JSONSerialization.data(withJSONObject: ["detail": e.detail])) ?? Data("{}".utf8))
        } catch {
            return (503, Data(#"{"detail":"Her PC is away. This needs her PC on."}"#.utf8))
        }
    }

    private static func change(_ path: String, _ b: [String: Any], _ body: Data?, _ state: inout [String: Any]) throws {
        let today = day(Date())
        var s = state["session"] as? [String: Any]

        if path == "/api/gym/in" {
            guard (b["mode"] as? String ?? "next") == "next" else {
                throw No(code: 503, detail: "This way to start needs her PC. Get in with Next works while she's away.")
            }
            if let x = s, x["day"] as? String == today {
                if x["status"] as? String == "done" { throw No(code: 400, detail: "Today's session is done already.") }
            } else {
                guard var n = state["next"] as? [String: Any] else {
                    throw No(code: 503, detail: "Nothing planned is on this phone: Get in needs her PC today.")
                }
                n["day"] = today
                n["label"] = "Today"
                s = n
                state["next"] = NSNull()
                state["ahead"] = Array((state["ahead"] as? [Any] ?? []).dropFirst())
                state["day"] = today
            }
            guard var x = s, let pid = x["id"] as? Int else { throw No(code: 503, detail: "Her PC is away.") }
            _ = try queue(path, body)
            if x["visit"] == nil || x["visit"] is NSNull {
                x["visit"] = ["id": 0, "start": hhmm(Date()), "minutes": 0] as [String: Any]
                UserDefaults.standard.set(Date(), forKey: "moo.gym.start.\(pid)")
            }
            state["session"] = x
            return
        }

        if path == "/api/gym/out" {
            guard var x = s, let v = x["visit"], !(v is NSNull) else { throw No(code: 400, detail: "You are not in.") }
            var exs = x["exercises"] as? [[String: Any]] ?? []
            _ = try queue(path, body)
            finish(&x, &exs, leaving: true)
            put(&state, x, exs)
            return
        }

        guard var x = s, let pid = x["id"] as? Int, int(b["plan_id"]) == pid else {
            throw No(code: 503, detail: "That session isn't on this phone: it needs her PC.")
        }
        var exs = x["exercises"] as? [[String: Any]] ?? []
        guard let i = int(b["ex"]), exs.indices.contains(i) else {
            throw No(code: 400, detail: "ex: no such exercise in this session")
        }
        var e = exs[i]
        var done = e["done"] as? [[String: Any]] ?? []
        let status = x["status"] as? String ?? ""
        let inNow = !(x["visit"] == nil || x["visit"] is NSNull)

        switch path {
        case "/api/gym/set":
            guard ["planned", "done"].contains(status) else { throw No(code: 400, detail: "set: that session is " + status) }
            let reps = try amount(b["reps"], 1, 600, "reps")
            let kg = try weight(b["kg"])
            let item = try queue(path, body)
            let entry: [String: Any] = ["id": local(item), "reps": reps, "kg": kg.map { $0 as Any } ?? NSNull(), "pr": false]
            done.append(entry)
            e["done"] = done
            e["skipped"] = false
            e["closed"] = done.count >= sets(e)
            if var next = e["set"] as? [String: Any], let n = next["n"] as? Int { next["n"] = n + 1; e["set"] = next }
            exs[i] = e
        case "/api/gym/done":
            guard ["planned", "done"].contains(status) else { throw No(code: 400, detail: "done: that session is " + status) }
            if given(b["reps"]) {
                let reps = try amount(b["reps"], 1, 600, "reps")
                let k = try given(b["sets"]) ? amount(b["sets"], 1, 12, "sets") : sets(e)
                let kg = try weight(b["kg"])
                let item = try queue(path, body)
                let w: Any = (kg ?? 0) > 0 ? kg! as Any : NSNull()
                var made: [[String: Any]] = []
                for _ in 0..<k { made.append(["id": local(item), "reps": reps, "kg": w, "pr": false]) }
                done = made
            } else {
                guard !done.isEmpty else { throw No(code: 400, detail: "Record a set first, or skip it.") }
                _ = try queue(path, body)
            }
            e["done"] = done
            e["skipped"] = false
            e["closed"] = true
            exs[i] = e
            finish(&x, &exs, leaving: false)
        case "/api/gym/skip":
            guard inNow else { throw No(code: 400, detail: "Get in first.") }
            _ = try queue(path, body)
            e["skipped"] = done.isEmpty
            e["closed"] = true
            exs[i] = e
            finish(&x, &exs, leaving: false)
        default:
            throw No(code: 503, detail: "Her PC is away. This needs her PC on.")
        }
        put(&state, x, exs)
    }

    private static func undo(_ sid: Int, _ state: inout [String: Any]) throws {
        var map = UserDefaults.standard.dictionary(forKey: localKey) as? [String: String] ?? [:]
        guard let item = map[String(sid)], Outbox.all().contains(where: { $0.id == item }) else {
            throw No(code: 409, detail: "That set is on her PC now: open the Gym tab again.")
        }
        Outbox.remove(item)
        MooLink.shared.outboxChanged()
        let gone = Set(map.filter { $0.value == item }.compactMap { Int($0.key) })
        map = map.filter { $0.value != item }
        UserDefaults.standard.set(map, forKey: localKey)
        guard let x = state["session"] as? [String: Any] else { return }
        var exs = x["exercises"] as? [[String: Any]] ?? []
        for i in exs.indices {
            let done = (exs[i]["done"] as? [[String: Any]] ?? []).filter { !gone.contains(int($0["id"]) ?? 0) }
            if done.count != (exs[i]["done"] as? [Any] ?? []).count {
                exs[i]["done"] = done
                exs[i]["closed"] = done.count >= sets(exs[i])
                exs[i]["skipped"] = false
            }
        }
        put(&state, x, exs)
    }

    private static func finish(_ x: inout [String: Any], _ exs: inout [[String: Any]], leaving: Bool) {
        let did = exs.contains { !($0["done"] as? [Any] ?? []).isEmpty }
        let free = x["free"] as? Bool ?? false
        let over = !free && exs.allSatisfy { $0["closed"] as? Bool ?? false }
        guard leaving || over, did || leaving else { return }
        if did && x["status"] as? String == "planned" {
            x["status"] = "done"
            x["minutes"] = minutesIn(x)
            let all = exs.flatMap { $0["done"] as? [[String: Any]] ?? [] }
            let volume = all.reduce(0.0) { $0 + (num($1["kg"]) ?? 0) * (num($1["reps"]) ?? 0) }
            let skipped: [Any] = exs.filter { ($0["done"] as? [Any] ?? []).isEmpty }.map { $0["name"] ?? "" }
            x["summary"] = ["sets": all.count, "volume": Int(volume.rounded()), "bests": [Any](),
                            "skipped": skipped] as [String: Any]
        }
        x["visit"] = NSNull()
    }

    private static func minutesIn(_ x: [String: Any]) -> Any {
        let pid = x["id"] as? Int ?? 0
        var start = UserDefaults.standard.object(forKey: "moo.gym.start.\(pid)") as? Date
        if start == nil, let v = x["visit"] as? [String: Any], let hm = v["start"] as? String {
            let f = DateFormatter()
            f.locale = Locale(identifier: "en_US_POSIX")
            f.dateFormat = "yyyy-MM-dd HH:mm"
            start = f.date(from: day(Date()) + " " + hm)
        }
        guard let s = start, s < Date() else { return x["minutes"] ?? NSNull() }
        return max(1, Int(Date().timeIntervalSince(s) / 60))
    }

    private static func put(_ state: inout [String: Any], _ x0: [String: Any], _ exs: [[String: Any]]) {
        var x = x0
        x["exercises"] = exs
        x["sets_done"] = exs.reduce(0) { $0 + min(($1["done"] as? [Any] ?? []).count, sets($1)) }
        x["ex_done"] = exs.filter { !($0["done"] as? [Any] ?? []).isEmpty }.count
        x["at"] = exs.firstIndex { !($0["closed"] as? Bool ?? false) }.map { $0 as Any } ?? NSNull()
        state["session"] = x
        if x["status"] as? String == "done", var week = state["week"] as? [[String: Any]] {
            for i in week.indices where week[i]["today"] as? Bool == true { week[i]["state"] = "done" }
            state["week"] = week
        }
    }

    private static func queue(_ path: String, _ body: Data?) throws -> String {
        guard let id = Outbox.add(method: "POST", path: path, query: nil, body: body) else {
            throw No(code: 503, detail: "Her PC is away. This needs her PC on.")
        }
        MooLink.shared.outboxChanged()
        return id
    }

    private static func local(_ item: String) -> Int {
        let n = UserDefaults.standard.integer(forKey: countKey) + 1
        UserDefaults.standard.set(n, forKey: countKey)
        var map = UserDefaults.standard.dictionary(forKey: localKey) as? [String: String] ?? [:]
        map[String(-n)] = item
        UserDefaults.standard.set(map, forKey: localKey)
        return -n
    }

    private static func sets(_ e: [String: Any]) -> Int { max(1, int(e["sets"]) ?? 1) }

    private static func given(_ v: Any?) -> Bool {
        guard let v = v, !(v is NSNull) else { return false }
        return "\(v)" != ""
    }

    private static func num(_ v: Any?) -> Double? {
        guard let v = v else { return nil }
        switch v {
        case let n as NSNumber: return n.doubleValue
        case let s as String: return Double(s.trimmingCharacters(in: .whitespaces))
        default: return nil
        }
    }

    private static func int(_ v: Any?) -> Int? { num(v).flatMap { $0 == $0.rounded() ? Int($0) : nil } }

    private static func amount(_ v: Any?, _ lo: Int, _ hi: Int, _ what: String) throws -> Int {
        guard let n = num(v), n >= Double(lo), n <= Double(hi) else { throw No(code: 400, detail: "\(what): \(lo) to \(hi)") }
        return Int(n)
    }

    private static func weight(_ v: Any?) throws -> Double? {
        guard given(v) else { return nil }
        guard let n = num(v), n >= 0, n <= 500 else { throw No(code: 400, detail: "kg: 0 to 500") }
        return (n * 100).rounded() / 100
    }

    private static func day(_ d: Date) -> String { fmt("yyyy-MM-dd").string(from: d) }
    private static func hhmm(_ d: Date) -> String { fmt("HH:mm").string(from: d) }
    private static func fmt(_ f: String) -> DateFormatter {
        let x = DateFormatter()
        x.locale = Locale(identifier: "en_US_POSIX")
        x.dateFormat = f
        return x
    }
}
