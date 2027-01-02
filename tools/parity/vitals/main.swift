import Foundation

struct Food: Decodable { let key: String; let name: String }
let foods = try! JSONDecoder().decode([Food].self, from: Data(contentsOf: URL(fileURLWithPath: CommandLine.arguments[1])))
let table = RtVitalFoods.read(try! Data(contentsOf: URL(fileURLWithPath: CommandLine.arguments[2])))

precondition(Set(foods.map(\.key)) == Set(table.keys), "foods and nutrients differ: \(Set(foods.map(\.key)).symmetricDifference(table.keys))")
precondition(table.values.allSatisfy { $0.count == RtVital.allCases.count && $0.allSatisfy { $0 >= 0 } })
precondition(RtVitalFoods.quick.allSatisfy { table[$0] != nil } && Set(RtVitalFoods.quick).count == RtVitalFoods.quick.count)

func has(_ food: String, _ x: RtVital, _ r: ClosedRange<Double>) { precondition(r.contains(table[food]![x.rawValue]), "\(food) \(x) \(table[food]![x.rawValue])") }
has("guava", .c, 180...260); has("orange", .c, 45...80); has("carrot", .a, 400...600); has("milk", .calcium, 240...320)
has("walnuts", .omega3, 0.6...0.9); has("almonds", .e, 2.5...3.6); has("egg", .d, 35...55); has("banana", .potassium, 380...460)
has("boiled chana", .folate, 150...210); has("curd", .b12, 0.3...0.8); has("peanuts", .magnesium, 45...60)

func day(_ eaten: [(String, Double)]) -> RtVitals {
    var v = RtVitals()
    for (k, n) in eaten { v.add(table[k]!, n) }
    return v
}
let old: [(String, Double)] = [("omelette", 2.5), ("roti", 5), ("banana", 2), ("dal", 1), ("curd", 2), ("soya chilla", 2), ("dalia", 2), ("roasted chana", 40.0 / 30), ("almonds", 1)]
let new: [(String, Double)] = [("omelette", 2.5), ("roti", 5), ("banana", 1), ("orange", 1), ("dal", 1), ("curd", 2), ("salad", 1), ("soya chilla", 2), ("guava", 1),
                               ("milk", 1), ("peanuts", 20.0 / 30), ("dalia", 2), ("roasted chana", 40.0 / 30), ("almonds", 1), ("walnuts", 1.5)]
precondition(day(old).all(.low).contains(.c) && day(old).all(.low).contains(.omega3))
precondition(day(new).all(.low).isEmpty, day(new).line)
precondition(day(new).line == "Nothing is low lately")

let none = RtVitals()
precondition(RtVitals.mean([]) == nil && none.all(.low).count == RtVital.allCases.count - 1 && !none.all(.low).contains(.d))
let half = RtVitals.mean([day(new), none])!
precondition(abs(half[.c] - day(new)[.c] / 2) < 0.001)
let low = day(old).all(.low)
precondition(low == low.sorted { day(old).part($0) < day(old).part($1) })
precondition(none.line.hasSuffix(" and 9 more") && none.line.hasPrefix("Low lately: "))
precondition(RtVital.allCases.allSatisfy { $0.floor < $0.need })
precondition(RtVital.number(3454) == "3,454" && RtVital.number(1.36) == "1.4" && RtVital.number(2) == "2" && RtVital.number(9.96) == "10" && RtVital.number(1234567) == "1,234,567")
precondition(RtVital.c.beside(37.2) == "37 of 80 mg" && RtVital.omega3.small == "omega-3" && RtVital.b12.small == "vitamin B12")

precondition(RtVitalFoods.best(.c, table).prefix(2) == ["guava", "orange"])
precondition(RtVitalFoods.best(.omega3, table) == ["chia seeds", "flax seeds", "walnuts"] && RtVitalFoods.best(.folate, table).first == "boiled chana")
precondition(RtVital.allCases.allSatisfy { !RtVitalFoods.best($0, table).isEmpty })
precondition(RtVitalFoods.best(.d, table) == ["egg"] && RtVitalFoods.best(.d, table, skip: { $0 == "egg" }).isEmpty)
print("vitals: \(table.count) foods, new plan: " + RtVital.allCases.map { "\($0.small) \(Int((day(new).part($0) * 100).rounded()))%" }.joined(separator: ", "))
