import Foundation

enum MktSay {
    private static func grouped(_ m: Mkt, _ least: Int, _ most: Int) -> NumberFormatter {
        let f = NumberFormatter()
        f.numberStyle = .decimal; f.usesGroupingSeparator = true; f.decimalSeparator = "."; f.groupingSeparator = ","
        f.groupingSize = 3; f.secondaryGroupingSize = m == .india ? 2 : 3
        f.minimumFractionDigits = least; f.maximumFractionDigits = most
        f.roundingMode = .halfEven
        return f
    }
    private static let two: [Mkt: NumberFormatter] = [.india: grouped(.india, 2, 2), .us: grouped(.us, 2, 2)]
    private static let four: [Mkt: NumberFormatter] = [.india: grouped(.india, 2, 4), .us: grouped(.us, 2, 4)]
    private static let whole: [Mkt: NumberFormatter] = [.india: grouped(.india, 0, 0), .us: grouped(.us, 0, 0)]
    private static let loose: [Mkt: NumberFormatter] = [.india: grouped(.india, 0, 2), .us: grouped(.us, 0, 2)]

    static let minus = "\u{2212}"
    private static func put(_ v: Double, _ f: NumberFormatter) -> String {
        let s = f.string(from: NSNumber(value: abs(v))) ?? "0"
        return v < 0 && s.contains(where: { $0 != "0" && $0 != "." && $0 != "," }) ? minus + s : s
    }
    static func price(_ v: Double, _ m: Mkt) -> String { put(v, abs(v) < 10 && v != 0 ? four[m]! : two[m]!) }
    static func count(_ v: Double, _ m: Mkt) -> String { put(v, whole[m]!) }
    static func loose(_ v: Double, _ m: Mkt) -> String { put(v, loose[m]!) }
    static func money(_ v: Double, _ m: Mkt, whole w: Bool = false) -> String {
        let s = put(v, w || (v == v.rounded() && abs(v) >= 100) ? whole[m]! : two[m]!)
        return s.hasPrefix(minus) ? minus + m.sign + String(s.dropFirst()) : m.sign + s
    }
    static func big(_ v: Double, _ m: Mkt) -> String {
        let a = abs(v), lead = v < 0 ? minus : ""
        func few(_ x: Double) -> String { x >= 100 ? put(x, whole[m]!) : x >= 10 ? trim(String(format: "%.1f", x)) : trim(String(format: "%.2f", x)) }
        if m == .india {
            if a >= 1e12 { return "\(lead)₹\(few(a / 1e12)) lakh crore" }
            if a >= 1e7 { return "\(lead)₹\(few(a / 1e7)) crore" }
            if a >= 1e5 { return "\(lead)₹\(few(a / 1e5)) lakh" }
            return money(v, m, whole: true)
        }
        if a >= 1e12 { return "\(lead)$\(few(a / 1e12))T" }
        if a >= 1e9 { return "\(lead)$\(few(a / 1e9))B" }
        if a >= 1e6 { return "\(lead)$\(few(a / 1e6))M" }
        return money(v, m, whole: true)
    }
    static func many(_ v: Double, _ m: Mkt) -> String {
        if m == .india, v < 1e5 { return count(v, m) }
        if m == .us, v < 1e6 { return v >= 1e4 ? trim(String(format: "%.1f", v / 1e3)) + "K" : count(v, m) }
        return big(v, m).replacingOccurrences(of: m.sign, with: "")
    }
    static func change(_ v: Double, _ places: Int = 2) -> String {
        let s = String(format: "%.\(places)f", abs(v))
        return (s.contains { $0 != "0" && $0 != "." } ? (v > 0 ? "+" : minus) : "") + s + "%"
    }
    static func move(_ v: Double, _ m: Mkt) -> String {
        let s = put(abs(v), two[m]!)
        return (s.contains { $0 != "0" && $0 != "." } ? (v > 0 ? "+" : minus) : "") + s
    }
    static func fixed(_ v: Double, _ m: Mkt) -> String { put(v, two[m]!) }
    static func percent(_ v: Double, _ places: Int = 1) -> String { (v < 0 ? minus : "") + trim(String(format: "%.\(places)f", abs(v))) + "%" }
    static func times(_ v: Double) -> String { (v >= 100 ? String(format: "%.0f", v) : trim(String(format: "%.2f", v))) + "×" }
    static func trim(_ s: String) -> String {
        guard s.contains(".") else { return s }
        var t = s
        while t.hasSuffix("0") { t.removeLast() }
        if t.hasSuffix(".") { t.removeLast() }
        return t
    }
}
