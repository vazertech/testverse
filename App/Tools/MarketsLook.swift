import SwiftUI

enum MktInk {
    private static func two(_ l: (Double, Double, Double), _ d: (Double, Double, Double)) -> Color {
        Color(uiColor: UIColor { t in
            let c = t.userInterfaceStyle == .dark ? d : l
            return UIColor(red: c.0, green: c.1, blue: c.2, alpha: 1)
        })
    }
    private static let green = two((0.067, 0.529, 0.251), (0.36, 0.82, 0.50))
    private static let brick = two((0.76, 0.17, 0.13), (1.00, 0.50, 0.44))
    private static let amber = two((0.62, 0.40, 0.02), (0.98, 0.76, 0.35))
    private static let rose = Color(red: 1.0, green: 0.53, blue: 0.47)
    static var up: Color { Skin.v2 ? Skin.ink : green }
    static var down: Color { Skin.v2 ? Skin.act : brick }
    static var warm: Color { Skin.v2 ? Skin.mut : amber }
    static var upTop: Color { Skin.v2 ? .white : MoneyLook.lime }
    static var downTop: Color { Skin.v2 ? Color(uiColor: Skin.ui(0xFF4B63)) : rose }
    static var ground: Color { .black }
    static var quiet: Color { Color.white.opacity(Skin.v2 ? 0.72 : 0.55) }
    static let soft = Color.primary.opacity(0.06)

    static func of(_ v: Double?, top: Bool = false) -> Color {
        guard let v, abs(v) > 0.000_01 else { return top ? quiet : .secondary }
        return v > 0 ? (top ? upTop : up) : (top ? downTop : down)
    }
}

enum MktWhen {
    static var zone: TimeZone { MktMade.shot ? TimeZone(identifier: "Asia/Kolkata")! : .current }
    static func show(_ d: Date, _ f: String) -> String {
        let x = DateFormatter()
        x.locale = Locale(identifier: "en_GB"); x.timeZone = zone; x.dateFormat = f
        return x.string(from: d)
    }
    static func same(_ a: Date, _ b: Date) -> Bool { show(a, "yyyyMMdd") == show(b, "yyyyMMdd") }
    static func time(_ d: Date, _ now: Date = Markets.now) -> String { show(d, same(d, now) ? "HH:mm" : abs(d.timeIntervalSince(now)) < 6 * 86_400 ? "EEE HH:mm" : "d MMM HH:mm") }
    static func ago(_ d: Date, dayOnly: Bool = false, _ now: Date = Markets.now) -> String {
        let m = now.timeIntervalSince(d) / 60
        if dayOnly { return same(d, now) ? "Today" : show(d, "d MMM") }
        if m < 1 { return "now" }
        if m < 60 { return "\(Int(m)) min" }
        if m < 60 * 20 { return "\(Int(m / 60)) h" }
        return show(d, "d MMM")
    }
    static func day(_ key: String, _ m: Mkt, _ now: Date = Markets.now) -> String {
        if key == MktClock.key(now, m) { return "Today" }
        let x = DateFormatter(), y = DateFormatter()
        for f in [x, y] { f.locale = Locale(identifier: "en_GB"); f.timeZone = TimeZone(identifier: "UTC") }
        x.dateFormat = "yyyy-MM-dd"
        guard let d = x.date(from: key) else { return key }
        y.dateFormat = key.prefix(4) == MktClock.key(now, m).prefix(4) || abs(d.timeIntervalSince(now)) < 120 * 86_400 ? "EEE d MMM" : "d MMM yyyy"
        return y.string(from: d)
    }
    static func state(_ m: Mkt, _ board: MktBoard = .shares, _ now: Date = Markets.now) -> (open: Bool, says: String, why: String?) {
        switch MktClock.state(now, m, board) {
        case .open(let until, let note): return (true, "Open until \(time(until, now))", note)
        case .before(let opens): return (false, "Opens at \(time(opens, now))", nil)
        case .shut(let why, let opens): return (false, opens.map { "Opens \(time($0, now))" } ?? "Closed", why)
        }
    }
}

struct MktPage<Top: View, Sheet: View>: View {
    var title: String
    var folds = false
    @ViewBuilder var top: () -> Top
    @ViewBuilder var sheet: () -> Sheet

    var body: some View {
        Group {
            if folds { MktFoldPage(top: top(), sheet: sheet()) } else { still }
        }
        .background(TopBar.ground)
        .navigationTitle(title)
        .navigationBarTitleDisplayMode(.inline)
        .navGround()
    }
    private var still: some View {
        VStack(spacing: 0) {
            top().frame(maxWidth: .infinity, alignment: .leading).background(TopBar.ground)
            ScrollView {
                VStack(alignment: .leading, spacing: 14) { sheet() }
                    .padding(.horizontal, 16).padding(.top, 18).padding(.bottom, 32)
                    .frame(maxWidth: .infinity, alignment: .leading)
            }
            .scrollDismissesKeyboard(.immediately)
            .onSheet()
        }
    }
}

struct MktChart: View {
    let values: [Double]
    var second: [Double] = []
    var before: Double? = nil
    var split: Int? = nil
    var part: Double = 1
    var color: Color
    var dim: Color = .secondary
    var under: Color = Color(.systemBackground)
    var fill = true
    var inScroll = false
    var rest: Int? = nil
    var open: (() -> Void)? = nil
    @Binding var at: Int?
    @State private var buzz = -1
    @State private var since: Date?

    private var range: (lo: Double, hi: Double) {
        var lo = values.min() ?? 0, hi = values.max() ?? 1
        if let a = second.min(), let b = second.max() { lo = min(lo, a); hi = max(hi, b) }
        if let before { lo = min(lo, before); hi = max(hi, before) }
        return hi - lo < 1e-9 ? (lo - 1, hi + 1) : (lo, hi)
    }

    var body: some View {
        GeometryReader { g in
            let r = range, n = values.count, w = g.size.width * part, h = g.size.height
            let x: (Int) -> CGFloat = { n > 1 ? w * CGFloat($0) / CGFloat(n - 1) : 0 }
            let y: (Double) -> CGFloat = { 6 + (h - 12) * CGFloat(1 - ($0 - r.lo) / (r.hi - r.lo)) }
            ZStack(alignment: .topLeading) {
                if let before { MktChart.dash(CGPoint(x: 0, y: y(before)), CGPoint(x: g.size.width, y: y(before)), dim) }
                if let split, split > 0, split < n { MktChart.dash(CGPoint(x: x(split), y: 0), CGPoint(x: x(split), y: h), dim) }
                if second.count == n, n > 1 { line(second, x, y).stroke(dim, style: StrokeStyle(lineWidth: 1.5, lineJoin: .round)) }
                if n > 1 {
                    if fill {
                        line(values, x, y, down: h).fill(LinearGradient(colors: [color.opacity(0.24), color.opacity(0)], startPoint: .top, endPoint: .bottom))
                    }
                    line(values, x, y).stroke(color, style: StrokeStyle(lineWidth: 2, lineCap: .round, lineJoin: .round))
                    let i = min(max(at ?? rest ?? n - 1, 0), n - 1)
                    if at != nil {
                        Rectangle().fill(dim.opacity(0.6)).frame(width: 1, height: h).position(x: x(i), y: h / 2)
                        if second.count == n { Circle().fill(dim).frame(width: 8, height: 8).position(x: x(i), y: y(second[i])) }
                    }
                    Circle().fill(color).frame(width: 9, height: 9).overlay(Circle().stroke(under, lineWidth: 2)).position(x: x(i), y: y(values[i]))
                }
            }
            .contentShape(Rectangle())
            .gesture(DragGesture(minimumDistance: inScroll ? 14 : 0)
                .onChanged { v in
                    guard n > 1, w > 0 else { return }
                    if open != nil, at == nil {
                        let from = since ?? v.time
                        if since == nil {
                            since = from
                            let i = min(max(Int((v.location.x / w * CGFloat(n - 1)).rounded()), 0), n - 1)
                            Task { @MainActor in
                                try? await Task.sleep(nanoseconds: 260_000_000)
                                if since == from, at == nil { Haptic.tap(); at = i }
                            }
                        }
                        guard abs(v.translation.width) > 5 || v.time.timeIntervalSince(from) > 0.22 else { return }
                    }
                    let i = min(max(Int((v.location.x / w * CGFloat(n - 1)).rounded()), 0), n - 1)
                    if at != i { at = i }
                    let b = i * 28 / n
                    if b != buzz { if buzz >= 0 { Haptic.tap() }; buzz = b }
                }
                .onEnded { v in
                    if let open, at == nil, abs(v.translation.width) < 8, abs(v.translation.height) < 8 { Haptic.tap(); open() }
                    at = nil; buzz = -1; since = nil
                })
        }
        .accessibilityElement()
        .accessibilityLabel("Chart")
        .accessibilityAddTraits(open == nil ? [] : .isButton)
        .accessibilityAction { open?() }
        .accessibilityValue(values.last.map { "Last \(MktSay.trim(String(format: "%.2f", $0)))" } ?? "Empty")
    }

    private func line(_ v: [Double], _ x: (Int) -> CGFloat, _ y: (Double) -> CGFloat, down: CGFloat? = nil) -> Path {
        Path { p in
            let n = v.count, step = max(1, n / 420)
            p.move(to: CGPoint(x: x(0), y: y(v[0])))
            for i in stride(from: step, to: n, by: step) { p.addLine(to: CGPoint(x: x(i), y: y(v[i]))) }
            p.addLine(to: CGPoint(x: x(n - 1), y: y(v[n - 1])))
            if let down { p.addLine(to: CGPoint(x: x(n - 1), y: down)); p.addLine(to: CGPoint(x: x(0), y: down)); p.closeSubpath() }
        }
    }
    static func dash(_ a: CGPoint, _ b: CGPoint, _ c: Color) -> some View {
        Path { p in p.move(to: a); p.addLine(to: b) }.stroke(c.opacity(0.7), style: StrokeStyle(lineWidth: 1, dash: [3, 4]))
    }
}

struct MktSpans: View {
    @Binding var span: MktSpan
    var onBlack = true
    var all: [MktSpan] = MktSpan.allCases

    var body: some View {
        HStack(spacing: 4) {
            ForEach(all) { s in
                let on = s == span
                Button { Haptic.tap(); span = s } label: {
                    Text(s.rawValue).font(.system(size: 14, weight: .medium))
                        .foregroundStyle(on ? (onBlack ? Color.black : Color(.systemBackground)) : (onBlack ? Color.white.opacity(0.65) : Color.secondary))
                        .frame(maxWidth: .infinity).frame(height: 30)
                        .background(Pill().fill(on ? (onBlack ? Color.white : Color.primary) : Color.clear))
                        .contentShape(Pill())
                }
                .buttonStyle(.plain)
                .accessibilityAddTraits(on ? .isSelected : [])
            }
        }
    }
}

struct MktChip: View {
    let stamp: MktStamp
    let market: Mkt
    var board: MktBoard = .shares
    var top = false

    var body: some View {
        let live = stamp.kind(now: Markets.now, market, board) == .live
        HStack(spacing: 5) {
            Circle().fill(live ? (top ? MktInk.upTop : MktInk.up) : (top ? MktInk.quiet : Color.secondary.opacity(0.6))).frame(width: 6, height: 6)
            Text(stamp.words(now: Markets.now, market, board)).font(.system(size: 13, weight: .medium)).lineLimit(1)
        }
        .foregroundStyle(top ? Color.white.opacity(0.8) : Color.secondary)
        .padding(.horizontal, 10).frame(height: 26)
        .background(Pill().fill(top ? AnyShapeStyle(TopBar.button) : AnyShapeStyle(MktInk.soft)))
    }
}

struct MktBig: View {
    let text: String
    let value: Double
    var size: CGFloat = 40

    var body: some View {
        Text(text).font(.system(size: size, weight: .semibold)).monospacedDigit().kerning(-0.8)
            .foregroundStyle(.white).lineLimit(1).minimumScaleFactor(0.6)
            .contentTransition(.numericText(value: value)).animation(.snappy(duration: 0.25), value: value)
    }
}

struct MktHoursCard: View {
    let market: Mkt

    var body: some View {
        let s = MktWhen.state(market)
        VStack(alignment: .leading, spacing: 5) {
            HStack(spacing: 6) {
                Circle().fill(s.open ? MktInk.up : Color.secondary.opacity(0.5)).frame(width: 7, height: 7)
                Text(market.name).font(.system(size: 15, weight: .semibold))
            }
            Text(s.says).font(.system(size: 14)).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.8)
            if let why = s.why { Text(why).font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.8) }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(14)
        .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(MktInk.soft))
        .accessibilityElement(children: .combine)
    }
}

struct MktHoursStrip: View {
    let market: Mkt

    private var window: (from: Date, to: Date) {
        var c = Calendar(identifier: .gregorian)
        c.timeZone = MktWhen.zone
        let now = Markets.now, day = c.startOfDay(for: now).addingTimeInterval(6 * 3600)
        let from = now < day ? day.addingTimeInterval(-86_400) : day
        return (from, from.addingTimeInterval(86_400))
    }

    var body: some View {
        let w = window, now = Markets.now, s = MktWhen.state(market)
        let open = (-1...1).compactMap { n -> MktClock.Session? in
            MktClock.session(MktClock.key(w.from.addingTimeInterval(Double(n) * 86_400), market), market, .shares)
        }.filter { $0.close > w.from && $0.open < w.to }
        VStack(spacing: 5) {
            HStack {
                Text(market.name).font(.system(size: 14, weight: .medium)).foregroundStyle(.white)
                Spacer()
                Text(s.why.map { "\($0). \(s.says)" } ?? s.says).font(.system(size: 13)).foregroundStyle(MktInk.quiet).lineLimit(1).minimumScaleFactor(0.8)
            }
            GeometryReader { g in
                let at: (Date) -> CGFloat = { g.size.width * CGFloat(min(max($0.timeIntervalSince(w.from) / 86_400, 0), 1)) }
                ZStack(alignment: .leading) {
                    Pill().fill(Color.white.opacity(0.12)).frame(height: 8)
                    ForEach(Array(open.enumerated()), id: \.offset) { _, x in
                        Pill().fill(s.open && x.open <= now && x.close > now ? MktInk.upTop : Color.white.opacity(0.34))
                            .frame(width: max(8, at(x.close) - at(x.open)), height: 8).offset(x: at(x.open))
                    }
                    Pill().fill(.white).frame(width: 2, height: 16).offset(x: at(now) - 1)
                }
                .frame(maxHeight: .infinity)
            }
            .frame(height: 16)
        }
        .accessibilityElement(children: .combine)
    }
}

struct MktRow: View {
    @ObservedObject private var box = Markets.shared
    let item: MktItem
    var line: [Double] = []

    var body: some View {
        let q = box.quote(item)
        HStack(spacing: 12) {
            VStack(alignment: .leading, spacing: 2) {
                Text(item.name).font(.system(size: 16, weight: .medium)).lineLimit(1)
                HStack(spacing: 8) {
                    Text(item.place).font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1)
                    MktItemMini(item: item)
                }
            }
            Spacer(minLength: 6)
            if line.count > 1 { MiniLine(values: line, color: MktInk.of(q?.percent), fill: false).frame(width: 54, height: 26) }
            VStack(alignment: .trailing, spacing: 2) {
                Text(q.map { MktSay.count($0.price, item) } ?? "–").font(.system(size: 16, weight: .medium)).monospacedDigit()
                    .contentTransition(.numericText(value: q?.price ?? 0)).animation(.snappy(duration: 0.25), value: q?.price)
                Text(q?.percent.map { "\(MktSay.change($0))" } ?? " ").font(.system(size: 13, weight: .medium)).monospacedDigit().foregroundStyle(MktInk.of(q?.percent))
            }
            .frame(minWidth: 78, alignment: .trailing)
        }
        .padding(.vertical, 13)
        .contentShape(Rectangle())
        .accessibilityElement(children: .combine)
    }
}

extension MktSay {
    static func count(_ v: Double, _ i: MktItem) -> String { i.kind == .index && abs(v) >= 100 ? MktSay.count(v, i.market) : MktSay.price(v, i.market) }
}

struct MktTile: View {
    @ObservedObject private var box = Markets.shared
    let item: MktItem

    var body: some View {
        let q = box.quote(item), p = q?.percent ?? 0
        let tint = q?.percent == nil ? MktInk.soft : (p >= 0 ? MktInk.up : MktInk.down).opacity(0.10 + min(abs(p) / 3, 1) * 0.42)
        VStack(alignment: .leading, spacing: 3) {
            Text(item.name).font(.system(size: 15, weight: .medium)).lineLimit(2).minimumScaleFactor(0.9).multilineTextAlignment(.leading)
            Spacer(minLength: 6)
            Text(q?.percent.map { "\(MktSay.change($0))" } ?? "–").font(.system(size: 22, weight: .semibold)).monospacedDigit()
                .contentTransition(.numericText(value: p)).animation(.snappy(duration: 0.25), value: p)
            HStack(spacing: 6) {
                Text(q.map { MktSay.count($0.price, item) } ?? " ").font(.system(size: 14)).monospacedDigit().opacity(0.7).lineLimit(1).minimumScaleFactor(0.8)
                Spacer(minLength: 0)
                MktItemMini(item: item)
            }
        }
        .padding(14)
        .frame(maxWidth: .infinity, alignment: .leading)
        .frame(height: 118)
        .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(tint))
        .contentShape(Rectangle())
        .accessibilityElement(children: .combine)
    }
}

struct MktLines: View {
    struct Line: Identifiable { let id = UUID(); let name: String; let value: String; var sub: String? = nil; var info: MktInfo? = nil }
    let lines: [Line]
    @State private var info: MktInfo?

    init(_ lines: [Line]) { self.lines = lines }

    var body: some View {
        VStack(spacing: 0) {
            ForEach(Array(lines.enumerated()), id: \.element.id) { n, l in
                if n > 0 { Divider().padding(.leading, 14) }
                HStack(alignment: .firstTextBaseline, spacing: 8) {
                    Text(l.name).font(.system(size: 15)).foregroundStyle(.secondary)
                    if let i = l.info { MktInfoDot { info = i } }
                    Spacer(minLength: 10)
                    VStack(alignment: .trailing, spacing: 2) {
                        Text(l.value).font(.system(size: 15, weight: .medium)).monospacedDigit().multilineTextAlignment(.trailing)
                        if let s = l.sub { Text(s).font(.system(size: 13)).foregroundStyle(.secondary).multilineTextAlignment(.trailing) }
                    }
                }
                .padding(.horizontal, 14).padding(.vertical, 11)
            }
        }
        .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(MktInk.soft))
        .sheet(item: $info) { MktInfoSheet(info: $0) }
    }
}

struct MktInfo: Identifiable {
    var id: String { title }
    let title: String
    var badge: (text: String, color: Color)? = nil
    var parts: [(head: String, text: String)]
    var links: [MktLink] = []
}
struct MktInfoDot: View {
    let action: () -> Void
    var body: some View {
        Button { Haptic.tap(); action() } label: {
            Image(systemName: "info.circle").font(.system(size: 15)).foregroundStyle(.secondary).frame(width: 30, height: 26).contentShape(Rectangle())
        }
        .buttonStyle(.plain).padding(.vertical, -4).accessibilityLabel("What this means")
    }
}
struct MktInfoSheet: View {
    let info: MktInfo
    @Environment(\.openURL) private var open

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                VStack(alignment: .leading, spacing: 8) {
                    Text(info.title).font(.system(size: 24, weight: .semibold))
                    if let b = info.badge {
                        Text(b.text).font(.system(size: 13, weight: .medium)).foregroundStyle(b.color)
                            .padding(.horizontal, 10).frame(height: 26).background(Pill().fill(b.color.opacity(0.13)))
                    }
                }
                ForEach(Array(info.parts.enumerated()), id: \.offset) { _, p in
                    VStack(alignment: .leading, spacing: 4) {
                        Text(p.head).font(.system(size: 14, weight: .semibold)).foregroundStyle(.secondary)
                        Text(p.text).font(.system(size: 16)).fixedSize(horizontal: false, vertical: true)
                    }
                }
                if !info.links.isEmpty {
                    VStack(alignment: .leading, spacing: 10) {
                        Text("Where this comes from").font(.system(size: 14, weight: .semibold)).foregroundStyle(.secondary)
                        ForEach(info.links, id: \.link) { l in
                            Button { if let u = URL(string: l.link) { open(u) } } label: {
                                HStack(spacing: 6) { Text(l.name).multilineTextAlignment(.leading); Image(systemName: "arrow.up.right").font(.system(size: 11, weight: .semibold)).foregroundStyle(.secondary) }
                                    .font(.system(size: 15, weight: .medium))
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
            }
            .padding(20).padding(.top, 8)
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .presentationDetents([.medium, .large])
        .presentationDragIndicator(.visible)
    }
}

struct MktHead<Right: View>: View {
    let title: String
    @ViewBuilder var right: () -> Right
    init(_ title: String, @ViewBuilder right: @escaping () -> Right) { self.title = title; self.right = right }

    var body: some View {
        HStack(alignment: .firstTextBaseline) {
            Text(title).font(.system(size: 20, weight: .semibold)).accessibilityAddTraits(.isHeader)
            Spacer(minLength: 8)
            right()
        }
        .padding(.top, 16)
    }
}
extension MktHead where Right == EmptyView { init(_ title: String) { self.init(title) { EmptyView() } } }

struct MktMore: View {
    let text: String
    init(_ text: String) { self.text = text }
    var body: some View {
        HStack(spacing: 3) { Text(text); Image(systemName: "chevron.right").font(.system(size: 11, weight: .semibold)) }
            .font(.system(size: 15, weight: .medium)).foregroundStyle(.secondary).contentShape(Rectangle())
    }
}

struct MktQuiet: View {
    let text: String
    var icon: String? = nil
    var body: some View {
        HStack(alignment: .firstTextBaseline, spacing: 8) {
            if let icon { Image(systemName: icon).font(.system(size: 14)) }
            Text(text).font(.system(size: 14)).fixedSize(horizontal: false, vertical: true)
        }
        .foregroundStyle(.secondary)
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

struct MktStat: View {
    let label: String
    let value: String
    var sub: String? = nil
    var color: Color = .primary

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(label).font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.8)
            Text(value).font(.system(size: 20, weight: .semibold)).monospacedDigit().foregroundStyle(color).lineLimit(1).minimumScaleFactor(0.7)
            if let sub { Text(sub).font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(2).fixedSize(horizontal: false, vertical: true) }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        .padding(14)
        .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(MktInk.soft))
        .accessibilityElement(children: .combine)
    }
}

struct MktSlider: View {
    let title: String
    let low: Double, high: Double, now: Double
    let market: Mkt

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text(title).font(.system(size: 13)).foregroundStyle(.secondary)
            GeometryReader { g in
                let f = high > low ? min(max((now - low) / (high - low), 0), 1) : 0.5
                ZStack(alignment: .leading) {
                    Pill().fill(Color.primary.opacity(0.10)).frame(height: 6)
                    Circle().fill(Color.primary).frame(width: 14, height: 14).offset(x: (g.size.width - 14) * CGFloat(f))
                }
                .frame(maxHeight: .infinity)
            }
            .frame(height: 14)
            HStack { Text(MktSay.price(low, market)); Spacer(); Text(MktSay.price(high, market)) }.font(.system(size: 14, weight: .medium)).monospacedDigit()
        }
        .padding(14)
        .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(MktInk.soft))
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("\(title): \(MktSay.price(low, market)) to \(MktSay.price(high, market)), now \(MktSay.price(now, market))")
    }
}
