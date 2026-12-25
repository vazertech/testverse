import Combine
import CoreLocation
import MapKit
import SwiftUI

@MainActor
final class Here: ObservableObject {
    static let shared = Here()
    struct Spot: Codable, Equatable {
        var lat: Double
        var lon: Double
        var area: String
        var at: Date
        var manual: Bool?
        var coord: CLLocationCoordinate2D { CLLocationCoordinate2D(latitude: lat, longitude: lon) }
        var location: CLLocation { CLLocation(latitude: lat, longitude: lon) }
    }
    @Published private(set) var spot: Spot? = UserDefaults.standard.data(forKey: "moo.here")
        .flatMap { try? JSONDecoder().decode(Spot.self, from: $0) }
    private var sub: AnyCancellable?
    private let geo = CLGeocoder()
    private var asking = false
    private var askedAt = Date.distantPast

    init() {
        sub = Places.shared.$here.compactMap { $0 }.sink { [weak self] l in
            Task { @MainActor in self?.take(l) }
        }
    }

    func refresh() {
        guard Date().timeIntervalSince(askedAt) > 60 else { return }
        askedAt = Date()
        Places.shared.once()
    }

    private func take(_ l: CLLocation) {
        guard l.horizontalAccuracy >= 0, l.horizontalAccuracy <= 300 else { return }
        if let s = spot {
            let d = s.location.distance(from: l)
            if s.manual == true && d < 400 { return }
            if d < 60 && !s.area.isEmpty && Date().timeIntervalSince(s.at) < 1800 { return }
        }
        guard !asking else { return }
        asking = true
        let old = spot
        geo.reverseGeocodeLocation(l) { marks, _ in
            Task { @MainActor in
                self.asking = false
                var area = marks?.first.map(Self.area) ?? ""
                if area.isEmpty, let o = old, o.location.distance(from: l) < 500 { area = o.area }
                self.set(Spot(lat: l.coordinate.latitude, lon: l.coordinate.longitude, area: area, at: Date(), manual: nil))
            }
        }
    }

    func pinned(_ c: CLLocationCoordinate2D, area: String, manual: Bool) {
        set(Spot(lat: c.latitude, lon: c.longitude, area: area, at: Date(), manual: manual ? true : nil))
    }

    private func set(_ s: Spot) {
        spot = s
        UserDefaults.standard.set(try? JSONEncoder().encode(s), forKey: "moo.here")
        TabState.shared.tellMoney()
    }

    static func area(_ p: CLPlacemark) -> String {
        var bits: [String] = []
        for s in [p.subLocality, p.locality ?? p.subAdministrativeArea] {
            if let s, !s.isEmpty, !bits.contains(s) { bits.append(s) }
        }
        if bits.isEmpty, let n = p.name { bits.append(n) }
        return bits.joined(separator: ", ")
    }

    static func address(_ p: CLPlacemark) -> String {
        var bits: [String] = []
        for s in [p.name, p.thoroughfare, p.subLocality, p.locality, p.administrativeArea, p.postalCode] {
            if let s, !s.isEmpty, !bits.contains(where: { $0.localizedCaseInsensitiveContains(s) }) { bits.append(s) }
        }
        return bits.joined(separator: ", ")
    }

    func place(at c: CLLocationCoordinate2D) -> Places.Place? {
        let l = CLLocation(latitude: c.latitude, longitude: c.longitude)
        return Places.shared.places
            .map { ($0, CLLocation(latitude: $0.lat, longitude: $0.lon).distance(from: l)) }
            .filter { $0.1 <= Double($0.0.radius ?? 150) }
            .min { $0.1 < $1.1 }?.0
    }

    var forPage: [String: Any] {
        let st = Places.shared.permission
        if st == "off" { return ["state": "off"] }
        guard let s = spot else { return ["state": st == "ask" ? "ask" : "wait"] }
        let p = place(at: s.coord)
        return ["state": "ok", "name": p?.name ?? "", "kind": p?.kindID ?? "", "area": s.area]
    }
}

struct HereSheet: View {
    @ObservedObject private var places = Places.shared
    @ObservedObject private var look = Look.shared
    @Environment(\.dismiss) private var dismiss
    @State private var pin: CLLocationCoordinate2D?
    @State private var cam: MapCameraPosition = .automatic
    @State private var address = ""
    @State private var area = ""
    @State private var name = ""
    @State private var kind = "other"
    @State private var placeID: String?
    @State private var manual = false
    @State private var changed = false
    @State private var started = false
    @State private var geo = CLGeocoder()

    private var saved: Places.Place? { placeID.flatMap { id in places.places.first { $0.id == id } } }
    private var typed: String { name.trimmingCharacters(in: .whitespacesAndNewlines) }
    private var renamed: Bool {
        guard !typed.isEmpty else { return false }
        guard let p = saved else { return true }
        return typed != p.name || kind != p.kindID || manual
    }
    private var canSave: Bool { pin != nil && (changed || renamed) }

    var body: some View {
        NavigationStack {
            ToolPage(title: "Where you are") {
                VStack(alignment: .leading, spacing: PageKit.gap) {
                    mapCard
                    nameCard
                    if places.blocked || !places.note.isEmpty { noteLine }
                }
            }
            .toolbar {
                ToolbarItem(placement: .topBarLeading) { Button("Cancel") { dismiss() } }
                ToolbarItem(placement: .topBarTrailing) {
                    Button("Save") { save() }.fontWeight(.semibold).disabled(!canSave)
                }
            }
        }
        .tint(look.accent.color)
        .onAppear(perform: start)
        .onDisappear { places.stopLocating() }
    }

    private var mapCard: some View {
        VStack(alignment: .leading, spacing: 14) {
            MapReader { proxy in
                Map(position: $cam, interactionModes: [.pan, .zoom]) {
                    UserAnnotation()
                    if let pin {
                        Annotation("", coordinate: pin, anchor: .bottom) {
                            Image(systemName: "mappin.circle.fill")
                                .font(.system(size: 34, weight: .semibold))
                                .symbolRenderingMode(.palette)
                                .foregroundStyle(.white, Places.tint(saved?.kindID ?? kind))
                                .shadow(color: .black.opacity(0.18), radius: 4, y: 2)
                        }
                    }
                }
                .onTapGesture { pt in
                    if let c = proxy.convert(pt, from: .local) { movePin(c) }
                }
            }
            .frame(height: 280)
            .clipShape(RoundedRectangle(cornerRadius: Skin.r(20), style: .continuous))

            HStack(alignment: .center, spacing: 12) {
                Image(systemName: Places.icon(saved?.kindID ?? (typed.isEmpty ? "here" : kind)))
                    .font(.system(size: 16, weight: .semibold))
                    .foregroundStyle(.white)
                    .frame(width: 40, height: 40)
                    .background(Circle().fill(saved.map { Places.tint($0.kindID) } ?? Color.primary))
                VStack(alignment: .leading, spacing: 3) {
                    Text(saved?.name ?? (area.isEmpty ? "Here" : area))
                        .font(.system(size: 17, weight: .semibold))
                        .lineLimit(1)
                    Text(address.isEmpty ? (pin == nil ? "Finding where you are…" : "Finding the address…") : address)
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                        .lineLimit(2)
                        .fixedSize(horizontal: false, vertical: true)
                }
                Spacer(minLength: 0)
                Button(action: backToFix) {
                    Image(systemName: manual ? "location" : "location.fill")
                        .font(.system(size: 15, weight: .semibold))
                        .frame(width: 38, height: 38)
                        .background(Circle().fill(Paper.page))
                }
                .buttonStyle(.plain)
                .accessibilityLabel("Back to where the phone says you are")
            }
            Text(manual ? "Your pin. It stays until you're 400 m from it." : "Wrong spot? Tap the map where you are.")
                .font(.footnote)
                .foregroundStyle(.secondary)
        }
        .padding(14)
        .background(RoundedRectangle(cornerRadius: Skin.r(26), style: .continuous).fill(MoneyLook.soft))
    }

    private var nameCard: some View {
        VStack(alignment: .leading, spacing: 14) {
            Text(saved == nil ? "Name this place" : "This place")
                .font(.system(size: 20, weight: .semibold))
            TextField("Home, Office, Mom's place…", text: $name)
                .font(.system(size: 17))
                .submitLabel(.done)
                .onSubmit { if canSave { save() } }
                .padding(.horizontal, 14)
                .frame(height: 50)
                .background(RoundedRectangle(cornerRadius: Skin.r(14), style: .continuous).fill(Paper.page))
            HStack(spacing: 8) {
                ForEach(Places.kinds) { k in
                    FilterPill(title: k.label, on: kind == k.id) { kind = k.id }
                }
            }
            Text(saved == nil
                 ? "Optional. A name keeps it with your places: her PC has it too, and getting here goes in your journal."
                 : "Renaming changes it everywhere: your places, the journal lines and the You page.")
                .font(.footnote)
                .foregroundStyle(.secondary)
                .fixedSize(horizontal: false, vertical: true)
        }
        .padding(16)
        .background(RoundedRectangle(cornerRadius: Skin.r(26), style: .continuous).fill(MoneyLook.soft))
    }

    private var noteLine: some View {
        VStack(alignment: .leading, spacing: 10) {
            if !places.note.isEmpty {
                Text(places.note).font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            if places.blocked {
                Button {
                    if let u = URL(string: UIApplication.openSettingsURLString) { UIApplication.shared.open(u) }
                } label: { Label("Open Settings", systemImage: "gear") }
            }
        }
        .padding(.horizontal, 4)
    }

    private func start() {
        guard !started else { return }
        started = true
        let shown = Here.shared.spot
        if let s = shown {
            manual = s.manual == true
            area = s.area
            use(s.coord, fly: true)
        }
        places.locate { l in
            if manual, let s = shown, s.location.distance(from: l) < 400 { return }
            if manual && changed { return }
            manual = false
            changed = shown.map { $0.location.distance(from: l) > 30 || $0.manual == true } ?? true
            use(l.coordinate, fly: true)
        }
    }

    private func movePin(_ c: CLLocationCoordinate2D) {
        manual = true
        changed = true
        use(c, fly: false)
    }

    private func backToFix() {
        guard let l = places.here else { places.locate(); return }
        manual = false
        changed = Here.shared.spot.map { $0.manual == true || $0.location.distance(from: l) > 30 } ?? true
        use(l.coordinate, fly: true)
    }

    private func use(_ c: CLLocationCoordinate2D, fly: Bool) {
        pin = c
        if fly {
            withAnimation(.easeInOut(duration: 0.35)) {
                cam = .region(MKCoordinateRegion(center: c, latitudinalMeters: 450, longitudinalMeters: 450))
            }
        }
        let p = Here.shared.place(at: c)
        if p?.id != placeID {
            if let p { name = p.name; kind = p.kindID }
            else if placeID != nil { name = ""; kind = "other" }
            placeID = p?.id
        }
        geo.cancelGeocode()
        geo.reverseGeocodeLocation(CLLocation(latitude: c.latitude, longitude: c.longitude)) { marks, _ in
            Task { @MainActor in
                guard let m = marks?.first else { return }
                address = Here.address(m)
                area = Here.area(m)
            }
        }
    }

    private func save() {
        guard let c = pin else { return }
        if renamed {
            if var p = saved {
                p.name = typed
                p.kind = kind
                if manual { p.lat = c.latitude; p.lon = c.longitude }
                places.update(p)
            } else {
                places.add(typed, kind: kind, at: c)
            }
        }
        Here.shared.pinned(c, area: area, manual: manual)
        UINotificationFeedbackGenerator().notificationOccurred(.success)
        dismiss()
    }
}
