import SwiftUI
import AppIntents
import ActivityKit
import AlarmKit

@MainActor
final class AlarmTest: ObservableObject {
    static let shared = AlarmTest()
    @Published var status = ""
    @Published var log: [String] = UserDefaults.standard.stringArray(forKey: "alarmtest.log") ?? []
    @Published var group: String?

    private var ids: [String] {
        get { UserDefaults.standard.stringArray(forKey: "alarmtest.ids") ?? [] }
        set { UserDefaults.standard.set(newValue, forKey: "alarmtest.ids") }
    }

    func note(_ line: String) {
        let t = Date().formatted(date: .omitted, time: .standard)
        log.insert(t + "  " + line, at: 0)
        log = Array(log.prefix(40))
        UserDefaults.standard.set(log, forKey: "alarmtest.log")
    }

    var supported: Bool {
        if #available(iOS 26.0, *) { return true }
        return false
    }

    func ringSoon() async {
        guard #available(iOS 26.0, *) else { status = "Alarms need iOS 26."; return }
        let manager = AlarmManager.shared
        do {
            var auth = manager.authorizationState
            if auth == .notDetermined { auth = try await manager.requestAuthorization() }
            guard auth == .authorized else {
                status = "Alarms are off for Kosmos. Turn them on in Settings › Kosmos."
                note("permission: \(auth == .denied ? "denied" : "not given")")
                return
            }
            cancelAll(quiet: true)
            let group = UUID().uuidString
            let first = Date().addingTimeInterval(60)
            var made: [String] = []
            for i in 0..<4 {
                let id = UUID()
                let title: LocalizedStringResource = i == 0 ? "Breakfast · 5-egg omelette" : "Breakfast · not answered yet"
                let alert = AlarmPresentation.Alert(
                    title: title,
                    stopButton: AlarmButton(text: "Stop", textColor: .white, systemImageName: "stop.fill"),
                    secondaryButton: AlarmButton(text: "Answer", textColor: .black, systemImageName: "checkmark"),
                    secondaryButtonBehavior: .custom)
                let attributes = AlarmAttributes<RoutineAlarm>(presentation: AlarmPresentation(alert: alert),
                                                               metadata: RoutineAlarm(kind: "meal", group: group),
                                                               tintColor: .orange)
                let config = AlarmManager.AlarmConfiguration<RoutineAlarm>(
                    countdownDuration: nil,
                    schedule: .fixed(first.addingTimeInterval(Double(i) * 120)),
                    attributes: attributes,
                    stopIntent: RoutineAlarmStop(alarmID: id.uuidString),
                    secondaryIntent: RoutineAlarmAnswer(alarmID: id.uuidString, group: group))
                _ = try await manager.schedule(id: id, configuration: config)
                made.append(id.uuidString)
            }
            ids = made
            status = "Set: rings at \(first.formatted(date: .omitted, time: .shortened)), then every 2 min until you answer. Lock the phone and put it on silent to test."
            note("set 4 alarms (1 + 3 repeats)")
        } catch {
            status = "Couldn't set the alarm: \(error.localizedDescription)"
            note("error: \(error.localizedDescription)")
        }
    }

    func cancelAll(quiet: Bool = false) {
        guard #available(iOS 26.0, *) else { return }
        var n = 0
        for s in ids { if let id = UUID(uuidString: s) { try? AlarmManager.shared.cancel(id: id); n += 1 } }
        ids = []
        if !quiet { status = "No test alarms set."; note("cancelled \(n)") }
    }

    func answer(_ choice: String) {
        cancelAll(quiet: true)
        note("answered: \(choice) · repeats cancelled")
        status = "Answered: \(choice)."
        group = nil
        if MooLink.shared.tab == "alarmask" { MooLink.shared.tab = "setup" }
    }
}

@available(iOS 26.0, *)
struct RoutineAlarm: AlarmMetadata {
    var kind: String
    var group: String
}

@available(iOS 26.0, *)
struct RoutineAlarmAnswer: LiveActivityIntent {
    static let title: LocalizedStringResource = "Answer"
    static let openAppWhenRun = true
    @Parameter(title: "Alarm") var alarmID: String
    @Parameter(title: "Group") var group: String
    init(alarmID: String, group: String) { self.alarmID = alarmID; self.group = group }
    init() {}
    func perform() async throws -> some IntentResult {
        if let id = UUID(uuidString: alarmID) { try? AlarmManager.shared.stop(id: id) }
        let g = group
        await MainActor.run {
            AlarmTest.shared.note("Answer tapped")
            AlarmTest.shared.group = g
            MooLink.shared.tab = "alarmask"
        }
        return .result()
    }
}

@available(iOS 26.0, *)
struct RoutineAlarmStop: LiveActivityIntent {
    static let title: LocalizedStringResource = "Stop"
    @Parameter(title: "Alarm") var alarmID: String
    init(alarmID: String) { self.alarmID = alarmID }
    init() {}
    func perform() async throws -> some IntentResult {
        if let id = UUID(uuidString: alarmID) { try? AlarmManager.shared.stop(id: id) }
        await MainActor.run { AlarmTest.shared.note("Stop tapped, no answer: it rings again in 2 min") }
        return .result()
    }
}

struct AlarmTestView: View {
    @ObservedObject private var test = AlarmTest.shared

    var body: some View {
        List {
            Section {
                Text("Sets a Breakfast alarm 1 minute from now. It rings like the Clock app's alarm, on silent too. Answer opens the choices; Stop without answering makes it ring again 2 minutes later (the real ones: every 10).")
                    .font(.footnote).foregroundStyle(.secondary)
                Button("Ring in 1 minute") { Task { await test.ringSoon() } }
                    .disabled(!test.supported)
                Button("Cancel test alarms", role: .destructive) { test.cancelAll() }
                if !test.status.isEmpty { Text(test.status).font(.footnote) }
                if !test.supported { Text("This phone needs iOS 26 for alarms.").font(.footnote).foregroundStyle(.secondary) }
            }
            if test.group != nil {
                Section("Breakfast: did you eat?") { AlarmChoices() }
            }
            Section("What happened") {
                if test.log.isEmpty { Text("Nothing yet.").foregroundStyle(.secondary) }
                ForEach(Array(test.log.enumerated()), id: \.offset) { Text($0.element).font(.footnote.monospacedDigit()) }
            }
        }
        .paperList()
        .navigationTitle("Alarm test").v2Bar()
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct AlarmChoices: View {
    @ObservedObject private var test = AlarmTest.shared

    var body: some View {
        Button("Ate as planned") { test.answer("ate as planned") }
        Button("Ate something else") { test.answer("ate something else") }
        Button("Not eating") { test.answer("not eating") }
        Button("Change time") { test.answer("change time") }
    }
}

struct AlarmAnswerSheet: View {
    var body: some View {
        NavigationStack {
            List {
                Section {
                    Text("5-egg omelette · 2 roti · banana").font(.footnote).foregroundStyle(.secondary)
                    AlarmChoices()
                }
            }
            .paperList()
            .navigationTitle("Breakfast: did you eat?").v2Bar()
            .navigationBarTitleDisplayMode(.inline)
        }
    }
}
