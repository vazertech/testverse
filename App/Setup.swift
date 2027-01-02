import MapKit
import SwiftUI

struct SetupView: View {
    @ObservedObject private var link = MooLink.shared
    @StateObject private var perms = Permissions()
    @ObservedObject private var places = Places.shared
    @ObservedObject private var health = HealthSync.shared
    @ObservedObject private var pulse = PulseStore.shared
    @ObservedObject private var look = Look.shared
    @ObservedObject private var design = Design.shared
    @State private var picking = false
    @State private var editing: Places.Place?
    @State private var code = ""
    @State private var pulseKey = ""
    @State private var pulseBusy = false
    @Environment(\.scenePhase) private var phase

    var body: some View {
        NavigationStack {
            List {
                pairSection
                Section {
                    DesignPicker()
                } header: { Text("Design") } footer: {
                    Text("Changes the whole app at once. You can go back any time; nothing else changes.")
                }
                if !design.v2 { Section {
                    AccentPicker()
                    ForEach(Look.tabNames, id: \.key) { t in
                        VStack(alignment: .leading, spacing: 0) {
                            Text(t.name).font(.subheadline.weight(.semibold)).foregroundStyle(.secondary).padding(.top, 6)
                            AccentPicker(tab: t.key)
                        }
                    }
                } header: { Text("Look") } footer: {
                    Text("The first row is Chats and the app's colour: the + button, unread times and counts, the badges. Health, Activity and You each have their own; Money is lime and black.")
                }
                }
                Section("Quick actions") {
                    NavigationLink("Shortcuts and connections") { ConnectionsView() }
                }
                pulseSection
                SlackSetupSection()
                GmailSetupSection()
                ClaudeSetupSection()
                ChiefSetupSection()
                MarketsSetupSection()
                placeSection
                healthSection
                permSection
                Section("Tests") {
                    NavigationLink("Mic test") {
                        WebPage(path: "/mictest.html").navigationTitle("Mic test").v2Bar().navigationBarTitleDisplayMode(.inline)
                    }
                    NavigationLink("Alarm test") { AlarmTestView() }
                }
                Section {
                    VStack(alignment: .leading, spacing: 6) {
                        Text("Why Kosmos").font(.subheadline.weight(.semibold))
                        Text("Kosmos is Greek for order, beauty and the world. Pythagoras was the first to call the universe by it. This app is your Kosmos: your own little world.")
                            .font(.footnote).foregroundStyle(.secondary)
                    }
                    .padding(.vertical, 2)
                }
                Section {
                    Text("Kosmos \(Bridge.version) · pages from Moo \(Self.pagesFrom)")
                        .font(.footnote).foregroundStyle(.secondary)
                }
            }
            .paperList()
            .navigationTitle("Setup").v2Bar()
            .refreshable { perms.check(); await link.refresh() }
            .sheet(isPresented: $picking) { PlacePicker() }
            .navigationDestination(item: $editing) { PlaceForm(place: $0) }
        }
        .tint(look.accent.color)
        .onChange(of: phase) { _, p in if p == .active { perms.check() } }
    }

    static let pagesFrom: String = Bundled.file("site/SOURCE")
        .map { String(decoding: $0.0, as: UTF8.self).trimmingCharacters(in: .whitespacesAndNewlines) } ?? "?"

    private var pairSection: some View {
        Section {
            TextField("Moo's address", text: $link.address)
                .keyboardType(.URL).textInputAutocapitalization(.never).autocorrectionDisabled()
                .onSubmit { link.saveAddress() }
            if link.paired {
                Label("Paired", systemImage: "checkmark.seal.fill").foregroundStyle(Skin.c(.green))
                Button("Unpair this phone", role: .destructive) { link.unpair() }
            } else {
                TextField("Login code (ABCD-EFGH)", text: $code)
                    .textInputAutocapitalization(.characters).autocorrectionDisabled()
                Button(link.busy ? "Pairing…" : "Pair") { Task { await link.pair(code: code); code = "" } }
                    .disabled(link.busy || code.filter { $0.isLetter || $0.isNumber }.count != 8 || link.origin == nil)
            }
            if !link.problem.isEmpty { Text(link.problem).font(.footnote).foregroundStyle(Skin.c(.orange)) }
            if link.paired { Text(link.reachLine).font(.footnote).foregroundStyle(.secondary) }
            if link.paired { Text(PicStore.line).font(.footnote).foregroundStyle(.secondary) }
        } header: { Text("Pairing") } footer: {
            Text("Get a one-time login code from Moo on the PC (add a device). Pairing needs her PC on; after that, Wake works while it sleeps.")
        }
    }

    private var pulseSection: some View {
        Section {
            TextField("Pulse address", text: $pulse.addressField)
                .keyboardType(.URL).textInputAutocapitalization(.never).autocorrectionDisabled()
            SecureField(pulse.hasKey ? "Key saved (type a new one to replace it)" : "Pulse key", text: $pulseKey)
                .textInputAutocapitalization(.never).autocorrectionDisabled()
            Button(pulseBusy ? "Checking…" : pulse.hasKey ? "Save and check" : "Connect") {
                pulseBusy = true
                Task {
                    await pulse.connect(address: pulse.addressField, key: pulseKey)
                    pulseKey = ""
                    pulseBusy = false
                }
            }
            .disabled(pulseBusy || pulse.addressField.trimmingCharacters(in: .whitespaces).isEmpty
                      || (!pulse.hasKey && pulseKey.trimmingCharacters(in: .whitespaces).isEmpty))
            if !pulse.setupLine.isEmpty { Text(pulse.setupLine).font(.footnote).foregroundStyle(.secondary) }
            if pulse.hasKey { Button("Forget the key", role: .destructive) { pulse.forget() } }
        } header: { Text("Pulse") } footer: {
            Text("Your Today's List and Pulse to-dos on Updates, the same as on Pulse, plus your work numbers and stories. Changes here go to Pulse at once. The key stays on this phone.")
        }
    }

    private var placeSection: some View {
        Section {
            ForEach(places.places) { p in
                Button { editing = p } label: { PlaceCard(place: p) }
                    .buttonStyle(.plain)
                    .listRowInsets(EdgeInsets())
                    .swipeActions { Button("Remove", role: .destructive) { places.remove(p) } }
            }
            Button { picking = true } label: {
                HStack(spacing: 12) {
                    Image(systemName: "plus").font(.system(size: 17, weight: .semibold)).foregroundStyle(.white)
                        .frame(width: 40, height: 40).background(Circle().fill(look.accent.color))
                    VStack(alignment: .leading, spacing: 2) {
                        Text("Add location").font(.headline).foregroundStyle(.primary)
                        Text("Gym, office, home: pick from the places near you").font(.footnote).foregroundStyle(.secondary)
                    }
                    Spacer(minLength: 0)
                }
                .padding(.vertical, 4)
            }
            if !places.note.isEmpty { Text(places.note).font(.footnote).foregroundStyle(.secondary) }
            Text(places.status).font(.footnote).foregroundStyle(.secondary).id(places.auth)
        } header: { Text("Places") } footer: {
            Text("Pick from the places near you. Arriving and leaving go into your journal with the time, even with the app closed (location set to Always). They're kept on her PC too, so a reinstall brings them back.")
        }
    }

    private var healthSection: some View {
        Section {
            HStack {
                Label("Apple Health", systemImage: "heart.fill")
                Spacer()
                Button(health.connected ? "Send now" : "Connect") { Task { await health.connect() } }
            }
            if !health.note.isEmpty { Text(health.note).font(.footnote).foregroundStyle(.secondary) }
            Text(health.status).font(.footnote).foregroundStyle(.secondary)
            if HealthSync.entitled == false { Text(health.why).font(.footnote).foregroundStyle(Skin.c(.orange)) }
        } header: { Text("Health") } footer: {
            Text("Moo reads sleep, steps, walking distance, active energy, exercise, flights, resting heart rate, HRV, weight and workouts, and shows them on her Health tab. She never writes to Apple Health. To change what she reads: Settings › Health › Data Access & Devices › Kosmos.")
        }
    }

    private var permSection: some View {
        Section {
            row("Microphone", "mic.fill", perms.mic, perms.askMic)
            row("Camera", "camera.fill", perms.camera, perms.askCamera)
            row("Location", "location.fill", perms.location, perms.askLocation)
            row("Notifications", "bell.fill", perms.notify, perms.askNotify)
            row("Motion & fitness", "figure.walk", perms.motion, perms.askMotion)
            row("Background refresh", "arrow.clockwise", perms.refresh, perms.openSettings)
        } header: { Text("Permissions") } footer: {
            Text("Location: allow \"While using\" first, then tap again for \"Always\" so places work with the app closed. Anything denied opens Settings.")
        }
    }

    private func row(_ name: String, _ icon: String, _ g: Grant, _ ask: @escaping () -> Void) -> some View {
        HStack {
            Label(name, systemImage: icon)
            Spacer()
            if g == .yes {
                Text(g.rawValue).foregroundStyle(Skin.c(.green))
            } else {
                Button(g == .no ? "Settings" : (g == .part ? "Always…" : "Allow")) {
                    g == .no ? perms.openSettings() : ask()
                }
                .buttonStyle(.bordered)
            }
        }
    }
}

struct PlaceCard: View {
    let place: Places.Place

    var body: some View {
        let k = place.kindID, tint = Places.tint(k), r = CLLocationDistance(place.radius ?? 150)
        let label = Places.kinds.first(where: { $0.id == k })?.label ?? "Place"
        VStack(spacing: 0) {
            Map(initialPosition: .region(MKCoordinateRegion(center: place.coord, latitudinalMeters: r * 5, longitudinalMeters: r * 5)),
                interactionModes: []) {
                MapCircle(center: place.coord, radius: r).foregroundStyle(tint.opacity(0.18)).stroke(tint, lineWidth: 1.5)
                Annotation("", coordinate: place.coord) {
                    Image(systemName: Places.icon(k)).font(.system(size: 13, weight: .semibold)).foregroundStyle(.white)
                        .frame(width: 30, height: 30).background(Circle().fill(tint)).overlay(Circle().stroke(.white, lineWidth: 2))
                        .shadow(color: .black.opacity(0.2), radius: 3, y: 1)
                }
            }
            .mapStyle(.standard(pointsOfInterest: .excludingAll))
            .frame(height: 118)
            .allowsHitTesting(false)
            HStack(spacing: 10) {
                VStack(alignment: .leading, spacing: 2) {
                    Text(place.name).font(.headline).foregroundStyle(.primary).lineLimit(1)
                    Text("\(label) · arriving and leaving within \(Int(r)) m")
                        .font(.footnote).foregroundStyle(.secondary).lineLimit(1)
                }
                Spacer(minLength: 0)
                Image(systemName: "chevron.right").font(.footnote.weight(.semibold)).foregroundStyle(.tertiary)
            }
            .padding(.horizontal, 16).padding(.vertical, 11)
        }
        .contentShape(Rectangle())
        .accessibilityElement(children: .combine)
        .accessibilityLabel("\(place.name), \(label)")
        .accessibilityHint("Opens it to rename, change its kind, move or remove it")
    }
}
