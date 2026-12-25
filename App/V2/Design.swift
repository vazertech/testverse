import SwiftUI
import UIKit
import WidgetKit

@MainActor
final class Design: ObservableObject {
    static let shared = Design()
    @Published private(set) var v2 = Skin.v2

    func set(_ on: Bool) {
        guard on != v2 else { return }
        (MooGroup.defaults ?? .standard).set(on ? "v2" : "classic", forKey: Skin.key)
        Skin.v2 = on
        v2 = on
        Look.shared.push()
        TabState.shared.web?.evaluateJavaScript("window.KV2 && window.KV2.set(\(on))")
        WidgetCenter.shared.reloadAllTimelines()
    }

    static var js: String { "window.__kosmosV2 = \(Skin.v2);" }
}

enum TopKind { case tab, opened }

private struct TopKindKey: EnvironmentKey { static let defaultValue = TopKind.opened }

extension EnvironmentValues {
    var topKind: TopKind {
        get { self[TopKindKey.self] }
        set { self[TopKindKey.self] = newValue }
    }
}

struct TopStyle: ShapeStyle {
    enum Part { case ground, ink, dim, button }
    let part: Part

    func resolve(in e: EnvironmentValues) -> Color {
        guard Skin.v2 else {
            switch part {
            case .ground: return .black
            case .ink: return .white
            case .dim: return Color(.sRGB, red: 110 / 255, green: 110 / 255, blue: 115 / 255)
            case .button: return Color(.sRGB, red: 35 / 255, green: 35 / 255, blue: 38 / 255)
            }
        }
        if e.topKind == .tab {
            switch part {
            case .ground: return Skin.page
            case .ink: return Skin.ink
            case .dim: return Skin.mut
            case .button: return Skin.soft
            }
        }
        switch part {
        case .ground: return Skin.top
        case .ink: return .white
        case .dim: return Color.white.opacity(0.78)
        case .button: return Color.white.opacity(0.2)
        }
    }
}

extension View {
    @ViewBuilder func v2Bar() -> some View {
        if Skin.v2 {
            navigationBarTitleDisplayMode(.inline).navGround()
        } else {
            self
        }
    }

    func navGround() -> some View { modifier(NavGround()) }

    @ViewBuilder func shrinksBar() -> some View {
        if #available(iOS 18.0, *) {
            onScrollGeometryChange(for: CGFloat.self) { g in
                min(max(0, g.contentOffset.y + g.contentInsets.top), max(0, g.contentSize.height - g.containerSize.height))
            } action: { old, new in
                guard Skin.v2 else { return }
                V2Bar.moved(from: old, to: new)
            }
        } else {
            self
        }
    }
}

private struct NavGround: ViewModifier {
    func body(content: Content) -> some View {
        content
            .toolbarBackground(Color.black, for: .navigationBar)
            .toolbarBackground(.visible, for: .navigationBar)
            .toolbarColorScheme(.dark, for: .navigationBar)
    }
}

struct DesignPicker: View {
    @ObservedObject private var design = Design.shared

    var body: some View {
        HStack(spacing: 14) {
            card("Classic", on: !design.v2) { DesignMini(v2: false) } pick: { design.set(false) }
            card("New", on: design.v2) { DesignMini(v2: true) } pick: { design.set(true) }
        }
        .padding(.vertical, 8)
    }

    private func card<P: View>(_ name: String, on: Bool, @ViewBuilder picture: () -> P, pick: @escaping () -> Void) -> some View {
        let shot = picture()
        return Button {
            UISelectionFeedbackGenerator().selectionChanged()
            pick()
        } label: {
            VStack(spacing: 10) {
                shot.frame(height: 176).frame(maxWidth: .infinity)
                HStack(spacing: 6) {
                    Image(systemName: on ? "checkmark.circle.fill" : "circle")
                        .foregroundStyle(on ? Color.primary : Color.secondary.opacity(0.6))
                    Text(name).font(.subheadline.weight(on ? .semibold : .regular))
                }
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel(name + " look")
        .accessibilityAddTraits(on ? .isSelected : [])
    }
}

private struct DesignMini: View {
    let v2: Bool

    var body: some View {
        let shape = RoundedRectangle(cornerRadius: 14, style: .continuous)
        VStack(spacing: 0) {
            HStack { bar(34, 7, v2 ? .black : .white); Spacer(); RoundedRectangle(cornerRadius: v2 ? 3 : 6).fill(v2 ? red : Color.white.opacity(0.25)).frame(width: 12, height: 12) }
                .padding(.horizontal, 9).padding(.top, 14).padding(.bottom, 8)
                .background(v2 ? Color.white : Color.black)
            VStack(spacing: 0) {
                if v2 {
                    VStack(alignment: .leading, spacing: 5) { bar(26, 4, .white.opacity(0.7)); bar(46, 9, .white) }
                        .padding(9).frame(maxWidth: .infinity, alignment: .leading).background(Color.black)
                    HStack(spacing: 0) { Color(white: 0.95).frame(height: 24); Color(white: 0.9).frame(height: 24) }
                } else {
                    VStack(alignment: .leading, spacing: 5) { bar(26, 4, .black.opacity(0.25)); bar(46, 9, .black) }
                        .padding(9).frame(maxWidth: .infinity, alignment: .leading)
                        .background(RoundedRectangle(cornerRadius: 8).fill(Color(white: 0.95))).padding([.horizontal, .top], 7)
                }
                ForEach(0..<3, id: \.self) { _ in
                    HStack(spacing: 6) { Circle().fill(Color(white: 0.88)).frame(width: 12, height: 12); bar(42, 4, .black.opacity(0.35)); Spacer() }
                        .padding(.horizontal, 9).padding(.top, 9)
                }
                Spacer(minLength: 0)
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(Color.white)
            .clipShape(UnevenRoundedRectangle(topLeadingRadius: v2 ? 0 : 9, bottomLeadingRadius: v2 ? 0 : 9,
                                              bottomTrailingRadius: v2 ? 0 : 9, topTrailingRadius: v2 ? 0 : 9))
            .overlay(alignment: .bottom) {
                if v2 {
                    dots(lit: red, off: .black).frame(height: 18).background(Capsule().fill(Color.white).shadow(color: .black.opacity(0.18), radius: 4, y: 1))
                        .padding(.horizontal, 9).padding(.bottom, 8)
                }
            }
            if !v2 { dots(lit: .white, off: .white.opacity(0.4)).frame(height: 22) }
        }
        .frame(width: 98)
        .background(v2 ? Color.white : Color.black)
        .clipShape(shape)
        .overlay(shape.strokeBorder(Color.primary.opacity(0.14), lineWidth: 1))
        .accessibilityHidden(true)
    }

    private var red: Color { Color(uiColor: Skin.ui(0xE60023)) }

    private func bar(_ w: CGFloat, _ h: CGFloat, _ c: Color) -> some View {
        RoundedRectangle(cornerRadius: h / 3).fill(c).frame(width: w, height: h)
    }

    private func dots(lit: Color, off: Color) -> some View {
        HStack(spacing: 0) {
            ForEach(0..<5, id: \.self) { i in
                RoundedRectangle(cornerRadius: 1.5).fill(i == 0 ? lit : off).frame(width: 6, height: 6).frame(maxWidth: .infinity)
            }
        }
    }
}
