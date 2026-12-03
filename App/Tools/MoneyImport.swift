import Foundation

enum MoneyImport {
    struct Read {
        var entries: [MoneyEntry] = []
        var skipped = 0
        var why = ""
        var people: [String: String] = [:]
        var newKinds: [String: Bool] = [:]
    }

    static let sample = [
        "Date,Time,Type,Amount,Kind,Payee,Paid by,Account,Note,Ref,Details,Who,Tags",
        "2026-11-02,09:15,Spent,450,Food,Swiggy,UPI,,Lunch,,,,",
        "2026-11-03,19:40,Spent,1280,Groceries,BigBasket,Card,1234,Weekly shop,,Milk 120; Vegetables 360; Rice 800,,",
        "2026-11-05,08:00,Spent,2400,Bills,Electricity board,Bank,,November bill,,,,home",
        "2026-11-07,,Money in,85000,Salary,Your employer,Bank,5678,,,,Company,",
        "2026-11-08,,Spent,3000,People,Your friend,UPI,,Dinner share,,,Friend,",
        "2026-11-10,21:05,Spent,649,Subscriptions,Netflix,Card,1234,,,,,",
    ].joined(separator: "\r\n") + "\r\n"

    private enum Col { case date, time, type, amount, debit, credit, kind, payee, way, account, note, ref, details, who, tags, bank }

    private static func col(_ raw: String) -> Col? {
        let h = raw.lowercased().trimmingCharacters(in: .whitespacesAndNewlines)
        func has(_ w: String...) -> Bool { w.contains { h.contains($0) } }
        if h == "details" || h == "items" || h == "split" || h == "lines" { return .details }
        if has("balance", "closing", "opening") { return nil }
        if has("date") || h == "dt" || h.hasSuffix(" dt") { return .date }
        if h == "who" || has("who is", "person", "relation") { return .who }
        if h == "tags" || h == "tag" || h == "labels" { return .tags }
        if h == "bank text" || has("statement", "sms") { return .bank }
        if has("time") { return .time }
        if has("ref", "utr", "chq", "cheque", "txn id", "transaction id") { return .ref }
        if has("type", "dr/cr", "cr/dr", "dr / cr", "debit/credit", "credit/debit") { return .type }
        if has("withdraw", "debit", "paid out", "money out") { return .debit }
        if has("deposit", "credit", "paid in", "money in") { return .credit }
        if has("amount", "amt", "inr", "value") { return .amount }
        if has("kind", "category") { return .kind }
        if has("paid by", "mode", "method", "channel", "instrument") { return .way }
        if has("account", "a/c", "card") { return .account }
        if has("note", "remark", "memo", "comment") { return .note }
        if has("payee", "merchant", "narration", "description", "particular", "details", "name", "to/from", "party") { return .payee }
        return nil
    }

    static func read(_ text: String, payees: [String: String]) -> Read {
        let all = rows(text)
        guard let h = all.prefix(40).firstIndex(where: { r in
            let cs = r.map(col)
            return cs.contains(.date) && (cs.contains(.amount) || cs.contains(.debit) || cs.contains(.credit))
        }) else { return Read(entries: [], skipped: all.count, why: "No Date and Amount columns in that file") }
        var at: [Col: Int] = [:]
        for (i, name) in all[h].enumerated() { if let c = col(name), at[c] == nil { at[c] = i } }
        let body = all[(h + 1)...]
        let split = at[.debit] != nil || at[.credit] != nil
        let signed = at[.type] == nil && !split && body.contains { (number(cell($0, at[.amount])) ?? 0) < 0 }
        let outWords: Set<String> = ["spent", "debit", "debited", "dr", "out", "expense", "paid", "withdrawal", "payment", "purchase"]
        let inWords: Set<String> = ["in", "credit", "credited", "cr", "income", "received", "deposit", "refund", "salary", "earned"]
        var out = Read()
        for r in body {
            func v(_ c: Col) -> String { cell(r, at[c]) }
            guard let day = date(v(.date)) else { out.skipped += 1; continue }
            var amount = 0.0, income = false
            let dr = abs(number(v(.debit)) ?? 0), cr = abs(number(v(.credit)) ?? 0)
            if split && (dr > 0 || cr > 0) {
                if cr > 0 && dr == 0 { amount = cr; income = true } else { amount = dr }
            } else if let a = number(v(.amount)) {
                amount = abs(a)
                let t = MoneyKind.tokens(v(.type))
                if !t.isEmpty {
                    income = t.contains(where: inWords.contains) && !t.contains(where: outWords.contains)
                } else if signed {
                    income = a > 0
                } else {
                    income = v(.amount).lowercased().hasSuffix("cr")
                }
            }
            guard amount > 0 else { out.skipped += 1; continue }
            let raw = at[.payee] != nil ? v(.payee) : v(.note)
            let payee = BankSMS.clean(name(raw))
            var e = MoneyEntry(amount: amount, income: income)
            e.payee = payee
            e.note = at[.payee] != nil ? v(.note) : ""
            if payee != BankSMS.clean(raw) { e.sms = raw }
            e.at = time(v(.time), on: day)
            e.way = way(v(.way), raw)
            e.account = String(v(.account).filter(\.isNumber).suffix(4))
            let ref = v(.ref)
            e.ref = ref.allSatisfy { $0 == "0" || $0 == "-" || $0 == " " } ? "" : ref
            let mine = payees[payee.lowercased()].flatMap { MoneyKind.fits($0, income: income) ? $0 : nil }
            let named = v(.kind)
            if let k = exact(named, income: income) {
                e.category = k
            } else if mine == nil, let n = newName(named) {
                e.category = "new:" + (income ? "in|" : "out|") + n
                out.newKinds[n] = income
            } else {
                e.category = kind(named, income: income) ?? mine
                    ?? MoneyKind.guess(payee: payee, text: raw + " " + e.note, income: income, person: false)
            }
            e.parts = parts(v(.details), kind: e.category, income: income)
            let bank = v(.bank)
            if !bank.isEmpty { e.sms = bank }
            var seen = Set<String>()
            e.tags = v(.tags).split(whereSeparator: { $0 == "," || $0 == "#" || $0 == ";" }).map {
                $0.trimmingCharacters(in: .whitespaces).lowercased()
            }.filter { !$0.isEmpty && seen.insert($0).inserted }
            let who = v(.who)
            if !who.isEmpty && !payee.isEmpty { out.people[payee] = who }
            out.entries.append(e)
        }
        return out
    }

    static func rows(_ text: String) -> [[String]] {
        var t = text.replacingOccurrences(of: "\r\n", with: "\n").replacingOccurrences(of: "\r", with: "\n")
        if t.hasPrefix("\u{FEFF}") { t.removeFirst() }
        let head = t.prefix { $0 != "\n" }
        let others: [Character] = [";", "\t"]
        let sep: Character = others.first { d in head.filter { $0 == d }.count > head.filter { $0 == "," }.count } ?? ","
        var out: [[String]] = [], row: [String] = [], cell = "", quoted = false
        let chars = Array(t)
        var i = 0
        while i < chars.count {
            let c = chars[i]
            if quoted {
                if c == "\"" {
                    if i + 1 < chars.count, chars[i + 1] == "\"" { cell.append("\""); i += 1 } else { quoted = false }
                } else { cell.append(c) }
            } else if c == "\"" {
                quoted = true
            } else if c == sep {
                row.append(cell); cell = ""
            } else if c == "\n" {
                row.append(cell); cell = ""; out.append(row); row = []
            } else {
                cell.append(c)
            }
            i += 1
        }
        if !cell.isEmpty || !row.isEmpty { row.append(cell); out.append(row) }
        return out.filter { $0.contains { !$0.trimmingCharacters(in: .whitespaces).isEmpty } }
    }

    private static func cell(_ r: [String], _ i: Int?) -> String {
        guard let i, r.indices.contains(i) else { return "" }
        var s = r[i].trimmingCharacters(in: .whitespacesAndNewlines)
        if s.hasPrefix("'"), let n = s.dropFirst().first, "=+-@".contains(n) { s.removeFirst() }
        return s
    }

    static func number(_ raw: String) -> Double? {
        var s = raw.lowercased().trimmingCharacters(in: .whitespacesAndNewlines)
        guard !s.isEmpty else { return nil }
        var neg = false
        if s.hasPrefix("(") && s.hasSuffix(")") { neg = true }
        if s.hasSuffix("dr") { neg = true }
        for w in ["inr", "rs.", "rs", "₹"] { s = s.replacingOccurrences(of: w, with: "") }
        s = String(s.filter { $0.isASCII && ($0.isNumber || $0 == "." || $0 == "-") })
        if s.hasPrefix("-") { neg = true }
        s = s.replacingOccurrences(of: "-", with: "")
        guard let v = Double(s) else { return nil }
        return neg ? -v : v
    }

    private static let formats = ["yyyy-MM-dd", "dd/MM/yyyy", "dd-MM-yyyy", "dd.MM.yyyy", "yyyy/MM/dd", "d MMM yyyy", "dd MMM yyyy",
                                  "dd-MMM-yyyy", "d-MMM-yyyy", "MMM d, yyyy", "dd/MM/yy", "dd-MM-yy", "dd-MMM-yy", "d-MMM-yy",
                                  "dd MMM yy", "dd/MM/yyyy HH:mm:ss", "dd/MM/yyyy HH:mm", "dd-MM-yyyy HH:mm:ss",
                                  "yyyy-MM-dd HH:mm:ss", "yyyy-MM-dd HH:mm", "yyyy-MM-dd'T'HH:mm:ss"]
    private static let readers: [DateFormatter] = formats.map { f in
        let d = DateFormatter()
        d.locale = Locale(identifier: "en_US_POSIX")
        d.timeZone = .current
        d.isLenient = false
        d.dateFormat = f
        return d
    }

    static func date(_ s: String) -> Date? {
        guard !s.isEmpty else { return nil }
        for r in readers { if let d = r.date(from: s) { return d } }
        return nil
    }

    private static func time(_ s: String, on day: Date) -> Date {
        let cal = Calendar.current
        let c = cal.dateComponents([.hour, .minute], from: day)
        if (c.hour ?? 0) != 0 || (c.minute ?? 0) != 0 { return day }
        let low = s.lowercased()
        let bits = low.split(whereSeparator: { !$0.isNumber }).compactMap { Int($0) }
        var h = bits.first ?? 12, m = bits.count > 1 ? bits[1] : 0
        if low.contains("pm") && h < 12 { h += 12 }
        if low.contains("am") && h == 12 { h = 0 }
        if !(0..<24).contains(h) || !(0..<60).contains(m) { h = 12; m = 0 }
        return cal.date(bySettingHour: h, minute: m, second: 0, of: day) ?? day
    }

    static func name(_ raw: String) -> String {
        let t = raw.trimmingCharacters(in: .whitespacesAndNewlines)
        let bits = t.split(whereSeparator: { "/-:|".contains($0) }).map { $0.trimmingCharacters(in: .whitespaces) }
        let ways: Set<String> = ["upi", "imps", "neft", "rtgs", "pos", "ach", "nach", "mmt", "ecs", "atm", "atw", "nwd", "bil",
                                 "billpay", "inb", "ib", "mb", "vps", "vin", "ft", "trf", "p2a", "p2m", "dr", "cr", "pay", "payment"]
        guard bits.count >= 3, let first = bits.first, ways.contains(first.lowercased()) else { return t }
        for b in bits.dropFirst() {
            let letters = b.filter(\.isLetter).count
            if letters >= 3, !b.contains("@"), !ways.contains(b.lowercased()), letters * 2 >= b.count { return b.capitalized }
        }
        return t
    }

    private static func way(_ raw: String, _ text: String) -> String {
        let r = raw.lowercased()
        if let w = MoneyWay.all.first(where: { $0 == r || MoneyWay.name($0).lowercased() == r }) { return w }
        let toks = MoneyKind.tokens(r + " " + text)
        if toks.contains("upi") { return "upi" }
        if toks.contains(where: { ["atm", "atw", "nwd", "cash"].contains($0) }) { return "cash" }
        if toks.contains(where: { ["pos", "card", "vps", "visa", "rupay"].contains($0) }) { return "card" }
        if toks.contains("wallet") { return "wallet" }
        return "bank"
    }

    private static func exact(_ raw: String, income: Bool) -> String? {
        let r = raw.lowercased().trimmingCharacters(in: .whitespaces)
        guard !r.isEmpty else { return nil }
        let list = MoneyKind.list(income: income)
        return list.first { $0.id == r || $0.name.lowercased() == r }?.id
            ?? list.first { $0.name.lowercased().hasPrefix(r) || r.hasPrefix($0.name.lowercased()) }?.id
    }

    private static func newName(_ raw: String) -> String? {
        let n = BankSMS.clean(raw)
        guard (2...30).contains(n.count), n.filter(\.isLetter).count * 2 >= n.count, n.split(separator: " ").count <= 3 else { return nil }
        return n.prefix(1).uppercased() + n.dropFirst()
    }

    private static func kind(_ raw: String, income: Bool) -> String? {
        let r = raw.lowercased().trimmingCharacters(in: .whitespaces)
        guard !r.isEmpty else { return nil }
        let list = MoneyKind.list(income: income)
        return list.first { $0.id == r || $0.name.lowercased() == r }?.id
            ?? list.first { $0.name.lowercased().hasPrefix(r) || r.hasPrefix($0.name.lowercased()) }?.id
            ?? (income ? nil : MoneyKind.match(r))
    }

    static func parts(_ raw: String, kind: String, income: Bool) -> [MoneyPart] {
        raw.split(whereSeparator: { $0 == ";" || $0 == "|" || $0 == "\n" }).compactMap { bit in
            let s = bit.trimmingCharacters(in: .whitespaces)
            guard let r = s.range(of: #"(?i)(rs\.?|inr|₹)?\s*[0-9][0-9,]*(\.[0-9]+)?\s*$"#, options: .regularExpression),
                  let v = number(String(s[r])), v > 0 else { return nil }
            let name = s[..<r.lowerBound].trimmingCharacters(in: CharacterSet(charactersIn: ":=-–").union(.whitespaces))
            return MoneyPart(name: name, amount: abs(v), category: income ? kind : (MoneyKind.match(name) ?? kind))
        }
    }
}
