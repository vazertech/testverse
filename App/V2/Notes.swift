import SwiftUI

@MainActor
final class V2Notes: ObservableObject {
    static let shared = V2Notes()

    struct Note: Identifiable, Equatable {
        enum Kind: String { case chat, ok, health }
        let id: String
        let kind: Kind
        let title: String
        var line = ""
        var count = 0
    }

    @Published private(set) var list: [Note] = []
    private var made = false

    func pretend(_ l: [Note]) { made = true; list = l }

    func take(_ l: [[String: Any]]) {
        guard !made else { return }
        let new = l.compactMap { x -> Note? in
            guard let id = x["id"] as? String, let kind = Note.Kind(rawValue: x["kind"] as? String ?? ""), let t = x["title"] as? String, !t.isEmpty else { return nil }
            return Note(id: id, kind: kind, title: t, line: x["line"] as? String ?? "", count: x["n"] as? Int ?? 0)
        }
        if new != list { list = new }
    }
}

struct V2NotesSection: View {
    @ObservedObject private var notes = V2Notes.shared
    @State private var all = false

    private var shown: [V2Notes.Note] { all || notes.list.count <= 5 ? notes.list : Array(notes.list.prefix(4)) }

    var body: some View {
        let more = notes.list.count - shown.count
        V2Section("Notifications", count: notes.list.isEmpty ? "Nothing new" : "", link: more > 0 ? "\(more) more" : "", go: { withAnimation(.snappy(duration: 0.25)) { all = true } }) {
            VStack(spacing: 0) {
                ForEach(Array(shown.enumerated()), id: \.element.id) { n, note in row(note, last: n == shown.count - 1) }
            }
        }
    }

    @ViewBuilder private func row(_ n: V2Notes.Note, last: Bool) -> some View {
        switch n.kind {
        case .chat:
            V2Row(n.title, sub: n.line, lead: .letter(String(n.title.prefix(1)).uppercased()), last: last, action: { V2Web.open("updates", "chat/" + n.id) }) { badge(n.count) }
        case .ok:
            V2Row(n.title, sub: n.line, lead: .icon("brain.head.profile"), last: last, action: { V2Web.open("updates", "remembers") }) { badge(n.count) }
        case .health:
            V2Row(n.title, sub: n.line, lead: .icon("exclamationmark.triangle"), last: last, action: { TabState.shared.select("health") }) { V2Go() }
        }
    }

    @ViewBuilder private func badge(_ n: Int) -> some View {
        if n > 0 {
            Text(n > 99 ? "99+" : "\(n)").font(.system(size: 13, weight: .semibold)).monospacedDigit().foregroundStyle(.white)
                .padding(.horizontal, 6).frame(minWidth: 22, minHeight: 22)
                .background(Capsule().fill(Skin.act))
                .accessibilityLabel("\(n) new")
        }
    }
}
