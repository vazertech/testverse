import SwiftUI

struct RtAlarmOptions: View {
    let day: String
    let block: RBlock
    var answer: (() -> Void)?
    let done: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @State private var choice: Choice?
    @State private var custom = ""
    @State private var at = Date().addingTimeInterval(30 * 60)
    @State private var error = ""
    @State private var submitted = false
    @FocusState private var typing: Bool

    private enum Choice { case custom, time }
    private var cancelled: Bool { !store.dayData(day).alarmEnabled(block) }
    private var ready: Bool {
        day == RTime.today() && block.ring && store.answers(day)[block.key] == nil &&
        !store.settled(day, block) && !store.isOff(block, day) &&
        store.blocks(day).contains { $0.id == block.id && $0.at == block.at && $0.ring }
    }
    private var press: (text: String, icon: String, opens: Bool) { Routine.press(block.kind) }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 22) {
                VStack(alignment: .leading, spacing: 6) {
                    Text(block.title).font(.title2.weight(.semibold))
                    if !ready {
                        Text("This alarm is no longer pending.")
                    } else if cancelled {
                        Text("Alarm off for today").foregroundStyle(.secondary)
                    } else if let next = RoutineAlarms.shared.again(day, block) {
                        Text("Next ring at \(RTime.hhmm(rtMinutes(next)))").monospacedDigit().foregroundStyle(.secondary)
                    } else {
                        Text("No more rings scheduled").foregroundStyle(.secondary)
                    }
                }
                if ready {
                    VStack(alignment: .leading, spacing: 10) {
                        RtHeading(text: cancelled ? "Remind me in" : "Delay from now")
                        RtGrid(columns: 3) {
                            ForEach([5, 10, 15, 30, 60], id: \.self) { n in
                                RtChip(title: "\(n) min", on: false) { submit(.delay(n)) }
                            }
                            RtChip(title: "Custom", on: choice == .custom) {
                                choice = .custom
                                error = ""
                                typing = true
                            }
                        }
                        if choice == .custom {
                            RtRows {
                                RtRow(title: "Minutes") {
                                    TextField("Minutes", text: $custom).keyboardType(.numberPad)
                                        .multilineTextAlignment(.trailing).focused($typing)
                                }
                            }
                            RtButton(title: "Delay alarm") { submit(.delay(Int(custom) ?? 0)) }
                        }
                    }
                    RtRows {
                        Button {
                            typing = false
                            error = ""
                            choice = choice == .time ? nil : .time
                        } label: {
                            HStack {
                                Label("Reschedule", systemImage: "clock.arrow.circlepath")
                                Spacer()
                                Image(systemName: choice == .time ? "chevron.up" : "chevron.down")
                                    .font(.footnote).foregroundStyle(.secondary)
                            }
                            .padding(.horizontal, 16).frame(minHeight: 50).contentShape(Rectangle())
                        }.buttonStyle(.plain)
                        if choice == .time {
                            RtTimeRow(title: "Ring at", at: $at)
                            RtButton(title: "Set alarm") { submit(.reschedule(RTime.hhmm(rtMinutes(at)))) }
                                .padding(.horizontal, 12).padding(.bottom, 10)
                        }
                        if !cancelled {
                            Divider().padding(.horizontal, 16)
                            Button { submit(.cancel) } label: {
                                Label("Cancel alarm for today", systemImage: "bell.slash")
                                    .foregroundStyle(Color.red).padding(.horizontal, 16)
                                    .frame(maxWidth: .infinity, minHeight: 50, alignment: .leading).contentShape(Rectangle())
                            }.buttonStyle(.plain)
                        }
                    }
                    if !error.isEmpty {
                        Text(error).foregroundStyle(Color.red).font(.subheadline)
                    }
                    Text("Your activity stays on the plan. If another activity is active, this alarm waits until it ends.")
                        .font(.footnote).foregroundStyle(.secondary)
                    NavigationLink { RtWhy(day: day, block: block, done: done) } label: {
                        Label("Move or skip the activity", systemImage: "calendar")
                    }
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.horizontal, 20).padding(.vertical, 12)
        }
        .background(Paper.page)
        .scrollDismissesKeyboard(.interactively)
        .navigationTitle("Alarm options").navigationBarTitleDisplayMode(.inline)
        .safeAreaInset(edge: .bottom) {
            if ready, let answer {
                RtButton(title: press.text) { begin(answer) }
                    .padding(.horizontal, 20).padding(.vertical, 10).background(Paper.page)
            }
        }
        .disabled(submitted)
    }

    private func submit(_ action: RoutineAlarmChange.Action) {
        guard !submitted else { return }
        typing = false
        guard ready, store.setAlarm(day, block, action: action) else {
            error = "Choose a future time before the routine day ends at 6 AM."
            if case .delay(let n) = action, !(1...1439).contains(n) { error = "Enter a whole number of minutes from 1 to 1439." }
            return
        }
        submitted = true
        Haptic.done()
        refresh()
        done()
    }

    private func begin(_ answer: () -> Void) {
        guard ready, !submitted else { return }
        submitted = true
        store.start(day, id: block.id)
        refresh(starting: true)
        if press.opens { answer() } else { done() }
    }

    private func refresh(starting: Bool = false) {
        Task { @MainActor in
            await RoutineAlarms.shared.apply()
            if starting {
                if block.kind == "bed" { RoutineAlarms.shared.goodNight(day) }
                await LiveTimer.settled()
            }
            await RoutineSync.shared.hush(day, block.id)
            if starting { await RoutineStore.shared.flush() }
        }
    }
}
