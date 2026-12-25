import SwiftUI

struct V2CallDeck: View {
    enum Mode { case call, closet, setup }
    enum Page { case view, light, talk }

    static let tall: CGFloat = 178
    static let bar: CGFloat = 70

    let mode: Mode
    let early: Bool
    let since: Date?
    let muted: Bool
    let holding: Bool
    let mute: () -> Void
    let voice: () -> Void
    let drive: () -> Void
    let end: () -> Void
    let hold: (Bool) -> Void
    let closet: (Bool) -> Void
    let setup: (Bool) -> Void
    let teach: () -> Void

    @ObservedObject private var desk = DeskPage.shared
    @StateObject private var poses = EmoteShelf()
    @State private var page: Page
    @State private var screen = false
    @State private var shelf = "sets"
    @State private var forget = false
    @State private var closed = Date.distantPast

    init(mode: Mode, early: Bool, since: Date?, muted: Bool, holding: Bool, page: Page = .view,
         mute: @escaping () -> Void = {}, voice: @escaping () -> Void = {}, drive: @escaping () -> Void = {},
         end: @escaping () -> Void = {}, hold: @escaping (Bool) -> Void = { _ in }, closet: @escaping (Bool) -> Void = { _ in },
         setup: @escaping (Bool) -> Void = { _ in }, teach: @escaping () -> Void = {}) {
        self.mode = mode
        self.early = early
        self.since = since
        self.muted = muted
        self.holding = holding
        self.mute = mute
        self.voice = voice
        self.drive = drive
        self.end = end
        self.hold = hold
        self.closet = closet
        self.setup = setup
        self.teach = teach
        _page = State(initialValue: page)
    }

    private var face: CallFace { desk.face }
    private var room: CallFace.Room { desk.face.room ?? CallFace.Room() }
    private var clothes: [CallFace.Slot] { room.slots.filter { $0.key != "emotes" && $0.key != "makeup" } }
    private var makeup: CallFace.Slot? { room.slots.first { $0.key == "makeup" } }
    private var bare: Bool { mode == .closet && room.bare }

    var body: some View {
        VStack(spacing: 0) {
            top
                .opacity(early ? 0 : 1)
                .allowsHitTesting(!early)
            Spacer(minLength: 0)
            middle
            V2CallBar(blocks: blocks).zIndex(1)
        }
        .background(alignment: .top) { shade }
        .opacity(bare ? 0 : 1)
        .allowsHitTesting(!bare)
        .animation(.easeOut(duration: 0.2), value: bare)
        .onChange(of: room.tab) { _, tab in if clothes.contains(where: { $0.key == tab }) { shelf = tab } }
        .confirmationDialog("Forget your voice examples?", isPresented: $forget, titleVisibility: .visible) {
            Button("Forget", role: .destructive) { desk.set("forget", true) }
        }
    }

    private var top: some View {
        HStack(spacing: 4) {
            VStack(alignment: .leading, spacing: 1) {
                Text(face.momo ? "Momo" : "Moo").font(.system(size: 19, weight: .semibold))
                under.font(.system(size: 14, weight: .medium)).monospacedDigit()
            }
            .lineLimit(1)
            .shadow(color: .black.opacity(0.4), radius: 6)
            Spacer(minLength: 8)
            tools
        }
        .foregroundStyle(Color.white)
        .frame(height: 44)
        .padding(.leading, V2.side)
        .padding(.trailing, 12)
        .padding(.top, 6)
    }

    @ViewBuilder private var under: some View {
        if mode == .closet && !room.fit.isEmpty && room.tab != "emotes" {
            fit
        } else {
            HStack(spacing: 0) {
                if let since {
                    TimelineView(.periodic(from: since, by: 1)) { c in
                        Text(LiveTimer.clock(max(0, c.date.timeIntervalSince(since)), up: true))
                    }
                }
                if !ear.isEmpty { Text(since == nil ? ear : " \u{00B7} " + ear) }
            }
            .opacity(0.85)
        }
    }

    private var ear: String {
        desk.hearing == "listening" ? "Listening" : desk.hearing == "ready" ? "Say \u{201C}Momo\u{201D}" : ""
    }

    @ViewBuilder private var fit: some View {
        switch room.fit {
        case "loading": Text("Loading her fit").opacity(0.85)
        case "active": Text("Saved fit").opacity(0.85)
        case "inactive": Text("Fit paused for this outfit").opacity(0.85)
        default:
            Button { desk.set("refreshFit", true) } label: {
                Label("Fit didn't load, try again", systemImage: "arrow.clockwise").contentShape(Rectangle())
            }
            .buttonStyle(V2CallPress())
        }
    }

    @ViewBuilder private var tools: some View {
        switch mode {
        case .call:
            if face.momo {
                tool("tshirt.fill", "Her wardrobe") { closet(true) }
                    .disabled(!face.ready).opacity(face.ready ? 1 : 0.45)
            }
            tool("slider.horizontal.3", "Settings") { setup(true) }
        case .closet:
            if room.tab != "emotes" {
                tool("arrow.counterclockwise", "Her first clothes") { desk.set("first", true, tick: false) }
                tool("shuffle", "Surprise me") { desk.set("shuffle", true, tick: false) }
            }
        case .setup:
            EmptyView()
        }
    }

    private func tool(_ icon: String, _ label: String, _ act: @escaping () -> Void) -> some View {
        Button { V2.haptic(); act() } label: {
            Image(systemName: icon).font(.system(size: 20, weight: .semibold))
                .shadow(color: .black.opacity(0.4), radius: 6)
                .frame(width: 44, height: 44).contentShape(Rectangle())
        }
        .buttonStyle(V2CallPress())
        .accessibilityLabel(label)
    }

    private var shade: some View {
        LinearGradient(colors: [Color.black.opacity(0.45), Color.black.opacity(0)], startPoint: .top, endPoint: .bottom)
            .ignoresSafeArea(edges: .top)
            .frame(height: 96)
            .opacity(early ? 0 : 1)
            .allowsHitTesting(false)
    }

    @ViewBuilder private var middle: some View {
        switch mode {
        case .call:
            if !early { talk.transition(.opacity) }
        case .closet:
            dressing.transition(.opacity)
        case .setup:
            settings.transition(.opacity)
        }
    }

    private var talk: some View {
        HStack(spacing: 9) {
            Image(systemName: muted ? "mic.slash.fill" : desk.drive ? "waveform" : "mic.fill")
            Text(muted ? "Muted" : holding ? "Let go to send" : desk.drive ? "Hands-free, just talk" : "Hold to talk")
        }
        .font(.system(size: 17, weight: .medium))
        .foregroundStyle(holding ? Color.black : Color.white.opacity(muted ? 0.6 : 1))
        .frame(maxWidth: .infinity)
        .frame(height: 52)
        .background(holding ? Color.white : V2CallLook.panel)
        .animation(.easeOut(duration: 0.12), value: holding)
        .contentShape(Rectangle())
        .gesture(DragGesture(minimumDistance: 0)
            .onChanged { _ in hold(true) }
            .onEnded { _ in hold(false) })
        .accessibilityElement(children: .combine)
    }

    private func panel<Names: View, Field: View>(_ note: String = "", @ViewBuilder names: () -> Names,
                                                 @ViewBuilder field: () -> Field) -> some View {
        VStack(spacing: 0) {
            if !note.isEmpty {
                Text(note).font(.system(size: 14)).foregroundStyle(V2CallLook.quiet)
                    .fixedSize(horizontal: false, vertical: true)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .padding(.horizontal, V2.side).padding(.top, 14)
            }
            names().frame(maxWidth: .infinity, alignment: .leading).frame(height: 36).padding(.top, 14)
            field().frame(maxWidth: .infinity, alignment: .leading).frame(height: 108, alignment: .top).padding(.top, 12)
            Color.clear.frame(height: Self.tall - 170)
        }
        .foregroundStyle(Color.white)
        .background(V2CallLook.panel)
        .contentShape(Rectangle())
        .simultaneousGesture(DragGesture(minimumDistance: 24).onEnded { d in
            if d.translation.height > 50, d.translation.height > 2 * abs(d.translation.width) { done() }
        })
    }

    private func title(_ words: String) -> some View {
        Text(words).font(.system(size: 15, weight: .medium)).lineLimit(1).padding(.horizontal, V2.side)
    }

    @ViewBuilder private var dressing: some View {
        if room.tab == "emotes" {
            EmotePicker(shelf: poses, activeKey: room.slot?.on.first, paused: room.paused)
        } else if let s = room.slot {
            panel(room.why) {
                if s.key == "makeup" {
                    title(s.names)
                } else {
                    V2CallNames(all: clothes.map { V2CallNames.Name(key: $0.key, name: $0.name, faint: $0.worn.isEmpty) }, on: s.key) {
                        desk.set("tab", $0, tick: false)
                    }
                }
            } field: {
                pieces(s)
            }
        } else {
            panel(room.why) { title("Clothes") } field: {
                if room.why.isEmpty { ProgressView().tint(.white).frame(maxWidth: .infinity).frame(height: 72) }
            }
        }
    }

    private func pieces(_ s: CallFace.Slot) -> some View {
        HStack(alignment: .top, spacing: 0) {
            if !s.need {
                V2CallCell(title: "None", on: s.worn.isEmpty, busy: room.busy == s.key + ".none", act: { wear(s, "none") }) {
                    Image(systemName: "circle.slash").font(.system(size: 24, weight: .medium))
                }
                .padding(.leading, V2.side)
            }
            ScrollViewReader { to in
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(alignment: .top, spacing: 8) {
                        ForEach(s.items) { i in
                            V2CallCell(title: i.name, on: s.on.contains(i.key), busy: room.busy == s.key + "." + i.key, act: { wear(s, i.key) }) {
                                Wardrobe.picture(s, i, 64, desk.pictures)
                            }
                            .id(s.key + "." + i.key)
                        }
                    }
                    .padding(.leading, s.need ? V2.side : 8).padding(.trailing, V2.side)
                }
                .onChange(of: s.key, initial: true) { _, _ in
                    if let first = s.worn.first { to.scrollTo(s.key + "." + first.key, anchor: .center) }
                }
            }
        }
    }

    private func wear(_ s: CallFace.Slot, _ key: String) { desk.set("wear", [s.key, key]) }

    @ViewBuilder private var settings: some View {
        switch page {
        case .view: viewing
        case .light: light
        case .talk: talking
        }
    }

    private var missing: String {
        if face.away { return (face.why.isEmpty ? "" : face.why + " ") + "Showing Moo\u{2019}s pictures." }
        return face.why
    }

    private var viewing: some View {
        panel(missing) {
            V2CallNames(all: names([("momo3d", "Momo"), ("moo3d", "Moo")]), on: face.want) { put(\.want, "who", $0) }
        } field: {
            row {
                pick("Face", "face.smiling", on: face.view == "face") { put(\.view, "view", "face") }
                if face.threeD { pick("Waist up", "person.bust.fill", on: face.view == "waist") { put(\.view, "view", "waist") } }
                pick("All of her", "figure.stand", on: face.view == "full") { put(\.view, "view", "full") }
                if face.threeD && face.moved { pick("Centre her", "arrow.counterclockwise") { desk.set("reset", true, tick: false) } }
                if face.away { pick("Try again", "arrow.clockwise") { desk.set("who", face.want, tick: false) } }
            }
        }
    }

    private var light: some View {
        panel {
            if face.momo && face.rooms.count > 1 {
                V2CallNames(all: names([("auto", "Auto")] + face.rooms.map { ($0[0], $0[1]) }), on: face.look) { put(\.look, "look", $0) }
            } else if !face.threeD && face.light.contains(where: { abs($0 - 1) > 0.02 }) {
                V2CallNames(all: names([("own", "Her own light again")]), on: "") { _ in desk.set("lightReset", true, tick: false) }
            } else {
                title("Light")
            }
        } field: {
            VStack(spacing: 4) {
                if face.threeD {
                    CallSlider(label: "Brightness", value: face.bright, range: 0.6...1.5) { desk.face.bright = $0; desk.set("bright", $0, tick: false) }
                        .padding(.top, 18)
                } else {
                    CallSlider(label: "Brightness", value: face.light[0], range: 0.5...1.8) { photo(0, $0) }
                    CallSlider(label: "Dark edges", value: face.light[1], range: 0...2) { photo(1, $0) }
                    CallSlider(label: "Colour", value: face.light[2], range: 0...2) { photo(2, $0) }
                }
            }
            .font(.system(size: 15, weight: .medium)).tint(.white)
            .padding(.horizontal, V2.side)
        }
    }

    private var talking: some View {
        panel {
            V2CallNames(all: names([("talk", "Talking"), ("screen", "Screen")]), on: screen ? "screen" : "talk") { screen = $0 == "screen" }
        } field: {
            row {
                if screen {
                    pick("Calmer moves", "tortoise.fill", on: face.quiet) { put(\.quiet, "quiet", !face.quiet) }
                    pick("Screen stays on", "iphone", on: face.awake) { put(\.awake, "awake", !face.awake) }
                } else {
                    pick("Captions", "captions.bubble.fill", on: face.captions) { put(\.captions, "captions", !face.captions) }
                    if face.taught { pick("Hears \u{201C}Momo\u{201D}", "waveform", on: face.wake) { put(\.wake, "wake", !face.wake) } }
                    pick(face.taught ? "Teach again" : "Teach \u{201C}Momo\u{201D}", "mic.fill") { teach() }
                    if face.taught { pick("Forget my voice", "trash.fill") { forget = true } }
                }
            }
        }
    }

    private func names(_ all: [(String, String)]) -> [V2CallNames.Name] { all.map { V2CallNames.Name(key: $0.0, name: $0.1) } }

    private func row<C: View>(@ViewBuilder _ cells: () -> C) -> some View {
        HStack(alignment: .top, spacing: 8) { cells() }.padding(.horizontal, V2.side)
    }

    private func pick(_ title: String, _ icon: String, on: Bool = false, _ act: @escaping () -> Void) -> some View {
        V2CallCell(title: title, on: on, act: { V2.haptic(); act() }) {
            Image(systemName: icon).font(.system(size: 25, weight: .medium))
        }
    }

    private func put<T: Equatable>(_ path: WritableKeyPath<CallFace, T>, _ key: String, _ value: T) {
        guard desk.face[keyPath: path] != value else { return }
        desk.face[keyPath: path] = value
        desk.set(key, value, tick: false)
    }

    private func photo(_ i: Int, _ v: Double) {
        desk.face.light[i] = v
        desk.set("light", desk.face.light, tick: false)
    }

    private func done() {
        closed = Date()
        if mode == .closet { closet(false) } else if mode == .setup { setup(false) }
    }

    private var blocks: [V2CallBlock] {
        let ok = V2CallBlock(title: "Done", icon: "checkmark", act: done)
        switch mode {
        case .call:
            return [
                V2CallBlock(title: muted ? "Unmute" : "Mute", icon: muted ? "mic.slash.fill" : "mic.fill", tone: muted ? .white : .dark, dim: early, act: mute),
                V2CallBlock(title: "Voice", icon: "phone.fill", act: voice),
                V2CallBlock(title: desk.drive ? "Drive on" : "Drive", icon: "car.fill", tone: desk.drive ? .white : .dark, dim: early, act: drive),
                V2CallBlock(title: "End", icon: "phone.down.fill", tone: .red, act: { if Date().timeIntervalSince(closed) > 0.7 { end() } })
            ]
        case .closet:
            let tab = room.tab
            var all = [V2CallBlock(title: "Clothes", icon: "tshirt.fill", tone: tab != "emotes" && tab != "makeup" ? .white : .dark,
                                   act: { desk.set("tab", shelf, tick: false) })]
            if room.slots.contains(where: { $0.key == "emotes" }) {
                all.append(V2CallBlock(title: "Poses", icon: "figure.stand", tone: tab == "emotes" ? .white : .dark, act: { desk.set("tab", "emotes", tick: false) }))
            }
            if let makeup {
                all.append(V2CallBlock(title: makeup.name, icon: "paintbrush.fill", tone: tab == "makeup" ? .white : .dark, act: { desk.set("tab", "makeup", tick: false) }))
            }
            return all + [ok]
        case .setup:
            return [
                V2CallBlock(title: "View", icon: "eye.fill", tone: page == .view ? .white : .dark, act: { page = .view }),
                V2CallBlock(title: "Light", icon: "sun.max.fill", tone: page == .light ? .white : .dark, act: { page = .light }),
                V2CallBlock(title: "Talk", icon: "bubble.left.fill", tone: page == .talk ? .white : .dark, act: { page = .talk }),
                ok
            ]
        }
    }
}

private struct V2CallNames: View {
    struct Name: Identifiable {
        let key: String
        let name: String
        var faint = false
        var id: String { key }
    }

    let all: [Name]
    let on: String
    let act: (String) -> Void

    var body: some View {
        ScrollViewReader { to in
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 8) {
                    ForEach(all) { n in
                        Button { V2.haptic(); act(n.key) } label: { face(n) }
                            .buttonStyle(V2CallPress())
                            .accessibilityAddTraits(n.key == on ? .isSelected : [])
                    }
                }
                .padding(.horizontal, V2.side)
            }
            .onChange(of: on, initial: true) { _, key in withAnimation(.easeOut(duration: 0.2)) { to.scrollTo(key, anchor: .center) } }
        }
    }

    private func face(_ n: Name) -> some View {
        Text(n.name).font(.system(size: 15, weight: .medium)).lineLimit(1).fixedSize()
            .foregroundStyle(n.key == on ? Color.black : Color.white.opacity(n.faint ? 0.6 : 1))
            .padding(.horizontal, 14).frame(height: 36)
            .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(Color.white.opacity(n.key == on ? 1 : 0.12)))
            .contentShape(Rectangle())
    }
}

private struct V2CallCell<P: View>: View {
    let title: String
    let on: Bool
    let busy: Bool
    let act: () -> Void
    let picture: P

    init(title: String, on: Bool, busy: Bool = false, act: @escaping () -> Void, @ViewBuilder picture: () -> P) {
        self.title = title
        self.on = on
        self.busy = busy
        self.act = act
        self.picture = picture()
    }

    var body: some View {
        Button(action: act) {
            VStack(spacing: 5) {
                ZStack {
                    RoundedRectangle(cornerRadius: 14, style: .continuous).fill(Color.white.opacity(on ? 1 : 0.12))
                    picture.foregroundStyle(on ? Color.black : Color.white).opacity(busy ? 0.3 : 1)
                    if busy { ProgressView().tint(on ? .black : .white) }
                }
                .frame(width: 72, height: 72)
                Text(title).font(.system(size: 12.5, weight: on ? .semibold : .medium))
                    .foregroundStyle(Color.white.opacity(on ? 1 : 0.8))
                    .multilineTextAlignment(.center).lineLimit(2).minimumScaleFactor(0.85)
                    .frame(width: 72, height: 31, alignment: .top)
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(V2CallPress())
        .accessibilityLabel(title)
        .accessibilityValue(busy ? "Loading" : "")
        .accessibilityAddTraits(on ? .isSelected : [])
    }
}
