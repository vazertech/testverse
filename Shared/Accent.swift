import SwiftUI

enum Accent: String, CaseIterable, Identifiable {
    case green, blue, purple, pink, orange, teal
    case red
    static let allCases: [Accent] = [.green, .blue, .purple, .pink, .orange, .teal]
    var id: String { rawValue }
    var label: String { rawValue.prefix(1).uppercased() + rawValue.dropFirst() }
    var color: Color { Color(uiColor: UIColor { $0.userInterfaceStyle == .dark ? Self.ui(bright: self) : Self.ui(deep: self) }) }
    var bright: Color { Color(uiColor: Self.ui(bright: self)) }
    var deep: Color { Color(uiColor: Self.ui(deep: self)) }

    private static func ui(bright a: Accent) -> UIColor {
        switch a {
        case .green: return hex(0x25D366)
        case .blue: return hex(0x0A84FF)
        case .purple: return hex(0x8E5CF7)
        case .pink: return hex(0xFF377E)
        case .orange: return hex(0xFF9500)
        case .teal: return hex(0x12B5A6)
        case .red: return hex(0xFF3B55)
        }
    }

    private static func ui(deep a: Accent) -> UIColor {
        switch a {
        case .green: return hex(0x11883F)
        case .blue: return hex(0x0071E3)
        case .purple: return hex(0x7A45EC)
        case .pink: return hex(0xD61F63)
        case .orange: return hex(0xB85600)
        case .teal: return hex(0x0E8077)
        case .red: return hex(0xE60023)
        }
    }

    private static func hex(_ h: UInt32) -> UIColor {
        UIColor(red: CGFloat((h >> 16) & 0xFF) / 255, green: CGFloat((h >> 8) & 0xFF) / 255, blue: CGFloat(h & 0xFF) / 255, alpha: 1)
    }

    static var current: Accent {
        if Skin.saved { return .red }
        return Accent(rawValue: (MooGroup.defaults ?? .standard).string(forKey: "moo.accent") ?? "") ?? .green
    }
}
