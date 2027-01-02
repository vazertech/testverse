import SwiftUI

enum V2 {
    static let side: CGFloat = 20
    static let room: CGFloat = 56

    static func haptic() { UISelectionFeedbackGenerator().selectionChanged() }
}

extension Notification.Name {
    static let v2Top = Notification.Name("v2.top")
}

@MainActor
final class V2Bar: ObservableObject {
    static let shared = V2Bar()
    @Published var small = false
    private var run: CGFloat = 0

    static func moved(from old: CGFloat, to new: CGFloat) {
        let b = shared, d = new - old
        if new < 12 { b.run = 0; b.set(false); return }
        if d * b.run < 0 { b.run = 0 }
        b.run += d
        if b.run > 24 { b.set(true) } else if b.run < -24 { b.set(false) }
    }

    func set(_ on: Bool) {
        guard small != on else { return }
        withAnimation(.snappy(duration: 0.25)) { small = on }
    }
}

struct V2TabBar: View {
    @ObservedObject var state: TabState
    @ObservedObject private var bar = V2Bar.shared

    var body: some View {
        HStack(spacing: 0) {
            item("chats", "Chats", .chats, state.chats)
            item("health", "Health", .health, "")
            item("updates", "Activity", .activity, state.updates)
            item("money", "Money", .money, "")
            item("you", "You", .you, "")
        }
        .padding(.horizontal, 6)
        .frame(height: bar.small ? 50 : 62)
        .glass(Capsule())
        .shadow(color: .black.opacity(0.12), radius: 14, y: 4)
        .padding(.horizontal, bar.small ? 76 : 24)
        .padding(.bottom, bar.small ? 14 : 16)
        .frame(maxWidth: .infinity)
    }

    private func item(_ key: String, _ label: String, _ icon: V2Icon.Kind, _ badge: String) -> some View {
        let lit = state.lit == key
        return Button {
            V2Bar.shared.set(false)
            state.select(key)
        } label: {
            V2Icon(kind: icon).fill(lit ? Skin.act : Skin.ink)
                .frame(width: bar.small ? 21 : 26, height: bar.small ? 21 : 26)
                .overlay(alignment: .topTrailing) {
                    if !badge.isEmpty && !lit {
                        Circle().fill(Skin.act).frame(width: 9, height: 9).offset(x: 4, y: -3)
                    }
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity)
                .contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
        .accessibilityLabel(badge.isEmpty ? label : "\(label), \(badge)")
        .accessibilityAddTraits(lit ? .isSelected : [])
    }
}

struct V2Icon: Shape {
    enum Kind { case chats, health, activity, money, you }
    let kind: Kind

    func path(in rect: CGRect) -> Path {
        let k = min(rect.width, rect.height) / 24
        var p = Path()
        func box(_ x: CGFloat, _ y: CGFloat, _ w: CGFloat, _ h: CGFloat) { p.addRect(CGRect(x: x, y: y, width: w, height: h)) }
        switch kind {
        case .chats:
            p.move(to: CGPoint(x: 3, y: 12))
            p.addArc(center: CGPoint(x: 12, y: 12), radius: 9, startAngle: .degrees(180), endAngle: .degrees(90), clockwise: false)
            p.addLine(to: CGPoint(x: 3, y: 21))
            p.closeSubpath()
        case .health:
            box(8.7, 3, 6.6, 18); box(3, 8.7, 5.7, 6.6); box(15.3, 8.7, 5.7, 6.6)
        case .activity:
            box(3, 3.5, 11.5, 4.6); box(8, 9.7, 13, 4.6); box(3, 15.9, 9, 4.6)
        case .money:
            box(2, 4.5, 20, 4.3); box(2, 11, 20, 8.5)
        case .you:
            p.addEllipse(in: CGRect(x: 7.3, y: 2.5, width: 9.4, height: 9.4))
            p.move(to: CGPoint(x: 3, y: 21))
            p.addCurve(to: CGPoint(x: 12, y: 13.3), control1: CGPoint(x: 3, y: 16.7), control2: CGPoint(x: 7, y: 13.3))
            p.addCurve(to: CGPoint(x: 21, y: 21), control1: CGPoint(x: 17, y: 13.3), control2: CGPoint(x: 21, y: 16.7))
            p.closeSubpath()
        }
        return p.applying(CGAffineTransform(scaleX: k, y: k))
            .applying(CGAffineTransform(translationX: rect.minX + (rect.width - 24 * k) / 2, y: rect.minY + (rect.height - 24 * k) / 2))
    }
}

struct V2TopButton: View {
    let icon: String
    let label: String
    var main = false
    let action: () -> Void

    init(_ icon: String, _ label: String, main: Bool = false, action: @escaping () -> Void) {
        self.icon = icon
        self.label = label
        self.main = main
        self.action = action
    }

    var body: some View {
        Button { V2.haptic(); action() } label: { V2TopButton.face(icon, main: main) }
            .buttonStyle(PressStyle())
            .accessibilityLabel(label)
    }

    static func face(_ icon: String, main: Bool = false) -> some View { V2TopFace(icon: icon, main: main) }
}

private struct V2TopFace: View {
    let icon: String
    let main: Bool

    var body: some View {
        let ink: AnyShapeStyle = !main ? AnyShapeStyle(TopStyle(part: .ink)) : AnyShapeStyle(Color.white)
        let ground: AnyShapeStyle = !main ? AnyShapeStyle(TopStyle(part: .button)) : AnyShapeStyle(Skin.red)
        Image(systemName: icon).font(.system(size: 17, weight: .semibold))
            .foregroundStyle(ink)
            .frame(width: 40, height: 40)
            .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(ground))
            .contentShape(Rectangle())
    }
}

struct V2TabPage<Trailing: View, Banner: View, Content: View>: View {
    let tab: String
    let title: String
    var note: String
    var open: (() -> Void)?
    var refresh: (() async -> Void)?
    let trailing: () -> Trailing
    let banner: () -> Banner
    let content: () -> Content
    private let plain: Bool
    private let line: AnyView?
    @State private var small = false
    @State private var past: Bool

    init(_ tab: String, _ title: String, note: String = "", open: (() -> Void)? = nil, refresh: (() async -> Void)? = nil,
         plain: Bool = false, line: AnyView? = nil,
         @ViewBuilder trailing: @escaping () -> Trailing, @ViewBuilder banner: @escaping () -> Banner,
         @ViewBuilder content: @escaping () -> Content) {
        self.tab = tab
        self.title = title
        self.note = note
        self.open = open
        self.refresh = refresh
        self.plain = plain
        self.line = line
        _past = State(initialValue: plain)
        self.trailing = trailing
        self.banner = banner
        self.content = content
    }

    var body: some View {
        VStack(spacing: 0) {
            top
            if let line {
                line.padding(.horizontal, V2.side).padding(.bottom, 4)
                    .foregroundStyle(past ? Skin.ink : Color.white).background(past ? Skin.page : Skin.top)
            }
            ScrollViewReader { roll in
            ScrollView {
                VStack(alignment: .leading, spacing: 0) {
                    if !plain { section }
                    content()
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(.bottom, 24)
                .id("v2.top")
            }
            .onReceive(NotificationCenter.default.publisher(for: .v2Top)) { _ in withAnimation(.snappy(duration: 0.3)) { roll.scrollTo("v2.top", anchor: .top) } }
            .v2Moved { on in if on != small { withAnimation(.snappy(duration: 0.2)) { small = on } } }
            .shrinksBar()
            .v2Refresh(refresh)
            }
        }
        .coordinateSpace(.named("v2.page"))
        .background(Skin.page)
        .foregroundStyle(Skin.ink)
        .environment(\.topKind, .tab)
        .onChange(of: past, initial: true) { _, on in TabState.shared.whiteTop(tab, on) }
        .onAppear { TabState.shared.whiteTop(tab, past) }
        .onDisappear { if !plain { TabState.shared.whiteTop(tab, false) } }
    }

    private var section: some View {
        VStack(alignment: .leading, spacing: 0) { banner() }
            .foregroundStyle(.white)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background { Skin.top.padding(.top, -900) }
            .environment(\.topKind, .opened)
            .onGeometryChange(for: Bool.self) { $0.frame(in: .named("v2.page")).maxY < 48 } action: { on in
                if on != past { withAnimation(.easeOut(duration: 0.15)) { past = on } }
            }
    }

    private var top: some View {
        HStack(alignment: .center, spacing: 8) {
            if let open {
                Button { V2.haptic(); open() } label: { name.contentShape(Rectangle()) }
                    .buttonStyle(PressStyle())
                    .accessibilityHint("Month, year and life")
            } else {
                name
            }
            Spacer(minLength: 6)
            if tab != "updates" { V2NowChip() }
            trailing()
        }
        .frame(height: small ? 44 : 56)
        .padding(.horizontal, V2.side)
        .foregroundStyle(past ? Skin.ink : Color.white)
        .background { (past ? Skin.page : Skin.top).ignoresSafeArea(edges: .top) }
        .environment(\.topKind, past ? .tab : .opened)
    }

    private var name: some View {
        HStack(alignment: .firstTextBaseline, spacing: 10) {
            HStack(alignment: .firstTextBaseline, spacing: 6) {
                Text(title).font(.system(size: small ? 19 : 28, weight: .semibold)).kerning(-0.6)
                if open != nil { Image(systemName: "chevron.down").font(.system(size: small ? 12 : 15, weight: .semibold)).opacity(0.8) }
            }
            .layoutPriority(1)
            if !note.isEmpty && !small { Text(note).font(.system(size: 16)).opacity(0.85).minimumScaleFactor(0.75) }
        }
        .lineLimit(1)
        .frame(minHeight: 44)
        .accessibilityElement(children: .combine)
        .accessibilityAddTraits(.isHeader)
    }
}

extension V2TabPage where Banner == EmptyView {
    init(_ tab: String, _ title: String, note: String = "", open: (() -> Void)? = nil, refresh: (() async -> Void)? = nil, line: AnyView? = nil,
         @ViewBuilder trailing: @escaping () -> Trailing, @ViewBuilder content: @escaping () -> Content) {
        self.init(tab, title, note: note, open: open, refresh: refresh, plain: true, line: line, trailing: trailing, banner: { EmptyView() }, content: content)
    }
}

struct V2ActiveRow<Trailing: View>: View {
    let icon: String
    let title: String
    let line: String
    let live: Bool
    let trailing: () -> Trailing

    init(icon: String, title: String, line: String, live: Bool, @ViewBuilder trailing: @escaping () -> Trailing) {
        self.icon = icon
        self.title = title
        self.line = line
        self.live = live
        self.trailing = trailing
    }

    var body: some View {
        HStack(spacing: 14) {
            Image(systemName: icon).font(.system(size: 18, weight: .semibold))
                .foregroundStyle(live ? Color.white : Skin.ink)
                .frame(width: 44, height: 44)
                .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(live ? Skin.red : Skin.page))
                .accessibilityHidden(true)
            VStack(alignment: .leading, spacing: 2) {
                Text(title).font(.system(size: 19, weight: .semibold)).kerning(-0.2).lineLimit(1).minimumScaleFactor(0.8)
                if !line.isEmpty { Text(line).font(.system(size: 15)).foregroundStyle(Skin.mut).lineLimit(1) }
            }
            Spacer(minLength: 6)
            trailing().font(.system(size: 16, weight: .semibold)).monospacedDigit().fixedSize()
        }
        .foregroundStyle(Skin.ink)
        .padding(.horizontal, V2.side)
        .frame(maxWidth: .infinity, minHeight: 74, alignment: .leading)
    }
}

struct V2BannerRow<Trailing: View>: View {
    let icon: String
    let title: String
    var line: String
    let trailing: () -> Trailing

    init(icon: String, title: String, line: String = "", @ViewBuilder trailing: @escaping () -> Trailing) {
        self.icon = icon
        self.title = title
        self.line = line
        self.trailing = trailing
    }

    var body: some View {
        HStack(spacing: 14) {
            Image(systemName: icon).font(.system(size: 18, weight: .semibold))
                .frame(width: 44, height: 44)
                .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(Color.white.opacity(0.2)))
                .accessibilityHidden(true)
            VStack(alignment: .leading, spacing: 1) {
                Text(title).font(.system(size: 20, weight: .semibold)).kerning(-0.3).lineLimit(1).minimumScaleFactor(0.8)
                if !line.isEmpty { Text(line).font(.system(size: 15)).opacity(0.88).lineLimit(1).minimumScaleFactor(0.9) }
            }
            Spacer(minLength: 6)
            trailing()
        }
        .foregroundStyle(.white)
        .padding(.horizontal, V2.side)
        .frame(maxWidth: .infinity, minHeight: 66, alignment: .leading)
        .contentShape(Rectangle())
    }
}

struct V2BannerButton: View {
    let title: String
    let action: () -> Void

    init(_ title: String, action: @escaping () -> Void) {
        self.title = title
        self.action = action
    }

    var body: some View {
        Button { V2.haptic(); action() } label: {
            Text(title).font(.system(size: 15, weight: .semibold)).lineLimit(1).foregroundStyle(Color.white)
                .padding(.horizontal, 14)
                .frame(height: 38)
                .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(Skin.red))
                .frame(minHeight: 44)
                .contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
    }
}

struct V2OpenedPage<Trailing: View, Content: View>: View {
    let title: String
    var sub: String
    var backIcon: String
    let back: () -> Void
    let trailing: () -> Trailing
    let content: () -> Content

    init(_ title: String, sub: String = "", backIcon: String = "chevron.left", back: @escaping () -> Void,
         @ViewBuilder trailing: @escaping () -> Trailing, @ViewBuilder content: @escaping () -> Content) {
        self.title = title
        self.sub = sub
        self.backIcon = backIcon
        self.back = back
        self.trailing = trailing
        self.content = content
    }

    var body: some View {
        VStack(spacing: 0) {
            V2OpenedTop(title, sub: sub, backIcon: backIcon, back: back, trailing: trailing)
            ScrollView {
                VStack(alignment: .leading, spacing: 0) { content() }
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .padding(.bottom, 32)
            }
            .shrinksBar()
        }
        .background(Skin.page)
        .foregroundStyle(Skin.ink)
        .toolbar(.hidden, for: .navigationBar)
        .environment(\.topKind, .opened)
    }
}

extension V2OpenedPage where Trailing == EmptyView {
    init(_ title: String, sub: String = "", backIcon: String = "chevron.left", back: @escaping () -> Void,
         @ViewBuilder content: @escaping () -> Content) {
        self.init(title, sub: sub, backIcon: backIcon, back: back, trailing: { EmptyView() }, content: content)
    }
}

struct V2OpenedTop<Trailing: View>: View {
    let title: String
    var sub: String
    var backIcon: String
    let back: () -> Void
    let trailing: () -> Trailing

    init(_ title: String, sub: String = "", backIcon: String = "chevron.left", back: @escaping () -> Void,
         @ViewBuilder trailing: @escaping () -> Trailing) {
        self.title = title
        self.sub = sub
        self.backIcon = backIcon
        self.back = back
        self.trailing = trailing
    }

    var body: some View {
        HStack(spacing: 6) {
            Button { V2.haptic(); back() } label: {
                Image(systemName: backIcon).font(.system(size: 19, weight: .semibold)).frame(width: 40, height: 44)
                    .contentShape(Rectangle())
            }
            .buttonStyle(PressStyle())
            .accessibilityLabel("Back")
            VStack(alignment: .leading, spacing: 1) {
                Text(title).font(.system(size: 20, weight: .semibold)).kerning(-0.3).accessibilityAddTraits(.isHeader)
                if !sub.isEmpty { Text(sub).font(.system(size: 13)).opacity(0.8) }
            }
            .lineLimit(1)
            Spacer(minLength: 8)
            trailing()
        }
        .foregroundStyle(.white)
        .padding(.leading, 8)
        .padding(.trailing, 16)
        .frame(height: 56)
        .background(Skin.top)
        .environment(\.topKind, .opened)
    }
}

extension View {
    @ViewBuilder func v2Moved(_ say: @escaping (Bool) -> Void) -> some View {
        if #available(iOS 18.0, *) {
            onScrollGeometryChange(for: Bool.self) { g in g.contentOffset.y + g.contentInsets.top > 28 } action: { _, on in say(on) }
        } else {
            self
        }
    }

    @ViewBuilder fileprivate func v2Refresh(_ go: (() async -> Void)?) -> some View {
        if let go { refreshable { await go() } } else { self }
    }
}

struct V2Hero<Buttons: View>: View {
    let line: String
    let value: String
    var unit: String
    var part: Double?
    var note: String
    let buttons: () -> Buttons

    init(_ line: String, value: String, unit: String = "", part: Double? = nil, note: String = "",
         @ViewBuilder buttons: @escaping () -> Buttons) {
        self.line = line
        self.value = value
        self.unit = unit
        self.part = part
        self.note = note
        self.buttons = buttons
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            if !line.isEmpty { Text(line).font(.system(size: 16, weight: .medium)).padding(.bottom, 4) }
            HStack(alignment: .firstTextBaseline, spacing: 7) {
                Text(value).font(.system(size: 34, weight: .semibold)).kerning(-0.8).monospacedDigit()
                    .lineLimit(2).minimumScaleFactor(0.6).contentTransition(.numericText())
                if !unit.isEmpty { Text(unit).font(.system(size: 18, weight: .semibold)).lineLimit(1) }
            }
            if let part { V2Meter(part, on: .white, off: .white.opacity(0.3), height: 7).padding(.top, 12) }
            if !note.isEmpty { Text(note).font(.system(size: 16)).padding(.top, 9).fixedSize(horizontal: false, vertical: true) }
            HStack(spacing: 8) { buttons() }.padding(.top, 16)
        }
        .foregroundStyle(.white)
        .padding(.horizontal, V2.side)
        .padding(.top, 14)
        .padding(.bottom, 20)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Skin.top)
    }
}

extension V2Hero where Buttons == EmptyView {
    init(_ line: String, value: String, unit: String = "", part: Double? = nil, note: String = "") {
        self.init(line, value: value, unit: unit, part: part, note: note) { EmptyView() }
    }
}

struct V2Button: View {
    enum Tone { case red, dark, gray }
    let title: String
    var icon: String?
    var tone: Tone
    let action: () -> Void

    init(_ title: String, icon: String? = nil, _ tone: Tone = .red, action: @escaping () -> Void) {
        self.title = title
        self.icon = icon
        self.tone = tone
        self.action = action
    }

    var body: some View {
        Button { V2.haptic(); action() } label: {
            HStack(spacing: 7) {
                if let icon { Image(systemName: icon).font(.system(size: 15, weight: .semibold)) }
                Text(title).font(.system(size: 16, weight: .semibold)).lineLimit(1).minimumScaleFactor(0.8)
            }
            .foregroundStyle(ink)
            .padding(.horizontal, 12)
            .frame(maxWidth: .infinity, minHeight: 46)
            .background(RoundedRectangle(cornerRadius: 14, style: .continuous).fill(ground))
            .contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
    }

    private var ground: Color {
        switch tone {
        case .dark: return Skin.second
        case .red: return Skin.red
        case .gray: return Skin.grayButton
        }
    }

    private var ink: Color {
        switch tone {
        case .dark, .red: return .white
        case .gray: return Skin.ink
        }
    }
}

struct V2Tiles: View {
    struct Tile: Identifiable {
        var id: String { label }
        var label: String
        var icon: String?
        var value: String
        var unit = ""
        var sub: String = ""
        var art: V2Art?
        var hot = false
        var add: (() -> Void)?
        var open: (() -> Void)?
    }

    var columns = 2
    var height: CGFloat = 116
    let tiles: [Tile]

    var body: some View {
        LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 0), count: columns), spacing: 0) {
            ForEach(Array(tiles.enumerated()), id: \.element.id) { i, t in cell(t, i) }
        }
    }

    private var high: Bool { tiles.contains { $0.art != nil } }

    private func cell(_ t: Tile, _ i: Int) -> some View {
        let odd = (i / columns + i % columns) % 2 == 1
        let up = high
        return Button { if let go = t.open { V2.haptic(); go() } } label: {
            VStack(alignment: .leading, spacing: 0) {
                HStack(spacing: 7) {
                    if let icon = t.icon { Image(systemName: icon).font(.system(size: 14, weight: .semibold)).frame(width: 18) }
                    Text(t.label).font(.system(size: 15.5, weight: .medium)).lineLimit(1).minimumScaleFactor(0.8)
                }
                if !up { Spacer(minLength: 6) }
                HStack(alignment: .firstTextBaseline, spacing: 5) {
                    Text(t.value).font(.system(size: columns > 2 ? 21 : 26, weight: .semibold)).kerning(-0.7).monospacedDigit()
                        .minimumScaleFactor(0.6).layoutPriority(1)
                        .contentTransition(.numericText()).animation(Live.still ? nil : Live.spring, value: t.value)
                    if !t.unit.isEmpty {
                        Text(t.unit).font(.system(size: 14.5, weight: .medium)).minimumScaleFactor(0.75)
                            .foregroundStyle(t.hot ? Color.white.opacity(0.85) : Skin.mut)
                    }
                }
                .lineLimit(1)
                .padding(.top, up ? 5 : 0)
                if !t.sub.isEmpty {
                    Text(t.sub).font(.system(size: 14)).foregroundStyle(t.hot ? Color.white.opacity(0.85) : Skin.mut)
                        .lineLimit(1).minimumScaleFactor(0.8).padding(.top, 2)
                }
                if let art = t.art {
                    Spacer(minLength: 6)
                    drawing(art, t.hot)
                } else if up {
                    Spacer(minLength: 0)
                }
            }
            .foregroundStyle(t.hot ? Color.white : Skin.ink)
            .padding(.leading, i % columns == 0 ? V2.side : 16)
            .padding(.trailing, 12)
            .padding(.top, 14)
            .padding(.bottom, t.art?.stands == true ? 0 : 14)
            .frame(maxWidth: .infinity, minHeight: height, maxHeight: height, alignment: .leading)
            .overlay(alignment: .bottomTrailing) {
                if case .dial? = t.art, let art = t.art {
                    V2ArtView(art: art, ink: t.hot ? .white : Skin.ink, lit: t.hot ? .white : Skin.red, rest: (t.hot ? Color.white : Skin.ink).opacity(0.22))
                        .padding(14)
                }
            }
            .background(t.hot ? Skin.red : odd ? Skin.soft2 : Skin.soft)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .allowsHitTesting(t.open != nil)
        .accessibilityRemoveTraits(t.open == nil ? .isButton : [])
        .overlay(alignment: .topTrailing) {
            if let add = t.add {
                Button { V2.haptic(); add() } label: {
                    Image(systemName: "plus").font(.system(size: 15, weight: .semibold)).foregroundStyle(Skin.ink)
                        .frame(width: 38, height: 38)
                        .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(Skin.page))
                        .padding(8).contentShape(Rectangle())
                }
                .buttonStyle(PressStyle())
                .accessibilityLabel("Add " + t.label.lowercased())
            }
        }
        .accessibilityElement(children: .combine)
    }

    @ViewBuilder private func drawing(_ a: V2Art, _ hot: Bool) -> some View {
        if case .dial = a { EmptyView() } else {
            V2ArtView(art: a, ink: hot ? .white : Skin.ink, lit: hot ? .white : Skin.red, rest: (hot ? Color.white : Skin.ink).opacity(0.2))
        }
    }
}

struct V2Section<Content: View>: View {
    let title: String
    var count: String
    var link: String
    var go: (() -> Void)?
    var edit: String
    var onEdit: (() -> Void)?
    let content: () -> Content

    init(_ title: String, count: String = "", link: String = "", go: (() -> Void)? = nil, edit: String = "", onEdit: (() -> Void)? = nil,
         @ViewBuilder content: @escaping () -> Content) {
        self.title = title
        self.count = count
        self.link = link
        self.go = go
        self.edit = edit
        self.onEdit = onEdit
        self.content = content
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack(alignment: .firstTextBaseline) {
                Text(title).font(.system(size: 19, weight: .semibold)).kerning(-0.3).accessibilityAddTraits(.isHeader)
                Spacer(minLength: 8)
                if !count.isEmpty { Text(count).font(.system(size: 15)).foregroundStyle(Skin.mut).monospacedDigit() }
                if !edit.isEmpty, let onEdit { V2Link(edit, go: onEdit) }
                if !link.isEmpty, let go { V2Link(link, go: go) }
            }
            .frame(minHeight: 36)
            .padding(.horizontal, V2.side)
            .padding(.top, 20)
            .padding(.bottom, 4)
            content()
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

struct V2Link: View {
    let title: String
    let go: () -> Void

    init(_ title: String, go: @escaping () -> Void) {
        self.title = title
        self.go = go
    }

    var body: some View {
        Button { V2.haptic(); go() } label: {
            Text(title).font(.system(size: 16, weight: .medium)).foregroundStyle(Skin.act).lineLimit(1)
                .padding(.vertical, 8).padding(.leading, 12).contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

struct V2Names<T: Hashable>: View {
    let names: [(T, String)]
    @Binding var pick: T
    var count = ""
    var link = ""
    var go: () -> Void = {}

    var body: some View {
        HStack(alignment: .firstTextBaseline, spacing: 0) {
            ForEach(Array(names.enumerated()), id: \.offset) { _, n in
                let on = n.0 == pick
                Button {
                    guard !on else { return }
                    V2.haptic()
                    withAnimation(.snappy(duration: 0.2)) { pick = n.0 }
                } label: {
                    Text(n.1).font(.system(size: 19, weight: .semibold)).kerning(-0.3).lineLimit(1)
                        .foregroundStyle(on ? Skin.ink : Skin.mut.opacity(0.6))
                        .padding(.trailing, 18)
                        .frame(minHeight: 44)
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .accessibilityAddTraits(on ? [.isHeader, .isSelected] : [])
            }
            Spacer(minLength: 8)
            if !count.isEmpty { Text(count).font(.system(size: 15)).foregroundStyle(Skin.mut).monospacedDigit() }
            if !link.isEmpty { V2Link(link, go: go) }
        }
        .padding(.horizontal, V2.side)
    }
}

struct V2Row<Trailing: View>: View {
    enum Lead { case none, time(String), icon(String), letter(String) }
    let title: String
    var sub: String
    var lead: Lead
    var last: Bool
    var action: (() -> Void)?
    let trailing: () -> Trailing

    init(_ title: String, sub: String = "", lead: Lead = .none, last: Bool = false, action: (() -> Void)? = nil,
         @ViewBuilder trailing: @escaping () -> Trailing) {
        self.title = title
        self.sub = sub
        self.lead = lead
        self.last = last
        self.action = action
        self.trailing = trailing
    }

    var body: some View {
        if let action {
            Button { V2.haptic(); action() } label: { row }.buttonStyle(V2RowPress())
        } else {
            row
        }
    }

    private var inset: CGFloat {
        switch lead {
        case .none: return 0
        case .time: return 64
        case .icon, .letter: return 58
        }
    }

    private var row: some View {
        HStack(spacing: 0) {
            front.frame(width: inset, alignment: .leading)
            VStack(alignment: .leading, spacing: 2) {
                Text(title).font(.system(size: 17, weight: .medium)).lineLimit(2)
                if !sub.isEmpty { Text(sub).font(.system(size: 15)).foregroundStyle(Skin.mut).lineLimit(2) }
            }
            .multilineTextAlignment(.leading)
            Spacer(minLength: 10)
            trailing()
        }
        .foregroundStyle(Skin.ink)
        .padding(.vertical, 11)
        .frame(minHeight: 62)
        .overlay(alignment: .bottom) { if !last { Rectangle().fill(Skin.hair).frame(height: 1).padding(.leading, inset) } }
        .padding(.horizontal, V2.side)
        .contentShape(Rectangle())
    }

    @ViewBuilder private var front: some View {
        switch lead {
        case .none: EmptyView()
        case .time(let t): Text(t).font(.system(size: 16)).monospacedDigit().foregroundStyle(Skin.mut)
        case .icon(let n):
            Image(systemName: n).font(.system(size: 17, weight: .semibold)).frame(width: 44, height: 44)
                .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(Skin.soft))
        case .letter(let s):
            Text(s).font(.system(size: 16, weight: .semibold)).frame(width: 44, height: 44).background(Circle().fill(Skin.soft2))
        }
    }
}

extension V2Row where Trailing == V2Go {
    init(_ title: String, sub: String = "", lead: Lead = .none, value: String = "", last: Bool = false, action: @escaping () -> Void) {
        self.init(title, sub: sub, lead: lead, last: last, action: action) { V2Go(value: value) }
    }
}

struct V2Go: View {
    var value = ""
    var body: some View {
        HStack(spacing: 8) {
            if !value.isEmpty { Text(value).font(.system(size: 16)).foregroundStyle(Skin.mut).monospacedDigit().lineLimit(1) }
            Image(systemName: "chevron.right").font(.system(size: 13, weight: .semibold)).foregroundStyle(Skin.mut)
        }
    }
}

struct V2RowPress: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label.background(configuration.isPressed ? Skin.soft : Color.clear)
    }
}

struct V2Check: View {
    enum State { case done, off, open }
    let state: State

    var body: some View {
        RoundedRectangle(cornerRadius: 7, style: .continuous)
            .fill(state == .done ? Skin.ink : Skin.soft2)
            .frame(width: 26, height: 26)
            .overlay {
                if state != .open {
                    Image(systemName: state == .done ? "checkmark" : "xmark").font(.system(size: 13, weight: .semibold))
                        .foregroundStyle(state == .done ? Skin.page : Skin.ink)
                }
            }
            .accessibilityLabel(state == .done ? "Done" : state == .off ? "Cancelled" : "Not done")
    }
}

struct V2Segments<T: Hashable>: View {
    let options: [(T, String)]
    @Binding var pick: T

    var body: some View {
        HStack(spacing: 0) {
            ForEach(Array(options.enumerated()), id: \.offset) { _, o in
                let on = o.0 == pick
                Button {
                    V2.haptic()
                    withAnimation(.snappy(duration: 0.2)) { pick = o.0 }
                } label: {
                    Text(o.1).font(.system(size: 15.5, weight: on ? .semibold : .medium)).lineLimit(1).minimumScaleFactor(0.8)
                        .foregroundStyle(on ? Skin.page : Skin.mut)
                        .frame(maxWidth: .infinity, minHeight: 40)
                        .background(RoundedRectangle(cornerRadius: 11, style: .continuous).fill(on ? Skin.ink : Color.clear))
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .accessibilityAddTraits(on ? .isSelected : [])
            }
        }
        .padding(3)
        .background(RoundedRectangle(cornerRadius: 14, style: .continuous).fill(Skin.soft))
        .padding(.horizontal, V2.side)
    }
}

struct V2Chips: View {
    let chips: [(key: String, name: String, count: Int)]
    @Binding var pick: String

    var body: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 7) {
                ForEach(chips, id: \.key) { c in
                    let on = c.key == pick
                    Button { V2.haptic(); pick = c.key } label: {
                        HStack(spacing: 6) {
                            Text(c.name).font(.system(size: 16, weight: .semibold))
                            if c.count > 0 { Text("\(c.count)").font(.system(size: 16, weight: .medium)).opacity(0.6) }
                        }
                        .foregroundStyle(on ? Skin.page : Skin.ink)
                        .padding(.horizontal, 14).frame(height: 40)
                        .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(on ? Skin.ink : Skin.soft))
                    }
                    .buttonStyle(.plain)
                    .accessibilityAddTraits(on ? .isSelected : [])
                }
            }
            .padding(.horizontal, V2.side)
        }
    }
}

struct V2Notice: View {
    var icon: String?
    let title: String
    var sub = ""
    let button: String
    let action: () -> Void

    var body: some View {
        HStack(spacing: 14) {
            if let icon { Image(systemName: icon).font(.system(size: 18, weight: .semibold)).frame(width: 26) }
            VStack(alignment: .leading, spacing: 1) {
                Text(title).font(.system(size: 16, weight: .semibold))
                if !sub.isEmpty { Text(sub).font(.system(size: 14)).foregroundStyle(Skin.mut) }
            }
            Spacer(minLength: 8)
            Button { V2.haptic(); action() } label: {
                Text(button).font(.system(size: 15, weight: .semibold)).foregroundStyle(Skin.page)
                    .padding(.horizontal, 15).frame(height: 40)
                    .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(Skin.ink))
            }
            .buttonStyle(PressStyle())
        }
        .padding(.horizontal, V2.side).padding(.vertical, 14)
        .frame(maxWidth: .infinity)
        .background(Skin.soft)
    }
}

struct V2Empty: View {
    let title: String
    var text = ""
    var button = ""
    var action: (() -> Void)?

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(title).font(.system(size: 17, weight: .semibold))
            if !text.isEmpty { Text(text).font(.system(size: 15)).foregroundStyle(Skin.mut).fixedSize(horizontal: false, vertical: true) }
            if !button.isEmpty, let action { V2Button(button, .red, action: action).padding(.top, 8) }
        }
        .padding(.horizontal, V2.side).padding(.vertical, 18)
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

struct V2Meter: View {
    let part: Double
    var on: Color
    var off: Color
    var height: CGFloat
    @State private var up = false

    init(_ part: Double, on: Color = Skin.ink, off: Color = Skin.soft2, height: CGFloat = 8) {
        self.part = part.isFinite ? min(1, max(0, part)) : 0
        self.on = on
        self.off = off
        self.height = height
    }

    var body: some View {
        GeometryReader { g in
            ZStack(alignment: .leading) {
                RoundedRectangle(cornerRadius: height / 3).fill(off)
                RoundedRectangle(cornerRadius: height / 3).fill(on).frame(width: g.size.width * CGFloat(up || Live.still ? part : 0))
            }
        }
        .frame(height: height)
        .animation(.easeOut(duration: 0.4), value: part)
        .animation(.easeOut(duration: 0.6), value: up)
        .onAppear { up = true }
        .accessibilityHidden(true)
    }
}

struct V2Columns: View {
    let values: [Double]
    let labels: [String]
    var lit: Int?
    var goal: Double?
    var height: CGFloat = 120
    var onTop = false
    var pick: ((Int) -> Void)?
    @State private var up = false

    var body: some View {
        let top = max(values.max() ?? 0, goal ?? 0, 0.0001)
        VStack(spacing: 8) {
            GeometryReader { g in
                let n = max(1, values.count), gap: CGFloat = n > 14 ? 2 : 5
                let w = (g.size.width - gap * CGFloat(n - 1)) / CGFloat(n)
                ZStack(alignment: .bottomLeading) {
                    ForEach(values.indices, id: \.self) { i in
                        let h = max(3, g.size.height * CGFloat(max(0, values[i]) / top))
                        Rectangle().fill(i == lit ? (onTop ? Color.white : Skin.red) : (onTop ? Color.white.opacity(0.35) : Skin.soft2))
                            .frame(width: w, height: up || Live.still ? h : 3).offset(x: CGFloat(i) * (w + gap))
                            .animation(Live.come(i, of: n), value: up)
                    }
                    if let goal, goal > 0 {
                        Line().stroke(onTop ? Color.white : Skin.ink, style: StrokeStyle(lineWidth: 1, dash: [3, 4]))
                            .frame(height: 1).offset(y: -g.size.height * CGFloat(goal / top))
                    }
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .bottomLeading)
                .contentShape(Rectangle())
                .onTapGesture { p in choose(Int(p.x / (w + gap))) }
                .modifier(LiveTrace(at: { x in choose(Int(x / (w + gap))) }))
                .allowsHitTesting(pick != nil)
            }
            .frame(height: height)
            .onAppear { up = true }
            if !labels.isEmpty {
                HStack(spacing: 0) {
                    ForEach(Array(labels.enumerated()), id: \.offset) { i, l in
                        Text(l).font(.system(size: 13, weight: i == lit ? .semibold : .regular))
                            .foregroundStyle(onTop ? Color.white : i == lit ? Skin.ink : Skin.mut).frame(maxWidth: .infinity)
                    }
                }
            }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("Chart, \(values.count) values")
    }

    private func choose(_ n: Int) {
        let i = min(values.count - 1, max(0, n))
        guard let pick, !values.isEmpty, i != lit else { return }
        V2.haptic()
        withAnimation(Live.still ? nil : .snappy(duration: 0.18)) { pick(i) }
    }

    private struct Line: Shape {
        func path(in r: CGRect) -> Path { var p = Path(); p.move(to: CGPoint(x: 0, y: r.midY)); p.addLine(to: CGPoint(x: r.maxX, y: r.midY)); return p }
    }
}

struct V2Curve: View {
    let values: [Double]
    var goal: Double?
    var color: Color = Skin.ink
    var height: CGFloat = 150
    var picked: Int?
    var pick: ((Int?) -> Void)?

    var body: some View {
        let all = values + (goal.map { [$0] } ?? [])
        let lo = all.min() ?? 0, hi = all.max() ?? 1, span = max(hi - lo, 0.0001)
        GeometryReader { g in
            let w = g.size.width, h = g.size.height - 8
            let at: (Int) -> CGPoint = { i in
                CGPoint(x: values.count < 2 ? w / 2 : w * CGFloat(i) / CGFloat(values.count - 1), y: 4 + h * CGFloat(1 - (values[i] - lo) / span))
            }
            ZStack {
                if let goal {
                    Path { p in let y = 4 + h * CGFloat(1 - (goal - lo) / span); p.move(to: CGPoint(x: 0, y: y)); p.addLine(to: CGPoint(x: w, y: y)) }
                        .stroke(color.opacity(0.45), style: StrokeStyle(lineWidth: 1, dash: [3, 4]))
                }
                Path { p in for i in values.indices { if i == 0 { p.move(to: at(i)) } else { p.addLine(to: at(i)) } } }
                    .stroke(color, style: StrokeStyle(lineWidth: 2.4, lineCap: .round, lineJoin: .round))
                if let i = picked ?? (values.isEmpty ? nil : values.count - 1), values.indices.contains(i) {
                    if picked != nil {
                        Path { p in p.move(to: CGPoint(x: at(i).x, y: 0)); p.addLine(to: CGPoint(x: at(i).x, y: g.size.height)) }
                            .stroke(color.opacity(0.3), lineWidth: 1)
                    }
                    Circle().fill(color).frame(width: 9, height: 9).position(at(i))
                }
            }
            .contentShape(Rectangle())
            .simultaneousGesture(DragGesture(minimumDistance: 0)
                .onChanged { v in
                    guard let pick, values.count > 1 else { return }
                    let i = Int((v.location.x / max(1, w) * CGFloat(values.count - 1)).rounded())
                    pick(min(values.count - 1, max(0, i)))
                }
                .onEnded { _ in pick?(nil) }, including: pick == nil ? .none : .all)
        }
        .frame(height: height)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("Chart, \(values.count) values")
    }
}
