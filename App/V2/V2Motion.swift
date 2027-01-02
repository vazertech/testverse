import SwiftUI

enum Mo {
    static let faint = Skin.ink.opacity(0.14)
    static let spring = Animation.spring(response: 0.5, dampingFraction: 0.78)
    @MainActor static var still: Bool { UIAccessibility.isReduceMotionEnabled }
}

struct MoCard<Content: View>: View {
    let label: String
    let side: String
    let tall: Bool
    let content: () -> Content

    init(_ label: String = "", side: String = "", tall: Bool = false, @ViewBuilder content: @escaping () -> Content) {
        self.label = label
        self.side = side
        self.tall = tall
        self.content = content
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            if !label.isEmpty || !side.isEmpty {
                HStack(spacing: 8) {
                    Text(label)
                    Spacer(minLength: 8)
                    Text(side).monospacedDigit().contentTransition(.numericText())
                }
                .font(.system(size: 15, weight: .medium)).lineLimit(1).minimumScaleFactor(0.8)
                .foregroundStyle(Skin.mut)
                .padding(.bottom, 12)
            }
            content()
        }
        .padding(.horizontal, V2.side)
        .padding(.vertical, 18)
        .frame(maxWidth: .infinity, maxHeight: tall ? .infinity : nil, alignment: .topLeading)
        .background(Skin.soft)
        .foregroundStyle(Skin.ink)
    }
}

struct MoWords: View {
    struct Part: Hashable {
        var text: String
        var dim = false
        init(_ text: String, dim: Bool = false) { self.text = text; self.dim = dim }
    }
    let parts: [Part]
    var size: CGFloat = 28

    init(_ parts: [Part], size: CGFloat = 28) { self.parts = parts; self.size = size }
    init(_ text: String, size: CGFloat = 28) { self.init([Part(text)], size: size) }

    var body: some View {
        MoWordsRun(words: parts.flatMap { p in p.text.split(separator: " ").map { Part(String($0), dim: p.dim) } }, size: size)
            .id(parts)
            .accessibilityElement()
            .accessibilityLabel(parts.map(\.text).joined(separator: " "))
    }
}

private struct MoWordsRun: View {
    let words: [MoWords.Part]
    let size: CGFloat
    @State private var shown: Double = 0

    private var all: Double { Double(words.count) + 1 }

    var body: some View {
        MoWordsFace(words: words, size: size, shown: Mo.still ? all : shown)
            .onAppear { withAnimation(.easeOut(duration: 0.3 + 0.07 * Double(words.count))) { shown = all } }
    }
}

private struct MoWordsFace: View, Animatable {
    let words: [MoWords.Part]
    let size: CGFloat
    var shown: Double
    var animatableData: Double {
        get { shown }
        set { shown = newValue }
    }

    private var text: Text {
        var t = Text("")
        for (n, w) in words.enumerated() {
            let k: Double = min(max(shown - Double(n), 0), 1)
            let c: Color = (w.dim ? Skin.mut : Skin.ink).opacity(k)
            t = t + Text(n == 0 ? w.text : " " + w.text).foregroundColor(c)
        }
        return t
    }

    var body: some View {
        text.font(.system(size: size, weight: .semibold)).kerning(-0.5)
            .multilineTextAlignment(.leading)
            .fixedSize(horizontal: false, vertical: true)
            .frame(maxWidth: .infinity, alignment: .leading)
    }
}

struct MoNumber: View {
    let text: String
    var size: CGFloat = 46

    init(_ text: String, size: CGFloat = 46) { self.text = text; self.size = size }

    var body: some View {
        Text(text).font(.system(size: size, weight: .semibold)).kerning(-1).monospacedDigit()
            .lineLimit(1).minimumScaleFactor(0.5)
            .contentTransition(.numericText())
            .animation(Mo.still ? nil : Mo.spring, value: text)
    }
}

struct MoSlide: View {
    let title: String
    var done = "Done"
    var hold: CGFloat = 0
    let action: () -> Void
    @State private var x: CGFloat = 0
    @State private var full = false
    @State private var near = false
    private static let knob: CGFloat = 46

    var body: some View {
        GeometryReader { g in track(max(g.size.width - Self.knob - 8, 1)) }
            .frame(height: Self.knob + 8)
            .accessibilityElement()
            .accessibilityLabel(title)
            .accessibilityAddTraits(.isButton)
            .accessibilityAction { finish() }
    }

    private func track(_ end: CGFloat) -> some View {
        let at: CGFloat = full ? end : min(max(x + hold * end, 0), end)
        let k = Double(at / end)
        return ZStack(alignment: .leading) {
            RoundedRectangle(cornerRadius: 14, style: .continuous).fill(Skin.grayButton)
            RoundedRectangle(cornerRadius: 14, style: .continuous).fill(Skin.red).frame(width: at + Self.knob + 8).opacity(min(k * 8, 1))
            Text(full ? done : title).font(.system(size: 16, weight: .semibold))
                .foregroundStyle(full ? Color.white : Skin.ink.opacity(max(0, 1 - k * 1.8)))
                .frame(maxWidth: .infinity)
                .padding(.leading, full ? 0 : Self.knob)
            RoundedRectangle(cornerRadius: 11, style: .continuous).fill(Color.white).frame(width: Self.knob, height: Self.knob)
                .overlay {
                    Image(systemName: full ? "checkmark" : "chevron.right.2").font(.system(size: 18, weight: .semibold))
                        .foregroundStyle(Color.black).contentTransition(.symbolEffect(.replace))
                }
                .overlay { if full && !Mo.still { MoBurst() } }
                .offset(x: at + 4)
        }
        .contentShape(Rectangle())
        .onTapGesture { nudge() }
        .modifier(PulsePan(right: true, left: false, moved: { t in move(t, end) }, ended: { release(end) }))
    }

    private func move(_ t: CGFloat, _ end: CGFloat) {
        guard !full else { return }
        x = min(max(t, 0), end)
        let there = x > end * 0.7
        if there != near { near = there; V2.haptic() }
    }

    private func release(_ end: CGFloat) {
        guard !full else { return }
        if x > end * 0.7 { finish() } else { withAnimation(Mo.spring) { x = 0 } }
    }

    private func nudge() {
        guard !full, x == 0 else { return }
        V2.haptic()
        withAnimation(.easeOut(duration: 0.16)) { x = 34 }
        withAnimation(Mo.spring.delay(0.16)) { x = 0 }
    }

    private func finish() {
        guard !full else { return }
        Haptic.done()
        withAnimation(.snappy(duration: 0.28)) { full = true }
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: 620_000_000)
            withAnimation(Mo.spring) { action() }
            x = 0
            full = false
            near = false
        }
    }
}

struct MoBurst: View {
    @State private var out = false

    var body: some View {
        ZStack {
            ForEach(0..<10, id: \.self) { i in
                Circle().fill(Skin.red).frame(width: 6, height: 6)
                    .offset(y: out ? -50 : -18)
                    .opacity(out ? 0 : 1)
                    .rotationEffect(.degrees(Double(i) * 36))
            }
        }
        .allowsHitTesting(false)
        .accessibilityHidden(true)
        .onAppear { withAnimation(.easeOut(duration: 0.55)) { out = true } }
    }
}

struct MoRound: View {
    let icon: String
    let label: String
    let action: () -> Void

    init(_ icon: String, _ label: String, action: @escaping () -> Void) {
        self.icon = icon
        self.label = label
        self.action = action
    }

    var body: some View {
        Button { V2.haptic(); action() } label: {
            Image(systemName: icon).font(.system(size: 19, weight: .semibold))
                .frame(width: 54, height: 54).background(RoundedRectangle(cornerRadius: 14, style: .continuous).fill(Skin.grayButton)).contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
        .accessibilityLabel(label)
    }
}

struct MoPill: View {
    let title: String
    var main = false
    let action: () -> Void

    init(_ title: String, main: Bool = false, action: @escaping () -> Void) {
        self.title = title
        self.main = main
        self.action = action
    }

    var body: some View { V2Button(title, main ? .red : .gray, action: action) }
}

struct MoPieces: View {
    let done: Int
    let all: Int

    var body: some View {
        HStack(spacing: 4) {
            ForEach(0..<min(max(all, 1), 12), id: \.self) { i in
                RoundedRectangle(cornerRadius: 3, style: .continuous).fill(Double(i) < lit ? Skin.ink : Mo.faint).frame(height: 8)
            }
        }
        .animation(Mo.still ? nil : Mo.spring, value: done)
        .accessibilityHidden(true)
    }
    private var lit: Double { all <= 12 ? Double(done) : Double(done) / Double(all) * 12 }
}

struct MoColumns: View {
    struct Column: Identifiable, Equatable {
        var id: String
        var name: String
        var need: Int
        var have: Int
    }
    let columns: [Column]
    var pick = ""
    var height: CGFloat = 116
    var words = true
    var tap: ((String) -> Void)?
    @State private var up = false
    @Namespace private var space

    private var top: CGFloat {
        let have: Int = columns.map(\.have).max() ?? 0, need: Int = columns.map(\.need).max() ?? 0
        return CGFloat(max(min(max(need, have), max(have * 2, 120)), 30))
    }
    private func high(_ mins: Int) -> CGFloat { up || Mo.still ? CGFloat(mins) / top * height : 0 }

    var body: some View {
        HStack(alignment: .bottom, spacing: words ? 10 : 5) { ForEach(columns) { c in column(c) } }
            .onAppear { withAnimation(Mo.spring.delay(0.15)) { up = true } }
            .animation(Mo.still ? nil : Mo.spring, value: columns)
    }

    private func column(_ c: Column) -> some View {
        let on = c.id == pick
        let face = VStack(spacing: 8) {
            if words { bubble(c, on) }
            bars(c, on)
            if words {
                Text(c.name).font(.system(size: 13, weight: .medium)).lineLimit(1).minimumScaleFactor(0.75)
                    .foregroundStyle(on ? Skin.ink : Skin.mut)
            }
        }
        .frame(maxWidth: .infinity)
        .contentShape(Rectangle())
        return face
            .onTapGesture { if let tap { V2.haptic(); withAnimation(Mo.spring) { tap(c.id) } } }
            .accessibilityElement()
            .accessibilityLabel(c.name + ", " + Routine.span(c.need) + " of work, " + Routine.span(c.have) + " of slots")
            .accessibilityAddTraits(tap == nil ? [] : .isButton)
    }

    private func bubble(_ c: Column, _ on: Bool) -> some View {
        Text(MoColumns.hours(c.need)).font(.system(size: 14, weight: .semibold)).monospacedDigit().lineLimit(1).fixedSize()
            .contentTransition(.numericText())
            .foregroundStyle(on ? Skin.page : Skin.ink)
            .padding(.horizontal, 9).frame(height: 26)
            .background { if on { RoundedRectangle(cornerRadius: 7, style: .continuous).fill(Skin.ink).matchedGeometryEffect(id: "bubble", in: space) } }
    }

    private func bars(_ c: Column, _ on: Bool) -> some View {
        let cap = Int(top), fits = min(c.need, c.have), over = max(0, min(c.need, cap) - c.have)
        let r: CGFloat = 2
        return ZStack(alignment: .bottom) {
            RoundedRectangle(cornerRadius: r, style: .continuous).fill(Mo.faint).frame(height: max(high(c.have), 6))
            VStack(spacing: 3) {
                if over > 0 { RoundedRectangle(cornerRadius: r, style: .continuous).fill(Skin.red).frame(height: max(high(over) - 3, 4)) }
                RoundedRectangle(cornerRadius: r, style: .continuous).fill(Skin.ink.opacity(words || on || pick.isEmpty ? 1 : 0.45))
                    .frame(height: fits == 0 ? 0 : max(high(fits), 6))
            }
        }
        .frame(height: height, alignment: .bottom)
    }

    static func hours(_ mins: Int) -> String {
        if mins == 0 { return "0" }
        if mins < 60 { return "\(mins) m" }
        let halves = Int((Double(mins) / 30).rounded())
        return "\(halves / 2)" + (halves % 2 == 1 && mins < 1200 ? "½" : "") + " h"
    }
}

struct MoDays: View {
    struct Day: Identifiable, Equatable {
        var id: String
        var letter: String
        var used: Int
        var room: Int
        var end = false
    }
    let days: [Day]
    @State private var up = false
    private static let high: CGFloat = 64

    var body: some View {
        let top = CGFloat(max(days.map(\.room).max() ?? 0, 30))
        HStack(alignment: .bottom, spacing: 8) { ForEach(Array(days.enumerated()), id: \.element.id) { n, d in day(d, n, top) } }
            .onAppear { up = true }
            .accessibilityHidden(true)
    }

    private func day(_ d: Day, _ n: Int, _ top: CGFloat) -> some View {
        let on = up || Mo.still
        let room: CGFloat = max(CGFloat(d.room) / top * Self.high, 4)
        let used: CGFloat = on ? CGFloat(min(d.used, d.room)) / top * Self.high : 0
        return VStack(spacing: 7) {
            ZStack(alignment: .bottom) {
                RoundedRectangle(cornerRadius: 2, style: .continuous).fill(Mo.faint).frame(height: room)
                RoundedRectangle(cornerRadius: 2, style: .continuous).fill(Skin.ink).frame(height: used)
                    .animation(Mo.still ? nil : Mo.spring.delay(0.05 * Double(n)), value: up)
            }
            .frame(height: Self.high, alignment: .bottom)
            Text(d.letter).font(.system(size: 13, weight: .semibold)).foregroundStyle(d.end ? Skin.page : Skin.mut)
                .frame(width: 26, height: 26)
                .background { if d.end { RoundedRectangle(cornerRadius: 7, style: .continuous).fill(Skin.ink) } }
        }
        .frame(maxWidth: .infinity)
    }
}

struct MoSlots: View {
    struct Slot: Identifiable, Equatable {
        var id: String
        var at: String
        var work: String
        var turned: Bool
        var fixed: Bool
    }
    let slots: [Slot]
    let turn: (String, String) -> Void

    var body: some View {
        HStack(alignment: .top, spacing: 6) { ForEach(slots) { s in slot(s) } }
            .animation(Mo.still ? nil : .spring(response: 0.6, dampingFraction: 0.72), value: slots)
    }

    private func slot(_ s: Slot) -> some View {
        Menu {
            ForEach(WorkRule.kinds, id: \.self) { k in
                Button { turn(s.id, k) } label: {
                    if k == s.work { Label(Routine.workNames[k] ?? k, systemImage: "checkmark") } else { Text(Routine.workNames[k] ?? k) }
                }
            }
        } label: {
            VStack(spacing: 6) {
                Image(systemName: MoSlots.icon(s.work)).font(.system(size: 16, weight: .semibold))
                    .foregroundStyle(s.turned ? Skin.page : Skin.ink.opacity(s.fixed ? 0.4 : 1))
                    .frame(maxWidth: .infinity, minHeight: 54)
                    .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(s.turned ? Skin.ink : Skin.page))
                    .rotation3DEffect(.degrees(s.turned && !Mo.still ? 360 : 0), axis: (x: 0, y: 1, z: 0))
                Text(s.at).font(.system(size: 12, weight: .medium)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.7)
                    .foregroundStyle(s.turned ? Skin.ink : Skin.mut)
            }
            .contentShape(Rectangle())
        }
        .disabled(s.fixed)
        .accessibilityLabel(s.at + ", " + (Routine.workNames[s.work] ?? s.work) + (s.turned ? ", changed" : ""))
    }

    static func icon(_ work: String) -> String {
        switch work {
        case "focus": return "brain.head.profile"
        case "team": return "person.2.fill"
        case "mixed": return "square.grid.2x2.fill"
        default: return "laptopcomputer"
        }
    }
}

struct MoRuler: View {
    let steps: [Int]
    @Binding var value: Int
    @State private var pos: CGFloat = 0
    @State private var from: CGFloat?
    private static let gap: CGFloat = 17

    private func near(_ v: Int) -> Int { steps.indices.min { abs(steps[$0] - v) < abs(steps[$1] - v) } ?? 0 }

    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            MoNumber(Routine.span(value), size: 44)
            GeometryReader { g in marks(g.size.width / 2) }
                .frame(height: 52)
                .clipped()
                .contentShape(Rectangle())
                .modifier(PulsePan(right: true, left: true, moved: move, ended: end))
        }
        .onAppear { pos = CGFloat(near(value)) }
        .accessibilityElement()
        .accessibilityLabel("Needs about")
        .accessibilityValue(Routine.span(value))
        .accessibilityAdjustableAction { d in step(d == .increment ? 1 : -1) }
    }

    private func marks(_ mid: CGFloat) -> some View {
        ZStack(alignment: .leading) {
            ForEach(Array(steps.indices), id: \.self) { i in mark(i, mid) }
            Capsule().fill(Skin.red).frame(width: 4, height: 50).offset(x: mid - 2)
        }
        .frame(maxHeight: .infinity)
    }

    private func mark(_ i: Int, _ mid: CGFloat) -> some View {
        let d: CGFloat = CGFloat(i) - pos
        let light: Double = max(0.12, 0.75 - Double(abs(d)) * 0.07)
        return Capsule().fill(Skin.ink.opacity(light)).frame(width: 3, height: steps[i] % 60 == 0 ? 34 : 20)
            .offset(x: mid + d * Self.gap - 1.5)
    }

    private func move(_ t: CGFloat) {
        let was = from ?? pos
        if from == nil { from = was }
        pos = min(max(was - t / Self.gap, 0), CGFloat(steps.count - 1))
        take(Int(pos.rounded()))
    }
    private func end() {
        from = nil
        withAnimation(.snappy(duration: 0.2)) { pos = pos.rounded() }
    }
    private func step(_ n: Int) {
        let i = min(max(near(value) + n, 0), steps.count - 1)
        withAnimation(.snappy(duration: 0.2)) { pos = CGFloat(i) }
        take(i)
    }
    private func take(_ i: Int) {
        guard steps.indices.contains(i), steps[i] != value else { return }
        value = steps[i]
        V2.haptic()
    }
}

struct MoDeck: View {
    let cards: [WorkOffer]
    var under = ""
    var hold: CGFloat = 0
    let take: (WorkOffer) -> Void
    @State private var at = 0
    @State private var x: CGFloat = 0
    @State private var near = false
    @State private var flying = false

    private func card(_ n: Int) -> WorkOffer? { cards.isEmpty ? nil : cards[(at + n) % cards.count] }

    var body: some View {
        VStack(spacing: 16) {
            ZStack {
                if cards.count > 1, let c = card(1) { face(c).scaleEffect(0.93).offset(y: 12).opacity(0.4) }
                if let c = card(0) { front(c) }
            }
            .padding(.bottom, cards.count > 1 ? 6 : 0)
            HStack(spacing: 10) {
                if cards.count > 1 { MoPill("Next") { fly(-1) } }
                V2Button("Take it") { fly(1) }
            }
        }
    }

    private func front(_ c: WorkOffer) -> some View {
        let d = x + hold
        return face(c)
            .overlay(alignment: .topTrailing) { if d > 30 { Image(systemName: "plus.circle.fill").font(.system(size: 26)).foregroundStyle(Skin.red).padding(12) } }
            .rotationEffect(.degrees(Double(d) / 24), anchor: .bottom)
            .offset(x: d)
            .modifier(PulsePan(right: true, left: cards.count > 1, moved: move, ended: end))
            .accessibilityElement(children: .combine)
            .accessibilityAction(named: "Take it") { take(c) }
    }

    private func face(_ c: WorkOffer) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(c.title).font(.system(size: 20, weight: .semibold)).kerning(-0.3).lineLimit(3).multilineTextAlignment(.leading)
            Spacer(minLength: 0)
            if !c.line.isEmpty && c.line != under { Text(c.line).font(.system(size: 14, weight: .medium)).foregroundStyle(Skin.mut).lineLimit(1) }
        }
        .padding(16)
        .frame(maxWidth: .infinity, minHeight: 124, alignment: .topLeading)
        .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(Skin.page))
        .foregroundStyle(Skin.ink)
    }

    private func move(_ t: CGFloat) {
        x = t
        let there = abs(t) > 96
        if there != near { near = there; V2.haptic() }
    }
    private func end() {
        if abs(x) > 96 { fly(x > 0 ? 1 : -1) } else { withAnimation(Mo.spring) { x = 0 } }
        near = false
    }
    private func fly(_ way: CGFloat) {
        guard !flying, let c = card(0) else { return }
        flying = true
        withAnimation(.easeIn(duration: 0.2)) { x = way * 520 }
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: 210_000_000)
            if way > 0 { Haptic.done(); withAnimation(Mo.spring) { take(c) } } else { at = (at + 1) % max(cards.count, 1) }
            x = 0
            flying = false
        }
    }
}
