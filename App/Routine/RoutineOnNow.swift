import SwiftUI

struct RtOnFace: View {
    let on: RoutineOn
    var titled = true
    @ObservedObject private var look = Look.shared

    var body: some View {
        TimelineView(.periodic(from: .now, by: 1)) { c in
            let open = !on.open.isEmpty, over = on.over(c.date)
            let left = open ? c.date.timeIntervalSince(on.start) : on.end.timeIntervalSince(c.date)
            let tone: Color = over ? Color.orange : look.accent.color
            VStack(alignment: .leading, spacing: 12) {
                HStack(spacing: 8) {
                    Circle().fill(tone).frame(width: 8, height: 8)
                    Text(over ? "Time's up" : on.open == "out" ? "Out" : on.open == "call" ? "On the call" : on.open == "game" ? "Playing" : "On now").font(.subheadline.weight(.semibold)).foregroundStyle(tone)
                }
                if titled {
                    VStack(alignment: .leading, spacing: 3) {
                        Text(on.title).font(.title3.weight(.semibold)).fixedSize(horizontal: false, vertical: true)
                        if !on.note.isEmpty { Text(on.note).font(.subheadline).foregroundStyle(.secondary) }
                    }
                }
                HStack(alignment: .firstTextBaseline, spacing: 8) {
                    Text(LiveTimer.clock(abs(left), up: over || open)).font(.system(size: 50, weight: .semibold).monospacedDigit())
                        .foregroundStyle(over ? Color.orange : Color.primary)
                        .lineLimit(1).minimumScaleFactor(0.7)
                    Text(over ? "over" : open ? "so far" : "left").font(.title3).foregroundStyle(.secondary)
                }
                if !open { RtBar(part: Self.part(on, c.date), tone: tone) }
                Text(on.line).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .accessibilityElement(children: .combine)
        }
    }

    static func part(_ on: RoutineOn, _ now: Date) -> Double {
        min(1, max(0, now.timeIntervalSince(on.start) / max(60, on.end.timeIntervalSince(on.start))))
    }
}

struct RtBar: View {
    let part: Double
    let tone: Color
    var body: some View {
        GeometryReader { g in
            ZStack(alignment: .leading) {
                Capsule().fill(RtFill.chip)
                Capsule().fill(tone).frame(width: max(6, g.size.width * part))
            }
        }
        .frame(height: 6)
        .accessibilityHidden(true)
    }
}

struct RtRing: View {
    let part: Double
    let tone: Color
    var body: some View {
        Circle().stroke(RtFill.chip, lineWidth: 3)
            .overlay(Circle().trim(from: 0, to: max(0.03, part)).stroke(tone, style: StrokeStyle(lineWidth: 3, lineCap: .round)).rotationEffect(.degrees(-90)))
            .frame(width: 17, height: 17)
            .accessibilityLabel("On now")
    }
}
