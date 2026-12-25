import SwiftUI

struct V2Cover: Identifiable, Equatable {
    let id: String
    var name: String
    var line = ""
    var big = ""
    var unit = ""
    var icon = "circle.fill"
    var parts = 1
    var fresh = 0
    var art: V2Art?

    var isNew: Bool { fresh > 0 }

    static func order(_ all: [V2Cover]) -> [V2Cover] { all.filter(\.isNew) + all.filter { !$0.isNew } }

    var spoken: String {
        [name, big.isEmpty ? "" : big + (unit.isEmpty ? "" : " " + unit), line, isNew ? "new" : "seen"].filter { !$0.isEmpty }.joined(separator: ", ")
    }
}

@MainActor final class V2CoverSpots {
    var at: [String: CGRect] = [:]
}

struct V2Covers: View {
    static let height: CGFloat = 204

    let covers: [V2Cover]
    let spots: V2CoverSpots
    var show: Binding<String?> = .constant(nil)
    let open: (V2Cover, CGRect) -> Void
    @State private var place: String?

    static func pressed(_ c: V2Cover, lead: Bool) -> some View { V2CoverFace(cover: c, lead: lead).environment(\.v2Pressed, true) }

    var body: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 2) {
                ForEach(Array(covers.enumerated()), id: \.element.id) { i, c in
                    Button { V2.haptic(); open(c, spots.at[c.id] ?? .zero) } label: { V2CoverFace(cover: c, lead: i == 0) }
                        .buttonStyle(V2CoverPress())
                        .accessibilityLabel(c.spoken)
                        .accessibilityHint("Opens full screen")
                        .onGeometryChange(for: CGRect.self) { $0.frame(in: .global) } action: { spots.at[c.id] = $0 }
                }
            }
            .scrollTargetLayout()
        }
        .scrollTargetBehavior(.viewAligned)
        .scrollPosition(id: $place)
        .frame(height: Self.height)
        .animation(.snappy(duration: 0.3), value: covers.map(\.id))
        .onChange(of: show.wrappedValue) { _, id in if let id, place != id { place = id } }
    }
}

private struct V2PressedKey: EnvironmentKey { static let defaultValue = false }
extension EnvironmentValues {
    var v2Pressed: Bool {
        get { self[V2PressedKey.self] }
        set { self[V2PressedKey.self] = newValue }
    }
}

private struct V2CoverPress: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label.environment(\.v2Pressed, configuration.isPressed)
            .scaleEffect(configuration.isPressed ? 0.975 : 1)
            .animation(.snappy(duration: 0.18), value: configuration.isPressed)
    }
}

private struct V2CoverFace: View {
    let cover: V2Cover
    let lead: Bool
    @Environment(\.v2Pressed) private var pressed

    private static let new = Skin.pair(0x000000, 0x333333)
    private static let old = Skin.pair(0xD9D9D9, 0x1F1F1F)
    private static let oldInk = Skin.pair(0x5E5E5E, 0x949494)

    private var ink: Color { pressed || cover.isNew ? .white : Self.oldInk }
    private var ground: Color { pressed ? Skin.red : cover.isNew ? Self.new : Self.old }
    private var side: CGFloat { lead ? V2.side : 12 }

    var body: some View {
        VStack(spacing: 0) {
            top
            words
        }
        .frame(width: lead ? 158 : 112, height: V2Covers.height)
        .contentShape(Rectangle())
    }

    private var top: some View {
        VStack(alignment: .leading, spacing: 0) {
            marks
            drawing.padding(.top, 12)
            Spacer(minLength: 4)
            number
        }
        .foregroundStyle(ink)
        .padding(.leading, side)
        .padding(.trailing, 12)
        .padding(.vertical, 12)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        .frame(height: 120)
        .background(ground)
        .clipped()
    }

    private var marks: some View {
        let n = min(8, max(1, cover.parts)), seen = n - min(n, cover.fresh)
        return HStack(spacing: 3) {
            ForEach(0..<n, id: \.self) { i in
                RoundedRectangle(cornerRadius: 1.5)
                    .fill(i >= seen && !pressed ? Skin.act : ink.opacity(pressed ? 0.9 : 0.34)).frame(height: 3)
            }
        }
    }

    @ViewBuilder private var drawing: some View {
        if let art = cover.art {
            V2ArtView(art: art, ink: ink, lit: litColor(art), rest: ink.opacity(0.36), onInk: .black, height: 36)
        } else if !cover.big.isEmpty {
            Image(systemName: cover.icon).font(.system(size: 17, weight: .semibold)).opacity(0.85).accessibilityHidden(true)
        }
    }

    private func litColor(_ a: V2Art) -> Color {
        if case .blocks = a, cover.isNew, !pressed { return Skin.act }
        return ink
    }

    @ViewBuilder private var number: some View {
        if cover.big.isEmpty {
            Image(systemName: cover.icon).font(.system(size: lead ? 34 : 28, weight: .semibold))
        } else {
            HStack(alignment: .firstTextBaseline, spacing: 3) {
                Text(cover.big).font(.system(size: lead ? 35 : 26, weight: .semibold)).kerning(lead ? -1.2 : -0.8).monospacedDigit()
                if !cover.unit.isEmpty { Text(cover.unit).font(.system(size: 14, weight: .medium)) }
            }
            .lineLimit(1)
            .minimumScaleFactor(0.55)
        }
    }

    private var words: some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(cover.name).font(.system(size: 15.5, weight: .semibold)).kerning(-0.2).lineLimit(1).minimumScaleFactor(0.85)
                .foregroundStyle(Skin.ink)
            Text(cover.line).font(.system(size: 13.5)).foregroundStyle(Skin.mut).lineLimit(2).multilineTextAlignment(.leading)
            Spacer(minLength: 0)
        }
        .padding(.leading, side)
        .padding(.trailing, 8)
        .padding(.top, 11)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        .background(Skin.soft)
    }
}
