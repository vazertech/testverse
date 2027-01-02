import SwiftUI

struct SleepTool: View {
    @AppStorage("tools.sleep.last") private var last = ""
    @AppStorage("tools.sleep.goal") private var goal: Double = 7.5
    @State private var mooGoal: Double?
    @State private var halves = 14
    @State private var quality = 0
    @State private var note = ""
    @State private var sending = false
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var look = Look.shared

    private static let faces = [("Awful", "1"), ("Poor", "2"), ("Okay", "3"), ("Good", "4"), ("Great", "5")]
    private static let faceIcons = ["cloud.rain", "cloud", "cloud.sun", "sun.max", "sparkles"]
    private var parts: [String] { last.split(separator: "|", omittingEmptySubsequences: false).map(String.init) }
    private var loggedToday: Bool { parts.count > 2 && parts[2] == LifeDay.night() }
    private var hours: Double { Double(halves) / 2 }

    var body: some View {
        ToolPage(title: "Sleep") {
            if Skin.v2 {
                LivePanel(icon: "moon.fill", title: loggedToday ? "Logged this morning" : "Last night", inset: true, side: { EmptyView() }) {
                    LiveStepper(less: { halves = max(0, halves - 1) }, more: { halves = min(24, halves + 1) }, by: "Half an hour") {
                        LiveNumber(V2HealthGoal.span(hours), size: 48)
                    }
                    .padding(.top, 4)
                    Text(hours >= goal - 0.25 ? "Your goal, met" : V2HealthGoal.span(goal - hours) + " under your goal of " + V2HealthGoal.span(goal))
                        .font(.system(size: 15)).foregroundStyle(Skin.mut).contentTransition(.numericText()).frame(maxWidth: .infinity)
                        .animation(Live.still ? nil : Live.spring, value: halves)
                    V2HealthRuler(value: Binding(get: { hours }, set: { halves = Int(($0 * 2).rounded()) }), step: 0.5, range: 0...12, major: 2, gap: 26,
                                  label: { Fmt.n($0) + " h" })
                        .padding(.top, 16).padding(.horizontal, -16)
                }
            } else { ToolCard(title: loggedToday ? "Logged this morning" : "Last night") {
                HStack(alignment: .center, spacing: 16) {
                    ZStack {
                        Circle().fill(look.accent.color.opacity(0.14))
                        Image(systemName: "moon.zzz.fill")
                            .font(.system(size: 34, weight: .semibold))
                            .foregroundStyle(look.accent.color)
                    }
                    .frame(width: 88, height: 88)
                    VStack(alignment: .leading, spacing: 4) {
                        HStack(alignment: .lastTextBaseline, spacing: 6) {
                            Text(Self.span(hours)).font(.system(size: 36, weight: .semibold)).monospacedDigit()
                            Text("of \(Self.span(goal))").font(.headline).foregroundStyle(.secondary)
                        }
                        Text(hours >= goal - 0.25 ? "Your goal, met." : "\(Self.span(max(0, goal - hours))) under your goal")
                            .font(.footnote).foregroundStyle(.secondary)
                    }
                    Spacer(minLength: 0)
                }
                .animation(.easeOut(duration: 0.3), value: halves)
                LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 6), count: 8), spacing: 12) {
                    ForEach(1...24, id: \.self) { i in
                        Button {
                            halves = halves == i ? i - 1 : i
                            Haptic.tap()
                        } label: {
                            Image(systemName: i <= halves ? "moon.fill" : "moon")
                                .font(.system(size: 20))
                                .foregroundStyle(i <= halves ? look.accent.color : Color.secondary.opacity(0.45))
                                .frame(maxWidth: .infinity, minHeight: 28)
                        }
                        .buttonStyle(.plain)
                        .accessibilityLabel(Self.span(Double(i) / 2))
                    }
                }
                Text("Each moon is half an hour: tap the last one you slept to.").font(.caption).foregroundStyle(.secondary)
            } }
            ToolCard(title: "How it felt") {
                HStack(spacing: 8) {
                    ForEach(Array(Self.faces.enumerated()), id: \.offset) { i, f in
                        let on = quality == i + 1
                        Button {
                            quality = on ? 0 : i + 1
                            Haptic.tap()
                        } label: {
                            VStack(spacing: 6) {
                                Image(systemName: Self.faceIcons[i]).font(.system(size: 20, weight: .semibold))
                                Text(f.0).font(.caption.weight(.medium))
                            }
                            .frame(maxWidth: .infinity, minHeight: 64)
                            .foregroundStyle(on ? Color(uiColor: .systemBackground) : Color.primary)
                            .background(RoundedRectangle(cornerRadius: Skin.r(16), style: .continuous)
                                .fill(on ? Color.primary : Color.primary.opacity(0.06)))
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
            VStack(spacing: 10) {
                WideButton(title: loggedToday ? "Log again" : "Log \(Self.span(hours))", icon: "checkmark") { send() }
                    .disabled(sending || halves == 0 || !link.paired)
                if loggedToday {
                    Button("Undo this morning's") { undo() }.font(.subheadline.weight(.semibold))
                }
                if !note.isEmpty { Text(note).font(.footnote).foregroundStyle(.secondary) }
                if !link.paired { Text("Pair with her PC to log sleep in Moo.").font(.footnote).foregroundStyle(.secondary) }
            }
            ToolCard(title: "Settings") {
                NumField(label: "Goal a night", value: $goal, unit: "h")
            }
        }
        .onAppear {
            if loggedToday, let h = Double(parts[0]) { halves = max(0, min(24, Int((h * 2).rounded()))) }
            if loggedToday, parts.count > 3, let q = Int(parts[3]) { quality = q }
            if let t = BodyStore.shared.targets.sleep, t > 0 { mooGoal = t; goal = t }
        }
        .onChange(of: goal) { _, v in
            if let m = mooGoal, abs(m - v) < 0.01 { return }
            if link.paired { GoalSync.save("sleep_target_h", v) }
        }
    }

    static func span(_ h: Double) -> String {
        let m = Int((h * 60).rounded())
        return m % 60 == 0 ? "\(m / 60) h" : "\(m / 60) h \(m % 60) m"
    }

    private func send() {
        sending = true
        note = ""
        Haptic.done()
        let h = hours, q = quality
        Task {
            note = await HealthLog.logSleep(h, quality: q)
            sending = false
        }
    }

    private func undo() {
        guard loggedToday else { last = ""; return }
        note = "Taken back."
        Haptic.tap()
        Task { await HealthLog.undoSleep() }
    }
}
