import SwiftUI

struct DeadlineStep: Codable, Identifiable, Hashable {
    var id: String
    var title: String
    var day: String = ""
    var note: String = ""
    var done: Bool = false

    init(id: String = UUID().uuidString.lowercased(), title: String, day: String = "", note: String = "", done: Bool = false) {
        self.id = id
        self.title = title
        self.day = day
        self.note = note
        self.done = done
    }

    init(from decoder: Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        id = try c.decode(String.self, forKey: .id)
        title = try c.decode(String.self, forKey: .title)
        day = try c.decodeIfPresent(String.self, forKey: .day) ?? ""
        note = try c.decodeIfPresent(String.self, forKey: .note) ?? ""
        done = try c.decodeIfPresent(Bool.self, forKey: .done) ?? false
    }

    var date: Date? { day.isEmpty ? nil : Deadline.dayF.date(from: day) }
    var left: Int? { date.map { Deadline.daysTo($0) } }
}

struct Deadline: Codable, Identifiable, Hashable {
    var id: String
    var title: String
    var day: String
    var note: String = ""
    var done: Bool = false
    var steps: [DeadlineStep] = []
    var made: String = ""

    init(id: String, title: String, day: String, note: String = "", done: Bool = false, steps: [DeadlineStep] = [], made: String = "") {
        self.id = id
        self.title = title
        self.day = day
        self.note = note
        self.done = done
        self.steps = steps
        self.made = made
    }

    init(from decoder: Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        id = try c.decode(String.self, forKey: .id)
        title = try c.decode(String.self, forKey: .title)
        day = try c.decode(String.self, forKey: .day)
        note = try c.decodeIfPresent(String.self, forKey: .note) ?? ""
        done = try c.decodeIfPresent(Bool.self, forKey: .done) ?? false
        steps = (try? c.decodeIfPresent([DeadlineStep].self, forKey: .steps)) ?? []
        made = try c.decodeIfPresent(String.self, forKey: .made) ?? ""
    }

    static func fresh() -> Deadline {
        let d = Calendar.current.date(byAdding: .day, value: 30, to: Date()) ?? Date()
        return Deadline(id: UUID().uuidString.lowercased(), title: "", day: dayF.string(from: d), made: dayF.string(from: Date()))
    }

    static let dayF: DateFormatter = {
        let f = DateFormatter()
        f.calendar = Calendar(identifier: .gregorian)
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd"
        return f
    }()

    static func daysTo(_ d: Date) -> Int {
        let cal = Calendar.current
        return cal.dateComponents([.day], from: cal.startOfDay(for: Date()), to: cal.startOfDay(for: d)).day ?? 0
    }

    var date: Date { Self.dayF.date(from: day) ?? Date() }

    var left: Int { Self.daysTo(date) }

    var leftText: String {
        switch left {
        case 0: return "Today"
        case 1: return "Tomorrow"
        case 2...: return "\(left) days left"
        case -1: return "A day past"
        default: return "\(-left) days past"
        }
    }

    var stepsDone: Int { steps.filter(\.done).count }

    var progress: Double? { steps.isEmpty ? nil : Double(stepsDone) / Double(steps.count) }

    var timeGone: Double? {
        guard let m = Self.dayF.date(from: made) else { return nil }
        let all = Double(Calendar.current.dateComponents([.day], from: m, to: date).day ?? 0)
        guard all > 0 else { return nil }
        let gone = Double(Calendar.current.dateComponents([.day], from: m, to: Calendar.current.startOfDay(for: Date())).day ?? 0)
        return min(max(gone / all, 0), 1)
    }

    var next: DeadlineStep? {
        let open = steps.filter { !$0.done }
        return open.filter { !$0.day.isEmpty }.min { $0.day < $1.day } ?? open.first
    }

    var late: Int { steps.filter { !$0.done && ($0.left ?? 0) < 0 }.count }
}

@MainActor
final class Deadlines: ObservableObject {
    static let shared = Deadlines()
    @Published private(set) var items: [Deadline]
    @Published var startNew = false
    @Published var openId: String?
    @Published private(set) var syncNote = ""
    private(set) var version: Int64
    private var pushed: Int64
    private var syncedAt = Date.distantPast
    private static let d = UserDefaults.standard

    private init() {
        items = Self.d.data(forKey: "moo.deadlines").flatMap { try? JSONDecoder().decode([Deadline].self, from: $0) } ?? []
        version = Int64(Self.d.integer(forKey: "moo.deadlines.v"))
        pushed = Int64(Self.d.integer(forKey: "moo.deadlines.pushed"))
    }

    var open: [Deadline] { items.filter { !$0.done }.sorted { $0.day < $1.day } }
    var closed: [Deadline] { items.filter(\.done).sorted { $0.day > $1.day } }

    var forPage: [[String: Any]] {
        open.prefix(8).map { ["id": $0.id, "title": $0.title, "day": $0.day, "note": $0.note, "sn": $0.steps.count, "sd": $0.stepsDone] }
    }

    func item(_ id: String) -> Deadline? { items.first { $0.id == id } }

    func put(_ x: Deadline) {
        if let i = items.firstIndex(where: { $0.id == x.id }) { items[i] = x } else { items.append(x) }
        changed()
    }

    func remove(_ id: String) {
        items.removeAll { $0.id == id }
        changed()
    }

    func putStep(_ id: String, _ s: DeadlineStep) {
        guard var x = item(id) else { return }
        if let i = x.steps.firstIndex(where: { $0.id == s.id }) { x.steps[i] = s } else { x.steps.append(s) }
        put(x)
    }

    func removeStep(_ id: String, _ step: String) {
        guard var x = item(id) else { return }
        x.steps.removeAll { $0.id == step }
        put(x)
    }

    func toggleStep(_ id: String, _ step: String) {
        guard var x = item(id), let i = x.steps.firstIndex(where: { $0.id == step }) else { return }
        x.steps[i].done.toggle()
        put(x)
    }

    private func changed() {
        version = max(version + 1, Int64(Date().timeIntervalSince1970 * 1000))
        store()
        TabState.shared.tellDeadlines()
        Task { await sync(now: true) }
    }

    private func store() {
        if let data = try? JSONEncoder().encode(items) { Self.d.set(data, forKey: "moo.deadlines") }
        Self.d.set(Int(version), forKey: "moo.deadlines.v")
    }

    private func mark(_ v: Int64) {
        pushed = v
        Self.d.set(Int(v), forKey: "moo.deadlines.pushed")
        syncNote = "Kept on Moo too"
    }

    func sync(now: Bool = false) async {
        let link = MooLink.shared
        guard link.paired, link.on else { return }
        guard now || pushed < version || Date().timeIntervalSince(syncedAt) > 600 else { return }
        syncedAt = Date()
        guard let got = await link.getJSON("/api/deadlines"), let v = (got["v"] as? NSNumber)?.int64Value,
              let rows = got["items"] as? [[String: Any]],
              let data = try? JSONSerialization.data(withJSONObject: rows),
              let theirs = try? JSONDecoder().decode([Deadline].self, from: data) else {
            syncNote = pushed < version ? "On this phone (Moo keeps them once her update is in)" : ""
            return
        }
        if v > version {
            var take = theirs
            for i in take.indices where take[i].steps.isEmpty {
                if let mine = items.first(where: { $0.id == take[i].id }) {
                    take[i].steps = mine.steps
                    if take[i].made.isEmpty { take[i].made = mine.made }
                }
            }
            items = take
            version = v
            store()
            mark(v)
            TabState.shared.tellDeadlines()
        } else if version > v {
            guard let body = try? JSONEncoder().encode(items),
                  let list = try? JSONSerialization.jsonObject(with: body) else { return }
            let sent = await link.postJSON("/api/deadlines", ["v": NSNumber(value: version), "items": list])
            if sent.code == 200 { mark(version) } else if !sent.why.isEmpty { syncNote = "Not on Moo: " + sent.why }
        } else {
            mark(version)
        }
    }
}

struct DeadlinesView: View {
    @ObservedObject private var store = Deadlines.shared
    @ObservedObject private var look = Look.shared
    @Environment(\.dismiss) private var dismiss
    @State private var editing: Deadline?
    @State private var path: [String] = []

    var body: some View {
        NavigationStack(path: $path) {
            ToolPage(title: "Deadlines") {
                if store.open.isEmpty {
                    ArtCard(.flag, title: "No deadlines yet",
                            text: "Add a date you want to meet: a visa, a launch, an exam. Activity shows the days left.")
                }
                ForEach(store.open) { row($0) }
                if !store.closed.isEmpty {
                    Text("Done").font(.headline).frame(maxWidth: .infinity, alignment: .leading).padding(.top, 8)
                    ForEach(store.closed) { row($0) }
                }
                if !store.syncNote.isEmpty {
                    Text(store.syncNote).font(.caption).foregroundStyle(.secondary).frame(maxWidth: .infinity, alignment: .leading)
                }
            }
            .toolbar {
                ToolbarItem(placement: .topBarLeading) { Button("Close") { dismiss() } }
                ToolbarItem(placement: .topBarTrailing) {
                    Button { Haptic.tap(); editing = .fresh() } label: { Image(systemName: "plus") }
                        .accessibilityLabel("New deadline")
                }
            }
            .navigationDestination(for: String.self) { DeadlineDetail(id: $0) }
            .sheet(item: $editing) { DeadlineEditor(item: $0).presentationDragIndicator(.visible) }
            .onAppear {
                if store.startNew { store.startNew = false; editing = .fresh() }
                openAsked()
            }
            .onChange(of: store.startNew) { _, on in if on { store.startNew = false; editing = .fresh() } }
            .onChange(of: store.openId) { _, _ in openAsked() }
            .task { await store.sync() }
        }
    }

    private func openAsked() {
        guard let id = store.openId else { return }
        store.openId = nil
        guard store.item(id) != nil else { return }
        var t = Transaction()
        t.disablesAnimations = true
        withTransaction(t) { path = [id] }
    }

    private func row(_ x: Deadline) -> some View {
        let past = x.left < 0 && !x.done
        return Button { path.append(x.id) } label: {
            HStack(spacing: 14) {
                VStack(spacing: 0) {
                    Text(x.left == 0 ? "0" : "\(abs(x.left))")
                        .font(.system(size: 30, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.6)
                    Text(x.left == 0 ? "today" : past ? (abs(x.left) == 1 ? "day past" : "days past") : (x.left == 1 ? "day" : "days"))
                        .font(.caption).foregroundStyle(.secondary)
                }
                .frame(width: 70)
                .foregroundStyle(past ? Skin.c(.red) : (x.done ? Color.secondary : Color.primary))
                VStack(alignment: .leading, spacing: 3) {
                    Text(x.title).font(.headline).strikethrough(x.done).lineLimit(2)
                    Text(x.date.formatted(.dateTime.weekday(.abbreviated).day().month(.abbreviated).year()))
                        .font(.subheadline).foregroundStyle(.secondary)
                    if !x.steps.isEmpty {
                        Text("\(x.stepsDone) of \(x.steps.count) sub-tasks done").font(.footnote.weight(.medium)).foregroundStyle(.secondary)
                    }
                    if !x.note.isEmpty { Text(x.note).font(.footnote).foregroundStyle(.secondary).lineLimit(2) }
                }
                Spacer(minLength: 0)
                Image(systemName: "chevron.right").font(.footnote.weight(.semibold)).foregroundStyle(.tertiary)
            }
            .contentShape(Rectangle())
            .miniCard()
        }
        .buttonStyle(.plain)
        .contextMenu {
            Button { var y = x; y.done.toggle(); store.put(y) } label: {
                Label(x.done ? "Not done yet" : "Mark as done", systemImage: x.done ? "arrow.uturn.backward" : "checkmark.circle")
            }
            Button { editing = x } label: { Label("Edit", systemImage: "pencil") }
            Button(role: .destructive) { store.remove(x.id) } label: { Label("Remove", systemImage: "trash") }
        }
    }
}

struct DeadlineDetail: View {
    let id: String
    @ObservedObject private var store = Deadlines.shared
    @ObservedObject private var look = Look.shared
    @Environment(\.dismiss) private var dismiss
    @State private var editing: Deadline?
    @State private var step: DeadlineStep?
    @State private var adding = ""
    @FocusState private var typing: Bool

    var body: some View {
        if let x = store.item(id) {
            page(x)
        } else {
            ToolPage(title: "Deadline") {
                ArtCard(.flag, title: "This deadline is gone", text: "It was removed.")
            }
        }
    }

    private func page(_ x: Deadline) -> some View {
        ToolPage(title: x.title) {
            head(x)
            if Skin.v2, !x.done, let s = x.next {
                LiveStep(item: x, step: s, inset: true, tick: { store.toggleStep(x.id, s.id) })
            }
            numbers(x)
            if x.timeGone != nil || x.progress != nil { timeline(x) }
            steps(x)
            if !store.syncNote.isEmpty {
                Text(store.syncNote).font(.caption).foregroundStyle(.secondary).frame(maxWidth: .infinity, alignment: .leading)
            }
        }
        .toolbar {
            ToolbarItem(placement: .topBarTrailing) {
                Menu {
                    Button { var y = x; y.done.toggle(); store.put(y); Haptic.done() } label: {
                        Label(x.done ? "Not done yet" : "Mark as done", systemImage: x.done ? "arrow.uturn.backward" : "checkmark.circle")
                    }
                    Button { editing = x } label: { Label("Edit", systemImage: "pencil") }
                } label: {
                    Image(systemName: "ellipsis")
                }
                .accessibilityLabel("More")
            }
        }
        .sheet(item: $editing) { DeadlineEditor(item: $0).presentationDragIndicator(.visible) }
        .sheet(item: $step) { StepEditor(deadline: id, item: $0).presentationDetents([.medium, .large]).presentationDragIndicator(.visible) }
    }

    private func tint(_ x: Deadline) -> Color {
        x.done ? .secondary : x.left < 0 ? .red : x.left <= 7 ? look.accent.color : .primary
    }

    private func head(_ x: Deadline) -> some View {
        let n = abs(x.left)
        let unit = x.left == 0 ? "" : x.left > 0 ? (n == 1 ? "day left" : "days left") : (n == 1 ? "day past" : "days past")
        return VStack(alignment: .leading, spacing: 6) {
            if x.done {
                Label("Done", systemImage: "checkmark.circle.fill").font(.headline).foregroundStyle(look.accent.color)
            }
            HStack(alignment: .firstTextBaseline, spacing: 8) {
                Text(x.left == 0 ? "Today" : "\(n)")
                    .font(.system(size: 54, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.5)
                if !unit.isEmpty { Text(unit).font(.title3.weight(.medium)).foregroundStyle(.secondary) }
            }
            .foregroundStyle(tint(x))
            Text(x.date.formatted(.dateTime.weekday(.wide).day().month(.wide).year()))
                .font(.subheadline).foregroundStyle(.secondary)
            if !x.note.isEmpty {
                Text(x.note).font(.body).padding(.top, 4).textSelection(.enabled)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(.top, 4)
    }

    private func numbers(_ x: Deadline) -> some View {
        let cols = [GridItem(.flexible(), spacing: 10), GridItem(.flexible(), spacing: 10)]
        let open = x.steps.count - x.stepsDone
        let weeks = max(Double(x.left) / 7, 0)
        let said = Skin.v2 && !x.done && x.next != nil
        return LazyVGrid(columns: cols, spacing: 10) {
            if !said { MiniStat(label: "Sub-tasks", value: x.steps.isEmpty ? "None" : "\(x.stepsDone)/\(x.steps.count)",
                     icon: "checklist", tint: look.accent.color,
                     sub: x.progress.map { "\(Int(($0 * 100).rounded()))% done" } ?? "Add them below")
            MiniStat(label: "Next up", value: x.next?.title ?? (x.steps.isEmpty ? "—" : "All done"),
                     icon: "arrow.right.circle", tint: look.accent.color,
                     sub: x.next.map { s in s.left.map { Self.leftLine($0) } ?? "No date" } ?? "") }
            if let t = x.timeGone {
                MiniStat(label: "Time gone", value: "\(Int((t * 100).rounded()))%", icon: "hourglass", tint: Skin.c(.orange),
                         sub: "Since " + (Deadline.dayF.date(from: x.made)?.formatted(.dateTime.day().month(.abbreviated)) ?? ""))
            } else {
                MiniStat(label: "Weeks left", value: x.left > 0 ? String(format: weeks < 10 ? "%.1f" : "%.0f", weeks) : "0",
                         icon: "calendar", tint: Skin.c(.orange), sub: x.leftText)
            }
            if x.late > 0 {
                MiniStat(label: "Past their date", value: "\(x.late)", icon: "exclamationmark.circle", tint: Skin.c(.red),
                         sub: x.late == 1 ? "sub-task" : "sub-tasks")
            } else {
                MiniStat(label: "Pace", value: pace(open: open, left: x.left), icon: "speedometer", tint: Skin.c(.blue),
                         sub: open == 0 ? (x.steps.isEmpty ? "No sub-tasks yet" : "Nothing left") : "to finish on time")
            }
        }
    }

    private func pace(open: Int, left: Int) -> String {
        guard open > 0 else { return "—" }
        guard left > 0 else { return "\(open) now" }
        if left <= 14 {
            let per = Double(open) / Double(left)
            return per >= 1 ? String(format: "%.0f a day", per.rounded(.up)) : "1 every \(Int((Double(left) / Double(open)).rounded(.down))) days"
        }
        let per = Double(open) / (Double(left) / 7)
        return per >= 1 ? String(format: "%.0f a week", per.rounded(.up)) : "1 every \(Int((Double(left) / 7 / Double(open)).rounded())) weeks"
    }

    static func leftLine(_ n: Int) -> String {
        switch n {
        case 0: return "Today"
        case 1: return "Tomorrow"
        case 2...: return "In \(n) days"
        case -1: return "A day past"
        default: return "\(-n) days past"
        }
    }

    private func timeline(_ x: Deadline) -> some View {
        ToolCard(title: "Timeline") {
            if let t = x.timeGone {
                bar("Time gone", t, Skin.c(.orange))
            }
            if let p = x.progress {
                bar("Done", p, look.accent.color)
            }
            HStack {
                if let m = Deadline.dayF.date(from: x.made) {
                    Text("Added " + m.formatted(.dateTime.day().month(.abbreviated)))
                }
                Spacer()
                Text("Due " + x.date.formatted(.dateTime.day().month(.abbreviated)))
            }
            .font(.caption).foregroundStyle(.secondary)
            if let t = x.timeGone, let p = x.progress, !x.done {
                let gap = Int(((t - p) * 100).rounded())
                Text(p >= 1 ? "Every sub-task is done" : gap <= 0 ? "On pace: the work done is ahead of the time gone"
                     : "Behind by \(gap) points: more time is gone than work done")
                    .font(.subheadline.weight(.medium))
                    .foregroundStyle(gap > 0 && p < 1 ? Skin.c(.red) : Color.primary)
            }
        }
    }

    private func bar(_ label: String, _ v: Double, _ c: Color) -> some View {
        VStack(alignment: .leading, spacing: 5) {
            HStack {
                Text(label).font(.subheadline)
                Spacer()
                Text("\(Int((v * 100).rounded()))%").font(.subheadline.weight(.semibold)).monospacedDigit()
            }
            GeometryReader { g in
                ZStack(alignment: .leading) {
                    Pill().fill(Color.primary.opacity(0.07))
                    Pill().fill(c).frame(width: max(g.size.width * v, v > 0 ? 8 : 0))
                }
            }
            .frame(height: 8)
        }
        .accessibilityElement(children: .combine)
    }

    private func steps(_ x: Deadline) -> some View {
        let list = x.steps.filter { !$0.done } + x.steps.filter(\.done)
        return ToolCard(title: "Sub-tasks") {
            ForEach(list) { s in
                stepRow(x, s)
                Divider()
            }
            HStack(spacing: 12) {
                Image(systemName: "plus.circle.fill")
                    .font(.system(size: 22))
                    .foregroundStyle(look.accent.color)
                TextField("Add a sub-task", text: $adding)
                    .focused($typing)
                    .submitLabel(.done)
                    .onSubmit { add() }
            }
            .contentShape(Rectangle())
            .onTapGesture { typing = true }
        }
    }

    private func stepRow(_ x: Deadline, _ s: DeadlineStep) -> some View {
        HStack(alignment: .top, spacing: 12) {
            Button {
                UIImpactFeedbackGenerator(style: .light).impactOccurred()
                withAnimation(.easeOut(duration: 0.15)) { store.toggleStep(id, s.id) }
            } label: {
                Image(systemName: s.done ? "checkmark.circle.fill" : "circle")
                    .font(.system(size: 22))
                    .foregroundStyle(s.done ? look.accent.color : Color.secondary)
            }
            .buttonStyle(.plain)
            .accessibilityLabel(s.done ? "Done: \(s.title)" : "Not done: \(s.title)")
            .accessibilityHint("Ticks it")
            Button { step = s } label: {
                VStack(alignment: .leading, spacing: 3) {
                    Text(s.title).font(.body).strikethrough(s.done).foregroundStyle(s.done ? .secondary : .primary)
                        .frame(maxWidth: .infinity, alignment: .leading)
                    if let d = s.date, let n = s.left {
                        Text(d.formatted(.dateTime.weekday(.abbreviated).day().month(.abbreviated)) + " · " + Self.leftLine(n))
                            .font(.footnote.weight(.medium))
                            .foregroundStyle(!s.done && n < 0 ? Skin.c(.red) : Color.secondary)
                    }
                    if !s.note.isEmpty {
                        Text(s.note).font(.footnote).foregroundStyle(.secondary).lineLimit(3)
                    }
                }
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
        }
        .contextMenu {
            Button { store.toggleStep(id, s.id) } label: {
                Label(s.done ? "Not done yet" : "Mark as done", systemImage: s.done ? "arrow.uturn.backward" : "checkmark.circle")
            }
            Button { step = s } label: { Label("Edit", systemImage: "pencil") }
            Button(role: .destructive) { store.removeStep(id, s.id) } label: { Label("Remove", systemImage: "trash") }
        }
    }

    private func add() {
        let t = adding.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !t.isEmpty else { return }
        store.putStep(id, DeadlineStep(title: String(t.prefix(120))))
        adding = ""
        Haptic.tap()
        typing = true
    }
}

struct StepEditor: View {
    let deadline: String
    @State var item: DeadlineStep
    @ObservedObject private var store = Deadlines.shared
    @Environment(\.dismiss) private var dismiss

    private var title: String { item.title.trimmingCharacters(in: .whitespacesAndNewlines) }

    var body: some View {
        let dated = Binding<Bool>(
            get: { !item.day.isEmpty },
            set: { on in
                if on {
                    let d = store.item(deadline)?.date ?? Date()
                    item.day = Deadline.dayF.string(from: min(Calendar.current.date(byAdding: .day, value: 7, to: Date()) ?? d, d))
                } else {
                    item.day = ""
                }
            })
        let date = Binding<Date>(get: { item.date ?? Date() }, set: { item.day = Deadline.dayF.string(from: $0) })
        NavigationStack {
            ToolPage(title: "Sub-task") {
                ToolCard {
                    TextField("What to do", text: $item.title, axis: .vertical).font(.title3.weight(.semibold)).lineLimit(1...3)
                    Divider()
                    Toggle("Its own date", isOn: dated)
                    if dated.wrappedValue {
                        DatePicker("Date", selection: date, displayedComponents: .date)
                    }
                    Divider()
                    TextField("A note (optional)", text: $item.note, axis: .vertical).lineLimit(1...5)
                    Divider()
                    Toggle("Done", isOn: $item.done)
                }
                Button(role: .destructive) {
                    store.removeStep(deadline, item.id)
                    dismiss()
                } label: {
                    Text("Remove this sub-task").frame(maxWidth: .infinity)
                }
                .buttonStyle(.bordered)
            }
            .toolbar {
                ToolbarItem(placement: .topBarLeading) { Button("Cancel") { dismiss() } }
                ToolbarItem(placement: .topBarTrailing) {
                    Button("Save") {
                        var s = item
                        s.title = String(title.prefix(120))
                        s.note = s.note.trimmingCharacters(in: .whitespacesAndNewlines)
                        store.putStep(deadline, s)
                        Haptic.done()
                        dismiss()
                    }
                    .fontWeight(.semibold)
                    .disabled(title.isEmpty)
                }
            }
        }
    }
}

struct DeadlineEditor: View {
    @State var item: Deadline
    @ObservedObject private var store = Deadlines.shared
    @Environment(\.dismiss) private var dismiss
    @FocusState private var typing: Bool
    @State private var asking = false

    private var isNew: Bool { !store.items.contains { $0.id == item.id } }
    private var title: String { item.title.trimmingCharacters(in: .whitespacesAndNewlines) }

    var body: some View {
        let date = Binding<Date>(get: { item.date }, set: { item.day = Deadline.dayF.string(from: $0) })
        NavigationStack {
            ToolPage(title: isNew ? "New deadline" : "Deadline") {
                ToolCard {
                    TextField("What's due", text: $item.title).font(.title3.weight(.semibold)).focused($typing)
                    Divider()
                    DatePicker("Date", selection: date, displayedComponents: .date)
                    Divider()
                    TextField("A note (optional)", text: $item.note, axis: .vertical).lineLimit(1...4)
                }
                Text(item.leftText).font(.subheadline.weight(.semibold)).foregroundStyle(.secondary)
                    .frame(maxWidth: .infinity, alignment: .leading)
                if isNew {
                    Text("Sub-tasks go in its details once it's saved.")      // 0.72
                        .font(.footnote).foregroundStyle(.secondary).frame(maxWidth: .infinity, alignment: .leading)
                }
                if !isNew {
                    ToolCard {
                        Toggle("Done", isOn: $item.done)
                    }
                    Button(role: .destructive) { asking = true } label: {
                        Text("Remove this deadline").frame(maxWidth: .infinity)
                    }
                    .buttonStyle(.bordered)
                    .confirmationDialog("Remove “\(title)”?", isPresented: $asking, titleVisibility: .visible) {
                        Button("Remove", role: .destructive) { store.remove(item.id); dismiss() }
                    }
                }
            }
            .toolbar {
                ToolbarItem(placement: .topBarLeading) { Button("Cancel") { dismiss() } }
                ToolbarItem(placement: .topBarTrailing) {
                    Button("Save") {
                        let wasNew = isNew
                        var x = item
                        x.title = title
                        x.note = x.note.trimmingCharacters(in: .whitespacesAndNewlines)
                        if let now = store.item(x.id) { x.steps = now.steps }
                        store.put(x)
                        Haptic.done()
                        dismiss()
                        if wasNew { store.openId = x.id }
                    }
                    .fontWeight(.semibold)
                    .disabled(title.isEmpty)
                }
            }
            .onAppear { if isNew { typing = true } }
        }
    }
}
