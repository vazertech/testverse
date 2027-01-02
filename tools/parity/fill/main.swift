import Foundation

func f(_ key: String, _ cat: String, _ kcal: Double, _ n: Double = 1, c: Bool = false) -> RtGap.Food { RtGap.Food(key: key, cat: cat, n: n, kcal: kcal * n, c: c) }
let egg = f("omelette", "Eggs", 200, 2.5), roti = f("roti", "Rotis & breads", 100, 2), banana = f("banana", "Fruits", 105), orange = f("orange", "Fruits", 60, c: true)
let milk = f("milk", "Dairy", 150), curd = f("curd", "Dairy", 100), salad = f("salad", "Sabzi & sides", 60), dal = f("dal", "Dals & legumes", 150), chilla = f("soya chilla", "Paneer, soya & tofu", 190, 2)
let guava = f("guava", "Fruits", 70, c: true), papaya = f("papaya", "Fruits", 60, c: true), nuts = f("peanuts", "Nuts & seeds", 170, 2.0 / 3), whey = f("whey", "Protein & supplements", 120)
let chana = f("roasted chana", "Dals & legumes", 110, 4.0 / 3), almonds = f("almonds", "Nuts & seeds", 70), makhana = f("makhana", "Snacks & street food", 110), dalia = f("dalia", "Rice & grains", 175, 2)
let fillers = [RtGap.Filler(food: chana, most: 3), .init(food: nuts, most: 2), .init(food: banana, most: 2), .init(food: almonds, most: 2), .init(food: makhana, most: 2)]
let usual: [(String, [RtGap.Food])] = [("breakfast", [egg, roti, banana, orange, milk]), ("lunch", [roti, dal, curd, salad]), ("snack", [chilla, guava, nuts]),
                                        ("shake", [whey, milk]), ("dinner", [dalia, curd]), ("late", [chana, almonds])]

func day(_ had: [String: [RtGap.Food]] = [:], plan: [String: [RtGap.Food]] = [:], past: Set<String> = []) -> [String: [RtGap.Extra]] {
    let meals = usual.map { m in RtGap.Meal(id: m.0, name: m.0, usual: m.1, plan: plan[m.0], had: had[m.0], waits: had[m.0] == nil && !past.contains(m.0)) }
    let out = RtGap.extras(meals, fillers: fillers)
    for (id, list) in out {
        let m = meals.first { $0.id == id }!
        precondition(list.count <= RtGap.rows && list.map(\.food.kcal).reduce(0, +) <= RtGap.room(m) + 0.01, "\(id) \(list)")
        precondition(Set(list.map(\.food.key)).count == list.count && !list.contains { x in (m.plan ?? m.usual).contains { $0.key == x.food.key } }, "\(id) \(list)")
    }
    return out
}
func names(_ list: [RtGap.Extra]?) -> [String] { (list ?? []).map(\.food.key) }

precondition(day().isEmpty && day(["breakfast": usual[0].1]).isEmpty)
precondition(day(past: ["breakfast"]).isEmpty, "a meal without a word is not a missed one")

let morning = day(["breakfast": [egg, roti, banana]])
precondition(names(morning["lunch"]) == ["orange", "milk"] && morning.count == 1 && morning["lunch"]!.allSatisfy { $0.from == "breakfast" })
precondition(names(day(["breakfast": [egg, roti, banana], "lunch": usual[1].1])["snack"]) == ["orange", "milk"])
precondition(names(day(["breakfast": [egg, roti, banana], "lunch": usual[1].1 + [orange]])["snack"]) == ["milk"])
precondition(names(day(["breakfast": [egg, roti, banana], "lunch": usual[1].1 + [papaya]])["snack"]) == ["milk"])
precondition(names(day(["breakfast": [egg, roti, banana], "lunch": usual[1].1 + [f("banana", "Fruits", 105)]])["snack"]).contains("orange"))
precondition(names(day(["breakfast": [egg, roti, banana]], plan: ["lunch": usual[1].1 + [papaya]])["lunch"]) == ["milk"], "put into today's plan by himself")
precondition(names(day(["breakfast": [egg, roti, banana]], past: ["lunch"])["snack"]) == ["orange", "milk"])

let none = day(["breakfast": []])
precondition(names(none["lunch"]).prefix(2) == ["orange", "milk"] && names(none["snack"]).contains("banana"))
let all = none.values.flatMap { $0 }
precondition(all.contains { $0.food.key == "roasted chana" && $0.from.isEmpty } && !all.contains { ["omelette", "roti"].contains($0.food.key) })
let gives = all.map(\.food.kcal).reduce(0, +), want = usual[0].1.map(\.kcal).reduce(0, +)
precondition(gives > want * 0.75 && gives < want + 60, "\(gives) of \(want)")
precondition(!all.contains { $0.from.isEmpty && $0.food.key.hasSuffix("milk") })
precondition(day(["breakfast": [egg, roti, banana, orange, milk], "lunch": [roti, roti, dal, dal, curd, salad]]).isEmpty)
precondition(names(day(["breakfast": usual[0].1, "lunch": usual[1].1, "snack": usual[2].1, "shake": usual[3].1, "dinner": []])["late"]).first == "curd")
print("fill: missed food and fillers ok")
