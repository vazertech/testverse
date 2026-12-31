import SwiftUI

@MainActor final class MktRatings: ObservableObject {
    static let shared = MktRatings()

    @Published private(set) var kept: [String: MktGiven] = [:]
    @Published private(set) var left = 0
    @Published private(set) var whole = 0
    private var made: [String: MktGiven] = [:]
    private var tables: [String: MktGiven] = [:]
    private var loose: Set<String> = []
    private var job: Task<Void, Never>?
    private var queue: [MktItem] = []
    private let file = "ratings.json"

    private init() { kept = MktDisk.read(file, [String: MktGiven].self) ?? [:] }

    static func key(_ i: MktItem) -> String { "\(i.market.rawValue):\(i.symbol)" }
    var busy: Bool { left > 0 }

    func of(_ i: MktItem) -> MktGiven? {
        guard MktInsightKeeper.fits(i) else { return nil }
        let k = Self.key(i)
        if Markets.shared.settings.sample { if let m = made[k] { return m } } else if let r = kept[k] { return r }
        return table(i)
    }
    private func table(_ i: MktItem) -> MktGiven? {
        guard i.kind == .fund, let a = MktFundFacts.of(i) else { return nil }
        let k = Self.key(i)
        if let t = tables[k] { return t }
        guard let r = MktInsight.fund(i, traits: nil, index: nil, worth: nil, about: a).rating, r.known else { return nil }
        let g = MktGiven(r, at: .distantPast, table: true)
        tables[k] = g
        return g
    }

    func keep(_ i: MktItem, _ r: MktRating) {
        guard r.known else { return }
        let box = Markets.shared, k = Self.key(i), g = MktGiven(r, at: Date())
        if box.settings.sample { made[k] = g; objectWillChange.send(); return }
        kept[k] = g
        if box.full(i.market) { loose.remove(k) } else { loose.insert(k) }
        MktDisk.write(file, kept.filter { !loose.contains($0.key) })
    }
    func kept(_ m: Mkt, _ symbol: String) -> Double? {
        let k = "\(m.rawValue):\(symbol)"
        return (Markets.shared.settings.sample ? made[k] : kept[k])?.score
    }
    func old(_ i: MktItem) -> Bool {
        guard let g = of(i), !g.table else { return true }
        return Date().timeIntervalSince(g.at) > 20 * 3600
    }

    func rate(_ some: [MktItem]) {
        guard !busy else { return }
        let todo = some.filter { old($0) }
        guard !todo.isEmpty else { return }
        whole = todo.count; left = todo.count
        queue = todo
        job = Task {
            async let a: Void = work()
            async let b: Void = work()
            async let c: Void = work()
            _ = await (a, b, c)
            queue = []; left = 0; whole = 0
        }
    }
    private func work() async {
        while !Task.isCancelled, let i = queue.first {
            queue.removeFirst()
            await Self.one(i)
            left = max(0, left - 1)
        }
    }
    func stop() { job?.cancel(); job = nil }

    func quiet() async {
        for i in Markets.shared.settings.watch where MktInsightKeeper.fits(i) && Markets.shared.full(i.market) && old(i) {
            if Task.isCancelled || busy { return }
            await Self.one(i)
        }
    }
    private static func one(_ i: MktItem) async { await MktInsightKeeper().load(await Markets.shared.tidy(i), brief: true) }
}

@MainActor extension MktIssueInsight {
    static func main(_ i: MktIPO) -> (view: MktMeasure.View, rating: MktRating)? {
        let first: [MktMeasure.View] = i.now(Markets.now) == .listed ? [.years, .day] : [.day, .years]
        for v in first { if let r = of(i, v).rating, r.known { return (v, r) } }
        return nil
    }
    static func record(_ m: Mkt?) -> MktRecord? {
        let done = Markets.shared.ipos.filter { (m == nil || $0.market == m) && $0.now(Markets.now) == .listed && $0.dayGain != nil && $0.kind != .shell }
        return MktRecord.of(done.compactMap { i in
            var s = of(i, .day)
            s.raw["banks"] = nil; s.raw["under"] = nil
            guard let v = s.rating?.score, let g = i.dayGain else { return nil }
            return (score: v, gain: g)
        })
    }
}

struct MktRing: View {
    let score: Double?
    var size: CGFloat = 46

    static func color(_ v: Double?) -> Color {
        guard let v else { return .secondary }
        return Skin.v2 ? Skin.ink : v >= 5.95 ? MktInk.up : v >= 4.45 ? MktInk.warm : MktInk.down
    }

    var body: some View {
        let w = max(3, size * 0.085)
        ZStack {
            Circle().stroke(Color.primary.opacity(0.1), lineWidth: w)
            if let s = score {
                Circle().trim(from: 0, to: CGFloat(max(0.02, min(1, s / 10)))).stroke(Self.color(s), style: StrokeStyle(lineWidth: w, lineCap: .round))
                    .rotationEffect(.degrees(-90))
            }
            Text(score.map(MktRating.say) ?? "–").font(.system(size: size * 0.33, weight: .semibold)).monospacedDigit()
                .foregroundStyle(score == nil ? Color.secondary : Color.primary)
        }
        .padding(w / 2)
        .frame(width: size, height: size)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(score.map { "Rated \(MktRating.say($0)) out of 10" } ?? "No rating yet")
    }
}

struct MktMini: View {
    let score: Double
    var body: some View {
        HStack(spacing: 4) {
            ZStack {
                Circle().stroke(Color.primary.opacity(0.14), lineWidth: 2.5)
                Circle().trim(from: 0, to: CGFloat(max(0.02, min(1, score / 10)))).stroke(MktRing.color(score), style: StrokeStyle(lineWidth: 2.5, lineCap: .round))
                    .rotationEffect(.degrees(-90))
            }
            .frame(width: 11, height: 11)
            Text(MktRating.say(score)).font(.system(size: 13, weight: .semibold)).monospacedDigit().foregroundStyle(.primary)
        }
        .fixedSize()
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("Rated \(MktRating.say(score)) out of 10")
    }
}

struct MktItemMini: View {
    @ObservedObject private var ratings = MktRatings.shared
    let item: MktItem
    var body: some View { if let s = ratings.of(item)?.score { MktMini(score: s) } }
}

struct MktRatingCard: View {
    let rating: MktRating
    let name: String
    @State private var open = false

    var body: some View {
        Button { Haptic.tap(); open = true } label: {
            VStack(alignment: .leading, spacing: 20) {
                HStack(spacing: 18) {
                    MktRing(score: rating.score, size: 84)
                    VStack(alignment: .leading, spacing: 4) {
                        Text(rating.word).font(.system(size: 22, weight: .semibold)).fixedSize(horizontal: false, vertical: true)
                        Text(rating.sure).font(.system(size: 15)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                    }
                    .multilineTextAlignment(.leading)
                    Spacer(minLength: 0)
                    Image(systemName: "chevron.right").font(.system(size: 13, weight: .semibold)).foregroundStyle(.tertiary)
                }
                if let l = rating.lid, let o = rating.open, o > l.most {
                    Text("Held at \(MktRating.say(l.most)), because \(l.why). Its figures alone would give \(MktRating.say(o)).")
                        .font(.system(size: 15)).foregroundStyle(.secondary).multilineTextAlignment(.leading).fixedSize(horizontal: false, vertical: true)
                } else if let l = rating.lid {
                    Text("Held at \(MktRating.say(l.most)), because \(l.why).")
                        .font(.system(size: 15)).foregroundStyle(.secondary).multilineTextAlignment(.leading).fixedSize(horizontal: false, vertical: true)
                }
                if rating.marks.count > 1 { VStack(spacing: 14) { ForEach(rating.parts) { MktPartBar(part: $0) } } }
                Text("See how it is worked out").font(.system(size: 14, weight: .medium)).foregroundStyle(.secondary)
            }
            .padding(18).frame(maxWidth: .infinity, alignment: .leading)
            .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MktInk.soft))
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel("\(rating.spoken). \(rating.short)").accessibilityHint("Shows how it is worked out")
        .sheet(isPresented: $open) { MktRatingSheet(rating: rating, name: name) }
    }
}

struct MktPartBar: View {
    let part: MktRating.Part
    var body: some View {
        HStack(spacing: 12) {
            Text(part.name).font(.system(size: 15)).frame(width: 74, alignment: .leading)
            MktPointBar(points: part.score)
            Text(part.score.map(MktRating.say) ?? "–").font(.system(size: 15, weight: .medium)).monospacedDigit().foregroundStyle(part.score == nil ? .secondary : .primary)
                .frame(width: 32, alignment: .trailing)
        }
    }
}

struct MktPointBar: View {
    let points: Double?
    var high: CGFloat = 7
    var body: some View {
        GeometryReader { g in
            ZStack(alignment: .leading) {
                Pill().fill(Color.primary.opacity(0.1))
                if let p = points { Pill().fill(MktRing.color(p)).frame(width: max(high, g.size.width * CGFloat(min(1, p / 10)))) }
            }
        }
        .frame(height: high).accessibilityHidden(true)
    }
}

struct MktRatingSheet: View {
    let rating: MktRating
    let name: String
    @Environment(\.openURL) private var open

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 30) {
                HStack(spacing: 18) {
                    MktRing(score: rating.score, size: 76)
                    VStack(alignment: .leading, spacing: 4) {
                        Text(name).font(.system(size: 24, weight: .semibold)).fixedSize(horizontal: false, vertical: true)
                        Text(rating.known ? "\(rating.word). \(rating.sure)." : rating.sure).font(.system(size: 15)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                    }
                }
                ForEach(rating.parts) { part($0) }
                if !rating.unknown.isEmpty { words("Not known", rating.unknown.joined(separator: " · ")) }
                VStack(alignment: .leading, spacing: 8) {
                    words("What usually came of it", rating.kind.odds)
                    if let f = rating.kind.from {
                        Button { if let u = URL(string: f.link) { open(u) } } label: {
                            HStack(spacing: 6) { Text(f.name).multilineTextAlignment(.leading); Image(systemName: "arrow.up.right").font(.system(size: 11, weight: .semibold)).foregroundStyle(.secondary) }
                                .font(.system(size: 15, weight: .medium))
                        }
                        .buttonStyle(.plain)
                    }
                }
                words("How it is worked out", MktRating.how)
                words("What it can't tell", MktRating.limits + " The scales were set on \(MktStamp.day(MktGuide.set)).")
            }
            .padding(20).padding(.top, 10)
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .presentationDetents([.large])
        .presentationDragIndicator(.visible)
    }

    private func words(_ head: String, _ text: String) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(head).font(.system(size: 17, weight: .semibold)).accessibilityAddTraits(.isHeader)
            Text(text).font(.system(size: 15)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
        }
    }

    private func part(_ p: MktRating.Part) -> some View {
        let mine = rating.marks.filter { $0.part == p.id }.sorted { $0.share > $1.share }
        return VStack(alignment: .leading, spacing: 12) {
            VStack(alignment: .leading, spacing: 4) {
                HStack(alignment: .firstTextBaseline) {
                    Text(p.name).font(.system(size: 20, weight: .semibold))
                    Spacer(minLength: 8)
                    Text(p.score.map(MktRating.say) ?? "–").font(.system(size: 20, weight: .semibold)).monospacedDigit()
                }
                Text("\(p.says) \(Int(p.weight.rounded()))% of the rating.").font(.system(size: 15)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            .accessibilityElement(children: .combine)
            if !mine.isEmpty {
                VStack(spacing: 0) {
                    ForEach(mine) { m in
                        VStack(alignment: .leading, spacing: 8) {
                            HStack(alignment: .firstTextBaseline, spacing: 10) {
                                Text(m.name).font(.system(size: 16, weight: .medium)).fixedSize(horizontal: false, vertical: true)
                                Spacer(minLength: 6)
                                Text(m.said).font(.system(size: 15)).monospacedDigit().foregroundStyle(.secondary).multilineTextAlignment(.trailing)
                            }
                            HStack(spacing: 12) {
                                MktPointBar(points: m.points, high: 5)
                                Text(MktRating.say(m.points)).font(.system(size: 14, weight: .medium)).monospacedDigit().frame(width: 30, alignment: .trailing)
                            }
                            Text(m.why).font(.system(size: 14)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                        }
                        .padding(16).accessibilityElement(children: .combine)
                        if m.id != mine.last?.id { Divider().padding(.leading, 16) }
                    }
                }
                .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MktInk.soft))
            }
        }
    }
}

struct MktRatingsPage: View {
    enum Tab: String, CaseIterable { case funds = "Funds", shares = "Shares", issues = "New issues" }
    @ObservedObject private var box = Markets.shared
    @ObservedObject private var ratings = MktRatings.shared
    @State private var tab: Tab
    @State private var market = Mkt.india
    @State private var basket: MktBasket?
    @State private var sector: String?
    @State private var low = false
    @State private var most = 30

    init(_ tab: Tab = .funds, _ market: Mkt = .india) { _tab = State(initialValue: tab); _market = State(initialValue: market) }

    private struct Line: Identifiable {
        let id: String, name: String, place: String, score: Double?, more: String
        var item: MktItem? = nil, issue: String? = nil
    }

    var body: some View {
        MktPage(title: "Ratings") {
            MktSegments(all: Tab.allCases.map(\.rawValue), on: tab.rawValue) { s in withAnimation(.snappy(duration: 0.25)) { tab = Tab(rawValue: s) ?? .funds; most = 30 } }
                .padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 16)
        } sheet: {
            if box.settings.sample { MktSampleNote() }
            filters
            if tab != .issues { action }
            let all = lines, some = all.filter { $0.score != nil }, none = all.filter { $0.score == nil }
            if all.isEmpty { MktQuiet(text: tab == .issues ? "No new issues in the list yet." : "Nothing fits these filters.") }
            groups(some)
            if !none.isEmpty {
                MktHead("Not rated yet") { Text("\(none.count)").font(.system(size: 15)).monospacedDigit().foregroundStyle(.secondary) }
                if tab == .issues {
                    Text("Too little is known about these. Open one and have Claude read its prospectus, or type in the figures yourself.")
                        .font(.system(size: 15)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                }
                list(Array(none.prefix(most)))
                if none.count > most { Button { most += 60 } label: { MktMore("Show more") }.buttonStyle(.plain) }
            }
            if tab == .issues { MktRecordCard(market: market) }
            VStack(alignment: .leading, spacing: 8) {
                MktHead("What the number means")
                Text(MktRating.how).font(.system(size: 15)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                Text(MktRating.limits).font(.system(size: 15)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
        }
        .task { if tab == .issues { await box.followIPOs() } }
    }

    private var filters: some View {
        FilterRow {
            ForEach(Mkt.allCases, id: \.self) { m in FilterPill(title: m.name, on: market == m) { market = m; basket = nil; sector = nil; most = 30 } }
            FilterPill(title: low ? "Lowest first" : "Highest first", on: low) { low.toggle() }
            if tab == .funds {
                ForEach(MktBasket.allCases.filter { b in funds.contains { MktBasket.of($0) == b } }, id: \.self) { b in FilterPill(title: b.word, on: basket == b) { basket = basket == b ? nil : b } }
            } else if tab == .shares {
                ForEach(MktSector.all.filter { s in shares.contains { $0.sector == s } }, id: \.self) { s in FilterPill(title: s, on: sector == s) { sector = sector == s ? nil : s } }
            }
        }
    }

    @ViewBuilder private var action: some View {
        let some = tab == .funds ? funds : shares, todo = some.filter { ratings.old($0) }
        if ratings.busy {
            HStack(spacing: 14) {
                ProgressView(value: Double(ratings.whole - ratings.left), total: Double(max(ratings.whole, 1))).tint(MktInk.up)
                Text("\(ratings.whole - ratings.left) of \(ratings.whole)").font(.system(size: 14)).monospacedDigit().foregroundStyle(.secondary)
                Button("Stop") { Haptic.tap(); ratings.stop() }.font(.system(size: 15, weight: .medium)).buttonStyle(.plain)
            }
            .padding(16).background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(MktInk.soft))
        } else if !box.full(market) {
            MktQuiet(text: tab == .funds ? "Rated on cost and what they hold. Their prices count too once the \(market == .india ? "Upstox" : "Alpaca") key is saved." : "All at once needs the \(market == .india ? "Upstox" : "Alpaca") key. Without it a share gets its rating when you open it.", icon: "key")
        } else if !todo.isEmpty {
            VStack(alignment: .leading, spacing: 10) {
                Button { Haptic.tap(); ratings.rate(todo) } label: {
                    Text(todo.count == some.count ? "Rate all \(some.count)" : "Rate the other \(todo.count)").font(.system(size: 16, weight: .semibold))
                        .foregroundStyle(Color(.systemBackground)).frame(maxWidth: .infinity).frame(height: 48).background(Pill().fill(Color.primary))
                }
                .buttonStyle(.plain)
                MktQuiet(text: tab == .funds ? "Reads a year of prices for each. Until then they are rated on cost and what they hold." : "Reads the accounts and a year of prices for each. This takes a few minutes, and you can leave the page.")
            }
        }
    }

    private var funds: [MktItem] {
        let own = box.settings.watch.filter { $0.market == market && $0.kind == .fund }
        let table = MktFundFacts.all.filter { $0.market == market }.map { f in
            MktItem(market: f.market, kind: .fund, symbol: f.symbol, name: f.name, exchange: f.market == .india ? "NSE" : "US", key: f.symbol, tick: f.market == .us ? 0.01 : nil)
        }
        return own + table.filter { t in !own.contains { $0.symbol == t.symbol } }
    }
    private var shares: [MktItem] {
        let own = box.settings.watch.filter { $0.market == market && $0.kind == .share }
        return own + MktCompanies.of(market).map { MktCompanies.item($0) }.filter { t in !own.contains { $0.symbol == t.symbol } }
    }
    private var lines: [Line] {
        var out: [Line]
        switch tab {
        case .funds, .shares:
            let some = tab == .funds ? funds.filter { basket == nil || MktBasket.of($0) == basket } : shares.filter { sector == nil || $0.sector == sector }
            out = some.map { i in
                let g = ratings.of(i)
                return Line(id: MktRatings.key(i), name: i.name, place: "\(i.symbol), \((tab == .funds ? MktBasket.of(i).word : i.sector ?? i.kind.word).lowercased())", score: g?.score, more: g?.line ?? "", item: i)
            }
        case .issues:
            let now = Markets.now
            out = box.ipos.filter { $0.market == market && ![.rumour, .filed].contains($0.now(now)) }.prefix(200).map { i in
                let r = MktIssueInsight.main(i)
                return Line(id: i.id, name: i.name, place: MktIPOWords.place(i), score: r?.rating.score,
                            more: r.map { "\($0.view == .day ? "For the first day" : "For one to three years"). \($0.rating.lid.map { "Held down: \($0.why)." } ?? $0.rating.short)" } ?? "", issue: i.id)
            }
        }
        return out.sorted { a, b in
            guard let x = a.score, let y = b.score else { return a.score != nil ? true : b.score != nil ? false : a.name < b.name }
            return x == y ? a.name < b.name : low ? x < y : x > y
        }
    }

    @ViewBuilder private func groups(_ some: [Line]) -> some View {
        let words = ["Strong", "Good", "Average", "Weak", "Poor"]
        ForEach(low ? words.reversed() : words, id: \.self) { w in
            let mine = some.filter { MktRating.word($0.score!) == w }
            if !mine.isEmpty {
                MktHead(w) { Text("\(mine.count)").font(.system(size: 15)).monospacedDigit().foregroundStyle(.secondary) }
                list(mine)
            }
        }
    }
    private func list(_ some: [Line]) -> some View {
        LazyVStack(spacing: 0) {
            ForEach(some) { l in
                NavigationLink { if let i = l.item { MarketsDetail(item: i) } else if let i = l.issue { MktIPOPage(id: i) } } label: { row(l) }.buttonStyle(.plain)
                if l.id != some.last?.id { Divider().padding(.leading, 62) }
            }
        }
    }
    private func row(_ l: Line) -> some View {
        HStack(spacing: 16) {
            MktRing(score: l.score, size: 46)
            VStack(alignment: .leading, spacing: 3) {
                Text(l.name).font(.system(size: 16, weight: .medium)).lineLimit(1)
                Text(l.place).font(.system(size: 14)).foregroundStyle(.secondary).lineLimit(1)
                if !l.more.isEmpty { Text(l.more).font(.system(size: 14)).foregroundStyle(.secondary).lineLimit(2).multilineTextAlignment(.leading).fixedSize(horizontal: false, vertical: true) }
            }
            Spacer(minLength: 4)
            Image(systemName: "chevron.right").font(.system(size: 12, weight: .semibold)).foregroundStyle(.tertiary)
        }
        .padding(.vertical, 14).contentShape(Rectangle()).accessibilityElement(children: .combine)
    }
}

struct MktRecordCard: View {
    @ObservedObject private var box = Markets.shared
    let market: Mkt?
    var body: some View {
        if let r = MktIssueInsight.record(market) {
            VStack(alignment: .leading, spacing: 12) {
                MktHead("How these ratings did")
                VStack(spacing: 0) {
                    ForEach(r.groups) { g in
                        HStack(alignment: .firstTextBaseline, spacing: 12) {
                            VStack(alignment: .leading, spacing: 2) {
                                Text(g.name).font(.system(size: 16, weight: .medium))
                                Text("\(g.count) issues, \(Int(g.rose.rounded()))% rose").font(.system(size: 14)).foregroundStyle(.secondary)
                            }
                            Spacer(minLength: 8)
                            Text(MktSay.change(g.gain, 0)).font(.system(size: 18, weight: .semibold)).monospacedDigit().foregroundStyle(MktInk.of(g.gain))
                        }
                        .padding(16).accessibilityElement(children: .combine)
                        if g.id != r.groups.last?.id { Divider().padding(.leading, 16) }
                    }
                }
                .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MktInk.soft))
                MktQuiet(text: "Average first day of \(r.count) listed issues in this list. Looked back with today's scales, so it looks a little better than it would have on the day.")
            }
        }
    }
}
