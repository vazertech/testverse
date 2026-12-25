import SwiftUI
import WebKit

struct TaleMarket: View {
    let market: Mkt
    let lines: [String: [Double]]
    @ObservedObject private var box = Markets.shared

    private var indices: [MktItem] { MktCompanies.start.filter { $0.market == market && $0.kind != .share } }
    private var watched: [MktItem] { box.settings.watch.filter { w in w.market == market && !indices.contains { $0.id == w.id } } }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            TaleTiles(tiles: indices.prefix(4).compactMap { i in
                box.quote(i).map { q in
                    TaleTiles.Tile(name: i.name, value: MktSay.price(q.price, market), small: q.percent.map { MktSay.change($0) } ?? "", act: false)
                }
            })
            TalePrices(item: Markets.main(market), named: true)
            let mine = watched.filter { box.quote($0) != nil }
            if !mine.isEmpty {
                TaleTitle(text: "Watching")
                ForEach(Array(mine.enumerated()), id: \.element.id) { n, i in
                    if let q = box.quote(i) {
                        TaleRow(name: i.name, small: i.symbol, value: MktSay.price(q.price, market), note: q.percent.map { MktSay.change($0) } ?? "",
                                act: (q.percent ?? 0) < 0, last: n == mine.count - 1, extra: {
                                    if let l = lines[i.id], l.count > 1 { TaleSpark(values: l, base: q.before) }
                                })
                    }
                }
            }
            if let q = box.quote(Markets.main(market)) {
                Text(q.stamp.words(now: Markets.now, market, .shares) + " · " + q.stamp.source).font(.system(size: 15)).foregroundStyle(StoryInk.mut)
                    .padding(.horizontal, 20).padding(.top, 16)
            }
            TaleMore(text: "Open Markets") { MooRoute.open("money/markets") }
        }
    }
}

struct TaleSpark: View {
    let values: [Double]
    var base: Double?
    @State private var part = 0.0
    var body: some View {
        let lo = min(values.min() ?? 0, base ?? .infinity), hi = max(values.max() ?? 1, base ?? -.infinity)
        StoryLineShape(values: values, lo: lo, hi: hi).trim(from: 0, to: part)
            .stroke(StoryInk.ink, style: StrokeStyle(lineWidth: 1.8, lineCap: .round, lineJoin: .round))
            .frame(width: 66, height: 34)
            .modifier(TaleGrow(part: $part, wait: 0.35, time: 0.7))
            .accessibilityHidden(true)
    }
}

struct TaleShare: View {
    let item: MktItem
    @ObservedObject private var box = Markets.shared
    @State private var ratios: [(name: String, own: String, sector: String?)] = []
    @State private var did: (title: String, words: String)?

    private var m: Mkt { item.market }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            if let q = box.quote(item) {
                TaleTiles(tiles: [
                    q.open.map { TaleTiles.Tile(name: "Opened at", value: MktSay.price($0, m)) },
                    q.before.map { TaleTiles.Tile(name: "Closed before at", value: MktSay.price($0, m)) },
                ].compactMap { $0 })
            }
            TalePrices(item: item)
            if let q = box.quote(item) {
                VStack(spacing: 4) {
                    if let l = q.low, let h = q.high, h > l { TaleSlider(name: "Today", low: MktSay.price(l, m), high: MktSay.price(h, m), at: (q.price - l) / (h - l)) }
                    if let l = q.yearLow, let h = q.yearHigh, let y = q.inYear { TaleSlider(name: "Past year", low: MktSay.price(l, m), high: MktSay.price(h, m), at: y) }
                }
                .padding(.top, 14)
            }
            if !ratios.isEmpty {
                TaleTitle(text: "Next to its industry", small: item.sector ?? "")
                ForEach(Array(ratios.prefix(5).enumerated()), id: \.element.name) { n, r in
                    HStack {
                        Text(r.name).font(.system(size: 17))
                        Spacer()
                        Text(r.own).font(.system(size: 17, weight: .semibold)).frame(width: 84, alignment: .trailing)
                        Text(r.sector ?? "–").font(.system(size: 17)).foregroundStyle(StoryInk.mut).frame(width: 84, alignment: .trailing)
                    }
                    .monospacedDigit()
                    .padding(.horizontal, 20).frame(height: 52)
                    .overlay(alignment: .bottom) { if n < min(ratios.count, 5) - 1 { Rectangle().fill(StoryInk.hair).frame(height: 1).padding(.leading, 20) } }
                    .accessibilityElement(children: .combine)
                }
            }
            let news = box.news.filter { $0.symbols.contains(item.id) }.prefix(4)
            if !news.isEmpty {
                TaleTitle(text: "News")
                ForEach(Array(news.enumerated()), id: \.element.id) { n, x in
                    TaleRow(name: x.title, small: x.source + ", " + MktWhen.ago(x.at, dayOnly: x.dayOnly), lines: 3, last: n == news.count - 1)
                }
            }
            if let did {
                TaleTitle(text: "What it did to the price")
                VStack(alignment: .leading, spacing: 6) {
                    Text(did.words).font(.system(size: 17))
                    Text(did.title).font(.system(size: 15)).lineLimit(2)
                    Text(MktImpact.note).font(.system(size: 15))
                }
                .fixedSize(horizontal: false, vertical: true)
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(.horizontal, 20)
                .accessibilityElement(children: .combine)
            }
            TaleMore(text: "Open Markets") { MooRoute.open("money/markets") }
        }
        .task { if ratios.isEmpty { ratios = await box.ratios(item) } }
        .task { if did == nil { await impact() } }
    }

    private func impact() async {
        let now = Date(), own = item
        let events = MktEvents.of(news: box.news.filter { $0.symbols.contains(own.id) }, reports: box.reports.filter { $0.symbol == own.id }, now: now) { $0 == own.id ? own : nil }
        guard !events.isEmpty, let bars = try? await box.line(own, .year), bars.count > 1 else { return }
        let index = (try? await box.line(Markets.main(m), .year)) ?? []
        for e in events.sorted(by: { $0.day > $1.day }).prefix(6) {
            guard let i = MktImpact.of(e, bars: bars, index: index, now: now), i.size != .unknown else { continue }
            did = (e.title, i.words)
            return
        }
    }
}

struct TalePrices: View {
    let item: MktItem
    var named = false
    @ObservedObject private var box = Markets.shared
    @EnvironmentObject private var door: StoryDoor
    @Environment(\.accessibilityReduceMotion) private var calm
    @State private var span = MktSpan.year
    @State private var got: [MktSpan: [MktBar]] = [:]
    @State private var fault = false
    @State private var read: Double?
    @State private var felt = -1
    @State private var part = 0.0

    private var m: Mkt { item.market }
    private var bars: [MktBar] { got[span] ?? [] }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            chart
            TalePick(all: MktSpan.allCases, on: $span) { $0.rawValue }.padding(.top, 12)
        }
        .task(id: span) {
            guard got[span] == nil else { grow(); return }
            fault = false
            do { got[span] = try await box.line(item, span); grow() } catch { if !Task.isCancelled { fault = true } }
        }
    }

    private func grow() {
        if calm || StoryInk.forced { part = 1; return }
        var t = Transaction(); t.disablesAnimations = true
        withTransaction(t) { part = 0 }
        withAnimation(.timingCurve(0.3, 0.1, 0.2, 1, duration: 0.9)) { part = 1 }
    }

    private var says: (big: String, small: String) {
        guard bars.count > 1, let first = bars.first, let last = bars.last else { return (fault ? "No prices for this" : " ", " ") }
        let from = span == .day ? (box.quote(item)?.before ?? first.close) : first.close
        func pc(_ v: Double) -> String { from > 0 ? MktSay.change((v / from - 1) * 100) : "" }
        guard let read else { return (pc(last.close), span == .day ? "today" : span.says) }
        let b = bars[StoryMath.reads(read, bars.count)], k = MktClock.key(b.end, m)
        let when = span == .day ? MktWhen.time(b.end) : span == .week ? MktStamp.day(k) + ", " + MktWhen.show(b.end, "HH:mm") : MktStamp.day(k) + " " + String(k.prefix(4))
        return (MktSay.price(b.close, m), when + ", " + pc(b.close))
    }

    private var tone: Color {
        guard let first = bars.first, let last = bars.last else { return StoryInk.ink }
        let from: Double = span == .day ? (box.quote(item)?.before ?? first.close) : first.close
        return last.close < from ? StoryInk.act : StoryInk.ink
    }
    private var chart: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(alignment: .firstTextBaseline, spacing: 8) {
                Text(says.big).font(.system(size: 21, weight: .bold))
                Text((named && read == nil && bars.count > 1 ? item.name + ", " : "") + says.small).font(.system(size: 15)).foregroundStyle(StoryInk.mut)
                Spacer(minLength: 0)
            }
            .monospacedDigit().lineLimit(1).padding(.horizontal, 20)
            .accessibilityElement(children: .combine)
            ZStack {
                if bars.count > 1 {
                    StoryLineDrawing(line: Tale.Line(values: bars.map(\.close), base: span == .day ? box.quote(item)?.before : nil, read: { _ in ("", "") }),
                                     draw: part, read: read, color: tone, under: StoryInk.page, width: 2.6)
                }
                TaleFinger { x in
                    read = x
                    guard let x else { felt = -1; return }
                    let s = StoryMath.reads(x, bars.count) * 40 / max(bars.count, 1)
                    if s != felt { if felt >= 0 { StoryFeel.tick() }; felt = s }
                }
                .allowsHitTesting(door.isOpen && bars.count > 1)
            }
            .frame(height: 170)
        }
        .padding(.top, 20)
    }
}

struct TaleRates: View {
    let rows: [(name: String, small: String, value: String)]
    var tiles: [TaleTiles.Tile] = []
    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            if !tiles.isEmpty { TaleTiles(tiles: tiles).padding(.bottom, 12) }
            ForEach(Array(rows.enumerated()), id: \.offset) { n, r in TaleRow(name: r.name, small: r.small, value: r.value, last: n == rows.count - 1) }
            TaleMore(text: "Open Markets") { MooRoute.open("money/markets") }
        }
    }
}

struct TaleRead: View {
    struct Next: Identifiable { var id: String; var title: String; var small: String }
    struct More: Identifiable { var title: String; var small: String; var link: URL; var id: URL { link } }
    var points: [String] = []
    var text = ""
    var rows: [(name: String, small: String, value: String)] = []
    var shares: [MktItem] = []
    var next: [Next] = []
    var also: [More] = []
    var link: URL?
    var photo: URL?
    var credit = ""
    var more: (text: String, go: () -> Void)?

    @ObservedObject private var box = Markets.shared
    @EnvironmentObject private var door: StoryDoor
    static var startShort = false
    @State private var full: Bool? = TaleRead.startShort ? false : nil
    @State private var other: URL?
    @State private var came = false

    private var isFull: Bool { link != nil && (full ?? text.isEmpty) }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            if isFull, let link {
                if came {
                    TaleWeb(link: other ?? link, short: { full = false; other = nil }).id(other ?? link).frame(height: door.room)
                } else {
                    StorySkeleton().padding(.top, 14).frame(height: door.room, alignment: .top)
                }
            } else { short }
        }
        .onAppear { tell() }
        .onChange(of: isFull) { _, _ in tell() }
        .task(id: door.isLive) {
            guard door.isLive, !came else { return }
            try? await Task.sleep(nanoseconds: 350_000_000)
            if !Task.isCancelled { came = true }
        }
    }
    private func tell() {
        door.flush = isFull
        door.other = link == nil ? "" : isFull ? "Short version" : "Full page"
        door.swap = { let on = !isFull; if !on { other = nil }; full = on }
        guard !isFull else { return }
        door.site = ""
        door.inner = nil
        if let link { door.out = { [weak door = door] in door?.leave { UIApplication.shared.open(link) } } }
    }

    @ViewBuilder private var short: some View {
        if let photo {
            VStack(alignment: .leading, spacing: 6) {
                AsyncImage(url: photo, transaction: Transaction(animation: .easeOut(duration: 0.2))) { p in
                    if let i = p.image { i.resizable().scaledToFill() } else { StoryInk.soft }
                }
                .frame(maxWidth: .infinity).frame(height: 214).clipped().accessibilityHidden(true)
                if !credit.isEmpty { Text("Photo: " + credit).font(.system(size: 13)).foregroundStyle(StoryInk.mut).padding(.horizontal, 20) }
            }
            .padding(.bottom, 12)
        }
        if !text.isEmpty {
            Text(text).font(.system(size: 19)).lineSpacing(5).fixedSize(horizontal: false, vertical: true)
                .padding(.horizontal, 20).padding(.top, 6).padding(.bottom, 10)
        }
        ForEach(Array(points.enumerated()), id: \.offset) { _, p in
            HStack(alignment: .firstTextBaseline, spacing: 12) {
                Circle().fill(StoryInk.ink).frame(width: 7, height: 7).offset(y: -2)
                Text(p).font(.system(size: 18)).lineSpacing(3).fixedSize(horizontal: false, vertical: true)
            }
            .padding(.horizontal, 20).padding(.vertical, 7)
            .accessibilityElement(children: .combine)
        }
        ForEach(Array(rows.enumerated()), id: \.offset) { n, r in TaleRow(name: r.name, small: r.small, value: r.value, lines: 3, last: n == rows.count - 1) }
        let priced = shares.filter { box.quote($0) != nil }
        if !priced.isEmpty {
            TaleTitle(text: "Shares in it")
            ForEach(Array(priced.enumerated()), id: \.element.id) { n, i in
                if let q = box.quote(i) {
                    TaleRow(name: i.name, small: box.watches(i) ? "You watch it" : i.symbol, value: MktSay.price(q.price, i.market), note: q.percent.map { MktSay.change($0) } ?? "",
                            act: (q.percent ?? 0) < 0, last: n == priced.count - 1)
                }
            }
        }
        if !next.isEmpty {
            TaleTitle(text: "Next to read")
            ForEach(Array(next.enumerated()), id: \.element.id) { n, x in
                TaleRow(name: x.title, small: x.small, lines: 3, last: n == next.count - 1, tap: { door.go(x.id) })
            }
        }
        if !also.isEmpty {
            TaleTitle(text: "More on this")
            ForEach(Array(also.enumerated()), id: \.element.id) { n, x in
                TaleRow(name: x.title, small: x.small, lines: 3, last: n == also.count - 1, tap: { other = x.link; full = true; door.pull() })
            }
        }
        if let more { TaleMore(text: more.text, go: more.go) }
    }
}

struct TaleWeb: View {
    let link: URL
    var short: () -> Void
    @StateObject private var load = TaleWebLoad()
    @EnvironmentObject private var door: StoryDoor

    var body: some View {
        VStack(spacing: 0) {
            HStack(spacing: 6) {
                Image(systemName: "lock.fill").font(.system(size: 12))
                Text(host).font(.system(size: 15)).lineLimit(1)
            }
            .foregroundStyle(StoryInk.mut)
            .padding(.horizontal, 20).frame(maxWidth: .infinity).frame(height: 36).background(StoryInk.soft)
            ZStack(alignment: .topLeading) {
                TaleWebView(link: link, load: load, door: door)
                if load.failed {
                    VStack(spacing: 14) {
                        Text("The page didn't open").font(.system(size: 19, weight: .semibold))
                        Button("Try again") { load.again() }.font(.system(size: 17, weight: .medium))
                        Button("Short version", action: short).font(.system(size: 17, weight: .medium))
                    }
                    .padding(.top, 84).frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top).background(StoryInk.page)
                }
                GeometryReader { g in
                    Rectangle().fill(StoryInk.ink).frame(width: g.size.width * CGFloat(load.part), height: 2.5)
                        .opacity(load.part < 1 && !load.failed ? 1 : 0)
                        .animation(.easeOut(duration: 0.25), value: load.part)
                }
                .frame(height: 2.5).allowsHitTesting(false)
            }
        }
        .onAppear {
            door.site = host
            door.again = { [weak load = load] in load?.again() }
            door.out = { [weak door = door, weak load = load] in door?.leave { UIApplication.shared.open(load?.url ?? link) } }
        }
        .onChange(of: host) { _, h in door.site = h }
    }
    private var host: String { (load.host ?? link.host ?? "").replacingOccurrences(of: "www.", with: "") }
}
@MainActor final class TaleWebLoad: ObservableObject {
    @Published var part = 0.05
    @Published var failed = false
    @Published var host: String?
    var url: URL?
    var again: () -> Void = {}
}
private struct TaleWebView: UIViewRepresentable {
    let link: URL
    let load: TaleWebLoad
    let door: StoryDoor

    func makeCoordinator() -> Guide { Guide(load, link) }
    func makeUIView(context: Context) -> WKWebView {
        let c = WKWebViewConfiguration()
        c.websiteDataStore = WKWebsiteDataStore(forIdentifier: UUID(uuidString: "6B7A2C1E-52E5-4D0B-9C55-1F0C6E1A2512")!)
        c.allowsInlineMediaPlayback = true
        c.mediaTypesRequiringUserActionForPlayback = .all
        let w = WKWebView(frame: .zero, configuration: c)
        w.isOpaque = false
        w.backgroundColor = StoryInk.pageUI
        w.scrollView.contentInsetAdjustmentBehavior = .never
        w.scrollView.contentInset.bottom = door.floor
        w.scrollView.verticalScrollIndicatorInsets.bottom = door.floor
        w.navigationDelegate = context.coordinator
        w.uiDelegate = context.coordinator
        w.allowsBackForwardNavigationGestures = false
        context.coordinator.watch(w)
        #if targetEnvironment(simulator)
        if StoryInk.forced { w.loadHTMLString(TaleShot.paper, baseURL: nil); door.inner = w.scrollView; return w }
        #endif
        w.load(URLRequest(url: link, timeoutInterval: 25))
        door.inner = w.scrollView
        return w
    }
    func updateUIView(_ w: WKWebView, context: Context) {}
    static func dismantleUIView(_ w: WKWebView, coordinator: Guide) { coordinator.end(); w.stopLoading() }

    @MainActor final class Guide: NSObject, WKNavigationDelegate, WKUIDelegate {
        let load: TaleWebLoad
        let link: URL
        private var eye: NSKeyValueObservation?
        init(_ l: TaleWebLoad, _ u: URL) { load = l; link = u }
        func watch(_ w: WKWebView) {
            eye = w.observe(\.estimatedProgress) { [weak self] w, _ in
                Task { @MainActor in self?.load.part = max(0.05, w.estimatedProgress) }
            }
            load.again = { [weak w, weak self] in
                guard let self else { return }
                self.load.failed = false
                w?.load(URLRequest(url: self.link, timeoutInterval: 25))
            }
        }
        func end() { eye = nil }
        func webView(_ w: WKWebView, decidePolicyFor a: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            let s = a.request.url?.scheme?.lowercased() ?? ""
            decisionHandler(["https", "http", "about", "blob", "data"].contains(s) ? .allow : .cancel)
        }
        func webView(_ w: WKWebView, createWebViewWith c: WKWebViewConfiguration, for a: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
            if a.targetFrame == nil, a.navigationType == .linkActivated { w.load(a.request) }
            return nil
        }
        func webView(_ w: WKWebView, didCommit n: WKNavigation!) { load.host = w.url?.host; load.url = w.url }
        func webView(_ w: WKWebView, didFinish n: WKNavigation!) { load.part = 1 }
        func webView(_ w: WKWebView, didFailProvisionalNavigation n: WKNavigation!, withError e: Error) { fail(e) }
        func webView(_ w: WKWebView, didFail n: WKNavigation!, withError e: Error) { fail(e) }
        private func fail(_ e: Error) { if (e as NSError).code != NSURLErrorCancelled, (e as NSError).code != 102 { load.failed = true } }
    }
}

struct TaleMoney: View {
    let tiles: [TaleTiles.Tile]
    let bars: [TaleBars.Bar]
    let big: [(name: String, small: String, value: String)]
    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            TaleTiles(tiles: tiles, across: 3)
            if !bars.isEmpty { TaleTitle(text: "Where it went"); TaleBars(bars: bars) }
            if !big.isEmpty {
                TaleTitle(text: "Biggest payments")
                ForEach(Array(big.enumerated()), id: \.offset) { n, r in TaleRow(name: r.name, small: r.small, value: r.value, last: n == big.count - 1) }
            }
            TaleMore(text: "Open Money") { MooRoute.open("money") }
        }
    }
}

struct TaleMorning: View {
    let tiles: [TaleTiles.Tile]
    let say: String
    let night: [(name: String, value: String)]
    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            if !tiles.isEmpty { TaleTiles(tiles: tiles, across: 3) }
            if !say.isEmpty {
                Text(say).font(.system(size: 19, weight: .medium)).lineSpacing(4).fixedSize(horizontal: false, vertical: true)
                    .padding(.horizontal, 20).padding(.top, 22)
            }
            if !night.isEmpty {
                TaleTitle(text: "Last night")
                ForEach(Array(night.enumerated()), id: \.offset) { n, r in
                    let long = r.value.count > 18
                    TaleRow(name: r.name, small: long ? r.value : "", value: long ? "" : r.value, last: n == night.count - 1)
                }
            }
            TaleMore(text: "Open your day") { MooRoute.open("routine") }
        }
    }
}

struct TaleWorkout: View {
    let tiles: [TaleTiles.Tile]
    let muscles: [TaleBars.Bar]
    let list: [(name: String, small: String, value: String)]
    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            TaleTiles(tiles: tiles)
            if !muscles.isEmpty { TaleTitle(text: "Muscles worked"); TaleBars(bars: muscles) }
            if !list.isEmpty {
                TaleTitle(text: "Exercises")
                ForEach(Array(list.enumerated()), id: \.offset) { n, r in TaleRow(name: r.name, small: r.small, value: r.value, last: n == list.count - 1) }
            }
            TaleMore(text: "Open Workout") { GymStart.openGymPage() }
        }
    }
}

struct TaleSlides: View {
    let slides: [StorySlide]
    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            ForEach(Array(slides.enumerated()), id: \.offset) { at, s in
                switch s {
                case .big(let k, let n, let c, let b):
                    TaleTitle(text: k, small: n, first: at == 0)
                    if b.isEmpty { Text(c).font(.system(size: 17)).foregroundStyle(StoryInk.mut).padding(.horizontal, 20) } else { bars(b) }
                case .bars(let k, let t, let b):
                    TaleTitle(text: t.isEmpty ? k : t, first: at == 0)
                    bars(b)
                case .list(let k, let t, let r):
                    TaleTitle(text: t.isEmpty ? k : t, first: at == 0)
                    ForEach(Array(r.enumerated()), id: \.offset) { n, x in
                        TaleRow(name: x.title, small: x.note, note: x.key, act: x.hot, lines: 2, last: n == r.count - 1)
                    }
                }
            }
            TaleMore(text: "Open Pulse") { MooRoute.open(MooLink.shared.paired ? "pulse" : "pulsechat") }
        }
    }
    private func bars(_ b: [StoryBar]) -> some View {
        TaleBars(bars: b.map { TaleBars.Bar(name: $0.label, says: $0.note.isEmpty ? String(Int($0.value)) : $0.note, value: $0.value) })
    }
}

struct TaleWork: View {
    struct Part: Identifiable { var name: String; var items: [PulseItem]; var id: String { name } }
    let parts: [Part]
    let day: (PulseItem) -> String
    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            ForEach(parts) { p in
                TaleTitle(text: p.name, small: "\(p.items.count)", first: p.id == parts.first?.id)
                ForEach(Array(p.items.prefix(8).enumerated()), id: \.element.key) { n, i in
                    TaleRow(name: i.title.isEmpty ? i.key : i.title, small: i.key + (i.state.isEmpty ? "" : ", " + i.state.replacingOccurrences(of: "_", with: " ")), value: "", note: day(i),
                            act: i.overdue, lines: 2, last: n == min(p.items.count, 8) - 1)
                }
            }
            TaleMore(text: "Open your work") { MooRoute.open(MooLink.shared.paired ? "pulse/work" : "pulsechat") }
        }
    }
}
