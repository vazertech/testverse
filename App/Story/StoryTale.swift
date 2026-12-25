import SwiftUI

enum StoryInk {
    static var forced = false
    static var on: Bool { forced || (MooGroup.defaults ?? .standard).string(forKey: "kosmos.look") == "v2" }

    static func ui(_ h: UInt32) -> UIColor {
        UIColor(red: CGFloat((h >> 16) & 0xFF) / 255, green: CGFloat((h >> 8) & 0xFF) / 255, blue: CGFloat(h & 0xFF) / 255, alpha: 1)
    }
    private static func pair(_ light: UInt32, _ dark: UInt32) -> UIColor {
        UIColor { $0.userInterfaceStyle == .dark ? ui(dark) : ui(light) }
    }
    static let topUI = pair(0x000000, 0x1A1A1A)
    static let pageUI = pair(0xFFFFFF, 0x000000)
    static let top = Color(uiColor: topUI)
    static let act = Color(uiColor: pair(0xE60023, 0xFF3B55))
    static let page = Color(uiColor: pageUI)
    static let ink = Color(uiColor: pair(0x000000, 0xFFFFFF))
    static let mut = Color(uiColor: pair(0x666666, 0xA0A0A0))
    static let hair = Color(uiColor: pair(0xE4E4E4, 0x2A2A2A))
    static let soft = Color(uiColor: pair(0xF2F2F2, 0x1A1A1A))
    static let soft2 = Color(uiColor: pair(0xE5E5E5, 0x272727))
    static let grip = Color(uiColor: pair(0xC4C4C4, 0x555555))
}

struct Tale: Identifiable {
    struct Number {
        var value: Double
        var from: Double = 0
        var say: (Double) -> String
    }
    enum Head { case number(Number), words(String) }

    struct Bar: Identifiable {
        let id: Int
        var label: String
        var value: Double
        var says: String
        var about = ""
        var lit = false
    }
    struct Line {
        var values: [Double]
        var base: Double?
        var part = 1.0
        var read: (Int) -> (big: String, small: String)
        var from = "", to = ""
        var baseSays = ""
    }
    struct Tile { var big = ""; var unit = ""; var line = "" }
    struct Fact: Identifiable {
        var name: String
        var value: String
        var id: String { name }
    }
    enum Drawing { case none, line(Line), bars([Bar]), facts([Fact]) }

    struct Voice {
        var path: String
        var cues: [(at: Double, text: String)]
    }

    let id: String
    var title: String
    var slim: String?
    var slimValue: String?
    var sample = false
    var head: Head
    var small = ""
    var drawing = Drawing.none
    var page: (StoryDoor) -> AnyView
    var picture: URL?
    var link: URL?
    var voice: Voice?
    var seconds = 8.0
    var mark = ""
    var chip = ""
    var tile: Tile?

    var isNumber: Bool { if case .number = head { return true }; return false }
    var barTitle: String { slim ?? title }
}

struct StoryRing: Identifiable {
    let id: String
    var label: String
    var icon: String
    var tales: [Tale] = []
    var fresh = true
    var load: (@MainActor () async -> [Tale])? = nil

    var mark: String { tales.map(\.mark).joined(separator: "|") }
}

@MainActor final class StoryDoor: ObservableObject {
    @Published var isOpen = false
    @Published var isLive = false
    @Published var flush = false
    @Published var site = ""
    @Published var other = ""
    var room: CGFloat = 815
    var floor: CGFloat = 230
    var again: () -> Void = {}
    var swap: () -> Void = {}
    var out: () -> Void = {}
    var toTop: () -> Void = {}
    var go: (String) -> Void = { _ in }
    var pull: () -> Void = {}
    var shut: () -> Void = {}
    var leave: (@escaping () -> Void) -> Void = { $0() }
    weak var outer: UIScrollView?
    weak var inner: UIScrollView? {
        didSet { if let inner, let outer { inner.panGestureRecognizer.require(toFail: outer.panGestureRecognizer) } }
    }
}

@MainActor final class StoryPaneState: ObservableObject {
    @Published var pull = 0.0
    @Published var live = false
    @Published var hold = false
    @Published var read: Double?
    @Published var caption = ""
    @Published var voiced = false
    @Published var muted = false
    @Published var still = false
    let clock = StoryClockFace()
}
@MainActor final class StoryClockFace: ObservableObject { @Published var part = 0.0 }

struct StoryFit: Equatable {
    var w: CGFloat = 402
    var h: CGFloat = 874
    var top: CGFloat = 59
    var sole: CGFloat = 18

    var red: CGFloat { (h * 452 / 874).rounded() }
    var low: CGFloat { 150 + sole }
    var open: CGFloat { red - low }
    let lid: CGFloat = 25
    var titleY: CGFloat { lid + 74 }
    var headY: CGFloat { lid + 88 }
    var wordY: CGFloat { lid + 68 }
    var lowY: CGFloat { lid + 47 }
    func big(_ s: String) -> CGFloat {
        let n = CGFloat(max(s.count, 1)), wide = (w - 40) / (n * 0.56)
        return min(68, max(34, wide))
    }
}
