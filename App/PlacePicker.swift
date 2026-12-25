import CoreLocation
import MapKit
import SwiftUI

struct PlacePicker: View {
    @ObservedObject private var places = Places.shared
    @Environment(\.dismiss) private var dismiss
    @State private var query = ""
    @State private var nearby: [Spot] = []
    @State private var looking = false
    @State private var picked: Spot?
    @State private var lookNote: String?
    @State private var lookedAt: CLLocation?

    struct Spot: Identifiable, Hashable {
        let id: String
        let name: String
        let detail: String
        let lat: Double
        let lon: Double
        let kind: String
        var coord: CLLocationCoordinate2D { CLLocationCoordinate2D(latitude: lat, longitude: lon) }
    }

    var body: some View {
        NavigationStack {
            List {
                if places.blocked {
                    Section {
                        Button {
                            if let u = URL(string: UIApplication.openSettingsURLString) { UIApplication.shared.open(u) }
                        } label: { Label("Open Settings", systemImage: "gear") }
                    }
                }
                Section {
                    Button { useHere() } label: {
                        VStack(spacing: 0) {
                            ZStack {
                                if let h = places.here {
                                    Map(position: .constant(.region(MKCoordinateRegion(center: h.coordinate, latitudinalMeters: 600, longitudinalMeters: 600))),
                                        interactionModes: []) {
                                        MapCircle(center: h.coordinate, radius: max(h.horizontalAccuracy, 15))
                                            .foregroundStyle(Skin.c(.blue).opacity(0.15)).stroke(Skin.c(.blue).opacity(0.5), lineWidth: 1)
                                        Annotation("", coordinate: h.coordinate) {
                                            Circle().fill(Skin.c(.blue)).frame(width: 16, height: 16)
                                                .overlay(Circle().stroke(.white, lineWidth: 3)).shadow(color: .black.opacity(0.25), radius: 3)
                                        }
                                    }
                                    .mapStyle(.standard(pointsOfInterest: .excludingAll))
                                } else {
                                    Rectangle().fill(Color(uiColor: .tertiarySystemFill))
                                    Image(systemName: places.blocked ? "location.slash" : "location.magnifyingglass")
                                        .font(.system(size: 30)).foregroundStyle(.secondary)
                                }
                            }
                            .frame(height: 150)
                            .allowsHitTesting(false)
                            HStack(spacing: 12) {
                                Image(systemName: "location.fill").font(.system(size: 15, weight: .semibold)).foregroundStyle(.white)
                                    .frame(width: 34, height: 34).background(Circle().fill(Skin.c(.blue)))
                                VStack(alignment: .leading, spacing: 1) {
                                    Text("Where I am now").font(.headline).foregroundStyle(.primary)
                                    Text(hereNote).font(.footnote).foregroundStyle(.secondary)
                                }
                                Spacer(minLength: 0)
                            }
                            .padding(.horizontal, 16).padding(.vertical, 11)
                        }
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .listRowInsets(EdgeInsets())
                } footer: {
                    if !places.note.isEmpty { Text(places.note) }
                }
                Section(query.isEmpty ? "Nearby" : "Results") {
                    if looking && nearby.isEmpty { ProgressView() }
                    if !looking && nearby.isEmpty {
                        Text(lookNote ?? (places.here == nil ? "Finding where you are…" : "Nothing found. Try a search."))
                            .foregroundStyle(.secondary)
                    }
                    ForEach(nearby) { s in
                        Button { picked = s } label: {
                            HStack(spacing: 12) {
                                Image(systemName: Places.icon(s.kind)).font(.system(size: 14, weight: .semibold))
                                    .foregroundStyle(Places.tint(s.kind))
                                    .frame(width: 34, height: 34).background(Circle().fill(Places.tint(s.kind).opacity(0.15)))
                                VStack(alignment: .leading, spacing: 1) {
                                    Text(s.name).foregroundStyle(.primary).lineLimit(1)
                                    Text(s.detail).font(.footnote).foregroundStyle(.secondary).lineLimit(1)
                                }
                            }
                        }
                    }
                }
            }
            .paperList()
            .searchable(text: $query, prompt: "Search places")
            .navigationTitle("Add location").v2Bar()
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } } }
            .navigationDestination(item: $picked) { s in
                PlaceForm(new: s) { dismiss() }
            }
            .task { places.locate() }
            .onDisappear { places.stopLocating() }
            .onChange(of: places.here) { _, h in
                guard query.isEmpty, let h, lookedAt.map({ h.distance(from: $0) > 50 }) ?? true else { return }
                Task { await look() }
            }
            .task(id: query) {
                try? await Task.sleep(nanoseconds: 400_000_000)
                if !Task.isCancelled { await look() }
            }
        }
    }

    private var hereNote: String {
        if places.blocked { return "Location is off for Kosmos" }
        guard let l = places.here else { return "Finding you…" }
        return "Within \(Int(l.horizontalAccuracy)) m"
    }

    private func useHere() {
        places.locate { l in
            picked = Spot(id: "here", name: "", detail: "", lat: l.coordinate.latitude, lon: l.coordinate.longitude,
                          kind: "other")
        }
    }

    private func look() async {
        guard let here = places.here, !looking else { return }
        if query.trimmingCharacters(in: .whitespaces).isEmpty { lookedAt = here }
        looking = true
        defer { looking = false }
        let items: [MKMapItem]
        do {
            if query.trimmingCharacters(in: .whitespaces).isEmpty {
                let r = MKLocalPointsOfInterestRequest(center: here.coordinate, radius: 1500)
                items = try await MKLocalSearch(request: r).start().mapItems
            } else {
                let r = MKLocalSearch.Request()
                r.naturalLanguageQuery = query
                r.region = MKCoordinateRegion(center: here.coordinate, latitudinalMeters: 20000, longitudinalMeters: 20000)
                items = try await MKLocalSearch(request: r).start().mapItems
            }
            lookNote = nil
        } catch {
            if nearby.isEmpty { lookNote = "Apple Maps didn't answer (\(error.localizedDescription)). Where I am now still works." }
            return
        }
        nearby = items.prefix(40).map { m in
            let c = m.placemark.coordinate
            let far = here.distance(from: CLLocation(latitude: c.latitude, longitude: c.longitude))
            let gym = m.pointOfInterestCategory == .fitnessCenter
                || (m.name ?? "").range(of: "gym|fitness", options: [.regularExpression, .caseInsensitive]) != nil
            let away = far < 1000 ? "\(Int(far)) m" : String(format: "%.1f km", far / 1000)
            let street = [m.placemark.subThoroughfare, m.placemark.thoroughfare].compactMap { $0 }.joined(separator: " ")
            return Spot(id: "\(c.latitude),\(c.longitude),\(m.name ?? "")", name: m.name ?? "Place",
                        detail: street.isEmpty ? away : away + " · " + street,
                        lat: c.latitude, lon: c.longitude, kind: gym ? "gym" : "other")
        }
        .sorted { a, b in
            here.distance(from: CLLocation(latitude: a.lat, longitude: a.lon))
                < here.distance(from: CLLocation(latitude: b.lat, longitude: b.lon))
        }
    }
}

struct PlaceForm: View {
    @ObservedObject private var places = Places.shared
    @Environment(\.dismiss) private var dismiss
    private let spot: PlacePicker.Spot?
    private let saved: Places.Place?
    private let done: () -> Void
    @State private var name: String
    @State private var kind: String

    init(new s: PlacePicker.Spot, done: @escaping () -> Void) {
        spot = s
        saved = nil
        self.done = done
        _name = State(initialValue: s.kind == "gym" && s.name.isEmpty ? "Gym" : s.name)
        _kind = State(initialValue: s.kind)
    }

    init(place p: Places.Place) {
        spot = nil
        saved = p
        done = {}
        _name = State(initialValue: p.name)
        _kind = State(initialValue: p.kind ?? (p.isGym ? "gym" : "other"))
    }

    var body: some View {
        Form {
            Section {
                TextField("Name", text: $name)
                Picker("Kind", selection: $kind) {
                    ForEach(Places.kinds) { k in Text(k.label).tag(k.id) }
                }
                .pickerStyle(.segmented)
                .onChange(of: kind) { old, k in
                    let label = Places.kinds.first { $0.id == k }?.label ?? ""
                    if name.isEmpty || Places.kinds.contains(where: { $0.label == name }) { name = k == "other" ? name : label }
                }
            } footer: {
                Text(kind == "gym" ? "Arriving opens the Gym view; the notification's tap gets you in."
                     : "Arriving and leaving go into your journal with the time.")
            }
            if let p = saved {
                Section {
                    Button("Move it to where I am now") {
                        places.locate { l in
                            var q = p
                            q.lat = l.coordinate.latitude
                            q.lon = l.coordinate.longitude
                            places.update(q)
                        }
                    }
                    Button("Remove", role: .destructive) { places.remove(p); dismiss() }
                }
                if !places.note.isEmpty { Text(places.note).font(.footnote).foregroundStyle(.secondary) }
            }
        }
        .paperList()
        .onDisappear { if saved != nil { places.stopLocating() } }
        .navigationTitle(saved == nil ? "Name this place" : "Edit place").v2Bar()
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .confirmationAction) {
                Button("Save") { save() }.disabled(name.trimmingCharacters(in: .whitespaces).isEmpty)
            }
        }
    }

    private func save() {
        let n = name.trimmingCharacters(in: .whitespaces)
        if let s = spot {
            places.add(n, kind: kind, at: s.coord)
            done()
        } else if var p = saved {
            p.name = n
            p.kind = kind
            places.update(p)
            dismiss()
        }
    }
}
