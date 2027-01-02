import SwiftUI

struct BriefCard: View {
    let day: BriefDay
    let card: BriefDay.Card
    var main = false
    var hold: CGFloat = 0
    @ObservedObject private var store = BriefStore.shared
    @Environment(\.openURL) private var openURL
    @State private var open: Bool

    init(day: BriefDay, card: BriefDay.Card, main: Bool = false, open: Bool = false, hold: CGFloat = 0) {
        self.day = day
        self.card = card
        self.main = main
        self.hold = hold
        _open = State(initialValue: open)
    }

    private var inset: Bool { !Skin.v2 }
    private var ticked: Bool { store.marked.contains(day.day + "/" + card.id) }
    private var from: String { day.source(card.source) }
    private var opens: Bool { !card.more.isEmpty || card.link != nil && card.kind != .needs }
    private var openWord: String { ["pulse", "slack", "mail"].contains(card.source) ? "Open in \(from)" : "Open" }

    var body: some View {
        if card.kind != .needs { panel } else if ticked { done } else { needs }
    }

    private func toggle() {
        V2.haptic()
        withAnimation(Live.still ? nil : Live.spring) { open.toggle() }
    }

    private func tickOff(_ on: Bool) { store.mark(day.day, card.id, on) }

    private var needs: some View {
        let tick = LiveWay("Done", "checkmark") { tickOff(true) }
        let link = card.link.map { u in LiveWay(openWord, "arrow.up.forward") { openURL(u) } }
        return LiveAsk(icon: "hand.raised.fill", title: card.title, side: card.at, live: true, yes: link ?? tick, no: link == nil ? nil : tick,
                       tone: main ? .red : .dark, inset: inset, hold: hold, open: opens ? toggle : nil) {
            VStack(alignment: .leading, spacing: 0) {
                if !card.text.isEmpty { BriefText(card.text) }
                foot
                if open { more }
            }
        }
    }

    private var done: some View {
        HStack(spacing: 14) {
            V2Check(state: .done)
            Text(card.title).font(.system(size: 16)).foregroundStyle(Skin.mut).lineLimit(2).frame(maxWidth: .infinity, alignment: .leading)
            Button { V2.haptic(); withAnimation(Live.still ? nil : Live.spring) { tickOff(false) } } label: {
                Text("Undo").font(.system(size: 15, weight: .semibold)).frame(minWidth: 44, minHeight: 44).contentShape(Rectangle())
            }
            .buttonStyle(PressStyle())
        }
        .foregroundStyle(Skin.ink)
        .padding(.horizontal, inset ? 16 : V2.side).padding(.vertical, 8)
        .background(RoundedRectangle(cornerRadius: inset ? Skin.r(18) : 0, style: .continuous).fill(Skin.soft))
    }

    private var panel: some View {
        LivePanel(icon: look.icon, title: look.word, inset: inset) {
            Text(card.at).font(.system(size: 15)).foregroundStyle(Skin.mut).monospacedDigit()
        } content: {
            VStack(alignment: .leading, spacing: 0) {
                inside
                foot
                if open { more }
            }
        }
        .contentShape(Rectangle())
        .onTapGesture { if opens { toggle() } }
        .accessibilityElement(children: .contain)
    }

    private var look: (icon: String, word: String) {
        switch card.kind {
        case .moved: return ("arrow.right", "Moved on")
        case .stuck: return ("pause.fill", "Stands still")
        case .decided: return ("checkmark", "Decided")
        case .risk: return ("exclamationmark.triangle.fill", "At risk")
        case .said: return ("bubble.left.fill", "Worth knowing")
        case .number: return ("chart.bar.fill", card.short ? card.title : "In numbers")
        case .needs, .other: return (BriefDay.icon(card.source), from)
        }
    }

    @ViewBuilder private var inside: some View {
        switch card.kind {
        case .moved: BriefMoved(card: card, open: open)
        case .stuck: BriefStuck(card: card)
        case .decided: BriefDecided(card: card)
        case .risk: BriefRisk(card: card)
        case .said: BriefSaid(card: card)
        case .number: BriefNumber(card: card)
        case .needs, .other: BriefWords(card: card)
        }
    }

    private var foot: some View {
        HStack(spacing: 7) {
            Image(systemName: BriefDay.icon(card.source)).font(.system(size: 12, weight: .semibold)).accessibilityHidden(true)
            Text(from).font(.system(size: 14, weight: .medium)).lineLimit(1).layoutPriority(1)
            if !card.who.isEmpty {
                HStack(spacing: -5) {
                    if card.kind != .said || card.who.count > 1 {
                        ForEach(Array(card.who.prefix(3).enumerated()), id: \.offset) { _, n in BriefLetter(name: n, size: 24, edge: Skin.soft) }
                    }
                }
                .padding(.leading, 5)
                Text(card.who.joined(separator: ", ")).font(.system(size: 14)).foregroundStyle(Skin.mut).lineLimit(1)
            }
            Spacer(minLength: 6)
            if opens {
                Image(systemName: "chevron.down").font(.system(size: 13, weight: .semibold)).foregroundStyle(Skin.mut)
                    .rotationEffect(.degrees(open ? 180 : 0))
                    .accessibilityHidden(true)
            }
        }
        .frame(minHeight: 24)
        .padding(.top, 14)
        .contentShape(Rectangle())
        .accessibilityElement(children: .combine)
        .accessibilityAddTraits(opens ? .isButton : [])
        .accessibilityHint(opens ? (open ? "Closes it" : "Shows what it is built from") : "")
        .accessibilityAction { if opens { toggle() } }
    }

    private var more: some View {
        VStack(alignment: .leading, spacing: 0) {
            ForEach(card.more) { m in
                if let u = m.link {
                    Button { V2.haptic(); openURL(u) } label: { line(m) }.buttonStyle(PressStyle())
                } else { line(m) }
            }
            if let u = card.link, card.kind != .needs {
                V2Button(openWord, icon: "arrow.up.forward", .gray) { openURL(u) }.padding(.top, 12)
            }
        }
        .padding(.top, 8)
        .transition(.opacity)
    }

    private func line(_ m: BriefDay.More) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 10) {
            Text(m.at).font(.system(size: 14)).foregroundStyle(Skin.mut).monospacedDigit().frame(width: 42, alignment: .leading)
            Text(m.text).font(.system(size: 15.5)).multilineTextAlignment(.leading).fixedSize(horizontal: false, vertical: true)
            Spacer(minLength: 4)
            if m.link != nil { Image(systemName: "arrow.up.forward").font(.system(size: 12, weight: .semibold)).foregroundStyle(Skin.mut).accessibilityHidden(true) }
        }
        .foregroundStyle(Skin.ink)
        .padding(.vertical, 8)
        .contentShape(Rectangle())
        .accessibilityElement(children: .combine)
    }
}

private struct BriefText: View {
    let text: String
    init(_ text: String) { self.text = text }

    var body: some View {
        Text(text).font(.system(size: 15.5)).foregroundStyle(Skin.mut).lineSpacing(1.5)
            .frame(maxWidth: .infinity, alignment: .leading)
            .fixedSize(horizontal: false, vertical: true)
    }
}

private struct BriefTitle: View {
    let text: String
    var size: CGFloat = 20
    init(_ text: String, size: CGFloat = 20) { self.text = text; self.size = size }

    var body: some View {
        Text(text).font(.system(size: size, weight: .semibold)).kerning(-0.3)
            .frame(maxWidth: .infinity, alignment: .leading)
            .fixedSize(horizontal: false, vertical: true)
            .accessibilityAddTraits(.isHeader)
    }
}

private struct BriefWords: View {
    let card: BriefDay.Card
    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            BriefTitle(card.title)
            if !card.text.isEmpty { BriefText(card.text) }
        }
        .padding(.top, 4)
    }
}

struct BriefLetter: View {
    let name: String
    var size: CGFloat = 40
    var edge: Color = .clear
    var body: some View {
        Text(name.prefix(1).uppercased()).font(.system(size: size * 0.46, weight: .semibold))
            .foregroundStyle(Skin.ink)
            .frame(width: size, height: size)
            .background(Circle().fill(Skin.soft2))
            .padding(edge == .clear ? 0 : 2)
            .background(Circle().fill(edge))
            .accessibilityHidden(true)
    }
}

struct BriefArrives: ViewModifier {
    let go: () -> Void

    @ViewBuilder func body(content: Content) -> some View {
        if #available(iOS 18.0, *) {
            content.onScrollVisibilityChange(threshold: 0.5) { on in if on { go() } }
        } else {
            content.onAppear(perform: go)
        }
    }
}

private struct BriefMoved: View {
    let card: BriefDay.Card
    let open: Bool
    @State private var at: Int?

    private var stops: [BriefDay.More] { card.more.filter { !$0.at.isEmpty } }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            BriefWords(card: card)
            if stops.count > 1 {
                let n = min(at ?? stops.count - 1, stops.count - 1)
                BriefTrack(stops: stops.map(\.at), said: stops.map(\.text), pick: Binding(get: { n }, set: { at = $0 })).padding(.top, 16)
                if !open {
                    Text(stops[n].text).font(.system(size: 15.5)).lineLimit(2, reservesSpace: stops.contains { $0.text.count > 44 })
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .contentTransition(.opacity)
                        .padding(.top, 10)
                        .accessibilityHidden(true)
                }
            } else { BriefAhead().padding(.top, 16) }
        }
    }
}

struct BriefTrack: View {
    let stops: [String]
    let said: [String]
    @Binding var pick: Int
    @State private var up = false

    private var last: Int { max(stops.count - 1, 1) }

    var body: some View {
        GeometryReader { g in
            let w: CGFloat = g.size.width - 16
            let on: CGFloat = up || Live.still ? CGFloat(pick) / CGFloat(last) * w : 0
            ZStack(alignment: .topLeading) {
                Capsule().fill(Live.rest).frame(width: w, height: 3).offset(x: 8, y: 6.5)
                Capsule().fill(Skin.ink).frame(width: max(on, 3), height: 3).offset(x: 8, y: 6.5)
                ForEach(stops.indices, id: \.self) { i in
                    let x: CGFloat = CGFloat(i) / CGFloat(last) * w
                    Circle().fill(x <= on + 0.5 ? Skin.ink : Skin.mut).frame(width: 7, height: 7).offset(x: x + 4.5, y: 4.5)
                    if labelled(i) {
                        Text(stops[i]).font(.system(size: 13, weight: i == pick ? .semibold : .regular)).monospacedDigit()
                            .foregroundStyle(i == pick ? Skin.ink : Skin.mut)
                            .frame(width: 48, alignment: i == 0 ? .leading : i == last ? .trailing : .center)
                            .offset(x: i == 0 ? 0 : i == last ? g.size.width - 48 : x - 16, y: 22)
                    }
                }
                Circle().fill(Skin.ink).frame(width: 16, height: 16).offset(x: on)
            }
            .contentShape(Rectangle())
            .onTapGesture { p in take(p.x - 8, w) }
            .modifier(LiveTrace(at: { x in take(x - 8, w) }))
        }
        .frame(height: 40)
        .modifier(BriefArrives { withAnimation(Live.still ? nil : .spring(response: 0.9, dampingFraction: 0.9)) { up = true } })
        .accessibilityElement()
        .accessibilityLabel("The messages in order")
        .accessibilityValue(stops.indices.contains(pick) ? stops[pick] + ", " + said[pick] : "")
        .accessibilityAdjustableAction { d in set(pick + (d == .increment ? 1 : -1)) }
    }

    private func labelled(_ i: Int) -> Bool { stops.count <= 5 || i == pick || (i == 0 || i == last) && abs(i - pick) * 2 > last / 2 }

    private func take(_ x: CGFloat, _ w: CGFloat) { set(Int((x / max(w, 1) * CGFloat(last)).rounded())) }

    private func set(_ n: Int) {
        let i = min(max(n, 0), stops.count - 1)
        guard i != pick else { return }
        V2.haptic()
        withAnimation(Live.still ? nil : .snappy(duration: 0.22)) { pick = i }
    }
}

private struct BriefAhead: View {
    @State private var up = false
    var body: some View {
        GeometryReader { g in
            let w: CGFloat = up || Live.still ? g.size.width : 20
            ZStack(alignment: .leading) {
                Capsule().fill(Skin.ink).frame(width: w - 2, height: 3)
                Image(systemName: "chevron.right").font(.system(size: 15, weight: .semibold)).frame(width: 12).offset(x: w - 12)
            }
            .frame(maxHeight: .infinity)
        }
        .frame(height: 16)
        .modifier(BriefArrives { withAnimation(Live.still ? nil : .spring(response: 0.9, dampingFraction: 0.9)) { up = true } })
        .accessibilityHidden(true)
    }
}

private struct BriefStuck: View {
    let card: BriefDay.Card

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            if let f = card.figure {
                HStack(alignment: .firstTextBaseline) {
                    LiveNumber(Fmt.n(f.value, 1), unit: f.unit)
                    Spacer(minLength: 8)
                    if let w = f.was { Text("\(Fmt.n(w, 1)) before").font(.system(size: 15)).foregroundStyle(Skin.mut).monospacedDigit() }
                }
                if f.value >= 1, f.value <= 31 { BriefRow(all: Int(f.value), old: min(Int(f.was ?? 0), Int(f.value))).padding(.top, 8) }
            } else { BriefFlat().padding(.top, 10) }
            BriefTitle(card.title).padding(.top, 16)
            if !card.text.isEmpty { BriefText(card.text).padding(.top, 4) }
        }
    }
}

private struct BriefRow: View {
    let all: Int
    let old: Int
    @State private var up = false

    var body: some View {
        GeometryReader { g in
            let gap: CGFloat = all > 16 ? 2 : 4
            let one: CGFloat = min((g.size.width + gap) / CGFloat(all) - gap, 26)
            HStack(spacing: gap) {
                ForEach(0..<all, id: \.self) { n in
                    Rectangle().fill(n < old ? Live.rest : Skin.ink).frame(width: one, height: 26)
                        .opacity(up || Live.still ? 1 : 0)
                        .scaleEffect(y: up || Live.still ? 1 : 0.2, anchor: .bottom)
                        .animation(Live.still ? nil : .easeOut(duration: 0.18).delay(0.05 * Double(n)), value: up)
                }
            }
        }
        .frame(height: 26)
        .modifier(BriefArrives { up = true })
        .accessibilityHidden(true)
    }
}

private struct BriefFlat: View {
    @State private var up = false
    var body: some View {
        GeometryReader { g in
            Path { p in
                let w = g.size.width, m = g.size.height / 2
                p.move(to: CGPoint(x: 0, y: m))
                let way: [(x: CGFloat, y: CGFloat)] = [(0.05, 0), (0.09, -0.9), (0.14, 0.8), (0.19, -0.5), (0.24, 0.35), (0.28, 0), (1, 0)]
                for s in way { p.addLine(to: CGPoint(x: w * s.x, y: m + m * s.y)) }
            }
            .trim(from: 0, to: up || Live.still ? 1 : 0)
            .stroke(Skin.ink, style: StrokeStyle(lineWidth: 2.5, lineCap: .round, lineJoin: .round))
        }
        .frame(height: 34)
        .modifier(BriefArrives { withAnimation(Live.still ? nil : .easeOut(duration: 0.9)) { up = true } })
        .accessibilityHidden(true)
    }
}

private extension BriefDay.Card {
    var short: Bool { figure != nil && title.count <= 26 }
}

private struct BriefNumber: View {
    let card: BriefDay.Card
    @State private var at: Int?

    var body: some View {
        if let f = card.figure {
            let last = f.points.count - 1
            let n = min(at ?? last, last)
            VStack(alignment: .leading, spacing: 0) {
                if !card.short { BriefTitle(card.title).padding(.top, 4).padding(.bottom, 6) }
                HStack(alignment: .firstTextBaseline) {
                    LiveNumber(Fmt.n(n == last || last < 1 ? f.value : f.points[n], 1), unit: f.unit, size: 44)
                    Spacer(minLength: 8)
                    Text(beside(f, n, last)).font(.system(size: 15)).foregroundStyle(Skin.mut).monospacedDigit().contentTransition(.opacity)
                }
                if last > 0 {
                    LiveColumns(name: card.title, bars: f.points.enumerated().map { i, v in
                        LiveColumns.Bar(id: "\(i)", value: v, said: Fmt.n(v, 1) + " " + f.unit)
                    }, pick: Binding(get: { n }, set: { at = $0 }), height: 84)
                } else if let all = f.of, all > 0 {
                    V2Meter(f.value / all, height: 10).padding(.top, 10)
                }
                if !card.text.isEmpty { BriefText(card.text).padding(.top, 14) }
            }
        } else { BriefWords(card: card) }
    }

    private func beside(_ f: BriefDay.Figure, _ n: Int, _ last: Int) -> String {
        if last > 0, n < last { return last - n == 1 ? "the one before" : "\(last - n) before" }
        if let all = f.of { return "of \(Fmt.n(all, 1))" }
        return f.was.map { "\(Fmt.n($0, 1)) before" } ?? ""
    }
}

private struct BriefDecided: View {
    let card: BriefDay.Card
    @State private var up = false

    var body: some View {
        HStack(alignment: .top, spacing: 14) {
            BriefStroke()
                .trim(from: 0, to: up || Live.still ? 1 : 0)
                .stroke(Skin.page, style: StrokeStyle(lineWidth: 4, lineCap: .round, lineJoin: .round))
                .frame(width: 24, height: 18)
                .frame(width: 52, height: 52)
                .background(RoundedRectangle(cornerRadius: 15, style: .continuous).fill(Skin.ink))
                .modifier(BriefArrives { withAnimation(Live.still ? nil : .easeOut(duration: 0.45).delay(0.15)) { up = true } })
                .accessibilityHidden(true)
            BriefWords(card: card)
        }
        .padding(.top, 4)
    }
}

private struct BriefStroke: Shape {
    func path(in r: CGRect) -> Path {
        Path { p in
            p.move(to: CGPoint(x: r.minX, y: r.midY))
            p.addLine(to: CGPoint(x: r.minX + r.width * 0.36, y: r.maxY))
            p.addLine(to: CGPoint(x: r.maxX, y: r.minY))
        }
    }
}

private struct BriefSaid: View {
    let card: BriefDay.Card
    @State private var up = false

    var body: some View {
        HStack(alignment: .bottom, spacing: 8) {
            if let who = card.who.first { BriefLetter(name: who, size: 36) }
            VStack(alignment: .leading, spacing: 3) {
                BriefTitle(card.title, size: 18)
                if !card.text.isEmpty { BriefText(card.text) }
            }
            .padding(.horizontal, 14).padding(.vertical, 11)
            .background(UnevenRoundedRectangle(topLeadingRadius: 16, bottomLeadingRadius: 4, bottomTrailingRadius: 16, topTrailingRadius: 16, style: .continuous).fill(Skin.page))
            .scaleEffect(up || Live.still ? 1 : 0.86, anchor: .bottomLeading)
            .opacity(up || Live.still ? 1 : 0)
        }
        .padding(.top, 6)
        .modifier(BriefArrives { withAnimation(Live.still ? nil : Live.spring) { up = true } })
    }
}

private struct BriefRisk: View {
    let card: BriefDay.Card
    @State private var up = false

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack(alignment: .top, spacing: 14) {
                BriefWords(card: card)
                VStack(spacing: 1) {
                    Capsule().fill(Skin.ink).frame(width: 62, height: 5)
                        .overlay(alignment: .trailing) { Circle().fill(Skin.ink).frame(width: 15, height: 15).offset(x: -2, y: -10) }
                        .rotationEffect(.degrees(up || Live.still ? 14 : 0))
                    Image(systemName: "triangle.fill").font(.system(size: 17)).foregroundStyle(Live.rest)
                }
                .padding(.top, 20)
                .accessibilityHidden(true)
            }
            if let f = card.figure {
                HStack(alignment: .firstTextBaseline) {
                    LiveNumber(Fmt.n(f.value, 1), unit: f.unit, size: 30)
                    Spacer(minLength: 8)
                    if let w = f.was { Text("\(Fmt.n(w, 1)) before").font(.system(size: 15)).foregroundStyle(Skin.mut).monospacedDigit() }
                }
                .padding(.top, 10)
            }
        }
        .modifier(BriefArrives { withAnimation(Live.still ? nil : .spring(response: 0.7, dampingFraction: 0.45).delay(0.15)) { up = true } })
    }
}
