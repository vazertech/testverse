import SwiftUI
import CryptoKit

@MainActor
final class EmoteShelf: ObservableObject {
    @Published private(set) var directory: EmoteDirectory?
    @Published private(set) var loading = false
    @Published private(set) var message = ""
    @Published var library: String?
    @Published var collection: String?
    @Published var query = ""
    private let index = "emote-index.json"
    private var serial = 0
    private var checked: Date?

    private func fetch(_ file: String, tag: String? = nil) async throws -> (Data, HTTPURLResponse) {
        let path = "/api/avatar/" + file
        guard AvatarStore.name(path) == file, Pairing.cookie != nil, let origin = Pairing.origin,
              let url = URL(string: origin + path) else { throw URLError(.notConnectedToInternet) }
        var request = URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 12)
        if let tag { request.setValue(tag, forHTTPHeaderField: "If-None-Match") }
        Pairing.sign(&request, post: false)
        let (bytes, response) = try await MooScheme.shared.session.data(for: request)
        try Task.checkCancellation()
        guard let http = response as? HTTPURLResponse, http.statusCode == 200 || (http.statusCode == 304 && tag != nil)
        else { throw URLError(.badServerResponse) }
        return (bytes, http)
    }

    func read(force: Bool) async {
        if !force, directory != nil, let checked, Date().timeIntervalSince(checked) < 180 { return }
        serial += 1
        let round = serial
        loading = true
        defer { if serial == round { loading = false } }
        if directory == nil, let bytes = AvatarStore.stored(index) {
            let decoded = await Task.detached(priority: .userInitiated) { EmoteDirectory(bytes) }.value
            guard serial == round, !Task.isCancelled else { return }
            directory = decoded
        }
        let tag = directory == nil ? nil : UserDefaults.standard.string(forKey: "kosmos.avatar.tag." + index)
        do {
            let (data, http) = try await fetch(index, tag: tag)
            guard serial == round else { return }
            if http.statusCode == 200 {
                let parsed = await Task.detached(priority: .userInitiated) { EmoteDirectory(data) }.value
                guard serial == round, !Task.isCancelled else { return }
                guard let parsed else { throw URLError(.cannotParseResponse) }
                AvatarStore.save(index, data, tag: http.value(forHTTPHeaderField: "ETag"))
                if let library, !parsed.sections.contains(where: { $0.library == library && (collection == nil || collection == $0.collection) }) {
                    self.library = nil
                    collection = nil
                }
                directory = parsed
            }
            message = ""
            checked = Date()
        } catch {
            guard serial == round, !Task.isCancelled else { return }
            message = directory == nil ? "Connect to Moo to get the library." : "Showing the saved library. Previously played clips are available offline."
        }
    }

    func clip(_ move: EmoteDirectory.Clip) async throws -> [String: Any] {
        func unpack(_ data: Data) -> [String: Any]? {
            guard data.count < 65536 else { return nil }
            let revision = SHA256.hash(data: data).prefix(8).map { String(format: "%02x", $0) }.joined()
            guard revision == move.revision,
                  let clip = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any],
                  clip["id"] as? String == move.id, clip["q"] is [String: Any] else { return nil }
            return clip
        }
        if let bytes = AvatarStore.stored(move.file), let clip = unpack(bytes) { return clip }
        let (bytes, _) = try await fetch(move.file)
        guard let clip = unpack(bytes) else { throw URLError(.cannotParseResponse) }
        AvatarStore.save(move.file, bytes, tag: nil)
        return clip
    }
}

struct EmotePicker: View {
    @ObservedObject var shelf: EmoteShelf
    @Environment(\.dismiss) private var dismiss
    @State private var pending: EmoteDirectory.Clip?
    @State private var failure = ""
    @State private var refresh = 0
    @AppStorage("kosmos.library.hold") private var hold = true

    private func select(_ item: EmoteDirectory.Clip) {
        failure = ""
        pending = item
    }

    @MainActor private func play(_ item: EmoteDirectory.Clip) async {
        let desk = DeskPage.shared
        let key = "library_" + item.id
        defer { if pending?.id == item.id { pending = nil } }
        do {
            var data = try await shelf.clip(item)
            guard !Task.isCancelled, pending?.id == item.id, let room = desk.face.room, room.open, room.tab == "emotes" else { return }
            data["label"] = item.name
            data["hold"] = hold
            let accepted = await desk.playLibrary(data, expecting: key)
            guard !Task.isCancelled, pending?.id == item.id else { return }
            if accepted { dismiss() }
            else { failure = "Momo couldn’t start this pose. Reopen the wardrobe and try again." }
        } catch {
            if !Task.isCancelled && pending?.id == item.id {
                failure = "Couldn’t load this clip. Check the connection to Moo, then tap it again."
            }
        }
    }

    private func back() {
        pending = nil
        failure = ""
        shelf.query = ""
        if shelf.collection != nil { shelf.collection = nil } else { shelf.library = nil }
    }

    private func folder(_ name: String, count: Int, detail: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            HStack(spacing: 12) {
                Image(systemName: "folder").frame(width: 28)
                VStack(alignment: .leading, spacing: 3) {
                    Text(name).font(.body.weight(.medium)).foregroundStyle(.primary)
                    if !detail.isEmpty { Text(detail).font(.caption).foregroundStyle(.secondary) }
                }
                Spacer(minLength: 6)
                Text(count.formatted()).monospacedDigit().foregroundStyle(.secondary)
                Image(systemName: "chevron.right").font(.footnote).foregroundStyle(.tertiary)
            }
            .frame(minHeight: 40).contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }

    private func row(_ clip: EmoteDirectory.Clip) -> some View {
        Button { select(clip) } label: {
            HStack(spacing: 12) {
                Group {
                    if pending?.id == clip.id { ProgressView() }
                    else { Image(systemName: "play.circle.fill").font(.title2).foregroundStyle(Color.accentColor) }
                }.frame(width: 30)
                VStack(alignment: .leading, spacing: 3) {
                    Text(clip.name).font(.body.weight(.medium))
                    Text(clip.kind == "Upper only" ? "Upper body" : clip.kind).font(.caption).foregroundStyle(.secondary)
                }
                Spacer(minLength: 4)
                Text(clip.seconds.formatted(.number.precision(.fractionLength(0...2))) + " s")
                    .font(.subheadline.monospacedDigit()).foregroundStyle(.secondary)
            }
            .frame(minHeight: 44).contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .disabled(pending?.id == clip.id)
        .accessibilityHint("Play this emote")
    }

    @ViewBuilder private func contents(_ directory: EmoteDirectory) -> some View {
        let empty = shelf.query.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
        if shelf.library == nil && empty {
            Section("\(directory.count.formatted()) emotes · \(directory.groups.count) libraries") {
                ForEach(directory.groups) { group in
                    folder(group.name, count: group.count, detail: group.sections > 1 ? "\(group.sections) collections" : "") {
                        shelf.library = group.name
                        shelf.collection = nil
                    }
                }
            }
        } else {
            let matches = directory.matches(shelf.query, library: shelf.library, collection: shelf.collection)
            if matches.isEmpty {
                ContentUnavailableView.search(text: shelf.query)
            } else if empty && shelf.collection == nil && matches.count > 1 {
                Section("\(matches.count) collections") {
                    ForEach(matches) { part in
                        folder(part.collection, count: part.rows.count, detail: "") { shelf.collection = part.collection }
                    }
                }
            } else {
                ForEach(matches) { part in
                    Section {
                        ForEach(part.rows) { move in row(move.clip) }
                    } header: {
                        Text(part.title + " · " + part.rows.count.formatted()).textCase(nil)
                    }
                }
            }
        }
    }

    var body: some View {
        NavigationStack {
            List {

                if !shelf.message.isEmpty {
                    Button { refresh += 1 } label: {
                        Label(shelf.message + " Tap to retry.", systemImage: "arrow.clockwise").font(.footnote)
                    }
                }
                if let directory = shelf.directory { contents(directory) }
            }
            .id([shelf.library ?? "", shelf.collection ?? ""])
            .listStyle(.insetGrouped)
            .scrollDismissesKeyboard(.interactively)
            .overlay { if shelf.loading && shelf.directory == nil { ProgressView("Loading libraries…") } }
            .safeAreaInset(edge: .bottom) {
                VStack(alignment: .leading, spacing: 4) {
                    if !failure.isEmpty { Text(failure).font(.footnote).foregroundStyle(.secondary) }
                    Toggle(isOn: $hold) {
                        Text("Hold pose").font(.subheadline.weight(.medium))
                        Text(hold ? "Stay in the pose until you tap Stop." : "Play once for the listed duration.")
                            .font(.caption).foregroundStyle(.secondary)
                    }
                }
                .padding(.horizontal, 20).padding(.vertical, 10).background(.regularMaterial)
            }
            .navigationTitle(shelf.collection ?? shelf.library ?? "Emotes")
            .navigationBarTitleDisplayMode(.inline)
            .searchable(text: $shelf.query, placement: .navigationBarDrawer(displayMode: .always),
                        prompt: shelf.library == nil ? "Search all libraries" : "Search here")
            .toolbar {
                if shelf.library != nil {
                    ToolbarItem(placement: .topBarLeading) {
                        Button(action: back) { Label("Back", systemImage: "chevron.left") }
                    }
                }
                ToolbarItem(placement: .topBarTrailing) { Button("Done") { pending = nil; dismiss() } }
            }
            .refreshable { await shelf.read(force: true) }
        }
        .task(id: refresh) { await shelf.read(force: refresh > 0) }
        .task(id: pending?.id) { if let pending { await play(pending) } }
        .onDisappear { pending = nil }
        .presentationDetents([.medium, .large])
        .presentationDragIndicator(.visible)
    }
}
