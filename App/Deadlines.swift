import SwiftUI

struct Deadline: Codable, Identifiable, Hashable {
    var id: String
    var title: String
    var day: String
    var note: String = ""
    var done: Bool = false

    init(id: String, title: String, day: String, note: String = "", done: Bool = false) {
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
        day = try c.decode(String.self, forKey: .day)
        note = try c.decodeIfPresent(String.self, forKey: .note) ?? ""
        done = try c.decodeIfPresent(Bool.self, forKey: .done) ?? false
    }

    static func fresh() -> Deadline {
        let d = Calendar.current.date(byAdding: .day, value: 30, to: Date()) ?? Date()
        return Deadline(id: UUID().uuidString.lowercased(), title: "", day: dayF.string(from: d))
    }

    static let dayF: DateFormatter = {
        let f = DateFormatter()
        f.calendar = Calendar(identifier: .gregorian)
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd"
        return f
    }()

    var date: Date { Self.dayF.date(from: day) ?? Date() }

    var left: Int {
        let cal = Calendar.current
        return cal.dateComponents([.day], from: cal.startOfDay(for: Date()), to: cal.startOfDay(for: date)).day ?? 0
    }

    var leftText: String {
        switch left {
        case 0: return "Today"
        case 1: return "Tomorrow"
        case 2...: return "\(left) days left"
        case -1: return "A day past"
        default: return "\(-left) days past"
        }
    }
}

@MainActor
final class Deadlines: ObservableObject {
    static let shared = Deadlines()
    @Published private(set) var items: [Deadline]
    @Published var startNew = false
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

    var forPage: [[String: Any]] { open.prefix(8).map { ["id": $0.id, "title": $0.title, "day": $0.day, "note": $0.note] } }

    func put(_ x: Deadline) {
        if let i = items.firstIndex(where: { $0.id == x.id }) { items[i] = x } else { items.append(x) }
        changed()
    }

    func remove(_ id: String) {
        items.removeAll { $0.id == id }
        changed()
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
            items = theirs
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

    var body: some View {
        NavigationStack {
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
            .sheet(item: $editing) { DeadlineEditor(item: $0).presentationDragIndicator(.visible) }
            .onAppear { if store.startNew { store.startNew = false; editing = .fresh() } }
            .onChange(of: store.startNew) { _, on in if on { store.startNew = false; editing = .fresh() } }
            .task { await store.sync() }
        }
    }

    private func row(_ x: Deadline) -> some View {
        let past = x.left < 0 && !x.done
        return Button { editing = x } label: {
            HStack(spacing: 14) {
                VStack(spacing: 0) {
                    Text(x.left == 0 ? "0" : "\(abs(x.left))")
                        .font(.system(size: 30, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.6)
                    Text(x.left == 0 ? "today" : past ? (abs(x.left) == 1 ? "day past" : "days past") : (x.left == 1 ? "day" : "days"))
                        .font(.caption).foregroundStyle(.secondary)
                }
                .frame(width: 70)
                .foregroundStyle(past ? Color.red : (x.done ? Color.secondary : Color.primary))
                VStack(alignment: .leading, spacing: 3) {
                    Text(x.title).font(.headline).strikethrough(x.done).lineLimit(2)
                    Text(x.date.formatted(.dateTime.weekday(.abbreviated).day().month(.abbreviated).year()))
                        .font(.subheadline).foregroundStyle(.secondary)
                    if !x.note.isEmpty { Text(x.note).font(.footnote).foregroundStyle(.secondary).lineLimit(2) }
                }
                Spacer(minLength: 0)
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
                        var x = item
                        x.title = title
                        x.note = x.note.trimmingCharacters(in: .whitespacesAndNewlines)
                        store.put(x)
                        Haptic.done()
                        dismiss()
                    }
                    .fontWeight(.semibold)
                    .disabled(title.isEmpty)
                }
            }
            .onAppear { if isNew { typing = true } }
        }
    }
}
