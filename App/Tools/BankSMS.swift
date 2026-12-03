import Foundation

struct MoneyKind: Identifiable, Hashable {
    let id: String
    let name: String
    let icon: String
    let words: [String]

    static let spend: [MoneyKind] = [
        MoneyKind(id: "food", name: "Food", icon: "fork.knife", words: [
            "swiggy", "zomato", "eatsure", "eatclub", "faasos", "box8", "behrouz", "domino", "pizza", "mcdonald", "kfc",
            "burger", "subway", "starbucks", "chaayos", "cafe", "coffee", "tea", "chai", "restaurant", "dhaba", "biryani",
            "bakery", "bakers", "sweets", "haldiram", "food", "kitchen", "canteen", "eats", "juice"]),
        MoneyKind(id: "groceries", name: "Groceries", icon: "basket", words: [
            "instamart", "blinkit", "grofers", "zepto", "bigbasket", "bbnow", "dmart", "avenue supermart", "jiomart",
            "reliance fresh", "reliance smart", "more retail", "spencer", "natures basket", "amazon fresh",
            "flipkart minutes", "milkbasket", "country delight", "licious", "freshtohome", "grocery", "groceries",
            "kirana", "supermarket", "supermart", "vegetable", "fruits", "dairy", "milk"]),
        MoneyKind(id: "travel", name: "Travel", icon: "car", words: [
            "uber", "ola", "olacabs", "rapido", "blusmart", "namma yatri", "irctc", "redbus", "makemytrip", "goibibo",
            "cleartrip", "ixigo", "yatra", "indigo", "interglobe", "air india", "akasa", "spicejet", "airbnb", "oyo",
            "metro", "fastag", "toll", "parking", "railway", "travels", "cab", "taxi"]),
        MoneyKind(id: "fuel", name: "Fuel", icon: "fuelpump", words: [
            "petrol", "fuel", "diesel", "hpcl", "bpcl", "iocl", "indian oil", "indianoil", "bharat petroleum",
            "hindustan petroleum", "petroleum", "nayara", "shell", "filling station", "cng"]),
        MoneyKind(id: "cardbill", name: "Card bill", icon: "creditcard", words: [
            "credit card payment", "creditcard payment", "credit card bill", "card bill", "cc bill", "cc payment"]),
        MoneyKind(id: "bills", name: "Bills", icon: "bolt", words: [
            "airtel", "jio", "vodafone", "vi", "bsnl", "act fibernet", "hathway", "tata play", "tatasky", "dish tv", "d2h",
            "electricity", "bescom", "msedcl", "mseb", "tneb", "tangedco", "tata power", "adani electricity", "bses",
            "torrent power", "cesc", "recharge", "broadband", "postpaid", "prepaid", "dth", "gas", "indane", "hp gas",
            "bharatgas", "mahanagar gas", "igl", "water bill", "insurance", "lic", "policybazaar", "bill", "bills",
            "billpay"]),
        MoneyKind(id: "subs", name: "Subscriptions", icon: "repeat", words: [
            "netflix", "spotify", "prime video", "amazon prime", "hotstar", "jiohotstar", "youtube", "apple",
            "google play", "google one", "icloud", "sonyliv", "zee5", "audible", "kindle", "openai", "chatgpt",
            "anthropic", "claude", "github", "notion", "adobe", "microsoft", "dropbox", "linkedin", "duolingo", "canva",
            "figma", "gaana", "jiosaavn", "subscription", "membership"]),
        MoneyKind(id: "shopping", name: "Shopping", icon: "bag", words: [
            "amazon", "amzn", "flipkart", "myntra", "ajio", "meesho", "nykaa", "tata cliq", "tatacliq", "croma",
            "reliance digital", "vijay sales", "decathlon", "ikea", "lenskart", "firstcry", "snapdeal", "shoppers stop",
            "lifestyle", "westside", "pantaloons", "max fashion", "zara", "uniqlo", "trends", "mall", "fashion",
            "electronics", "footwear", "bata", "puma", "nike", "adidas"]),
        MoneyKind(id: "health", name: "Health", icon: "cross.case", words: [
            "pharmacy", "pharma", "pharmeasy", "netmeds", "1mg", "apollo", "medplus", "chemist", "medical", "hospital",
            "clinic", "diagnostic", "pathology", "lab", "labs", "practo", "cult", "cultfit", "curefit", "gym", "fitness",
            "healthkart", "dental", "doctor", "health"]),
        MoneyKind(id: "rent", name: "Rent", icon: "house", words: [
            "rent", "rental", "nobroker", "landlord", "housing", "maintenance", "society", "apartment"]),
        MoneyKind(id: "fun", name: "Fun", icon: "ticket", words: [
            "bookmyshow", "pvr", "inox", "cinepolis", "cinema", "cinemas", "movie", "movies", "steam", "playstation",
            "xbox", "nintendo", "gaming", "games", "bowling", "arcade", "concert", "district"]),
        MoneyKind(id: "emi", name: "Loans", icon: "percent", words: [
            "emi", "loan", "bajaj finserv", "bajaj finance", "home credit", "kreditbee", "moneyview", "lendingkart"]),
        MoneyKind(id: "invest", name: "Investing", icon: "chart.line.uptrend.xyaxis", words: [
            "zerodha", "groww", "upstox", "kuvera", "smallcase", "indmoney", "angel one", "mutual fund", "sip", "nps",
            "ppf", "cams", "kfintech", "icici direct", "hdfc securities", "bse star", "nextbillion", "paytm money"]),
        MoneyKind(id: "savings", name: "Savings", icon: "banknote", words: [
            "fixed deposit", "recurring deposit", "sweep in", "savings"]),
        MoneyKind(id: "cash", name: "Cash", icon: "banknote", words: []),
        MoneyKind(id: "people", name: "People", icon: "person.2", words: []),
        MoneyKind(id: "transfer", name: "Transfer", icon: "arrow.left.arrow.right", words: []),
        MoneyKind(id: "other", name: "Other", icon: "square.grid.2x2", words: [])
    ]
    static let earn: [MoneyKind] = [
        MoneyKind(id: "salary", name: "Salary", icon: "briefcase", words: []),
        MoneyKind(id: "refund", name: "Refund", icon: "arrow.uturn.backward", words: []),
        MoneyKind(id: "interest", name: "Interest", icon: "percent", words: []),
        MoneyKind(id: "people", name: "People", icon: "person.2", words: []),
        MoneyKind(id: "transfer", name: "Transfer", icon: "arrow.left.arrow.right", words: []),
        MoneyKind(id: "other", name: "Other", icon: "square.grid.2x2", words: [])
    ]
    private static let matchOrder = ["groceries", "food", "fuel", "travel", "subs", "invest", "bills", "health", "rent",
                                     "emi", "fun", "shopping"]

    static func moved(_ id: String) -> Bool { id == "transfer" }

    static var custom: [MoneyCat] = []

    static func list(income: Bool) -> [MoneyKind] {
        let base = income ? earn : spend
        let mine = custom.filter { $0.income == income }.map { MoneyKind(id: $0.id, name: $0.name, icon: $0.icon, words: []) }
        guard !mine.isEmpty, let o = base.firstIndex(where: { $0.id == "other" }) else { return base + mine }
        var l = base
        l.insert(contentsOf: mine, at: o)
        return l
    }
    static func fits(_ id: String, income: Bool) -> Bool { list(income: income).contains { $0.id == id } }
    static func of(_ id: String) -> MoneyKind {
        if let c = custom.first(where: { $0.id == id }) { return MoneyKind(id: c.id, name: c.name, icon: c.icon, words: []) }
        return spend.first { $0.id == id } ?? earn.first { $0.id == id } ?? MoneyKind(id: id, name: id.capitalized, icon: "circle", words: [])
    }

    static func tokens(_ s: String) -> [String] {
        s.lowercased().split(whereSeparator: { !$0.isLetter && !$0.isNumber }).map(String.init)
    }

    static func hit(_ word: String, _ toks: [String]) -> Bool {
        if word.contains(" ") { return (" " + toks.joined(separator: " ")).contains(" " + word) }
        return toks.contains { $0 == word || (word.count >= 5 && $0.hasPrefix(word)) }
    }

    static func match(_ s: String) -> String? {
        let toks = tokens(s)
        guard !toks.isEmpty else { return nil }
        for id in matchOrder {
            if let k = spend.first(where: { $0.id == id }), k.words.contains(where: { hit($0, toks) }) { return id }
        }
        return nil
    }

    static func guess(payee: String, text: String, income: Bool, person: Bool, via: String = "") -> String {
        if income {
            if via == "refund" { return "refund" }
            if via == "interest" { return "interest" }
            let toks = tokens(payee + " " + text)
            if ["refund", "refunded", "reversal", "reversed", "cashback"].contains(where: { hit($0, toks) }) { return "refund" }
            if ["salary", "sal", "payroll", "stipend", "wages"].contains(where: { hit($0, toks) }) { return "salary" }
            return person ? "people" : "other"
        }
        if via == "atm" { return "cash" }
        if via == "emi" { return "emi" }
        if let k = match(payee) { return k }
        if person { return "people" }
        return match(text) ?? "other"
    }
}

enum MoneyWay {
    static let all = ["upi", "card", "cash", "bank", "wallet"]
    static func name(_ w: String) -> String {
        ["upi": "UPI", "card": "Card", "cash": "Cash", "bank": "Bank", "wallet": "Wallet"][w] ?? w.capitalized
    }
    static func icon(_ w: String) -> String {
        ["upi": "qrcode", "card": "creditcard", "cash": "banknote", "bank": "building.columns", "wallet": "wallet.pass"][w] ?? "indianrupeesign"
    }
    static func via(_ v: String) -> String {
        ["upilite": "UPI Lite", "atm": "ATM", "imps": "IMPS", "neft": "NEFT", "rtgs": "RTGS", "emi": "EMI",
         "autopay": "Autopay", "refund": "Refund", "cheque": "Cheque", "interest": "Interest", "fee": "Bank charge",
         "fastag": "FASTag"][v] ?? ""
    }
}

enum MoneyFmt {
    private static func formatter(_ digits: Int) -> NumberFormatter {
        let f = NumberFormatter()
        f.numberStyle = .decimal
        f.usesGroupingSeparator = true
        f.locale = Locale(identifier: "en_IN")
        f.minimumFractionDigits = digits
        f.maximumFractionDigits = digits
        return f
    }
    private static let whole = formatter(0)
    private static let paise = formatter(2)

    static func rupees(_ v: Double) -> String {
        guard v.isFinite else { return "₹–" }
        let a = abs(v)
        let f = (a * 100).rounded() == a.rounded() * 100 ? whole : paise
        return "₹" + (f.string(from: NSNumber(value: a)) ?? String(a))
    }

    static func short(_ v: Double) -> String {
        guard v.isFinite else { return "₹–" }
        let a = abs(v)
        func cut(_ x: Double, _ unit: String) -> String {
            let s = x >= 100 ? String(format: "%.0f", x) : x >= 10 ? String(format: "%.1f", x) : String(format: "%.2f", x)
            var t = s
            if t.contains(".") {
                while t.hasSuffix("0") { t.removeLast() }
                if t.hasSuffix(".") { t.removeLast() }
            }
            return "₹" + t + unit
        }
        if a >= 10_000_000 { return cut(a / 10_000_000, "Cr") }
        if a >= 100_000 { return cut(a / 100_000, "L") }
        if a >= 10_000 { return cut(a / 1000, "k") }
        return "₹" + (whole.string(from: NSNumber(value: a.rounded())) ?? String(Int(a)))
    }

    static func field(_ v: Double) -> String {
        guard v > 0, v.isFinite, v < 1e9 else { return "" }
        return v == v.rounded() ? String(Int(v)) : String(format: "%.2f", v)
    }

    static func parse(_ t: String) -> Double? {
        let clean = t.replacingOccurrences(of: ",", with: "").replacingOccurrences(of: "₹", with: "").trimmingCharacters(in: .whitespaces)
        guard let v = Double(clean), v.isFinite, v > 0, v < 1e9 else { return nil }
        return (v * 100).rounded() / 100
    }
}

enum BankSMS {
    struct Read: Equatable {
        var amount: Double
        var income: Bool
        var payee = ""
        var account = ""
        var ref = ""
        var way = "bank"
        var via = ""
        var person = false
        var kind = "other"
        var date: Date?
        var bank = ""
        var holder = "account"
        var balance: Double?
        var limit: Double?
        var other = ""
        var currency = ""
        var sure = 1.0
        var doubts: [String] = []
    }

    struct Due: Equatable {
        var amount: Double
        var payee = ""
        var account = ""
        var date: Date?
        var bank = ""
    }

    struct Balance: Equatable {
        var account: String
        var amount: Double
        var bank = ""
        var holder = "account"
    }

    enum Result: Equatable {
        case payment(Read)
        case due(Due)
        case balance(Balance)
        case skipped(String)
    }

    static let lookBelow = 0.6

    static func clean(_ raw: String) -> String {
        raw.components(separatedBy: .whitespacesAndNewlines).filter { !$0.isEmpty }.joined(separator: " ")
    }

    static func read(_ raw: String, now: Date = Date()) -> Result {
        let s = clean(raw)
        guard s.count >= 12 else { return .skipped("too short for a bank message") }
        guard s.count <= 1200 else { return .skipped("too long for a bank message") }
        let t = tense(s)
        if R.has(R.otp, s) && (t.past == nil || R.has(R.otpCode, s)) { return .skipped("an OTP, not a payment") }
        if R.has(R.failed, s) && t.past != true { return .skipped("a payment that didn't go through") }
        if R.has(R.request, s) { return .skipped("a request for money, not a payment") }
        let ref = reference(s)
        let bank = bankName(R.strip(R.vpa, s))
        let promo = R.has(R.promo, s)

        guard let income = t.past else {
            if t.future == false || (t.future == nil && R.has(R.dueWords, s)) {
                if let d = due(s, bank: bank), !promo || !d.account.isEmpty { return .due(d) }
            }
            if promo { return .skipped("an offer, not a payment") }
            if t.future == true { return .skipped("money still to come, not in yet") }
            if t.future == false || R.has(R.dueWords, s) { return .skipped("a reminder of a payment to come") }
            if R.has(R.setup, s) { return .skipped("a mandate set up: no money moved") }
            if let b = balanceOnly(s, bank: bank) { return .balance(b) }
            return .skipped("no money in or out in it")
        }

        if promo && ref.isEmpty { return .skipped("an offer, not a payment") }
        guard let got = amount(s) else { return .skipped("no amount in it") }
        var r = Read(amount: got.value, income: income)
        r.currency = got.currency
        let acc = accounts(s, income: income)
        r.account = acc.own
        r.other = acc.other
        r.ref = ref
        r.bank = bank
        let bill = R.has(R.cardBill, s)
        r.way = way(s)
        r.via = via(s, income: income)
        if bill && !income { r.way = "bank" }
        r.holder = holder(s, way: r.way)
        guard !r.account.isEmpty || !ref.isEmpty || !bank.isEmpty || R.has(R.bankWords, s) else {
            return .skipped("doesn't read like a bank's message")
        }
        var who = payee(s, income: income, way: r.way)
        if bill {
            who = ("Card bill", false)
        } else if r.via == "atm" {
            who = ("ATM", false)
        } else if who.name.isEmpty {
            switch r.via {
            case "emi": who.name = "Loan EMI"
            case "upilite": who.name = "UPI Lite"
            case "interest": who.name = "Interest"
            case "fee": who.name = "Bank charges"
            default: if !r.other.isEmpty { who.name = "A/c " + r.other }
            }
        }
        r.payee = who.name
        r.person = who.person
        r.kind = bill ? "transfer" : MoneyKind.guess(payee: who.name, text: s, income: income, person: who.person, via: r.via)
        r.date = day(s, now: now)
        let b = balance(s)
        r.balance = b.balance
        r.limit = b.limit
        score(&r, promo: promo, link: R.has(R.link, s), both: t.both, bare: got.bare)
        return .payment(r)
    }

    struct Tense: Equatable {
        var past: Bool?
        var future: Bool?
        var both = false
    }

    static func tense(_ s: String) -> Tense {
        let ns = s as NSString
        var marks: [(at: Int, income: Bool)] = []
        for m in R.all(R.debit, s) { marks.append((m.range.location, false)) }
        for m in R.all(R.credit, s) { marks.append((m.range.location, true)) }
        marks.sort { $0.at < $1.at }
        var t = Tense()
        var seenIn = false, seenOut = false
        for mark in marks {
            let from = max(0, mark.at - 28)
            let head = ns.substring(with: NSRange(location: from, length: mark.at - from))
            if R.has(R.ifNot, head) { continue }
            if R.has(R.willBe, head) {
                if t.future == nil { t.future = mark.income }
                continue
            }
            if t.past == nil { t.past = mark.income }
            if mark.income { seenIn = true } else { seenOut = true }
        }
        t.both = seenIn && seenOut
        return t
    }

    static func amount(_ s: String) -> (value: Double, currency: String, bare: Bool)? {
        let ns = s as NSString
        for m in R.all(R.money, s) {
            let before = ns.substring(to: m.range.location)
            if R.has(R.balanceTail, String(before.suffix(30))) { continue }
            if let t = R.group(m, 1, ns), let v = number(t) { return (v, "", false) }
        }
        for m in R.all(R.foreign, s) {
            if let c = R.group(m, 1, ns), let t = R.group(m, 2, ns), let v = number(t) { return (v, c.uppercased(), false) }
        }
        for m in R.all(R.bare, s) {
            if let t = R.group(m, 1, ns), let v = number(t) { return (v, "", true) }
        }
        return nil
    }

    static func number(_ t: String) -> Double? {
        guard let v = Double(t.replacingOccurrences(of: ",", with: "")), v.isFinite, v > 0, v < 1e9 else { return nil }
        return (v * 100).rounded() / 100
    }

    static func balance(_ s: String) -> (balance: Double?, limit: Double?) {
        let ns = s as NSString
        var bal: Double?
        for re in [R.bal1, R.bal2, R.bal3] {
            if let m = R.first(re, s), let t = R.group(m, 1, ns), let v = Double(t.replacingOccurrences(of: ",", with: "")), v.isFinite, v >= 0 {
                bal = (v * 100).rounded() / 100
                break
            }
        }
        var lim: Double?
        if let m = R.first(R.limit, s), let t = R.group(m, 1, ns), let v = Double(t.replacingOccurrences(of: ",", with: "")), v.isFinite, v >= 0 {
            lim = (v * 100).rounded() / 100
        }
        return (bal, lim)
    }

    private static func balanceOnly(_ s: String, bank: String) -> Balance? {
        guard let v = balance(s).balance else { return nil }
        let acc = accounts(s, income: true).own
        guard !acc.isEmpty else { return nil }
        return Balance(account: acc, amount: v, bank: bank, holder: holder(s, way: way(s)))
    }

    static func accounts(_ s: String, income: Bool) -> (own: String, other: String) {
        let ns = s as NSString
        var found: [(at: Int, digits: String)] = []
        for re in [R.masked, R.glued, R.ending, R.acNo] {
            for m in R.all(re, s) where m.numberOfRanges > 1 {
                let r = m.range(at: 1)
                guard r.location != NSNotFound, r.length > 0, !found.contains(where: { $0.at == r.location }) else { continue }
                found.append((r.location, String(ns.substring(with: r).suffix(4))))
            }
        }
        found.sort { $0.at < $1.at }
        guard let first = found.first else { return ("", "") }
        let tail = income ? R.otherIn : R.otherOut
        var own = first
        for f in found {
            let from = max(0, f.at - 32)
            if !R.has(tail, ns.substring(with: NSRange(location: from, length: f.at - from))) {
                own = f
                break
            }
        }
        let other = found.first { $0.digits != own.digits }?.digits ?? ""
        return (own.digits, other)
    }

    static func account(_ s: String) -> String { accounts(s, income: false).own }

    static func reference(_ s: String) -> String {
        let ns = s as NSString
        if let m = R.first(R.upiPath, s), let r = R.group(m, 2, ns) { return r }
        for m in R.all(R.ref, s) {
            if let r = R.group(m, 1, ns), r.filter(\.isNumber).count >= 5 { return r.uppercased() }
        }
        if let m = R.first(R.upiNum, s), let r = R.group(m, 1, ns) { return r }
        return ""
    }

    static func way(_ s: String) -> String {
        if R.has(R.atm, s) || R.has(R.cashIn, s) { return "cash" }
        if R.has(R.card, s) { return "card" }
        if R.has(R.upi, s) { return "upi" }
        if R.has(R.wallet, s) { return "wallet" }
        return "bank"
    }

    static func via(_ s: String, income: Bool) -> String {
        if R.has(R.upiLite, s) { return "upilite" }
        if income && R.has(R.refundWord, s) { return "refund" }
        if income && R.has(R.interest, s) { return "interest" }
        if R.has(R.emi, s) { return "emi" }
        if R.has(R.autopay, s) { return "autopay" }
        if R.has(R.atm, s) { return "atm" }
        if R.has(R.fastag, s) { return "fastag" }
        if R.has(R.imps, s) { return "imps" }
        if R.has(R.neft, s) { return "neft" }
        if R.has(R.rtgs, s) { return "rtgs" }
        if R.has(R.cheque, s) { return "cheque" }
        if !income && R.has(R.fee, s) { return "fee" }
        return ""
    }

    static func holder(_ s: String, way: String) -> String {
        if way == "wallet" { return "wallet" }
        if R.has(R.creditCard, s) { return "credit" }
        if R.has(R.debitCard, s) { return "debit" }
        return way == "card" ? "card" : "account"
    }

    static func bankName(_ plain: String) -> String {
        var best: (at: Int, name: String)?
        for (re, name) in R.banks {
            guard let m = R.first(re, plain) else { continue }
            if best == nil || m.range.location < (best?.at ?? Int.max) { best = (m.range.location, name) }
        }
        return best?.name ?? ""
    }

    static func payee(_ s: String, income: Bool, way: String) -> (name: String, person: Bool) {
        let ns = s as NSString
        if let m = R.first(R.upiPath, s), let raw = R.group(m, 3, ns) {
            let n = tidy(raw)
            if fine(n) { return (n, (R.group(m, 1, ns) ?? "").lowercased() == "p2a") }
        }
        if let n = info(s) { return (n, false) }
        if !income, let n = named(R.thenCredited, s) { return (n, false) }
        if let n = named(R.wire, s) { return (n, false) }
        let vpa = vpaPayee(s)
        if !income {
            for re in [R.at, R.to, R.towards] { if let n = named(re, s) { return (n, false) } }
        }
        if let v = vpa, !v.name.isEmpty { return v }
        if income, let n = named(R.from, s) { return (n, false) }
        if way == "card", !income, let n = named(R.on, s) { return (n, false) }
        if !income, let n = named(R.clockThen, s) { return (n, false) }
        return ("", vpa?.person ?? false)
    }

    private static func named(_ re: NSRegularExpression?, _ s: String) -> String? {
        let ns = s as NSString
        for m in R.all(re, s) {
            guard m.numberOfRanges > 1 else { continue }
            let r = m.range(at: 1)
            guard r.location != NSNotFound, r.length > 0 else { continue }
            let end = r.location + r.length
            if end + 2 < ns.length, R.has(R.siteTail, ns.substring(with: NSRange(location: end, length: min(12, ns.length - end)))) { continue }
            let n = tidy(ns.substring(with: r))
            if fine(n) { return n }
        }
        return nil
    }

    private static let infoSkip: Set<String> = ["upi", "p2m", "p2a", "ach", "nach", "neft", "imps", "rtgs", "pos", "ecom",
                                                 "bil", "onl", "inb", "ib", "mb", "txn", "dr", "cr", "ecs", "mmt", "ach dr"]

    private static func info(_ s: String) -> String? {
        guard let m = R.first(R.info, s), let raw = R.group(m, 1, s as NSString) else { return nil }
        for part in raw.components(separatedBy: CharacterSet(charactersIn: "/*-:")) {
            let t = part.trimmingCharacters(in: .whitespaces)
            guard t.filter(\.isLetter).count >= 3, !infoSkip.contains(t.lowercased()) else { continue }
            if let n = named(R.lead, t) { return n }
        }
        return nil
    }

    private static let personal: Set<String> = [
        "okaxis", "okhdfcbank", "okicici", "oksbi", "ybl", "ibl", "axl", "apl", "yapl", "upi", "paytm", "ptyes", "ptaxis",
        "pthdfc", "ptsbi", "waaxis", "wahdfcbank", "wasbi", "waicici", "fam", "freecharge", "jupiteraxis", "slice", "kotak",
        "sbi", "icici", "hdfcbank", "axisbank", "yesbank", "idfcbank", "indus", "naviaxis"]

    private static func vpaPayee(_ s: String) -> (name: String, person: Bool)? {
        let ns = s as NSString
        for m in R.all(R.vpa, s) {
            let end = m.range.location + m.range.length
            if end < ns.length, ns.substring(with: NSRange(location: end, length: 1)) == "." { continue }
            guard let local = R.group(m, 1, ns)?.lowercased(), let handle = R.group(m, 2, ns)?.lowercased() else { continue }
            let digits = local.filter(\.isNumber).count
            if digits >= 5 { return ("", local.count == 10 && digits == 10) }
            let name = tidy(local.split(whereSeparator: { !$0.isLetter }).map(String.init).filter { $0.count > 1 }.joined(separator: " "))
            guard fine(name) else { return ("", false) }
            let shop = MoneyKind.match(name) != nil || brands.keys.contains(name.lowercased())
            return (name, !shop && personal.contains(handle))
        }
        return nil
    }

    private static let months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
    private static let monthNames: Set<String> = ["january", "february", "march", "april", "june", "july", "august",
                                                  "september", "october", "november", "december"]
    private static let notNames: Set<String> = ["bank", "card", "account", "acct", "rs", "inr", "date", "you", "your",
                                                "credit", "debit", "customer", "dear", "sms", "call", "upi", "vpa"]

    private static func fine(_ n: String) -> Bool {
        let toks = MoneyKind.tokens(n)
        guard n.filter(\.isLetter).count >= 2, let head = toks.first else { return false }
        if toks.contains(where: { notNames.contains($0) }) { return false }
        return !months.contains(head) && !monthNames.contains(head)
    }

    private static let brands: [String: String] = [
        "irctc": "IRCTC", "bescom": "BESCOM", "ajio": "AJIO", "bigbasket": "BigBasket", "bbnow": "BigBasket",
        "jiomart": "JioMart", "dmart": "DMart", "makemytrip": "MakeMyTrip", "phonepe": "PhonePe", "amzn": "Amazon",
        "olacabs": "Ola", "redbus": "redBus", "mcdonalds": "McDonald's", "kfc": "KFC", "lic": "LIC", "hpcl": "HPCL",
        "bpcl": "BPCL", "iocl": "IOCL", "bsnl": "BSNL", "tneb": "TNEB", "msedcl": "MSEDCL", "bses": "BSES", "atm": "ATM",
        "openai": "OpenAI", "youtube": "YouTube", "github": "GitHub", "linkedin": "LinkedIn", "bookmyshow": "BookMyShow",
        "pvr": "PVR", "nps": "NPS", "mktp": "", "upi": "", "vpa": ""]
    private static let gateways = ["billdesk", "razorpay", "rzp", "payu", "ccavenue", "cashfree", "paytm", "phonepe",
                                   "pinelabs", "ach", "nach", "ecs", "bbps", "pg"]
    private static let tails: Set<String> = ["in", "india", "ind", "pvt", "ltd", "limited", "private", "llp", "co"]

    static func tidy(_ raw: String) -> String {
        var t = raw.trimmingCharacters(in: .whitespacesAndNewlines.union(.punctuationCharacters))
        if let star = t.firstIndex(of: "*") {
            let head = t[..<star].lowercased().trimmingCharacters(in: .whitespaces)
            let rest = String(t[t.index(after: star)...])
            t = gateways.contains(where: { head.hasPrefix($0) }) ? rest : t.replacingOccurrences(of: "*", with: " ")
        }
        var words = t.split(whereSeparator: { $0 == " " }).map(String.init)
        while let last = words.last, words.count > 1, tails.contains(last.lowercased().trimmingCharacters(in: .punctuationCharacters)) {
            words.removeLast()
        }
        let shout = t == t.uppercased() || t == t.lowercased()
        let out = words.compactMap { w -> String? in
            if let b = brands[w.lowercased()] { return b.isEmpty ? nil : b }
            return shout ? w.lowercased().capitalized : w
        }
        return String(out.joined(separator: " ").trimmingCharacters(in: .punctuationCharacters).prefix(40))
    }

    static func dateIn(_ s: String) -> Date? {
        let ns = s as NSString
        var dc = DateComponents()
        if let m = R.first(R.ymd, s) {
            dc.year = R.group(m, 1, ns).flatMap { Int($0) }
            dc.month = R.group(m, 2, ns).flatMap { Int($0) }
            dc.day = R.group(m, 3, ns).flatMap { Int($0) }
        } else if let m = R.first(R.dmy, s) {
            dc.day = R.group(m, 1, ns).flatMap { Int($0) }
            dc.month = R.group(m, 2, ns).flatMap { Int($0) }
            dc.year = R.group(m, 3, ns).flatMap { Int($0) }
        } else if let m = R.first(R.dMonY, s) {
            dc.day = R.group(m, 1, ns).flatMap { Int($0) }
            dc.month = R.group(m, 2, ns).flatMap { months.firstIndex(of: $0.lowercased()) }.map { $0 + 1 }
            dc.year = R.group(m, 3, ns).flatMap { Int($0) }
        } else {
            return nil
        }
        if let y = dc.year, y < 100 { dc.year = y + 2000 }
        let cal = Calendar.current
        guard let mo = dc.month, (1...12).contains(mo), let d = dc.day, (1...31).contains(d), dc.isValidDate(in: cal),
              let when = cal.date(from: dc) else { return nil }
        return cal.date(bySettingHour: 12, minute: 0, second: 0, of: when)
    }

    static func day(_ s: String, now: Date = Date()) -> Date? {
        guard let when = dateIn(s) else { return nil }
        let cal = Calendar.current
        guard when < cal.startOfDay(for: now), now.timeIntervalSince(when) < 90 * 86400 else { return nil }
        return when
    }

    static func due(_ s: String, bank: String) -> Due? {
        let ns = s as NSString
        var value: Double?
        if let m = R.first(R.totalDue, s), let t = R.group(m, 1, ns) { value = number(t) }
        if value == nil { value = amount(s)?.value }
        guard let a = value else { return nil }
        var name = payee(s, income: false, way: way(s)).name
        if R.has(R.creditCard, s) && R.has(R.dueWords, s) {
            name = "Card bill"
        } else if name.isEmpty {
            let v = via(s, income: false)
            name = v == "emi" ? "Loan EMI" : ""
        }
        return Due(amount: a, payee: name, account: accounts(s, income: false).own, date: dateIn(s), bank: bank)
    }

    static func score(_ r: inout Read, promo: Bool, link: Bool, both: Bool, bare: Bool) {
        var v = 1.0
        var why: [String] = []
        if r.account.isEmpty && r.holder != "wallet" {
            v -= 0.15
            why.append("no account or card number in it")
        }
        if r.payee.isEmpty {
            v -= r.income ? 0.1 : 0.15
            why.append(r.income ? "it doesn't say who paid" : "it doesn't say who was paid")
        }
        if bare {
            v -= 0.15
            why.append("the amount has no Rs or INR by it")
        }
        if !r.currency.isEmpty {
            v -= 0.45
            why.append("the amount is in \(r.currency), not rupees")
        }
        if promo {
            v -= 0.25
            why.append("it has an offer's words")
        }
        if link && r.ref.isEmpty && r.account.isEmpty {
            v -= 0.25
            why.append("it has a link, and no account or reference")
        }
        if r.bank.isEmpty && r.account.isEmpty && r.ref.isEmpty {
            v -= 0.15
            why.append("no bank's name in it")
        }
        if r.amount >= 500_000 {
            v -= 0.2
            why.append("a large amount")
        }
        if both && r.payee.isEmpty {
            v -= 0.1
            why.append("it says both debited and credited")
        }
        r.sure = max(0, min(1, (v * 100).rounded() / 100))
        r.doubts = why
    }
}

private enum R {
    static func make(_ p: String) -> NSRegularExpression? { try? NSRegularExpression(pattern: p, options: [.caseInsensitive]) }

    static let num = #"([0-9][0-9,]*(?:\.[0-9]{1,2})?)"#
    static let rs = #"(?:rs\.?|inr\.?|₹)"#
    static let stop = #"(?=\s+(?:on|via|using|ref|refno|upi|txn|avl|avbl|avail|bal|for|with|from|dated|dt|is|not|if|call|sms|info|at|by|to|thru|through|towards|vpa|in|has|was|credited|debited|mandate|autopay|subscription)\b|\s*[/.,;:()|!?]|\s+-|\s*$)"#
    static let name = #"([a-z][a-z0-9 &'*\-]{1,40}?)"#

    static let debit = make(#"\b(?:debited|spent|sent|paid|withdrawn|deducted|transferred|charged|purchase|purchased)\b|\bdebit (?:of|for)\b|\bused (?:for|at)\b"#)
    static let credit = make(#"\b(?:credited|received|deposited|refunded|reversed|reversal|refund)\b|\bcredit (?:of|for)\b"#)
    static let willBe = make(#"(?:\b(?:will|shall|would|may|can)\s+(?:be|get)|\bto\s+be)\s+(?:auto[- ]?)?(?:successfully\s+)?$"#)
    static let ifNot = make(#"\b(?:if|not|never|unless|whether)\s+(?:been\s+|yet\s+|already\s+)?$"#)
    static let dueWords = make(#"\b(?:is due|are due|due (?:on|by|date)|amount due|amt due|total due|min(?:imum)? (?:amount|amt)|payment due|(?:bill|statement) (?:is |has been )?generated|is scheduled|scheduled (?:for|on)|upcoming)\b"#)
    static let totalDue = make(#"\b(?:total|tot)\.?\s*(?:amt|amount|outstanding)?\.?\s*due\s*(?:is|of|:|-)?\s*"# + rs + #"\s*"# + num)
    static let setup = make(#"\b(?:mandate|autopay|auto[- ]?pay|auto[- ]?debit|standing instruction|e-?nach|e-?mandate)\b.{0,80}\b(?:created|registered|set ?up|approved|activated|authori[sz]ed|modified|cancelled|canceled|revoked|paused)\b"#)

    static let otp = make(#"\b(?:otp|one[ -]?time[ -]?pass(?:word|code)?|verification code|security code|secure code)\b"#)
    static let otpCode = make(#"\b(?:otp|code|password)\b[^0-9]{0,20}\b[0-9]{4,8}\b|\b[0-9]{4,8}\s+is\s+(?:your|the)\s+(?:otp|code|one)"#)
    static let failed = make(#"\b(?:failed|declined|unsuccessful|not successful|could not be (?:processed|completed)|was not completed|rejected)\b"#)
    static let request = make(#"\b(?:has|have) requested\b|\brequested (?:money|payment|for)\b|\b(?:collect|money|payment) request\b|\brequested\s*(?:rs|inr|₹)"#)
    static let cardBill = make(#"\b(?:received|paid|debited|sent|payment)\b.{0,60}\btowards\b.{0,30}\b(?:credit\s*card|cc)\b|\bcredit\s*card\s*(?:bill|payment|dues)\b|\bcc\s*(?:bill|payment)\b|cred\.club|\bcredclub\b"#)
    static let promo = make(#"\bapply\b|\bclick\b|pre-?approved|\boffers?\b|\bt\s?&\s?c\b|\beligible\b|\bupgrade\b|\bvouchers?\b|\bcoupons?\b|\bdownload\b|limited period|\bhurry\b|\bexclusive\b|\bwin\b|\bcongratulations\b|\binstant loan\b|\bshop now\b|\bbuy now\b|\bbook now\b|\bget up ?to\b"#)
    static let link = make(#"https?://|www\.|\b[a-z0-9\-]+\.[a-z]{2,10}/[a-z0-9]"#)
    static let bankWords = make(#"\ba/c\b|\bacct\b|\baccount\b|\bcard\b|\bupi\b|\bwallet\b|\bneft\b|\bimps\b|\batm\b|\bbank\b|\bfastag\b"#)

    static let money = make(#"(?<![a-z])"# + rs + #"\s*"# + num)
    static let foreign = make(#"\b(usd|eur|gbp|aed|sgd|cad|aud|jpy|thb|chf|hkd)\s*"# + num)
    static let bare = make(#"\b(?:debited|credited|sent|paid|spent|received|deducted|withdrawn|transferred)\s+(?:by|for|with|of|:)?\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)\b"#)
    static let balanceTail = make(#"(?:bal|balance|limit|lmt|outstanding|upto|up to|max|maximum)[^0-9]{0,22}$"#)
    static let bal1 = make(#"\bbal(?:ance)?\b[^0-9₹]{0,24}?"# + rs + #"\s*"# + num)
    static let bal2 = make(#"\bbal(?:ance)?\b.{0,40}?\bis\s*"# + rs + #"\s*"# + num)
    static let bal3 = make(#"\bbal(?:ance)?\s*[:\-]?\s*([0-9][0-9,]*\.[0-9]{2})\b"#)
    static let limit = make(#"\b(?:avl|avbl|avail(?:able)?)\.?\s*(?:credit\s*|cr\.?\s*)?(?:lmt|limit)\b[^0-9₹]{0,12}(?:rs\.?|inr\.?|₹)?\s*"# + num)

    static let masked = make(#"(?<![a-z0-9])(?:[x*]{1,14}|\.{2,})\s?([0-9]{3,6})\b"#)
    static let glued = make(#"\b(?:a/c|ac|acct|account|card)\s*(?:no\.?\s*)?[x*]{1,14}([0-9]{3,6})\b"#)
    static let ending = make(#"\bending(?:\s+(?:with|in))?\s*[:\-]?\s*[x*]*([0-9]{3,6})\b"#)
    static let acNo = make(#"\b(?:a/c|ac|acct|account|card)\b\s*(?:no\.?|number)?\s*[:\-]?\s*([0-9]{4,6})\b"#)
    static let otherOut = make(#"(?:\bto\b|\bbeneficiary\b|\bloan\b|\band\b|\bpayee\b)[^0-9]{0,26}$"#)
    static let otherIn = make(#"(?:\bfrom\b|\bby\b|\bloan\b|\bremitter\b|\bsender\b)[^0-9]{0,26}$"#)
    static let ref = make(#"\b(?:upi\s*ref(?:erence)?|ref(?:erence)?|refno|rrn|utr|txn|transaction|imps\s*ref)\.?\s*(?:no\.?|num(?:ber)?|id|#)?\s*[:.\-#]?\s*([a-z0-9]{6,22})\b"#)
    static let upiNum = make(#"\bupi\s*[:\-]?\s*([0-9]{9,14})\b"#)
    static let upiPath = make(#"\bupi/(?:([a-z0-9]{2,4})/)?([0-9]{9,14})/"# + name + stop)

    static let upi = make(#"\b(?:upi|vpa)\b|[a-z0-9._\-]{2,}@[a-z]{2,}"#)
    static let upiLite = make(#"\bupi\s*lite\b"#)
    static let card = make(#"\bcard\b|\bcc\b|\bpos\b"#)
    static let creditCard = make(#"\bcredit\s*card\b|\bcc\b"#)
    static let debitCard = make(#"\bdebit\s*card\b"#)
    static let atm = make(#"\batm\b|\bcash\s*(?:withdrawal|withdrawn|wdl)\b|\bwithdrawn\b"#)
    static let cashIn = make(#"\bcash\s*deposit|\bcdm\b"#)
    static let wallet = make(#"\bwallet\b|\bfastag\b"#)
    static let fastag = make(#"\bfastag\b"#)
    static let autopay = make(#"\b(?:mandate|autopay|auto[- ]?pay|auto[- ]?debit|standing instruction|e-?nach|nach|ecs|ach)\b"#)
    static let emi = make(#"\bemi\b|\bloan\s+(?:a/c|ac|account|instal)"#)
    static let imps = make(#"\bimps\b"#)
    static let neft = make(#"\bneft\b"#)
    static let rtgs = make(#"\brtgs\b"#)
    static let cheque = make(#"\b(?:cheque|chq)\s*(?:no|number|#)"#)
    static let interest = make(#"\binterest\b|\bint\.?\s*(?:cr|credit|paid|pd)\b"#)
    static let fee = make(#"\b(?:charges?|fee|fees|amc|penalty)\b"#)
    static let refundWord = make(#"\brefund|\brevers|\bcashback\b|\bchargeback\b"#)

    static let info = make(#"\binfo\s*[:\-]\s*([^\n]{2,80})"#)
    static let lead = make(#"^\s*"# + name + stop)
    static let at = make(#"\bat\s+(?!(?:your|the|any|an|a)\b)"# + name + stop)
    static let to = make(#"\bto\s+(?!(?:your|you|yours|a/c|ac|acct|account|card|vpa|upi|beneficiary|mobile|bank|the|block|report|dispute|know|check|stop|avoid|unblock|raise|reach|contact|call|sms|this|be|avail|get|pay|registered)\b)"# + name + stop)
    static let towards = make(#"\btowards\s+(?!(?:your|the|a|an|credit|loan|emi|payment|bill|upi|mandate|autopay|cc)\b)"# + name + stop)
    static let from = make(#"\b(?:from|by)\s+(?!(?:your|you|a/c|ac|acct|account|card|neft|imps|rtgs|upi|vpa|transfer|cash|mobile|the|rs|inr|a|linked)\b)"# + name + stop)
    static let on = make(#"\bon\s+(?!(?:date|your|the|a/c|ac|account|card|dt)\b)"# + name + stop)
    static let thenCredited = make(#";\s*"# + name + #"\s+credited\b"#)
    static let wire = make(#"\b(?:neft|imps|rtgs)\s*(?:cr|dr|in|out)?\s*[-/:]\s*(?:[a-z]{4}0[a-z0-9]{6}\s*[-/:]\s*)?([a-z][a-z0-9 &'*.]{1,40}?)(?=\s*[-/,;:()|]|\s*$)"#)
    static let clockThen = make(#"\b[0-9]{1,2}:[0-9]{2}(?::[0-9]{2})?\s*(?:ist)?\s+"# + name + #"(?=\s+(?:avl|avbl|avail|bal)\b)"#)
    static let siteTail = make(#"^\.[a-z]{2,}"#)
    static let vpa = make(#"\b([a-z0-9][a-z0-9._\-]{1,60})@([a-z][a-z0-9]{1,20})\b"#)

    static let ymd = make(#"\b(20[0-9]{2})-([01]?[0-9])-([0-3]?[0-9])\b"#)
    static let dmy = make(#"\b([0-3]?[0-9])[-/.]([01]?[0-9])[-/.]((?:20)?[0-9]{2})\b"#)
    static let dMonY = make(#"\b([0-3]?[0-9])[- ]?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[-, ]{0,2}((?:20)?[0-9]{2})\b"#)

    static let banks: [(NSRegularExpression?, String)] = [
        (make(#"\bhdfc\b"#), "HDFC"), (make(#"\bicici\b"#), "ICICI"), (make(#"\bsbi\b|\bstate bank\b"#), "SBI"),
        (make(#"\baxis\b"#), "Axis"), (make(#"\bkotak\b"#), "Kotak"), (make(#"\bidfc\b"#), "IDFC First"),
        (make(#"\byes bank\b"#), "Yes Bank"), (make(#"\bindusind\b"#), "IndusInd"),
        (make(#"\bpnb\b|\bpunjab national\b"#), "PNB"), (make(#"\bbob\b|\bbank of baroda\b"#), "Bank of Baroda"),
        (make(#"\bcanara\b"#), "Canara"), (make(#"\bunion bank\b"#), "Union Bank"), (make(#"\bfederal bank\b"#), "Federal"),
        (make(#"\bidbi\b"#), "IDBI"), (make(#"\bau (?:small|bank)\b"#), "AU Bank"), (make(#"\brbl\b"#), "RBL"),
        (make(#"\bbandhan\b"#), "Bandhan"), (make(#"\bbank of india\b|\bboi\b"#), "Bank of India"),
        (make(#"\bindian bank\b"#), "Indian Bank"), (make(#"\buco bank\b"#), "UCO"),
        (make(#"\biob\b|\bindian overseas\b"#), "IOB"), (make(#"\bhsbc\b"#), "HSBC"),
        (make(#"\bstandard chartered\b|\bstanchart\b"#), "Standard Chartered"), (make(#"\bciti(?:bank)?\b"#), "Citi"),
        (make(#"\bamex\b|\bamerican express\b"#), "Amex"), (make(#"\bonecard\b"#), "OneCard"),
        (make(#"\bpaytm\b"#), "Paytm"), (make(#"\bairtel payments?\b"#), "Airtel Payments Bank"),
        (make(#"\bippb\b|\bindia post\b"#), "India Post"), (make(#"\bdbs\b"#), "DBS"),
        (make(#"\bkvb\b|\bkarur vysya\b"#), "KVB"), (make(#"\bsouth indian bank\b"#), "South Indian Bank"),
        (make(#"\bbank of maharashtra\b"#), "Bank of Maharashtra"), (make(#"\bcentral bank\b"#), "Central Bank")
    ]

    static func all(_ re: NSRegularExpression?, _ s: String) -> [NSTextCheckingResult] {
        re?.matches(in: s, options: [], range: NSRange(location: 0, length: (s as NSString).length)) ?? []
    }
    static func first(_ re: NSRegularExpression?, _ s: String) -> NSTextCheckingResult? {
        re?.firstMatch(in: s, options: [], range: NSRange(location: 0, length: (s as NSString).length))
    }
    static func has(_ re: NSRegularExpression?, _ s: String) -> Bool { first(re, s) != nil }
    static func group(_ m: NSTextCheckingResult, _ i: Int, _ ns: NSString) -> String? {
        guard i < m.numberOfRanges else { return nil }
        let r = m.range(at: i)
        guard r.location != NSNotFound, r.length > 0 else { return nil }
        return ns.substring(with: r)
    }
    static func strip(_ re: NSRegularExpression?, _ s: String) -> String {
        re?.stringByReplacingMatches(in: s, options: [], range: NSRange(location: 0, length: (s as NSString).length), withTemplate: " ") ?? s
    }
    static var broken: [String] {
        let list: [(String, NSRegularExpression?)] = [
            ("debit", debit), ("credit", credit), ("willBe", willBe), ("ifNot", ifNot), ("dueWords", dueWords),
            ("totalDue", totalDue), ("setup", setup), ("otp", otp), ("otpCode", otpCode), ("failed", failed),
            ("request", request), ("cardBill", cardBill), ("promo", promo), ("link", link), ("bankWords", bankWords),
            ("money", money), ("foreign", foreign), ("bare", bare), ("balanceTail", balanceTail), ("bal1", bal1),
            ("bal2", bal2), ("bal3", bal3), ("limit", limit), ("masked", masked), ("glued", glued), ("ending", ending),
            ("acNo", acNo), ("otherOut", otherOut), ("otherIn", otherIn), ("ref", ref), ("upiNum", upiNum),
            ("upiPath", upiPath), ("upi", upi), ("upiLite", upiLite), ("card", card), ("creditCard", creditCard),
            ("debitCard", debitCard), ("atm", atm), ("cashIn", cashIn), ("wallet", wallet), ("fastag", fastag),
            ("autopay", autopay), ("emi", emi), ("imps", imps), ("neft", neft), ("rtgs", rtgs), ("cheque", cheque),
            ("interest", interest), ("fee", fee), ("refundWord", refundWord), ("info", info), ("lead", lead), ("at", at),
            ("to", to), ("towards", towards), ("from", from), ("on", on), ("thenCredited", thenCredited), ("wire", wire),
            ("clockThen", clockThen), ("siteTail", siteTail), ("vpa", vpa), ("ymd", ymd), ("dmy", dmy), ("dMonY", dMonY)
        ]
        return list.filter { $0.1 == nil }.map { $0.0 } + banks.filter { $0.0 == nil }.map { "bank " + $0.1 }
    }
}

extension BankSMS {
    static let samples: [(String, String)] = [
        ("Sent Rs.450.00\nFrom HDFC Bank A/C *1234\nTo SWIGGY\nOn 02/12/26\nRef 412345678901\nNot You?\nCall 18000000000/SMS BLOCK UPI to 7300000000",
         "450.00|out|Swiggy|1234|412345678901|upi|food||HDFC||ok"),
        ("Dear UPI user A/C X1234 debited by 120.0 on date 02Dec26 trf to RAMESH TEA STALL Refno 412345678902. If not u? call 1800000000. -SBI",
         "120.00|out|Ramesh Tea Stall|1234|412345678902|upi|food||SBI||ok"),
        ("ICICI Bank Acct XX123 debited for Rs 450.00 on 02-Dec-26; SWIGGY credited. UPI:412345678909. Call 18000000000 for dispute. SMS BLOCK 123 to 9200000000.",
         "450.00|out|Swiggy|123|412345678909|upi|food||ICICI||ok"),
        ("Dear Customer, Acct XX123 is credited with Rs 5,000.00 on 02-Dec-26 from FRIEND NAME. UPI:412345678910-ICICI Bank.",
         "5000.00|in|Friend Name|123|412345678910|upi|other||ICICI||ok"),
        ("Credit Alert! Rs.500.00 credited to HDFC Bank A/c XX1234 on 02-12-26 from VPA friend.name@okaxis (UPI 412345678911)",
         "500.00|in|Friend Name|1234|412345678911|upi|people||HDFC||ok"),
        ("Rs.500.00 credited to your A/c XX1234 by A/c linked to VPA friend.name@okaxis on 02-12-26 (UPI Ref No 412345678903).",
         "500.00|in|Friend Name|1234|412345678903|upi|people||||ok"),
        ("INR 89.00 debited A/c no. XX1234 02-12-26 10:15:20 UPI/P2M/412345678904/JIO PREPAID Not you? SMS BLOCK 0000 to 7300000000 - Sample Bank",
         "89.00|out|Jio Prepaid|1234|412345678904|upi|bills||||ok"),
        ("Rs.1,500.00 debited from a/c **1234 on 02-12-26 to VPA bescom@sbi(UPI Ref No 412345678906). Not you? Call 18000000000",
         "1500.00|out|BESCOM|1234|412345678906|upi|bills||||ok"),
        ("Received Rs.1,000.00 in your Sample Bank AC X1234 from 9000000001@ybl on 02-12-26.UPI Ref:412345678905.",
         "1000.00|in||1234|412345678905|upi|people||||ok"),
        ("Sent Rs.250.00 from Kotak Bank AC X1234 to q123456789@ybl on 02-12-26.UPI Ref 412345678907. Not you, kotak.example/KBANKT/Fraud",
         "250.00|out||1234|412345678907|upi|other||Kotak||ok"),
        ("A/c XX1234 debited INR 300.00 Dt 02-12-26 10:15 thru UPI:412345678917. Bal INR 9,700.00 Not u? Fwd this SMS to 9200000000 to block UPI.-Sample Bank",
         "300.00|out||1234|412345678917|upi|other|||9700.00|ok"),
        ("Rs.2,000.00 debited from A/c XX1234 for UPI Lite top-up on 02-12-26. UPI Ref 412345678915 -Sample Bank",
         "2000.00|out|UPI Lite|1234|412345678915|upi|other|upilite|||ok"),
        ("UPI Mandate: Rs.199.00 debited from A/c XX1234 towards NETFLIX on 05-12-26. Ref 412345678914 -Sample Bank",
         "199.00|out|Netflix|1234|412345678914|upi|subs|autopay|||ok"),
        ("INR 1,299.00 spent using ICICI Bank Card XX5678 on 02-Dec-26 on AMAZON PAY IN. Avl Limit: INR 48,701.00. If not you, call 1800 000 0000 to block the card.",
         "1299.00|out|Amazon Pay|5678||card|shopping||ICICI|48701.00|ok"),
        ("Spent Rs.649 On HDFC Bank Card 5678 At ZOMATO On 2026-12-02:20:15:20.Not You? To Block+Reissue Call 18000000000/SMS BLOCK CC 5678 to 7300000000",
         "649.00|out|Zomato|5678||card|food||HDFC||ok"),
        ("Rs.1,299.00 spent on your SBI Credit Card ending 5678 at AMAZON on 02/12/26. Trxn. not done by you? Report at example.com/x",
         "1299.00|out|Amazon|5678||card|shopping||SBI||ok"),
        ("Rs.450.00 spent via Kotak Debit Card XX5678 at SWIGGY on 02/12/2026. Avl bal Rs.9,550.00. Not you? Tap kotak.example/fraud",
         "450.00|out|Swiggy|5678||card|food||Kotak|9550.00|ok"),
        ("Spent INR 500.00 Axis Bank Card no. XX5678 02-12-26 10:00:00 IST SWIGGY Avl Lmt INR 49,500.00 Not you? SMS BLOCK 5678 to 9100000000",
         "500.00|out|Swiggy|5678||card|food||Axis|49500.00|ok"),
        ("USD 12.00 spent on ICICI Bank Card XX5678 on 02-Dec-26 at OPENAI. Avl Lmt: INR 48,000.00",
         "12.00|out|OpenAI|5678||card|subs||ICICI|48000.00|look"),
        ("Refund of Rs.649.00 from ZOMATO has been credited to your HDFC Bank Card XX5678 on 03-12-26.",
         "649.00|in|Zomato|5678||card|refund|refund|HDFC||ok"),
        ("Payment of Rs.15,000.00 received towards your Credit Card XX5678 on 02-12-26. Thank you.",
         "15000.00|in|Card bill|5678||card|transfer||||ok"),
        ("Rs.15,000.00 debited from A/c XX1234 on 02-12-26 towards Credit Card bill payment. Ref 412345678916 -Sample Bank",
         "15000.00|out|Card bill|1234|412345678916|bank|transfer||||ok"),
        ("Rs.52,000.00 credited to your A/c XX1234 on 01-12-26 by NEFT from ACME TECHNOLOGIES PVT LTD (Salary for Nov). Avl Bal: Rs.61,250.40",
         "52000.00|in|Acme Technologies|1234||bank|salary|neft||61250.40|ok"),
        ("Update! INR 52,000.00 deposited in HDFC Bank A/c XX1234 on 01-DEC-26 for NEFT Cr-ABCD0000001-ACME TECHNOLOGIES PVT LTD-EMPLOYEE NAME-REF000001. Avl bal INR 61,250.40. Cheque deposits in A/C are subject to clearing",
         "52000.00|in|Acme Technologies|1234|000001|bank|other|neft|HDFC|61250.40|ok"),
        ("Dear SBI User, your A/c X1234-credited by Rs.500 on 02Dec26 transfer from FRIEND NAME Ref No 412345678912 -SBI",
         "500.00|in|Friend Name|1234|412345678912|bank|other||SBI||ok"),
        ("Your a/c no. XX1234 is debited for Rs.5,000.00 on 02-12-26 and a/c XX9876 credited (IMPS Ref no 412345678913). -Sample Bank",
         "5000.00|out|A/c 9876|1234|412345678913|bank|other|imps|||ok"),
        ("Rs.2,000.00 withdrawn at ATM from A/c XX1234 on 02-12-26. Avl Bal Rs.10,000.00",
         "2000.00|out|ATM|1234||cash|cash|atm||10000.00|ok"),
        ("Dear Customer, Rs.2000 withdrawn at SBI ATM S1AB000123 from A/cX1234 on 02Dec26 Transaction Number 4321. Available Balance Rs.10,000.00 -SBI",
         "2000.00|out|ATM|1234||cash|cash|atm|SBI|10000.00|ok"),
        ("EMI of Rs.5,432.00 for Loan A/c XX9999 has been debited from your A/c XX1234 on 05-12-26. -Sample Bank",
         "5432.00|out|Loan EMI|1234||bank|emi|emi|||ok"),
        ("Cheque No 000123 for Rs.10,000.00 debited from A/c XX1234 on 02-12-26. Avl Bal Rs.5,000.00 -Sample Bank",
         "10000.00|out||1234||bank|other|cheque||5000.00|ok"),
        ("Interest of Rs.123.00 has been credited to your A/c XX1234 on 31-12-26. Avl Bal Rs.12,468.00 -Sample Bank",
         "123.00|in|Interest|1234||bank|interest|interest||12468.00|ok"),
        ("Rs.300.00 reversed to your A/c XX1234 on 03-12-26 for failed UPI txn. Ref 412345678918",
         "300.00|in||1234|412345678918|upi|refund|refund|||ok"),
        ("Rs.299.00 paid to AIRTEL PREPAID via Sample Bank NetBanking on 02-12-26. Ref no 412345678919",
         "299.00|out|Airtel Prepaid||412345678919|bank|bills||||ok"),
        ("Paid Rs.50.00 to CHAI POINT from Paytm Wallet. Txn ID 20261202000111. Bal Rs.450.00",
         "50.00|out|Chai Point||20261202000111|wallet|food||Paytm|450.00|ok"),
        ("Rs.85.00 deducted from your FASTag XX4321 at SAMPLE TOLL PLAZA on 02-12-26 10:15. Bal Rs.415.00",
         "85.00|out|Sample Toll Plaza|4321||wallet|travel|fastag||415.00|ok"),
        ("Rs.2,00,000 credited to your account. Verify at http://example.com/kyc",
         "200000.00|in||||bank|other||||look"),
        ("Your A/c XX1234 will be debited for Rs.199.00 on 05-12-26 towards NETFLIX mandate. -Sample Bank",
         "due|199.00|Netflix|1234|2026-12-05"),
        ("Your Sample Bank Credit Card XX5678 statement is generated. Total Amt Due: Rs.12,000.00, Min Amt Due: Rs.600.00, due on 20-12-26. Ignore if paid.",
         "due|12000.00|Card bill|5678|2026-12-20"),
        ("Avl bal in A/c XX1234 is Rs.12,345.00 as on 02-12-26.", "bal|1234|12345.00"),
        ("123456 is the OTP for your transaction of INR 2,499.00 at FLIPKART on ICICI Bank Card XX5678. Valid for 5 mins. Do not share it with anyone.",
         "skip"),
        ("Get a pre-approved personal loan of Rs 5,00,000 credited instantly! Apply now: https://example.com/x T&C apply.", "skip"),
        ("Txn of Rs.300.00 from A/c XX1234 to cafe@ybl failed. Money, if debited, will be refunded in 48 hrs.", "skip"),
        ("Your txn of Rs.999.00 on Card XX5678 at SAMPLE STORE was declined due to insufficient funds.", "skip"),
        ("SOMEONE has requested Rs.250.00 from you on your UPI app. Pay only if you know the requester.", "skip"),
        ("Your UPI mandate for NETFLIX of up to Rs.649.00 has been created successfully on A/c XX1234. UMN abc123@samplebank", "skip"),
        ("Hey, I sent you Rs 500 for dinner yesterday, check once", "skip")
    ]

    static func summary(_ r: Result) -> String {
        switch r {
        case .skipped:
            return "skip"
        case let .balance(b):
            return "bal|\(b.account)|" + String(format: "%.2f", b.amount)
        case let .due(d):
            var day = ""
            if let when = d.date {
                let c = Calendar.current.dateComponents([.year, .month, .day], from: when)
                day = String(format: "%04d-%02d-%02d", c.year ?? 0, c.month ?? 0, c.day ?? 0)
            }
            return "due|" + String(format: "%.2f", d.amount) + "|\(d.payee)|\(d.account)|\(day)"
        case let .payment(p):
            let left = p.balance ?? p.limit
            return [String(format: "%.2f", p.amount), p.income ? "in" : "out", p.payee, p.account, p.ref, p.way, p.kind, p.via,
                    p.bank, left.map { String(format: "%.2f", $0) } ?? "", p.sure < lookBelow ? "look" : "ok"]
                .joined(separator: "|")
        }
    }

    static func selfCheck() -> [String] {
        var bad = R.broken.map { "pattern \($0) didn't compile" }
        for (msg, want) in samples {
            let got = summary(read(msg))
            if got != want { bad.append("\(clean(msg).prefix(48))…: got \(got), want \(want)") }
        }
        return bad
    }
}
