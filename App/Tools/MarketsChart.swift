import SwiftUI
import UserNotifications

extension Markets {
    nonisolated static func part(_ i: MktItem, _ span: MktSpan, _ bars: [MktBar]) -> Double {
        guard span == .day, let last = bars.last, let s = session(now, i.market, i.board)?.s, s.close > now, last.start >= s.open else { return 1 }
        return min(max(last.end.timeIntervalSince(s.open) / s.close.timeIntervalSince(s.open), 0.04), 1)
    }
    func base(_ i: MktItem, _ span: MktSpan, _ bars: [MktBar]) -> Double? { span == .day ? (quote(i)?.before ?? bars.first?.open) : bars.first?.open }
}

enum MktOver: String, CaseIterable, Identifiable {
    case candles = "Candles", averages = "Averages", volume = "Volume", levels = "Levels", index = "Index"
    var id: String { rawValue }

    var parts: [(head: String, text: String)] {
        switch self {
        case .candles: [("Candles", "Each candle is a stretch of time. The thick part runs from its first price to its last, the thin line reaches to the highest and lowest. Its colour says whether it ended higher or lower."),
                        ("When they help", "They show how far a price swung before it settled, which a line hides.")]
        case .averages: [("Averages", "The mean of the last closes at every point, 50 and 200 days on the long charts, 20 and 50 steps on the short ones."),
                         ("How much they are used", "The 200-day one is the most watched line there is. It says where the price stood on average, not where it goes, and it always turns late.")]
        case .volume: [("Volume", "How many shares changed hands in each stretch."),
                       ("Why it matters", "A move with many trades behind it counts for more than the same move on a quiet day. An index has none of its own.")]
        case .levels: [("Levels", "Yesterday's close with the day's high and low on the short charts, the year's high and low on the long ones."),
                       ("How much they are used", "Many people watch the same few prices, so trading is often busier around them. Nothing says the price must turn there.")]
        case .index: [("Index", "The country's main index over the same time, moved to start at the same price."),
                      ("How to read it", "Above the dotted line the share did better than the market since the start of the chart, below it worse.")]
        }
    }
}

struct MktDraft: Equatable {
    var id = UUID()
    var value: Double
    var isNew = true
}

struct MktTrace: Equatable {
    var name: String
    var values: [Double?]
    var color: Color
    var dash: [CGFloat] = []
}
struct MktLevel: Equatable { var name: String; var value: Double }

struct MktChartView: View {
    let item: MktItem
    var alone = false
    var shot = ""
    @ObservedObject private var box = Markets.shared
    @Environment(\.dismiss) private var dismiss
    @Environment(\.verticalSizeClass) private var tall
    @State private var span: MktSpan
    @State private var bars: [MktBar] = []
    @State private var days: [MktBar] = []
    @State private var index: [MktBar] = []
    @State private var at: Int?
    @State private var draft: MktDraft?
    @State private var why: String?
    @State private var busy = false
    @State private var info: MktInfo?
    @State private var allowed: Bool?

    init(item: MktItem, span: MktSpan = .day, alone: Bool = false, shot: String = "") {
        self.item = item; self.alone = alone; self.shot = shot
        _span = State(initialValue: span)
    }

    private var wide: Bool { tall == .compact }
    private var on: Set<MktOver> { Set(box.settings.chart.compactMap(MktOver.init(rawValue:))) }
    private var choices: [MktOver] {
        MktOver.allCases.filter { o in
            if o == .index { return item.id != Markets.main(item.market).id }
            return o != .volume || item.kind != .index
        }
    }
    private var quote: MktQuote? { box.quote(item) }
    private var price: Double? { quote?.price ?? bars.last?.close }
    private var touched: MktBar? { at.flatMap { bars.indices.contains($0) ? bars[$0] : nil } }
    private var mine: [MktAlert] { box.settings.alerts.filter { $0.item.id == item.id } }
    private var real: Bool { !box.settings.sample || !shot.isEmpty }

    var body: some View {
        NavigationStack {
            VStack(spacing: 0) {
                head
                    .background(TopBar.ground, ignoresSafeAreaEdges: .horizontal)
                    .overlay(alignment: .bottom) {
                        if !Skin.v2 { MktCorners().fill(TopBar.ground).frame(height: MktCorners.drop).offset(y: MktCorners.drop).allowsHitTesting(false) }
                    }
                    .zIndex(1)
                if wide { sideways } else { upright }
            }
            .background(Paper.page)
            .navigationTitle(item.name).navigationBarTitleDisplayMode(.inline).navGround()
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button { Haptic.tap(); dismiss() } label: { Image(systemName: "xmark") }.accessibilityLabel("Close the chart")
                }
                ToolbarItemGroup(placement: .topBarTrailing) {
                    Button { fresh(nil) } label: { Image(systemName: "bell") }.accessibilityLabel("New price alert").disabled(price == nil)
                    MktStar(on: box.watches(item), top: true) { box.watch(item) }
                }
            }
            .sheet(item: $info) { MktInfoSheet(info: $0) }
        }
        .onAppear { Orient.mask = .allButUpsideDown; pose() }
        .onDisappear { Orient.portrait() }
        .task { if alone { await box.follow([item]) } }
        .task(id: "\(span.rawValue)\(box.full(item.market))") {
            await load()
            while !Task.isCancelled, span == .day {
                try? await Task.sleep(nanoseconds: 60_000_000_000)
                if !Task.isCancelled { await load(again: true) }
            }
        }
        .task(id: "\(span.rawValue)\(on.contains(.index))") {
            index = []
            guard on.contains(.index), choices.contains(.index) else { return }
            if let b = try? await box.line(Markets.main(item.market), span), !Task.isCancelled { index = b }
        }
    }

    private func load(again: Bool = false) async {
        guard box.spans(item).contains(span) else { span = .month; return }
        if !again { at = nil; why = nil; busy = true }
        defer { busy = false }
        do {
            let b = try await box.line(item, span)
            let d = span.daily ? ((try? await box.days(item, months: span == .year ? 24 : 63)) ?? []) : []
            guard !Task.isCancelled else { return }
            days = d
            if again { bars = b } else { withAnimation(.snappy(duration: 0.3)) { bars = b } }
            if b.count < 2 { why = "No prices for this stretch" }
            if shot == "read" { at = b.count * 2 / 3 }
        } catch let f as MktFault {
            if !again { bars = []; why = f.noKey ? "The chart needs a free data key" : f.says }
        } catch { if !again { bars = [] } }
    }

    private func pose() {
        guard !shot.isEmpty else { return }
        if shot == "alert" || shot == "wide", let p = price { draft = MktDraft(value: MktPlot.fit(MktPlot.snap(p * 1.004, MktPlot.nudge(item, p)), item)) }
        if shot == "wide" {
            Orient.mask = .landscapeRight
            for s in UIApplication.shared.connectedScenes.compactMap({ $0 as? UIWindowScene }) {
                s.windows.forEach { $0.rootViewController?.setNeedsUpdateOfSupportedInterfaceOrientations() }
                s.requestGeometryUpdate(.iOS(interfaceOrientations: .landscapeRight)) { _ in }
            }
        }
    }

    private var caption: String {
        guard let t = touched else { return span.says }
        if span == .day { return MktWhen.time(t.end) }
        return span.daily ? MktWhen.day(MktClock.key(t.start, item.market), item.market) : MktWhen.show(t.end, "EEE d MMM, HH:mm")
    }
    private var moved: (by: Double, percent: Double)? {
        guard let p = touched?.close ?? price, let b = box.base(item, span, bars), b != 0 else { return nil }
        return (p - b, (p / b - 1) * 100)
    }
    private var figures: [(String, String)] {
        let all = touched.map { [$0] } ?? bars
        guard let f = all.first, let hi = all.map(\.high).max(), let lo = all.map(\.low).min() else { return [] }
        var out = [("Open", MktSay.count(f.open, item)), ("High", MktSay.count(hi, item)), ("Low", MktSay.count(lo, item))]
        let v = all.reduce(0) { $0 + $1.volume }
        if v > 0, item.kind != .index { out.append(("Volume", MktSay.many(v, item.market))) }
        return out
    }

    @ViewBuilder private var head: some View {
        let p = touched?.close ?? price, m = moved
        let number = MktBig(text: p.map { MktSay.count($0, item) } ?? "–", value: p ?? 0, size: wide ? 24 : 36)
        let change = HStack(spacing: 6) {
            if let m { Text("\(MktSay.move(m.by, item.market))  \(MktSay.change(m.percent))").foregroundStyle(MktInk.of(m.by, top: true)) }
            Text(p == nil ? " " : caption).foregroundStyle(MktInk.quiet)
        }
        .font(.system(size: wide ? 14 : 16, weight: .medium)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.8)
        if wide {
            HStack(spacing: 14) { number; change; Spacer(minLength: 8); row }
                .padding(.horizontal, 16).padding(.bottom, 8)
        } else {
            VStack(alignment: .leading, spacing: 4) {
                HStack(alignment: .center) {
                    number
                    Spacer(minLength: 8)
                    if let q = quote { MktChip(stamp: q.stamp, market: item.market, board: item.board, top: true) }
                }
                change
                columns.padding(.top, 6)
            }
            .padding(.horizontal, 16).padding(.top, 4).padding(.bottom, 16)
        }
    }
    private var columns: some View {
        HStack(alignment: .top, spacing: 10) {
            ForEach(figures, id: \.0) { f in
                VStack(alignment: .leading, spacing: 1) {
                    Text(f.0).font(.system(size: 12, weight: .medium)).foregroundStyle(MktInk.quiet)
                    Text(f.1).font(.system(size: 14, weight: .medium)).foregroundStyle(.white)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
            }
            if figures.isEmpty { Text(" ").font(.system(size: 14)).padding(.top, 15) }
        }
        .monospacedDigit().lineLimit(1).minimumScaleFactor(0.7)
    }
    private var row: some View {
        HStack(spacing: 14) {
            ForEach(figures, id: \.0) { f in
                HStack(spacing: 4) { Text(f.0).foregroundStyle(MktInk.quiet); Text(f.1).foregroundStyle(.white) }
            }
            if figures.isEmpty { Text(" ") }
        }
        .font(.system(size: 13, weight: .medium)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.7)
    }

    private var upright: some View {
        VStack(alignment: .leading, spacing: 12) {
            field.frame(maxHeight: .infinity).padding(.top, 14)
            MktSpans(span: $span, onBlack: false, all: box.spans(item)).padding(.horizontal, 12)
            if draft != nil {
                panel.padding(.horizontal, 16).transition(.opacity)
            } else {
                switches
                if !legend.isEmpty { legendRow }
                alertRow
                if allowed == false { MktQuiet(text: "Notifications are off for Kosmos. Turn them on in the iPhone's Settings.", icon: "bell.slash").padding(.horizontal, 16) }
            }
        }
        .padding(.bottom, 10)
    }
    private var sideways: some View {
        HStack(spacing: 0) {
            VStack(spacing: 6) {
                field.frame(maxHeight: .infinity).padding(.top, 6)
                HStack(spacing: 12) {
                    MktSpans(span: $span, onBlack: false, all: box.spans(item)).frame(maxWidth: 300)
                    switches
                }
            }
            if draft != nil { panel.frame(width: 250).padding(.leading, 14).padding(.trailing, 4) }
        }
        .padding(.bottom, 4)
    }

    @ViewBuilder private var field: some View {
        if bars.count > 1 {
            MktBigChart(item: item, span: span, bars: bars, base: span == .day ? box.base(item, span, bars) : nil, part: Markets.part(item, span, bars),
                     color: MktInk.of(moved?.by), candles: on.contains(.candles), volume: on.contains(.volume) && item.kind != .index,
                     traces: traces, levels: levels, alerts: mine.filter { $0.rang == nil && $0.id != draft?.id }, now: price,
                     draft: $draft, at: $at, pick: { edit($0) }, fresh: { fresh($0) })
        } else {
            ZStack {
                if busy { ProgressView() } else { Text(why ?? "No chart yet").font(.system(size: 15)).foregroundStyle(.secondary).multilineTextAlignment(.center).padding(40) }
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
        }
    }

    private var traces: [MktTrace] {
        var out: [MktTrace] = []
        if on.contains(.averages) {
            let from = span.daily && days.count >= bars.count ? days : bars
            let short = span.daily ? 50 : 20, long = span.daily ? 200 : 50, unit = span.daily ? "day" : "step"
            for (n, c, d) in [(short, MktInk.warm, [CGFloat]()), (long, Color.primary.opacity(0.5), [7, 3])] {
                let v = Array(MktPlot.average(from.map(\.close), n).suffix(bars.count))
                if v.contains(where: { $0 != nil }) { out.append(MktTrace(name: "\(n)-\(unit) average", values: v, color: c, dash: d)) }
            }
        }
        if on.contains(.index), choices.contains(.index) {
            let v = MktPlot.beside(bars, index)
            if v.count == bars.count { out.append(MktTrace(name: Markets.main(item.market).name, values: v, color: Color.primary.opacity(0.65), dash: [2, 3])) }
        }
        return out
    }
    private var levels: [MktLevel] {
        guard on.contains(.levels), let q = quote else { return [] }
        let all: [(String, Double?)] = span.daily
            ? [("Year's high", q.yearHigh), ("Year's low", q.yearLow)]
            : [("Yesterday's close", q.before), ("Day's high", q.high), ("Day's low", q.low)]
        return all.compactMap { n, v in v.map { MktLevel(name: n, value: $0) } }
    }

    private var switches: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                ForEach(choices) { o in
                    FilterPill(title: o.rawValue, on: on.contains(o)) {
                        withAnimation(.snappy(duration: 0.25)) {
                            if on.contains(o) { box.settings.chart.removeAll { $0 == o.rawValue } } else { box.settings.chart.append(o.rawValue) }
                        }
                    }
                }
                MktInfoDot { info = MktInfo(title: "The chart", parts: Self.how + choices.flatMap(\.parts)) }
            }
            .padding(.horizontal, wide ? 0 : 16).padding(.vertical, 1)
        }
    }
    private static let how: [(head: String, text: String)] = [
        ("Reading it", "Put a finger on the chart and move it: the numbers on top are those of that point. The phone can be turned sideways."),
        ("Alerts on it", "Tap the prices on the right, or the bell, to start an alert there. Drag its line up or down, or use − and + for small steps. A tap on the price types it exactly. Kosmos tells you once when that price is reached.")]

    private struct Mark: Identifiable { let id: String; let value: String; let trace: MktTrace?; let over: MktOver }
    private var legend: [Mark] {
        let k = at ?? bars.count - 1
        var out: [Mark] = []
        for t in traces {
            let v: Double? = t.values.indices.contains(k) ? t.values[k] : nil
            let isIndex = t.name == Markets.main(item.market).name
            var says = v.map { MktSay.count($0, item) } ?? "–"
            if isIndex, let v, let f = bars.first?.close, f > 0 { says = MktSay.change((v / f - 1) * 100) }
            out.append(Mark(id: t.name, value: says, trace: t, over: isIndex ? .index : .averages))
        }
        return out
    }
    private var legendRow: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 14) {
                ForEach(legend) { m in
                    HStack(spacing: 6) {
                        if let t = m.trace {
                            Path { p in p.move(to: CGPoint(x: 0, y: 5)); p.addLine(to: CGPoint(x: 18, y: 5)) }
                                .stroke(t.color, style: StrokeStyle(lineWidth: 2, dash: t.dash)).frame(width: 18, height: 10)
                        }
                        Text(m.id).foregroundStyle(.secondary)
                        Text(m.value).monospacedDigit()
                        MktInfoDot { info = MktInfo(title: m.over.rawValue, parts: m.over.parts) }.padding(.leading, -8)
                    }
                    .font(.system(size: 13, weight: .medium)).lineLimit(1)
                }
            }
            .padding(.horizontal, 16)
        }
    }

    private var alertRow: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                Button { fresh(nil) } label: {
                    Label("New alert", systemImage: "bell.badge").font(.system(size: 15, weight: .medium)).foregroundStyle(MoneyLook.onSolid)
                        .padding(.horizontal, 14).frame(height: 36).background(Pill().fill(MoneyLook.solid))
                }
                .buttonStyle(.plain).disabled(price == nil)
                ForEach(mine) { a in
                    Button { Haptic.tap(); edit(a) } label: {
                        HStack(spacing: 6) {
                            Image(systemName: a.rang == nil ? "bell" : "bell.fill").font(.system(size: 12))
                            Text("\(a.over ? "Over" : "Under") \(MktSay.price(a.value, item.market))").monospacedDigit()
                            Text(a.rang != nil ? "reached" : price.map { String(format: "%.1f%%", abs(MktPlot.away(a.value, $0))) } ?? "").foregroundStyle(.secondary)
                        }
                        .font(.system(size: 15, weight: .medium)).lineLimit(1)
                        .padding(.horizontal, 14).frame(height: 36).background(Pill().fill(FilterLook.off))
                    }
                    .buttonStyle(.plain).accessibilityHint("Moves or removes this alert")
                }
            }
            .padding(.horizontal, 16)
        }
    }

    private func fresh(_ v: Double?) {
        guard let p = price else { return }
        Haptic.bump()
        let lows = bars.map(\.close)
        let s = MktPlot.scale(lows, lows, height: 300)
        withAnimation(.snappy(duration: 0.25)) { draft = MktDraft(value: v.map { MktPlot.fit($0, item) } ?? MktPlot.start(item, p, s)) }
    }
    private func edit(_ a: MktAlert) { withAnimation(.snappy(duration: 0.25)) { draft = MktDraft(id: a.id, value: a.value, isNew: false) } }

    @ViewBuilder private var panel: some View {
        if let d = draft {
            MktAlertPanel(item: item, price: price, real: real, draft: $draft, save: save) {
                Haptic.tap()
                box.settings.alerts.removeAll { $0.id == d.id }
                withAnimation(.snappy(duration: 0.25)) { draft = nil }
            }
        }
    }

    private func save() {
        guard real, let d = draft, let p = price else { return }
        let v = MktPlot.fit(d.value, item)
        guard let over = MktPlot.over(v, p) else { return }
        Haptic.done()
        if let n = box.settings.alerts.firstIndex(where: { $0.id == d.id }) {
            box.settings.alerts[n].value = v; box.settings.alerts[n].over = over; box.settings.alerts[n].rang = nil
        } else {
            box.settings.alerts.insert(MktAlert(id: d.id, item: item, over: over, value: v), at: 0)
        }
        withAnimation(.snappy(duration: 0.25)) { draft = nil }
        guard shot.isEmpty else { return }
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound]) { ok, _ in Task { @MainActor in allowed = ok } }
    }
}

struct MktAlertPanel: View {
    let item: MktItem
    let price: Double?
    let real: Bool
    @Binding var draft: MktDraft?
    let save: () -> Void
    let remove: () -> Void
    @State private var text = ""
    @FocusState private var typing: Bool

    private var value: Double { draft?.value ?? 0 }
    private var over: Bool? { price.flatMap { MktPlot.over(MktPlot.fit(value, item), $0) } }
    private var says: String {
        guard let p = price, let over else { return "That is the price now. Move it up or down." }
        return "\(String(format: "%.2f", abs(MktPlot.away(value, p))))% \(over ? "above" : "below") the price now"
    }
    private var ready: Bool { real && over != nil && value > 0 }

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(spacing: 8) {
                Text(over == false ? "Tell me when it falls to" : "Tell me when it rises to").font(.system(size: 16, weight: .semibold)).lineLimit(1).minimumScaleFactor(0.8)
                Spacer(minLength: 4)
                Button { Haptic.tap(); typing = false; withAnimation(.snappy(duration: 0.25)) { draft = nil } } label: {
                    Image(systemName: "xmark").font(.system(size: 13, weight: .semibold)).foregroundStyle(.secondary).frame(width: 32, height: 28).contentShape(Rectangle())
                }
                .buttonStyle(.plain).accessibilityLabel("Leave it")
            }
            HStack(spacing: 8) {
                step(false)
                HStack(spacing: 2) {
                    Text(item.kind == .index ? "" : item.market.sign).foregroundStyle(.secondary)
                    TextField("Price", text: $text).keyboardType(.decimalPad).focused($typing).monospacedDigit().fixedSize(horizontal: true, vertical: false)
                }
                .font(.system(size: 24, weight: .semibold)).frame(maxWidth: .infinity).frame(height: 44)
                .background(Pill().fill(MktInk.soft)).contentShape(Pill()).onTapGesture { typing = true }
                step(true)
            }
            Text(says).font(.system(size: 14)).foregroundStyle(.secondary).monospacedDigit()
            HStack(spacing: 6) {
                ForEach([-5.0, -2.0, 2.0, 5.0], id: \.self) { p in
                    Button { Haptic.tap(); typing = false; if let now = price { put(now * (1 + p / 100)) } } label: {
                        Text("\(p > 0 ? "+" : "−")\(Int(abs(p)))%").font(.system(size: 14, weight: .medium)).monospacedDigit().frame(maxWidth: .infinity).frame(height: 32).background(Pill().fill(MktInk.soft))
                    }
                    .buttonStyle(.plain)
                }
            }
            HStack(spacing: 8) {
                Button { typing = false; save() } label: {
                    Text(draft?.isNew == false ? "Save" : "Set alert").font(.system(size: 16, weight: .semibold)).foregroundStyle(ready ? MoneyLook.onSolid : Color.secondary)
                        .frame(maxWidth: .infinity).frame(height: 44).background(Pill().fill(ready ? MoneyLook.solid : Color(.tertiarySystemFill)))
                }
                .buttonStyle(.plain).disabled(!ready)
                if draft?.isNew == false {
                    Button(action: remove) {
                        Text("Remove").font(.system(size: 16, weight: .semibold)).foregroundStyle(MktInk.down).padding(.horizontal, 20).frame(height: 44).background(Pill().fill(MktInk.soft))
                    }
                    .buttonStyle(.plain)
                }
            }
            if !real { MktQuiet(text: "Alerts need real prices. These are made up.", icon: "bell.slash") }
        }
        .onAppear { show() }
        .onChange(of: draft?.value) { if !typing { show() } }
        .onChange(of: text) { if typing, let v = Double(text.replacingOccurrences(of: ",", with: "")), v > 0, v.isFinite { draft?.value = v } }
        .onChange(of: typing) { if !typing { put(value) } }
        .toolbar { ToolbarItemGroup(placement: .keyboard) { Spacer(); Button("Done") { typing = false } } }
    }

    private func show() { text = MktSay.price(value, item.market) }
    private func put(_ v: Double) { draft?.value = MktPlot.fit(v, item); show() }
    private func step(_ up: Bool) -> some View {
        Button {
            Haptic.tap(); typing = false
            put(MktPlot.moved(value, up, item, price ?? value))
        } label: {
            Image(systemName: up ? "plus" : "minus").font(.system(size: 17, weight: .semibold)).frame(width: 52, height: 44).background(Pill().fill(MktInk.soft)).contentShape(Pill())
        }
        .buttonStyle(.plain).buttonRepeatBehavior(.enabled).accessibilityLabel(up ? "A little higher" : "A little lower")
    }
}
