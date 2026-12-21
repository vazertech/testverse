import AppIntents
import Combine
import Foundation
import UserNotifications

struct MoneyEntry: Codable, Identifiable, Hashable {
    var id = UUID().uuidString
    var amount: Double
    var income = false
    var category = "other"
    var payee = ""
    var note = ""
    var way = "upi"
    var at = Date()
    var account = ""
    var ref = ""
    var sms = ""
    var via = ""
    var bank = ""
    var check = false
    var parts: [MoneyPart] = []
    var tags: [String] = []
    var updated = Date()

    enum CodingKeys: String, CodingKey { case id, amount, income, category, payee, note, way, at, account, ref, sms, via, bank, check, parts, tags, updated }
}

extension MoneyEntry {
    init(from d: Decoder) throws {
        let c = try d.container(keyedBy: CodingKeys.self)
        id = try c.decodeIfPresent(String.self, forKey: .id) ?? UUID().uuidString
        amount = try c.decodeIfPresent(Double.self, forKey: .amount) ?? 0
        income = try c.decodeIfPresent(Bool.self, forKey: .income) ?? false
        category = try c.decodeIfPresent(String.self, forKey: .category) ?? "other"
        payee = try c.decodeIfPresent(String.self, forKey: .payee) ?? ""
        note = try c.decodeIfPresent(String.self, forKey: .note) ?? ""
        way = try c.decodeIfPresent(String.self, forKey: .way) ?? "upi"
        at = try c.decodeIfPresent(Date.self, forKey: .at) ?? Date()
        account = try c.decodeIfPresent(String.self, forKey: .account) ?? ""
        ref = try c.decodeIfPresent(String.self, forKey: .ref) ?? ""
        sms = try c.decodeIfPresent(String.self, forKey: .sms) ?? ""
        via = try c.decodeIfPresent(String.self, forKey: .via) ?? ""
        bank = try c.decodeIfPresent(String.self, forKey: .bank) ?? ""
        check = try c.decodeIfPresent(Bool.self, forKey: .check) ?? false
        parts = (try? c.decodeIfPresent([MoneyPart].self, forKey: .parts)) ?? []
        tags = (try? c.decodeIfPresent([String].self, forKey: .tags)) ?? []
        updated = (try? c.decodeIfPresent(Date.self, forKey: .updated)) ?? at
    }

    var said: String {
        if payee.isEmpty { return income ? "in" : "spent" }
        if income { return "from " + payee }
        return (category == "people" ? "to " : "at ") + payee
    }
}

struct MoneyPart: Codable, Identifiable, Hashable {
    var id = UUID().uuidString
    var name = ""
    var amount: Double = 0
    var category = "other"
}

extension MoneyEntry {
    var pieces: [(kind: String, amount: Double)] {
        let lines = parts.filter { $0.amount > 0 }
        guard !lines.isEmpty else { return [(kind: category, amount: amount)] }
        let sum = lines.reduce(0) { $0 + $1.amount }
        let scale = sum > amount && sum > 0 ? amount / sum : 1
        var out = lines.map { (kind: $0.category, amount: $0.amount * scale) }
        if amount - sum > 0.005 { out.append((kind: category, amount: amount - sum)) }
        return out
    }
}

struct MoneyBook: Codable, Equatable {
    var entries: [MoneyEntry] = []
    var budget: Double = 0
    var payees: [String: String] = [:]
    var balances: [String: MoneyBalance] = [:]
    var dues: [MoneyDue] = []
    var limits: [String: Double] = [:]
    var cats: [MoneyCat] = []
    var people: [String: String] = [:]
    var buckets: [MoneyBucket] = []
    var plans: [String: Double] = [:]
    var kindBucket: [String: String] = [:]
    var removed: [String: Date] = [:]
    var metaAt: [String: Date] = [:]
    var dirty: [String] = []
    var dirtyMeta: [String] = []
    var syncV = 0

    enum CodingKeys: String, CodingKey {
        case entries, budget, payees, balances, dues, limits, cats, people, buckets, plans, kindBucket, removed, metaAt, dirty,
             dirtyMeta, syncV
    }
}

struct MoneyCat: Codable, Equatable, Hashable, Identifiable {
    var id = "c" + UUID().uuidString.prefix(8).lowercased()
    var name = ""
    var icon = "tag"
    var income = false
    var bucket = "spent"
}

struct MoneyBucket: Codable, Equatable, Hashable, Identifiable {
    var id = "b" + UUID().uuidString.prefix(8).lowercased()
    var name = ""
    var icon = "square.stack"

    static let builtIn = [MoneyBucket(id: "spent", name: "Spent", icon: "cart"),
                          MoneyBucket(id: "invested", name: "Invested", icon: "chart.line.uptrend.xyaxis"),
                          MoneyBucket(id: "saved", name: "Saved", icon: "banknote")]
    static let icons = ["square.stack", "house", "heart", "gift", "airplane", "graduationcap", "car", "pawprint",
                        "figure.2.and.child.holdinghands", "building.2", "cross.case", "sparkles"]
}

extension MoneyBook {
    var allBuckets: [MoneyBucket] { MoneyBucket.builtIn + buckets }

    func bucket(of kind: String) -> String {
        if let b = kindBucket[kind] { return b }
        if let c = cats.first(where: { $0.id == kind }) { return c.income ? "" : c.bucket }
        if MoneyKind.moved(kind) || MoneyKind.fits(kind, income: true) && !MoneyKind.fits(kind, income: false) { return "" }
        switch kind {
        case "invest": return "invested"
        case "savings": return "saved"
        default: return "spent"
        }
    }

    func plan(_ bucket: String) -> Double { bucket == "spent" ? budget : plans[bucket] ?? 0 }

    var creditCards: Set<String> {
        var s = Set(entries.filter { $0.category == "cardbill" }.compactMap(Self.card))
        for b in balances.values where b.limit && b.account.count >= 4 { s.insert(String(b.account.suffix(4))) }
        return s
    }

    static func card(_ bill: MoneyEntry) -> String? {
        for t in [bill.payee, bill.note] {
            if let r = t.range(of: #"(?<![0-9])[0-9]{4}(?![0-9])"#, options: .regularExpression) { return String(t[r]) }
        }
        return nil
    }

    func cardSpend(_ e: MoneyEntry, cards: Set<String>) -> Bool {
        !e.income && e.category != "cardbill" && e.account.count >= 4 && cards.contains(String(e.account.suffix(4)))
    }

    func onBill(_ bill: MoneyEntry) -> [MoneyEntry] {
        guard let c = Self.card(bill) else { return [] }
        let from = entries.filter { $0.category == "cardbill" && $0.id != bill.id && $0.at < bill.at && Self.card($0) == c }
            .map(\.at).max() ?? .distantPast
        return entries.filter { cardSpend($0, cards: [c]) && $0.at > from && $0.at <= bill.at }.sorted { $0.at > $1.at }
    }

    func person(_ payee: String) -> String { people[BankSMS.clean(payee).lowercased()] ?? "" }

    static let metaKeys = ["cats", "people", "budget", "plans", "buckets", "payees", "limits", "kindBucket", "balances", "dues"]
}

struct MoneyBalance: Codable, Equatable, Hashable {
    var bank = ""
    var account = ""
    var amount: Double = 0
    var limit = false
    var at = Date()
}

struct MoneyDue: Codable, Equatable, Hashable, Identifiable {
    var id = UUID().uuidString
    var amount: Double = 0
    var payee = ""
    var bank = ""
    var account = ""
    var on: Date?
    var said = Date()
}

extension MoneyBook {
    init(from d: Decoder) throws {
        let c = try d.container(keyedBy: CodingKeys.self)
        entries = try c.decodeIfPresent([MoneyEntry].self, forKey: .entries) ?? []
        budget = try c.decodeIfPresent(Double.self, forKey: .budget) ?? 0
        payees = try c.decodeIfPresent([String: String].self, forKey: .payees) ?? [:]
        balances = (try? c.decodeIfPresent([String: MoneyBalance].self, forKey: .balances)) ?? [:]
        dues = (try? c.decodeIfPresent([MoneyDue].self, forKey: .dues)) ?? []
        limits = (try? c.decodeIfPresent([String: Double].self, forKey: .limits)) ?? [:]
        cats = (try? c.decodeIfPresent([MoneyCat].self, forKey: .cats)) ?? []
        people = (try? c.decodeIfPresent([String: String].self, forKey: .people)) ?? [:]
        buckets = (try? c.decodeIfPresent([MoneyBucket].self, forKey: .buckets)) ?? []
        plans = (try? c.decodeIfPresent([String: Double].self, forKey: .plans)) ?? [:]
        kindBucket = (try? c.decodeIfPresent([String: String].self, forKey: .kindBucket)) ?? [:]
        removed = (try? c.decodeIfPresent([String: Date].self, forKey: .removed)) ?? [:]
        metaAt = (try? c.decodeIfPresent([String: Date].self, forKey: .metaAt)) ?? [:]
        dirty = (try? c.decodeIfPresent([String].self, forKey: .dirty)) ?? []
        dirtyMeta = (try? c.decodeIfPresent([String].self, forKey: .dirtyMeta)) ?? []
        syncV = (try? c.decodeIfPresent(Int.self, forKey: .syncV)) ?? 0
        if dirty.isEmpty && syncV == 0 && !entries.isEmpty { dirty = entries.map(\.id) }
    }
}

enum MoneyFile {
    static var url: URL { (group ?? local).appendingPathComponent("money.json") }
    private static var group: URL? { FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: MooGroup.id) }
    private static var local: URL {
        FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask).first ?? FileManager.default.temporaryDirectory
    }

    static func read() -> MoneyBook {
        let d = JSONDecoder()
        d.dateDecodingStrategy = .iso8601
        if let data = try? Data(contentsOf: url), let b = try? d.decode(MoneyBook.self, from: data) { return b }
        let old = local.appendingPathComponent("money.json")
        if group != nil, let data = try? Data(contentsOf: old), let b = try? d.decode(MoneyBook.self, from: data) {
            write(b)
            return b
        }
        return MoneyBook()
    }

    static func write(_ b: MoneyBook) {
        let e = JSONEncoder()
        e.dateEncodingStrategy = .iso8601
        e.outputFormatting = [.sortedKeys]
        guard let data = try? e.encode(b) else { return }
        try? FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
        try? data.write(to: url, options: .atomic)
    }
}

@MainActor
final class MoneyStore: ObservableObject {
    static let shared = MoneyStore()
    @Published private(set) var book: MoneyBook

    private init() {
        book = MoneyFile.read()
        MoneyKind.custom = book.cats
    }

    enum Added {
        case logged(MoneyEntry)
        case same(MoneyEntry)
        case skipped(String)
        case due(MoneyDue)
        case balance(MoneyBalance)

        var line: String {
            switch self {
            case let .logged(e): return "\(MoneyFmt.rupees(e.amount)) \(e.said), logged" + (e.check ? " (needs a look)" : "")
            case let .due(d): return "Coming up: \(MoneyFmt.rupees(d.amount))" + (d.payee.isEmpty ? "" : " to " + d.payee) + ", noted"
            case let .balance(b): return (b.limit ? "Card limit left " : "Balance ") + MoneyFmt.rupees(b.amount) + ", noted"
            case let .same(e): return "Already logged: \(MoneyFmt.rupees(e.amount)) \(e.said)"
            case let .skipped(why): return "Not logged: " + why
            }
        }
    }

    static func key(_ payee: String) -> String { BankSMS.clean(payee).lowercased() }

    func reload() {
        let b = MoneyFile.read()
        if b != book { book = b; MoneyKind.custom = b.cats }
    }

    func addMessage(_ text: String, received: Date = Date()) -> Added {
        reload()
        let t = BankSMS.clean(text)
        if let same = book.entries.first(where: { $0.sms == t && abs($0.at.timeIntervalSince(received)) < 172_800 }) { return .same(same) }
        switch BankSMS.read(t, now:received) {
        case let .skipped(why):
            return .skipped(why)
        case let .due(d):
            var b = book
            let due = MoneyDue(amount: d.amount, payee: d.payee, bank: d.bank, account: d.account, on: d.date)
            if b.dues.contains(where: { $0.amount == due.amount && $0.payee == due.payee && $0.on == due.on }) { return .due(due) }
            b.dues.append(due)
            b.dues = Array(b.dues.filter { ($0.on ?? $0.said) > Date().addingTimeInterval(-86_400 * 3) }.suffix(40))
            commit(b)
            return .due(due)
        case let .balance(x):
            let bal = MoneyBalance(bank: x.bank, account: x.account, amount: x.amount, limit: x.holder == "credit")
            var b = book
            b.balances[x.bank + "|" + x.account] = bal
            commit(b)
            return .balance(bal)
        case let .payment(r):
            if let same = book.entries.first(where: { old in
                let samePayee = !r.payee.isEmpty && Self.key(old.payee) == Self.key(r.payee)
                return !old.sms.isEmpty && old.income == r.income && abs(old.amount - r.amount) < 0.005 &&
                    (old.ref.isEmpty || r.ref.isEmpty) && !r.account.isEmpty && old.account == r.account &&
                    samePayee && abs(old.at.timeIntervalSince(received)) < 90
            }) { return .same(same) }
            if !r.ref.isEmpty, let same = book.entries.first(where: { $0.ref == r.ref && $0.income == r.income }) { return .same(same) }
            var kind = r.kind
            if let mine = book.payees[Self.key(r.payee)], !r.payee.isEmpty, MoneyKind.fits(mine, income: r.income) { kind = mine }
            var e = MoneyEntry(amount: r.amount, income: r.income, category: kind, payee: r.payee, note: "",
                               way: r.way, at: r.date ?? received, account: r.account, ref: r.ref, sms: t)
            e.via = r.via
            e.bank = r.bank
            e.check = r.sure < BankSMS.lookBelow
            var b = book
            b.entries.append(e)
            if !r.account.isEmpty, let v = r.balance ?? r.limit {
                b.balances[r.bank + "|" + r.account] = MoneyBalance(bank: r.bank, account: r.account, amount: v, limit: r.balance == nil, at: e.at)
            }
            commit(b)
            return .logged(e)
        }
    }

    func guess(payee: String, income: Bool) -> String {
        if let mine = book.payees[Self.key(payee)], MoneyKind.fits(mine, income: income) { return mine }
        return MoneyKind.guess(payee: payee, text: "", income: income, person: false)
    }

    func suggest(_ e: MoneyEntry) -> String {
        if !e.payee.isEmpty, let mine = book.payees[Self.key(e.payee)], MoneyKind.fits(mine, income: e.income) { return mine }
        let text = [e.sms, e.note, e.parts.map(\.name).joined(separator: " ")].joined(separator: " ")
        return MoneyKind.guess(payee: e.payee, text: text, income: e.income, person: false, via: e.via)
    }

    func setLimit(_ kind: String, _ v: Double) {
        var b = book
        b.limits[kind] = v > 0 ? v : nil
        commit(b)
    }

    func addMany(_ list: [MoneyEntry]) -> (added: Int, same: Int) {
        var b = book
        var seen = Set(b.entries.flatMap(Self.sameKeys))
        let had = seen
        var added = 0, same = 0
        for e in list {
            let keys = Self.sameKeys(e)
            if keys.contains(where: had.contains) { same += 1; continue }
            seen.formUnion(keys)
            b.entries.append(e)
            added += 1
        }
        if added > 0 { commit(b) }
        return (added, same)
    }

    private static func sameKeys(_ e: MoneyEntry) -> [String] {
        let d = Calendar.current.dateComponents([.year, .month, .day], from: e.at)
        let day = "d|\(d.year ?? 0)-\(d.month ?? 0)-\(d.day ?? 0)|\(Int((e.amount * 100).rounded()))|\(e.income)|\(key(e.payee))"
        return e.ref.isEmpty ? [day] : [day, "r|\(e.ref)|\(e.income)"]
    }

    func add(_ e: MoneyEntry, remember: Bool = false) {
        var b = book
        b.entries.append(e)
        if remember, !Self.key(e.payee).isEmpty { b.payees[Self.key(e.payee)] = e.category }
        commit(b)
    }

    func update(_ e: MoneyEntry, others: Bool = false) {
        var e = e
        e.check = false
        var b = book
        guard let i = b.entries.firstIndex(where: { $0.id == e.id }) else { return }
        let old = b.entries[i]
        b.entries[i] = e
        let k = Self.key(e.payee)
        if old.category != e.category, !k.isEmpty {
            b.payees[k] = e.category
            if others {
                for j in b.entries.indices where j != i && Self.key(b.entries[j].payee) == k && b.entries[j].income == e.income {
                    b.entries[j].category = e.category
                }
            }
        }
        commit(b)
    }

    func others(like e: MoneyEntry) -> Int {
        let k = Self.key(e.payee)
        guard !k.isEmpty else { return 0 }
        return book.entries.filter { $0.id != e.id && Self.key($0.payee) == k && $0.income == e.income }.count
    }

    @discardableResult
    func remove(_ id: String) -> MoneyEntry? {
        var b = book
        guard let i = b.entries.firstIndex(where: { $0.id == id }) else { return nil }
        let e = b.entries.remove(at: i)
        commit(b)
        return e
    }

    func restore(_ e: MoneyEntry) {
        guard !book.entries.contains(where: { $0.id == e.id }) else { return }
        add(e)
    }

    func setBudget(_ v: Double) {
        var b = book
        b.budget = max(0, v.isFinite ? v : 0)
        commit(b)
    }

    @discardableResult
    func addCat(_ name: String, icon: String, income: Bool, bucket: String) -> String {
        var b = book
        let c = MoneyCat(name: name.trimmingCharacters(in: .whitespacesAndNewlines), icon: icon, income: income, bucket: bucket)
        b.cats.append(c)
        commit(b)
        return c.id
    }

    func updateCat(_ c: MoneyCat) {
        var b = book
        guard let i = b.cats.firstIndex(where: { $0.id == c.id }) else { return }
        b.cats[i] = c
        commit(b)
    }

    func removeCat(_ id: String) {
        var b = book
        b.cats.removeAll { $0.id == id }
        for i in b.entries.indices where b.entries[i].category == id { b.entries[i].category = "other" }
        b.payees = b.payees.filter { $0.value != id }
        commit(b)
    }

    func setPerson(_ payee: String, _ who: String) {
        let k = Self.key(payee)
        guard !k.isEmpty else { return }
        var b = book
        let w = who.trimmingCharacters(in: .whitespacesAndNewlines)
        b.people[k] = w.isEmpty ? nil : w
        commit(b)
    }

    func setPeople(_ map: [String: String]) {
        var b = book
        for (payee, who) in map {
            let k = Self.key(payee), w = who.trimmingCharacters(in: .whitespacesAndNewlines)
            if !k.isEmpty && !w.isEmpty { b.people[k] = w }
        }
        commit(b)
    }

    @discardableResult
    func addBucket(_ name: String, icon: String, plan: Double) -> String {
        var b = book
        let n = MoneyBucket(name: name.trimmingCharacters(in: .whitespacesAndNewlines), icon: icon)
        b.buckets.append(n)
        if plan > 0 { b.plans[n.id] = plan }
        commit(b)
        return n.id
    }

    func removeBucket(_ id: String) {
        var b = book
        b.buckets.removeAll { $0.id == id }
        b.plans[id] = nil
        b.kindBucket = b.kindBucket.filter { $0.value != id }
        for i in b.cats.indices where b.cats[i].bucket == id { b.cats[i].bucket = "spent" }
        commit(b)
    }

    func renameBucket(_ n: MoneyBucket) {
        var b = book
        guard let i = b.buckets.firstIndex(where: { $0.id == n.id }) else { return }
        b.buckets[i] = n
        commit(b)
    }

    func setPlan(_ bucket: String, _ v: Double) {
        if bucket == "spent" { setBudget(v); return }
        var b = book
        b.plans[bucket] = v > 0 && v.isFinite ? v : nil
        commit(b)
    }

    func setBucket(kind: String, _ bucket: String) {
        var b = book
        if let i = b.cats.firstIndex(where: { $0.id == kind }) { b.cats[i].bucket = bucket } else { b.kindBucket[kind] = bucket }
        commit(b)
    }

    var tags: [String] {
        var n: [String: Int] = [:]
        for e in book.entries { for t in e.tags { n[t, default: 0] += 1 } }
        return n.sorted { $0.value == $1.value ? $0.key < $1.key : $0.value > $1.value }.map(\.key)
    }

    func applyRemote(_ b: MoneyBook) {
        book = b
        MoneyFile.write(b)
        MoneyLive.note(b)
        MoneyKind.custom = b.cats
    }

    private func commit(_ b: MoneyBook) {
        var b = b
        Self.mark(old: book, new: &b)
        book = b
        MoneyFile.write(b)
        MoneyLive.note(b)
        MoneyNudge.plan(b)
        MoneyKind.custom = b.cats
        MoneySync.soon()
    }

    private static func mark(old: MoneyBook, new b: inout MoneyBook) {
        let now = Date()
        var was: [String: MoneyEntry] = [:]
        for e in old.entries { was[e.id] = e }
        var dirty = Set(b.dirty)
        for i in b.entries.indices {
            let e = b.entries[i]
            if let o = was.removeValue(forKey: e.id), o == e { continue }
            b.entries[i].updated = now
            dirty.insert(e.id)
            b.removed[e.id] = nil
        }
        for id in was.keys {
            b.removed[id] = now
            dirty.insert(id)
        }
        b.dirty = Array(dirty)
        var meta = Set(b.dirtyMeta)
        let enc = JSONEncoder()
        enc.outputFormatting = .sortedKeys
        for k in MoneyBook.metaKeys where MoneyMeta.value(k, old, enc) != MoneyMeta.value(k, b, enc) {
            b.metaAt[k] = now
            meta.insert(k)
        }
        b.dirtyMeta = Array(meta)
    }
}

enum MoneyNudge {
    static let id = "moo.money.eod"

    static func plan(_ b: MoneyBook) {
        let center = UNUserNotificationCenter.current()
        center.removePendingNotificationRequests(withIdentifiers: [id])
        let cal = Calendar.current
        let start = cal.startOfDay(for: Date())
        let n = b.entries.filter { $0.at >= start && ($0.check || ($0.category == "other" && $0.parts.isEmpty)) }.count
        guard n > 0, let due = cal.date(bySettingHour: 21, minute: 30, second: 0, of: Date()), due > Date() else { return }
        let c = UNMutableNotificationContent()
        c.title = "Money"
        c.body = n == 1 ? "1 payment today has no kind yet: tap to sort it" : "\(n) payments today have no kind yet: tap to sort them"
        c.sound = .default
        c.userInfo = ["open": "money"]
        let t = UNCalendarNotificationTrigger(dateMatching: cal.dateComponents([.year, .month, .day, .hour, .minute], from: due), repeats: false)
        center.add(UNNotificationRequest(identifier: id, content: c, trigger: t))
    }
}

enum MoneyLive {
    private static let key = "tools.live.money"
    private static func month(_ d: Date) -> String {
        let c = Calendar.current.dateComponents([.year, .month], from: d)
        return String(format: "%04d-%02d", c.year ?? 0, c.month ?? 0)
    }

    static func note(_ b: MoneyBook) {
        let cal = Calendar.current, now = Date()
        let spent = b.entries.filter { !$0.income && cal.isDate($0.at, equalTo: now, toGranularity: .month) }.reduce(0) { $0 + $1.amount }
        UserDefaults.standard.set(spent > 0 ? month(now) + "|" + MoneyFmt.rupees(spent) : "", forKey: key)
    }

    static func value() -> String? {
        guard let s = UserDefaults.standard.string(forKey: key), !s.isEmpty else { return nil }
        let p = s.split(separator: "|", maxSplits: 1).map(String.init)
        guard p.count == 2, p[0] == month(Date()) else { return nil }
        return p[1]
    }
}

struct AddBankMessage: AppIntent {
    static let title: LocalizedStringResource = "Add bank message"
    static let openAppWhenRun: Bool = false

    @Parameter(title: "Message")
    var message: String

    @MainActor
    func perform() async throws -> some IntentResult & ProvidesDialog {
        let result = MoneyStore.shared.addMessage(message)
        var line = result.line
        if case .skipped = result, LocalReader.ready, !message.isEmpty {
            let clean = message.replacingOccurrences(of: #"\b\d{4,}\b"#, with:"…", options:.regularExpression)
            let hint = await LocalReader.read(clean,task:"Classify this bank text in one short sentence. Explain whether it reports a completed payment, request, balance or alert. Never show names, codes, account numbers or amounts. If uncertain, say to review it.")
            if !hint.isEmpty { line += " " + hint }
        }
        return .result(dialog: "\(line)")
    }
}
