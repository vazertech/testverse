import SwiftUI
import WebKit

@MainActor enum StoryBridge {
    private static var web: WKWebView? { TabState.shared.web }

    static func handle(_ d: [String: Any]) {
        switch d["act"] as? String {
        case "hello": push(pictures: true); StoryDay.shared.wake()
        case "open": open(d)
        case "voice": StoryVoice.live?.heard(d)
        default: break
        }
    }

    static func push(pictures: Bool = false) {
        guard let web else { return }
        let rings: [[String: Any]] = StoryInk.on ? StoryDay.shared.rings.map { ["id": $0.id, "label": $0.label, "icon": $0.icon, "fresh": $0.fresh] } : []
        var call = "window.__kosmosV2 = \(StoryInk.on); window.MooTales && window.MooTales.set(\(json(rings))"
        if pictures { call += ", " + json(icons()) }
        web.evaluateJavaScript(call + ")", completionHandler: nil)
    }
    private static func json(_ v: Any) -> String {
        (try? JSONSerialization.data(withJSONObject: v)).flatMap { String(data: $0, encoding: .utf8) }?.replacingOccurrences(of: "</", with: "<\\/") ?? "[]"
    }
    private static func icons() -> [String: String] {
        var out: [String: String] = [:]
        for n in ["sun.max.fill", "newspaper.fill", "book.fill", "person.2.fill", "fork.knife", "clock.fill", "bell.fill", "bubble.left.fill",
                  "chart.line.uptrend.xyaxis", "eye.fill", "sun.horizon.fill", "indianrupeesign", "dumbbell.fill", "checklist", "sparkles", "square.stack.3d.up.fill"] {
            guard let i = UIImage(systemName: n, withConfiguration: UIImage.SymbolConfiguration(pointSize: 26, weight: .semibold))?.withTintColor(.white, renderingMode: .alwaysOriginal) else { continue }
            let f = UIGraphicsImageRendererFormat(); f.scale = 3; f.opaque = false
            let p = UIGraphicsImageRenderer(size: CGSize(width: 34, height: 34), format: f).pngData { _ in
                i.draw(in: CGRect(x: (34 - i.size.width) / 2, y: (34 - i.size.height) / 2, width: i.size.width, height: i.size.height))
            }
            out[n] = "data:image/png;base64," + p.base64EncodedString()
        }
        return out
    }

    private static func open(_ d: [String: Any]) {
        guard StoryInk.on, let at = d["at"] as? String, let row = d["rings"] as? [[String: Any]] else { return }
        if let m = d["muted"] as? Bool, UserDefaults.standard.object(forKey: "stories.muted") == nil { UserDefaults.standard.set(m, forKey: "stories.muted") }
        let mine = Dictionary(StoryDay.shared.rings.map { ($0.id, $0) }, uniquingKeysWith: { a, _ in a })
        let rings = row.compactMap { x -> StoryRing? in
            guard let id = x["id"] as? String, !id.isEmpty else { return nil }
            if x["mine"] as? Bool == true { return mine[id] }
            let label = x["label"] as? String ?? ""
            return StoryRing(id: id, label: label, icon: x["icon"] as? String ?? "bubble.left.fill", tales: [], fresh: x["fresh"] as? Bool ?? false, load: { await read(id, label) })
        }
        var told: Set<String> = []
        StoryStage.open(rings, at: at, from: rect(d["rect"]), place: { id in await place(id) }, saw: { r, t in
            if r.load == nil { StoryDay.shared.saw(t) }
            else if !t.isWaiting, told.insert(r.id).inserted, let s = quoted(r.id) { web?.evaluateJavaScript("window.MooTales && window.MooTales.seen(\(s))", completionHandler: nil) }
        }, closed: {
            web?.evaluateJavaScript("window.MooTales && window.MooTales.closed()", completionHandler: nil)
            StoryDay.shared.make()
        })
    }
    private static func quoted(_ s: String) -> String? { (try? JSONEncoder().encode(s)).flatMap { String(data: $0, encoding: .utf8) } }

    private static func rect(_ v: Any?) -> CGRect? {
        guard let web, let l = (v as? [NSNumber])?.map(\.doubleValue), l.count == 4, l[2] > 0 else { return nil }
        return web.convert(CGRect(x: l[0], y: l[1], width: l[2], height: l[3]), to: nil)
    }
    private static func place(_ id: String) async -> CGRect? {
        guard let web else { return nil }
        let v = try? await web.callAsyncJavaScript("return window.MooTales ? window.MooTales.place(id) : null", arguments: ["id": id], in: nil, contentWorld: .page)
        return rect(v)
    }
    private static func read(_ id: String, _ label: String) async -> [Tale] {
        guard let web else { return [] }
        let v = try? await web.callAsyncJavaScript("return window.MooTales ? await window.MooTales.read(id) : '[]'", arguments: ["id": id], in: nil, contentWorld: .page)
        guard let s = v as? String, let d = s.data(using: .utf8), let l = try? JSONSerialization.jsonObject(with: d) as? [[String: Any]] else { return [] }
        return l.enumerated().compactMap { n, x in hers(id, label, n, x) }
    }

    static func hers(_ ring: String, _ label: String, _ n: Int, _ x: [String: Any]) -> Tale? {
        func s(_ k: String) -> String { (x[k] as? String)?.trimmingCharacters(in: .whitespacesAndNewlines) ?? "" }
        let text = s("text"), rows = (x["rows"] as? [[String: Any]] ?? []).map { r -> (name: String, small: String, value: String) in
            let items = (r["items"] as? [String]) ?? []
            return (name: r["label"] as? String ?? "", small: items.prefix(3).joined(separator: "\n"), value: r["detail"] as? String ?? "")
        }.filter { !$0.name.isEmpty }
        guard !text.isEmpty || !rows.isEmpty else { return nil }
        let first = opening(text), rest = first == text ? "" : text
        let title = [s("topic"), s("kicker"), label].first { !$0.isEmpty } ?? label
        let link = URL(string: s("link")).flatMap { $0.scheme == "https" ? $0 : nil }, photo = URL(string: s("photo")).flatMap { $0.scheme == "https" ? $0 : nil }
        var voice: Tale.Voice?
        if !s("audio").isEmpty { voice = Tale.Voice(path: s("audio"), cues: cues(x["cues"], text)) }
        var drawing = Tale.Drawing.none
        if let v = x["values"] as? [Any], !v.isEmpty {
            let l = x["labels"] as? [String] ?? [], unit = s("unit")
            drawing = .bars(v.enumerated().map { i, a -> Tale.Bar in
                var says = "–", d = 0.0
                if let n = (a as? NSNumber)?.doubleValue {
                    d = n
                    says = n == n.rounded() ? String(Int(n)) : String(format: "%.1f", n)
                    if !unit.isEmpty { says += " " + unit }
                }
                return Tale.Bar(id: i, label: l.indices.contains(i) ? l[i] : "", value: abs(d), says: says, lit: i == v.count - 1)
            })
        }
        let small = [s("source"), time(s("time"))].filter { !$0.isEmpty }.joined(separator: ", ")
        let credit = s("credit")
        return Tale(id: "h.\(ring).\(s("id").isEmpty ? String(n) : s("id"))", title: title, slim: label, head: .words(first.isEmpty ? title : first), small: small, drawing: drawing,
                    page: { _ in AnyView(TaleRead(points: [], text: rest, rows: rows, link: link, photo: photo, credit: credit)) },
                    link: link, voice: voice, seconds: min(14, max(6, Double(text.split(separator: " ").count) / 3.2)), mark: "")
    }
    static func opening(_ t: String) -> String {
        guard t.count > 110 else { return t }
        var end: String.Index?
        t.enumerateSubstrings(in: t.startIndex..., options: [.bySentences, .localized]) { _, r, _, stop in end = r.upperBound; stop = true }
        let one = String(t[..<(end ?? t.endIndex)]).trimmingCharacters(in: .whitespacesAndNewlines)
        if one.count <= 130 { return one }
        let cut = one.prefix(118)
        return (cut.lastIndex(of: " ").map { String(cut[..<$0]) } ?? String(cut)) + "…"
    }
    private static func cues(_ v: Any?, _ text: String) -> [(at: Double, text: String)] {
        let given = (v as? [[Any]] ?? []).compactMap { c -> (at: Double, text: String)? in
            guard c.count > 1, let a = (c[0] as? NSNumber)?.doubleValue, let t = c[1] as? String else { return nil }
            return (at: a, text: t)
        }
        if !given.isEmpty { return given }
        let w = text.split(whereSeparator: \.isWhitespace).map(String.init)
        guard !w.isEmpty else { return [] }
        return stride(from: 0, to: w.count, by: 9).map { i in (at: Double(i) / Double(w.count), text: w[i..<min(i + 9, w.count)].joined(separator: " ")) }
    }
    private static func time(_ t: String) -> String {
        if t.count >= 16, t.range(of: #"^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}"#, options: .regularExpression) != nil { return String(t.dropFirst(11).prefix(5)) }
        return t
    }
}

@MainActor final class StoryTopics {
    static let shared = StoryTopics()
    struct Item: Codable, Equatable { var topic: String; var title: String; var source: String; var link: String; var at: Date }
    private struct Kept: Codable { var names: [String] = []; var items: [Item] = []; var at = Date.distantPast; var asked = Date.distantPast; var hers = "" }
    private var kept: Kept
    private static let key = "stories.topics"

    init() { kept = UserDefaults.standard.data(forKey: Self.key).flatMap { try? JSONDecoder().decode(Kept.self, from: $0) } ?? Kept() }
    func pretend(_ l: [Item]) { kept = Kept(names: l.map(\.topic), items: l) }

    func refresh() async {
        let now = Date()
        if MooLink.shared.paired, now.timeIntervalSince(kept.asked) > 1800 {
            if let d = await MooLink.shared.getJSON("/api/you/topics") {
                let l = ((d["defaults"] as? [String]) ?? []) + ((d["topics"] as? [String]) ?? [])
                if !l.isEmpty { kept.names = Array(l.prefix(12)) }
                kept.asked = now
            }
            if let d = await MooLink.shared.getJSON("/api/highlights"), let s = d["slides"] as? [[String: Any]], !s.isEmpty { kept.hers = d["day"] as? String ?? "" }
        }
        if !kept.names.isEmpty, now.timeIntervalSince(kept.at) > 3 * 3600 {
            var got: [Item] = []
            for n in kept.names { got += await Self.read(n) }
            if !got.isEmpty { kept.items = got; kept.at = now }
        }
        if let d = try? JSONEncoder().encode(kept) { UserDefaults.standard.set(d, forKey: Self.key) }
    }

    private static let net: URLSession = {
        let c = URLSessionConfiguration.ephemeral
        c.timeoutIntervalForRequest = 8; c.httpShouldSetCookies = false; c.httpCookieAcceptPolicy = .never
        return URLSession(configuration: c)
    }()
    private static let when: DateFormatter = {
        let f = DateFormatter(); f.locale = Locale(identifier: "en_US_POSIX"); f.dateFormat = "EEE, dd MMM yyyy HH:mm:ss zzz"
        return f
    }()
    private static func read(_ topic: String) async -> [Item] {
        var c = URLComponents(string: "https://news.google.com/rss/search")!
        c.queryItems = [URLQueryItem(name: "q", value: topic + " when:2d"), URLQueryItem(name: "hl", value: "en-IN"), URLQueryItem(name: "gl", value: "IN"), URLQueryItem(name: "ceid", value: "IN:en")]
        guard let u = c.url, let (d, r) = try? await net.data(from: u), (r as? HTTPURLResponse)?.statusCode == 200, d.count < 3_000_000 else { return [] }
        return MktFeedReader.read(d).prefix(8).compactMap { i in
            guard let at = when.date(from: i.date), i.link.hasPrefix("https://"), let cut = i.title.range(of: " - ", options: .backwards) else { return nil }
            return Item(topic: topic, title: String(i.title[..<cut.lowerBound]), source: String(i.title[cut.upperBound...]), link: i.link, at: at)
        }
    }

    func ring(_ seen: StorySeen, _ today: String) -> StoryRing? {
        if kept.hers == Board.dayF.string(from: Date()), !StoryInk.forced { return nil }
        let now = Markets.now
        var used: [Set<String>] = []
        let t = kept.names.compactMap { n -> Tale? in
            let l = kept.items.filter { $0.topic == n && now.timeIntervalSince($0.at) < 36 * 3600 && !seen.old($0.title, today: today) }
            guard let x = l.first(where: { i in !used.contains { StorySeen.same($0, StorySeen.words(i.title)) } }) else { return nil }
            used.append(StorySeen.words(x.title))
            let more = l.filter { $0.link != x.link && !StorySeen.same(StorySeen.words($0.title), StorySeen.words(x.title)) }.prefix(4).compactMap { i in
                URL(string: i.link).map { TaleRead.More(title: i.title, small: i.source + ", " + MktWhen.ago(i.at), link: $0) }
            }
            let small = x.source + ", " + StoryDay.since(x.at), same = l.filter { $0.source != x.source && StorySeen.same(StorySeen.words($0.title), StorySeen.words(x.title)) }.map(\.source)
            let when = StoryDay.since(x.at)
            let points = [same.isEmpty ? "Reported by \(x.source), \(when)." : "Reported by \(x.source), \(when), and also by \(same.prefix(3).joined(separator: ", "))."]
            return Tale(id: "k.topic." + x.link, title: n, slim: x.source, head: .words(x.title), small: small,
                        page: { _ in AnyView(TaleRead(points: points, also: Array(more), link: URL(string: x.link))) }, link: URL(string: x.link), seconds: 9, mark: "1")
        }
        let tile = Tale.Tile(big: "\(t.count)", unit: t.count == 1 ? "story" : "stories", line: StoryDay.few(t.map(\.title)))
        return t.isEmpty ? nil : StoryRing(id: "k.topics", label: "Your topics", icon: "sparkles", tales: t.map { x in var x = x; x.tile = tile; return x })
    }
}

struct StoryCircles: View {
    @ObservedObject private var day = StoryDay.shared
    @State private var away: String?
    @State private var spots = Spots()
    private final class Spots { var at: [String: CGRect] = [:] }

    var body: some View {
        ScrollViewReader { roll in
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(alignment: .top, spacing: 14) {
                    ForEach(day.rings) { r in
                        Button { open(r, roll) } label: { circle(r) }.buttonStyle(StoryCirclePress()).id(r.id)
                            .accessibilityLabel(r.label + (r.fresh ? ", new" : ""))
                    }
                }
                .padding(.horizontal, 20).padding(.vertical, 6)
            }
        }
        .onAppear { day.wake() }
    }
    private func circle(_ r: StoryRing) -> some View {
        VStack(spacing: 6) {
            ZStack {
                Circle().strokeBorder(r.fresh ? StoryInk.act : StoryInk.grip, lineWidth: 2.5)
                StoryDisc(ring: r).frame(width: 60, height: 60).opacity(away == r.id ? 0 : 1)
                    .background(GeometryReader { g in
                        Color.clear.onChange(of: g.frame(in: .global), initial: true) { _, f in spots.at[r.id] = f }
                    })
            }
            .frame(width: 72, height: 72)
            Text(r.label).font(.system(size: 13)).foregroundStyle(r.fresh ? StoryInk.ink : StoryInk.mut).lineLimit(1)
        }
        .frame(width: 74)
    }
    private func open(_ r: StoryRing, _ roll: ScrollViewProxy) {
        away = r.id
        StoryStage.open(day.rings, at: r.id, from: spots.at[r.id], place: { id in
            away = id
            roll.scrollTo(id)
            try? await Task.sleep(nanoseconds: 60_000_000)
            return spots.at[id]
        }, saw: { _, t in day.saw(t) }, closed: { away = nil; day.make() })
    }
}
private struct StoryCirclePress: ButtonStyle {
    func makeBody(configuration c: Configuration) -> some View {
        c.label.scaleEffect(c.isPressed ? 0.94 : 1).animation(.spring(response: 0.25, dampingFraction: 0.75), value: c.isPressed)
    }
}
