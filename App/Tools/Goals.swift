import SwiftUI

@MainActor
enum GoalSync {
    private static var waiting: [String: Task<Void, Never>] = [:]

    static func save(_ key: String, _ value: Double?) {
        if let v = value, let r = BodyStore.bounds[key], !r.contains(v) { return }
        waiting[key]?.cancel()
        waiting[key] = Task { @MainActor in
            try? await Task.sleep(nanoseconds: 900_000_000)
            guard !Task.isCancelled, MooLink.shared.paired else { return }
            let text = value.map { Fmt.field($0) } ?? ""
            let store = BodyStore.shared
            if let now = store.number(key), let v = value, abs(now - v) < 0.001 { return }
            if value == nil && store.value(key).isEmpty { return }
            await store.save([key: text])
        }
    }
}

struct GoalField: View {
    let label: String
    let key: String
    let unit: String
    var hint: String = ""
    @ObservedObject private var store = BodyStore.shared
    @State private var text = ""
    @FocusState private var focused: Bool

    var body: some View {
        HStack(spacing: 8) {
            Text(label)
            Spacer(minLength: 8)
            TextField(hint.isEmpty ? "Not set" : hint, text: $text)
                .keyboardType(.decimalPad)
                .multilineTextAlignment(.trailing)
                .focused($focused)
                .font(.body.monospacedDigit())
                .frame(maxWidth: 120)
                .onSubmit { send() }
            Text(unit).foregroundStyle(.secondary)
            if !text.isEmpty {
                Button { Haptic.tap(); text = ""; send() } label: {
                    Image(systemName: "xmark.circle.fill").foregroundStyle(.tertiary)
                }
                .buttonStyle(.plain)
                .accessibilityLabel("Clear the \(label.lowercased()) goal")
            }
        }
        .padding(.vertical, 2)
        .onAppear { text = store.value(key) }
        .task { if store.loadedAt == nil { await store.load(); if !focused { text = store.value(key) } } }
        .onChange(of: focused) { _, on in if !on { send() } }
        .onChange(of: store.value(key)) { _, v in if !focused { text = v } }
    }

    private func send() {
        let t = text.replacingOccurrences(of: ",", with: ".").trimmingCharacters(in: .whitespaces)
        if t.isEmpty { GoalSync.save(key, nil); return }
        guard let v = Double(t), v.isFinite else { return }
        GoalSync.save(key, v)
    }
}
