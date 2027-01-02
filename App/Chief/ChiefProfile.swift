import AVFoundation
import PhotosUI
import SwiftUI

struct ChiefProfile: View {
    @ObservedObject private var store = ChiefStore.shared
    @Environment(\.dismiss) private var dismiss
    @State private var shot: PhotosPickerItem?
    @State private var name = ""
    @State private var night = ChiefNight.on
    @State private var fill = ChiefFill.on
    @State private var most = ChiefMinutes.most
    @State private var voiceName = ChiefVoiceKey.voiceName
    @State private var voices = false
    @State private var memory = false
    @State private var clearing = false
    @FocusState private var naming: Bool

    var body: some View {
        VStack(spacing: 0) {
            if Skin.v2 { V2OpenedTop("Profile", back: { leave() }) { EmptyView() } } else { CardChatTop("Profile", leadingLabel: "Chat", leading: leave) { EmptyView() } }
            ScrollView {
                VStack(alignment: .leading, spacing: Live.gap) {
                    who
                    block("Voice") { voice }
                    block("By herself") { alone }
                    block("What she knows") { knows }
                    block("This chat") { chat }
                }
                .padding(.bottom, 40)
            }
            .scrollDismissesKeyboard(.interactively)
            .background(Skin.v2 ? Skin.page : Paper.page)
            .clipShape(TopBar.sheet)
        }
        .foregroundStyle(Skin.ink)
        .background {
            VStack(spacing: 0) {
                Rectangle().fill(Skin.top)
                Rectangle().fill(Skin.v2 ? Skin.page : Paper.page)
            }
            .ignoresSafeArea()
        }
        .environment(\.topKind, .opened)
        .onAppear { name = store.named }
        .onChange(of: shot) { _, p in
            guard let p else { return }
            Task {
                if let d = try? await p.loadTransferable(type: Data.self), let img = UIImage(data: d) { store.setPhoto(img) }
                shot = nil
            }
        }
        .sheet(isPresented: $voices) { ChiefVoices { voiceName = ChiefVoiceKey.voiceName }.presentationDragIndicator(.visible) }
        .sheet(isPresented: $memory) { ChiefMemory().presentationDragIndicator(.visible) }
    }

    private func leave() {
        store.rename(name)
        dismiss()
    }

    private var who: some View {
        VStack(spacing: 0) {
            PhotosPicker(selection: $shot, matching: .images) {
                ChiefFace(size: 132)
                    .overlay(alignment: .bottomTrailing) {
                        Image(systemName: "camera.fill").font(.system(size: 15, weight: .semibold)).foregroundStyle(Color.white)
                            .frame(width: 38, height: 38).background(Circle().fill(Skin.red))
                    }
            }
            .buttonStyle(PressStyle())
            .accessibilityLabel("Choose her picture")
            TextField("Her name", text: $name)
                .font(.system(size: 30, weight: .semibold)).kerning(-0.6)
                .multilineTextAlignment(.center)
                .textInputAutocapitalization(.words).autocorrectionDisabled()
                .submitLabel(.done)
                .focused($naming)
                .onSubmit { store.rename(name) }
                .onChange(of: naming) { _, on in if !on { store.rename(name) } }
                .padding(.top, 16)
            Text(ChiefStore.role).font(.system(size: 15)).foregroundStyle(Skin.mut).padding(.top, 2)
            if store.photo != nil {
                Button { V2.haptic(); store.setPhoto(nil) } label: {
                    Text("Remove the picture").font(.system(size: 15, weight: .medium)).foregroundStyle(Skin.mut).frame(minHeight: 40)
                }
                .buttonStyle(PressStyle())
                .padding(.top, 4)
            }
        }
        .frame(maxWidth: .infinity)
        .padding(.horizontal, V2.side)
        .padding(.top, 26)
        .padding(.bottom, 22)
    }

    private var voice: some View {
        VStack(alignment: .leading, spacing: 14) {
            if ChiefVoiceKey.ready {
                row("Her voice", voiceName.isEmpty ? "The agent's own" : voiceName) { voices = true }
                VStack(alignment: .leading, spacing: 9) {
                    HStack {
                        Text("Calls this month").font(.system(size: 17))
                        Spacer(minLength: 8)
                        Text("\(Int(ChiefMinutes.used.rounded(.up))) of \(most) min").font(.system(size: 17)).foregroundStyle(Skin.mut).monospacedDigit()
                    }
                    V2Meter(min(1, ChiefMinutes.used / Double(max(1, most))), on: Skin.ink, off: Skin.ink.opacity(0.15), height: 6)
                }
                HStack(spacing: 8) {
                    ForEach(ChiefMinutes.choices, id: \.self) { n in
                        Button { V2.haptic(); most = n; ChiefMinutes.most = n } label: {
                            Text("\(n)").font(.system(size: 16, weight: .medium)).monospacedDigit()
                                .foregroundStyle(most == n ? Skin.page : Skin.ink)
                                .frame(maxWidth: .infinity, minHeight: 42)
                                .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(most == n ? Skin.ink : Skin.page))
                        }
                        .buttonStyle(PressStyle())
                        .accessibilityLabel("\(n) minutes a month")
                        .accessibilityAddTraits(most == n ? .isSelected : [])
                    }
                }
                small("The most minutes a month. A minute costs about 8 US cents beyond what your plan includes.")
            } else {
                small("Calls need your own ElevenLabs key. Add it in Setup; her voice is made there.")
                V2Button("Open Setup", .gray) { setup() }
            }
        }
    }

    private func setup() {
        leave()
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.7) { MooLink.shared.tab = "setup" }
    }

    private var alone: some View {
        VStack(alignment: .leading, spacing: 16) {
            Toggle(isOn: $night) { two("Text at midnight", "When we didn't talk in the evening: one choice of each kind for the next day.") }
                .onChange(of: night) { _, on in
                    ChiefNight.on = on
                    if on { ChiefNight.allow() }
                }
            Toggle(isOn: $fill) { two("Plan into my slots", "Her tasks for the day go into your work slots, each once. You can move or remove them.") }
                .onChange(of: fill) { _, on in ChiefFill.on = on }
        }
        .tint(Skin.red)
    }

    private var knows: some View {
        VStack(alignment: .leading, spacing: 14) {
            row("What she remembers", store.memory.isEmpty ? "Nothing yet" : "") { memory = true }
            if !store.out.isEmpty {
                Text(store.out.count == 1 ? "1 note waits for the PC" : "\(store.out.count) notes wait for the PC").font(.system(size: 17))
            }
            small(store.readAt.map { "From the PC, \(BriefTime.long(Board.dayF.string(from: $0))) at \(BriefTime.clock($0)). She keeps nothing of your chat with Moo, and Moo nothing of this one." }
                  ?? "It comes from the PC as soon as it answers once.")
        }
    }

    private var chat: some View {
        VStack(alignment: .leading, spacing: 10) {
            V2Button("Clear this chat", .gray) { clearing = true }
                .confirmationDialog("Clear this chat?", isPresented: $clearing, titleVisibility: .visible) {
                    Button("Clear it", role: .destructive) { store.clear() }
                } message: {
                    Text("The messages on this phone go. What she wrote down stays.")
                }
        }
    }

    private func block<C: View>(_ title: String, @ViewBuilder _ c: () -> C) -> some View {
        VStack(alignment: .leading, spacing: 14) {
            Text(title).font(.system(size: 19, weight: .semibold)).kerning(-0.3).accessibilityAddTraits(.isHeader)
            c()
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(.horizontal, V2.side)
        .padding(.vertical, 20)
        .background(Skin.soft)
    }

    private func row(_ title: String, _ value: String, _ go: @escaping () -> Void) -> some View {
        Button { V2.haptic(); go() } label: {
            HStack(spacing: 8) {
                Text(title).font(.system(size: 17))
                Spacer(minLength: 8)
                Text(value).font(.system(size: 17)).foregroundStyle(Skin.mut).lineLimit(1)
                Image(systemName: "chevron.right").font(.system(size: 13, weight: .semibold)).foregroundStyle(Skin.mut)
            }
            .frame(minHeight: 36)
            .contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
    }

    private func two(_ a: String, _ b: String) -> some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(a).font(.system(size: 17))
            small(b)
        }
    }

    private func small(_ t: String) -> some View {
        Text(t).font(.system(size: 14)).foregroundStyle(Skin.mut).fixedSize(horizontal: false, vertical: true)
    }
}

private struct ChiefVoices: View {
    let chosen: () -> Void
    @Environment(\.dismiss) private var dismiss
    @State private var all: [ChiefLabs.Voice] = []
    @State private var why = ""
    @State private var loading = true
    @State private var own = ""
    @State private var pick = ChiefVoiceKey.voice
    @State private var player: AVPlayer?
    @State private var playing = ""

    var body: some View {
        NavigationStack {
            List {
                Section { line("", "The agent's own voice", "", nil) }
                Section {
                    if loading { ProgressView().frame(maxWidth: .infinity) }
                    if !why.isEmpty { Text(why).foregroundStyle(Skin.mut) }
                    ForEach(all) { v in line(v.id, v.name, v.about, v.sample) }
                } header: { Text("Your voices at ElevenLabs") } footer: {
                    Text("Add a voice from their Voice Library to \"My Voices\" and it stands here. Or paste its id below.")
                }
                Section("By id") {
                    TextField("Voice id", text: $own).textInputAutocapitalization(.never).autocorrectionDisabled()
                    Button("Use this voice") { take(own.trimmingCharacters(in: .whitespaces), "Voice " + own.prefix(6)) }
                        .disabled(own.range(of: #"^\s*[A-Za-z0-9]{12,40}\s*$"#, options: .regularExpression) == nil)
                }
            }
            .navigationTitle("Her voice").navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Done") { dismiss() } } }
        }
        .task {
            switch await ChiefLabs.voices() {
            case .ok(let v): all = v
            case .no(let w): why = w
            }
            loading = false
        }
        .onDisappear { player?.pause() }
    }

    private func line(_ id: String, _ name: String, _ about: String, _ sample: URL?) -> some View {
        HStack(spacing: 12) {
            Button { take(id, id.isEmpty ? "" : name) } label: {
                HStack {
                    VStack(alignment: .leading, spacing: 2) {
                        Text(name).foregroundStyle(Skin.ink)
                        if !about.isEmpty { Text(about).font(.footnote).foregroundStyle(Skin.mut) }
                    }
                    Spacer(minLength: 8)
                    if pick == id { Image(systemName: "checkmark").foregroundStyle(Skin.red).fontWeight(.semibold) }
                }
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityAddTraits(pick == id ? .isSelected : [])
            if let sample {
                Button { hear(id, sample) } label: { Image(systemName: playing == id ? "stop.circle" : "play.circle").font(.system(size: 26)).foregroundStyle(Skin.ink) }
                    .buttonStyle(.plain).accessibilityLabel("Hear \(name)")
            }
        }
    }

    private func hear(_ id: String, _ u: URL) {
        player?.pause()
        guard playing != id else { playing = ""; return }
        try? AVAudioSession.sharedInstance().setCategory(.playback)
        player = AVPlayer(url: u)
        player?.play()
        playing = id
    }

    private func take(_ id: String, _ name: String) {
        V2.haptic()
        pick = id
        ChiefVoiceKey.voice = id
        ChiefVoiceKey.voiceName = name
        chosen()
    }
}

private struct ChiefMemory: View {
    @ObservedObject private var store = ChiefStore.shared
    @Environment(\.dismiss) private var dismiss

    private var lines: [String] {
        store.memory.components(separatedBy: "\n").map { $0.trimmingCharacters(in: CharacterSet(charactersIn: " -*")) }.filter { !$0.isEmpty && !$0.hasPrefix("#") }
    }

    var body: some View {
        NavigationStack {
            List {
                if !store.out.isEmpty {
                    Section("Written down, not with the PC yet") { ForEach(store.out) { n in Text(n.text) } }
                }
                Section {
                    ForEach(Array(lines.enumerated()), id: \.offset) { _, l in Text(ChiefLine.rich(l)).textSelection(.enabled) }
                    if lines.isEmpty { Text("Nothing yet.").foregroundStyle(Skin.mut) }
                } footer: { Text("Something wrong here? Tell her in the chat, she corrects it.") }
            }
            .navigationTitle("What she remembers").navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Done") { dismiss() } } }
        }
    }
}

struct ChiefSetupSection: View {
    @ObservedObject private var store = ChiefStore.shared
    @State private var key = ""
    @State private var agent = ChiefVoiceKey.agent
    @State private var saved = ChiefVoiceKey.read() != nil
    @State private var said = ""
    @State private var asking = false
    @State private var making = false

    var body: some View {
        Section {
            SecureField(saved ? "Key saved (type a new one to replace it)" : "ElevenLabs API key", text: $key)
                .textInputAutocapitalization(.never).autocorrectionDisabled()
            if (saved || !key.isEmpty) && (agent.isEmpty || ChiefAgent.own) {
                Button(agent.isEmpty ? "Make her agent" : "Bring her agent up to date") {
                    if !key.isEmpty { saved = ChiefVoiceKey.set(key) }
                    key = ""
                    making = true
                    said = "One moment"
                    Task {
                        switch await ChiefAgent.make({ said = $0 }) {
                        case .ok(let line): said = line
                        case .no(let why): said = why
                        }
                        agent = ChiefVoiceKey.agent
                        making = false
                    }
                }
                .disabled(making)
            }
            TextField("Agent id", text: $agent).textInputAutocapitalization(.never).autocorrectionDisabled()
            Button("Save and check") {
                if !key.isEmpty { saved = ChiefVoiceKey.set(key) }
                key = ""
                ChiefVoiceKey.agent = agent
                said = "Checking"
                Task {
                    switch await ChiefLabs.address() {
                    case .ok: said = "It works. You can call."
                    case .no(let why): said = why
                    }
                }
            }
            .disabled(making || agent.trimmingCharacters(in: .whitespaces).isEmpty || (key.isEmpty && !saved))
            if saved {
                Button("Forget the key", role: .destructive) { asking = true }
                    .confirmationDialog("Forget the ElevenLabs key?", isPresented: $asking, titleVisibility: .visible) {
                        Button("Forget the key", role: .destructive) { ChiefVoiceKey.set(nil); saved = false; said = "" }
                    } message: { Text("Calls with \(store.name) stop until you add a key again. Her chat goes on.") }
            }
            if !said.isEmpty { Text(said).font(.footnote).foregroundStyle(.secondary) }
        } header: { Text(store.name + ", calls") } footer: {
            Text("Her voice is an ElevenLabs agent; this app makes it in your own account. The key stays in this phone's Keychain and only goes to ElevenLabs. During a call your voice, what she knows and what she looks up go there too. No sound is recorded, and the call is deleted there when it is over.")
        }
    }
}
