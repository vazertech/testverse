import ActivityKit
import AppIntents
import SwiftUI
import WidgetKit

struct TimerLiveActivity: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: LiveTimerAttributes.self) { context in
            if context.attributes.kind == "gym", let g = context.state.gym {
                GymCard(p: TimerParts(context: context), g: g)
            } else if let n = context.state.day {
                DayCard(p: TimerParts(context: context), n: n)
            } else {
                TimerCard(p: TimerParts(context: context))
            }
        } dynamicIsland: { context in
            let p = TimerParts(context: context)
            if context.attributes.kind == "gym", let g = context.state.gym { return GymIsland.make(p, g) }
            if let n = context.state.day { return DayIsland.make(p, n) }
            return DynamicIsland {
                DynamicIslandExpandedRegion(.leading) {
                    TimerButtons(p: p)
                        .frame(maxHeight: .infinity)
                        .padding(.leading, 4)
                }
                DynamicIslandExpandedRegion(.trailing, priority: 1) {
                    VStack(alignment: .trailing, spacing: 0) {
                        Text(p.name)
                            .font(.subheadline.weight(.semibold))
                            .foregroundStyle(p.acc)
                            .lineLimit(1)
                        TimerTime(p: p, size: 40)
                            .foregroundStyle(.white)
                    }
                    .padding(.trailing, 4)
                    .dynamicIsland(verticalPlacement: .belowIfTooWide)
                }
                DynamicIslandExpandedRegion(.bottom) {
                    VStack(alignment: .leading, spacing: 8) {
                        if !p.up {
                            TimerProgress(p: p)
                                .progressViewStyle(.linear)
                                .tint(p.acc)
                        }
                        Text(p.caption)
                            .font(.footnote)
                            .foregroundStyle(.secondary)
                            .lineLimit(1)
                    }
                    .padding(.horizontal, 4)
                    .padding(.top, 4)
                }
            } compactLeading: {
                Image(systemName: p.icon)
                    .font(.system(size: 15, weight: .semibold))
                    .foregroundStyle(p.acc)
            } compactTrailing: {
                TimerTime(p: p, size: 15)
                    .foregroundStyle(p.acc)
            } minimal: {
                TimerRing(p: p)
            }
            .keylineTint(p.acc)
            .widgetURL(LiveTimer.url(p.kind))
        }
    }
}

struct TimerParts {
    let context: ActivityViewContext<LiveTimerAttributes>

    var s: LiveTimerAttributes.ContentState { context.state }
    var kind: String { context.attributes.kind }
    var name: String { context.attributes.name }
    var icon: String { context.attributes.icon }
    var up: Bool { context.attributes.up }
    var acc: Color { (Accent(rawValue: s.accent) ?? Accent.current).color }
    var paused: Bool { s.frozen != nil }

    var goingOn: Bool {
        guard context.isStale, !paused, let to = s.allTo else { return false }
        return to.timeIntervalSince(s.end) > 0.5
    }

    var done: Bool { context.isStale && !paused && !goingOn }

    var caption: String {
        if done { return s.after.isEmpty ? "Done" : s.after }
        if goingOn { return "Left in all · open the app for the round" }
        return s.line
    }

    func width(_ size: CGFloat) -> CGFloat {
        let colons = s.chars >= 7 ? 2 : 1
        let digits = max(3, s.chars - colons)
        let w = CGFloat(digits) * size * 0.64 + CGFloat(colons) * size * 0.34 + 2
        return done ? max(w, size * 2.7) : w
    }
}

struct TimerCard: View {
    let p: TimerParts
    @Environment(\.colorScheme) private var scheme

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack(alignment: .center, spacing: 12) {
                TimerButtons(p: p)
                Spacer(minLength: 8)
                VStack(alignment: .trailing, spacing: 0) {
                    Label {
                        Text(p.name)
                    } icon: {
                        Image(systemName: p.icon)
                    }
                    .font(.subheadline.weight(.semibold))
                    .foregroundStyle(p.acc)
                    .lineLimit(1)
                    TimerTime(p: p, size: 46)
                        .foregroundStyle(.primary)
                }
            }
            if !p.up {
                TimerProgress(p: p)
                    .progressViewStyle(.linear)
                    .tint(p.acc)
            }
            Text(p.caption)
                .font(.footnote)
                .foregroundStyle(.secondary)
                .lineLimit(1)
        }
        .padding(18)
        .activityBackgroundTint(scheme == .dark ? Color.black : Color.white)
        .activitySystemActionForegroundColor(scheme == .dark ? Color.white : Color.black)
        .widgetURL(LiveTimer.url(p.kind))
    }
}

struct TimerTime: View {
    let p: TimerParts
    let size: CGFloat

    var body: some View {
        face
            .font(.system(size: size, weight: .semibold).monospacedDigit())
            .lineLimit(1)
            .minimumScaleFactor(0.6)
            .multilineTextAlignment(.trailing)
            .frame(width: p.width(size), alignment: .trailing)
    }

    @ViewBuilder private var face: some View {
        if p.done {
            Text("Done")
        } else if let f = p.s.frozen {
            Text(LiveTimer.clock(f, up: p.up))
        } else if p.goingOn, let a = p.s.allFrom, let b = p.s.allTo {
            Text(timerInterval: LiveTimer.range(a, b), countsDown: true)
        } else {
            Text(timerInterval: LiveTimer.range(p.s.start, p.s.end), countsDown: !p.up)
        }
    }
}

struct TimerProgress: View {
    let p: TimerParts

    var body: some View {
        if p.done {
            ProgressView(value: 0.0)
        } else if p.paused {
            ProgressView(value: min(1, max(0, p.s.left)))
        } else if p.goingOn, let a = p.s.allFrom, let b = p.s.allTo {
            ProgressView(timerInterval: LiveTimer.range(a, b), countsDown: true) { EmptyView() } currentValueLabel: { EmptyView() }
        } else {
            ProgressView(timerInterval: LiveTimer.range(p.s.start, p.s.end), countsDown: true) { EmptyView() } currentValueLabel: { EmptyView() }
        }
    }
}

struct TimerRing: View {
    let p: TimerParts

    var body: some View {
        if p.up || p.done {
            Image(systemName: p.done ? "checkmark" : p.icon)
                .font(.system(size: 13, weight: .semibold))
                .foregroundStyle(p.acc)
        } else {
            TimerProgress(p: p)
                .progressViewStyle(.circular)
                .tint(p.acc)
        }
    }
}

struct TimerButtons: View {
    let p: TimerParts

    var body: some View {
        HStack(spacing: 10) {
            if !p.done {
                Button(intent: LiveTimerToggle(kind: p.kind)) {
                    Image(systemName: p.paused ? "play.fill" : "pause.fill")
                        .font(.system(size: 18, weight: .semibold))
                        .foregroundStyle(p.acc)
                        .frame(width: 46, height: 46)
                        .background(p.acc.opacity(0.22), in: Circle())
                }
                .buttonStyle(.plain)
                .accessibilityLabel(p.paused ? "Go on" : "Pause")
            }
            Button(intent: LiveTimerStop(kind: p.kind)) {
                Image(systemName: "xmark")
                    .font(.system(size: 17, weight: .semibold))
                    .foregroundStyle(.primary)
                    .frame(width: 46, height: 46)
                    .background(Color.primary.opacity(0.14), in: Circle())
            }
            .buttonStyle(.plain)
            .accessibilityLabel("Stop")
        }
    }
}

extension TimerParts {
    var resting: Bool { !s.line.isEmpty }
}

struct GymDoneButton: View {
    let p: TimerParts
    var size: CGFloat = 52

    var body: some View {
        Button(intent: GymSetDone()) {
            Image(systemName: "checkmark")
                .font(.system(size: size * 0.4, weight: .bold))
                .foregroundStyle(.white)
                .frame(width: size, height: size)
                .background(p.acc, in: Circle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel("Set done")
    }
}

struct GymRestRow: View {
    let p: TimerParts

    var body: some View {
        HStack(spacing: 10) {
            Text(p.done ? p.s.after : p.s.line)
                .font(.footnote.weight(.semibold))
                .foregroundStyle(p.acc)
                .lineLimit(1)
            TimerProgress(p: p)
                .progressViewStyle(.linear)
                .tint(p.acc)
            if !p.done {
                TimerTime(p: p, size: 15)
            }
        }
    }
}

struct GymCard: View {
    let p: TimerParts
    let g: GymNow
    @Environment(\.colorScheme) private var scheme

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(alignment: .center, spacing: 14) {
                VStack(alignment: .leading, spacing: 3) {
                    Label {
                        Text(g.pos)
                    } icon: {
                        Image(systemName: "dumbbell.fill")
                    }
                    .font(.subheadline.weight(.semibold))
                    .foregroundStyle(p.acc)
                    .lineLimit(1)
                    Text(g.ex)
                        .font(.headline)
                        .lineLimit(1)
                    HStack(alignment: .firstTextBaseline, spacing: 8) {
                        if !g.load.isEmpty {
                            Text(g.load)
                                .font(.system(size: 26, weight: .semibold).monospacedDigit())
                                .lineLimit(1)
                                .minimumScaleFactor(0.7)
                        }
                        Text(g.set)
                            .font(.subheadline)
                            .foregroundStyle(.secondary)
                            .lineLimit(1)
                    }
                }
                Spacer(minLength: 8)
                if !g.all {
                    GymDoneButton(p: p, size: 56)
                }
            }
            if p.resting {
                GymRestRow(p: p)
            }
            Text(g.next)
                .font(.footnote)
                .foregroundStyle(.secondary)
                .lineLimit(1)
        }
        .padding(18)
        .activityBackgroundTint(scheme == .dark ? Color.black : Color.white)
        .activitySystemActionForegroundColor(scheme == .dark ? Color.white : Color.black)
        .widgetURL(LiveTimer.url("gym"))
    }
}

enum GymIsland {
    static func make(_ p: TimerParts, _ g: GymNow) -> DynamicIsland {
        let short = g.set.replacingOccurrences(of: "Set ", with: "").replacingOccurrences(of: " of ", with: "/")
        return DynamicIsland {
            DynamicIslandExpandedRegion(.leading, priority: 1) {
                VStack(alignment: .leading, spacing: 2) {
                    Text(g.ex)
                        .font(.subheadline.weight(.semibold))
                        .foregroundStyle(p.acc)
                        .lineLimit(1)
                    Text(g.load.isEmpty ? g.set : g.load)
                        .font(.system(size: 24, weight: .semibold).monospacedDigit())
                        .foregroundStyle(.white)
                        .lineLimit(1)
                        .minimumScaleFactor(0.7)
                }
                .padding(.leading, 4)
                .dynamicIsland(verticalPlacement: .belowIfTooWide)
            }
            DynamicIslandExpandedRegion(.trailing) {
                if !g.all {
                    GymDoneButton(p: p, size: 50)
                        .frame(maxHeight: .infinity)
                        .padding(.trailing, 4)
                }
            }
            DynamicIslandExpandedRegion(.bottom) {
                VStack(alignment: .leading, spacing: 8) {
                    if p.resting {
                        GymRestRow(p: p)
                    }
                    Text(g.all ? g.next : g.set + " · " + g.next)
                        .font(.footnote)
                        .foregroundStyle(.secondary)
                        .lineLimit(1)
                }
                .padding(.horizontal, 4)
                .padding(.top, 2)
            }
        } compactLeading: {
            Image(systemName: "dumbbell.fill")
                .font(.system(size: 14, weight: .semibold))
                .foregroundStyle(p.acc)
        } compactTrailing: {
            if p.resting && !p.done {
                TimerTime(p: p, size: 15)
                    .foregroundStyle(p.acc)
            } else {
                Text(g.all ? "Done" : short)
                    .font(.system(size: 15, weight: .semibold).monospacedDigit())
                    .foregroundStyle(p.acc)
            }
        } minimal: {
            if p.resting && !p.done {
                TimerRing(p: p)
            } else {
                Image(systemName: "dumbbell.fill")
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundStyle(p.acc)
            }
        }
        .keylineTint(p.acc)
        .widgetURL(LiveTimer.url("gym"))
    }
}

struct DayCard: View {
    let p: TimerParts
    let n: DayNow
    @Environment(\.colorScheme) private var scheme

    var body: some View {
        DayFace(n: n, over: p.context.isStale, acc: p.acc)
            .activityBackgroundTint(scheme == .dark ? Color.black : Color.white)
            .activitySystemActionForegroundColor(scheme == .dark ? Color.white : Color.black)
            .widgetURL(n.url)
    }
}

enum DayIsland {
    static func make(_ p: TimerParts, _ n: DayNow) -> DynamicIsland {
        let over = p.context.isStale, tone: Color = over ? Color.orange : p.acc
        return DynamicIsland {
            DynamicIslandExpandedRegion(.leading, priority: 1) {
                VStack(alignment: .leading, spacing: 2) {
                    Label { Text(n.title) } icon: { Image(systemName: n.icon) }
                        .font(.subheadline.weight(.semibold)).foregroundStyle(tone).lineLimit(1)
                    Text(over ? n.over : n.line).font(.footnote).foregroundStyle(.secondary).lineLimit(1)
                }
                .padding(.leading, 4)
                .dynamicIsland(verticalPlacement: .belowIfTooWide)
            }
            DynamicIslandExpandedRegion(.trailing) {
                DayTime(n: n, over: over, size: 28).padding(.trailing, 4)
            }
            DynamicIslandExpandedRegion(.bottom) {
                VStack(spacing: 10) {
                    if n.open == nil { DayLeftBar(n: n, over: over, acc: p.acc) }
                    DayButtons(n: n, over: over, acc: p.acc)
                }
                .padding(.horizontal, 4)
                .padding(.top, 4)
            }
        } compactLeading: {
            Image(systemName: n.icon).font(.system(size: 14, weight: .semibold)).foregroundStyle(tone)
        } compactTrailing: {
            if over { Text("Time's up").font(.system(size: 13, weight: .semibold)).foregroundStyle(tone) } else {
                DayTime(n: n, over: false, size: 15)
            }
        } minimal: {
            if over || n.open != nil { Image(systemName: n.icon).font(.system(size: 13, weight: .semibold)).foregroundStyle(tone) } else {
                ProgressView(timerInterval: LiveTimer.range(n.start, n.end), countsDown: true) { EmptyView() } currentValueLabel: { EmptyView() }
                    .progressViewStyle(.circular).tint(tone)
            }
        }
        .keylineTint(tone)
        .widgetURL(n.url)
    }
}
