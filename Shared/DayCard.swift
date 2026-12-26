import AppIntents
import SwiftUI

struct DayWait: Codable, Hashable {
    var tag: String
    var title: String
    var icon: String
    var line: String
    var at: String
    var yes: String
    var early: String
}

struct DayNow: Codable, Hashable {
    var tag: String
    var title: String
    var icon: String
    var line: String
    var more: Bool
    var gym: Bool
    var start: Date
    var end: Date
    var open: String?
    var wait: DayWait?
    var next: DayWait?

    var on: String { open == "out" ? "Out" : open == "call" ? "On the call" : "On now" }
    func asks(_ over: Bool) -> DayWait? { wait ?? (over ? next : nil) }
    func url(_ over: Bool) -> URL? {
        let p = (asks(over)?.tag ?? tag).split(separator: "|")
        return p.count > 1 ? URL(string: "mooapp://routine/\(p[0])/\(p[1])") : URL(string: "mooapp://routine")
    }
}

struct DayTime: View {
    let n: DayNow
    let over: Bool
    let size: CGFloat

    private var up: Bool { over || n.open != nil }
    var body: some View {
        Group {
            if let w = n.asks(over) { Text(w.at) } else if up {
                Text(timerInterval: LiveTimer.range(n.start, max(n.end, n.start.addingTimeInterval(43200))), countsDown: false)
            } else {
                Text(timerInterval: LiveTimer.range(n.start, n.end), countsDown: true)
            }
        }
        .font(.system(size: size, weight: .semibold).monospacedDigit())
        .foregroundStyle(Color.primary)
        .lineLimit(1)
        .minimumScaleFactor(0.6)
        .multilineTextAlignment(.trailing)
        .frame(width: width, alignment: .trailing)
    }

    private var width: CGFloat {
        let long = n.asks(over) == nil && (up || n.end.timeIntervalSince(n.start) >= 3599.5)
        return CGFloat(long ? 5 : 4) * size * 0.64 + CGFloat(long ? 2 : 1) * size * 0.34 + 2
    }
}

struct DayLeftBar: View {
    let n: DayNow
    let acc: Color

    var body: some View {
        ProgressView(timerInterval: LiveTimer.range(n.start, n.end), countsDown: false) { EmptyView() } currentValueLabel: { EmptyView() }
            .progressViewStyle(.linear)
            .tint(acc)
    }
}

struct DayButtons: View {
    let n: DayNow
    var over = false
    let acc: Color
    @Environment(\.colorScheme) private var scheme

    static func any(_ n: DayNow, _ over: Bool) -> Bool { n.asks(over) != nil || n.next != nil || (n.more && !over) }

    var body: some View {
        HStack(spacing: 10) {
            if let w = n.asks(over) {
                yes(w) { label(w.yes, scheme == .dark ? Color.black : Color.white, acc) }
                Button(intent: DayCancel(tag: w.tag)) { label("Cancel", Color.primary, quiet) }.buttonStyle(.plain)
            } else {
                if let x = n.next { yes(x) { label(x.early, Color.primary, quiet) } }
                if n.more && !over { Button(intent: DayMore(tag: n.tag)) { label("+15 min", Color.primary, quiet) }.buttonStyle(.plain) }
            }
        }
    }

    @ViewBuilder private func yes<L: View>(_ w: DayWait, @ViewBuilder _ face: () -> L) -> some View {
        if w.tag.hasSuffix("|bed") { Button(intent: DayBed(tag: w.tag), label: face).buttonStyle(.plain) } else {
            Button(intent: DayStart(tag: w.tag), label: face).buttonStyle(.plain)
        }
    }

    private var quiet: Color { Color.primary.opacity(0.12) }
    private func label(_ t: String, _ ink: Color, _ fill: Color) -> some View {
        Text(t).font(.subheadline.weight(.semibold)).foregroundStyle(ink).lineLimit(1).minimumScaleFactor(0.75).padding(.horizontal, 12)
            .frame(maxWidth: .infinity, minHeight: 42).background(fill, in: Pill())
    }
}

struct DayFace: View {
    let n: DayNow
    let over: Bool
    let acc: Color

    var body: some View {
        let w = n.asks(over)
        VStack(alignment: .leading, spacing: 11) {
            HStack(alignment: .center, spacing: 12) {
                VStack(alignment: .leading, spacing: 3) {
                    Label { Text(w == nil ? n.on : "Time for") } icon: { Image(systemName: w?.icon ?? n.icon) }
                        .font(.footnote.weight(.semibold)).foregroundStyle(acc).lineLimit(1)
                    Text(w?.title ?? n.title).font(.headline).lineLimit(1)
                    let line = w?.line ?? (over ? "" : n.line)
                    if !line.isEmpty { Text(line).font(.footnote).foregroundStyle(.secondary).lineLimit(1) }
                }
                Spacer(minLength: 8)
                DayTime(n: n, over: over, size: 36)
            }
            if n.open == nil && w == nil && !over { DayLeftBar(n: n, acc: acc) }
            if DayButtons.any(n, over) { DayButtons(n: n, over: over, acc: acc) }
        }
        .padding(16)
    }
}

struct DayStart: LiveActivityIntent {
    static let title: LocalizedStringResource = "Start"
    static let isDiscoverable = false
    @available(iOS 26.0, *) static var supportedModes: IntentModes { [.background, .foreground(.deferred)] }

    @Parameter(title: "What") var tag: String

    init() {}
    init(tag: String) { self.tag = tag }

    @MainActor func perform() async throws -> some IntentResult {
        await LiveTimer.dayAct?(tag, "start")
        return .result()
    }
}

struct DayBed: LiveActivityIntent {
    static let title: LocalizedStringResource = "Going to bed"
    static let isDiscoverable = false

    @Parameter(title: "What") var tag: String

    init() {}
    init(tag: String) { self.tag = tag }

    @MainActor func perform() async throws -> some IntentResult {
        await LiveTimer.dayAct?(tag, "start")
        return .result()
    }
}

struct DayCancel: LiveActivityIntent {
    static let title: LocalizedStringResource = "Cancel"
    static let isDiscoverable = false
    static let openAppWhenRun = true

    @Parameter(title: "What") var tag: String

    init() {}
    init(tag: String) { self.tag = tag }

    @MainActor func perform() async throws -> some IntentResult {
        await LiveTimer.dayAct?(tag, "cancel")
        return .result()
    }
}

struct DayMore: LiveActivityIntent {
    static let title: LocalizedStringResource = "15 minutes more"
    static let isDiscoverable = false

    @Parameter(title: "What") var tag: String

    init() {}
    init(tag: String) { self.tag = tag }

    @MainActor func perform() async throws -> some IntentResult {
        await LiveTimer.dayAct?(tag, "more")
        return .result()
    }
}
