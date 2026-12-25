import SwiftUI

enum Skin {
    static let key = "kosmos.look"
    static var v2: Bool = Skin.saved
    static var saved: Bool {
        #if targetEnvironment(simulator)
        if ProcessInfo.processInfo.environment["MOO_LOOK"] == "v2" { return true }
        #endif
        return (MooGroup.defaults ?? .standard).string(forKey: key) == "v2"
    }

    static func pair(_ light: UInt32, _ dark: UInt32) -> Color {
        Color(uiColor: UIColor { $0.userInterfaceStyle == .dark ? ui(dark) : ui(light) })
    }

    static func ui(_ h: UInt32) -> UIColor {
        UIColor(red: CGFloat((h >> 16) & 0xFF) / 255, green: CGFloat((h >> 8) & 0xFF) / 255, blue: CGFloat(h & 0xFF) / 255, alpha: 1)
    }

    static let red = pair(0xE60023, 0xD10020)
    static let top = pair(0x000000, 0x000000)
    static let act = pair(0xE60023, 0xFF3B55)
    static let page = pair(0xFFFFFF, 0x000000)
    static let ink = pair(0x000000, 0xFFFFFF)
    static let mut = pair(0x666666, 0xA0A0A0)
    static let hair = pair(0xE4E4E4, 0x2A2A2A)
    static let soft = pair(0xF2F2F2, 0x1A1A1A)
    static let soft2 = pair(0xE5E5E5, 0x272727)
    static let second = pair(0x2A2A2A, 0x2A2A2A)
    static let grayButton = pair(0xE2E2E2, 0x2E2E2E)

    static func r(_ classic: CGFloat) -> CGFloat {
        guard v2 else { return classic }
        return classic >= 16 ? 6 : min(classic, 10)
    }

    static func c(_ classic: Color) -> Color {
        guard v2 else { return classic }
        switch classic {
        case .red, .orange, .pink: return act
        case .green, .blue: return ink
        case .purple, .indigo, .teal, .mint, .cyan, .yellow, .brown: return mut
        default: return classic
        }
    }

    static func b(_ classic: CGFloat) -> CGFloat { v2 ? min(classic, 14) : classic }

    static var main: Color { v2 ? red : .primary }
    static var onMain: Color { v2 ? .white : Color(uiColor: .systemBackground) }

    static var on: Color { v2 ? act : .green }
}

struct Pill: InsettableShape {
    var inset: CGFloat = 0

    func path(in rect: CGRect) -> Path {
        let b = rect.insetBy(dx: inset, dy: inset)
        guard b.width > 0, b.height > 0 else { return Path() }
        guard Skin.v2, b.height > 16 else { return Capsule().path(in: b) }
        let r = min(14, b.height * 0.32)
        return Path(roundedRect: b, cornerRadius: r, style: .continuous)
    }

    func inset(by amount: CGFloat) -> Pill { Pill(inset: inset + amount) }
}
