import AVFoundation
import CoreLocation
import MapKit
import SwiftUI
import UIKit

extension ToolNet {
    static func cached(_ key: String) -> Got? {
        let d = UserDefaults.standard
        guard let data = d.data(forKey: "tools.cache.\(key)"), let v = try? JSONSerialization.jsonObject(with: data) else { return nil }
        let at = d.double(forKey: "tools.cache.\(key).at")
        return Got(json: J(v), fresh: false, at: at > 0 ? Date(timeIntervalSince1970: at) : nil)
    }

    static func forget(_ key: String) {
        let d = UserDefaults.standard
        d.removeObject(forKey: "tools.cache.\(key)")
        d.removeObject(forKey: "tools.cache.\(key).at")
    }

    static func q(_ s: String) -> String {
        var ok = CharacterSet.urlQueryAllowed
        ok.remove(charactersIn: "&=+?#/")
        return s.addingPercentEncoding(withAllowedCharacters: ok) ?? s
    }
}

extension MapsLink {
    @MainActor
    static func googleQuery(_ text: String) {
        let e = ToolNet.q(text)
        if let app = URL(string: "comgooglemaps://?q=\(e)"), UIApplication.shared.canOpenURL(app) {
            UIApplication.shared.open(app)
        } else if let web = URL(string: "https://www.google.com/maps/search/?api=1&query=\(e)") {
            UIApplication.shared.open(web)
        }
    }
}

struct ToolStat: View {
    let name: String
    let value: String

    var body: some View {
        VStack(alignment: .leading, spacing: 3) {
            Text(name).font(.system(size: 11, weight: .semibold)).monospacedDigit().foregroundStyle(.secondary)
            Text(value).font(.subheadline.weight(.semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.7)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

struct ToolCopyRow: View {
    let name: String
    let value: String
    @State private var copied = false

    var body: some View {
        Button {
            UIPasteboard.general.string = value
            Haptic.tap()
            copied = true
            Task {
                try? await Task.sleep(nanoseconds: 1_500_000_000)
                copied = false
            }
        } label: {
            HStack {
                VStack(alignment: .leading, spacing: 2) {
                    Text(name).font(.caption.weight(.semibold)).foregroundStyle(.secondary)
                    Text(value).font(.body.monospacedDigit()).foregroundStyle(.primary).multilineTextAlignment(.leading)
                }
                Spacer()
                Image(systemName: copied ? "checkmark" : "doc.on.doc").foregroundStyle(Look.shared.accent.color)
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

struct RangeDots: View {
    let lo: Double
    let hi: Double
    let from: Double
    let to: Double
    var count = 14

    var body: some View {
        let acc = Look.shared.accent.color
        let span = max(0.001, hi - lo)
        let a = Int(((from - lo) / span * Double(count - 1)).rounded())
        let b = Int(((to - lo) / span * Double(count - 1)).rounded())
        Canvas { ctx, size in
            let step = size.width / CGFloat(count)
            let d = min(size.height, step * 0.7)
            for i in 0..<count {
                let x = step * (CGFloat(i) + 0.5)
                let r = CGRect(x: x - d / 2, y: (size.height - d) / 2, width: d, height: d)
                ctx.fill(Path(ellipseIn: r), with: .color(i >= a && i <= b ? acc : Color.primary.opacity(0.1)))
            }
        }
        .accessibilityHidden(true)
    }
}

struct Sparkline: View {
    let values: [Double]

    var body: some View {
        let acc = Look.shared.accent.color
        Canvas { ctx, size in
            guard values.count > 1, let lo = values.min(), let hi = values.max() else { return }
            let span = max(hi - lo, 0.0001)
            let pad: CGFloat = 5
            let n = values.count
            func pt(_ i: Int) -> CGPoint {
                CGPoint(x: pad + (size.width - 2 * pad) * CGFloat(i) / CGFloat(n - 1),
                        y: pad + (size.height - 2 * pad) * CGFloat(1 - (values[i] - lo) / span))
            }
            var line = Path()
            line.move(to: pt(0))
            for i in 1..<n { line.addLine(to: pt(i)) }
            var area = line
            area.addLine(to: CGPoint(x: pt(n - 1).x, y: size.height))
            area.addLine(to: CGPoint(x: pt(0).x, y: size.height))
            area.closeSubpath()
            ctx.fill(area, with: .linearGradient(Gradient(colors: [acc.opacity(0.28), acc.opacity(0)]),
                                                 startPoint: CGPoint(x: 0, y: 0), endPoint: CGPoint(x: 0, y: size.height)))
            ctx.stroke(line, with: .color(acc), style: StrokeStyle(lineWidth: 2, lineCap: .round, lineJoin: .round))
            let e = pt(n - 1)
            ctx.fill(Path(ellipseIn: CGRect(x: e.x - 4, y: e.y - 4, width: 8, height: 8)), with: .color(acc))
        }
        .accessibilityHidden(true)
    }
}

struct ToolWaiting: View {
    let text: String

    var body: some View {
        ToolCard {
            HStack(spacing: 10) {
                ProgressView()
                Text(text).foregroundStyle(.secondary)
            }
        }
    }
}

struct WeatherPlace: Codable, Hashable {
    var name: String
    var lat: Double
    var lon: Double
}

struct SkyHour: Identifiable {
    let id: Int
    let label: String
    let temp: Double
    let rain: Int
    let code: Int
    let day: Bool
}

enum Sky {
    static func word(_ c: Int) -> String {
        switch c {
        case 0: return "Clear"
        case 1: return "Mostly clear"
        case 2: return "Partly cloudy"
        case 3: return "Cloudy"
        case 45, 48: return "Fog"
        case 51, 53, 55: return "Drizzle"
        case 56, 57: return "Freezing drizzle"
        case 61: return "Light rain"
        case 63: return "Rain"
        case 65: return "Heavy rain"
        case 66, 67: return "Freezing rain"
        case 71, 73, 75, 77: return "Snow"
        case 80, 81: return "Showers"
        case 82: return "Heavy showers"
        case 85, 86: return "Snow showers"
        case 95: return "Thunderstorm"
        case 96, 99: return "Storm with hail"
        default: return "–"
        }
    }

    static func icon(_ c: Int, day: Bool = true) -> String {
        switch c {
        case 0: return day ? "sun.max.fill" : "moon.stars.fill"
        case 1, 2: return day ? "cloud.sun.fill" : "cloud.moon.fill"
        case 3: return "cloud.fill"
        case 45, 48: return "cloud.fog.fill"
        case 51, 53, 55: return "cloud.drizzle.fill"
        case 56, 57, 66, 67: return "cloud.sleet.fill"
        case 61, 63: return "cloud.rain.fill"
        case 65, 82: return "cloud.heavyrain.fill"
        case 71, 73, 75, 77, 85, 86: return "cloud.snow.fill"
        case 80, 81: return day ? "cloud.sun.rain.fill" : "cloud.moon.rain.fill"
        case 95, 96, 99: return "cloud.bolt.rain.fill"
        default: return "cloud.fill"
        }
    }

    static func uv(_ v: Double) -> String {
        if v < 3 { return "low" }
        if v < 6 { return "moderate" }
        if v < 8 { return "high" }
        if v < 11 { return "very high" }
        return "extreme"
    }

    static func air(_ v: Int) -> String {
        if v <= 50 { return "Good" }
        if v <= 100 { return "Moderate" }
        if v <= 150 { return "Unhealthy for some" }
        if v <= 200 { return "Unhealthy" }
        if v <= 300 { return "Very unhealthy" }
        return "Hazardous"
    }

    static func hm(_ s: String?) -> String {
        guard let s, s.count >= 16 else { return "–" }
        return String(s.dropFirst(11).prefix(5))
    }

    private static let dayIn: DateFormatter = {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.timeZone = TimeZone(identifier: "UTC")
        f.dateFormat = "yyyy-MM-dd"
        return f
    }()

    private static let dayOut: DateFormatter = {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_IN")
        f.timeZone = TimeZone(identifier: "UTC")
        f.dateFormat = "EEE"
        return f
    }()

    static func weekday(_ s: String) -> String {
        dayIn.date(from: String(s.prefix(10))).map { dayOut.string(from: $0) } ?? s
    }

    static func hours(_ g: ToolNet.Got) -> [SkyHour] {
        let h = g.json["hourly"], d = g.json["daily"]
        let now = String((g.json["current"]["time"].string ?? "").prefix(13))
        let rise = Int(hm(d["sunrise"][0].string).prefix(2)) ?? 6
        let down = Int(hm(d["sunset"][0].string).prefix(2)) ?? 18
        var out: [SkyHour] = []
        for (i, t) in h["time"].array.enumerated() {
            guard let s = t.string, String(s.prefix(13)) >= now, out.count < 24 else { continue }
            let hour = Int(s.dropFirst(11).prefix(2)) ?? 12
            out.append(SkyHour(id: i, label: out.isEmpty ? "Now" : String(s.dropFirst(11).prefix(2)),
                               temp: h["temperature_2m"][i].double ?? 0, rain: h["precipitation_probability"][i].int ?? 0,
                               code: h["weather_code"][i].int ?? 0, day: hour >= rise && hour <= down))
        }
        return out
    }
}

struct WeatherTool: View {
    @ObservedObject private var loc = ToolLocation.shared
    @AppStorage("tools.weather.place") private var placeRaw = ""
    @AppStorage("tools.weather.saved") private var savedRaw = ""
    @State private var got: ToolNet.Got?
    @State private var air: ToolNet.Got?
    @State private var loading = false
    @State private var finding = false
    @State private var run = 0
    @ObservedObject private var look = Look.shared

    static func decode(_ s: String) -> WeatherPlace? {
        s.isEmpty ? nil : try? JSONDecoder().decode(WeatherPlace.self, from: Data(s.utf8))
    }

    static func encode<T: Encodable>(_ v: T) -> String {
        (try? JSONEncoder().encode(v)).flatMap { String(data: $0, encoding: .utf8) } ?? ""
    }

    private var place: WeatherPlace? { Self.decode(placeRaw) }
    private var saved: [WeatherPlace] { (try? JSONDecoder().decode([WeatherPlace].self, from: Data(savedRaw.utf8))) ?? [] }

    private var spot: String {
        if let p = place { return String(format: "p%.2f,%.2f", p.lat, p.lon) }
        if let c = loc.location?.coordinate { return String(format: "h%.2f,%.2f", c.latitude, c.longitude) }
        return "none"
    }

    var body: some View {
        ToolPage(title: "Weather") {
            places
            if let g = got, g.ok {
                now(g)
                hours(g)
                days(g)
                if let k = ToolNet.kept(g) { ToolFootnote(text: k) }
            } else if loading {
                ToolWaiting(text: "Getting the weather…")
            } else if place == nil && (loc.denied || loc.location == nil) {
                LocationNeed()
            } else {
                ToolCard { Text("No signal, and no weather kept for this place yet.").foregroundStyle(.secondary) }
            }
            ToolFootnote(text: "Open-Meteo's forecast and air quality for about a kilometre around the spot: your exact place isn't sent. Pull down to refresh.")
        }
        .refreshable { await load() }
        .onAppear { loc.start() }
        .onDisappear { loc.stop() }
        .task(id: spot) { await load() }
        .sheet(isPresented: $finding) {
            PlaceFinder { p in
                var list = saved.filter { $0 != p }
                list.insert(p, at: 0)
                savedRaw = Self.encode(Array(list.prefix(8)))
                placeRaw = Self.encode(p)
            }
        }
    }

    private var places: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                Button {
                    placeRaw = ""
                    Haptic.tap()
                } label: { ToolChip(text: "Here", on: place == nil) }
                .buttonStyle(.plain)
                ForEach(saved, id: \.self) { p in
                    Button {
                        placeRaw = Self.encode(p)
                        Haptic.tap()
                    } label: { ToolChip(text: p.name, on: place == p) }
                    .buttonStyle(.plain)
                    .contextMenu {
                        Button(role: .destructive) { remove(p) } label: { Label("Remove", systemImage: "trash") }
                    }
                }
                Button { finding = true } label: { ToolChip(text: "+ Place") }
                    .buttonStyle(.plain)
            }
            .padding(.vertical, 1)
        }
    }

    private func remove(_ p: WeatherPlace) {
        savedRaw = Self.encode(saved.filter { $0 != p })
        if place == p { placeRaw = "" }
    }

    private func now(_ g: ToolNet.Got) -> some View {
        let c = g.json["current"], d = g.json["daily"]
        let code = c["weather_code"].int ?? 0
        let t = c["temperature_2m"].double ?? 0
        let day = (c["is_day"].int ?? 1) == 1
        return ToolCard(title: place?.name ?? "Here") {
            HStack(alignment: .center) {
                VStack(alignment: .leading, spacing: 10) {
                    DotDigits(text: "\(Int(t.rounded()))°", dot: 6.4, gap: 2.6)
                    Text(Sky.word(code)).font(.title3.weight(.semibold))
                }
                Spacer()
                Image(systemName: Sky.icon(code, day: day))
                    .symbolRenderingMode(.hierarchical)
                    .font(.system(size: 54))
                    .foregroundStyle(look.accent.color)
            }
            Text(feels(c, d, t)).font(.subheadline).foregroundStyle(.secondary)
            LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible()), GridItem(.flexible())], alignment: .leading, spacing: 14) {
                ToolStat(name: "Humidity", value: c["relative_humidity_2m"].int.map { "\($0)%" } ?? "–")
                ToolStat(name: "Wind", value: c["wind_speed_10m"].double.map { "\(Int($0.rounded())) km/h" } ?? "–")
                ToolStat(name: "UV today", value: d["uv_index_max"][0].double.map { "\(Int($0.rounded())) " + Sky.uv($0) } ?? "–")
                ToolStat(name: "Rain today", value: d["precipitation_probability_max"][0].int.map { "\($0)%" } ?? "–")
                ToolStat(name: "Sunrise", value: Sky.hm(d["sunrise"][0].string))
                ToolStat(name: "Sunset", value: Sky.hm(d["sunset"][0].string))
            }
            .padding(.top, 4)
            if let a = air?.json["current"], let q = a["us_aqi"].int {
                Divider()
                HStack(alignment: .firstTextBaseline, spacing: 8) {
                    Text("Air").font(.headline)
                    Text("\(q)").font(.headline.monospacedDigit()).foregroundStyle(q > 150 ? Skin.c(.orange) : look.accent.color)
                    Text(Sky.air(q)).font(.subheadline).foregroundStyle(.secondary)
                    Spacer()
                }
                DotMeter(value: Double(q) / 300, count: 30)
                Text("PM2.5 \(Fmt.n(a["pm2_5"].double ?? 0, 0)) · PM10 \(Fmt.n(a["pm10"].double ?? 0, 0)) µg/m³ · US AQI")
                    .font(.caption).foregroundStyle(.secondary)
            }
        }
    }

    private func feels(_ c: J, _ d: J, _ t: Double) -> String {
        var s = "Feels like \(Int((c["apparent_temperature"].double ?? t).rounded()))°"
        if let lo = d["temperature_2m_min"][0].double, let hi = d["temperature_2m_max"][0].double {
            s += " · today \(Int(lo.rounded()))° to \(Int(hi.rounded()))°"
        }
        return s
    }

    private func hours(_ g: ToolNet.Got) -> some View {
        let list = Sky.hours(g)
        let temps = list.map { $0.temp }
        let lo = temps.min() ?? 0, hi = temps.max() ?? 1
        return ToolCard(title: "Next 24 hours") {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(alignment: .top, spacing: 0) {
                    ForEach(list) { h in
                        VStack(spacing: 8) {
                            Text(h.label).font(.system(size: 12, weight: .semibold)).monospacedDigit().foregroundStyle(.secondary)
                            Image(systemName: Sky.icon(h.code, day: h.day)).symbolRenderingMode(.hierarchical)
                                .foregroundStyle(look.accent.color).frame(height: 20)
                            ZStack(alignment: .top) {
                                Color.clear
                                Circle().fill(look.accent.color).frame(width: 7, height: 7)
                                    .offset(y: CGFloat(hi > lo ? (hi - h.temp) / (hi - lo) : 0.5) * 30)
                            }
                            .frame(height: 37)
                            Text("\(Int(h.temp.rounded()))°").font(.subheadline.weight(.semibold)).monospacedDigit()
                            Text(h.rain >= 10 ? "\(h.rain)%" : " ").font(.caption2).monospacedDigit().foregroundStyle(look.accent.color)
                        }
                        .frame(width: 50)
                    }
                }
            }
        }
    }

    private func days(_ g: ToolNet.Got) -> some View {
        let d = g.json["daily"]
        let dates = d["time"].array.compactMap { $0.string }
        let mins = (0..<dates.count).map { d["temperature_2m_min"][$0].double ?? 0 }
        let maxs = (0..<dates.count).map { d["temperature_2m_max"][$0].double ?? 0 }
        let lo = mins.min() ?? 0, hi = maxs.max() ?? 1
        return ToolCard(title: "7 days") {
            ForEach(0..<dates.count, id: \.self) { i in
                let rain = d["precipitation_probability_max"][i].int ?? 0
                HStack(spacing: 8) {
                    Text(i == 0 ? "Today" : Sky.weekday(dates[i])).frame(width: 50, alignment: .leading)
                    Image(systemName: Sky.icon(d["weather_code"][i].int ?? 0)).symbolRenderingMode(.hierarchical)
                        .foregroundStyle(look.accent.color).frame(width: 28)
                    Text(rain >= 10 ? "\(rain)%" : "").font(.caption).monospacedDigit().foregroundStyle(look.accent.color)
                        .frame(width: 34, alignment: .leading)
                    Text("\(Int(mins[i].rounded()))°").monospacedDigit().foregroundStyle(.secondary).frame(width: 32, alignment: .trailing)
                    RangeDots(lo: lo, hi: hi, from: mins[i], to: maxs[i]).frame(height: 7)
                    Text("\(Int(maxs[i].rounded()))°").monospacedDigit().frame(width: 32, alignment: .trailing)
                }
                .font(.subheadline)
            }
        }
    }

    private func load() async {
        run += 1
        let mine = run
        let p: (Double, Double)?
        if let pl = place {
            p = (pl.lat, pl.lon)
        } else if let c = loc.location?.coordinate {
            p = (c.latitude, c.longitude)
        } else {
            p = nil
        }
        let key = place == nil ? "weather.here" : String(format: "weather.%.2f,%.2f", p?.0 ?? 0, p?.1 ?? 0)
        got = ToolNet.cached(key)
        air = ToolNet.cached("air." + key)
        guard let p else {
            loading = false
            return
        }
        loading = true
        let base = String(format: "latitude=%.2f&longitude=%.2f&timezone=auto", p.0, p.1)
        let fields = "current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day"
            + "&hourly=temperature_2m,precipitation_probability,weather_code"
            + "&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max"
            + "&forecast_days=7&forecast_hours=26"
        async let w = ToolNet.get("https://api.open-meteo.com/v1/forecast?" + base + "&" + fields, keep: key)
        async let a = ToolNet.get("https://air-quality-api.open-meteo.com/v1/air-quality?" + base + "&current=us_aqi,pm2_5,pm10",
                                  keep: "air." + key)
        let wg = await w
        let ag = await a
        guard mine == run else { return }
        loading = false
        if wg.ok { got = wg }
        if ag.ok { air = ag }
        if wg.fresh, place == nil, let t = wg.json["current"]["temperature_2m"].double {
            UserDefaults.standard.set("\(Int(t.rounded()))°", forKey: "tools.live.weather")
        }
    }
}

struct PlaceFinder: View {
    let pick: (WeatherPlace) -> Void
    @State private var q = ""
    @State private var found: [WeatherPlace] = []
    @State private var detail: [String] = []
    @State private var busy = false
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            List {
                ForEach(0..<found.count, id: \.self) { i in
                    Button {
                        pick(found[i])
                        dismiss()
                    } label: {
                        VStack(alignment: .leading, spacing: 2) {
                            Text(found[i].name).foregroundStyle(.primary)
                            if i < detail.count { Text(detail[i]).font(.caption).foregroundStyle(.secondary) }
                        }
                    }
                }
                if busy {
                    HStack(spacing: 10) {
                        ProgressView()
                        Text("Looking…").foregroundStyle(.secondary)
                    }
                } else if found.isEmpty && q.count >= 2 {
                    Text("No place called that (or no signal).").foregroundStyle(.secondary)
                }
            }
            .paperList()
            .searchable(text: $q, placement: .navigationBarDrawer(displayMode: .always), prompt: "City or town")
            .navigationTitle("Add a place").v2Bar()
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } } }
            .task(id: q) { await search() }
        }
    }

    private func search() async {
        let s = q.trimmingCharacters(in: .whitespaces)
        guard s.count >= 2 else {
            found = []
            detail = []
            return
        }
        try? await Task.sleep(nanoseconds: 350_000_000)
        if Task.isCancelled { return }
        busy = true
        let g = await ToolNet.get("https://geocoding-api.open-meteo.com/v1/search?name=\(ToolNet.q(s))&count=8&language=en&format=json")
        busy = false
        if Task.isCancelled { return }
        var f: [WeatherPlace] = []
        var d: [String] = []
        for r in g.json["results"].array {
            guard let n = r["name"].string, let la = r["latitude"].double, let lo = r["longitude"].double else { continue }
            f.append(WeatherPlace(name: n, lat: la, lon: lo))
            d.append([r["admin1"].string, r["country"].string].compactMap { $0 }.joined(separator: ", "))
        }
        found = f
        detail = d
    }
}

struct CurrencyTool: View {
    @AppStorage("tools.currency.from") private var from = "USD"
    @AppStorage("tools.currency.amount") private var amount: Double = 1
    @AppStorage("tools.currency.list") private var listRaw = "INR,USD,EUR,GBP,AED,SGD,JPY,AUD,CAD,THB"
    @State private var got: ToolNet.Got?
    @State private var trend: [Double] = []
    @State private var trendOf = ""
    @State private var loading = false
    @ObservedObject private var look = Look.shared

    static let pegs: [String: Double] = ["AED": 3.6725, "SAR": 3.75]

    static func flag(_ code: String) -> String {
        var s = ""
        for u in String(code.prefix(2)).uppercased().unicodeScalars {
            guard let r = UnicodeScalar(127_397 + u.value) else { return "" }
            s.unicodeScalars.append(r)
        }
        return s
    }

    static func name(_ code: String) -> String { Locale(identifier: "en_IN").localizedString(forCurrencyCode: code) ?? code }

    private var rates: [String: Double] {
        guard let g = got, g.ok else { return [:] }
        var r: [String: Double] = ["INR": 1]
        let all = g.json["rates"]
        for k in all.keys {
            if let v = all[k].double, v > 0 { r[k] = v }
        }
        if let usd = r["USD"] {
            for (k, p) in Self.pegs { r[k] = usd * p }
        }
        return r
    }

    private var list: [String] { listRaw.split(separator: ",").map(String.init) }

    private func convert(_ v: Double, _ a: String, _ b: String, _ r: [String: Double]) -> Double? {
        guard let ra = r[a], let rb = r[b], ra > 0 else { return nil }
        return v / ra * rb
    }

    var body: some View {
        let r = rates
        let codes = r.keys.sorted()
        ToolPage(title: "Money rates") {
            ToolCard(title: "Convert") {
                Menu {
                    ForEach(codes, id: \.self) { c in
                        Button(Self.flag(c) + "  " + c + " · " + Self.name(c)) { from = c }
                    }
                } label: {
                    HStack(spacing: 8) {
                        Text(Self.flag(from)).font(.title2)
                        Text(from).font(.title3.weight(.semibold))
                        Image(systemName: "chevron.up.chevron.down").font(.caption.weight(.semibold))
                        Spacer()
                    }
                    .foregroundStyle(.primary)
                }
                NumField(label: Self.name(from), value: $amount)
                if from != "INR", let v = convert(amount, from, "INR", r) {
                    BigValue(value: "₹" + Fmt.n(v, 2), caption: "1 \(from) = ₹" + Fmt.smart(convert(1, from, "INR", r) ?? 0))
                }
            }
            if r.isEmpty {
                if loading {
                    ToolWaiting(text: "Getting today's rates…")
                } else {
                    ToolCard { Text("No signal, and no rates kept yet.").foregroundStyle(.secondary) }
                }
            } else {
                ToolCard(title: "In other money") {
                    ForEach(list.filter { $0 != from && r[$0] != nil }, id: \.self) { c in
                        Button {
                            if let v = convert(amount, from, c, r) { amount = (v * 100).rounded() / 100 }
                            from = c
                            Haptic.tap()
                        } label: {
                            HStack(spacing: 10) {
                                Text(Self.flag(c)).font(.title3)
                                VStack(alignment: .leading, spacing: 1) {
                                    Text(c).font(.subheadline.weight(.semibold)).foregroundStyle(.primary)
                                    Text(Self.name(c)).font(.caption).foregroundStyle(.secondary).lineLimit(1)
                                }
                                Spacer()
                                Text(Fmt.smart(convert(amount, from, c, r) ?? 0)).font(.body.weight(.semibold)).monospacedDigit()
                                    .foregroundStyle(.primary)
                            }
                            .contentShape(Rectangle())
                        }
                        .buttonStyle(.plain)
                        .contextMenu {
                            Button(role: .destructive) {
                                listRaw = list.filter { $0 != c }.joined(separator: ",")
                            } label: { Label("Remove", systemImage: "minus.circle") }
                        }
                    }
                    Menu {
                        ForEach(codes.filter { !list.contains($0) }, id: \.self) { c in
                            Button(Self.flag(c) + "  " + c + " · " + Self.name(c)) { listRaw = (list + [c]).joined(separator: ",") }
                        }
                    } label: {
                        Label("Add money", systemImage: "plus").font(.subheadline.weight(.semibold))
                    }
                    Text("Tap one to convert from it; press and hold to take it off.").font(.caption).foregroundStyle(.secondary)
                }
            }
            if trend.count > 1 {
                ToolCard(title: "1 \(trendOf) in rupees, 3 months") {
                    Sparkline(values: trend).frame(height: 90)
                    HStack {
                        ToolStat(name: "Low", value: "₹" + Fmt.smart(trend.min() ?? 0))
                        ToolStat(name: "High", value: "₹" + Fmt.smart(trend.max() ?? 0))
                        ToolStat(name: "Change", value: change)
                    }
                }
            }
            if let g = got, g.ok { ToolFootnote(text: source(g)) }
        }
        .refreshable { await load() }
        .task { await load() }
        .task(id: from) { await loadTrend() }
    }

    private var change: String {
        guard let first = trend.first, let last = trend.last, first > 0 else { return "–" }
        let pct = (last - first) / first * 100
        return (pct >= 0 ? "+" : "") + Fmt.n(pct, 1) + "%"
    }

    private func source(_ g: ToolNet.Got) -> String {
        let day = g.json["date"].string ?? "the last working day"
        var s = "European Central Bank rates of " + day + ", via Frankfurter: they change once each working day. "
        s += "AED and SAR follow their fixed rates to the dollar."
        if let k = ToolNet.kept(g) { s += "\n" + k }
        return s
    }

    private func load() async {
        if got == nil { got = ToolNet.cached("fx.inr") }
        loading = true
        let g = await ToolNet.get("https://api.frankfurter.dev/v1/latest?base=INR", keep: "fx.inr")
        loading = false
        if g.ok { got = g }
        if g.fresh, let usd = g.json["rates"]["USD"].double, usd > 0 {
            UserDefaults.standard.set("$ ₹" + Fmt.n(1 / usd, 1), forKey: "tools.live.currency")
        }
    }

    private func loadTrend() async {
        let base = from == "INR" ? "USD" : from
        let peg = Self.pegs[base]
        let ask = peg == nil ? base : "USD"
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd"
        let start = Calendar.current.date(byAdding: .day, value: -92, to: Date()) ?? Date()
        let g = await ToolNet.get("https://api.frankfurter.dev/v1/\(f.string(from: start))..?base=\(ask)&symbols=INR", keep: "fx.trend.\(ask)")
        if Task.isCancelled { return }
        let r = g.json["rates"]
        trend = r.keys.sorted().compactMap { day in r[day]["INR"].double.map { $0 / (peg ?? 1) } }
        trendOf = base
    }
}

struct NearbyKind {
    let name: String
    let icon: String
    let cats: [MKPointOfInterestCategory]
    let google: String
}

struct NearbyPlace: Identifiable {
    let id = UUID()
    let name: String
    let address: String
    let phone: String?
    let coord: CLLocationCoordinate2D
    let metres: Double
}

struct NearbyTool: View {
    @ObservedObject private var loc = ToolLocation.shared
    @AppStorage("tools.nearby.kind") private var kind = 0
    @State private var query = ""
    @State private var found: [NearbyPlace] = []
    @State private var busy = false
    @State private var searched = false
    @State private var run = 0
    @State private var cam: MapCameraPosition = .userLocation(fallback: .automatic)
    @ObservedObject private var look = Look.shared

    static let kinds: [NearbyKind] = [
        NearbyKind(name: "ATM", icon: "banknote", cats: [.atm, .bank], google: "ATM"),
        NearbyKind(name: "Chemist", icon: "cross.case", cats: [.pharmacy], google: "pharmacy"),
        NearbyKind(name: "Hospital", icon: "cross", cats: [.hospital], google: "hospital"),
        NearbyKind(name: "Fuel", icon: "fuelpump", cats: [.gasStation, .evCharger], google: "petrol pump"),
        NearbyKind(name: "Café", icon: "cup.and.saucer", cats: [.cafe, .bakery], google: "cafe"),
        NearbyKind(name: "Food", icon: "fork.knife", cats: [.restaurant], google: "restaurant"),
        NearbyKind(name: "Gym", icon: "dumbbell", cats: [.fitnessCenter], google: "gym"),
        NearbyKind(name: "Shops", icon: "cart", cats: [.store], google: "grocery store"),
        NearbyKind(name: "Parking", icon: "parkingsign", cats: [.parking], google: "parking"),
        NearbyKind(name: "Metro", icon: "tram", cats: [.publicTransport], google: "metro station"),
        NearbyKind(name: "Police", icon: "shield", cats: [.police], google: "police station"),
        NearbyKind(name: "Park", icon: "leaf", cats: [.park], google: "park")
    ]

    private var current: NearbyKind { Self.kinds[min(max(0, kind), Self.kinds.count - 1)] }

    static func distance(_ m: Double) -> String {
        let d = m < 1000 ? "\(Int((m / 10).rounded()) * 10) m" : "\(Fmt.n(m / 1000, 1)) km"
        return m < 2500 ? d + " · \(max(1, Int((m / 80).rounded()))) min walk" : d
    }

    var body: some View {
        ToolPage(title: "Nearby") {
            if let here = loc.location?.coordinate {
                Map(position: $cam) {
                    UserAnnotation()
                    ForEach(found) { p in
                        Marker(p.name, coordinate: p.coord).tint(look.accent.color)
                    }
                }
                .frame(height: 230)
                .clipShape(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous))
                kindsGrid(here)
                ToolCard {
                    HStack(spacing: 10) {
                        Image(systemName: "magnifyingglass").foregroundStyle(.secondary)
                        TextField("Or search: tailor, chai, xerox…", text: $query)
                            .submitLabel(.search)
                            .onSubmit { Task { await search(here) } }
                        if !query.isEmpty {
                            Button {
                                query = ""
                                Task { await search(here) }
                            } label: { Image(systemName: "xmark.circle.fill").foregroundStyle(.secondary) }
                        }
                    }
                }
                results(here)
            } else {
                LocationNeed()
            }
            ToolFootnote(text: "Places come from Apple Maps; Go opens Google Maps or Apple Maps with the way there.")
        }
        .onAppear { loc.start() }
        .onDisappear { loc.stop() }
        .task(id: loc.location == nil) {
            if let c = loc.location?.coordinate, !searched { await search(c) }
        }
    }

    private func kindsGrid(_ here: CLLocationCoordinate2D) -> some View {
        LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 8), count: 4), spacing: 8) {
            ForEach(0..<Self.kinds.count, id: \.self) { i in
                let k = Self.kinds[i]
                let on = i == kind && query.isEmpty
                Button {
                    kind = i
                    query = ""
                    Haptic.tap()
                    Task { await search(here) }
                } label: {
                    VStack(spacing: 6) {
                        Image(systemName: k.icon).font(.system(size: 17, weight: .semibold))
                        Text(k.name).font(.caption.weight(.semibold)).lineLimit(1).minimumScaleFactor(0.8)
                    }
                    .foregroundStyle(on ? Color.white : Color.primary)
                    .frame(maxWidth: .infinity, minHeight: 62)
                    .background(RoundedRectangle(cornerRadius: Skin.r(16), style: .continuous)
                        .fill(on ? look.accent.color : Paper.card))
                    .overlay(RoundedRectangle(cornerRadius: Skin.r(16), style: .continuous).strokeBorder(on ? Color.clear : Paper.line, lineWidth: 1))
                }
                .buttonStyle(ToolPress())
            }
        }
    }

    @ViewBuilder private func results(_ here: CLLocationCoordinate2D) -> some View {
        let what = query.isEmpty ? current.google : query
        if busy && found.isEmpty {
            ToolWaiting(text: "Looking around…")
        } else if !found.isEmpty {
            let shown = Array(found.prefix(15))
            ToolCard(title: "\(shown.count) close by") {
                ForEach(shown) { p in
                    row(p)
                    if p.id != shown.last?.id { Divider() }
                }
            }
        } else if searched {
            ToolCard { Text("Nothing like that within a few km on Apple's map (or no signal).").foregroundStyle(.secondary) }
        }
        WideButton(title: "Search “\(what)” in Google Maps", icon: "globe", quiet: true) { MapsLink.googleSearch(what, near: here) }
    }

    private func row(_ p: NearbyPlace) -> some View {
        HStack(alignment: .center, spacing: 10) {
            VStack(alignment: .leading, spacing: 3) {
                Text(p.name).font(.subheadline.weight(.semibold))
                if !p.address.isEmpty { Text(p.address).font(.caption).foregroundStyle(.secondary).lineLimit(2) }
                Text(Self.distance(p.metres)).font(.caption.weight(.semibold)).monospacedDigit().foregroundStyle(look.accent.color)
            }
            Spacer(minLength: 6)
            if let ph = p.phone, let u = URL(string: "tel:" + ph.filter({ "+0123456789".contains($0) })) {
                Button { UIApplication.shared.open(u) } label: {
                    Image(systemName: "phone.fill").foregroundStyle(.primary)
                        .frame(width: 38, height: 38).background(Circle().fill(Color(uiColor: .tertiarySystemFill)))
                }
                .buttonStyle(.plain)
            }
            Menu {
                Button { MapsLink.google(p.coord, directions: true) } label: { Label("Google Maps", systemImage: "globe") }
                Button { MapsLink.apple(p.coord, name: p.name, directions: true) } label: { Label("Apple Maps", systemImage: "map") }
                ShareLink(item: p.name + "\nhttps://maps.google.com/?q=" + MapsLink.ll(p.coord)) { Label("Share", systemImage: "square.and.arrow.up") }
            } label: {
                Image(systemName: "arrow.triangle.turn.up.right.diamond.fill").font(.system(size: 17)).foregroundStyle(.white)
                    .frame(width: 38, height: 38).background(Circle().fill(look.accent.color))
            }
        }
        .padding(.vertical, 2)
    }

    private func search(_ here: CLLocationCoordinate2D) async {
        run += 1
        let mine = run
        busy = true
        let center = CLLocationCoordinate2D(latitude: (here.latitude * 1000).rounded() / 1000, longitude: (here.longitude * 1000).rounded() / 1000)
        let q = query.trimmingCharacters(in: .whitespaces)
        let finder: MKLocalSearch
        if q.isEmpty {
            let p = MKLocalPointsOfInterestRequest(center: center, radius: 3000)
            p.pointOfInterestFilter = MKPointOfInterestFilter(including: current.cats)
            finder = MKLocalSearch(request: p)
        } else {
            let r = MKLocalSearch.Request()
            r.naturalLanguageQuery = q
            r.region = MKCoordinateRegion(center: center, latitudinalMeters: 8000, longitudinalMeters: 8000)
            r.resultTypes = .pointOfInterest
            finder = MKLocalSearch(request: r)
        }
        let items = (try? await finder.start())?.mapItems ?? []
        guard mine == run else { return }
        busy = false
        let me = CLLocation(latitude: here.latitude, longitude: here.longitude)
        var out: [NearbyPlace] = []
        for m in items {
            let c = m.placemark.coordinate
            out.append(NearbyPlace(name: m.name ?? "A place", address: m.placemark.title ?? "", phone: m.phoneNumber, coord: c,
                                   metres: me.distance(from: CLLocation(latitude: c.latitude, longitude: c.longitude))))
        }
        found = out.sorted { $0.metres < $1.metres }
        searched = true
        withAnimation { cam = found.isEmpty ? .userLocation(fallback: .automatic) : .automatic }
    }
}

struct SystemDictionary: UIViewControllerRepresentable {
    let term: String

    func makeUIViewController(context: Context) -> UIReferenceLibraryViewController {
        UIReferenceLibraryViewController(term: term)
    }

    func updateUIViewController(_ vc: UIReferenceLibraryViewController, context: Context) {}
}

struct WordsTool: View {
    @State private var q = ""
    @State private var entry: J?
    @State private var wiki: J?
    @State private var kept: String?
    @State private var busy = false
    @State private var missing = false
    @State private var looked = ""
    @State private var showDict = false
    @State private var player: AVPlayer?
    @AppStorage("tools.words.recent") private var recentRaw = ""
    @ObservedObject private var look = Look.shared

    private var recent: [String] { recentRaw.split(separator: ",").map(String.init) }

    var body: some View {
        ToolPage(title: "Words") {
            ToolCard {
                HStack(spacing: 10) {
                    Image(systemName: "magnifyingglass").foregroundStyle(.secondary)
                    TextField("A word, a name, a place", text: $q)
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                        .submitLabel(.search)
                        .onSubmit { Task { await look(q) } }
                }
            }
            if !recent.isEmpty {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 8) {
                        ForEach(recent, id: \.self) { w in
                            Button {
                                q = w
                                Task { await look(w) }
                            } label: { ToolChip(text: w, on: w == looked.lowercased()) }
                            .buttonStyle(.plain)
                        }
                    }
                    .padding(.vertical, 1)
                }
            }
            if busy { ToolWaiting(text: "Looking it up…") }
            if let e = entry { wordCard(e) }
            if let w = wiki { wikiCard(w) }
            if missing {
                ToolCard { Text("Nothing for “\(looked)” here (or no signal). The iPhone's own dictionary may know it.").foregroundStyle(.secondary) }
            }
            WideButton(title: "The iPhone's dictionary", icon: "character.book.closed", quiet: true) { showDict = true }
                .disabled(looked.isEmpty && q.trimmingCharacters(in: .whitespaces).isEmpty)
            if let kept { ToolFootnote(text: kept) }
            ToolFootnote(text: "Meanings from the Free Dictionary and Wikipedia; the iPhone's own dictionary works with no internet.")
        }
        .sheet(isPresented: $showDict) {
            SystemDictionary(term: looked.isEmpty ? q.trimmingCharacters(in: .whitespaces) : looked).ignoresSafeArea()
        }
    }

    private func wordCard(_ e: J) -> some View {
        let audio = e["phonetics"].array.compactMap { $0["audio"].string }.first { !$0.isEmpty }
        let sounds = e["phonetics"].array.compactMap { $0["text"].string }
        let phon = e["phonetic"].string ?? sounds.first ?? ""
        let meanings = Array(e["meanings"].array.prefix(4))
        return ToolCard {
            HStack(alignment: .center) {
                VStack(alignment: .leading, spacing: 2) {
                    Text(e["word"].string ?? looked).font(.system(size: 32, weight: .semibold, design: .rounded))
                    if !phon.isEmpty { Text(phon).font(.subheadline.monospacedDigit()).foregroundStyle(.secondary) }
                }
                Spacer()
                if let a = audio, let u = URL(string: a.hasPrefix("//") ? "https:" + a : a) {
                    Button { play(u) } label: {
                        Image(systemName: "speaker.wave.2.fill").foregroundStyle(.white)
                            .frame(width: 44, height: 44).background(Circle().fill(look.accent.color))
                    }
                    .buttonStyle(ToolPress())
                }
            }
            ForEach(0..<meanings.count, id: \.self) { i in
                meaning(meanings[i])
            }
        }
    }

    private func meaning(_ m: J) -> some View {
        let defs = Array(m["definitions"].array.prefix(3))
        let more = defs.flatMap { d in d["synonyms"].array.compactMap { $0.string } }
        var seen = Set<String>()
        let syn = Array((m["synonyms"].array.compactMap { $0.string } + more).filter { seen.insert($0).inserted }.prefix(6))
        return VStack(alignment: .leading, spacing: 8) {
            MXLabel(text: m["partOfSpeech"].string ?? "")
            ForEach(0..<defs.count, id: \.self) { k in
                VStack(alignment: .leading, spacing: 3) {
                    Text("\(k + 1). " + (defs[k]["definition"].string ?? "")).font(.subheadline).fixedSize(horizontal: false, vertical: true)
                    if let ex = defs[k]["example"].string {
                        Text("“" + ex + "”").font(.footnote).italic().foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                    }
                }
            }
            if !syn.isEmpty {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 6) {
                        ForEach(syn, id: \.self) { s in
                            Button {
                                q = s
                                Task { await look(s) }
                            } label: { ToolChip(text: s) }
                            .buttonStyle(.plain)
                        }
                    }
                }
            }
        }
        .padding(.top, 6)
    }

    private func wikiCard(_ w: J) -> some View {
        ToolCard(title: "Wikipedia") {
            Text(w["title"].string ?? "").font(.headline)
            if let d = w["description"].string { Text(d).font(.subheadline).foregroundStyle(.secondary) }
            Text(w["extract"].string ?? "").font(.subheadline).fixedSize(horizontal: false, vertical: true)
            if let s = w["content_urls"]["mobile"]["page"].string, let u = URL(string: s) {
                Link(destination: u) {
                    Label("Read on Wikipedia", systemImage: "arrow.up.right").font(.subheadline.weight(.semibold))
                }
            }
        }
    }

    private func play(_ u: URL) {
        let p = AVPlayer(url: u)
        player = p
        p.play()
    }

    private func look(_ word: String) async {
        let s = word.trimmingCharacters(in: .whitespacesAndNewlines).replacingOccurrences(of: ",", with: " ")
        guard !s.isEmpty else { return }
        Keyboard.hide()
        busy = true
        missing = false
        entry = nil
        wiki = nil
        kept = nil
        looked = s
        let low = s.lowercased()
        async let d = ToolNet.get("https://api.dictionaryapi.dev/api/v2/entries/en/" + ToolNet.q(low), keep: "word." + low)
        async let w = ToolNet.get("https://en.wikipedia.org/api/rest_v1/page/summary/" + ToolNet.q(s.replacingOccurrences(of: " ", with: "_")),
                                  keep: "wiki." + low)
        let dg = await d
        let wg = await w
        guard looked == s else { return }
        busy = false
        entry = dg.ok && dg.json[0]["word"].exists ? dg.json[0] : nil
        let standard = wg.ok && wg.json["type"].string == "standard" && !(wg.json["extract"].string ?? "").isEmpty
        wiki = standard ? wg.json : nil
        kept = ToolNet.kept(entry != nil ? dg : wg)
        missing = entry == nil && wiki == nil
        if !missing { remember(low) }
    }

    private func remember(_ w: String) {
        var list = recent.filter { $0 != w }
        list.insert(w, at: 0)
        for old in list.dropFirst(12) {
            ToolNet.forget("word." + old)
            ToolNet.forget("wiki." + old)
        }
        recentRaw = list.prefix(12).joined(separator: ",")
    }
}

struct NutriScore: View {
    let grade: String

    var body: some View {
        let g = grade.lowercased()
        if ["a", "b", "c", "d", "e"].contains(g) {
            HStack(spacing: 5) {
                Text("Nutri-Score").font(.system(size: 11, weight: .semibold)).monospacedDigit().foregroundStyle(.secondary)
                ForEach(["a", "b", "c", "d", "e"], id: \.self) { l in
                    Text(l.uppercased())
                        .font(.system(size: l == g ? 16 : 12, weight: .semibold, design: .rounded))
                        .foregroundStyle(l == g ? Color.white : Color.secondary)
                        .frame(width: l == g ? 30 : 22, height: l == g ? 30 : 22)
                        .background(Circle().fill(l == g ? Look.shared.accent.color : Color(uiColor: .tertiarySystemFill)))
                }
            }
        }
    }
}

struct FoodSeen: Hashable {
    let code: String
    let name: String
}

struct FoodTool: View {
    @AppStorage("tools.food.code") private var code = ""
    @AppStorage("tools.food.recent") private var recentRaw = ""
    @AppStorage("tools.food.grams") private var grams: Double = 100
    @State private var got: ToolNet.Got?
    @State private var busy = false
    @State private var scanning = false
    @State private var note = ""
    @State private var logged: Int?
    @State private var run = 0
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var look = Look.shared

    static func mealNow() -> String {
        let h = Calendar.current.component(.hour, from: Date())
        if h < 6 { return "snack" }
        if h < 11 { return "breakfast" }
        if h < 16 { return "lunch" }
        if h < 19 { return "snack" }
        return "dinner"
    }

    static func amount(_ j: J) -> Double {
        guard let v = j.double, v.isFinite else { return 0 }
        return min(max(v, 0), 100_000)
    }

    private var recent: [FoodSeen] {
        recentRaw.split(separator: "\n").map { line -> FoodSeen in
            let p = line.split(separator: "|", maxSplits: 1).map(String.init)
            let c = p.first ?? ""
            return FoodSeen(code: c, name: p.count > 1 ? p[1] : c)
        }
    }

    var body: some View {
        ToolPage(title: "Food facts") {
            if scanning {
                CameraGate {
                    CodeScanner(kinds: CodeKinds.products) { s, _ in
                        scanning = false
                        code = s
                        Haptic.done()
                        Task { await lookUp() }
                    }
                    .frame(height: 260)
                    .clipShape(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous))
                    .overlay(ScanCorners(acc: look.accent.color).padding(40))
                }
                WideButton(title: "Type it instead", quiet: true) { scanning = false }
            } else {
                ToolCard(title: "Barcode") {
                    HStack(spacing: 10) {
                        TextField("8901234567890", text: $code)
                            .keyboardType(.numberPad)
                            .font(.title3.monospacedDigit())
                        Button("Look up") { Task { await lookUp() } }
                            .font(.subheadline.weight(.semibold))
                            .disabled(code.filter { $0.isNumber }.count < 8)
                    }
                    WideButton(title: "Scan a barcode", icon: "barcode.viewfinder") { scanning = true }
                }
            }
            if busy { ToolWaiting(text: "Asking Open Food Facts…") }
            if let g = got, !busy {
                if g.ok && g.json["product"].exists {
                    product(g)
                } else {
                    ToolCard { Text("Not in Open Food Facts yet (or no signal). Anyone can add it in their app.").foregroundStyle(.secondary) }
                }
            }
            if !recent.isEmpty {
                ToolCard(title: "Looked up") {
                    ForEach(recent, id: \.code) { r in
                        Button {
                            code = r.code
                            Task { await lookUp() }
                        } label: {
                            HStack {
                                Text(r.name).foregroundStyle(.primary).lineLimit(1)
                                Spacer()
                                Text(r.code).font(.caption).monospacedDigit().foregroundStyle(.secondary)
                            }
                            .contentShape(Rectangle())
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
            ToolFootnote(text: "Open Food Facts, the open food database: values per 100 g as the pack says.")
        }
        .onAppear { takePending() }
    }

    @ViewBuilder private func product(_ g: ToolNet.Got) -> some View {
        let p = g.json["product"], n = p["nutriments"]
        let name = (p["product_name"].string ?? "").isEmpty ? "A product" : (p["product_name"].string ?? "")
        let sub = [p["brands"].string, p["quantity"].string].compactMap { $0 }.filter { !$0.isEmpty }.joined(separator: " · ")
        let kcal = Self.amount(n["energy-kcal_100g"])
        let pro = Self.amount(n["proteins_100g"])
        let carb = Self.amount(n["carbohydrates_100g"])
        let fat = Self.amount(n["fat_100g"])
        ToolCard {
            Text(name).font(.title3.weight(.semibold)).fixedSize(horizontal: false, vertical: true)
            if !sub.isEmpty { Text(sub).font(.subheadline).foregroundStyle(.secondary) }
            NutriScore(grade: p["nutriscore_grade"].string ?? "")
        }
        ToolCard(title: "Per 100 g") {
            HStack(alignment: .lastTextBaseline, spacing: 8) {
                DotDigits(text: "\(Int(kcal.rounded()))", dot: 5, gap: 2.2)
                Text("kcal").font(.headline).foregroundStyle(.secondary)
            }
            MacroDots(parts: [pro * 4, carb * 4, fat * 9], acc: look.accent.color).frame(height: 9)
            HStack(spacing: 12) {
                legend("Protein", pro, 1.0)
                legend("Carbs", carb, 0.55)
                legend("Fat", fat, 0.25)
            }
            Divider()
            HStack {
                ToolStat(name: "Sugars", value: n["sugars_100g"].double.map { Fmt.n($0, 1) + " g" } ?? "–")
                ToolStat(name: "Fibre", value: n["fiber_100g"].double.map { Fmt.n($0, 1) + " g" } ?? "–")
                ToolStat(name: "Salt", value: n["salt_100g"].double.map { Fmt.n($0, 2) + " g" } ?? "–")
            }
        }
        ToolCard(title: "A portion") {
            NumField(label: "How much", value: $grams, unit: "g")
            HStack {
                ToolStat(name: "Energy", value: Fmt.n(kcal * grams / 100, 0) + " kcal")
                ToolStat(name: "Protein", value: Fmt.n(pro * grams / 100, 1) + " g")
                ToolStat(name: "Carbs", value: Fmt.n(carb * grams / 100, 1) + " g")
                ToolStat(name: "Fat", value: Fmt.n(fat * grams / 100, 1) + " g")
            }
            if link.paired {
                if logged == nil {
                    WideButton(title: "Log it in Moo as " + Self.mealNow(), icon: "plus") {
                        log(name, kcal: kcal, pro: pro, carb: carb, fat: fat)
                    }
                    .disabled(!(grams > 0) || note == "Logging…")
                } else {
                    WideButton(title: "Undo", icon: "arrow.uturn.backward", quiet: true) { undo() }
                }
            }
            if !note.isEmpty { Text(note).font(.footnote).foregroundStyle(.secondary) }
        }
        if let k = ToolNet.kept(g) { ToolFootnote(text: k) }
    }

    private func legend(_ name: String, _ g: Double, _ shade: Double) -> some View {
        HStack(spacing: 5) {
            Circle().fill(look.accent.color.opacity(shade)).frame(width: 7, height: 7)
            Text(name + " " + Fmt.n(g, 1) + " g").font(.caption).foregroundStyle(.secondary)
        }
    }

    private func takePending() {
        let d = UserDefaults.standard
        guard let p = d.string(forKey: "tools.food.pending") else { return }
        d.removeObject(forKey: "tools.food.pending")
        code = p
        Task { await lookUp() }
    }

    private func lookUp() async {
        let c = code.filter { $0.isNumber }
        guard c.count >= 8 else { return }
        Keyboard.hide()
        run += 1
        let mine = run
        busy = true
        note = ""
        logged = nil
        let g = await ToolNet.get("https://world.openfoodfacts.org/api/v2/product/\(c).json?fields=product_name,brands,quantity,nutriscore_grade,nutriments",
                                  keep: "food." + c)
        guard mine == run else { return }
        busy = false
        got = g
        if g.ok, let name = g.json["product"]["product_name"].string, !name.isEmpty { remember(c, name) }
    }

    private func remember(_ c: String, _ name: String) {
        var list = recent.filter { $0.code != c }
        list.insert(FoodSeen(code: c, name: name.replacingOccurrences(of: "\n", with: " ").replacingOccurrences(of: "|", with: " ")), at: 0)
        for old in list.dropFirst(8) { ToolNet.forget("food." + old.code) }
        recentRaw = list.prefix(8).map { $0.code + "|" + $0.name }.joined(separator: "\n")
    }

    private func log(_ name: String, kcal: Double, pro: Double, carb: Double, fat: Double) {
        guard grams.isFinite, grams > 0, note != "Logging…" else { return }
        let f = grams / 100
        let meal = Self.mealNow()
        let data: [String: Any] = ["kcal": (kcal * f).rounded(), "protein": (pro * f * 10).rounded() / 10,
                                   "carbs": (carb * f * 10).rounded() / 10, "fat": (fat * f * 10).rounded() / 10, "meal": meal]
        let entry: [String: Any] = ["kind": "meal", "text": name + ", " + Fmt.n(grams, 0) + " g", "data": data, "day": ToolDay.key()]
        note = "Logging…"
        Task {
            let got = await link.toolCall("/api/health/log", entry)
            if let id = got?["id"] as? Int {
                logged = id
                note = "In Moo's \(meal) for today."
                Haptic.done()
            } else {
                note = "Moo didn't answer: is her PC on?"
            }
        }
    }

    private func undo() {
        guard let id = logged else { return }
        logged = nil
        note = "Taken back out of Moo."
        Task { _ = await link.toolCall("/api/health/log/\(id)/undo", [:]) }
    }
}

struct IFSCTool: View {
    @AppStorage("tools.ifsc.code") private var code = ""
    @AppStorage("tools.ifsc.recent") private var recentRaw = ""
    @State private var got: ToolNet.Got?
    @State private var busy = false
    @State private var run = 0
    @ObservedObject private var look = Look.shared

    private var clean: String { code.uppercased().filter { $0.isLetter || $0.isNumber } }
    private var valid: Bool { clean.range(of: "^[A-Z]{4}0[A-Z0-9]{6}$", options: .regularExpression) != nil }
    private var recent: [String] { recentRaw.split(separator: ",").map(String.init) }

    var body: some View {
        ToolPage(title: "Bank IFSC") {
            ToolCard(title: "IFSC code") {
                HStack(spacing: 10) {
                    TextField("SBIN0000691", text: $code)
                        .textInputAutocapitalization(.characters)
                        .autocorrectionDisabled()
                        .font(.title3.monospacedDigit())
                        .submitLabel(.search)
                        .onSubmit { Task { await find() } }
                    Button("Find") { Task { await find() } }
                        .font(.subheadline.weight(.semibold))
                        .disabled(!valid)
                }
                if !code.isEmpty && !valid {
                    Text("11 characters: 4 letters, a 0, then 6 letters or numbers.").font(.caption).foregroundStyle(.secondary)
                }
            }
            if !recent.isEmpty {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 8) {
                        ForEach(recent, id: \.self) { c in
                            Button {
                                code = c
                                Task { await find() }
                            } label: { ToolChip(text: c, on: c == clean) }
                            .buttonStyle(.plain)
                        }
                    }
                    .padding(.vertical, 1)
                }
            }
            if busy { ToolWaiting(text: "Looking up the branch…") }
            if let g = got, !busy {
                if g.ok && g.json["BANK"].exists {
                    result(g)
                } else {
                    ToolCard { Text("No branch with that code (or no signal).").foregroundStyle(.secondary) }
                }
            }
            ToolFootnote(text: "Razorpay's open IFSC list, built from the RBI's. Check the code with the payee before you send money.")
        }
    }

    private func payChip(_ name: String, _ has: Bool) -> some View {
        let acc = look.accent.color
        return Label(name, systemImage: has ? "checkmark" : "xmark")
            .font(.subheadline.weight(.semibold)).lineLimit(1)
            .padding(.horizontal, 14).padding(.vertical, 8)
            .background(Pill().fill(has ? acc.opacity(0.22) : Color(uiColor: .tertiarySystemFill)))
            .overlay(Pill().stroke(has ? acc : Color.clear, lineWidth: 1.5))
            .accessibilityElement(children: .ignore)
            .accessibilityLabel(name + (has ? ": yes" : ": no"))
    }

    private func result(_ g: ToolNet.Got) -> some View {
        let j = g.json
        let bank = j["BANK"].string ?? ""
        let branch = j["BRANCH"].string ?? ""
        let city = j["CITY"].string ?? ""
        let place = [j["DISTRICT"].string, j["STATE"].string].compactMap { $0 }.filter { !$0.isEmpty }.joined(separator: ", ")
        return VStack(spacing: 14) {
            ToolCard {
                Text(bank).font(.title3.weight(.semibold)).fixedSize(horizontal: false, vertical: true)
                Text(branch).font(.headline).foregroundStyle(look.accent.color)
                Text(j["ADDRESS"].string ?? "").font(.subheadline).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                if !place.isEmpty { Text(place).font(.caption).foregroundStyle(.secondary) }
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 6) {
                        ForEach(["UPI", "IMPS", "NEFT", "RTGS"], id: \.self) { k in
                            payChip(k, j[k].bool == true)
                        }
                    }
                    .padding(.vertical, 1)
                }
            }
            ToolCard(title: "Codes") {
                ToolCopyRow(name: "IFSC", value: j["IFSC"].string ?? clean)
                if let m = j["MICR"].string, !m.isEmpty {
                    Divider()
                    ToolCopyRow(name: "MICR", value: m)
                }
                if let s = j["SWIFT"].string, !s.isEmpty {
                    Divider()
                    ToolCopyRow(name: "SWIFT", value: s)
                }
                if let c = j["CONTACT"].string, !c.isEmpty {
                    Divider()
                    ToolCopyRow(name: "Phone", value: c)
                }
            }
            WideButton(title: "Find the branch on Google Maps", icon: "map", quiet: true) { MapsLink.googleQuery(bank + " " + branch + " " + city) }
            if let k = ToolNet.kept(g) { ToolFootnote(text: k) }
        }
    }

    private func find() async {
        let c = clean
        guard c.range(of: "^[A-Z]{4}0[A-Z0-9]{6}$", options: .regularExpression) != nil else { return }
        Keyboard.hide()
        code = c
        run += 1
        let mine = run
        busy = true
        let g = await ToolNet.get("https://ifsc.razorpay.com/" + c, keep: "ifsc." + c)
        guard mine == run else { return }
        busy = false
        got = g
        if g.ok && g.json["BANK"].exists {
            var list = recent.filter { $0 != c }
            list.insert(c, at: 0)
            for old in list.dropFirst(8) { ToolNet.forget("ifsc." + old) }
            recentRaw = list.prefix(8).joined(separator: ",")
        }
    }
}

struct PinTool: View {
    @AppStorage("tools.pin.q") private var q = ""
    @AppStorage("tools.pin.recent") private var recentRaw = ""
    @State private var got: ToolNet.Got?
    @State private var asked = ""
    @State private var busy = false
    @State private var finding = false
    @State private var hereNote = ""
    @ObservedObject private var loc = ToolLocation.shared
    @ObservedObject private var look = Look.shared

    private static func isPin(_ s: String) -> Bool { s.count == 6 && s.allSatisfy { $0.isNumber } }

    var body: some View {
        ToolPage(title: "PIN codes") {
            ToolCard(title: "PIN code or post office") {
                HStack(spacing: 10) {
                    TextField("110001 or Connaught Place", text: $q)
                        .autocorrectionDisabled()
                        .submitLabel(.search)
                        .onSubmit { Task { await find() } }
                    Button("Find") { Task { await find() } }
                        .font(.subheadline.weight(.semibold))
                        .disabled(q.trimmingCharacters(in: .whitespaces).count < 3)
                }
                WideButton(title: finding ? "Finding where you are…" : "The PIN code where I am", icon: "location", quiet: true) {
                    Task { await here() }
                }
                .disabled(finding)
                if !hereNote.isEmpty { Text(hereNote).font(.caption).foregroundStyle(.secondary) }
            }
            if busy { ToolWaiting(text: "Asking India Post…") }
            if let g = got, !busy { results(g) }
            ToolFootnote(text: "India Post's directory, via postalpincode.in. Tap a post office to copy its address. The PIN where you are comes from Apple's maps.")
        }
    }

    @ViewBuilder private func results(_ g: ToolNet.Got) -> some View {
        let offices = g.json[0]["PostOffice"].array
        if offices.isEmpty {
            ToolCard { Text("Nothing for “\(asked)” (or no signal).").foregroundStyle(.secondary) }
        } else {
            let o = offices[0]
            let district = o["District"].string ?? ""
            let state = o["State"].string ?? ""
            ToolCard {
                if Self.isPin(asked) {
                    DotDigits(text: asked, dot: 5.4, gap: 2.3)
                    Text(district + ", " + state).font(.headline)
                    Text("\(offices.count) post offices share it").font(.subheadline).foregroundStyle(.secondary)
                } else {
                    Text("\(offices.count) post offices called “\(asked)”").font(.headline)
                }
            }
            ToolCard(title: "Post offices") {
                let shown = Array(offices.prefix(40))
                ForEach(0..<shown.count, id: \.self) { i in
                    office(shown[i])
                    if i < shown.count - 1 { Divider() }
                }
            }
            if let k = ToolNet.kept(g) { ToolFootnote(text: k) }
        }
    }

    private func office(_ o: J) -> some View {
        let name = o["Name"].string ?? ""
        let pin = o["Pincode"].string ?? asked
        let line = [o["BranchType"].string, o["DeliveryStatus"].string, Self.isPin(asked) ? nil : o["District"].string]
            .compactMap { $0 }.filter { !$0.isEmpty }.joined(separator: " · ")
        let address = name + ", " + (o["District"].string ?? "") + ", " + (o["State"].string ?? "") + " " + pin
        return Button {
            UIPasteboard.general.string = address
            Haptic.tap()
        } label: {
            HStack {
                VStack(alignment: .leading, spacing: 2) {
                    Text(name).font(.subheadline.weight(.semibold)).foregroundStyle(.primary)
                    Text(line).font(.caption).foregroundStyle(.secondary)
                }
                Spacer()
                Text(pin).font(.subheadline.monospacedDigit()).foregroundStyle(look.accent.color)
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .contextMenu {
            Button { UIPasteboard.general.string = address } label: { Label("Copy the address", systemImage: "doc.on.doc") }
            Button { MapsLink.googleQuery(name + " post office " + pin) } label: { Label("Google Maps", systemImage: "map") }
        }
    }

    private func find() async {
        let s = q.trimmingCharacters(in: .whitespaces)
        guard s.count >= 3 else { return }
        Keyboard.hide()
        busy = true
        asked = s
        let pin = Self.isPin(s)
        let url = pin ? "https://api.postalpincode.in/pincode/" + s : "https://api.postalpincode.in/postoffice/" + ToolNet.q(s)
        let g = await ToolNet.get(url, keep: pin ? "pin." + s : nil)
        guard asked == s else { return }
        busy = false
        got = g
        if pin && !g.json[0]["PostOffice"].array.isEmpty {
            var list = recentRaw.split(separator: ",").map(String.init).filter { $0 != s }
            list.insert(s, at: 0)
            for old in list.dropFirst(8) { ToolNet.forget("pin." + old) }
            recentRaw = list.prefix(8).joined(separator: ",")
        }
    }

    private func here() async {
        finding = true
        hereNote = ""
        loc.start()
        var tries = 0
        while loc.location == nil && !loc.denied && tries < 20 {
            try? await Task.sleep(nanoseconds: 500_000_000)
            tries += 1
        }
        let l = loc.location
        loc.stop()
        defer { finding = false }
        guard let l else {
            hereNote = loc.denied ? "Location is off for Kosmos: turn it on in Settings › Kosmos › Location." : "Couldn't find where you are."
            return
        }
        guard let p = (try? await CLGeocoder().reverseGeocodeLocation(l))?.first, let pc = p.postalCode else {
            hereNote = "No PIN code for this spot (or no signal)."
            return
        }
        q = pc.filter { $0.isNumber }
        await find()
    }
}
