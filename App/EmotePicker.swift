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
    @Published var posture = ""
    @Published var selected: [String: String] = [:]
    private let index = "pose-index.json"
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
                  clip["id"] as? String == move.id, clip["q"] is [String: Any],
                  clip["posture"] as? String == move.posture,
                  let lower = clip["lower"] as? [String: Any], lower.count == 8 else { return nil }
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
    let activeKey: String?
    let paused: Bool
    @State private var pending: EmoteDirectory.Clip?
    @State private var failure = ""
    @State private var refresh = 0
    @State private var searching = false
    @FocusState private var typing: Bool
    @AppStorage("kosmos.library.mode") private var mode = "repeat"

    private typealias Group = EmoteDirectory.Section
    private typealias Clip = EmoteDirectory.Clip

    private func select(_ clip: Clip, in group: Group) {
        typing = false
        failure = ""
        shelf.library = group.library
        shelf.collection = group.collection
        shelf.selected[group.id] = clip.id
        pending = clip
    }

    @MainActor private func play(_ item: Clip) async {
        let desk = DeskPage.shared
        defer { if !Task.isCancelled && pending?.id == item.id { pending = nil } }
        do {
            var data = try await shelf.clip(item)
            guard !Task.isCancelled, pending?.id == item.id,
                  let room = desk.face.room, room.open, room.tab == "emotes" else { return }
            data["label"] = item.name
            data["mode"] = mode
            let ok = await desk.playLibrary(data, expecting: "library_" + item.id)
            guard !Task.isCancelled, pending?.id == item.id else { return }
            if !ok { failure = "Couldn’t play. Tap to retry." }
        } catch {
            if !Task.isCancelled && pending?.id == item.id { failure = "Connect to Moo and retry." }
        }
    }

    private func stop() {
        pending = nil
        failure = ""
        DeskPage.shared.set("releasePose", true)
    }

    private func choose(_ group: Group) {
        pending = nil
        failure = ""
        shelf.library = group.library
        shelf.collection = group.collection
        typing = false
    }

    private func arrow(_ title: String, _ next: Bool, disabled: Bool, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Image(systemName: next ? "chevron.right" : "chevron.left")
                .font(.system(size: 15, weight: .semibold))
                .frame(width: 44, height: 44).contentShape(Rectangle())
        }
        .accessibilityLabel(title).disabled(disabled).opacity(disabled ? 0.35 : 1)
    }

    private func sections(_ groups: [Group], _ i: Int) -> some View {
        let group = groups[i]
        return HStack(spacing: 0) {
            arrow("Previous collection", false, disabled: groups.count < 2) {
                choose(groups[(i + groups.count - 1) % groups.count])
            }
            Menu {
                ForEach(shelf.directory?.groups ?? []) { library in
                    let choices = groups.filter { $0.library == library.name }
                    if choices.count == 1, let only = choices.first {
                        Button(only.title) { choose(only) }
                    } else if !choices.isEmpty {
                        Menu(library.name) {
                            ForEach(choices) { part in
                                Button(part.collection.isEmpty ? "All" : part.collection) { choose(part) }
                            }
                        }
                    }
                }
            } label: {
                VStack(alignment: .leading, spacing: 1) {
                    if !group.collection.isEmpty {
                        Text(group.library).font(.caption2).foregroundStyle(.white.opacity(0.7))
                    }
                    HStack(spacing: 4) {
                        Text(group.collection.isEmpty ? group.library : group.collection)
                            .font(.subheadline.weight(.semibold))
                        Image(systemName: "chevron.down").font(.caption2)
                    }
                }
                .lineLimit(1).frame(maxWidth: .infinity, alignment: .leading).frame(height: 44)
                .contentShape(Rectangle())
            }
            .accessibilityLabel("Choose library and collection")
            .accessibilityValue(group.title)
            arrow("Next collection", true, disabled: groups.count < 2) {
                choose(groups[(i + 1) % groups.count])
            }
        }
    }

    private var tools: some View {
        Menu {
            Picker("Posture", selection: $shelf.posture) {
                Text("All full-body poses").tag("")
                Text("Standing").tag("standing")
                Text("Sitting").tag("sitting")
                Text("Lying").tag("lying")
            }
            Picker("Playback", selection: $mode) {
                Text("Repeat").tag("repeat")
                Text("Hold pose").tag("hold")
                Text("Play once").tag("once")
            }
            Button("Refresh library", systemImage: "arrow.clockwise") { refresh += 1 }
        } label: {
            Image(systemName: shelf.posture.isEmpty ? "line.3.horizontal.decrease.circle" : "line.3.horizontal.decrease.circle.fill")
                .font(.title3).frame(width: 44, height: 44)
        }
        .accessibilityLabel("Filter poses and playback options")
        .accessibilityValue(shelf.posture.isEmpty ? "All postures" : shelf.posture)
    }

    private func header(_ groups: [Group], _ i: Int) -> some View {
        HStack(spacing: 0) {
            if searching {
                TextField("", text: $shelf.query, prompt: Text("Search all poses").foregroundColor(.white.opacity(0.65)))
                    .focused($typing).textInputAutocapitalization(.never).autocorrectionDisabled()
                    .submitLabel(.search).onSubmit { typing = false; searching = false }.padding(.leading, 14)
                Button { typing = false; searching = false } label: {
                    Image(systemName: "checkmark").frame(width: 44, height: 44)
                }
                .accessibilityLabel("Show matching collections")
            } else {
                if groups.isEmpty {
                    Text("Full-body poses").font(.headline).padding(.leading, 14)
                    Spacer()
                } else {
                    sections(groups, i)
                }
                Button {
                    if shelf.query.isEmpty { searching = true; typing = true } else { shelf.query = "" }
                } label: {
                    Image(systemName: shelf.query.isEmpty ? "magnifyingglass" : "xmark.circle.fill")
                        .frame(width: 44, height: 44)
                }
                .accessibilityLabel(shelf.query.isEmpty ? "Search all libraries" : "Clear search")
            }
            tools
        }
    }

    private func tile(_ clip: Clip, _ group: Group, _ chosen: Bool) -> some View {
        let active = activeKey == "library_" + clip.id
        return Button { select(clip, in: group) } label: {
            VStack(alignment: .leading, spacing: 4) {
                HStack(spacing: 4) {
                    if pending?.id == clip.id { ProgressView().controlSize(.mini) }
                    else { Image(systemName: active ? "waveform" : "play.fill") }
                    Text(clip.posture.capitalized)
                    Text("·")
                    Text(clip.seconds.formatted(.number.precision(.fractionLength(0...2))) + "s")
                }
                .font(.caption2.weight(.medium)).opacity(0.8)
                Text(clip.name).font(.subheadline.weight(.semibold)).lineLimit(2).minimumScaleFactor(0.85)
            }
            .frame(width: 144, height: 58, alignment: .leading)
            .padding(.horizontal, 12).padding(.vertical, 4)
            .foregroundStyle(chosen ? Color.black : Color.white)
            .background(chosen ? Color.white : Color.white.opacity(0.14), in: RoundedRectangle(cornerRadius: Skin.r(17)))
        }
        .id(clip.id)
        .disabled(pending?.id == clip.id)
        .accessibilityAddTraits(chosen ? .isSelected : [])
    }

    private func carousel(_ group: Group, _ index: Int) -> some View {
        let chosen = group.rows[index].clip
        return ScrollViewReader { proxy in
            ScrollView(.horizontal, showsIndicators: false) {
                LazyHStack(spacing: 8) {
                    ForEach(group.rows) { row in tile(row.clip, group, chosen.id == row.id) }
                }
                .padding(.horizontal, 10)
            }
            .scrollDismissesKeyboard(.immediately)
            .onChange(of: chosen.id, initial: true) { _, id in
                proxy.scrollTo(id, anchor: .center)
            }
        }.frame(height: 68)
    }

    private func playback(_ group: Group, _ i: Int) -> some View {
        let current = group.rows[i].clip, count = group.rows.count
        let active = activeKey != nil
        let status = failure.isEmpty ? (shelf.message.isEmpty ? "\(i + 1) of \(count)" : "Offline · \(i + 1)/\(count)") : failure
        return HStack(spacing: 0) {
            arrow("Previous pose", false, disabled: count < 2) {
                select(group.rows[(i + count - 1) % count].clip, in: group)
            }
            Button { select(current, in: group) } label: {
                HStack(spacing: 5) {
                    Image(systemName: active ? "arrow.counterclockwise" : "play.fill")
                    Text(status).font(.subheadline.weight(.medium)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.75)
                }
                .frame(maxWidth: .infinity).frame(height: 44).contentShape(Rectangle())
            }.accessibilityLabel("Play \(current.name), \(status)")
            Button(action: stop) {
                Image(systemName: "stop.fill").frame(width: 44, height: 44)
            }
            .disabled(!active && pending == nil).opacity(active || pending != nil ? 1 : 0.35)
            .accessibilityLabel("Stop pose")
            Button { mode = mode == "repeat" ? "once" : "repeat" } label: {
                Image(systemName: mode == "repeat" ? "repeat.circle.fill" : "repeat")
                    .font(.title3).frame(width: 44, height: 44)
            }
            .accessibilityLabel("Repeat pose").accessibilityValue(mode == "repeat" ? "On" : "Off")
            .accessibilityAddTraits(mode == "repeat" ? .isSelected : [])
            Button {
                if let key = activeKey { DeskPage.shared.set("pausePose", key, tick: false) }
            } label: {
                Image(systemName: paused ? "play.fill" : "pause.fill")
                    .font(.title3).frame(width: 44, height: 44)
            }
            .disabled(!active || pending != nil)
            .opacity(active && pending == nil ? 1 : 0.35)
            .accessibilityLabel(paused ? "Resume pose" : "Pause pose")
            arrow("Next pose", true, disabled: count < 2) {
                select(group.rows[(i + 1) % count].clip, in: group)
            }
        }
    }

    private func content(_ groups: [Group]) -> some View {
        let i = groups.firstIndex { $0.library == shelf.library && $0.collection == shelf.collection } ?? 0
        return VStack(spacing: 3) {
            header(groups, i)
            if groups.isEmpty {
                Spacer()
                if shelf.loading && shelf.directory == nil {
                    ProgressView("Loading poses…").tint(.white)
                } else {
                    Button(shelf.directory == nil ? "Connect to Moo · Retry" : "No matches · Clear filters") {
                        if shelf.directory == nil { refresh += 1 }
                        else { shelf.query = ""; shelf.posture = ""; searching = false; typing = false }
                    }.frame(height: 44)
                }
                if activeKey != nil { Button("Stop pose", action: stop) }
                Spacer()
            } else {
                let group = groups[i]
                let j = group.rows.firstIndex { $0.id == shelf.selected[group.id] } ?? 0
                carousel(group, j)
                playback(group, j)
            }
        }
    }

    var body: some View {
        content(shelf.directory?.matches(shelf.query, posture: shelf.posture) ?? [])
            .foregroundStyle(.white).tint(.white).buttonStyle(.plain)
            .modifier(PosesGround())
            .task(id: refresh) { await shelf.read(force: refresh > 0) }
            .task(id: pending?.id) { if let pending { await play(pending) } }
            .onChange(of: shelf.query) { _, _ in pending = nil; failure = "" }
            .onChange(of: shelf.posture) { _, _ in pending = nil; failure = "" }
            .onChange(of: mode) { _, value in
                if activeKey != nil { DeskPage.shared.set("poseMode", value, tick: false) }
            }
            .onDisappear { pending = nil }
    }
}

private struct PosesGround: ViewModifier {
    @ViewBuilder func body(content: Content) -> some View {
        if Skin.v2 {
            content.padding(.horizontal, 8).frame(maxWidth: .infinity).frame(height: V2CallDeck.tall).background(V2CallLook.panel)
        } else {
            content.padding(.horizontal, 8).frame(maxWidth: .infinity).frame(height: Wardrobe.shelf)
                .glass(RoundedRectangle(cornerRadius: Skin.r(34), style: .continuous))
                .padding(.horizontal, 10).padding(.bottom, 4)
        }
    }
}
