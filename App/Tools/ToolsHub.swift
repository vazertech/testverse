import CoreLocation
import SwiftUI
import UserNotifications

struct ToolInfo: Identifiable, Hashable {
    let id: String
    let name: String
    let icon: String
    let group: String
    let blurb: String
    var online = false
}

enum ToolList {
    static let groups = ["Essentials", "Gym & body", "Calculators", "Handy", "Look up", "Extras"]
    static let all: [ToolInfo] = [
        ToolInfo(id: "countdown", name: "Timer", icon: "hourglass", group: "Essentials", blurb: "Count down, notice at the end"),
        ToolInfo(id: "rest", name: "Rest timer", icon: "timer", group: "Essentials", blurb: "Between sets, with a buzz"),
        ToolInfo(id: "water", name: "Water", icon: "drop", group: "Essentials", blurb: "Glasses today, logged in Moo"),
        ToolInfo(id: "sleep", name: "Sleep", icon: "moon.zzz", group: "Essentials", blurb: "Last night in moons, logged in Moo"),
        ToolInfo(id: "bmi", name: "BMI & body fat", icon: "figure.stand", group: "Essentials", blurb: "And a healthy weight range"),
        ToolInfo(id: "money", name: "Money", icon: "banknote", group: "Essentials", blurb: "Spending, budget, bank SMS"),
        ToolInfo(id: "here", name: "My location", icon: "mappin.and.ellipse", group: "Essentials", blurb: "Share it, add it to today"),
        ToolInfo(id: "weather", name: "Weather", icon: "cloud.sun", group: "Essentials", blurb: "Now, by hour, 7 days, air", online: true),
        ToolInfo(id: "qr", name: "QR & barcodes", icon: "qrcode.viewfinder", group: "Essentials", blurb: "Scan one, or make one"),
        ToolInfo(id: "focus", name: "Focus", icon: "brain.head.profile", group: "Essentials", blurb: "25 minutes on, 5 off"),
        ToolInfo(id: "units", name: "Units", icon: "ruler", group: "Essentials", blurb: "Length, weight, heat and more"),

        ToolInfo(id: "interval", name: "Intervals", icon: "bolt.heart", group: "Gym & body", blurb: "Tabata, EMOM, your own"),
        ToolInfo(id: "stopwatch", name: "Stopwatch", icon: "stopwatch", group: "Gym & body", blurb: "Laps, best and worst"),
        ToolInfo(id: "onerm", name: "One-rep max", icon: "figure.strengthtraining.traditional", group: "Gym & body", blurb: "From any set, with a % table"),
        ToolInfo(id: "plates", name: "Plates", icon: "circle.grid.cross", group: "Gym & body", blurb: "What to load on each side"),
        ToolInfo(id: "warmup", name: "Warm-up", icon: "flame", group: "Gym & body", blurb: "Sets up to your working weight"),
        ToolInfo(id: "calories", name: "Calories", icon: "fork.knife", group: "Gym & body", blurb: "Daily energy and macros"),
        ToolInfo(id: "breathe", name: "Breathe", icon: "wind", group: "Gym & body", blurb: "Box and 4-7-8 breathing"),
        ToolInfo(id: "pace", name: "Run pace", icon: "figure.run", group: "Gym & body", blurb: "Pace, speed and splits"),

        ToolInfo(id: "tip", name: "Split the bill", icon: "person.2", group: "Calculators", blurb: "Tip and each one's share"),
        ToolInfo(id: "emi", name: "Loan EMI", icon: "indianrupeesign.circle", group: "Calculators", blurb: "Monthly payment and interest"),
        ToolInfo(id: "gst", name: "GST", icon: "doc.text", group: "Calculators", blurb: "Add or take out GST"),
        ToolInfo(id: "percent", name: "Percent", icon: "percent", group: "Calculators", blurb: "Of, what %, change"),
        ToolInfo(id: "currency", name: "Currency", icon: "dollarsign.arrow.circlepath", group: "Calculators", blurb: "Today's rates, kept offline", online: true),

        ToolInfo(id: "notes", name: "Notes", icon: "note.text", group: "Handy", blurb: "Quick notes on the phone"),
        ToolInfo(id: "torch", name: "Torch", icon: "flashlight.on.fill", group: "Handy", blurb: "With brightness"),
        ToolInfo(id: "world", name: "World clock", icon: "globe", group: "Handy", blurb: "Your cities at a glance"),
        ToolInfo(id: "dates", name: "Dates", icon: "calendar", group: "Handy", blurb: "Days between, add days, age"),
        ToolInfo(id: "sun", name: "Sun", icon: "sun.horizon", group: "Handy", blurb: "Sunrise, sunset, golden hour"),
        ToolInfo(id: "nearby", name: "Nearby", icon: "map", group: "Handy", blurb: "Gyms, food, ATMs: Apple or Google Maps", online: true),
        ToolInfo(id: "compass", name: "Compass", icon: "location.north.line", group: "Handy", blurb: "Heading and direction"),
        ToolInfo(id: "speed", name: "Speed", icon: "speedometer", group: "Handy", blurb: "Speed, altitude, pressure"),

        ToolInfo(id: "words", name: "Look up", icon: "character.book.closed", group: "Look up", blurb: "Meaning, then Wikipedia", online: true),
        ToolInfo(id: "food", name: "Food facts", icon: "barcode.viewfinder", group: "Look up", blurb: "Scan a pack: kcal, protein", online: true),
        ToolInfo(id: "ifsc", name: "IFSC", icon: "building.columns", group: "Look up", blurb: "Bank branch from its code", online: true),
        ToolInfo(id: "pin", name: "PIN code", icon: "envelope", group: "Look up", blurb: "Post offices for a PIN", online: true),

        ToolInfo(id: "random", name: "Dice & coin", icon: "dice", group: "Extras", blurb: "Dice, coin, number, pick one"),
        ToolInfo(id: "tally", name: "Tally", icon: "plusminus", group: "Extras", blurb: "Counters that stay"),
        ToolInfo(id: "sound", name: "Sound meter", icon: "waveform", group: "Extras", blurb: "How loud it is"),
        ToolInfo(id: "level", name: "Level", icon: "level", group: "Extras", blurb: "Flat or straight")
    ]
    static func info(_ id: String) -> ToolInfo? { all.first { $0.id == id } }
}

struct ToolsHub: View {
    @State private var path: [String]
    @State private var direct: String?
    @State private var query = ""
    @AppStorage("tools.recent") private var recentRaw = ""
    @State private var pinned: [String] = UserDefaults.standard.stringArray(forKey: "tools.pinned") ?? []
    @ObservedObject private var look = Look.shared
    @ObservedObject private var bar = TabState.shared
    @Environment(\.dismiss) private var dismiss
    @Environment(\.dynamicTypeSize) private var typeSize

    init(start: String?) {
        let first = start.flatMap { ToolList.info($0) == nil ? nil : $0 }
        _direct = State(initialValue: first)
        _path = State(initialValue: [])
    }

    private var acc: Color { look.accent.color }
    private var recent: [ToolInfo] { recentRaw.split(separator: ",").compactMap { ToolList.info(String($0)) } }
    private var found: [ToolInfo] {
        let q = query.trimmingCharacters(in: .whitespaces).lowercased()
        guard !q.isEmpty else { return ToolList.all }
        return ToolList.all.filter { ($0.name + " " + $0.blurb + " " + $0.group + ($0.online ? " online" : "")).lowercased().contains(q) }
    }
    private var pinnedTools: [ToolInfo] {
        let shown: [ToolInfo] = found
        return pinned.compactMap { ToolList.info($0) }.filter { shown.contains($0) }
    }
    private var columns: [GridItem] {
        Array(repeating: GridItem(.flexible(), spacing: PageKit.inner), count: typeSize.isAccessibilitySize ? 2 : 3)
    }

    var body: some View {
        NavigationStack(path: $path) {
            root
            .navigationDestination(for: String.self) { id in
                ToolScreen(id: id).onAppear { remember(id) }
            }
        }
        .tint(acc)
        .onAppear { bar.tool = nil }
        .onChange(of: bar.tool) { _, t in
            guard let t else { return }
            if ToolList.info(t) != nil && path.last != t { path.append(t) }
            bar.tool = nil
        }
    }

    @ViewBuilder private var root: some View {
        if let direct {
            ToolScreen(id: direct)
                .onAppear { remember(direct) }
                .toolbar {
                    ToolbarItem(placement: .topBarLeading) {
                        Button { dismiss() } label: { Image(systemName: "chevron.left").fontWeight(.semibold) }
                            .accessibilityLabel("Back")
                    }
                }
        } else {
            list
        }
    }

    private var list: some View {
            ScrollView {
                VStack(alignment: .leading, spacing: PageKit.gap) {
                    head
                    if query.isEmpty && !recent.isEmpty { recentRow }
                    if !pinnedTools.isEmpty { pinnedSection }
                    ForEach(ToolList.groups, id: \.self) { g in
                        let list = found.filter { $0.group == g }
                        if !list.isEmpty { section(g, list) }
                    }
                    if found.isEmpty {
                        Text("No tool called that.").foregroundStyle(.secondary).frame(maxWidth: .infinity).padding(.top, 30)
                    }
                }
                .padding(.horizontal, 16)
                .padding(.bottom, 30)
            }
            .background(Paper.page)
            .navigationTitle("Tools").v2Bar()
            .navigationBarTitleDisplayMode(.inline)
            .searchable(text: $query, placement: .navigationBarDrawer(displayMode: .automatic), prompt: "Find a tool")
            .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Done") { dismiss() } } }
    }

    private var head: some View {
        HStack(alignment: .center, spacing: 14) {
            Art(kind: .toolbox, tint: acc).frame(width: 60, height: 60)
            VStack(alignment: .leading, spacing: 4) {
                HStack(alignment: .firstTextBaseline, spacing: 8) {
                    Text("\(ToolList.all.count)").font(.system(size: 34, weight: .semibold)).monospacedDigit()
                    Text("tools on this phone").font(.title3.weight(.semibold)).lineLimit(1).minimumScaleFactor(0.7)
                }
                .accessibilityElement(children: .combine)
                Text("All work with no internet and without her PC, but the ones marked \(Image(systemName: "wifi")), and those keep their last answer. Hold a tile to pin it to the top.")
                    .font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            Spacer(minLength: 0)
        }
        .padding(.top, 8)
    }

    private var recentRow: some View {
        PageSection("Recent", icon: "clock.arrow.circlepath") {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 8) {
                    ForEach(recent) { t in
                        NavigationLink(value: t.id) {
                            Label(t.name, systemImage: t.icon).font(.subheadline.weight(.semibold))
                                .padding(.horizontal, 14).padding(.vertical, 9)
                                .paperChip()
                        }
                        .buttonStyle(.plain)
                        .contextMenu { pinButton(t.id) }
                    }
                }
                .padding(.vertical, 1)
            }
        }
    }

    private var pinnedSection: some View {
        let list: [ToolInfo] = pinnedTools
        return PageSection("Pinned", icon: "pin.fill", note: Self.countNote(list.count)) {
            LazyVGrid(columns: columns, spacing: PageKit.inner) {
                ForEach(list) { tile($0) }
            }
        }
    }

    private func section(_ g: String, _ list: [ToolInfo]) -> some View {
        PageSection(g, icon: Self.groupIcon(g), note: Self.countNote(list.count)) {
            LazyVGrid(columns: columns, spacing: PageKit.inner) {
                ForEach(list) { tile($0) }
            }
        }
    }

    private static func countNote(_ n: Int) -> String { n == 1 ? "1 tool" : "\(n) tools" }

    private static func groupIcon(_ g: String) -> String {
        switch g {
        case "Essentials": return "star"
        case "Gym & body": return "dumbbell"
        case "Calculators": return "plus.forwardslash.minus"
        case "Handy": return "wrench.and.screwdriver"
        case "Look up": return "magnifyingglass"
        case "Extras": return "sparkles"
        default: return "square.grid.2x2"
        }
    }

    private func tile(_ t: ToolInfo) -> some View {
        let isPinned: Bool = pinned.contains(t.id)
        let live: String? = ToolLive.value(t.id)
        return NavigationLink(value: t.id) {
            VStack(alignment: .leading, spacing: 8) {
                HStack(alignment: .top, spacing: 4) {
                    Image(systemName: t.icon).font(.system(size: 15, weight: .semibold)).foregroundStyle(acc)
                        .frame(width: 34, height: 34)
                        .background(RoundedRectangle(cornerRadius: Skin.r(10), style: .continuous).fill(acc.opacity(0.14)))
                    Spacer(minLength: 2)
                    VStack(alignment: .trailing, spacing: 4) {
                        if let live {
                            Text(live).font(.caption2.weight(.semibold)).monospacedDigit().foregroundStyle(.secondary)
                                .lineLimit(1).minimumScaleFactor(0.7)
                        }
                        HStack(spacing: 4) {
                            if isPinned {
                                Image(systemName: "pin.fill").font(.system(size: 9, weight: .semibold)).foregroundStyle(acc)
                            }
                            if t.online {
                                Image(systemName: "wifi").font(.system(size: 10, weight: .semibold)).foregroundStyle(.tertiary)
                            }
                        }
                    }
                }
                Text(t.name).font(.footnote.weight(.semibold)).foregroundStyle(.primary)
                    .lineLimit(2).multilineTextAlignment(.leading)
                    .fixedSize(horizontal: false, vertical: true)
            }
            .frame(maxWidth: .infinity, minHeight: 80, alignment: .topLeading)
            .padding(12)
            .paperCard(16)
            .contentShape(RoundedRectangle(cornerRadius: Skin.r(16), style: .continuous))
        }
        .buttonStyle(ToolPress())
        .accessibilityLabel(tileLabel(t, live: live, pinned: isPinned))
        .contextMenu { pinButton(t.id) }
    }

    private func tileLabel(_ t: ToolInfo, live: String?, pinned isPinned: Bool) -> String {
        var bits: [String] = [t.name, t.blurb]
        if let live { bits.append(live) }
        if t.online { bits.append("online") }
        if isPinned { bits.append("pinned") }
        return bits.joined(separator: ", ")
    }

    private func pinButton(_ id: String) -> some View {
        let isPinned: Bool = pinned.contains(id)
        return Button {
            togglePin(id)
        } label: {
            Label(isPinned ? "Unpin" : "Pin to top", systemImage: isPinned ? "pin.slash" : "pin")
        }
    }

    private func togglePin(_ id: String) {
        var list: [String] = pinned.filter { ToolList.info($0) != nil }
        if let i = list.firstIndex(of: id) { list.remove(at: i) } else { list.insert(id, at: 0) }
        UserDefaults.standard.set(list, forKey: "tools.pinned")
        Haptic.tap()
        withAnimation(.snappy(duration: 0.25)) { pinned = list }
    }

    private func remember(_ id: String) {
        var list = recentRaw.split(separator: ",").map(String.init).filter { $0 != id }
        list.insert(id, at: 0)
        recentRaw = list.prefix(6).joined(separator: ",")
    }
}

struct ToolPress: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label.scaleEffect(configuration.isPressed ? 0.97 : 1)
            .animation(.easeOut(duration: 0.15), value: configuration.isPressed)
    }
}

struct ToolScreen: View {
    let id: String

    var body: some View { make() }

    private func make() -> AnyView {
        switch id {
        case "rest": return AnyView(CountdownTool(key: "rest", title: "Rest timer", presets: [30, 45, 60, 90, 120, 180, 240], step: 15, start: 90,
                                                  done: "Rest's over", note: "Rest between sets. It buzzes when it's time, and a notice comes even with Moo closed."))
        case "interval": return AnyView(IntervalTool())
        case "stopwatch": return AnyView(StopwatchTool())
        case "onerm": return AnyView(OneRMTool())
        case "plates": return AnyView(PlatesTool())
        case "warmup": return AnyView(WarmupTool())
        case "bmi": return AnyView(BMITool())
        case "calories": return AnyView(CaloriesTool())
        case "water": return AnyView(WaterTool())
        case "sleep": return AnyView(SleepTool())
        case "breathe": return AnyView(BreatheTool())
        case "pace": return AnyView(PaceTool())
        case "countdown": return AnyView(CountdownTool(key: "countdown", title: "Timer", presets: [60, 180, 300, 600, 900, 1800, 2700, 3600], step: 60, start: 300,
                                                       done: "Time's up", note: "A notice comes at the end, even with Moo closed."))
        case "focus": return AnyView(FocusTool())
        case "world": return AnyView(WorldTool())
        case "dates": return AnyView(DatesTool())
        case "sun": return AnyView(SunTool())
        case "units": return AnyView(UnitsTool())
        case "tip": return AnyView(TipTool())
        case "percent": return AnyView(PercentTool())
        case "emi": return AnyView(EMITool())
        case "gst": return AnyView(GSTTool())
        case "random": return AnyView(RandomTool())
        case "tally": return AnyView(TallyTool())
        case "notes": return AnyView(NotesTool())
        case "torch": return AnyView(TorchTool())
        case "compass": return AnyView(CompassTool())
        case "level": return AnyView(LevelTool())
        case "sound": return AnyView(SoundTool())
        case "speed": return AnyView(SpeedTool())
        case "here": return AnyView(HereTool())
        case "money": return AnyView(MoneyTool())
        case "qr": return AnyView(QRTool())
        case "weather": return AnyView(WeatherTool())
        case "currency": return AnyView(CurrencyTool())
        case "nearby": return AnyView(NearbyTool())
        case "words": return AnyView(WordsTool())
        case "food": return AnyView(FoodTool())
        case "ifsc": return AnyView(IFSCTool())
        case "pin": return AnyView(PinTool())
        default: return AnyView(ToolPage(title: "Tools") { Text("No such tool.").foregroundStyle(.secondary) })
        }
    }
}

enum ToolLive {
    static func value(_ id: String) -> String? {
        let d = UserDefaults.standard
        switch id {
        case "water":
            let ml = d.integer(forKey: "tools.water.\(ToolDay.key())")
            return ml > 0 ? Fmt.n(Double(ml) / 1000, 2) + " L" : nil
        case "tally":
            let n = TallyStore.load().reduce(0) { $0 + $1.n }
            return n > 0 ? "\(n)" : nil
        case "notes":
            let n = NotesStore.load().count
            return n > 0 ? "\(n)" : nil
        case "weather":
            return d.string(forKey: "tools.live.weather")
        case "currency":
            return d.string(forKey: "tools.live.currency")
        case "money":
            return MoneyLive.value()
        case "focus":
            let n = d.integer(forKey: "tools.focus.\(ToolDay.key())")
            return n > 0 ? "\(n) done" : nil
        case "rest":
            let s = d.double(forKey: "tools.rest.len")
            return s > 0 ? Fmt.clock(s) : nil
        default:
            return nil
        }
    }
}

struct ToolPage<Content: View>: View {
    let title: String
    @ViewBuilder let content: () -> Content

    var body: some View {
        ScrollView {
            VStack(spacing: 14) { content() }
                .padding(.horizontal, 16)
                .padding(.top, 6)
                .padding(.bottom, 32)
        }
        .background(Paper.page)
        .navigationTitle(title).v2Bar()
        .navigationBarTitleDisplayMode(.inline)
        .scrollDismissesKeyboard(.interactively)
        .toolbar {
            ToolbarItemGroup(placement: .keyboard) {
                Spacer()
                Button("Done") { Keyboard.hide() }
            }
        }
    }
}

enum Paper {
    static let page = Color(uiColor: .systemBackground)
    static var card: Color { Skin.v2 ? Skin.soft : classicCard }
    static var line: Color { Skin.v2 ? .clear : classicLine }
    private static let classicCard = Color(uiColor: UIColor { t in
        t.userInterfaceStyle == .dark ? UIColor(red: 0.11, green: 0.11, blue: 0.118, alpha: 1) : UIColor.white
    })
    private static let classicLine = Color(uiColor: UIColor { t in
        t.userInterfaceStyle == .dark ? UIColor(white: 1, alpha: 0.10) : UIColor(red: 0.89, green: 0.89, blue: 0.91, alpha: 1)
    })
}

extension View {
    func paperCard(_ radius: CGFloat = 22) -> some View {
        background(RoundedRectangle(cornerRadius: Skin.r(radius), style: .continuous).fill(Paper.card))
            .overlay(RoundedRectangle(cornerRadius: Skin.r(radius), style: .continuous).strokeBorder(Paper.line, lineWidth: 1))
    }

    func paperChip() -> some View {
        background(Pill().fill(Paper.card))
            .overlay(Pill().strokeBorder(Paper.line, lineWidth: 1))
    }

    func paperList() -> some View {
        scrollContentBackground(.hidden).background(Paper.page)
    }
}

struct ToolCard<Content: View>: View {
    var title: String?
    @ViewBuilder let content: () -> Content

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            if let title { Text(title).font(.subheadline.weight(.semibold)).foregroundStyle(.secondary) }
            content()
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(16)
        .paperCard()
    }
}

struct ToolHeading: View {
    let text: String

    var body: some View {
        Text(text).font(.title3.weight(.semibold)).foregroundStyle(.primary)
            .frame(maxWidth: .infinity, alignment: .leading)
            .accessibilityAddTraits(.isHeader)
    }
}

struct BigValue: View {
    let value: String
    var unit: String = ""
    var caption: String = ""

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            HStack(alignment: .firstTextBaseline, spacing: 6) {
                Text(value).font(.system(size: 44, weight: .semibold)).monospacedDigit()
                    .lineLimit(1).minimumScaleFactor(0.5)
                if !unit.isEmpty {
                    Text(unit).font(.subheadline.weight(.semibold)).foregroundStyle(.secondary)
                }
            }
            if !caption.isEmpty { Text(caption).font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true) }
        }
    }
}

struct NumField: View {
    let label: String
    @Binding var value: Double
    var unit: String = ""
    @State private var text = ""
    @FocusState private var focused: Bool

    var body: some View {
        HStack(spacing: 8) {
            Text(label)
            Spacer(minLength: 8)
            TextField("0", text: $text)
                .keyboardType(.decimalPad)
                .multilineTextAlignment(.trailing)
                .focused($focused)
                .font(.body.monospacedDigit())
                .frame(maxWidth: 140)
            if !unit.isEmpty { Text(unit).foregroundStyle(.secondary) }
        }
        .padding(.vertical, 2)
        .onAppear { text = Fmt.field(value) }
        .onChange(of: text) { _, t in
            guard focused else { return }
            let clean = t.replacingOccurrences(of: ",", with: ".").trimmingCharacters(in: .whitespaces)
            if clean.isEmpty { value = 0 } else if let v = Double(clean), v.isFinite, abs(v) < 1e12 { value = v }
        }
        .onChange(of: value) { _, v in if !focused { text = Fmt.field(v) } }
    }
}

struct ChipPicker<T: Hashable>: View {
    let items: [T]
    @Binding var pick: T
    let label: (T) -> String

    var body: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                ForEach(items, id: \.self) { i in
                    Button { pick = i; Haptic.tap() } label: { ToolChip(text: label(i), on: i == pick) }
                        .buttonStyle(.plain)
                }
            }
            .padding(.vertical, 1)
        }
    }
}

struct WideButton: View {
    let title: String
    var icon: String?
    var quiet = false
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: 8) {
                if let icon { Image(systemName: icon) }
                Text(title)
            }
            .font(.headline)
            .frame(maxWidth: .infinity, minHeight: 50)
            .foregroundStyle(quiet ? Color.primary : Color.white)
            .background(Pill().fill(quiet ? Color(uiColor: .tertiarySystemFill) : Look.shared.accent.color))
        }
        .buttonStyle(ToolPress())
    }
}

struct DotMeter: View {
    let value: Double
    var count = 20

    var body: some View {
        DotBar(value: value, count: count, lit: Look.shared.accent.color).frame(height: 8)
    }
}

struct ToolChip: View {
    let text: String
    var on = false

    var body: some View {
        let acc = Look.shared.accent.color
        Text(text).font(.subheadline.weight(.semibold)).monospacedDigit().lineLimit(1)
            .padding(.horizontal, 14).padding(.vertical, 8)
            .background(Pill().fill(on ? acc.opacity(0.22) : Color(uiColor: .tertiarySystemFill)))
            .overlay(Pill().stroke(on ? acc : Color.clear, lineWidth: 1.5))
    }
}

struct ToolFootnote: View {
    let text: String

    var body: some View {
        Text(text).font(.footnote).foregroundStyle(.secondary)
            .fixedSize(horizontal: false, vertical: true)
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.horizontal, 4)
    }
}

struct DotColumns: View {
    let values: [Double]
    var labels: [String] = []
    var rows = 8
    var highlight: Int?

    var body: some View {
        let acc = Look.shared.accent.color
        HStack(alignment: .bottom, spacing: 0) {
            ForEach(0..<values.count, id: \.self) { i in
                VStack(spacing: 6) {
                    GeometryReader { g in
                        let v = values[i].isFinite ? min(1, max(0, values[i])) : 0
                        ZStack(alignment: .bottom) {
                            Pill().fill(Color.primary.opacity(0.07)).frame(width: 10)
                            if v > 0 {
                                Pill().fill(i == highlight ? acc : acc.opacity(0.5))
                                    .frame(width: 10, height: max(10, g.size.height * CGFloat(v)))
                            }
                        }
                        .frame(width: g.size.width, height: g.size.height, alignment: .bottom)
                    }
                    .frame(height: CGFloat(max(2, rows)) * 11)
                    if i < labels.count {
                        Text(labels[i]).font(.caption2.weight(.semibold))
                            .foregroundStyle(i == highlight ? acc : Color.secondary)
                    }
                }
                .frame(maxWidth: .infinity)
            }
        }
        .accessibilityHidden(true)
    }
}

struct ScaleDots: View {
    let value: Double
    let lo: Double
    let hi: Double
    var good: ClosedRange<Double>
    var marks: [Double] = []
    var count = 34

    var body: some View {
        let acc = Look.shared.accent.color
        let span = max(0.0001, hi - lo)
        Canvas { ctx, size in
            let y: CGFloat = 10, h: CGFloat = 8, pad: CGFloat = 10
            let w = max(1, size.width - pad * 2)
            let at: (Double) -> CGFloat = { v in pad + w * CGFloat((min(hi, max(lo, v)) - lo) / span) }
            ctx.fill(Path(roundedRect: CGRect(x: pad, y: y - h / 2, width: w, height: h), cornerRadius: h / 2),
                     with: .color(Color.primary.opacity(0.08)))
            let g0 = at(good.lowerBound), g1 = at(good.upperBound)
            if g1 > g0 {
                ctx.fill(Path(roundedRect: CGRect(x: g0, y: y - h / 2, width: g1 - g0, height: h), cornerRadius: h / 2),
                         with: .color(acc.opacity(0.35)))
            }
            if value > 0 {
                let x = at(value), r: CGFloat = 9, inner: CGFloat = 6
                ctx.fill(Path(ellipseIn: CGRect(x: x - r, y: y - r, width: r * 2, height: r * 2)), with: .color(Paper.card))
                ctx.fill(Path(ellipseIn: CGRect(x: x - inner, y: y - inner, width: inner * 2, height: inner * 2)), with: .color(acc))
            }
            for m in marks where m >= lo && m <= hi {
                ctx.draw(Text(Fmt.smart(m)).font(.caption2.weight(.semibold)).foregroundStyle(Color.secondary),
                         at: CGPoint(x: at(m), y: y + 21))
            }
        }
        .accessibilityHidden(true)
    }
}

enum Fmt {
    private static let f: NumberFormatter = {
        let f = NumberFormatter()
        f.numberStyle = .decimal
        f.usesGroupingSeparator = true
        f.locale = Locale(identifier: "en_IN")
        return f
    }()

    static func n(_ v: Double, _ digits: Int = 0) -> String {
        guard v.isFinite else { return "–" }
        f.maximumFractionDigits = digits
        f.minimumFractionDigits = 0
        return f.string(from: NSNumber(value: v)) ?? String(v)
    }

    static func field(_ v: Double) -> String {
        guard v != 0, v.isFinite else { return "" }
        if v == v.rounded(), abs(v) < 1e12 { return String(Int(v)) }
        if abs(v) >= 1, abs(v) < 1e12 {
            var s = String(format: "%.4f", v)
            while s.hasSuffix("0") { s.removeLast() }
            if s.hasSuffix(".") { s.removeLast() }
            return s
        }
        return String(format: "%.4g", v)
    }

    static func money(_ v: Double, _ symbol: String = "₹") -> String { symbol + n(v, 2) }

    private static let sig: NumberFormatter = {
        let f = NumberFormatter()
        f.numberStyle = .decimal
        f.usesGroupingSeparator = true
        f.locale = Locale(identifier: "en_IN")
        f.usesSignificantDigits = true
        f.minimumSignificantDigits = 1
        f.maximumSignificantDigits = 5
        return f
    }()

    static func smart(_ v: Double) -> String {
        guard v.isFinite else { return "–" }
        let a = abs(v)
        if a != 0 && (a < 1e-6 || a >= 1e15) { return String(format: "%.3g", v) }
        if a >= 1e6 { return n(v, 0) }
        return sig.string(from: NSNumber(value: v)) ?? String(v)
    }

    static func short(_ s: Double) -> String {
        guard s.isFinite, abs(s) < 1e12 else { return "–" }
        let t = max(0, Int(s.rounded()))
        if t < 60 { return "\(t) s" }
        if t < 3600 { return t % 60 == 0 ? "\(t / 60) min" : String(format: "%d:%02d", t / 60, t % 60) }
        let h = t / 3600, m = (t % 3600) / 60
        return m == 0 ? "\(h) h" : "\(h) h \(m) min"
    }

    static func clock(_ s: Double) -> String {
        guard s.isFinite, abs(s) < 1e12 else { return "–" }
        let t = max(0, Int(s.rounded(.up)))
        let h = t / 3600, m = (t % 3600) / 60, sec = t % 60
        return h > 0 ? String(format: "%d:%02d:%02d", h, m, sec) : String(format: "%d:%02d", m, sec)
    }
}

enum ToolDay {
    static func key(_ d: Date = Date()) -> String { LifeDay.key(d) }
}

enum ToolClock {
    static let tick = Timer.publish(every: 0.25, on: .main, in: .common).autoconnect()
}

@MainActor
enum Haptic {
    static func tap() { UISelectionFeedbackGenerator().selectionChanged() }
    static func bump() { UIImpactFeedbackGenerator(style: .medium).impactOccurred() }
    static func done() { UINotificationFeedbackGenerator().notificationOccurred(.success) }
    static func warn() { UINotificationFeedbackGenerator().notificationOccurred(.warning) }
}

@MainActor
enum Keyboard {
    static func hide() { UIApplication.shared.sendAction(#selector(UIResponder.resignFirstResponder), to: nil, from: nil, for: nil) }
}

enum Notify {
    static func at(_ date: Date, id: String, title: String, body: String, open: String) {
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound]) { ok, _ in
            guard ok else { return }
            let n = UNMutableNotificationContent()
            n.title = title
            n.body = body
            n.sound = .default
            n.userInfo = ["open": open]
            let r = UNNotificationRequest(identifier: id, content: n,
                                          trigger: UNTimeIntervalNotificationTrigger(timeInterval: max(1, date.timeIntervalSinceNow), repeats: false))
            UNUserNotificationCenter.current().add(r)
        }
    }

    static func cancel(_ ids: [String]) {
        UNUserNotificationCenter.current().removePendingNotificationRequests(withIdentifiers: ids)
    }
}

struct J: @unchecked Sendable {
    let v: Any?
    init(_ v: Any?) { self.v = v }
    subscript(_ k: String) -> J { J((v as? [String: Any])?[k]) }
    subscript(_ i: Int) -> J {
        guard let a = v as? [Any], i >= 0, i < a.count else { return J(nil) }
        return J(a[i])
    }
    var double: Double? {
        let d = (v as? NSNumber)?.doubleValue ?? (v as? String).flatMap { Double($0) }
        guard let n = d, n.isFinite else { return nil }
        return n
    }
    var int: Int? { double.flatMap { $0.isFinite && abs($0) < 1e15 ? Int($0) : nil } }
    var string: String? { (v as? String) ?? (v as? NSNumber)?.stringValue }
    var bool: Bool? { (v as? NSNumber)?.boolValue }
    var array: [J] { (v as? [Any])?.map { J($0) } ?? [] }
    var keys: [String] { ((v as? [String: Any])?.keys).map { Array($0) } ?? [] }
    var exists: Bool { v != nil && !(v is NSNull) }
}

enum ToolNet {
    static let session: URLSession = {
        let c = URLSessionConfiguration.ephemeral
        c.timeoutIntervalForRequest = 15
        c.httpAdditionalHeaders = ["User-Agent": "MooTools/0.17 (iOS)", "Accept": "application/json"]
        return URLSession(configuration: c)
    }()

    struct Got: Sendable {
        let json: J
        let fresh: Bool
        let at: Date?
        var ok: Bool { json.exists }
    }

    static func get(_ url: String, keep key: String? = nil) async -> Got {
        let d = UserDefaults.standard
        if let u = URL(string: url), let got = try? await session.data(from: u),
           (got.1 as? HTTPURLResponse)?.statusCode == 200, let v = try? JSONSerialization.jsonObject(with: got.0) {
            if let key {
                d.set(got.0, forKey: "tools.cache.\(key)")
                d.set(Date().timeIntervalSince1970, forKey: "tools.cache.\(key).at")
            }
            return Got(json: J(v), fresh: true, at: Date())
        }
        if let key, let data = d.data(forKey: "tools.cache.\(key)"), let v = try? JSONSerialization.jsonObject(with: data) {
            let at = d.double(forKey: "tools.cache.\(key).at")
            return Got(json: J(v), fresh: false, at: at > 0 ? Date(timeIntervalSince1970: at) : nil)
        }
        return Got(json: J(nil), fresh: false, at: nil)
    }

    static func kept(_ g: Got) -> String? {
        guard !g.fresh, let at = g.at else { return nil }
        let f = DateFormatter()
        f.dateFormat = Calendar.current.isDateInToday(at) ? "HH:mm" : "d MMM, HH:mm"
        return "No signal: kept from \(f.string(from: at))"
    }

    static func url(_ s: String) -> String { s.addingPercentEncoding(withAllowedCharacters: .urlPathAllowed) ?? s }
}

@MainActor
final class ToolLocation: NSObject, ObservableObject, CLLocationManagerDelegate {
    static let shared = ToolLocation()
    @Published var location: CLLocation?
    @Published var heading: CLHeading?
    @Published var status: CLAuthorizationStatus = .notDetermined
    private let m = CLLocationManager()
    private var users = 0
    private var headingUsers = 0

    override init() {
        super.init()
        m.delegate = self
        m.desiredAccuracy = kCLLocationAccuracyBest
        status = m.authorizationStatus
        location = m.location
    }

    var denied: Bool { status == .denied || status == .restricted }

    func start(heading: Bool = false) {
        if m.authorizationStatus == .notDetermined { m.requestWhenInUseAuthorization() }
        users += 1
        m.startUpdatingLocation()
        if heading && CLLocationManager.headingAvailable() {
            headingUsers += 1
            m.startUpdatingHeading()
        }
    }

    func stop(heading: Bool = false) {
        users = max(0, users - 1)
        if heading { headingUsers = max(0, headingUsers - 1) }
        if headingUsers == 0 { m.stopUpdatingHeading() }
        if users == 0 { m.stopUpdatingLocation() }
    }

    nonisolated func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        guard let l = locations.last else { return }
        Task { @MainActor in self.location = l }
    }

    nonisolated func locationManager(_ manager: CLLocationManager, didUpdateHeading newHeading: CLHeading) {
        Task { @MainActor in self.heading = newHeading }
    }

    nonisolated func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        let s = manager.authorizationStatus
        Task { @MainActor in
            self.status = s
            if s == .authorizedWhenInUse || s == .authorizedAlways { if self.users > 0 { self.m.startUpdatingLocation() } }
        }
    }

    nonisolated func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) {}

    static func rough(_ c: CLLocationCoordinate2D) -> (lat: String, lon: String) {
        (String(format: "%.2f", c.latitude), String(format: "%.2f", c.longitude))
    }
}

struct LocationNeed: View {
    @ObservedObject private var loc = ToolLocation.shared

    var body: some View {
        if loc.denied {
            ToolCard {
                Text("Location is off for Kosmos. Turn it on in Settings › Kosmos › Location (While Using is enough).")
                    .font(.subheadline)
                WideButton(title: "Open Settings", icon: "gear", quiet: true) {
                    if let u = URL(string: UIApplication.openSettingsURLString) { UIApplication.shared.open(u) }
                }
            }
        } else if loc.location == nil {
            ToolCard {
                HStack(spacing: 10) {
                    ProgressView()
                    Text("Finding where you are…").foregroundStyle(.secondary)
                }
            }
        }
    }
}
