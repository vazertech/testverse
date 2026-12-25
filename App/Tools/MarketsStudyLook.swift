import SwiftUI

@MainActor final class MktDaily: ObservableObject {
    @Published private(set) var bars: [String: [MktBar]] = [:]
    @Published private(set) var busy = false
    @Published private(set) var why: String?

    func load(_ items: [MktItem], practice: Bool = false) async {
        let box = Markets.shared
        why = nil
        let want = items.filter { bars[$0.id] == nil && (practice ? box.full($0.market) : box.prices($0.market)) }
        guard !want.isEmpty else { return }
        busy = true; defer { busy = false }
        for i in want {
            do { let b = try await box.days(i); if !b.isEmpty { bars[i.id] = b } else { why = "No past prices for \(i.name)." } }
            catch { why = (error as? MktFault)?.says ?? "The prices of \(i.name) did not arrive." }
        }
    }
    func closes(_ i: MktItem, _ last: Int = 0) -> [MktClose] {
        let c = MktSums.closes(bars[i.id] ?? [], i.market)
        return last > 0 ? Array(c.suffix(last)) : c
    }
}

extension MktTool {
    var info: MktInfo { MktInfo(title: name, badge: nil, parts: about) }
}

struct MktStudy<Top: View, Sheet: View>: View {
    let tool: MktTool
    @Binding var items: [MktItem]
    var most = 1
    var folds = false
    @ViewBuilder var top: () -> Top
    @ViewBuilder var sheet: () -> Sheet
    @ObservedObject private var box = Markets.shared
    @State private var picking: MktPick?
    @State private var info: MktInfo?

    init(_ tool: MktTool, _ items: Binding<[MktItem]>, most: Int = 1, folds: Bool = false, @ViewBuilder top: @escaping () -> Top, @ViewBuilder sheet: @escaping () -> Sheet) {
        self.tool = tool; _items = items; self.most = most; self.folds = folds; self.top = top; self.sheet = sheet
    }

    var body: some View {
        MktPage(title: tool.name, folds: folds) {
            VStack(alignment: .leading, spacing: 12) {
                if most > 0 { names }
                top()
            }
            .frame(maxWidth: .infinity, alignment: .leading).padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 16)
        } sheet: {
            let strict = tool == .mix || tool.group == .options
            if box.settings.sample, tool != .curve, tool != .bond { MktSampleNote() }
            else if tool.needsPrices, !items.isEmpty, !items.contains(where: { strict ? box.full($0.market) : box.prices($0.market) }) {
                if strict, items.contains(where: { $0.market == .india }) {
                    MktKeyCard(text: "This needs the Upstox key", more: tool == .mix ? "NSE's free prices may be shown, but not used for a made-up holding. Shares of the US work with a free key."
                               : "Options in India come from Upstox only. For the US a free key is enough.")
                } else { MktKeyCard() }
            }
            sheet()
        }
        .toolbar {
            ToolbarItem(placement: .topBarTrailing) { MktInfoDot { info = tool.info }.environment(\.colorScheme, .dark) }
        }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
        .sheet(item: $picking) { p in
            MktPicker { i in
                Haptic.tap()
                if p.at < items.count { if !items.contains(i) { items[p.at] = i } } else if !items.contains(i) { items.append(i) }
            }
        }
    }

    private var names: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                ForEach(Array(items.enumerated()), id: \.element.id) { n, i in
                    Menu {
                        Button { picking = MktPick(at: n) } label: { Label("Change", systemImage: "arrow.left.arrow.right") }
                        if items.count > 1 { Button(role: .destructive) { items.removeAll { $0.id == i.id } } label: { Label("Take out", systemImage: "minus.circle") } }
                    } label: {
                        HStack(spacing: 6) {
                            Text(most == 1 ? i.name : i.symbol).lineLimit(1)
                            Image(systemName: "chevron.down").font(.system(size: 11, weight: .semibold)).foregroundStyle(MktInk.quiet)
                        }
                        .font(.system(size: 15, weight: .medium)).foregroundStyle(.white)
                        .padding(.horizontal, 14).frame(height: 36).background(Pill().fill(TopBar.button))
                    }
                }
                if items.count < most {
                    Button { picking = MktPick(at: items.count) } label: {
                        Image(systemName: "plus").font(.system(size: 15, weight: .medium)).foregroundStyle(.white)
                            .frame(width: 44, height: 36).background(Pill().fill(TopBar.button))
                    }
                    .buttonStyle(.plain).accessibilityLabel("Add a share")
                }
            }
        }
        .padding(.horizontal, -16).contentMargins(.horizontal, 16, for: .scrollContent)
    }
}
struct MktPick: Identifiable { let at: Int; var id: Int { at } }

extension MktTool {
    var needsPrices: Bool { ![.curve, .money, .bond, .calendar, .worth, .accounts].contains(self) }
}

struct MktPicker: View {

    let done: (MktItem) -> Void
    @ObservedObject private var box = Markets.shared
    @Environment(\.dismiss) private var dismiss
    @State private var q = ""
    @State private var m: Mkt?
    @State private var found: [MktItem] = []

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 14) {
                    HStack(spacing: 10) {
                        Image(systemName: "magnifyingglass").foregroundStyle(.secondary)
                        TextField("Name or symbol", text: $q).autocorrectionDisabled().submitLabel(.search)
                    }
                    .font(.system(size: 17)).padding(.horizontal, 14).frame(height: 44).background(Pill().fill(MktInk.soft))
                    FilterRow {
                        FilterPill(title: "Both", on: m == nil) { m = nil }
                        ForEach(Mkt.allCases, id: \.self) { x in FilterPill(title: x.name, on: m == x) { m = m == x ? nil : x } }
                    }
                    VStack(spacing: 0) {
                        ForEach(rows) { i in
                            Button { done(i); dismiss() } label: {
                                HStack {
                                    VStack(alignment: .leading, spacing: 2) {
                                        Text(i.name).font(.system(size: 16, weight: .medium)).lineLimit(1)
                                        Text("\(i.symbol), \(i.market.name)").font(.system(size: 14)).foregroundStyle(.secondary)
                                    }
                                    Spacer(minLength: 0)
                                }
                                .padding(.vertical, 10).contentShape(Rectangle())
                            }
                            .buttonStyle(.plain)
                            if i.id != rows.last?.id { Divider() }
                        }
                    }
                }
                .padding(16)
            }
            .scrollDismissesKeyboard(.immediately)
            .navigationTitle("Choose").navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Close") { dismiss() } } }
        }
        .task(id: q) {
            if q.isEmpty { found = []; return }
            try? await Task.sleep(nanoseconds: 250_000_000)
            if Task.isCancelled { return }
            let r = await box.search(q, nil)
            if !Task.isCancelled { found = r }
        }
    }
    private var rows: [MktItem] {
        var seen = Set<String>()
        let all = q.isEmpty ? box.settings.watch + MktCompanies.start + MktCompanies.all.map(MktCompanies.item) : found
        return Array(all.filter { (m == nil || $0.market == m) && seen.insert($0.id).inserted }.prefix(60))
    }
}

enum MktHue {
    static let all: [Color] = [.white, Color(red: 0.80, green: 0.95, blue: 0.35), Color(red: 0.45, green: 0.72, blue: 1.0),
                               Color(red: 1.0, green: 0.72, blue: 0.35), Color(red: 0.95, green: 0.56, blue: 0.82)]
    static let v2: [Color] = [.white, .white.opacity(0.5), Color(uiColor: Skin.ui(0xFF4B63)), .white.opacity(0.3), Color(uiColor: Skin.ui(0xFF4B63)).opacity(0.55)]
    static func at(_ n: Int) -> Color { let l = Skin.v2 ? v2 : all; return l[n % l.count] }
}

struct MktRace: View {
    let lines: [[Double]]
    var flat: Double? = nil
    @Binding var at: Int?
    @State private var buzz = -1

    var body: some View {
        GeometryReader { g in
            let n = lines.first?.count ?? 0, w = g.size.width, h = g.size.height
            let every: [Double] = lines.flatMap { $0 } + (flat.map { [$0] } ?? [])
            let lo = every.min() ?? 0, hi = max(every.max() ?? 1, lo + 1e-9)
            let x: (Int) -> CGFloat = { n > 1 ? w * CGFloat($0) / CGFloat(n - 1) : 0 }
            let y: (Double) -> CGFloat = { 6 + (h - 12) * CGFloat(1 - ($0 - lo) / (hi - lo)) }
            ZStack(alignment: .topLeading) {
                if let flat { MktChart.dash(CGPoint(x: 0, y: y(flat)), CGPoint(x: w, y: y(flat)), Color.white.opacity(0.45)) }
                ForEach(Array(lines.enumerated().reversed()), id: \.offset) { k, v in
                    if v.count == n, n > 1 {
                        Path { p in
                            let step = max(1, n / 300)
                            p.move(to: CGPoint(x: 0, y: y(v[0])))
                            for i in stride(from: step, to: n, by: step) { p.addLine(to: CGPoint(x: x(i), y: y(v[i]))) }
                            p.addLine(to: CGPoint(x: x(n - 1), y: y(v[n - 1])))
                        }
                        .stroke(MktHue.at(k), style: StrokeStyle(lineWidth: 2, lineCap: .round, lineJoin: .round))
                        let i = min(max(at ?? n - 1, 0), n - 1)
                        Circle().fill(MktHue.at(k)).frame(width: 8, height: 8).overlay(Circle().stroke(MktInk.ground, lineWidth: 2)).position(x: x(i), y: y(v[i]))
                    }
                }
                if let at, n > 1 { Rectangle().fill(Color.white.opacity(0.3)).frame(width: 1, height: h).position(x: x(min(at, n - 1)), y: h / 2) }
            }
            .contentShape(Rectangle())
            .gesture(DragGesture(minimumDistance: 0)
                .onChanged { v in
                    guard n > 1, w > 0 else { return }
                    let i = min(max(Int((v.location.x / w * CGFloat(n - 1)).rounded()), 0), n - 1)
                    if at != i { at = i }
                    let b = i * 28 / n
                    if b != buzz { if buzz >= 0 { Haptic.tap() }; buzz = b }
                }
                .onEnded { _ in at = nil; buzz = -1 })
        }
        .accessibilityElement().accessibilityLabel("Chart with \(lines.count) lines")
    }
}

struct MktDots: View {
    let x: [Double], y: [Double]
    var line: (start: Double, slope: Double)? = nil

    var body: some View {
        Canvas { c, s in
            let far = max(x.map(abs).max() ?? 1, 0.1) * 1.05, high = max(y.map(abs).max() ?? 1, 0.1) * 1.05
            func at(_ a: Double, _ b: Double) -> CGPoint { CGPoint(x: s.width / 2 * CGFloat(1 + a / far), y: s.height / 2 * CGFloat(1 - b / high)) }
            var cross = Path()
            cross.move(to: at(-far, 0)); cross.addLine(to: at(far, 0)); cross.move(to: at(0, -high)); cross.addLine(to: at(0, high))
            c.stroke(cross, with: .color(.white.opacity(0.25)), lineWidth: 1)
            for (a, b) in zip(x, y) { c.fill(Path(ellipseIn: CGRect(x: at(a, b).x - 3, y: at(a, b).y - 3, width: 6, height: 6)), with: .color(.white.opacity(0.55))) }
            if let line {
                var p = Path()
                p.move(to: at(-far, line.start - line.slope * far)); p.addLine(to: at(far, line.start + line.slope * far))
                c.stroke(p, with: .color(MktInk.upTop), style: StrokeStyle(lineWidth: 2, lineCap: .round))
            }
        }
        .accessibilityElement().accessibilityLabel("\(x.count) weeks as dots")
    }
}

enum MktShade {
    static func of(_ v: Double?, full: Double) -> Color {
        guard let v, full > 0 else { return MktInk.soft }
        let k = min(abs(v) / full, 1)
        if abs(v) < full * 0.02 { return MktInk.soft }
        return (v > 0 ? MktInk.up : MktInk.down).opacity(0.14 + 0.62 * k)
    }
    static func text(_ v: Double?, full: Double) -> Color { min(abs(v ?? 0) / max(full, 1e-9), 1) > 0.62 ? Color(.systemBackground) : .primary }
}

struct MktCell: View {
    let text: String
    let value: Double?
    let full: Double
    var height: CGFloat = 34

    var body: some View {
        Text(text).font(.system(size: 12, weight: .medium)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.6)
            .foregroundStyle(MktShade.text(value, full: full))
            .frame(maxWidth: .infinity).frame(height: height)
            .background(RoundedRectangle(cornerRadius: 7, style: .continuous).fill(MktShade.of(value, full: full)))
    }
}

struct MktGauge: View {
    let part: Double
    var low: String, high: String
    var body: some View {
        VStack(spacing: 6) {
            GeometryReader { g in
                ZStack(alignment: .leading) {
                    Pill().fill(MktInk.soft).frame(height: 6)
                    Circle().fill(Color.primary).frame(width: 14, height: 14).offset(x: (g.size.width - 14) * CGFloat(min(max(part, 0), 1)))
                }
                .frame(height: 14)
            }
            .frame(height: 14)
            HStack { Text(low); Spacer(); Text(high) }.font(.system(size: 13)).foregroundStyle(.secondary)
        }
        .accessibilityElement(children: .combine)
    }
}

struct MktBar2: View {
    let name: String
    let text: String
    let part: Double
    var color: Color = .primary
    var body: some View {
        VStack(alignment: .leading, spacing: 5) {
            HStack { Text(name).lineLimit(1); Spacer(minLength: 8); Text(text).monospacedDigit().foregroundStyle(color) }.font(.system(size: 15))
            GeometryReader { g in
                Pill().fill(MktInk.soft)
                Pill().fill(color.opacity(0.75)).frame(width: max(3, g.size.width * CGFloat(min(abs(part), 1))))
            }
            .frame(height: 5)
        }
        .padding(.vertical, 7)
    }
}

struct MktStep: View {
    let name: String
    @Binding var value: Double
    let step: Double
    let range: ClosedRange<Double>
    let text: (Double) -> String

    var body: some View {
        HStack(spacing: 12) {
            Text(name).font(.system(size: 16)).lineLimit(2)
            Spacer(minLength: 6)
            button("minus", -step, value - step >= range.lowerBound - 1e-9)
            Text(text(value)).font(.system(size: 16, weight: .medium)).monospacedDigit().contentTransition(.numericText(value: value)).frame(minWidth: 74)
            button("plus", step, value + step <= range.upperBound + 1e-9)
        }
        .padding(.vertical, 7)
        .accessibilityElement(children: .contain)
    }
    private func button(_ icon: String, _ by: Double, _ on: Bool) -> some View {
        Button {
            Haptic.tap()
            withAnimation(.snappy(duration: 0.2)) { value = min(max(value + by, range.lowerBound), range.upperBound) }
        } label: {
            Image(systemName: icon).font(.system(size: 14, weight: .semibold)).frame(width: 34, height: 34).background(Circle().fill(MktInk.soft))
        }
        .buttonStyle(.plain).disabled(!on).opacity(on ? 1 : 0.35)
        .buttonRepeatBehavior(.enabled)
        .accessibilityLabel(by > 0 ? "\(name) up" : "\(name) down")
    }
}

struct MktCard<Content: View>: View {
    var pad: CGFloat = 14
    @ViewBuilder let content: () -> Content
    var body: some View {
        VStack(alignment: .leading, spacing: 0, content: content)
            .padding(.horizontal, pad).padding(.vertical, 8).frame(maxWidth: .infinity, alignment: .leading)
            .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(MktInk.soft))
    }
}
