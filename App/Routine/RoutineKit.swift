import SwiftUI

private struct RtWideKey: EnvironmentKey { static let defaultValue = false }
extension EnvironmentValues {
    var rtWide: Bool {
        get { self[RtWideKey.self] }
        set { self[RtWideKey.self] = newValue }
    }
}

struct RtGrid<Content: View>: View {
    var columns = 2
    @ViewBuilder let content: () -> Content
    var body: some View {
        LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 8), count: columns), spacing: 8) { content() }
            .environment(\.rtWide, true)
    }
}

struct RtDuo: Layout {
    var spacing: CGFloat = 8

    private func widths(_ total: CGFloat, _ n: Int) -> [CGFloat] {
        guard n > 1 else { return [max(0, total)] }
        let unit = max(0, (total - spacing * CGFloat(n - 1)) / CGFloat(n))
        return Array(repeating: unit, count: n)
    }

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        let total: CGFloat = proposal.width ?? 320
        let each = widths(total, subviews.count)
        var high: CGFloat = 0
        for i in subviews.indices { high = max(high, subviews[i].sizeThatFits(ProposedViewSize(width: each[i], height: nil)).height) }
        return CGSize(width: total, height: high)
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        let each = widths(bounds.width, subviews.count)
        var x = bounds.minX
        for i in subviews.indices {
            subviews[i].place(at: CGPoint(x: x, y: bounds.minY), anchor: .topLeading, proposal: ProposedViewSize(width: each[i], height: bounds.height))
            x += each[i] + spacing
        }
    }
}

struct RtNowTop: View {
    let word: String
    let tone: Color
    let title: String
    var time = ""
    var late = false
    var part: Double?
    var sub = ""
    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(word).font(.subheadline.weight(.semibold).monospacedDigit()).foregroundStyle(tone)
            HStack(alignment: .firstTextBaseline, spacing: 14) {
                Text(title).font(.title2.weight(.semibold)).foregroundStyle(Color.primary).multilineTextAlignment(.leading).fixedSize(horizontal: false, vertical: true)
                Spacer(minLength: 0)
                if !time.isEmpty {
                    Text(time).font(.system(size: 30, weight: .semibold).monospacedDigit()).foregroundStyle(late ? tone : Color.primary)
                        .lineLimit(1).fixedSize()
                }
            }
            if let part { RtBar(part: part, tone: tone).padding(.vertical, 4) }
            if !sub.isEmpty {
                Text(sub).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary).multilineTextAlignment(.leading)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .contentShape(Rectangle())
        .accessibilityElement(children: .combine)
    }
}

struct RtLink: View {
    let title: String
    var sub = ""
    var tone: Color = .primary
    let action: () -> Void
    var body: some View {
        Button(action: action) {
            HStack(spacing: 12) {
                VStack(alignment: .leading, spacing: 2) {
                    Text(title).foregroundStyle(tone)
                    if !sub.isEmpty { Text(sub).font(.subheadline).foregroundStyle(Color.secondary) }
                }
                .multilineTextAlignment(.leading)
                Spacer(minLength: 8)
                Image(systemName: "chevron.right").font(.footnote.weight(.semibold)).foregroundStyle(.tertiary)
            }
            .padding(.horizontal, 16).frame(minHeight: 52)
            .background(RoundedRectangle(cornerRadius: Skin.r(20), style: .continuous).fill(RtFill.card))
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

struct RtWeekStrip: View {
    @Binding var day: String
    let today: String
    let tone: Color
    private static let names = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]

    private var week: [String] {
        let at = Self.names.firstIndex(of: RTime.weekday(day)) ?? 0
        return (0..<7).map { i -> String in RTime.add(day, i - at) }
    }

    var body: some View {
        HStack(spacing: 0) {
            ForEach(week, id: \.self) { d in cell(d) }
        }
        .contentShape(Rectangle())
        .simultaneousGesture(DragGesture(minimumDistance: 24).onEnded { v in
            let x = v.translation.width, y = v.translation.height
            guard abs(x) > 50, abs(x) > abs(y) * 1.5 else { return }
            go(RTime.add(day, x < 0 ? 7 : -7))
        })
    }

    private func go(_ d: String) {
        withAnimation(.snappy(duration: 0.2)) { day = d }
        Haptic.tap()
    }

    private func cell(_ d: String) -> some View {
        let on = d == day, now = d == today
        let name = String(RTime.weekday(d).prefix(1)).uppercased()
        return VStack(spacing: 6) {
            Text(name).font(.caption.weight(.medium)).foregroundStyle(.secondary)
            Text(String(Int(d.suffix(2)) ?? 0)).font(.body.weight(on || now ? .semibold : .regular).monospacedDigit())
                .foregroundStyle(on ? Paper.page : now ? tone : Color.primary)
                .frame(width: 38, height: 38)
                .background(Circle().fill(on ? Color.primary : Color.clear))
        }
        .frame(maxWidth: .infinity)
        .contentShape(Rectangle())
        .onTapGesture { if !on { go(d) } }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(RTime.date(d)?.formatted(.dateTime.weekday(.wide).day().month()) ?? d)
        .accessibilityAddTraits(on ? [.isButton, .isSelected] : .isButton)
        .accessibilityAction { go(d) }
    }
}
