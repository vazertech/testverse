import SwiftUI

struct PulseNewItem: View {
    var done: (String) -> Void
    @ObservedObject private var store = PulseStore.shared
    @ObservedObject private var inbox = PulseInbox.shared
    @Environment(\.dismiss) private var dismiss
    @AppStorage("pulse.newProject") private var lastProject = ""
    @State private var title = ""
    @State private var details = ""
    @State private var project = ""
    @State private var assignee = "me"
    @State private var state = ""
    @State private var priority = "none"
    @State private var hasDue = false
    @State private var due = Calendar.current.date(byAdding: .day, value: 3, to: Date()) ?? Date()
    @State private var projects: [Choice] = []
    @State private var people: [Choice] = []
    @State private var sending = false
    @State private var problem = ""
    @State private var formatting = false
    @State private var before: (title: String, details: String)?
    @FocusState private var typing: Bool

    struct Choice: Hashable {
        var id: String
        var name: String
    }

    private var words: String { title.trimmingCharacters(in: .whitespacesAndNewlines) }
    private var ready: Bool { !words.isEmpty && !project.isEmpty && !sending && !formatting }
    private var hasWords: Bool { !words.isEmpty || !details.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty }

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    TextField("Title", text: $title, axis: .vertical)
                        .font(.body.weight(.semibold))
                        .lineLimit(1...3)
                        .focused($typing)
                    TextField("Description (optional)", text: $details, axis: .vertical)
                        .lineLimit(3...14)
                    if hasWords || before != nil { formatRow }
                }
                Section {
                    Picker(selection: $project) {
                        if project.isEmpty { Text("Choose").tag("") }
                        ForEach(projects, id: \.id) { p in
                            Text(p.name.isEmpty || p.name == p.id ? p.id : "\(p.name) · \(p.id)").tag(p.id)
                        }
                    } label: { Label("Project", systemImage: "folder") }
                    Picker(selection: $assignee) {
                        Text("Me").tag("me")
                        Text("No one").tag("none")
                        ForEach(people, id: \.id) { p in Text(p.name).tag("@" + p.id) }
                    } label: { Label("Assignee", systemImage: "person") }
                    Picker(selection: $state) {
                        Text("Not started").tag("")
                        Text(PulseLook.stateName("in_progress")).tag("in_progress")
                        Text(PulseLook.stateName("in_review")).tag("in_review")
                    } label: { Label("Status", systemImage: "circle.dashed") }
                    Picker(selection: $priority) {
                        ForEach(PulseLook.prios, id: \.self) { p in Text(PulseLook.prioName(p)).tag(p) }
                    } label: { Label("Priority", systemImage: "cellularbars") }
                    Toggle(isOn: $hasDue.animation(.snappy(duration: 0.2))) { Label("Due date", systemImage: "calendar") }
                    if hasDue {
                        DatePicker("Due", selection: $due, in: Calendar.current.startOfDay(for: Date())..., displayedComponents: .date)
                    }
                } footer: {
                    Text("Your team sees it on Pulse. The app can set In progress or In review; other statuses are set on Pulse.")
                }
                if !problem.isEmpty {
                    Section { Text(problem).font(.footnote).foregroundStyle(Skin.c(.red)) }
                }
            }
            .navigationTitle("New work item").v2Bar()
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } }
                ToolbarItem(placement: .confirmationAction) {
                    if sending {
                        ProgressView()
                    } else {
                        Button("Create") { create() }.fontWeight(.semibold).disabled(!ready)
                    }
                }
            }
            .interactiveDismissDisabled(sending)
            .task { await fill() }
            .onAppear { DispatchQueue.main.asyncAfter(deadline: .now() + 0.45) { typing = true } }
        }
        .presentationDragIndicator(.visible)
    }

    private var formatRow: some View {
        HStack(spacing: 12) {
            Button { format() } label: {
                HStack(spacing: 7) {
                    if formatting { ProgressView().controlSize(.small) } else { Image(systemName: "wand.and.stars") }
                    Text(formatting ? "Formatting…" : "Format with Claude").fontWeight(.medium)
                }
            }
            .buttonStyle(.borderless)
            .disabled(formatting || sending || !hasWords)
            Spacer(minLength: 8)
            if before != nil && !formatting {
                Button("Undo") { undo() }
                    .buttonStyle(.borderless)
                    .foregroundStyle(.secondary)
            }
        }
        .font(.subheadline)
    }

    private func format() {
        guard !formatting, hasWords else { return }
        let t = title, d = details
        let p = projects.first(where: { $0.id == project }).map { $0.name.isEmpty ? $0.id : $0.name } ?? project
        formatting = true
        problem = ""
        typing = false
        Task { @MainActor in
            let a = await Claude.workItem(title: t, notes: d, project: p)
            formatting = false
            guard title == t, details == d else { return }
            switch a {
            case .text(let s):
                let n = Claude.split(s)
                guard !n.title.isEmpty else { problem = "Claude sent nothing to use. Try again."; return }
                before = (t, d)
                withAnimation(.snappy(duration: 0.2)) {
                    title = String(n.title.prefix(200))
                    details = n.body
                }
                UIImpactFeedbackGenerator(style: .light).impactOccurred()
            case .refused:
                problem = "Claude wouldn't format this one."
            case .failed(let why):
                problem = "Couldn't format: " + why
            }
        }
    }

    private func undo() {
        guard let b = before else { return }
        withAnimation(.snappy(duration: 0.2)) {
            title = b.title
            details = b.details
            before = nil
        }
    }

    private func fill() async {
        let c = PulseClient.shared
        var all = store.stats?.projects ?? [:]
        if all.isEmpty, let t = try? await c.call("pulse_list_projects") { all = PulseText.projects(t) }
        var count: [String: Int] = [:]
        for it in store.stats?.mine ?? [] { count[it.project, default: 0] += 1 }
        projects = all.map { Choice(id: $0.key, name: $0.value) }
            .sorted { (count[$0.id] ?? 0, $1.id) > (count[$1.id] ?? 0, $0.id) }
        if project.isEmpty {
            project = projects.contains(where: { $0.id == lastProject }) ? lastProject : (projects.first?.id ?? "")
        }
        if projects.isEmpty { problem = "Couldn't read the projects. Check Pulse's key in Setup, then try again." }
        if let t = try? await c.call("pulse_list_people") {
            var list: [Choice] = []
            for line in t.components(separatedBy: "\n") {
                if let g = PulseText.groups(PulseInboxText.personRe, line), g[1].lowercased() != inbox.handle.lowercased() {
                    list.append(Choice(id: g[1], name: PulseText.decode(g[2]).trimmingCharacters(in: .whitespaces)))
                }
            }
            people = list.sorted { $0.name.localizedCaseInsensitiveCompare($1.name) == .orderedAscending }
        }
    }

    private func create() {
        guard ready else { return }
        sending = true
        problem = ""
        let p = project
        Task { @MainActor in
            let c = PulseClient.shared
            var args: [String: Any] = ["title": String(words.prefix(200)), "project": p]
            let body = details.trimmingCharacters(in: .whitespacesAndNewlines)
            if !body.isEmpty { args["description"] = String(body.prefix(20000)) }
            let made: String
            do {
                made = try await c.call("pulse_create_item", args)
            } catch {
                sending = false
                problem = "Couldn't create it: " + PulseError.line(error)
                UINotificationFeedbackGenerator().notificationOccurred(.error)
                return
            }
            lastProject = p
            let keyRe = PulseText.re("\\b(" + NSRegularExpression.escapedPattern(for: p) + "-\\d+)\\b")
            guard let key = PulseText.first(keyRe, made)?.uppercased() else {
                await store.look(numbers: true, force: true)
                sending = false
                done("Created on \(p): set the rest on Pulse")
                dismiss()
                return
            }
            var missed: [String] = []
            if assignee != "none" {
                do { _ = try await c.call("pulse_assign", ["key": key, "assignee": assignee, "reason": "Set when the item was made"]) }
                catch { missed.append("assignee") }
            }
            if !state.isEmpty {
                do { _ = try await c.call("pulse_set_state", ["key": key, "to": state]) } catch { missed.append("status") }
            }
            if priority != "none" {
                do { _ = try await c.call("pulse_set_priority", ["key": key, "priority": priority]) } catch { missed.append("priority") }
            }
            if hasDue {
                do { _ = try await c.call("pulse_set_due_date", ["key": key, "date": Board.dayF.string(from: due)]) }
                catch { missed.append("due date") }
            }
            UINotificationFeedbackGenerator().notificationOccurred(missed.isEmpty ? .success : .warning)
            await store.look(numbers: true, force: true)
            sending = false
            done(missed.isEmpty ? "\(key) created" : "\(key) created; couldn't set its " + missed.joined(separator: ", "))
            dismiss()
        }
    }
}
