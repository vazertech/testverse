import AVFoundation
import CoreImage
import CoreLocation
import CoreMotion
import MapKit
import SwiftUI

enum Torch {
    static func set(_ on: Bool, level: Double) {
        guard let d = AVCaptureDevice.default(for: .video), d.hasTorch else { return }
        do {
            try d.lockForConfiguration()
            defer { d.unlockForConfiguration() }
            if on {
                try d.setTorchModeOn(level: Float(max(0.05, min(1, level))))
            } else {
                d.torchMode = .off
            }
        } catch {}
    }
}

struct TorchTool: View {
    @State private var on = false
    @State private var level: Double = 1
    @State private var sos = false
    @State private var sosTask: Task<Void, Never>?
    @ObservedObject private var look = Look.shared

    private var has: Bool { AVCaptureDevice.default(for: .video)?.hasTorch ?? false }

    var body: some View {
        ToolPage(title: "Torch") {
            ToolCard {
                if has {
                    Button {
                        if sos { sos = false }
                        on.toggle()
                        Torch.set(on, level: level)
                        Haptic.bump()
                    } label: {
                        Image(systemName: on ? "flashlight.on.fill" : "flashlight.off.fill")
                            .font(.system(size: 54))
                            .foregroundStyle(on ? Color.white : Color.primary)
                            .frame(width: 170, height: 170)
                            .background(Circle().fill(on ? look.accent.color : Color(uiColor: .tertiarySystemFill)))
                            .shadow(color: on ? look.accent.color.opacity(0.5) : Color.clear, radius: 24)
                    }
                    .buttonStyle(ToolPress())
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 10)
                    HStack(spacing: 10) {
                        Image(systemName: "sun.min")
                        Slider(value: $level, in: 0.05...1)
                        Image(systemName: "sun.max")
                    }
                    .foregroundStyle(.secondary)
                    Toggle("SOS signal", isOn: $sos)
                } else {
                    Text("This phone has no torch.").foregroundStyle(.secondary)
                }
            }
            ToolFootnote(text: "The torch goes off when you leave this page. SOS flashes ··· ––– ··· until you turn it off.")
        }
        .onChange(of: level) { _, v in if on { Torch.set(true, level: v) } }
        .onChange(of: sos) { _, s in
            if s {
                on = false
                runSOS()
            } else {
                sosTask?.cancel()
                sosTask = nil
                Torch.set(on, level: level)
            }
        }
        .onDisappear {
            sosTask?.cancel()
            sosTask = nil
            Torch.set(false, level: 1)
        }
        .onReceive(NotificationCenter.default.publisher(for: UIApplication.didEnterBackgroundNotification)) { _ in
            on = false
            sos = false
        }
    }

    private func runSOS() {
        sosTask?.cancel()
        let lv = level
        sosTask = Task { @MainActor in
            let unit: UInt64 = 220_000_000
            let pattern: [(Bool, UInt64)] = [(true, 1), (false, 1), (true, 1), (false, 1), (true, 1), (false, 3),
                                             (true, 3), (false, 1), (true, 3), (false, 1), (true, 3), (false, 3),
                                             (true, 1), (false, 1), (true, 1), (false, 1), (true, 1), (false, 7)]
            while !Task.isCancelled {
                for step in pattern {
                    if Task.isCancelled { break }
                    Torch.set(step.0, level: lv)
                    try? await Task.sleep(nanoseconds: unit * step.1)
                }
            }
        }
    }
}

struct ToolPointer: Shape {
    func path(in r: CGRect) -> Path {
        var p = Path()
        p.move(to: CGPoint(x: r.midX, y: r.maxY))
        p.addLine(to: CGPoint(x: r.minX, y: r.minY))
        p.addLine(to: CGPoint(x: r.maxX, y: r.minY))
        p.closeSubpath()
        return p
    }
}

struct CompassDial: View {
    let acc: Color

    var body: some View {
        Canvas { ctx, size in
            let c = CGPoint(x: size.width / 2, y: size.height / 2)
            let r = min(size.width, size.height) / 2 - 4
            ctx.stroke(Path(ellipseIn: CGRect(x: c.x - r, y: c.y - r, width: 2 * r, height: 2 * r)),
                       with: .color(Color.primary.opacity(0.12)), lineWidth: 1)
            for i in 0..<72 {
                let a = Double(i) * 5 * Double.pi / 180
                let long = i % 6 == 0
                let r1 = r - (long ? 14 : 7)
                var p = Path()
                p.move(to: CGPoint(x: c.x + CGFloat(sin(a)) * r1, y: c.y - CGFloat(cos(a)) * r1))
                p.addLine(to: CGPoint(x: c.x + CGFloat(sin(a)) * r, y: c.y - CGFloat(cos(a)) * r))
                ctx.stroke(p, with: .color(i == 0 ? acc : Color.primary.opacity(long ? 0.6 : 0.25)), lineWidth: long ? 2 : 1)
            }
            let points: [(String, Double)] = [("N", 0), ("E", 90), ("S", 180), ("W", 270)]
            for m in points {
                let a = m.1 * Double.pi / 180
                let rr = r - 36
                ctx.draw(Text(m.0).font(.system(size: 20, weight: .semibold, design: .rounded)).foregroundStyle(m.0 == "N" ? acc : Color.primary),
                         at: CGPoint(x: c.x + CGFloat(sin(a)) * rr, y: c.y - CGFloat(cos(a)) * rr))
            }
            for d in stride(from: 30, to: 360, by: 30) where d % 90 != 0 {
                let a = Double(d) * Double.pi / 180
                let rr = r - 32
                ctx.draw(Text("\(d)").font(.system(size: 12, weight: .semibold)).monospacedDigit().foregroundStyle(Color.secondary),
                         at: CGPoint(x: c.x + CGFloat(sin(a)) * rr, y: c.y - CGFloat(cos(a)) * rr))
            }
        }
        .accessibilityHidden(true)
    }
}

struct CompassTool: View {
    @ObservedObject private var loc = ToolLocation.shared
    @State private var turn: Double = 0
    @State private var last: Double?
    @ObservedObject private var look = Look.shared

    private var heading: Double? {
        guard let h = loc.heading else { return nil }
        let v = h.trueHeading >= 0 ? h.trueHeading : h.magneticHeading
        return v >= 0 ? v : nil
    }

    static func name(_ h: Double) -> String {
        let n = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"]
        return n[Int((h + 11.25) / 22.5) % 16]
    }

    static func word(_ h: Double) -> String {
        let n = ["North", "North-east", "East", "South-east", "South", "South-west", "West", "North-west"]
        return n[Int((h + 22.5) / 45) % 8]
    }

    var body: some View {
        ToolPage(title: "Compass") {
            ToolCard {
                if let h = heading {
                    HStack(alignment: .lastTextBaseline, spacing: 10) {
                        DotDigits(text: "\(Int(h.rounded()) % 360)°", dot: 5.4, gap: 2.3)
                        Text(Self.name(h)).font(.title2.weight(.semibold)).foregroundStyle(look.accent.color)
                    }
                    .frame(maxWidth: .infinity)
                    Text(Self.word(h)).font(.subheadline).foregroundStyle(.secondary).frame(maxWidth: .infinity)
                }
                ZStack(alignment: .top) {
                    CompassDial(acc: look.accent.color)
                        .rotationEffect(.degrees(-turn))
                    ToolPointer().fill(look.accent.color).frame(width: 18, height: 14).offset(y: -10)
                }
                .frame(width: 280, height: 280)
                .frame(maxWidth: .infinity)
                .padding(.vertical, 12)
                if heading == nil {
                    Text(CLLocationManager.headingAvailable() ? "Hold the phone flat, away from metal…" : "This phone has no compass.")
                        .font(.footnote).foregroundStyle(.secondary)
                }
                if let l = loc.location {
                    Text(String(format: "%.5f, %.5f", l.coordinate.latitude, l.coordinate.longitude))
                        .font(.footnote.monospacedDigit()).foregroundStyle(.secondary).frame(maxWidth: .infinity)
                }
            }
            if loc.denied { LocationNeed() }
            ToolFootnote(text: "True north when the phone knows where it is, magnetic north if not. If it drifts, wave the phone in a figure 8.")
        }
        .onAppear { loc.start(heading: true) }
        .onDisappear { loc.stop(heading: true) }
        .onChange(of: heading) { _, h in
            guard let h else { return }
            if let p = last {
                var d = h - p
                if d > 180 { d -= 360 }
                if d < -180 { d += 360 }
                withAnimation(.easeOut(duration: 0.2)) { turn += d }
            } else {
                turn = h
            }
            last = h
        }
    }
}

@MainActor
final class Tilt: ObservableObject {
    @Published var x = 0.0
    @Published var y = 0.0
    @Published var z = -1.0
    private let m = CMMotionManager()

    var available: Bool { m.isDeviceMotionAvailable }

    func start() {
        guard m.isDeviceMotionAvailable, !m.isDeviceMotionActive else { return }
        m.deviceMotionUpdateInterval = 1.0 / 30
        m.startDeviceMotionUpdates(to: .main) { [weak self] d, _ in
            guard let g = d?.gravity else { return }
            let x = g.x, y = g.y, z = g.z
            MainActor.assumeIsolated {
                self?.x = x
                self?.y = y
                self?.z = z
            }
        }
    }

    func stop() { m.stopDeviceMotionUpdates() }
}

struct LevelTool: View {
    @StateObject private var tilt = Tilt()
    @ObservedObject private var look = Look.shared

    private func nearest(_ a: Double) -> Double {
        let r = a.truncatingRemainder(dividingBy: 90)
        if r > 45 { return r - 90 }
        if r < -45 { return r + 90 }
        return r
    }

    var body: some View {
        let flat = abs(tilt.z) > 0.8
        let ax = asin(max(-1, min(1, tilt.x))) * 180 / Double.pi
        let ay = asin(max(-1, min(1, tilt.y))) * 180 / Double.pi
        let edge = atan2(tilt.x, -tilt.y) * 180 / Double.pi
        let off = flat ? max(abs(ax), abs(ay)) : abs(nearest(edge))
        let level = off < 0.6
        ToolPage(title: "Level") {
            ToolCard {
                ZStack {
                    if flat { bubble(level) } else { line(edge, level) }
                }
                .frame(height: 290)
                .frame(maxWidth: .infinity)
                DotDigits(text: String(format: "%.1f°", off), dot: 5, gap: 2.2, color: level ? look.accent.color : Color.primary)
                    .frame(maxWidth: .infinity)
                Text(level ? "Level" : flat ? "Lay the phone on the surface" : "Hold the phone's edge along it")
                    .font(.subheadline.weight(.semibold))
                    .foregroundStyle(level ? look.accent.color : Color.secondary)
                    .frame(maxWidth: .infinity)
                if !tilt.available { Text("This phone can't measure tilt.").font(.footnote).foregroundStyle(.secondary) }
            }
            ToolFootnote(text: "Flat on a table it's a bubble; stood on its edge it's a line, for shelves and frames.")
        }
        .onAppear { tilt.start() }
        .onDisappear { tilt.stop() }
        .onChange(of: level) { _, l in if l { Haptic.bump() } }
    }

    private func bubble(_ level: Bool) -> some View {
        let big: CGFloat = 130
        var dx = CGFloat(-tilt.x) * 220, dy = CGFloat(tilt.y) * 220
        let len = (dx * dx + dy * dy).squareRoot(), most = big - 22
        if len > most {
            dx *= most / len
            dy *= most / len
        }
        return ZStack {
            Circle().stroke(Color.primary.opacity(0.15), lineWidth: 2).frame(width: 2 * big, height: 2 * big)
            Rectangle().fill(Color.primary.opacity(0.1)).frame(width: 2 * big, height: 1)
            Rectangle().fill(Color.primary.opacity(0.1)).frame(width: 1, height: 2 * big)
            Circle().stroke(Color.primary.opacity(0.35), lineWidth: 1.5).frame(width: 50, height: 50)
            Circle().fill(level ? look.accent.color : look.accent.color.opacity(0.55)).frame(width: 40, height: 40)
                .offset(x: dx, y: dy)
                .animation(.interactiveSpring(response: 0.25, dampingFraction: 0.8), value: dx)
        }
    }

    private func line(_ edge: Double, _ level: Bool) -> some View {
        ZStack {
            Rectangle().fill(Color.primary.opacity(0.15)).frame(width: 300, height: 1)
            Pill().fill(level ? look.accent.color : look.accent.color.opacity(0.55)).frame(width: 250, height: 8)
                .rotationEffect(.degrees(-nearest(edge)))
        }
    }
}

@MainActor
final class SoundMeter: ObservableObject {
    @Published var db: Double = 0
    @Published var peak: Double = 0
    @Published var history: [Double] = []
    @Published var allowed = true
    @Published var running = false
    private var rec: AVAudioRecorder?
    private var timer: Timer?
    private var before: (AVAudioSession.Category, AVAudioSession.Mode, AVAudioSession.CategoryOptions)?
    private var wanted = false

    func start() {
        guard !running else { return }
        wanted = true
        AVAudioApplication.requestRecordPermission { ok in
            Task { @MainActor in
                self.allowed = ok
                if ok && self.wanted { self.begin() }
            }
        }
    }

    private func begin() {
        guard !running else { return }
        let s = AVAudioSession.sharedInstance()
        before = (s.category, s.mode, s.categoryOptions)
        do {
            try s.setCategory(.playAndRecord, mode: .measurement, options: [.mixWithOthers, .defaultToSpeaker])
            try s.setActive(true)
            let settings: [String: Any] = [AVFormatIDKey: Int(kAudioFormatAppleLossless), AVSampleRateKey: 44_100.0,
                                           AVNumberOfChannelsKey: 1, AVEncoderAudioQualityKey: AVAudioQuality.min.rawValue]
            let r = try AVAudioRecorder(url: URL(fileURLWithPath: "/dev/null"), settings: settings)
            r.isMeteringEnabled = true
            guard r.record() else {
                stop()
                return
            }
            rec = r
            running = true
            timer = Timer.scheduledTimer(withTimeInterval: 0.1, repeats: true) { [weak self] _ in
                MainActor.assumeIsolated { self?.sample() }
            }
        } catch {
            stop()
        }
    }

    private func sample() {
        guard let r = rec else { return }
        r.updateMeters()
        let spl = max(0, min(120, Double(r.averagePower(forChannel: 0)) + 90))
        db = db == 0 ? spl : db * 0.7 + spl * 0.3
        peak = max(peak, db)
        history.append(db)
        if history.count > 80 { history.removeFirst(history.count - 80) }
    }

    func stop() {
        wanted = false
        timer?.invalidate()
        timer = nil
        rec?.stop()
        rec = nil
        running = false
        if let b = before {
            let s = AVAudioSession.sharedInstance()
            try? s.setActive(false, options: .notifyOthersOnDeactivation)
            try? s.setCategory(b.0, mode: b.1, options: b.2)
            before = nil
        }
    }
}

struct SoundTrace: View {
    let values: [Double]
    let acc: Color

    var body: some View {
        Canvas { ctx, size in
            let cols = 40, rows = 8
            let v = Array(values.suffix(cols))
            let dx = size.width / CGFloat(cols), dy = size.height / CGFloat(rows)
            let d = min(dx, dy) * 0.55
            for c in 0..<cols {
                let k = c - (cols - v.count)
                let val = k >= 0 ? v[k] : 0
                let lit = Int((min(1, max(0, (val - 20) / 80)) * Double(rows)).rounded())
                for r in 0..<rows {
                    let rect = CGRect(x: CGFloat(c) * dx + (dx - d) / 2, y: CGFloat(r) * dy + (dy - d) / 2, width: d, height: d)
                    ctx.fill(Path(ellipseIn: rect), with: .color(rows - r <= lit ? acc : Color.primary.opacity(0.08)))
                }
            }
        }
        .accessibilityHidden(true)
    }
}

struct SoundTool: View {
    @StateObject private var meter = SoundMeter()
    @ObservedObject private var bar = TabState.shared
    @ObservedObject private var look = Look.shared

    static func label(_ db: Double) -> String {
        if db < 30 { return "Very quiet" }
        if db < 50 { return "A quiet room" }
        if db < 65 { return "Talking" }
        if db < 80 { return "Busy street" }
        if db < 95 { return "Loud: limit your time" }
        return "Very loud: protect your ears"
    }

    var body: some View {
        ToolPage(title: "Sound meter") {
            if bar.inCall {
                ToolCard { Text("Not during a call with Moo: the call is using the microphone.").foregroundStyle(.secondary) }
            } else if !meter.allowed {
                ToolCard {
                    Text("The microphone is off for Kosmos. Turn it on in Settings › Kosmos › Microphone.").font(.subheadline)
                    WideButton(title: "Open Settings", icon: "gear", quiet: true) {
                        if let u = URL(string: UIApplication.openSettingsURLString) { UIApplication.shared.open(u) }
                    }
                }
            } else {
                ToolCard {
                    HStack(alignment: .lastTextBaseline, spacing: 8) {
                        DotDigits(text: "\(Int(meter.db.rounded()))", dot: 6, gap: 2.6)
                        Text("dB").font(.headline).foregroundStyle(.secondary)
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.top, 6)
                    Text(Self.label(meter.db)).font(.headline)
                        .foregroundStyle(meter.db >= 85 ? Skin.c(.orange) : look.accent.color)
                        .frame(maxWidth: .infinity)
                    DotMeter(value: meter.db / 120, count: 24).padding(.top, 4)
                    SoundTrace(values: meter.history, acc: look.accent.color).frame(height: 90)
                    HStack {
                        Text("Loudest \(Int(meter.peak.rounded())) dB").font(.footnote).foregroundStyle(.secondary)
                        Spacer()
                        Button(meter.running ? "Pause" : "Listen") {
                            if meter.running { meter.stop() } else { meter.start() }
                        }
                        .font(.subheadline.weight(.semibold))
                    }
                }
                ToolFootnote(text: "A rough guide: phone microphones aren't calibrated. Hours above 85 dB harm hearing.")
            }
        }
        .onAppear { if !bar.inCall { meter.start() } }
        .onDisappear { meter.stop() }
        .onChange(of: bar.inCall) { _, c in if c { meter.stop() } }
        .onReceive(NotificationCenter.default.publisher(for: UIApplication.didEnterBackgroundNotification)) { _ in meter.stop() }
    }
}

@MainActor
final class Altimeter: ObservableObject {
    @Published var rel: Double?
    @Published var kPa: Double?
    private let a = CMAltimeter()

    func start() {
        guard CMAltimeter.isRelativeAltitudeAvailable() else { return }
        a.startRelativeAltitudeUpdates(to: .main) { [weak self] d, _ in
            guard let d else { return }
            let r = d.relativeAltitude.doubleValue, p = d.pressure.doubleValue
            MainActor.assumeIsolated {
                self?.rel = r
                self?.kPa = p
            }
        }
    }

    func stop() { a.stopRelativeAltitudeUpdates() }
}

struct SpeedTool: View {
    @ObservedObject private var loc = ToolLocation.shared
    @StateObject private var alt = Altimeter()
    @State private var top = 0.0
    @State private var dist = 0.0
    @State private var last: CLLocation?
    @ObservedObject private var look = Look.shared

    var body: some View {
        let l = loc.location
        let kmh = max(0, (l?.speed ?? -1) * 3.6)
        ToolPage(title: "Speed") {
            ToolCard {
                HStack(alignment: .lastTextBaseline, spacing: 8) {
                    DotDigits(text: "\(Int(kmh.rounded()))", dot: 7, gap: 3)
                    Text("km/h").font(.headline).foregroundStyle(.secondary)
                }
                .frame(maxWidth: .infinity)
                .padding(.vertical, 8)
                DotMeter(value: kmh / 120, count: 24)
                HStack(spacing: 0) {
                    stat("Top", "\(Int(top.rounded())) km/h")
                    stat("Trip", dist >= 1000 ? "\(Fmt.n(dist / 1000, 2)) km" : "\(Int(dist)) m")
                    stat("Going", l.flatMap { $0.course >= 0 && $0.speed > 0.5 ? CompassTool.name($0.course) : nil } ?? "–")
                }
                WideButton(title: "Start a new trip", quiet: true) {
                    top = 0
                    dist = 0
                    last = nil
                    alt.stop()
                    alt.start()
                }
            }
            ToolCard(title: "Height") {
                HStack(spacing: 0) {
                    stat("Above sea", l.map { $0.verticalAccuracy >= 0 ? "\(Int($0.altitude.rounded())) m" : "–" } ?? "–")
                    stat("Climbed", alt.rel.map { String(format: "%+.1f m", $0) } ?? "–")
                    stat("Air", alt.kPa.map { "\(Int(($0 * 10).rounded())) hPa" } ?? "–")
                }
                Text("Climbed counts from the trip's start, from the air pressure; height above the sea is GPS's.")
                    .font(.caption).foregroundStyle(.secondary)
            }
            if loc.denied || l == nil { LocationNeed() }
        }
        .onAppear {
            loc.start()
            alt.start()
            UIApplication.shared.isIdleTimerDisabled = true
        }
        .onDisappear {
            loc.stop()
            alt.stop()
            UIApplication.shared.isIdleTimerDisabled = false
        }
        .onChange(of: loc.location) { _, new in track(new) }
    }

    private func track(_ l: CLLocation?) {
        guard let l, l.horizontalAccuracy >= 0, l.horizontalAccuracy < 40,
              abs(l.timestamp.timeIntervalSinceNow) < 15 else { return }
        if l.speed >= 0 { top = max(top, l.speed * 3.6) }
        if let p = last {
            let d = l.distance(from: p)
            if d >= max(5, l.horizontalAccuracy) {
                dist += d
                last = l
            }
        } else {
            last = l
        }
    }

    private func stat(_ name: String, _ value: String) -> some View {
        VStack(alignment: .leading, spacing: 3) {
            Text(name).font(.system(size: 11, weight: .semibold)).monospacedDigit().foregroundStyle(.secondary)
            Text(value).font(.headline.monospacedDigit()).lineLimit(1).minimumScaleFactor(0.7)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

enum PlusCode {
    private static let alphabet = Array("23456789CFGHJMPQRVWX")

    static func encode(_ lat: Double, _ lon: Double) -> String {
        var la = min(Int(((min(90, max(-90, lat)) + 90) * 8000).rounded(.down)), 180 * 8000 - 1)
        var lo = Int(((lon + 180) * 8000).rounded(.down)) % (360 * 8000)
        if lo < 0 { lo += 360 * 8000 }
        var out: [Character] = []
        for _ in 0..<5 {
            out.insert(alphabet[lo % 20], at: 0)
            out.insert(alphabet[la % 20], at: 0)
            la /= 20
            lo /= 20
        }
        var s = String(out)
        s.insert("+", at: s.index(s.startIndex, offsetBy: 8))
        return s
    }
}

enum MapsLink {
    static func ll(_ c: CLLocationCoordinate2D) -> String { String(format: "%.6f,%.6f", c.latitude, c.longitude) }

    @MainActor
    static func apple(_ c: CLLocationCoordinate2D, name: String, directions: Bool = false) {
        let q = ToolNet.q(name)
        let s = directions ? "https://maps.apple.com/?daddr=\(ll(c))" : "https://maps.apple.com/?ll=\(ll(c))&q=\(q)"
        if let u = URL(string: s) { UIApplication.shared.open(u) }
    }

    @MainActor
    static func google(_ c: CLLocationCoordinate2D, directions: Bool = false) {
        let p = ll(c)
        if let app = URL(string: directions ? "comgooglemaps://?daddr=\(p)&directionsmode=driving" : "comgooglemaps://?q=\(p)&center=\(p)&zoom=16"),
           UIApplication.shared.canOpenURL(app) {
            UIApplication.shared.open(app)
        } else if let web = URL(string: directions ? "https://www.google.com/maps/dir/?api=1&destination=\(p)"
                                                   : "https://www.google.com/maps/search/?api=1&query=\(p)") {
            UIApplication.shared.open(web)
        }
    }

    @MainActor
    static func googleSearch(_ what: String, near c: CLLocationCoordinate2D) {
        let q = ToolNet.q(what)
        let p = String(format: "%.3f,%.3f", c.latitude, c.longitude)
        if let app = URL(string: "comgooglemaps://?q=\(q)&center=\(p)&zoom=14"), UIApplication.shared.canOpenURL(app) {
            UIApplication.shared.open(app)
        } else if let web = URL(string: "https://www.google.com/maps/search/\(q)/@\(p),14z") {
            UIApplication.shared.open(web)
        }
    }
}

struct HereTool: View {
    @ObservedObject private var loc = ToolLocation.shared
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var places = Places.shared
    @State private var address = ""
    @State private var landmark = ""
    @State private var area = ""
    @State private var typed: String?
    @State private var dayNote = ""
    @State private var added: Added?
    @State private var adding = false
    @State private var newPlace: PlacePicker.Spot?
    @State private var cam: MapCameraPosition = .userLocation(fallback: .automatic)
    @State private var copied = ""
    @ObservedObject private var look = Look.shared

    private enum Added {
        case sent(String)
        case queued(String)
    }

    private var spot: String {
        guard let c = loc.location?.coordinate else { return "" }
        return "\(Int(c.latitude * 2000)),\(Int(c.longitude * 2000))"
    }

    private var savedHere: Places.Place? {
        guard let l = loc.location else { return nil }
        let slack = max(0, min(l.horizontalAccuracy, 100))
        return places.places
            .filter { CLLocation(latitude: $0.lat, longitude: $0.lon).distance(from: l) <= Double($0.radius ?? 150) + slack }
            .min { CLLocation(latitude: $0.lat, longitude: $0.lon).distance(from: l) < CLLocation(latitude: $1.lat, longitude: $1.lon).distance(from: l) }
    }

    private var suggested: String {
        if let p = savedHere { return "At " + p.name }
        if !area.isEmpty { return "At " + area }
        guard let c = loc.location?.coordinate else { return "" }
        return "At " + PlusCode.encode(c.latitude, c.longitude)
    }

    private var dayLine: Binding<String> {
        Binding(get: { typed ?? suggested }, set: { typed = $0 })
    }

    var body: some View {
        ToolPage(title: "My location") {
            if let l = loc.location {
                let c = l.coordinate
                let ll = String(format: "%.6f, %.6f", c.latitude, c.longitude)
                Map(position: $cam) {
                    UserAnnotation()
                }
                .mapControls { MapCompass() }
                .frame(height: 220)
                .clipShape(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous))
                ToolCard(title: "Where you are") {
                    if !address.isEmpty { Text(address).font(.headline).fixedSize(horizontal: false, vertical: true) }
                    copyRow("Coordinates", ll)
                    Divider()
                    copyRow("Plus Code", PlusCode.encode(c.latitude, c.longitude))
                    Text("±\(Int(l.horizontalAccuracy.rounded())) m" + (l.verticalAccuracy >= 0 ? " · \(Int(l.altitude.rounded())) m above the sea" : ""))
                        .font(.caption).foregroundStyle(.secondary)
                }
                dayCard(l)
                ToolCard(title: "Open or send") {
                    HStack(spacing: 10) {
                        WideButton(title: "Apple Maps", icon: "map", quiet: true) { MapsLink.apple(c, name: "Here") }
                        WideButton(title: "Google Maps", icon: "globe", quiet: true) { MapsLink.google(c) }
                    }
                    ShareLink(item: (address.isEmpty ? "" : address + "\n") + "https://maps.google.com/?q=" + MapsLink.ll(c)) {
                        Label("Share where I am", systemImage: "square.and.arrow.up")
                            .font(.headline)
                            .frame(maxWidth: .infinity, minHeight: 50)
                            .foregroundStyle(.white)
                            .background(Pill().fill(look.accent.color))
                    }
                }
                ToolFootnote(text: "The Plus Code is worked out on the phone and works in Google Maps, even where there's no street address.")
            } else {
                LocationNeed()
            }
        }
        .onAppear { loc.start() }
        .onDisappear { loc.stop() }
        .task(id: spot) { await lookUp() }
        .sheet(item: $newPlace) { s in
            NavigationStack {
                PlaceForm(new: s) {
                    newPlace = nil
                    dayNote = "Saved as a place: arriving and leaving there go into your journal."
                    Haptic.done()
                }
                .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Cancel") { newPlace = nil } } }
            }
        }
    }

    private func dayCard(_ l: CLLocation) -> some View {
        ToolCard(title: "Today") {
            TextField("At…", text: dayLine)
                .font(.headline)
                .textInputAutocapitalization(.sentences)
                .submitLabel(.done)
                .padding(.horizontal, 14).padding(.vertical, 12)
                .paperCard(16)
            Text(link.paired && !link.on
                 ? "Her PC is away: it waits on this phone and goes into today when she's back."
                 : "Goes into your Moo journal with the time now.")
                .font(.caption).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            WideButton(title: adding ? "Adding…" : "Add to today", icon: "calendar.badge.plus") { addToday() }
                .disabled(adding)
            WideButton(title: "Save as a place", icon: "mappin.and.ellipse", quiet: true) { saveHere(l) }
            if !dayNote.isEmpty {
                HStack(alignment: .firstTextBaseline, spacing: 10) {
                    Text(dayNote).font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                    Spacer(minLength: 4)
                    if added != nil {
                        Button("Undo") { undoAdd() }
                            .font(.footnote.weight(.semibold)).foregroundStyle(look.accent.color)
                            .buttonStyle(.plain)
                    }
                }
            }
            if let p = savedHere {
                Text("You're at \(p.name), one of your places.").font(.caption).foregroundStyle(.secondary)
            } else if l.horizontalAccuracy > 100 {
                Text("Your location is rough right now (±\(Int(l.horizontalAccuracy)) m): a place saved here may sit a little off.")
                    .font(.caption).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
        }
    }

    private func addToday() {
        let text = (typed ?? suggested).trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty, !adding else { return }
        Keyboard.hide()
        guard link.paired else {
            dayNote = "Pair this phone with Moo first (You › Setup), then it goes into your day."
            added = nil
            return
        }
        adding = true
        Haptic.tap()
        Task {
            let body: [String: Any] = ["kind": "did", "text": text]
            if link.on, let got = await link.toolCall("/api/journal", body), let ref = got["id"] as? String {
                added = .sent(ref)
                dayNote = "Added to today: \(text)."
                Haptic.done()
            } else if let data = try? JSONSerialization.data(withJSONObject: body),
                      let id = Outbox.add(method: "POST", path: "/api/journal", query: nil, body: data) {
                link.outboxChanged()
                added = .queued(id)
                dayNote = "Her PC is away: kept on this phone with the time now. It goes into today when she's back."
                Task { await link.flush() }
            } else {
                added = nil
                dayNote = "It couldn't be kept on the phone. Try again."
            }
            adding = false
        }
    }

    private func undoAdd() {
        guard let a = added else { return }
        added = nil
        Haptic.tap()
        switch a {
        case let .queued(id):
            if Outbox.all().contains(where: { $0.id == id }) {
                Outbox.remove(id)
                link.outboxChanged()
                dayNote = "Taken back."
            } else {
                dayNote = "It had already gone to Moo: take it off on the Journal page."
            }
        case let .sent(ref):
            Task {
                let got = await link.toolCall("/api/journal/\(ref)/undo", [:])
                dayNote = got != nil ? "Taken off today." : "Moo didn't answer: take it off on the Journal page."
            }
        }
    }

    private func saveHere(_ l: CLLocation) {
        Keyboard.hide()
        newPlace = PlacePicker.Spot(id: "here-\(spot)", name: landmark, detail: address,
                                    lat: l.coordinate.latitude, lon: l.coordinate.longitude, kind: "other")
    }

    private func lookUp() async {
        guard let l = loc.location else { return }
        guard let p = (try? await CLGeocoder().reverseGeocodeLocation(l))?.first else { return }
        var parts: [String] = []
        for s in [p.name, p.subLocality, p.locality, p.administrativeArea, p.postalCode] {
            if let s, !s.isEmpty, !parts.contains(s) { parts.append(s) }
        }
        address = parts.joined(separator: ", ")
        let first = p.areasOfInterest?.first ?? p.name ?? ""
        landmark = first
        var near: [String] = []
        for s in [first, p.subLocality ?? p.locality ?? ""] where !s.isEmpty && !near.contains(s) { near.append(s) }
        area = near.joined(separator: ", ")
    }

    private func copyRow(_ name: String, _ value: String) -> some View {
        Button {
            UIPasteboard.general.string = value
            copied = name
            Haptic.tap()
        } label: {
            HStack {
                VStack(alignment: .leading, spacing: 2) {
                    Text(name).font(.caption.weight(.semibold)).foregroundStyle(.secondary)
                    Text(value).font(.body.monospacedDigit()).foregroundStyle(.primary)
                }
                Spacer()
                Image(systemName: copied == name ? "checkmark" : "doc.on.doc").foregroundStyle(look.accent.color)
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

enum CodeKinds {
    static let all: [AVMetadataObject.ObjectType] = [.qr, .ean13, .ean8, .upce, .code128, .code39, .code93, .pdf417, .dataMatrix, .aztec, .itf14]
    static let products: [AVMetadataObject.ObjectType] = [.ean13, .ean8, .upce, .code128]

    static func name(_ t: AVMetadataObject.ObjectType) -> String {
        switch t {
        case .qr: return "QR code"
        case .ean13: return "EAN-13"
        case .ean8: return "EAN-8"
        case .upce: return "UPC-E"
        case .code128: return "Code 128"
        case .code39: return "Code 39"
        case .code93: return "Code 93"
        case .pdf417: return "PDF417"
        case .dataMatrix: return "Data Matrix"
        case .aztec: return "Aztec"
        case .itf14: return "ITF-14"
        default: return "Code"
        }
    }
}

final class ScanDelegate: NSObject, AVCaptureMetadataOutputObjectsDelegate {
    var onFound: (String, String) -> Void
    private var at = Date.distantPast

    init(onFound: @escaping (String, String) -> Void) {
        self.onFound = onFound
    }

    func metadataOutput(_ output: AVCaptureMetadataOutput, didOutput objects: [AVMetadataObject], from connection: AVCaptureConnection) {
        guard let o = objects.first as? AVMetadataMachineReadableCodeObject, let s = o.stringValue,
              Date().timeIntervalSince(at) > 1.2 else { return }
        at = Date()
        onFound(s, CodeKinds.name(o.type))
    }
}

final class ScanView: UIView {
    override class var layerClass: AnyClass { AVCaptureVideoPreviewLayer.self }
    private let session = AVCaptureSession()
    private static let queue = DispatchQueue(label: "moo.scan")

    func start(kinds: [AVMetadataObject.ObjectType], delegate: ScanDelegate) {
        guard let preview = layer as? AVCaptureVideoPreviewLayer else { return }
        preview.session = session
        preview.videoGravity = .resizeAspectFill
        guard let cam = AVCaptureDevice.default(for: .video), let input = try? AVCaptureDeviceInput(device: cam),
              session.canAddInput(input) else { return }
        session.addInput(input)
        let out = AVCaptureMetadataOutput()
        guard session.canAddOutput(out) else { return }
        session.addOutput(out)
        out.setMetadataObjectsDelegate(delegate, queue: .main)
        out.metadataObjectTypes = kinds.filter { out.availableMetadataObjectTypes.contains($0) }
        let s = session
        ScanView.queue.async { s.startRunning() }
    }

    func stop() {
        let s = session
        ScanView.queue.async { s.stopRunning() }
    }
}

struct CodeScanner: UIViewRepresentable {
    var kinds: [AVMetadataObject.ObjectType] = CodeKinds.all
    var onFound: (String, String) -> Void

    func makeCoordinator() -> ScanDelegate { ScanDelegate(onFound: onFound) }

    func makeUIView(context: Context) -> ScanView {
        let v = ScanView()
        v.start(kinds: kinds, delegate: context.coordinator)
        return v
    }

    func updateUIView(_ v: ScanView, context: Context) {
        context.coordinator.onFound = onFound
    }

    static func dismantleUIView(_ v: ScanView, coordinator: ScanDelegate) {
        v.stop()
    }
}

struct CameraGate<Content: View>: View {
    @ViewBuilder let content: () -> Content
    @State private var status = AVCaptureDevice.authorizationStatus(for: .video)

    var body: some View {
        switch status {
        case .authorized:
            content()
        case .notDetermined:
            ToolCard {
                Text("Moo uses the camera here only to read codes; nothing is recorded.").font(.subheadline)
                WideButton(title: "Allow the camera", icon: "camera") {
                    Task {
                        _ = await AVCaptureDevice.requestAccess(for: .video)
                        status = AVCaptureDevice.authorizationStatus(for: .video)
                    }
                }
            }
        default:
            ToolCard {
                Text("The camera is off for Kosmos. Turn it on in Settings › Kosmos › Camera.").font(.subheadline)
                WideButton(title: "Open Settings", icon: "gear", quiet: true) {
                    if let u = URL(string: UIApplication.openSettingsURLString) { UIApplication.shared.open(u) }
                }
            }
        }
    }
}

struct ScanCorners: View {
    let acc: Color

    var body: some View {
        GeometryReader { g in
            let w = g.size.width, h = g.size.height
            let l: CGFloat = 28
            Path { p in
                p.move(to: CGPoint(x: 0, y: l))
                p.addLine(to: CGPoint(x: 0, y: 0))
                p.addLine(to: CGPoint(x: l, y: 0))
                p.move(to: CGPoint(x: w - l, y: 0))
                p.addLine(to: CGPoint(x: w, y: 0))
                p.addLine(to: CGPoint(x: w, y: l))
                p.move(to: CGPoint(x: w, y: h - l))
                p.addLine(to: CGPoint(x: w, y: h))
                p.addLine(to: CGPoint(x: w - l, y: h))
                p.move(to: CGPoint(x: l, y: h))
                p.addLine(to: CGPoint(x: 0, y: h))
                p.addLine(to: CGPoint(x: 0, y: h - l))
            }
            .stroke(acc, style: StrokeStyle(lineWidth: 4, lineCap: .round, lineJoin: .round))
        }
        .allowsHitTesting(false)
    }
}

struct CodeInfo {
    var title = "Text"
    var main = ""
    var rows: [(String, String)] = []
    var url: URL?
    var action = ""
    var copy = ""
    var isProduct = false

    init(_ s: String) {
        main = s
        copy = s
        let low = s.lowercased()
        if low.hasPrefix("upi://"), let c = URLComponents(string: s) {
            var q: [String: String] = [:]
            for item in c.queryItems ?? [] where q[item.name.lowercased()] == nil { q[item.name.lowercased()] = item.value ?? "" }
            title = "UPI payment"
            main = (q["pn"] ?? "").isEmpty ? (q["pa"] ?? "UPI") : (q["pn"] ?? "")
            if let pa = q["pa"], !pa.isEmpty {
                rows.append(("UPI ID", pa))
                copy = pa
            }
            if let am = q["am"], !am.isEmpty { rows.append(("Amount", "₹" + am)) }
            if let tn = q["tn"], !tn.isEmpty { rows.append(("Note", tn)) }
            url = URL(string: s)
            action = "Pay with a UPI app"
        } else if low.hasPrefix("http://") || low.hasPrefix("https://") {
            title = "Link"
            url = URL(string: s)
            action = "Open the link"
            if let h = url?.host { rows.append(("Site", h)) }
        } else if low.hasPrefix("wifi:") {
            title = "Wi-Fi"
            let f = CodeInfo.fields(String(s.dropFirst(5)))
            main = f["S"] ?? "A Wi-Fi network"
            if let t = f["T"], !t.isEmpty { rows.append(("Security", t)) }
            if let p = f["P"], !p.isEmpty {
                rows.append(("Password", p))
                copy = p
            }
        } else if low.hasPrefix("tel:") {
            title = "Phone number"
            main = String(s.dropFirst(4))
            copy = main
            url = URL(string: s)
            action = "Call"
        } else if low.hasPrefix("mailto:") {
            title = "Email"
            main = String(s.dropFirst(7))
            copy = main
            url = URL(string: s)
            action = "Write an email"
        } else if low.hasPrefix("geo:") {
            title = "Place"
            let ll = s.dropFirst(4).split(separator: "?").first.map(String.init) ?? ""
            url = URL(string: "https://maps.apple.com/?ll=\(ll)")
            action = "Open in Maps"
        } else if s.count >= 8 && s.count <= 14 && s.allSatisfy({ $0.isNumber }) {
            title = "Product barcode"
            isProduct = true
        }
    }

    static func fields(_ s: String) -> [String: String] {
        var parts: [String] = []
        var cur = ""
        var escaped = false
        for ch in s {
            if escaped {
                cur.append(ch)
                escaped = false
            } else if ch == "\\" {
                escaped = true
            } else if ch == ";" {
                parts.append(cur)
                cur = ""
            } else {
                cur.append(ch)
            }
        }
        if !cur.isEmpty { parts.append(cur) }
        var out: [String: String] = [:]
        for p in parts {
            guard let i = p.firstIndex(of: ":") else { continue }
            out[String(p[..<i]).uppercased()] = String(p[p.index(after: i)...])
        }
        return out
    }
}

struct CodeResult: View {
    let text: String
    let kind: String
    let again: () -> Void
    @ObservedObject private var look = Look.shared

    var body: some View {
        let info = CodeInfo(text)
        ToolCard(title: kind.isEmpty ? info.title : "\(info.title) · \(kind)") {
            Text(info.main).font(.headline).textSelection(.enabled).fixedSize(horizontal: false, vertical: true)
            ForEach(0..<info.rows.count, id: \.self) { i in
                HStack(alignment: .firstTextBaseline) {
                    Text(info.rows[i].0).foregroundStyle(.secondary)
                    Spacer()
                    Text(info.rows[i].1).fontWeight(.semibold).textSelection(.enabled).multilineTextAlignment(.trailing)
                }
                .font(.subheadline)
            }
            if let u = info.url, !info.action.isEmpty {
                WideButton(title: info.action, icon: "arrow.up.right") { UIApplication.shared.open(u) }
            }
            if info.isProduct {
                WideButton(title: "Food facts for it", icon: "barcode.viewfinder", quiet: true) {
                    UserDefaults.standard.set(text, forKey: "tools.food.pending")
                    TabState.shared.tool = "food"
                }
            }
            HStack(spacing: 10) {
                WideButton(title: "Copy", icon: "doc.on.doc", quiet: true) {
                    UIPasteboard.general.string = info.copy
                    Haptic.tap()
                }
                ShareLink(item: text) {
                    Label("Share", systemImage: "square.and.arrow.up")
                        .font(.headline)
                        .frame(maxWidth: .infinity, minHeight: 50)
                        .foregroundStyle(.primary)
                        .background(Pill().fill(Color(uiColor: .tertiarySystemFill)))
                }
            }
            WideButton(title: "Scan another", icon: "qrcode.viewfinder") { again() }
        }
    }
}

enum QRMaker {
    private static let context = CIContext()

    static func image(_ text: String) -> UIImage? {
        guard !text.isEmpty, let data = text.data(using: .utf8), let f = CIFilter(name: "CIQRCodeGenerator") else { return nil }
        f.setValue(data, forKey: "inputMessage")
        f.setValue("M", forKey: "inputCorrectionLevel")
        guard let out = f.outputImage?.transformed(by: CGAffineTransform(scaleX: 10, y: 10)),
              let cg = context.createCGImage(out, from: out.extent) else { return nil }
        return UIImage(cgImage: cg)
    }

    static func wifi(_ name: String, _ password: String) -> String {
        func esc(_ s: String) -> String {
            var out = ""
            for ch in s {
                if "\\;,:\"".contains(ch) { out.append("\\") }
                out.append(ch)
            }
            return out
        }
        return password.isEmpty ? "WIFI:T:nopass;S:\(esc(name));;" : "WIFI:T:WPA;S:\(esc(name));P:\(esc(password));;"
    }
}

struct QRTool: View {
    @State private var mode = 0
    @State private var found: String?
    @State private var foundKind = ""
    @AppStorage("tools.qr.history") private var historyRaw = ""
    @AppStorage("tools.qr.text") private var make = ""
    @State private var wifiName = ""
    @State private var wifiPass = ""
    @ObservedObject private var look = Look.shared

    private var history: [String] { historyRaw.split(separator: "\n").map(String.init) }

    var body: some View {
        ToolPage(title: "QR & barcodes") {
            Picker("Mode", selection: $mode) {
                Text("Scan").tag(0)
                Text("Make").tag(1)
            }
            .pickerStyle(.segmented)
            if mode == 0 { scanView } else { makeView }
        }
    }

    @ViewBuilder private var scanView: some View {
        if let s = found {
            CodeResult(text: s, kind: foundKind) { found = nil }
        } else {
            CameraGate {
                CodeScanner { s, k in
                    found = s
                    foundKind = k
                    remember(s)
                    Haptic.done()
                }
                .frame(height: 320)
                .clipShape(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous))
                .overlay(ScanCorners(acc: look.accent.color).padding(44))
            }
            Text("Point at a QR code or a barcode: UPI, Wi-Fi, links and products read straight away.")
                .font(.footnote).foregroundStyle(.secondary).frame(maxWidth: .infinity, alignment: .leading)
        }
        if !history.isEmpty {
            ToolCard(title: "Recent") {
                ForEach(history, id: \.self) { h in
                    Button {
                        found = h
                        foundKind = ""
                    } label: {
                        Text(h).font(.subheadline).foregroundStyle(.primary).lineLimit(1)
                            .frame(maxWidth: .infinity, alignment: .leading)
                    }
                    .buttonStyle(.plain)
                    if h != history.last { Divider() }
                }
            }
        }
    }

    @ViewBuilder private var makeView: some View {
        ToolCard(title: "Text or link") {
            TextField("Type or paste", text: $make, axis: .vertical).lineLimit(1...5)
        }
        if let img = QRMaker.image(make) {
            ToolCard {
                Image(uiImage: img).interpolation(.none).resizable().scaledToFit()
                    .frame(width: 220, height: 220)
                    .padding(14)
                    .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(Color.white))
                    .frame(maxWidth: .infinity)
                ShareLink(item: Image(uiImage: img), preview: SharePreview("QR code", image: Image(uiImage: img))) {
                    Label("Share the code", systemImage: "square.and.arrow.up")
                        .font(.headline)
                        .frame(maxWidth: .infinity, minHeight: 50)
                        .foregroundStyle(.white)
                        .background(Pill().fill(look.accent.color))
                }
            }
        }
        ToolCard(title: "Wi-Fi for guests") {
            TextField("Network name", text: $wifiName).textInputAutocapitalization(.never).autocorrectionDisabled()
            Divider()
            TextField("Password", text: $wifiPass).textInputAutocapitalization(.never).autocorrectionDisabled()
            WideButton(title: "Make a Wi-Fi code", icon: "wifi", quiet: true) {
                make = QRMaker.wifi(wifiName, wifiPass)
                Keyboard.hide()
            }
            .disabled(wifiName.isEmpty)
            Text("Guests point their camera at it to join; the code stays on this phone.").font(.caption).foregroundStyle(.secondary)
        }
    }

    private func remember(_ s: String) {
        let one = s.replacingOccurrences(of: "\r", with: " ").replacingOccurrences(of: "\n", with: " ")
        let list = [one] + history.filter { $0 != one }
        historyRaw = list.prefix(8).joined(separator: "\n")
    }
}
