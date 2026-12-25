import Combine
import SwiftUI

@MainActor
final class V2Highlights: ObservableObject {
    static let shared = V2Highlights()
    @Published private(set) var covers: [V2Cover] = []
    @Published var show: String?
    let spots = V2CoverSpots()

    private var hers: [StoryRing] = []
    private var lines: [String: String] = [:]
    private var made = false
    private var watch: AnyCancellable?

    var fresh: Int { covers.filter(\.isNew).count }

    private init() {
        watch = StoryDay.shared.$rings.receive(on: RunLoop.main).sink { [weak self] _ in self?.draw() }
    }

    func pretend(_ c: [V2Cover]) { made = true; covers = V2Cover.order(c) }

    func wake() { if !made { StoryDay.shared.wake(); draw() } }

    func take(_ l: [[String: Any]]) {
        hers = l.compactMap { x in
            guard let id = x["id"] as? String, !id.isEmpty, let label = x["label"] as? String else { return nil }
            lines[id] = x["line"] as? String ?? ""
            return StoryRing(id: id, label: label, icon: x["icon"] as? String ?? "bubble.left.fill", tales: [], fresh: x["fresh"] as? Bool ?? false,
                             load: { await Self.read(id, label) })
        }
        draw()
    }

    private func draw() {
        guard !made else { return }
        let new = V2Cover.order((StoryDay.shared.rings + hers).map(cover))
        if new != covers { covers = new }
    }

    private func cover(_ r: StoryRing) -> V2Cover {
        guard let first = r.tales.first else {
            return V2Cover(id: r.id, name: r.label, line: lines[r.id] ?? "", icon: r.icon, fresh: r.fresh ? 1 : 0)
        }
        let seen = StoryDay.shared.seen
        var c = V2Cover(id: r.id, name: r.label, icon: r.icon, parts: r.tales.count, fresh: r.tales.filter { seen.fresh($0.id, $0.mark) }.count)
        switch first.head {
        case .number(let n):
            (c.big, c.unit) = Self.split(n.say(n.value))
            c.line = r.tales.count > 1 ? [first.title, first.small].filter { !$0.isEmpty }.joined(separator: ", ") : first.small
        case .words(let w):
            if r.tales.count > 1 { c.big = "\(r.tales.count)"; c.unit = "stories" }
            c.line = w
        }
        switch first.drawing {
        case .line(let l) where l.values.count > 2: c.art = .line(Self.thin(l.values))
        case .bars(let b) where b.count > 1 && b.contains(where: { $0.value > 0 }): c.art = .bars(b.map(\.value), lit: b.firstIndex(where: \.lit))
        default: break
        }
        return c
    }

    static func split(_ s: String) -> (String, String) {
        guard let cut = s.lastIndex(of: " ") else { return (s, "") }
        let tail = s[s.index(after: cut)...]
        guard tail.count <= 5, tail.allSatisfy(\.isLetter) else { return (s, "") }
        return (String(s[..<cut]), String(tail))
    }

    static func thin(_ v: [Double]) -> [Double] {
        guard v.count > 32 else { return v }
        return (0..<32).map { v[Int((Double($0) / 31 * Double(v.count - 1)).rounded())] }
    }

    func openFirst() { if let c = covers.first { open(c, spots.at[c.id] ?? .zero) } }

    func open(_ c: V2Cover, _ at: CGRect) {
        guard !made else { return }
        let all = Dictionary((StoryDay.shared.rings + hers).map { ($0.id, $0) }, uniquingKeysWith: { a, _ in a })
        let faces = Dictionary(covers.map { ($0.id, $0) }, uniquingKeysWith: { a, _ in a }), lead = covers.first?.id
        var told: Set<String> = []
        StatusBar.light()
        StoryStage.open(covers.compactMap { all[$0.id] }, at: c.id, from: at.width > 8 ? at : nil,
                        face: { r in AnyView(V2Covers.pressed(faces[r.id] ?? V2Cover(id: r.id, name: r.label, icon: r.icon), lead: r.id == lead)) },
                        place: { [weak self] id in
                            guard let self else { return nil }
                            self.show = id
                            try? await Task.sleep(nanoseconds: 120_000_000)
                            return self.spots.at[id]
                        },
                        saw: { r, t in
                            if r.load == nil { StoryDay.shared.saw(t) } else if !t.isWaiting, told.insert(r.id).inserted { Self.js("seen", r.id) }
                        },
                        closed: { [weak self] in
                            StatusBar.back()
                            self?.show = nil
                            StoryDay.shared.make()
                        })
    }

    private static func js(_ what: String, _ id: String) {
        guard let d = try? JSONEncoder().encode(id), let s = String(data: d, encoding: .utf8) else { return }
        TabState.shared.web?.evaluateJavaScript("window.KV2 && window.KV2.\(what)(\(s))", completionHandler: nil)
    }

    private static func read(_ id: String, _ label: String) async -> [Tale] {
        guard let web = TabState.shared.web else { return [] }
        let v = try? await web.callAsyncJavaScript("return window.KV2 ? await window.KV2.read(id) : '[]'", arguments: ["id": id], in: nil, contentWorld: .page)
        guard let s = v as? String, let d = s.data(using: .utf8), let l = try? JSONSerialization.jsonObject(with: d) as? [[String: Any]] else { return [] }
        return l.enumerated().compactMap { n, x in StoryBridge.hers(id, label, n, x) }
    }
}

struct V2HighlightsSection: View {
    @ObservedObject private var all = V2Highlights.shared

    var body: some View {
        VStack(spacing: 0) {
            if !all.covers.isEmpty {
                V2Section("Highlights", count: all.fresh == 0 ? "All seen" : "", link: all.fresh > 0 ? "\(all.fresh) new" : "", go: { all.openFirst() }) {
                    V2Covers(covers: all.covers, spots: all.spots, show: $all.show) { c, r in all.open(c, r) }
                }
            }
        }
        .onAppear { all.wake() }
    }
}
