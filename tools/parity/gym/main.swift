import Foundation

struct Cases: Decodable {
    struct One: Decodable {
        var name: String
        var logs: [[Double]]
        var libs: [String]
        var equip: [String: String]
        var ask: [Ask]
    }
    struct Ask: Decodable { var lib: String; var n: Int; var lo: Int; var hi: Int; var body: Double?; var want: String }
    struct Small: Decodable { var what: String; var a: [Double]; var equip: String; var want: String }
    var aims: [One]
    var small: [Small]
}

func show(_ list: [GymLoad.S]) -> String {
    let words: [String] = list.map { (s: GymLoad.S) -> String in "\(GymLoad.num(s.kg))x\(s.reps)" }
    return words.joined(separator: " ")
}

let cases = try! JSONDecoder().decode(Cases.self, from: Data(contentsOf: URL(fileURLWithPath: CommandLine.arguments[1])))
var bad = 0, all = 0
func check(_ name: String, _ got: String, _ want: String) {
    all += 1
    guard got != want else { return }
    bad += 1
    if bad <= 20 { print("DIFFERENT \(name)\n  moo   \(want)\n  phone \(got)") }
}
func sets(_ a: [Double], from: Int, step: Int) -> [GymLoad.S] {
    var out: [GymLoad.S] = []
    var i = from
    while i + step <= a.count {
        var one = GymLoad.S(kg: a[i], reps: Int(a[i + 1]))
        if step == 3 && a[i + 2] >= 0 { one.at = a[i + 2] }
        out.append(one)
        i += step
    }
    return out
}

for c in cases.aims {
    var logs: [(day: Int, lib: String, sets: [GymLoad.S])] = []
    for r in c.logs {
        let lib: String = c.libs[Int(r[1])]
        logs.append((day: Int(r[0]), lib: lib, sets: sets(r, from: 2, step: 3)))
    }
    let equip: [String: String] = c.equip
    let book: GymLoad.Book = GymLoad.clean(logs, { (lib: String) -> String in equip[lib] ?? "" })
    for q in c.ask {
        let a: GymLoad.Aim = GymLoad.aim(q.lib, sets: q.n, lo: q.lo, hi: q.hi, book: book, equip: equip[q.lib] ?? "", today: 1000,
                                         body: q.body, name: { (lib: String) -> String in lib })
        let name: String = "\(c.name) \(q.lib) \(q.n)x\(q.lo)-\(q.hi)"
        let up: String = GymLoad.num(a.up), list: String = show(a.sets)
        check(name, "\(a.how) \(up) \(list) | \(a.why)", q.want)
    }
}
for s in cases.small {
    let kg: Double = s.a[0]
    switch s.what {
    case "after":
        let did = GymLoad.S(kg: kg, reps: Int(s.a[1]))
        let left: [GymLoad.S] = sets(s.a, from: 4, step: 2)
        let got: [GymLoad.S] = GymLoad.after(did, meant: Int(s.a[2]), left, lo: Int(s.a[3]), s.equip)
        check("after", show(got), s.want)
    case "climb":
        let got: [Double] = GymLoad.climb(kg, Int(s.a[1]), reps: Int(s.a[2]), s.equip, top: s.a[3])
        let words: [String] = got.map { (x: Double) -> String in GymLoad.num(x) }
        check("climb", words.joined(separator: " "), s.want)
    default:
        check("warm", show(GymLoad.warm(kg, s.equip)), s.want)
    }
}
print("gym parity: \(all - bad) of \(all) the same")
exit(bad == 0 ? 0 : 1)
