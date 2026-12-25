import CoreLocation
import Foundation
import SwiftUI

struct StayVisit: Codable, Hashable {
    var from: Date
    var to: Date?
    var lat: Double
    var lon: Double
    var area = ""
    var spot = ""
    var coord: CLLocationCoordinate2D { CLLocationCoordinate2D(latitude: lat, longitude: lon) }
}

struct DayHour: Hashable {
    let hour: Int
    let kind: String
    let label: String
    let near: String
    let minutes: Double
    let work: Double
}

struct DayBlock: Identifiable, Hashable {
    let start: Int
    let end: Int
    let kind: String
    let label: String
    let near: String
    let named: Bool
    var id: Int { start }
    var range: String { String(format: "%02d:00–%02d:00", start, end) }
}

@MainActor
final class DayLog: ObservableObject {
    static let shared = DayLog()
    @Published private(set) var visits: [StayVisit] = DayLog.read("moo.day.visits") ?? []
    @Published private(set) var names: [String: String] = DayLog.read("moo.day.names") ?? [:]
    private let geo = CLGeocoder()

    private static func read<T: Decodable>(_ key: String) -> T? {
        UserDefaults.standard.data(forKey: key).flatMap { try? JSONDecoder().decode(T.self, from: $0) }
    }
    private func save() {
        UserDefaults.standard.set(try? JSONEncoder().encode(visits), forKey: "moo.day.visits")
        UserDefaults.standard.set(try? JSONEncoder().encode(names), forKey: "moo.day.names")
    }

    static let dayF: DateFormatter = {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd"
        return f
    }()

    func add(arrived: Date, left: Date, at c: CLLocationCoordinate2D) {
        let to: Date? = left == .distantFuture ? nil : left
        let from = arrived == .distantPast ? (to ?? Date()).addingTimeInterval(-3600) : arrived
        let here = CLLocation(latitude: c.latitude, longitude: c.longitude)
        if let i = visits.firstIndex(where: { abs($0.from.timeIntervalSince(from)) < 300
            && CLLocation(latitude: $0.lat, longitude: $0.lon).distance(from: here) < 400 }) {
            if to != nil { visits[i].to = to }
        } else {
            for i in visits.indices where visits[i].to == nil && visits[i].from < from { visits[i].to = from }
            visits.append(StayVisit(from: from, to: to, lat: c.latitude, lon: c.longitude))
        }
        let cut = Date().addingTimeInterval(-45 * 86400)
        visits.removeAll { ($0.to ?? Date()) < cut }
        visits.sort { $0.from < $1.from }
        save()
        if let v = visits.last(where: { $0.from == from }), v.area.isEmpty { place(v) }
    }

    private func place(_ v: StayVisit) {
        Task {
            guard let p = try? await geo.reverseGeocodeLocation(CLLocation(latitude: v.lat, longitude: v.lon)).first else { return }
            guard let i = visits.firstIndex(where: { $0.from == v.from }) else { return }
            visits[i].area = p.locality ?? p.subAdministrativeArea ?? p.administrativeArea ?? ""
            visits[i].spot = p.subLocality ?? p.name ?? ""
            save()
        }
    }

    func rename(_ day: String, _ b: DayBlock, _ text: String) {
        let t = text.trimmingCharacters(in: .whitespacesAndNewlines)
        for h in b.start..<b.end { names["\(day)|\(h)"] = t.isEmpty ? nil : t }
        if names.count > 2000 {
            let cut = Self.dayF.string(from: Date().addingTimeInterval(-60 * 86400))
            names = names.filter { $0.key >= cut }
        }
        save()
    }

    func hours(day: String, pc: Today?, laptops: [Today]) -> [DayHour] {
        guard let d0 = Self.dayF.date(from: day) else { return [] }
        let cal = Calendar.current, now = Date()
        let places = Places.shared.places
        let home = places.first { $0.kindID == "home" }
        let known = visits.contains { $0.from < d0.addingTimeInterval(86400) && ($0.to ?? now) > d0 }
        var out: [DayHour] = []
        for h in 0..<24 {
            guard let a = cal.date(byAdding: .hour, value: h, to: d0), a < now else { break }
            let b = min(a.addingTimeInterval(3600), now)
            let len = b.timeIntervalSince(a) / 60
            let pcMin = (pc?.hours?.first { $0.hour == h }?.active ?? 0) / 60
            let lapMin = (laptops.compactMap { $0.hours?.first { $0.hour == h }?.active }.max() ?? 0) / 60
            var best: StayVisit?
            var most = 0.0
            for v in visits {
                let o = min(b, v.to ?? now).timeIntervalSince(max(a, v.from))
                if o > most { most = o; best = v }
            }
            let stay = most >= len * 30 ? best : nil
            let saved = stay.flatMap { v in
                places.first { CLLocation(latitude: v.lat, longitude: v.lon)
                    .distance(from: CLLocation(latitude: $0.lat, longitude: $0.lon)) <= Double($0.radius ?? 150) + 200 }
            }
            let keys = max(pcMin, lapMin)
            var kind = "unknown", label = "Not known", near = stay?.spot ?? ""
            var work = min(len, keys)
            if let p = saved {
                switch p.kindID {
                case "home":
                    (kind, label) = keys >= 20 ? ("work", "Work") : h < 7 ? ("night", "Night") : ("home", "Break")
                case "office":
                    (kind, label) = ("work", p.name)
                    work = len
                default:
                    (kind, label) = ("place", p.name)
                }
                near = p.name
            } else if let v = stay {
                let long = (v.to ?? now).timeIntervalSince(v.from) >= 3600
                let far = home.map { v.coord.meters(to: $0.coord) > 20_000 } ?? false
                if !long { (kind, label) = ("out", "Out") }
                else if far { (kind, label) = ("place", v.area.isEmpty ? "Away" : v.area) }
                else { (kind, label) = ("leisure", "Leisure") }
                if keys >= 20 { (kind, label) = ("work", "Work") }
            } else if known {
                (kind, label) = keys >= 20 ? ("work", "Work") : ("out", "On the way")
            } else if keys >= 20 {
                (kind, label) = ("work", "Work")
            } else if h < 7 {
                (kind, label) = ("night", "Night")
            }
            if let n = names["\(day)|\(h)"] { label = n }
            out.append(DayHour(hour: h, kind: kind, label: label, near: near, minutes: len, work: work))
        }
        return out
    }

    static func blocks(_ hours: [DayHour], day: String, names: [String: String]) -> [DayBlock] {
        var out: [DayBlock] = []
        for h in hours {
            let named = names["\(day)|\(h.hour)"] != nil
            if let l = out.last, l.label == h.label, l.kind == h.kind, l.end == h.hour {
                out[out.count - 1] = DayBlock(start: l.start, end: h.hour + 1, kind: l.kind, label: l.label, near: l.near, named: l.named)
            } else {
                out.append(DayBlock(start: h.hour, end: h.hour + 1, kind: h.kind, label: h.label, near: h.near, named: named))
            }
        }
        return out
    }

    static func totals(_ hours: [DayHour]) -> (work: Double, rest: Double, out: Double) {
        var w = 0.0, r = 0.0, o = 0.0
        for h in hours {
            w += h.work
            switch h.kind {
            case "home": r += h.minutes
            case "leisure", "place", "out": o += h.minutes
            default: break
            }
        }
        return (w, r, o)
    }

    static func tint(_ kind: String) -> Color {
        if Skin.v2 {
            switch kind {
            case "work": return Skin.ink
            case "home": return Color(uiColor: .systemGray2)
            case "leisure", "place", "out": return Skin.act
            case "night": return Color.gray.opacity(0.34)
            default: return Color.gray.opacity(0.18)
            }
        }
        switch kind {
        case "work": return .blue
        case "home": return .green
        case "leisure": return .orange
        case "place": return .purple
        case "out": return .teal
        case "night": return .indigo.opacity(0.55)
        default: return Color.gray.opacity(0.22)
        }
    }

    static func icon(_ kind: String) -> String {
        switch kind {
        case "work": return "briefcase.fill"
        case "home": return "cup.and.saucer.fill"
        case "leisure": return "figure.walk"
        case "place": return "mappin.circle.fill"
        case "out": return "car.fill"
        case "night": return "moon.fill"
        default: return "questionmark.circle"
        }
    }

    static func span(_ minutes: Double) -> String { Today.span(minutes * 60) }
}

private extension CLLocationCoordinate2D {
    func meters(to c: CLLocationCoordinate2D) -> CLLocationDistance {
        CLLocation(latitude: latitude, longitude: longitude).distance(from: CLLocation(latitude: c.latitude, longitude: c.longitude))
    }
}

struct DayBar: View {
    let blocks: [DayBlock]
    var height: CGFloat = 14

    var body: some View {
        GeometryReader { g in
            let w = g.size.width / 24
            ZStack(alignment: .leading) {
                Rectangle().fill(Color.gray.opacity(0.10))
                ForEach(blocks) { b in
                    Rectangle().fill(DayLog.tint(b.kind))
                        .frame(width: max(1, w * CGFloat(b.end - b.start) - 1.5))
                        .offset(x: w * CGFloat(b.start))
                }
            }
            .clipShape(RoundedRectangle(cornerRadius: height / 2.6, style: .continuous))
        }
        .frame(height: height)
    }
}

struct DayTicks: View {
    var body: some View {
        HStack {
            ForEach(["0", "6", "12", "18", "24"], id: \.self) { t in
                Text(t).font(.caption2).foregroundStyle(.secondary)
                if t != "24" { Spacer() }
            }
        }
    }
}

struct DayCard: View {
    let day: String
    let pc: Today?
    let laptops: [Today]
    @ObservedObject private var log = DayLog.shared

    var body: some View {
        let hours = log.hours(day: day, pc: pc, laptops: laptops)
        let t = DayLog.totals(hours)
        NavigationLink {
            DayReport(day: day, pc: pc, laptops: laptops)
        } label: {
            VStack(alignment: .leading, spacing: 0) {
                HealthHead(title: "Your day", icon: "clock.fill", tint: Skin.c(.purple), opens: true)
                DayBar(blocks: DayLog.blocks(hours, day: day, names: log.names)).padding(.top, 16)
                HStack(spacing: 0) {
                    total("Work", t.work, Skin.c(.blue))
                    total("Break", t.rest, Skin.v2 ? DayLog.tint("home") : .green)
                    total("Out", t.out, Skin.c(.orange))
                }
                .padding(.top, 14)
            }
            .healthCard()
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }

    private func total(_ name: String, _ minutes: Double, _ tint: Color) -> some View {
        VStack(alignment: .leading, spacing: 3) {
            HStack(spacing: 5) {
                Circle().fill(tint).frame(width: 7, height: 7)
                Text(name).font(.footnote).foregroundStyle(.secondary)
            }
            Text(DayLog.span(minutes)).font(.system(size: 17, weight: .semibold)).monospacedDigit().lineLimit(1)
                .minimumScaleFactor(0.7)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .accessibilityElement(children: .combine)
    }
}

struct DayReport: View {
    let day: String
    let pc: Today?
    let laptops: [Today]
    @ObservedObject private var log = DayLog.shared
    @State private var editing: DayBlock?
    @State private var text = ""

    var body: some View {
        let hours = log.hours(day: day, pc: pc, laptops: laptops)
        let blocks = DayLog.blocks(hours, day: day, names: log.names)
        let t = DayLog.totals(hours)
        ScrollView {
            VStack(alignment: .leading, spacing: PageKit.gap) {
                PageSection("The split", icon: "chart.bar.xaxis", note: title, rule: false) {
                    VStack(alignment: .leading, spacing: 8) {
                        DayBar(blocks: blocks, height: 24)
                        DayTicks()
                    }
                    .miniCard()
                    HStack(spacing: 10) {
                        MiniStat(label: "Work", value: DayLog.span(t.work), icon: "briefcase", tint: Skin.c(.blue))
                        MiniStat(label: "Break", value: DayLog.span(t.rest), icon: "cup.and.saucer", tint: Skin.v2 ? DayLog.tint("home") : .green)
                        MiniStat(label: "Out", value: DayLog.span(t.out), icon: "figure.walk", tint: Skin.c(.orange))
                    }
                }
                PageSection("Stretches", icon: "list.bullet", note: "Tap one to name it") {
                    if blocks.isEmpty {
                        Text("Nothing yet today.").font(.subheadline).foregroundStyle(.secondary).miniCard()
                    } else {
                        VStack(spacing: 0) {
                            ForEach(blocks.reversed()) { b in
                                row(b)
                                if b.id != blocks.first?.id { Divider().padding(.leading, 54) }
                            }
                        }
                        .miniCard(0)
                    }
                }
                workSection(hours)
                healthSection
            }
            .padding(.horizontal, 16)
            .padding(.bottom, 24)
        }
        .background(Paper.page)
        .navigationTitle("Your day").v2Bar()
        .navigationBarTitleDisplayMode(.inline)
        .toolbar(.visible, for: .navigationBar)
        .alert("Name these hours", isPresented: Binding(get: { editing != nil }, set: { if !$0 { editing = nil } })) {
            TextField("What it was", text: $text)
            Button("Save") { if let b = editing { log.rename(day, b, text) } }
            if editing?.named == true {
                Button("Back to the phone's", role: .destructive) { if let b = editing { log.rename(day, b, "") } }
            }
            Button("Cancel", role: .cancel) {}
        } message: {
            if let b = editing { Text(b.range + (b.near.isEmpty ? "" : " · near " + b.near)) }
        }
    }

    private var title: String {
        guard let d = DayLog.dayF.date(from: day) else { return day }
        return Calendar.current.isDateInToday(d) ? "Today" : d.formatted(.dateTime.weekday(.abbreviated).day().month(.abbreviated))
    }

    private func row(_ b: DayBlock) -> some View {
        Button {
            text = b.label
            editing = b
        } label: {
            HStack(spacing: 12) {
                Image(systemName: DayLog.icon(b.kind))
                    .font(.system(size: 14, weight: .semibold))
                    .foregroundStyle(b.kind == "unknown" ? Color.secondary : Skin.v2 && b.kind == "work" ? Skin.page : Color.white)
                    .frame(width: 30, height: 30)
                    .background(Circle().fill(b.kind == "unknown" ? Color.gray.opacity(0.15) : DayLog.tint(b.kind)))
                VStack(alignment: .leading, spacing: 2) {
                    Text(b.label).font(.body.weight(.semibold)).lineLimit(1)
                    Text(b.range + (b.near.isEmpty || b.near == b.label ? "" : " · " + b.near))
                        .font(.footnote).foregroundStyle(.secondary).lineLimit(1)
                }
                Spacer(minLength: 8)
                Text("\(b.end - b.start) h").font(.footnote.weight(.semibold)).foregroundStyle(.secondary)
            }
            .padding(.horizontal, 12)
            .padding(.vertical, 10)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }

    private func workSection(_ hours: [DayHour]) -> some View {
        let office = hours.filter { $0.kind == "work" && $0.label != "Work" }.reduce(0) { $0 + $1.minutes }
        let lap = laptops.map(\.active).max() ?? 0
        return PageSection("Work", icon: "briefcase", note: "Each hour counted once") {
            HStack(spacing: 10) {
                MiniStat(label: "Her PC", value: Today.span(pc?.active ?? 0), icon: "desktopcomputer", tint: Skin.c(.blue))
                MiniStat(label: "Laptop", value: Today.span(lap), icon: "laptopcomputer", tint: Skin.c(.blue))
                MiniStat(label: "Office", value: DayLog.span(office), icon: "building.2", tint: Skin.c(.blue))
            }
            if let s = pc?.busySpans, !s.isEmpty {
                Text("Busy on her PC: " + s).font(.footnote).foregroundStyle(.secondary).padding(.horizontal, 4)
            }
        }
    }

    @ViewBuilder private var healthSection: some View {
        let list = (UserDefaults.standard.data(forKey: "moo.health.days"))
            .flatMap { try? JSONSerialization.jsonObject(with: $0) as? [[String: Any]] } ?? []
        let d = list.first { $0["day"] as? String == day } ?? [:]
        let sleep = d["sleep"] as? [String: Any]
        let steps = (d["steps"] as? NSNumber)?.intValue
        let gyms = (d["workouts"] as? [Any])?.count ?? 0
        PageSection("Health", icon: "heart", note: d.isEmpty ? "Not read for this day" : nil) {
            HStack(spacing: 10) {
                MiniStat(label: "Sleep", value: (sleep?["asleep_h"] as? NSNumber).map { Today.span($0.doubleValue * 3600) } ?? "–",
                         icon: "bed.double", tint: Skin.c(.indigo),
                         sub: [sleep?["bed"] as? String, sleep?["wake"] as? String].compactMap { $0 }.joined(separator: "–"))
                MiniStat(label: "Steps", value: steps.map { $0.formatted() } ?? "–", icon: "figure.walk", tint: Skin.c(.green))
                MiniStat(label: "Workouts", value: gyms > 0 ? "\(gyms)" : "–", icon: "dumbbell", tint: Skin.c(.orange))
            }
        }
    }
}
