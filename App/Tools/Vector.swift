import SwiftUI

enum TopBar {
    static let ink = TopStyle(part: .ink)
    static let ground = TopStyle(part: .ground)
    static let dim = TopStyle(part: .dim)
    static let button = TopStyle(part: .button)
    static let title = Font.system(size: 28, weight: .semibold)
    static var sheet: UnevenRoundedRectangle {
        let r: CGFloat = Skin.v2 ? 0 : 24
        return UnevenRoundedRectangle(topLeadingRadius: r, bottomLeadingRadius: 0, bottomTrailingRadius: 0, topTrailingRadius: r, style: .continuous)
    }
}

struct TopTitle<Trailing: View>: View {
    let title: String
    var dot: Color? = nil
    var dotLabel = ""
    @ViewBuilder var trailing: () -> Trailing

    init(_ title: String, dot: Color? = nil, dotLabel: String = "", @ViewBuilder trailing: @escaping () -> Trailing) {
        self.title = title
        self.dot = dot
        self.dotLabel = dotLabel
        self.trailing = trailing
    }

    var body: some View {
        HStack(spacing: 10) {
            Text(title).font(TopBar.title).kerning(-0.4).foregroundStyle(TopBar.ink).lineLimit(1)
                .accessibilityAddTraits(.isHeader)
            if let dot {
                Circle().fill(dot).frame(width: 9, height: 9)
                    .shadow(color: dot.opacity(0.6), radius: 4)
                    .accessibilityLabel(dotLabel)
            }
            Spacer(minLength: 8)
            trailing()
        }
        .frame(height: 44)
        .padding(.horizontal, 16)
        .padding(.vertical, 14)
        .background(TopBar.ground)
    }
}

extension TopTitle where Trailing == EmptyView {
    init(_ title: String) { self.init(title) { EmptyView() } }
}

struct TopButton: View {
    let icon: String
    let label: String
    let action: () -> Void

    var body: some View {
        Button {
            Haptic.tap()
            action()
        } label: { TopButton.face(icon) }
        .buttonStyle(.plain)
        .accessibilityLabel(label)
    }

    static func face(_ icon: String) -> some View {
        Image(systemName: icon).font(.system(size: 15, weight: .semibold)).foregroundStyle(TopBar.ink)
            .frame(width: Skin.v2 ? 40 : 36, height: Skin.v2 ? 40 : 36)
            .background(RoundedRectangle(cornerRadius: Skin.v2 ? 13 : 18, style: .continuous).fill(TopBar.button))
    }
}

extension View {
    func onSheet() -> some View {
        background(Paper.page).mask(alignment: .top) { TopBar.sheet.padding(.bottom, -600) }
    }

    func blackBar() -> some View {
        mask(alignment: .top) { TopBar.sheet.padding(.bottom, -600) }
            .background(TopBar.ground)
            .toolbarBackground(TopBar.ground, for: .navigationBar)
            .toolbarBackground(.visible, for: .navigationBar)
            .toolbarColorScheme(.dark, for: .navigationBar)
    }
}

enum PageKit {
    static let gap: CGFloat = 26
    static let inner: CGFloat = 10
}

struct SectionHead<Trailing: View>: View {
    let title: String
    var icon: String?
    var note: String?
    var rule = true
    @ViewBuilder var trailing: () -> Trailing

    init(_ title: String, icon: String? = nil, note: String? = nil, rule: Bool = true, @ViewBuilder trailing: @escaping () -> Trailing) {
        self.title = title
        self.icon = icon
        self.note = note
        self.rule = rule
        self.trailing = trailing
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            if rule { Rectangle().fill(Paper.line).frame(height: 1) }
            HStack(alignment: .firstTextBaseline, spacing: 7) {
                if let icon {
                    Image(systemName: icon).font(.system(size: 13, weight: .semibold)).foregroundStyle(Look.shared.accent.color)
                        .accessibilityHidden(true)
                }
                Text(title).font(.system(size: 17, weight: .semibold)).foregroundStyle(Color.primary)
                    .accessibilityAddTraits(.isHeader)
                if let note, !note.isEmpty {
                    Text(note).font(.footnote).foregroundStyle(.secondary).lineLimit(1)
                }
                Spacer(minLength: 8)
                trailing()
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

extension SectionHead where Trailing == EmptyView {
    init(_ title: String, icon: String? = nil, note: String? = nil, rule: Bool = true) {
        self.init(title, icon: icon, note: note, rule: rule) { EmptyView() }
    }
}

struct PageSection<Trailing: View, Content: View>: View {
    let title: String
    var icon: String?
    var note: String?
    var rule = true
    @ViewBuilder var trailing: () -> Trailing
    @ViewBuilder var content: () -> Content

    init(_ title: String, icon: String? = nil, note: String? = nil, rule: Bool = true,
         @ViewBuilder trailing: @escaping () -> Trailing, @ViewBuilder content: @escaping () -> Content) {
        self.title = title
        self.icon = icon
        self.note = note
        self.rule = rule
        self.trailing = trailing
        self.content = content
    }

    var body: some View {
        VStack(alignment: .leading, spacing: PageKit.inner) {
            SectionHead(title, icon: icon, note: note, rule: rule, trailing: trailing)
                .padding(.bottom, 2)
            content()
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

extension PageSection where Trailing == EmptyView {
    init(_ title: String, icon: String? = nil, note: String? = nil, rule: Bool = true, @ViewBuilder content: @escaping () -> Content) {
        self.init(title, icon: icon, note: note, rule: rule, trailing: { EmptyView() }, content: content)
    }
}

struct SectionLink: View {
    let title: String
    var icon: String? = "chevron.right"
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: 3) {
                Text(title)
                if let icon { Image(systemName: icon).font(.system(size: 11, weight: .semibold)) }
            }
            .font(.subheadline.weight(.semibold))
            .foregroundStyle(Look.shared.accent.color)
            .padding(.vertical, 4)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

extension View {
    func miniCard(_ pad: CGFloat = 14, radius: CGFloat = 18) -> some View {
        padding(pad).frame(maxWidth: .infinity, alignment: .leading).paperCard(radius)
    }

    func onSideSwipe(_ go: @escaping (Int) -> Void) -> some View {
        simultaneousGesture(DragGesture(minimumDistance: 28).onEnded { g in
            let dx = g.translation.width, dy = g.translation.height
            guard abs(dx) > 64, abs(dx) > abs(dy) * 1.8 else { return }
            go(dx < 0 ? 1 : -1)
        })
    }
}

struct MiniStat: View {
    let label: String
    let value: String
    var icon: String?
    var tint: Color = .secondary
    var sub: String = ""

    var body: some View {
        VStack(alignment: .leading, spacing: 5) {
            HStack(spacing: 5) {
                if let icon { Image(systemName: icon).font(.system(size: 11, weight: .semibold)).foregroundStyle(tint) }
                Text(label).font(.caption.weight(.medium)).foregroundStyle(.secondary).lineLimit(1)
            }
            Text(value).font(.system(size: 19, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.6)
            if !sub.isEmpty { Text(sub).font(.caption2).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.8) }
        }
        .padding(12)
        .frame(maxWidth: .infinity, alignment: .leading)
        .paperCard(16)
        .accessibilityElement(children: .combine)
    }
}

struct ArtCard<Extra: View>: View {
    let kind: ArtKind
    let title: String
    var text: String = ""
    var size: CGFloat = 62
    @ViewBuilder var extra: () -> Extra

    init(_ kind: ArtKind, title: String, text: String = "", size: CGFloat = 62, @ViewBuilder extra: @escaping () -> Extra) {
        self.kind = kind
        self.title = title
        self.text = text
        self.size = size
        self.extra = extra
    }

    var body: some View {
        HStack(alignment: .center, spacing: 14) {
            Art(kind: kind, tint: Look.shared.accent.color).frame(width: size, height: size)
            VStack(alignment: .leading, spacing: 4) {
                Text(title).font(.headline).fixedSize(horizontal: false, vertical: true)
                if !text.isEmpty {
                    Text(text).font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                }
                extra()
            }
            Spacer(minLength: 0)
        }
        .miniCard()
    }
}

extension ArtCard where Extra == EmptyView {
    init(_ kind: ArtKind, title: String, text: String = "", size: CGFloat = 62) {
        self.init(kind, title: title, text: text, size: size) { EmptyView() }
    }
}

struct ArcGauge: View {
    let value: Double
    var color: Color
    var width: CGFloat = 9

    var body: some View {
        let v = value.isFinite ? max(0, value) : 0
        ZStack {
            Circle().trim(from: 0, to: 0.75)
                .stroke(Color.primary.opacity(0.08), style: StrokeStyle(lineWidth: width, lineCap: .round))
                .rotationEffect(.degrees(135))
            Circle().trim(from: 0, to: 0.75 * min(1, v))
                .stroke(v > 1 ? Skin.c(.red) : color, style: StrokeStyle(lineWidth: width, lineCap: .round))
                .rotationEffect(.degrees(135))
        }
        .padding(width / 2)
        .animation(.easeOut(duration: 0.5), value: v)
        .accessibilityHidden(true)
    }
}

struct SlimBar: View {
    let value: Double
    var color: Color
    var height: CGFloat = 7

    var body: some View {
        let v = value.isFinite ? max(0, value) : 0
        GeometryReader { g in
            let w = g.size.width
            ZStack(alignment: .leading) {
                Pill().fill(Color.primary.opacity(0.08))
                if v > 1 {
                    Pill().fill(Skin.c(.red).opacity(0.85))
                    Hatch(color: Color.white.opacity(0.55), gap: 4, width: 1)
                        .frame(width: w * CGFloat(1 - 1 / v))
                        .frame(maxWidth: .infinity, alignment: .trailing)
                        .clipShape(Pill())
                } else if v > 0 {
                    Pill().fill(color).frame(width: max(height, w * CGFloat(v)))
                }
            }
        }
        .frame(height: height)
        .animation(.easeOut(duration: 0.4), value: v)
        .accessibilityHidden(true)
    }
}

struct FlowBar: View {
    let out: Double
    let moneyIn: Double
    var color: Color
    var height: CGFloat = 10

    var body: some View {
        let o = max(0, out.isFinite ? out : 0), i = max(0, moneyIn.isFinite ? moneyIn : 0)
        GeometryReader { g in
            let w = g.size.width, total = o + i
            HStack(spacing: total > 0 && o > 0 && i > 0 ? 3 : 0) {
                if total <= 0 {
                    Pill().fill(Color.primary.opacity(0.08))
                } else {
                    if o > 0 { Pill().fill(Color.primary.opacity(0.82)).frame(width: i > 0 ? max(height, (w - 3) * CGFloat(o / total)) : w) }
                    if i > 0 { Pill().fill(color) }
                }
            }
        }
        .frame(height: height)
        .accessibilityHidden(true)
    }
}

struct MonthBars: View {
    let values: [Double]
    var labels: [String] = []
    var line: [Double] = []
    var highlight: Int?
    var color: Color
    var height: CGFloat = 96

    var body: some View {
        VStack(spacing: 6) {
            GeometryReader { g in
                let top = max((values + line).max() ?? 0, 1)
                let n = max(values.count, 1)
                let slot = g.size.width / CGFloat(n)
                let bw = min(26, slot * 0.56)
                ZStack(alignment: .bottomLeading) {
                    ForEach(values.indices, id: \.self) { i in
                        let h = values[i] > 0 ? max(4, g.size.height * CGFloat(values[i] / top)) : 3
                        RoundedRectangle(cornerRadius: min(6, bw / 2), style: .continuous)
                            .fill(values[i] > 0 ? (i == highlight ? color : color.opacity(0.32)) : Color.primary.opacity(0.07))
                            .frame(width: bw, height: h)
                            .offset(x: slot * (CGFloat(i) + 0.5) - bw / 2)
                    }
                    if line.count == values.count, line.contains(where: { $0 > 0 }) {
                        Path { p in
                            for i in line.indices {
                                let q = CGPoint(x: slot * (CGFloat(i) + 0.5), y: g.size.height * (1 - CGFloat(line[i] / top)))
                                if i == 0 { p.move(to: q) } else { p.addLine(to: q) }
                            }
                        }
                        .stroke(Color.primary.opacity(0.6), style: StrokeStyle(lineWidth: 1.6, lineCap: .round, lineJoin: .round, dash: [1, 4.5]))
                    }
                }
                .frame(width: g.size.width, height: g.size.height, alignment: .bottomLeading)
            }
            .frame(height: height)
            if !labels.isEmpty {
                HStack(spacing: 0) {
                    ForEach(labels.indices, id: \.self) { i in
                        Text(labels[i]).font(.caption2.weight(i == highlight ? .bold : .medium))
                            .foregroundStyle(i == highlight ? Color.primary : Color.secondary)
                            .lineLimit(1).minimumScaleFactor(0.7)
                            .frame(maxWidth: .infinity)
                    }
                }
            }
        }
        .accessibilityHidden(true)
    }
}

struct HeatMonth: View {
    let month: Date
    let values: [Double]
    var color: Color
    @Binding var picked: Int?
    var today: Int?
    var label: (Int, Double) -> String = { d, _ in "Day \(d + 1)" }

    var body: some View {
        let cal = Calendar.current
        let first = cal.date(from: cal.dateComponents([.year, .month], from: month)) ?? month
        let lead = (cal.component(.weekday, from: first) + 5) % 7
        let top = values.max() ?? 0
        VStack(spacing: 5) {
            HStack(spacing: 4) {
                ForEach(Array("MTWTFSS".enumerated()), id: \.offset) { _, c in
                    Text(String(c)).font(.caption2.weight(.semibold)).foregroundStyle(.secondary).frame(maxWidth: .infinity)
                }
            }
            .accessibilityHidden(true)
            LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 4), count: 7), spacing: 4) {
                ForEach(0..<(lead + values.count), id: \.self) { i in
                    if i < lead {
                        Color.clear.aspectRatio(1, contentMode: .fit)
                    } else {
                        cell(i - lead, top)
                    }
                }
            }
        }
    }

    private func cell(_ d: Int, _ top: Double) -> some View {
        let v = values[d]
        let f = top > 0 ? v / top : 0
        let step = v <= 0 ? 0 : f > 0.6 ? 3 : f > 0.25 ? 2 : 1
        let future = today.map { d > $0 } ?? false
        let on = picked == d
        let shape = RoundedRectangle(cornerRadius: Skin.r(7), style: .continuous)
        let shades: [Double] = [0, 0.22, 0.52, 0.95]
        return Button {
            picked = on ? nil : d
            Haptic.tap()
        } label: {
            ZStack {
                shape.fill(v > 0 ? color.opacity(shades[step]) : Color.primary.opacity(future ? 0.02 : 0.055))
                if future { Hatch(color: Color.primary.opacity(0.08), gap: 4).clipShape(shape) }
                Text("\(d + 1)").font(.system(size: 11, weight: d == today ? .heavy : .medium)).monospacedDigit()
                    .foregroundStyle(step == 3 ? Color.white : (v > 0 || d == today ? Color.primary : Color.secondary))
            }
            .aspectRatio(1, contentMode: .fit)
            .overlay(shape.strokeBorder(on ? Color.primary : (d == today ? color : Color.clear), lineWidth: on ? 2 : 1.5))
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .disabled(future)
        .accessibilityLabel(label(d, v))
        .accessibilityAddTraits(on ? .isSelected : [])
    }
}

struct MiniLine: View {
    let values: [Double]
    var color: Color
    var fill = true

    var body: some View {
        GeometryReader { g in
            let lo = values.min() ?? 0, hi = values.max() ?? 1
            let span = max(hi - lo, 0.0001)
            let n = values.count
            let pt: (Int) -> CGPoint = { i in
                CGPoint(x: n > 1 ? g.size.width * CGFloat(i) / CGFloat(n - 1) : g.size.width / 2,
                        y: 3 + (g.size.height - 6) * (1 - CGFloat((values[i] - lo) / span)))
            }
            if n > 1 {
                ZStack {
                    if fill {
                        Path { p in
                            p.move(to: CGPoint(x: 0, y: g.size.height))
                            for i in 0..<n { p.addLine(to: pt(i)) }
                            p.addLine(to: CGPoint(x: g.size.width, y: g.size.height))
                            p.closeSubpath()
                        }
                        .fill(color.opacity(0.12))
                    }
                    Path { p in
                        p.move(to: pt(0))
                        for i in 1..<n { p.addLine(to: pt(i)) }
                    }
                    .stroke(color, style: StrokeStyle(lineWidth: 2, lineCap: .round, lineJoin: .round))
                    Circle().fill(color).frame(width: 7, height: 7).position(pt(n - 1))
                }
            }
        }
        .accessibilityHidden(true)
    }
}

enum FilterLook {
    static let height: CGFloat = 34
    static let font = Font.system(size: 15, weight: .medium)
    static let off = Color.primary.opacity(0.06)
}

struct FilterRow<Content: View>: View {
    @ViewBuilder let content: () -> Content

    var body: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) { content() }
                .padding(.horizontal, 16)
                .padding(.vertical, 1)
        }
        .padding(.horizontal, -16)
    }
}

struct FilterPill: View {
    let title: String
    var count: Int? = nil
    var on = false
    let action: () -> Void

    var body: some View {
        Button {
            UISelectionFeedbackGenerator().selectionChanged()
            action()
        } label: {
            HStack(spacing: 6) {
                Text(title).font(FilterLook.font).lineLimit(1)
                if let count {
                    Text("\(count)").font(.system(size: 13, weight: .medium)).monospacedDigit().opacity(on ? 0.6 : 0.45)
                }
            }
            .foregroundStyle(on ? Color(.systemBackground) : Color.primary)
            .padding(.horizontal, 14)
            .frame(height: FilterLook.height)
            .background(Pill().fill(on ? Color.primary : FilterLook.off))
            .contentShape(Pill())
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(on ? .isSelected : [])
    }
}

struct FilterMore: View {
    var count = 0
    let action: () -> Void

    var body: some View {
        Button {
            Haptic.tap()
            action()
        } label: { FilterMore.face(count) }
        .buttonStyle(.plain)
        .accessibilityLabel(count > 0 ? "Filters, \(count) on" : "Filters")
    }

    static func face(_ count: Int) -> some View {
        HStack(spacing: 4) {
            Image(systemName: "line.3.horizontal.decrease").font(.system(size: 14, weight: .medium))
            if count > 0 { Text("\(count)").font(.system(size: 13, weight: .semibold)).monospacedDigit() }
        }
        .foregroundStyle(count > 0 ? Color(.systemBackground) : Color.primary)
        .padding(.horizontal, count > 0 ? 12 : 0)
        .frame(minWidth: FilterLook.height)
        .frame(height: FilterLook.height)
        .background(Pill().fill(count > 0 ? Color.primary : FilterLook.off))
        .contentShape(Pill())
    }
}

struct FilterOptions<Items: View>: View {
    var count = 0
    @ViewBuilder let items: () -> Items

    var body: some View {
        Menu { items() } label: { FilterMore.face(count) }
            .buttonStyle(.plain)
            .accessibilityLabel(count > 0 ? "Options, \(count) on" : "Options")
    }
}

struct FilterMenu<Items: View>: View {
    let title: String
    var on = false
    @ViewBuilder let items: () -> Items

    var body: some View {
        Menu { items() } label: {
            HStack(spacing: 5) {
                Text(title).font(FilterLook.font).lineLimit(1)
                Image(systemName: "chevron.down").font(.system(size: 10, weight: .semibold)).opacity(0.55)
            }
            .foregroundStyle(on ? Color(.systemBackground) : Color.primary)
            .padding(.horizontal, 14)
            .frame(height: FilterLook.height)
            .background(Pill().fill(on ? Color.primary : FilterLook.off))
            .contentShape(Pill())
        }
        .buttonStyle(.plain)
    }
}

struct FilterClear: View {
    let action: () -> Void

    var body: some View {
        Button {
            Haptic.tap()
            action()
        } label: {
            Text("Clear").font(FilterLook.font).foregroundStyle(.secondary)
                .padding(.horizontal, 8).frame(height: FilterLook.height).contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

struct FilterTick: View {
    let title: String
    let on: Bool
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            if on { Label(title, systemImage: "checkmark") } else { Text(title) }
        }
    }
}
