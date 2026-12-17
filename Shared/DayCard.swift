import AppIntents
import SwiftUI

struct DayNow: Codable, Hashable {
    var tag: String
    var title: String
    var icon: String
    var line: String
    var over: String
    var more: Bool
    var gym: Bool
    var start: Date
    var end: Date
    var open: String?

    var on: String { open == "out" ? "Out" : open == "call" ? "On the call" : "On now" }
    var url: URL? {
        let p = tag.split(separator: "|")
        return p.count > 1 ? URL(string: "mooapp://routine/\(p[0])/\(p[1])") : URL(string: "mooapp://routine")
    }
    var details: URL? { url.flatMap { URL(string: $0.absoluteString + "/details") } }
}

struct DayTime: View {
    let n: DayNow
    let over: Bool
    let size: CGFloat

    var body: some View {
        Group {
            if over {
                Text(timerInterval: LiveTimer.range(n.end, n.end.addingTimeInterval(7200)), countsDown: false)
            } else if n.open != nil {
                Text(timerInterval: LiveTimer.range(n.start, n.end), countsDown: false)
            } else {
                Text(timerInterval: LiveTimer.range(n.start, n.end), countsDown: true)
            }
        }
        .font(.system(size: size, weight: .semibold).monospacedDigit())
        .foregroundStyle(over ? Color.orange : Color.primary)
        .lineLimit(1)
        .minimumScaleFactor(0.6)
        .multilineTextAlignment(.trailing)
        .frame(width: width, alignment: .trailing)
    }

    private var width: CGFloat {
        let long = !over && n.end.timeIntervalSince(n.start) >= 3599.5
        return CGFloat(long ? 5 : 4) * size * 0.64 + CGFloat(long ? 2 : 1) * size * 0.34 + 2
    }
}

struct DayLeftBar: View {
    let n: DayNow
    let over: Bool
    let acc: Color

    var body: some View {
        Group {
            if over { ProgressView(value: 1.0) } else {
                ProgressView(timerInterval: LiveTimer.range(n.start, n.end), countsDown: false) { EmptyView() } currentValueLabel: { EmptyView() }
            }
        }
        .progressViewStyle(.linear)
        .tint(over ? Color.orange : acc)
    }
}

struct DayButtons: View {
    let n: DayNow
    var over = false
    let acc: Color
    @Environment(\.colorScheme) private var scheme

    var body: some View {
        HStack(spacing: 10) {
            if over {
                Button(intent: DayDone(tag: n.tag)) { label("Done", scheme == .dark ? Color.black : Color.white, acc) }.buttonStyle(.plain)
            } else if let u = n.details {
                Link(destination: u) { label("Add details", scheme == .dark ? Color.black : Color.white, acc) }
            }
            if n.more {
                Button(intent: DayMore(tag: n.tag)) { label("+15 min", Color.primary, Color.primary.opacity(0.12)) }.buttonStyle(.plain)
            }
        }
    }

    private func label(_ t: String, _ ink: Color, _ fill: Color) -> some View {
        Text(t).font(.subheadline.weight(.semibold)).foregroundStyle(ink)
            .frame(maxWidth: .infinity, minHeight: 42).background(fill, in: Capsule())
    }
}

struct DayFace: View {
    let n: DayNow
    let over: Bool
    let acc: Color

    var body: some View {
        VStack(alignment: .leading, spacing: 11) {
            HStack(alignment: .center, spacing: 12) {
                VStack(alignment: .leading, spacing: 3) {
                    Label { Text(over ? "Time's up" : n.on) } icon: { Image(systemName: n.icon) }
                        .font(.footnote.weight(.semibold)).foregroundStyle(over ? Color.orange : acc).lineLimit(1)
                    Text(n.title).font(.headline).lineLimit(1)
                    Text(over ? n.over : n.line).font(.footnote).foregroundStyle(.secondary).lineLimit(1)
                }
                Spacer(minLength: 8)
                DayTime(n: n, over: over, size: 36)
            }
            if n.open == nil { DayLeftBar(n: n, over: over, acc: acc) }
            DayButtons(n: n, over: over, acc: acc)
        }
        .padding(16)
    }
}

struct DayDone: LiveActivityIntent {
    static let title: LocalizedStringResource = "Done"
    static let isDiscoverable = false

    @Parameter(title: "What") var tag: String

    init() {}
    init(tag: String) { self.tag = tag }

    @MainActor func perform() async throws -> some IntentResult {
        await LiveTimer.dayAct?(tag, false)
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
        await LiveTimer.dayAct?(tag, true)
        return .result()
    }
}
