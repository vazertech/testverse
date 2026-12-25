import Foundation

enum Mkt: String, Codable, CaseIterable, Identifiable {
    case india, us
    var id: String { rawValue }
    var name: String { self == .india ? "India" : "US" }
    var currency: String { self == .india ? "INR" : "USD" }
    var sign: String { self == .india ? "₹" : "$" }
    var zone: TimeZone { TimeZone(identifier: self == .india ? "Asia/Kolkata" : "America/New_York")! }
}

enum MktBoard: String, Codable, CaseIterable { case shares, derivatives, currency }

enum MktClock {
    struct Session: Equatable { var open: Date; var close: Date; var note: String? = nil }
    enum State: Equatable {
        case open(until: Date, note: String?)
        case before(opens: Date)
        case shut(why: String, opens: Date?)

        var isOpen: Bool { if case .open = self { return true } else { return false } }
    }

    private static let calendars: [Mkt: Calendar] = Dictionary(uniqueKeysWithValues: Mkt.allCases.map { m in
        var c = Calendar(identifier: .gregorian); c.timeZone = m.zone; c.locale = Locale(identifier: "en_US_POSIX"); return (m, c)
    })
    static func calendar(_ m: Mkt) -> Calendar { calendars[m]! }

    static func key(_ d: Date, _ m: Mkt) -> String {
        let p = calendar(m).dateComponents([.year, .month, .day], from: d)
        return String(format: "%04d-%02d-%02d", p.year!, p.month!, p.day!)
    }
    static func minute(_ d: Date, _ m: Mkt) -> Int {
        let p = calendar(m).dateComponents([.hour, .minute], from: d)
        return p.hour! * 60 + p.minute!
    }
    static func date(_ key: String, _ minute: Int, _ m: Mkt) -> Date? {
        let p = key.split(separator: "-").compactMap { Int($0) }
        guard p.count == 3 else { return nil }
        return calendar(m).date(from: DateComponents(year: p[0], month: p[1], day: p[2], hour: minute / 60, minute: minute % 60))
    }
    static func turns(_ every: MktLook, _ a: Date, _ b: Date, _ m: Mkt) -> Bool {
        let c = calendar(m)
        switch every {
        case .close: return true
        case .half: return c.component(.year, from: a) * 2 + (c.component(.month, from: a) - 1) / 6 != c.component(.year, from: b) * 2 + (c.component(.month, from: b) - 1) / 6
        case .month: return c.dateComponents([.year, .month], from: a) != c.dateComponents([.year, .month], from: b)
        case .week:
            var iso = Calendar(identifier: .iso8601); iso.timeZone = m.zone
            return iso.dateComponents([.yearForWeekOfYear, .weekOfYear], from: a) != iso.dateComponents([.yearForWeekOfYear, .weekOfYear], from: b)
        }
    }

    static func ends(_ look: MktLook, _ t: Date, _ next: Date?, _ m: Mkt) -> Bool {
        if look == .close { return true }
        if knows(t, m) {
            if let s = session(key(t, m), m), t < s.close { return false }
            guard let n = Self.next(after: t, m) else { return false }
            return turns(look, t, n.close, m)
        }
        return next.map { turns(look, t, $0, m) } ?? false
    }

    static func session(_ key: String, _ m: Mkt, _ board: MktBoard = .shares) -> Session? {
        let h = MktHoursBook.of(m)
        if let s = h.special[key] {
            guard let a = date(key, s.open, m), let b = date(key, s.close, m) else { return nil }
            return Session(open: a, close: b, note: s.note)
        }
        guard h.holidays[key] == nil, h.also[board]?[key] == nil, let noon = date(key, 720, m) else { return nil }
        let day = calendar(m).component(.weekday, from: noon)
        guard day != 1, day != 7 else { return nil }
        var (o, c) = h.hours[board] ?? h.hours[.shares]!
        if let old = h.changed, key < old.day, let was = old.was[board] { (o, c) = was }
        let end = h.early[key].map { min(c, $0) } ?? c
        guard let a = date(key, o, m), let b = date(key, end, m) else { return nil }
        return Session(open: a, close: b, note: end < c ? "Closes early" : nil)
    }

    static func next(after d: Date, _ m: Mkt, _ board: MktBoard = .shares) -> Session? {
        let c = calendar(m)
        for i in 0...14 {
            guard let day = c.date(byAdding: .day, value: i, to: d) else { continue }
            if let s = session(key(day, m), m, board), s.open > d { return s }
        }
        return nil
    }

    static func settling(_ d: Date, _ m: Mkt, _ board: MktBoard = .shares) -> Bool {
        let h = MktHoursBook.of(m), k = key(d, m)
        guard let end = h.auction[board], h.special[k] == nil, let s = session(k, m, board), let e = date(k, end, m) else { return false }
        return d >= s.close && d < e
    }

    static func state(_ d: Date, _ m: Mkt, _ board: MktBoard = .shares) -> State {
        let k = key(d, m)
        if let s = session(k, m, board) {
            if d < s.open { return .before(opens: s.open) }
            if d < s.close { return .open(until: s.close, note: s.note) }
            return .shut(why: settling(d, m, board) ? "Closing auction" : "Closed for today", opens: next(after: d, m, board)?.open)
        }
        let h = MktHoursBook.of(m)
        return .shut(why: h.holidays[k] ?? h.also[board]?[k] ?? "Weekend", opens: next(after: d, m, board)?.open)
    }

    static func knows(_ d: Date, _ m: Mkt) -> Bool { (Int(key(d, m).prefix(4)) ?? 9999) <= MktHoursBook.of(m).through }
}

enum MktFeed: Codable, Equatable {
    case live
    case delayed(minutes: Int)
    case close
    case unknown
    case sample
}

struct MktStamp: Codable, Equatable {
    var at: Date
    var feed: MktFeed
    var source: String

    enum Kind: String { case live, delayed, old, close, sample }

    func kind(now: Date, _ m: Mkt, _ board: MktBoard = .shares) -> Kind {
        switch feed {
        case .sample: return .sample
        case .close: return .close
        case .delayed, .unknown, .live:
            if case .open = MktClock.state(now, m, board) {
                if feed == .live { return now.timeIntervalSince(at) < 60 && now.timeIntervalSince(at) > -5 ? .live : .old }
                return .delayed
            }
            guard !MktClock.settling(now, m, board), let s = MktClock.session(MktClock.key(at, m), m, board) else { return .old }
            return at >= s.close.addingTimeInterval(MktHoursBook.of(m).auction[board] == nil ? -60 : 0) ? .close : .old
        }
    }

    func words(now: Date, _ m: Mkt, _ board: MktBoard = .shares) -> String {
        let k = MktClock.key(at, m), min = MktClock.minute(at, m)
        let day = MktStamp.day(k), clock = String(format: "%02d:%02d", min / 60, min % 60)
        let when = k == MktClock.key(now, m) ? clock : "\(day), \(clock)"
        switch kind(now: now, m, board) {
        case .sample: return "Sample"
        case .live: return "Live, \(clock)"
        case .close: return "Close, \(day)"
        case .old: return "Last seen \(when)"
        case .delayed:
            if case .delayed(let n) = feed { return "\(n) min late, \(when)" }
            return "May be late, \(when)"
        }
    }
    static func day(_ key: String) -> String {
        let p = key.split(separator: "-").compactMap { Int($0) }
        guard p.count == 3, (1...12).contains(p[1]) else { return key }
        return "\(p[2]) " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][p[1] - 1]
    }
}
