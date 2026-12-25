import SwiftUI

struct CallFace: Equatable {
    struct Item: Equatable, Identifiable { let key: String; let name: String; let color: Color?; var id: String { key } }
    struct Slot: Equatable, Identifiable {
        let key: String; let name: String; let items: [Item]
        let on: [String], need: Bool
        var id: String { key }
        var empty: String { key == "nails" ? "Her own" : key == "sets" ? "Your own mix" : key == "emotes" ? "Tap one to play" : "Nothing on" }
        var worn: [Item] { items.filter { on.contains($0.key) } }
        var names: String {
            let w: [String] = worn.map { $0.name }
            return w.isEmpty ? empty : w.joined(separator: ", ")
        }
        var short: String {
            let n = on.count
            return n > 2 ? "\(n) on" : names
        }
    }
    struct Room: Equatable {
        var open = false, bare = false
        var tab = "sets", busy = "", why = "", fit = ""
        var held = false, paused = false
        var slots: [Slot] = []
        var slot: Slot? { slots.first { $0.key == tab } ?? slots.first { $0.key != "makeup" && $0.key != "emotes" } }
    }

    var who = "momo3d", want = "momo3d", ready = false, why = ""
    var view = "waist", moved = false
    var look = "auto", bright = 1.0
    var rooms: [[String]] = []
    var light = [1.0, 1.0, 1.0]
    var captions = true
    var quiet = false, awake = false
    var taught = false, wake = false
    var room: Room?
    var momo: Bool { who == "momo3d" }
    var threeD: Bool { momo || who == "moo3d" }
    var away: Bool { who == "photo" }

    init() {}

    init(_ d: [String: Any]) {
        func s(_ k: String, _ or: String) -> String { d[k] as? String ?? or }
        func b(_ k: String) -> Bool { (d[k] as? NSNumber)?.boolValue ?? false }
        who = s("who", who); ready = b("ready"); why = s("why", "")
        want = s("want", who == "moo3d" ? "moo3d" : "momo3d")
        view = s("view", view); moved = b("moved")
        look = s("look", look); bright = (d["bright"] as? NSNumber)?.doubleValue ?? 1
        rooms = (d["rooms"] as? [[String]] ?? []).filter { $0.count == 2 }
        if let l = d["light"] as? [NSNumber], l.count == 3 { light = l.map(\.doubleValue) }
        captions = b("captions")
        quiet = b("quiet"); awake = b("awake"); taught = b("taught"); wake = b("wake")
        guard let r = d["room"] as? [String: Any] else { return }
        var x = Room()
        x.open = (r["open"] as? NSNumber)?.boolValue ?? false
        x.bare = (r["bare"] as? NSNumber)?.boolValue ?? false
        x.tab = r["tab"] as? String ?? x.tab
        x.busy = r["busy"] as? String ?? ""
        x.why = r["why"] as? String ?? ""
        x.fit = r["fit"] as? String ?? ""
        x.paused = (r["paused"] as? NSNumber)?.boolValue ?? false
        x.held = (r["held"] as? NSNumber)?.boolValue ?? false
        x.slots = (r["slots"] as? [[String: Any]] ?? []).compactMap { v in
            guard let k = v["key"] as? String else { return nil }
            let items = (v["options"] as? [[String: Any]] ?? []).compactMap { o -> Item? in
                guard let key = o["key"] as? String else { return nil }
                return Item(key: key, name: o["name"] as? String ?? key, color: CallFace.color(o["color"] as? String))
            }
            return Slot(key: k, name: v["name"] as? String ?? k, items: items, on: v["on"] as? [String] ?? [],
                        need: (v["need"] as? NSNumber)?.boolValue ?? false)
        }
        room = x
    }

    private static func color(_ hex: String?) -> Color? {
        guard let hex, hex.hasPrefix("#"), let n = UInt32(hex.dropFirst(), radix: 16) else { return nil }
        return Color(red: Double(n >> 16 & 255) / 255, green: Double(n >> 8 & 255) / 255, blue: Double(n & 255) / 255)
    }
}

struct CallDrawer: View {
    static let low = PresentationDetent.fraction(0.46)
    @ObservedObject private var desk = DeskPage.shared
    @State private var forget = false
    let teach: () -> Void

    var body: some View {
        Form {
            Section {
                Picker("Who", selection: bind(\.want, "who")) {
                    Text("Momo").tag("momo3d")
                    Text("Moo").tag("moo3d")
                }
                .pickerStyle(.segmented).bare()
                if desk.face.away { Button("Try again") { desk.set("who", desk.face.want) }.glassRow() }
            } footer: {
                Text(note)
            }

            Section("View") {
                Picker("View", selection: bind(\.view, "view")) {
                    Text("Face").tag("face")
                    if desk.face.threeD { Text("Waist up").tag("waist") }
                    Text("All of her").tag("full")
                }
                .pickerStyle(.segmented).bare()
                if desk.face.threeD && desk.face.moved { Button("Put her back in the middle") { desk.set("reset", true) } }
            }

            Section("Light") {
                if desk.face.threeD {
                    if desk.face.momo && desk.face.rooms.count > 1 {
                        Picker("Light", selection: bind(\.look, "look")) {
                            Text("Auto").tag("auto")
                            ForEach(desk.face.rooms, id: \.self) { r in Text(r[1]).tag(r[0]) }
                        }
                        .pickerStyle(.segmented).bare()
                    }
                    CallSlider(label: "Brightness", value: desk.face.bright, range: 0.6...1.5) { desk.face.bright = $0; desk.set("bright", $0, tick: false) }
                } else {
                    CallSlider(label: "Brightness", value: desk.face.light[0], range: 0.5...1.8) { photo(0, $0) }
                    CallSlider(label: "Dark edges", value: desk.face.light[1], range: 0...2) { photo(1, $0) }
                    CallSlider(label: "Colour", value: desk.face.light[2], range: 0...2) { photo(2, $0) }
                    if desk.face.light.contains(where: { abs($0 - 1) > 0.02 }) { Button("Her own light again") { desk.set("lightReset", true) } }
                }
            }
            .glassRow()

            Section("Talk") {
                Toggle("Captions", isOn: bind(\.captions, "captions"))
                if desk.face.taught { Toggle("Listens for “Momo”", isOn: bind(\.wake, "wake")) }
                Button(desk.face.taught ? "Teach “Momo” again" : "Teach her to hear “Momo”", action: teach)
                if desk.face.taught {
                    Button("Forget how I say it", role: .destructive) { forget = true }
                        .confirmationDialog("Forget your voice examples?", isPresented: $forget, titleVisibility: .visible) {
                            Button("Forget", role: .destructive) { desk.set("forget", true) }
                        }
                }
            }
            .glassRow()

            Section("Screen") {
                Toggle("Quieter movements", isOn: bind(\.quiet, "quiet"))
                Toggle("Keep the screen on", isOn: bind(\.awake, "awake"))
            }
            .glassRow()
        }
        .scrollContentBackground(.hidden)
        .contentMargins(.top, 26, for: .scrollContent)
        .presentationDetents([Self.low, .large])
        .presentationDragIndicator(.visible)
        .presentationBackgroundInteraction(.enabled(upThrough: Self.low))
        .modifier(DrawerGlass())
    }

    private var note: String {
        let face = desk.face
        if face.away { return (face.why.isEmpty ? "" : face.why + " ") + "Showing Moo’s pictures." }
        return face.why.isEmpty ? "Drag turns her, pinch zooms. Double tap puts her back." : face.why
    }

    private func photo(_ i: Int, _ v: Double) {
        desk.face.light[i] = v
        desk.set("light", desk.face.light, tick: false)
    }

    private func bind<T: Hashable>(_ path: WritableKeyPath<CallFace, T>, _ key: String) -> Binding<T> {
        Binding(get: { desk.face[keyPath: path] }, set: { v in
            guard desk.face[keyPath: path] != v else { return }
            desk.face[keyPath: path] = v
            desk.set(key, v)
        })
    }
}

private struct DrawerGlass: ViewModifier {
    @ViewBuilder func body(content: Content) -> some View {
        if #available(iOS 26.0, *) { content } else { content.presentationBackground(.ultraThinMaterial) }
    }
}

private extension View {
    func bare() -> some View { listRowBackground(Color.clear).listRowInsets(EdgeInsets()).listRowSeparator(.hidden) }
    func glassRow() -> some View { listRowBackground(Color.primary.opacity(0.07)) }
}

struct CallSlider: View {
    let label: String
    let value: Double
    let range: ClosedRange<Double>
    let put: (Double) -> Void
    @State private var v = 1.0
    @State private var sliding = false

    var body: some View {
        HStack(spacing: 16) {
            Text(label).frame(width: 92, alignment: .leading)
            Slider(value: $v, in: range, onEditingChanged: { sliding = $0 }).accessibilityLabel(label)
        }
        .onAppear { v = value }
        .onChange(of: value) { _, n in if !sliding { v = n } }
        .onChange(of: v) { _, n in if abs(n - value) > 0.004 { put(n) } }
    }
}

struct Wardrobe: View {
    static let shelf: CGFloat = 188
    @StateObject private var emoteShelf = EmoteShelf()
    @State private var previousShelf = "sets"
    @ObservedObject private var desk = DeskPage.shared
    let done: () -> Void

    private var room: CallFace.Room { desk.face.room ?? CallFace.Room() }
    private var clothes: [CallFace.Slot] { room.slots.filter { $0.key != "emotes" && $0.key != "makeup" } }

    @MainActor static func covers(_ desk: DeskPage) -> Double {
        let h = desk.web?.bounds.height ?? 0, b = desk.web?.window?.safeAreaInsets.bottom ?? 34
        let own = Skin.v2 ? V2CallDeck.tall + V2CallDeck.bar : shelf + 14
        return h > 0 ? min(0.45, Double((own + b) / h)) : Skin.v2 ? 0.32 : 0.28
    }

    var body: some View {
        VStack(spacing: 0) {
            HStack(spacing: 6) {
                Button(action: done) {
                    Text("Done").font(.body.weight(.semibold)).foregroundStyle(.white)
                        .lineLimit(1).minimumScaleFactor(0.8).padding(.horizontal, 12).frame(height: 44)
                        .glass(Pill(), fallback: Color.white.opacity(0.18)).contentShape(Pill())
                }
                .buttonStyle(PressStyle())
                Spacer(minLength: 0)
                if let makeup = room.slots.first(where: { $0.key == "makeup" }) {
                    makeupButton(makeup)
                }
                if room.slots.contains(where: { $0.key == "emotes" }) {
                    if room.tab == "emotes" {
                        Button { desk.set("tab", previousShelf) } label: {
                            Label("Clothes", systemImage: "tshirt").font(.subheadline.weight(.semibold))
                                .padding(.horizontal, 12).frame(height: 44)
                                .glass(Pill(), fallback: Color.white.opacity(0.18))
                        }.buttonStyle(PressStyle()).foregroundStyle(.white)
                    } else {
                        Button {
                            previousShelf = room.tab == "makeup" ? "sets" : room.tab
                            desk.set("tab", "emotes")
                        } label: {
                            ViewThatFits(in: .horizontal) {
                                Label("Poses", systemImage: "figure.stand").font(.subheadline.weight(.semibold))
                                    .fixedSize().padding(.horizontal, 12)
                                Image(systemName: "figure.stand").font(.system(size: 18, weight: .semibold))
                            }
                            .frame(minWidth: 44, minHeight: 44)
                            .glass(Pill(), fallback: Color.white.opacity(0.18))
                            .contentShape(Pill())
                        }.buttonStyle(PressStyle()).foregroundStyle(.white).accessibilityLabel("Poses")
                    }
                }
                if room.tab != "emotes" {
                    tool("arrow.counterclockwise", "Her first clothes") { desk.set("first", true) }
                    tool("shuffle", "Surprise me") { desk.set("shuffle", true) }
                }
            }
            .padding(.horizontal, 16).padding(.top, 6)
            if !room.fit.isEmpty && room.tab != "emotes" {
                let waiting = room.fit == "loading"
                let active = room.fit == "active"
                let covered = room.fit == "inactive"
                let title = active ? "Saved fit & UVs" : waiting ? "Loading fit…" : covered ? "Fit paused for outfit" : "Fit unavailable · Retry"
                Button { desk.set("refreshFit", true) } label: {
                    Label(title, systemImage: active ? "checkmark.circle.fill" : waiting ? "clock" : covered ? "tshirt" : "arrow.clockwise")
                        .font(.caption.weight(.medium)).foregroundStyle(.white)
                        .padding(.horizontal, 12).frame(minHeight: 30).background(.black.opacity(0.46), in: Pill())
                }
                .buttonStyle(.plain).disabled(active || waiting || covered)
            }
            Spacer(minLength: 6)
            if room.tab != "emotes" {
                HStack {
                    rail(Array(clothes.prefix(5)))
                    Spacer()
                    rail(Array(clothes.dropFirst(5)))
                }
                .padding(.horizontal, 12)
                Spacer(minLength: 6)
            }
            if room.tab == "emotes" {
                EmotePicker(shelf: emoteShelf, activeKey: room.slot?.on.first, paused: room.paused)
            } else if let s = room.slot { shelf(s) } else {
                Group { if room.why.isEmpty { ProgressView().tint(.white) } else { Text(room.why).font(.subheadline).foregroundStyle(.white) } }
                    .frame(maxWidth: .infinity).frame(height: 88)
                    .glass(RoundedRectangle(cornerRadius: Skin.r(34), style: .continuous))
                    .padding(.horizontal, 10).padding(.bottom, 4)
            }
        }
        .animation(.snappy(duration: 0.22), value: room.tab)
        .opacity(room.bare ? 0 : 1)
        .allowsHitTesting(!room.bare)
        .animation(.easeOut(duration: 0.2), value: room.bare)
    }

    private func makeupButton(_ slot: CallFace.Slot) -> some View {
        let on = room.tab == slot.key
        return Button { desk.set("tab", slot.key) } label: {
            ViewThatFits(in: .horizontal) {
                Label(slot.name, systemImage: "paintbrush.fill")
                    .font(.subheadline.weight(.semibold)).fixedSize().padding(.horizontal, 12)
                Image(systemName: "paintbrush.fill").font(.system(size: 18, weight: .semibold))
            }
            .foregroundStyle(on ? .black : .white)
            .frame(minWidth: 44, minHeight: 44)
            .glass(Pill(), tint: on ? Color.white.opacity(0.85) : nil, fallback: Color.white.opacity(on ? 0.85 : 0.18))
            .contentShape(Pill())
        }
        .buttonStyle(PressStyle())
        .accessibilityLabel(slot.name)
        .accessibilityValue(slot.names)
        .accessibilityAddTraits(on ? .isSelected : [])
    }

    private func tool(_ symbol: String, _ label: String, on: Bool = false, _ act: @escaping () -> Void) -> some View {
        Button(action: act) {
            Image(systemName: symbol).font(.system(size: 18, weight: .semibold)).foregroundStyle(on ? .black : .white)
                .frame(width: 44, height: 44)
                .glass(Circle(), tint: on ? Color.white.opacity(0.85) : nil, fallback: Color.white.opacity(on ? 0.85 : 0.18)).contentShape(Circle())
        }
        .buttonStyle(PressStyle())
        .accessibilityLabel(label)
        .accessibilityAddTraits(on ? .isSelected : [])
    }

    private func rail(_ slots: [CallFace.Slot]) -> some View {
        VStack(spacing: 10) {
            ForEach(slots) { s in
                let on = room.tab == s.key, worn = s.worn.first
                Button { desk.set("tab", s.key) } label: {
                    VStack(spacing: 4) {
                        picture(s, worn ?? s.items.first, 40).opacity(worn == nil ? 0.3 : 1)
                            .frame(width: 56, height: 56)
                            .glass(Circle(), tint: on ? Color.white.opacity(0.85) : nil, fallback: Color.white.opacity(on ? 0.85 : 0.18))
                        Text(s.name).font(.caption2.weight(.semibold)).foregroundStyle(.white.opacity(on ? 1 : 0.75))
                            .shadow(color: .black.opacity(0.35), radius: 3)
                    }
                    .contentShape(Rectangle())
                }
                .buttonStyle(PressStyle())
                .accessibilityLabel("\(s.name), \(s.names)")
                .accessibilityAddTraits(on ? .isSelected : [])
            }
        }
    }

    private func shelf(_ s: CallFace.Slot) -> some View {
        let optional = !s.need
        let failed = s.key == "makeup" && !room.why.isEmpty
        return VStack(alignment: .leading, spacing: failed ? 4 : 10) {
            HStack(alignment: .firstTextBaseline) {
                Text(s.name).font(.headline).foregroundStyle(.white).fixedSize()
                Spacer(minLength: 0)
                Text(room.why.isEmpty ? s.short : room.why)
                    .font(failed ? .footnote : .subheadline).foregroundStyle(.white.opacity(failed ? 1 : 0.72))
                    .lineLimit(failed ? 2 : 1).multilineTextAlignment(.trailing).minimumScaleFactor(0.85)
            }
            .padding(.horizontal, 20)
            HStack(spacing: 0) {
                if optional { card(s, nil).padding(.leading, 16) }
                ScrollViewReader { to in
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 10) { ForEach(s.items) { card(s, $0) } }
                            .padding(.leading, optional ? 10 : 16).padding(.trailing, 16)
                    }
                    .onChange(of: s.key, initial: true) { _, _ in if let on = s.worn.first { to.scrollTo(s.key + "." + on.key, anchor: .center) } }
                }
            }
        }
        .padding(.vertical, failed ? 10 : 16)
        .frame(maxWidth: .infinity).frame(height: Self.shelf)
        .clipShape(RoundedRectangle(cornerRadius: Skin.r(34), style: .continuous))
        .glass(RoundedRectangle(cornerRadius: Skin.r(34), style: .continuous))
        .padding(.horizontal, 10).padding(.bottom, 4)
    }

    private func card(_ s: CallFace.Slot, _ item: CallFace.Item?) -> some View {
        let key = item?.key ?? "none", on: Bool = item == nil ? s.worn.isEmpty : s.on.contains(key), busy = room.busy == s.key + "." + key
        return Button { desk.set("wear", [s.key, key]) } label: {
            VStack(spacing: 4) {
                Group {
                    if item != nil { picture(s, item, 70) } else {
                        Image(systemName: "circle.slash").font(.system(size: 26, weight: .medium)).foregroundStyle(on ? Color.black.opacity(0.5) : .white.opacity(0.6))
                    }
                }
                .frame(width: 72, height: 72)
                .opacity(busy ? 0.3 : 1)
                .overlay { if busy { ProgressView().tint(on ? .black : .white) } }
                Text(item?.name ?? "None").font(.caption2.weight(.medium)).foregroundStyle(on ? .black : .white)
                    .multilineTextAlignment(.center).lineLimit(2).minimumScaleFactor(0.85)
                    .frame(width: 84, height: 30, alignment: .top)
            }
            .padding(.top, 6).frame(width: 92, height: 120, alignment: .top)
            .background(RoundedRectangle(cornerRadius: Skin.r(20), style: .continuous).fill(Color.white.opacity(on ? 0.92 : 0.12)))
            .overlay(alignment: .topTrailing) {
                if s.key == "makeup" && on {
                    Image(systemName: "checkmark.circle.fill").font(.subheadline).foregroundStyle(.black)
                        .padding(8).accessibilityHidden(true)
                }
            }
            .contentShape(RoundedRectangle(cornerRadius: Skin.r(20), style: .continuous))
        }
        .buttonStyle(PressStyle())
        .id(s.key + "." + key)
        .accessibilityLabel(item?.name ?? "None")
        .accessibilityValue(busy ? "Loading" : "")
        .accessibilityAddTraits(on ? .isSelected : [])
    }

    private func picture(_ s: CallFace.Slot, _ item: CallFace.Item?, _ size: CGFloat) -> some View { Self.picture(s, item, size, desk.pictures) }

    @ViewBuilder static func picture(_ s: CallFace.Slot, _ item: CallFace.Item?, _ size: CGFloat, _ pictures: [String: UIImage]) -> some View {
        if let c = item?.color {
            Circle().fill(c).frame(width: size * 0.62, height: size * 0.62)
        } else if let item, let img = pictures[s.key + "." + item.key] {
            Image(uiImage: img).resizable().scaledToFit().frame(width: size, height: size)
        } else if s.key == "makeup", let item {
            let icon = item.key == "smooth" ? "sparkles" : item.key == "raw" ? "face.smiling" : "paintbrush.fill"
            Image(systemName: icon).font(.system(size: size * 0.46, weight: .medium))
                .foregroundStyle(s.on.contains(item.key) ? Color.black.opacity(0.8) : .white.opacity(0.9))
        } else {
            Image(systemName: "tshirt").font(.system(size: size * 0.42))
                .foregroundStyle(item.map { s.on.contains($0.key) } == true && Skin.v2 ? Color.black.opacity(0.4) : Color.white.opacity(0.4))
        }
    }
}
