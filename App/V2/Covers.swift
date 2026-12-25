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

    static func fits(_ s: String, _ most: Int = 17) -> String {
        let t = s.trimmingCharacters(in: .whitespacesAndNewlines)
        if t.count <= most { return t }
        if let cut = t.firstIndex(where: { ",.:;(".contains($0) }) {
            let one = t[..<cut].trimmingCharacters(in: .whitespaces)
            if (3...most).contains(one.count) { return one }
        }
        var words: [String] = [], n = 0
        for w in t.split(separator: " ").map(String.init) {
            if n + w.count + (words.isEmpty ? 0 : 1) > most { break }
            n += w.count + (words.isEmpty ? 0 : 1); words.append(w)
        }
        while let l = words.last, small.contains(l.lowercased()) { words.removeLast() }
        return words.joined(separator: " ")
    }
    private static let small: Set<String> = ["a", "an", "the", "of", "to", "in", "on", "at", "for", "and", "or", "but", "with", "than", "from", "by", "while", "when", "as", "is", "are", "was", "your", "his", "her", "their", "you", "last", "not", "no"]
}

@MainActor final class V2CoverSpots {
    var at: [String: CGRect] = [:]
}

@MainActor private final class V2CoverSlide: ObservableObject { @Published var part = 0.0 }

struct V2Covers: View {
    static let height: CGFloat = 168
    static let gap: CGFloat = 2

    let covers: [V2Cover]
    let spots: V2CoverSpots
    var show: Binding<String?> = .constant(nil)
    let open: (V2Cover, CGRect) -> Void
    @State private var place: String?
    @StateObject private var slide = V2CoverSlide()

    static func pressed(_ c: V2Cover, lead: Bool) -> some View { V2CoverFace(cover: c, lead: lead).environment(\.v2Pressed, true) }

    private var across: Int { max(1, min(3, covers.count)) }

    var body: some View {
        VStack(spacing: 0) {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: Self.gap) {
                    ForEach(Array(covers.enumerated()), id: \.element.id) { i, c in
                        Button { V2.haptic(); open(c, spots.at[c.id] ?? .zero) } label: { V2CoverFace(cover: c, lead: i == 0) }
                            .buttonStyle(V2CoverPress())
                            .containerRelativeFrame(.horizontal, count: across, span: 1, spacing: Self.gap)
                            .accessibilityLabel(c.spoken)
                            .accessibilityHint("Opens full screen")
                            .onGeometryChange(for: CGRect.self) { $0.frame(in: .global) } action: { spots.at[c.id] = $0 }
                    }
                }
                .scrollTargetLayout()
                .onGeometryChange(for: Double.self) { g in
                    let f = g.frame(in: .named("v2covers"))
                    return f.width > 1 ? Double(-f.minX / f.width) : 0
                } action: { slide.part = $0 }
            }
            .coordinateSpace(name: "v2covers")
            .scrollTargetBehavior(.viewAligned)
            .scrollPosition(id: $place)
            .frame(height: Self.height)
            .animation(.snappy(duration: 0.3), value: covers.map(\.id))
            if covers.count > across { V2CoverPlace(slide: slide, shown: Double(across) / Double(covers.count)).padding(.horizontal, V2.side).padding(.top, 10) }
        }
        .onChange(of: show.wrappedValue) { _, id in if let id, place != id { place = id } }
    }
}

private struct V2CoverPlace: View {
    @ObservedObject var slide: V2CoverSlide
    let shown: Double
    var body: some View {
        GeometryReader { g in
            Rectangle().fill(Skin.soft2)
            Rectangle().fill(Skin.ink).frame(width: g.size.width * shown).offset(x: g.size.width * min(max(slide.part, 0), 1 - shown))
        }
        .frame(height: 3)
        .accessibilityHidden(true)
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

    private static let new = Skin.pair(0x000000, 0x3A3A3A)
    private static let old = Skin.pair(0xE5E5E5, 0x1A1A1A)
    private static let oldInk = Skin.pair(0x1C1C1C, 0xB4B4B4)

    private var ink: Color { pressed || cover.isNew ? .white : Self.oldInk }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack(alignment: .top, spacing: 0) {
                Image(systemName: cover.icon).font(.system(size: 18, weight: .semibold)).frame(height: 22)
                Spacer(minLength: 0)
                if cover.isNew { Circle().fill(Skin.act).frame(width: 8, height: 8).padding(.top, 4) }
            }
            Spacer(minLength: 4)
            if !cover.big.isEmpty {
                HStack(alignment: .firstTextBaseline, spacing: 3) {
                    Text(cover.big).font(.system(size: 30, weight: .semibold)).kerning(-1).monospacedDigit()
                    if !cover.unit.isEmpty { Text(cover.unit).font(.system(size: 14, weight: .medium)) }
                }
                .lineLimit(1).minimumScaleFactor(0.7)
                .padding(.bottom, 5)
            }
            Text(cover.name).font(.system(size: 16, weight: .semibold)).kerning(-0.2).lineLimit(1).minimumScaleFactor(0.8)
            Text(V2Cover.fits(cover.line)).font(.system(size: 14)).opacity(0.7).lineLimit(1).minimumScaleFactor(0.85)
                .frame(height: 18, alignment: .leading).padding(.top, 1)
        }
        .foregroundStyle(ink)
        .padding(.leading, lead ? V2.side : 14).padding(.trailing, 10).padding(.top, 15).padding(.bottom, 12)
        .frame(maxWidth: .infinity, alignment: .topLeading)
        .frame(height: V2Covers.height)
        .background(pressed ? StoryInk.top : cover.isNew ? Self.new : Self.old)
        .contentShape(Rectangle())
    }
}
