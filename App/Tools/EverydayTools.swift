import SwiftUI

struct UnitKind {
    let name: String
    let units: [(String, Dimension)]
}

struct UnitsTool: View {
    @AppStorage("tools.units.kind") private var kind = 0
    @AppStorage("tools.units.from") private var from = 0
    @AppStorage("tools.units.value") private var value: Double = 1
    @ObservedObject private var look = Look.shared

    static let kinds: [UnitKind] = [
        UnitKind(name: "Length", units: [("km", UnitLength.kilometers), ("m", UnitLength.meters), ("cm", UnitLength.centimeters),
                                         ("mm", UnitLength.millimeters), ("mile", UnitLength.miles), ("yard", UnitLength.yards),
                                         ("foot", UnitLength.feet), ("inch", UnitLength.inches)]),
        UnitKind(name: "Weight", units: [("kg", UnitMass.kilograms), ("g", UnitMass.grams), ("mg", UnitMass.milligrams),
                                         ("lb", UnitMass.pounds), ("oz", UnitMass.ounces), ("stone", UnitMass.stones),
                                         ("tonne", UnitMass.metricTons)]),
        UnitKind(name: "Heat", units: [("°C", UnitTemperature.celsius), ("°F", UnitTemperature.fahrenheit), ("K", UnitTemperature.kelvin)]),
        UnitKind(name: "Volume", units: [("L", UnitVolume.liters), ("mL", UnitVolume.milliliters), ("cup", UnitVolume.cups),
                                         ("US gallon", UnitVolume.gallons), ("UK gallon", UnitVolume.imperialGallons),
                                         ("fl oz", UnitVolume.fluidOunces), ("tbsp", UnitVolume.tablespoons), ("tsp", UnitVolume.teaspoons)]),
        UnitKind(name: "Area", units: [("m²", UnitArea.squareMeters), ("km²", UnitArea.squareKilometers), ("ft²", UnitArea.squareFeet),
                                       ("yd²", UnitArea.squareYards), ("acre", UnitArea.acres), ("hectare", UnitArea.hectares)]),
        UnitKind(name: "Speed", units: [("km/h", UnitSpeed.kilometersPerHour), ("m/s", UnitSpeed.metersPerSecond),
                                        ("mph", UnitSpeed.milesPerHour), ("knot", UnitSpeed.knots)]),
        UnitKind(name: "Data", units: [("GB", UnitInformationStorage.gigabytes), ("MB", UnitInformationStorage.megabytes),
                                       ("KB", UnitInformationStorage.kilobytes), ("TB", UnitInformationStorage.terabytes),
                                       ("GiB", UnitInformationStorage.gibibytes), ("Mbit", UnitInformationStorage.megabits)]),
        UnitKind(name: "Energy", units: [("kcal", UnitEnergy.kilocalories), ("kJ", UnitEnergy.kilojoules),
                                         ("kWh", UnitEnergy.kilowattHours), ("J", UnitEnergy.joules)]),
        UnitKind(name: "Pressure", units: [("bar", UnitPressure.bars), ("psi", UnitPressure.poundsForcePerSquareInch),
                                           ("kPa", UnitPressure.kilopascals), ("hPa", UnitPressure.hectopascals),
                                           ("mmHg", UnitPressure.millimetersOfMercury)])
    ]

    private var k: UnitKind { Self.kinds[min(max(kind, 0), Self.kinds.count - 1)] }
    private var f: Int { min(max(from, 0), k.units.count - 1) }

    var body: some View {
        let unit = k.units[f]
        ToolPage(title: "Units") {
            ToolCard {
                ChipPicker(items: Array(0..<Self.kinds.count), pick: $kind) { Self.kinds[$0].name }
                HStack {
                    NumField(label: "Value", value: $value)
                    Picker("Unit", selection: $from) {
                        ForEach(0..<k.units.count, id: \.self) { i in Text(k.units[i].0).tag(i) }
                    }
                    .pickerStyle(.menu)
                }
            }
            ToolCard(title: "\(Fmt.smart(value)) \(unit.0) is") {
                ForEach(0..<k.units.count, id: \.self) { i in
                    if i != f {
                        Button {
                            value = convert(value, unit.1, k.units[i].1)
                            from = i
                            Haptic.tap()
                        } label: {
                            HStack {
                                Text(Fmt.smart(convert(value, unit.1, k.units[i].1))).font(.title3.weight(.semibold).monospacedDigit())
                                    .foregroundStyle(.primary)
                                Spacer()
                                Text(k.units[i].0).font(.subheadline.weight(.semibold)).foregroundStyle(look.accent.color)
                            }
                            .contentShape(Rectangle())
                        }
                        .buttonStyle(.plain)
                        Divider()
                    }
                }
                Text("Tap one to convert from it.").font(.caption).foregroundStyle(.secondary)
            }
        }
        .onChange(of: kind) { _, _ in from = 0 }
    }

    private func convert(_ v: Double, _ a: Dimension, _ b: Dimension) -> Double {
        Measurement(value: v, unit: a).converted(to: b).value
    }
}

struct TipTool: View {
    @AppStorage("tools.tip.bill") private var bill: Double = 0
    @AppStorage("tools.tip.pct") private var pct: Double = 10
    @AppStorage("tools.tip.people") private var people: Double = 2
    @AppStorage("tools.tip.round") private var roundUp = true
    @ObservedObject private var look = Look.shared

    var body: some View {
        let n = max(1, Int(people))
        let tip = bill * pct / 100
        let total = bill + tip
        let each = roundUp ? (total / Double(n)).rounded(.up) : total / Double(n)
        let over = each * Double(n) - total
        let sum = "Total ₹\(Fmt.n(total, 2)) with ₹\(Fmt.n(tip, 2)) tip"
        let extra = roundUp && over > 0.001 ? " · ₹\(Fmt.n(over, 2)) over, from rounding" : ""
        ToolPage(title: "Split the bill") {
            ToolCard(title: "The bill") {
                NumField(label: "Amount", value: $bill, unit: "₹")
                Divider()
                Text("Tip").font(.subheadline).foregroundStyle(.secondary)
                ChipPicker(items: [0.0, 5, 10, 15, 20], pick: $pct) { "\(Int($0))%" }
                Stepper("\(n) \(n == 1 ? "person" : "people")", value: $people, in: 1...50, step: 1)
                Toggle("Round each share up", isOn: $roundUp)
            }
            ToolCard(title: "Each pays") {
                BigValue(value: "₹" + Fmt.n(each, roundUp ? 0 : 2), caption: sum + extra)
                HStack(spacing: 6) {
                    ForEach(0..<min(n, 12), id: \.self) { _ in
                        Image(systemName: "person.fill").foregroundStyle(look.accent.color)
                    }
                    if n > 12 { Text("+\(n - 12)").font(.caption.weight(.semibold)).foregroundStyle(.secondary) }
                }
            }
        }
    }
}

struct PercentTool: View {
    @State private var a: Double = 18
    @State private var b: Double = 2500
    @State private var c: Double = 450
    @State private var d: Double = 1800
    @State private var x: Double = 1200
    @State private var y: Double = 1500
    @State private var price: Double = 2999
    @State private var off: Double = 30

    var body: some View {
        ToolPage(title: "Percent") {
            ToolCard(title: "Percent of") {
                NumField(label: "Percent", value: $a, unit: "%")
                Divider()
                NumField(label: "Of", value: $b)
                answer(Fmt.smart(a * b / 100))
            }
            ToolCard(title: "What percent") {
                NumField(label: "Part", value: $c)
                Divider()
                NumField(label: "Of the whole", value: $d)
                answer(d != 0 ? Fmt.smart(c / d * 100) + "%" : "–")
            }
            ToolCard(title: "Change") {
                NumField(label: "From", value: $x)
                Divider()
                NumField(label: "To", value: $y)
                answer(changeText, note: changeNote)
            }
            ToolCard(title: "Discount") {
                NumField(label: "Price", value: $price, unit: "₹")
                Divider()
                NumField(label: "Off", value: $off, unit: "%")
                answer("₹" + Fmt.n(price * (1 - off / 100), 2), note: "You save ₹\(Fmt.n(price * off / 100, 2))")
            }
        }
    }

    private var changeText: String {
        guard x != 0 else { return "–" }
        let pct = (y - x) / abs(x) * 100
        return (pct >= 0 ? "+" : "") + Fmt.smart(pct) + "%"
    }

    private var changeNote: String {
        guard x != 0 else { return "" }
        return (y >= x ? "Up by " : "Down by ") + Fmt.smart(abs(y - x))
    }

    private func answer(_ v: String, note: String = "") -> some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(v).font(.system(size: 30, weight: .light, design: .rounded)).monospacedDigit()
                .lineLimit(1).minimumScaleFactor(0.5)
            if !note.isEmpty { Text(note).font(.footnote).foregroundStyle(.secondary) }
        }
        .padding(.top, 2)
    }
}

struct EMITool: View {
    @AppStorage("tools.emi.p") private var principal: Double = 1_000_000
    @AppStorage("tools.emi.rate") private var rate: Double = 9
    @AppStorage("tools.emi.years") private var years: Double = 5
    @ObservedObject private var look = Look.shared

    private var n: Int { Int(max(1, min(600, (years * 12).rounded()))) }
    private var r: Double { rate / 1200 }
    private var emi: Double {
        guard principal > 0 else { return 0 }
        if r <= 0 { return principal / Double(n) }
        let g = pow(1 + r, Double(n))
        let e = principal * r * g / (g - 1)
        return e.isFinite ? e : 0
    }

    private struct Year: Identifiable {
        let id: Int
        let paid: Double
        let interest: Double
        let left: Double
    }

    private var schedule: [Year] {
        var bal = principal, out: [Year] = [], paid = 0.0, interest = 0.0
        for m in 1...n {
            let i = bal * r
            let p = min(bal, emi - i)
            bal = max(0, bal - p)
            paid += p
            interest += i
            if m % 12 == 0 || m == n {
                out.append(Year(id: (m + 11) / 12, paid: paid, interest: interest, left: bal))
                paid = 0
                interest = 0
            }
        }
        return out
    }

    var body: some View {
        let e = emi
        let total = e * Double(n)
        let interest = max(0, total - principal)
        let share = total > 0 && total.isFinite && principal.isFinite ? Int((min(1, principal / total) * 100).rounded()) : 0
        ToolPage(title: "Loan EMI") {
            ToolCard(title: "The loan") {
                NumField(label: "Amount", value: $principal, unit: "₹")
                Divider()
                NumField(label: "Interest a year", value: $rate, unit: "%")
                Divider()
                NumField(label: "Years", value: $years)
            }
            ToolCard(title: "Each month") {
                BigValue(value: "₹" + Fmt.n(e), caption: "\(n) payments · ₹\(Fmt.n(total)) in all, ₹\(Fmt.n(interest)) of it interest")
                MacroDots(parts: [principal, interest], acc: look.accent.color).frame(height: 10)
                HStack(spacing: 16) {
                    key(1.0, "Loan \(share)%")
                    key(0.55, "Interest \(total > 0 ? 100 - share : 0)%")
                }
            }
            if principal > 0 {
                ToolCard(title: "Year by year") {
                    ForEach(schedule) { y in
                        HStack(spacing: 10) {
                            Text("Y\(y.id)").font(.system(size: 13, weight: .semibold)).monospacedDigit().frame(width: 34, alignment: .leading)
                            DotBar(value: principal > 0 ? y.left / principal : 0, count: 14, lit: look.accent.color).frame(height: 6)
                            Text("₹" + Fmt.n(y.left)).font(.caption.monospacedDigit()).frame(width: 96, alignment: .trailing)
                        }
                    }
                    Text("The dots are what's still owed at each year's end.").font(.caption).foregroundStyle(.secondary)
                }
            }
        }
    }

    private func key(_ shade: Double, _ text: String) -> some View {
        HStack(spacing: 6) {
            Circle().fill(look.accent.color.opacity(shade)).frame(width: 9, height: 9)
            Text(text).font(.caption.weight(.semibold)).foregroundStyle(.secondary)
        }
    }
}

struct GSTTool: View {
    @AppStorage("tools.gst.amount") private var amount: Double = 1000
    @AppStorage("tools.gst.rate") private var rate: Double = 18
    @AppStorage("tools.gst.add") private var adding = true

    var body: some View {
        let base = adding ? amount : amount / (1 + rate / 100)
        let tax = base * rate / 100
        ToolPage(title: "GST") {
            ToolCard {
                Picker("Mode", selection: $adding) {
                    Text("Add GST").tag(true)
                    Text("Take GST out").tag(false)
                }
                .pickerStyle(.segmented)
                NumField(label: adding ? "Price before GST" : "Price with GST", value: $amount, unit: "₹")
                Text("Rate").font(.subheadline).foregroundStyle(.secondary)
                ChipPicker(items: [5.0, 18, 40, 3, 0.25, 12, 28], pick: $rate) { "\(Fmt.n($0, 2))%" }
            }
            ToolCard(title: adding ? "With GST" : "Before GST") {
                BigValue(value: "₹" + Fmt.n(adding ? base + tax : base, 2))
                row("Price before GST", base)
                row("GST at \(Fmt.n(rate, 2))%", tax)
                row("CGST, half", tax / 2)
                row("SGST, half", tax / 2)
                Text("Within a state it splits into CGST and SGST; between states it's all IGST. Since September 2025 most rates are 5% or 18%, and 40% for luxury goods.")
                    .font(.caption).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
        }
    }

    private func row(_ name: String, _ v: Double) -> some View {
        HStack {
            Text(name).font(.subheadline)
            Spacer()
            Text("₹" + Fmt.n(v, 2)).font(.subheadline.weight(.semibold).monospacedDigit())
        }
    }
}

struct DieFace: View {
    let value: Int
    let acc: Color

    private static let pips: [Int: Set<Int>] = [1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8]]

    var body: some View {
        let on = Self.pips[value] ?? []
        VStack(spacing: 6) {
            ForEach(0..<3, id: \.self) { r in
                HStack(spacing: 6) {
                    ForEach(0..<3, id: \.self) { c in
                        Circle().fill(on.contains(r * 3 + c) ? acc : Color.clear).frame(width: 12, height: 12)
                    }
                }
            }
        }
        .padding(12)
        .background(RoundedRectangle(cornerRadius: Skin.r(16), style: .continuous).fill(Color(uiColor: .tertiarySystemFill)))
        .accessibilityLabel("\(value)")
    }
}

struct RandomTool: View {
    @AppStorage("tools.random.mode") private var mode = 0
    @AppStorage("tools.random.dice") private var dice = 2
    @AppStorage("tools.random.lo") private var lo: Double = 1
    @AppStorage("tools.random.hi") private var hi: Double = 100
    @AppStorage("tools.random.list") private var list = "Chest\nBack\nLegs\nShoulders"
    @State private var faces: [Int] = [3, 5]
    @State private var coin = ""
    @State private var flips: [Bool] = []
    @State private var number: Int?
    @State private var picked = ""
    @State private var spin = 0.0
    @ObservedObject private var look = Look.shared

    var body: some View {
        ToolPage(title: "Random") {
            ToolCard {
                Picker("What", selection: $mode) {
                    Text("Dice").tag(0)
                    Text("Coin").tag(1)
                    Text("Number").tag(2)
                    Text("Pick").tag(3)
                }
                .pickerStyle(.segmented)
                switch mode {
                case 0: diceView
                case 1: coinView
                case 2: numberView
                default: pickView
                }
            }
        }
    }

    @ViewBuilder private var diceView: some View {
        ChipPicker(items: [1, 2, 3, 4], pick: $dice) { $0 == 1 ? "1 die" : "\($0) dice" }
        HStack(spacing: 12) {
            ForEach(0..<faces.count, id: \.self) { i in DieFace(value: faces[i], acc: look.accent.color) }
        }
        .rotationEffect(.degrees(spin))
        .frame(maxWidth: .infinity)
        .padding(.vertical, 10)
        if faces.count > 1 { Text("Total \(faces.reduce(0, +))").font(.headline).frame(maxWidth: .infinity) }
        WideButton(title: "Roll", icon: "dice") {
            withAnimation(.spring(response: 0.35, dampingFraction: 0.55)) {
                faces = (0..<max(1, min(4, dice))).map { _ in Int.random(in: 1...6) }
                spin = spin == 0 ? 8 : 0
            }
            Haptic.bump()
        }
        .onAppear { if faces.count != dice { faces = Array(repeating: 1, count: max(1, min(4, dice))) } }
        .onChange(of: dice) { _, n in faces = Array(repeating: 1, count: max(1, min(4, n))) }
    }

    @ViewBuilder private var coinView: some View {
        Text(coin.isEmpty ? "Flip it" : coin)
            .font(.system(size: 40, weight: .semibold, design: .rounded))
            .frame(width: 160, height: 160)
            .background(Circle().fill(look.accent.color.opacity(coin.isEmpty ? 0.1 : 0.25)))
            .rotation3DEffect(.degrees(spin * 45), axis: (x: 0, y: 1, z: 0))
            .frame(maxWidth: .infinity)
            .padding(.vertical, 8)
        if !flips.isEmpty {
            HStack(spacing: 5) {
                ForEach(0..<flips.count, id: \.self) { i in
                    Circle().fill(flips[i] ? look.accent.color : Color.primary.opacity(0.25)).frame(width: 9, height: 9)
                }
            }
            .frame(maxWidth: .infinity)
            let heads = flips.filter { $0 }.count
            Text("Heads \(heads) · tails \(flips.count - heads)")
                .font(.footnote).foregroundStyle(.secondary).frame(maxWidth: .infinity)
        }
        WideButton(title: "Flip", icon: "arrow.triangle.2.circlepath") {
            let h = Bool.random()
            withAnimation(.easeInOut(duration: 0.45)) {
                coin = h ? "Heads" : "Tails"
                spin = spin == 0 ? 8 : 0
            }
            flips = Array((flips + [h]).suffix(20))
            Haptic.bump()
        }
    }

    @ViewBuilder private var numberView: some View {
        NumField(label: "From", value: $lo)
        Divider()
        NumField(label: "To", value: $hi)
        let shown = number.map { "\($0)" } ?? "-"
        let dot = min(6, 29 / CGFloat(max(1, shown.count)))
        DotDigits(text: shown, dot: dot, gap: dot * 0.43)
            .frame(maxWidth: .infinity)
            .padding(.vertical, 12)
        WideButton(title: "Pick a number", icon: "number") {
            let a = Int(max(-1_000_000_000, min(1_000_000_000, min(lo, hi))))
            let b = Int(max(-1_000_000_000, min(1_000_000_000, max(lo, hi))))
            number = Int.random(in: a...max(a, b))
            Haptic.bump()
        }
    }

    @ViewBuilder private var pickView: some View {
        TextEditor(text: $list)
            .frame(minHeight: 120)
            .scrollContentBackground(.hidden)
            .padding(8)
            .background(RoundedRectangle(cornerRadius: Skin.r(12), style: .continuous).fill(Color(uiColor: .tertiarySystemFill)))
        Text("One choice a line.").font(.caption).foregroundStyle(.secondary)
        if !picked.isEmpty {
            Text(picked).font(.system(size: 30, weight: .semibold, design: .rounded)).foregroundStyle(look.accent.color)
                .frame(maxWidth: .infinity).padding(.vertical, 6)
        }
        WideButton(title: "Pick one", icon: "sparkles") {
            let choices = list.split(separator: "\n").map { $0.trimmingCharacters(in: .whitespaces) }.filter { !$0.isEmpty }
            withAnimation(.spring(response: 0.3, dampingFraction: 0.6)) { picked = choices.randomElement() ?? "" }
            Haptic.bump()
        }
    }
}

struct TallyItem: Codable, Identifiable, Equatable {
    var id = UUID()
    var name: String
    var n: Int
}

enum TallyStore {
    static func load() -> [TallyItem] {
        guard let d = UserDefaults.standard.data(forKey: "tools.tally"),
              let v = try? JSONDecoder().decode([TallyItem].self, from: d) else { return [] }
        return v
    }

    static func save(_ v: [TallyItem]) {
        if let d = try? JSONEncoder().encode(v) { UserDefaults.standard.set(d, forKey: "tools.tally") }
    }
}

struct TallyTool: View {
    @State private var items: [TallyItem] = TallyStore.load()
    @ObservedObject private var look = Look.shared

    var body: some View {
        ToolPage(title: "Tally") {
            ForEach(items) { it in
                ToolCard {
                    HStack {
                        TextField("Name", text: name(it.id)).font(.headline)
                        Menu {
                            Button("Reset to 0", systemImage: "arrow.counterclockwise") { set(it.id, 0) }
                            Button("Delete", systemImage: "trash", role: .destructive) { remove(it.id) }
                        } label: {
                            Image(systemName: "ellipsis.circle").font(.title3).foregroundStyle(.secondary)
                        }
                    }
                    HStack(spacing: 14) {
                        Button {
                            set(it.id, max(0, it.n - 1))
                        } label: {
                            Image(systemName: "minus").font(.title2.weight(.semibold)).foregroundStyle(.primary)
                                .frame(width: 56, height: 56)
                                .background(Circle().fill(Color(uiColor: .tertiarySystemFill)))
                        }
                        .buttonStyle(ToolPress())
                        DotDigits(text: "\(it.n)", dot: 5, gap: 2.2).frame(maxWidth: .infinity)
                        Button {
                            set(it.id, it.n + 1)
                        } label: {
                            Image(systemName: "plus").font(.title.weight(.semibold)).foregroundStyle(.white)
                                .frame(width: 72, height: 72)
                                .background(Circle().fill(look.accent.color))
                        }
                        .buttonStyle(ToolPress())
                    }
                }
                .contextMenu {
                    Button("Reset to 0", systemImage: "arrow.counterclockwise") { set(it.id, 0) }
                    Button("Delete", systemImage: "trash", role: .destructive) { remove(it.id) }
                }
            }
            WideButton(title: "Add a counter", icon: "plus", quiet: true) {
                items.append(TallyItem(name: "Counter \(items.count + 1)", n: 0))
            }
            ToolFootnote(text: "Reps, laps, glasses, people at the door: counters stay until you reset them.")
        }
        .onAppear { if items.isEmpty { items = [TallyItem(name: "Count", n: 0)] } }
        .onChange(of: items) { _, v in TallyStore.save(v) }
    }

    private func name(_ id: UUID) -> Binding<String> {
        Binding(get: { items.first { $0.id == id }?.name ?? "" },
                set: { v in if let i = items.firstIndex(where: { $0.id == id }) { items[i].name = v } })
    }

    private func set(_ id: UUID, _ n: Int) {
        if let i = items.firstIndex(where: { $0.id == id }) { items[i].n = n }
        Haptic.tap()
    }

    private func remove(_ id: UUID) {
        withAnimation { items.removeAll { $0.id == id } }
    }
}

struct QuickNote: Codable, Identifiable, Equatable {
    var id = UUID()
    var text: String
    var at: Date
}

enum NotesStore {
    static func load() -> [QuickNote] {
        guard let d = UserDefaults.standard.data(forKey: "tools.notes"),
              let v = try? JSONDecoder().decode([QuickNote].self, from: d) else { return [] }
        return v
    }

    static func save(_ v: [QuickNote]) {
        if let d = try? JSONEncoder().encode(v) { UserDefaults.standard.set(d, forKey: "tools.notes") }
    }
}

struct NoteRef: Identifiable {
    let id: UUID
}

struct NotesTool: View {
    @State private var notes: [QuickNote] = NotesStore.load()
    @State private var open: NoteRef?
    @State private var q = ""
    @ObservedObject private var look = Look.shared

    private static let when: DateFormatter = {
        let f = DateFormatter()
        f.dateStyle = .medium
        f.timeStyle = .short
        f.doesRelativeDateFormatting = true
        return f
    }()

    private var shown: [QuickNote] {
        let t = q.trimmingCharacters(in: .whitespaces).lowercased()
        let all = notes.sorted { $0.at > $1.at }
        return t.isEmpty ? all : all.filter { $0.text.lowercased().contains(t) }
    }

    var body: some View {
        ToolPage(title: "Notes") {
            WideButton(title: "New note", icon: "square.and.pencil") {
                let n = QuickNote(text: "", at: Date())
                notes.append(n)
                open = NoteRef(id: n.id)
            }
            if notes.count > 4 || !q.isEmpty {
                TextField("Search notes", text: $q)
                    .padding(12)
                    .paperCard(14)
            }
            ForEach(shown) { n in
                Button {
                    open = NoteRef(id: n.id)
                } label: {
                    VStack(alignment: .leading, spacing: 4) {
                        Text(title(n.text)).font(.headline).foregroundStyle(.primary).lineLimit(1)
                        if !rest(n.text).isEmpty {
                            Text(rest(n.text)).font(.subheadline).foregroundStyle(.secondary).lineLimit(3).multilineTextAlignment(.leading)
                        }
                        Text(Self.when.string(from: n.at)).font(.caption).foregroundStyle(.tertiary)
                    }
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .padding(16)
                    .paperCard()
                }
                .buttonStyle(ToolPress())
                .contextMenu {
                    ShareLink(item: n.text)
                    Button("Delete", systemImage: "trash", role: .destructive) { delete(n.id) }
                }
            }
            if notes.isEmpty {
                ToolFootnote(text: "Notes stay on this phone, even with no signal. Press and hold one to share or delete it.")
            }
        }
        .sheet(item: $open, onDismiss: tidy) { ref in
            NoteEditor(text: text(ref.id)) {
                delete(ref.id)
                open = nil
            }
        }
        .onChange(of: notes) { _, v in NotesStore.save(v) }
    }

    private func title(_ t: String) -> String {
        let first = t.split(separator: "\n", maxSplits: 1, omittingEmptySubsequences: true).first.map(String.init) ?? ""
        return first.isEmpty ? "Empty note" : first
    }

    private func rest(_ t: String) -> String {
        let parts = t.split(separator: "\n", maxSplits: 1, omittingEmptySubsequences: true)
        return parts.count > 1 ? String(parts[1]) : ""
    }

    private func text(_ id: UUID) -> Binding<String> {
        Binding(get: { notes.first { $0.id == id }?.text ?? "" },
                set: { v in
                    if let i = notes.firstIndex(where: { $0.id == id }) {
                        notes[i].text = v
                        notes[i].at = Date()
                    }
                })
    }

    private func delete(_ id: UUID) {
        notes.removeAll { $0.id == id }
    }

    private func tidy() {
        notes.removeAll { $0.text.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty }
    }
}

struct NoteEditor: View {
    @Binding var text: String
    let onDelete: () -> Void
    @Environment(\.dismiss) private var dismiss
    @FocusState private var focused: Bool

    var body: some View {
        NavigationStack {
            TextEditor(text: $text)
                .focused($focused)
                .padding(.horizontal, 12)
                .navigationTitle("Note").v2Bar()
                .navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItem(placement: .confirmationAction) { Button("Done") { dismiss() } }
                    ToolbarItem(placement: .topBarLeading) {
                        Menu {
                            ShareLink(item: text)
                            Button("Delete", systemImage: "trash", role: .destructive) { onDelete() }
                        } label: {
                            Image(systemName: "ellipsis.circle")
                        }
                    }
                }
                .onAppear { if text.isEmpty { focused = true } }
        }
    }
}
