import SwiftUI

struct PlanDate: View {
    @Binding var day: String
    @Environment(\.dismiss) private var dismiss
    var body: some View {
        DatePicker("Show day", selection: Binding(
            get: { RTime.date(day) ?? Date() },
            set: { day = RTime.iso.string(from: $0); dismiss() }
        ), displayedComponents: .date)
        .datePickerStyle(.graphical).padding().navigationTitle("Plan a date").v2Bar()
    }
}

struct GymDaysEditor: View {
    @Environment(\.dismiss) private var dismiss
    @State private var days = RoutineStore.shared.gymDays()
    @State private var saving = false
    private let week = ["mon","tue","wed","thu","fri","sat","sun"]
    var body: some View {
        List {
            Section {
                ForEach(week.indices, id: \.self) { n in
                    let key = week[n]
                    Button {
                        if days.contains(key) { days.remove(key) } else { days.insert(key) }
                    } label: {
                        HStack {
                            Text(Calendar.current.weekdaySymbols[(n + 1) % 7]).foregroundStyle(.primary)
                            Spacer()
                            if days.contains(key) { Image(systemName: "checkmark") }
                        }
                    }.accessibilityValue(days.contains(key) ? "Gym" : "Rest")
                }
            } footer: { Text("Choose at least one day. Days already started or moved keep their plan.") }
        }.navigationTitle("Gym days").v2Bar()
        .toolbar {
            Button("Save") {
                saving = true
                Task { await RoutineStore.shared.setGymDays(days); dismiss() }
            }.disabled(days.isEmpty || saving)
        }
    }
}

struct GymDestination: View {
    let day: String
    let block: RBlock
    let done: () -> Void
    @ObservedObject private var store = RoutineStore.shared
    @State private var date = Date()
    private var target: String { RTime.iso.string(from: date) }
    private var conflict: String? {
        if target == day { return "Pick a different day." }
        if store.type(target) == "gym" { return "There’s already a workout that day." }
        if store.type(target) == "office" || store.dayData(target).off != nil { return "That day is reserved." }
        if !store.answers(target).isEmpty { return "That day already has logged activities." }
        return nil
    }
    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            DatePicker("Gym date", selection: $date, in: (RTime.date(RTime.today()) ?? Date())..., displayedComponents: .date)
                .datePickerStyle(.graphical)
            Text(conflict ?? "Your regular gym days will stay the same.").foregroundStyle(.secondary)
            Button("Move gym") {
                guard conflict == nil else { return }
                store.answer(day, block, "tomorrow", note: "Moved to " + target, filed: true, gymTarget: target)
                done()
            }.buttonStyle(.borderedProminent).disabled(conflict != nil)
            Spacer()
        }.padding().navigationTitle("Move gym").v2Bar()
        .onAppear {
            for n in 1...14 {
                date = RTime.date(RTime.add(max(day, RTime.today()), n)) ?? Date()
                if conflict == nil { break }
            }
        }
    }
}
