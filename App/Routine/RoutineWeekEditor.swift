import SwiftUI

struct RtWeekRules: View {
    var day = RTime.today()
    var close = false
    @ObservedObject private var store = RoutineStore.shared
    @Environment(\.dismiss) private var dismiss
    @State private var editing: RtWeekRule?

    var body: some View {
        List {
            Section {
                Button { editing = RtWeekRule(days: [RTime.weekday(day)], start: RTime.today()) } label: {
                    Label("Add a rule", systemImage: "plus.circle")
                }
                if !store.weekRules.contains(where: { $0.days.contains("tue") && $0.matches("eggs") }) {
                    Button { editing = RtWeekRule(days: ["tue"], start: RTime.today(), text: "eggs") } label: {
                        Label("No eggs on Tuesdays", systemImage: "fork.knife")
                    }
                }
            } footer: {
                Text("Choose the days for a meal change or a note on your Activity page. Rules repeat on this iPhone. A routine day starts at 6 am.")
            }
            if !store.weekRules.isEmpty {
                Section("Repeating rules") {
                    ForEach(store.weekRules) { rule in
                        Button { editing = rule } label: {
                            VStack(alignment: .leading, spacing: 5) {
                                Text(rule.label).foregroundStyle(.primary)
                                Text(rule.when).font(.subheadline).foregroundStyle(.secondary)
                            }
                        }.tint(.primary)
                    }.onDelete { indexes in
                        var remaining = store.weekRules
                        remaining.remove(atOffsets: indexes)
                        store.setWeekRules(remaining)
                    }
                }
            }
            Section { NavigationLink("Usual meals") { RtMeals() } }
        }
        .paperList()
        .navigationTitle("Weekday rules").v2Bar()
        .toolbar {
            if close { ToolbarItem(placement: .confirmationAction) { Button("Done") { dismiss() } } }
        }
        .sheet(item: $editing) { rule in NavigationStack { RtWeekEditor(rule: rule) } }
    }
}

private struct RtWeekEditor: View {
    @ObservedObject private var store = RoutineStore.shared
    @Environment(\.dismiss) private var dismiss
    @State var rule: RtWeekRule
    @State private var confirm = false
    private var existing: Bool { store.weekRules.contains { $0.id == rule.id } }
    private var draft: RtWeekRule {
        var r = rule
        r.text = r.text.trimmingCharacters(in: .whitespacesAndNewlines)
        r.swap = r.noteOnly ? "" : r.swap.trimmingCharacters(in: .whitespacesAndNewlines)
        return r
    }
    private var overlaps: [RtWeekRule] {
        store.weekRules.filter { $0.id != rule.id && !$0.noteOnly && !Set($0.days).isDisjoint(with: rule.days) }
    }
    private var issue: String? {
        let r = draft
        if r.days.isEmpty { return "Select at least one day." }
        if !r.text.contains(where: { $0.isLetter }) { return "Enter a food or a note." }
        if r.text.count > (r.noteOnly ? 160 : 40) || r.swap.count > 60 { return "Shorten the entry to save it." }
        if r.noteOnly { return nil }
        if r.text.contains(where: { ",+&;\n".contains($0) }) { return "Use a separate rule for each food." }
        if !r.swap.isEmpty && !r.swap.contains(where: { $0.isLetter }) { return "Include a food in the replacement." }
        if r.matches(r.swap) || overlaps.contains(where: { $0.matches(r.swap) || r.matches($0.swap) }) {
            return "This replacement conflicts with a food excluded on the same day."
        }
        if overlaps.contains(where: { $0.matches(r.text) || r.matches($0.text) }) { return "Another rule already covers this food on a selected day." }
        return nil
    }
    private var changes: [String] {
        store.settings.meals.keys.sorted().compactMap { key in
            let usual = store.settings.meals[key] ?? ""
            let next = RtWeekRule.applying([draft], to: usual)
            guard next != usual else { return nil }
            return key.capitalized + " · " + (next.isEmpty ? "Choose food on the day" : next)
        }
    }

    var body: some View {
        Form {
            Section {
                RtPick(options: [(false, "Meal change"), (true, "Activity note")], value: $rule.noteOnly)
                if rule.noteOnly {
                    TextField("What to remember", text: $rule.text, axis: .vertical)
                } else {
                    TextField("Food to leave out, e.g. eggs", text: $rule.text).textInputAutocapitalization(.never)
                    TextField("Optional replacement, e.g. 100 g tofu", text: $rule.swap).textInputAutocapitalization(.never)
                }
            } footer: {
                Text(rule.noteOnly ? "Shown above your activities on the chosen days." : "Matches named items in your usual meals. Eggs includes omelettes. Check ingredients in mixed dishes. A meal you edited for a specific date takes priority.")
            }
            Section("Repeat every") {
                ForEach(RtWeekRule.week.indices, id: \.self) { i in
                    let key = RtWeekRule.week[i]
                    let selected = rule.days.contains(key)
                    RtTick(title: RtWeekRule.names[i], on: selected) {
                        if selected { rule.days.removeAll { $0 == key } } else { rule.days.append(key) }
                    }.accessibilityValue(selected ? "Selected" : "Off")
                }
            }
            if let issue {
                Section { Text(issue).foregroundStyle(.secondary) }
            } else if !rule.noteOnly {
                Section("Effect on usual meals") {
                    if changes.isEmpty { Text("No matching items in your current meals. This rule will apply when you add one.") }
                    ForEach(changes, id: \.self) { line in Text(line) }
                }
            }
            if existing {
                Section { Button("Delete rule", role: .destructive) { confirm = true } }
            }
        }
        .paperList()
        .navigationTitle(existing ? "Edit rule" : "New rule").v2Bar()
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } }
            ToolbarItem(placement: .confirmationAction) {
                Button("Save") {
                    var all = store.weekRules
                    if let i = all.firstIndex(where: { $0.id == rule.id }) { all[i] = draft } else { all.append(draft) }
                    store.setWeekRules(all)
                    dismiss()
                }.disabled(issue != nil)
            }
        }
        .confirmationDialog("Delete this rule?", isPresented: $confirm) {
            Button("Delete rule", role: .destructive) {
                store.setWeekRules(store.weekRules.filter { $0.id != rule.id })
                dismiss()
            }
        }
    }
}
