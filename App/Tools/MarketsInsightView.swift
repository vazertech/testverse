import SwiftUI

@MainActor final class MktInsightKeeper: ObservableObject {
    @Published private(set) var insight: MktInsight?
    @Published private(set) var books: MktBooks?
    @Published private(set) var ratios: [(name: String, own: String, sector: String?)] = []
    @Published private(set) var busy = false
    @Published private(set) var gaps: [String] = []

    static func fits(_ i: MktItem) -> Bool { i.kind == .share || i.kind == .fund || (i.kind == .index && !i.fear) }

    func load(_ i: MktItem, brief: Bool = false) async {
        guard Self.fits(i), !busy else { return }
        busy = true
        defer { busy = false }
        let box = Markets.shared, m = i.market, main = Markets.main(m), share = i.kind == .share
        var why: [String] = []
        func says(_ e: Error, _ or: String) -> String { (e as? MktFault)?.says ?? or }
        func add(_ s: String?) { if let s, !s.isEmpty, !why.contains(s) { why.append(s) } }

        async let around: Void = around(i, brief)
        async let mineBars = past(i)
        async let mainBars = past(main)
        if share {
            ratios = await box.ratios(i)
            do { books = try await box.books(i) } catch { if !(error is CancellationError) { add(says(error, "The accounts could not be read just now.")) } }
        }
        let owners = share ? await box.owners(i) : []
        let worth = share ? nil : await box.worth(i)
        let own = await mineBars, index = await mainBars
        await around
        if own.bars.isEmpty { add(own.why ?? "Past prices could not be read just now.") }
        if Task.isCancelled { return }

        let mine = MktTraits.of(i, own.bars), whole = MktTraits.of(main, index.bars)
        let id = "\(m.rawValue):\(i.symbol)", today = MktClock.key(Markets.now, m)
        let told = box.reports.filter { $0.symbol == id }
        let next = (told + box.usual.filter { $0.symbol == id }).filter { $0.day >= today && $0.actual == nil }.min { $0.day < $1.day }
        let last = told.filter { $0.actual != nil }.max { $0.day < $1.day }
        let safe = box.rates.newest[m == .us ? "us.10yr" : "in.t364"]
        if share {
            insight = .share(i, traits: mine, index: whole, books: books, ratios: ratios, owners: owners, next: next, last: last, bond: safe)
        } else {
            var beta: MktSums.Beta?
            if main.id != i.id {
                let p = MktReason.pairs(own.bars, index.bars, m, m)
                beta = MktSums.beta(p.a, p.b)
            }
            insight = .fund(i, traits: mine, index: whole, worth: worth, beta: beta, safe: safe, about: MktFundFacts.of(i))
        }
        if let r = insight?.rating, !own.bars.isEmpty { MktRatings.shared.keep(i, r) }
        add(box.fault("ratios.\(i.id)"))
        add(box.fault("news \(i.id)"))
        gaps = why
    }
    private func around(_ i: MktItem, _ brief: Bool) async {
        guard !brief else { return }
        let box = Markets.shared
        async let heads: Void = box.headlines(i)
        async let dates: Void = box.refreshReports()
        async let rates: Void = box.refreshRates()
        _ = await (heads, dates, rates)
    }
    private func past(_ i: MktItem) async -> (bars: [MktBar], why: String?) {
        do { return (try await Markets.shared.seen(i), nil) } catch { return ([], (error as? MktFault)?.says) }
    }
}

@MainActor enum MktIssueInsight {
    private static var kept: [String: (mark: String, issue: MktIPO, insight: MktInsight)] = [:]

    static func of(_ i: MktIPO, _ view: MktMeasure.View) -> MktInsight {
        let box = Markets.shared, sheet = box.settings.sheets[i.id], price = box.ipoPrices[i.id], now = Markets.now
        let mark = "\(box.ipos.count)|\(box.ipoPrices.count)|\(price ?? 0)|\(sheet?.changed?.timeIntervalSince1970 ?? 0)|\(sheet?.values.count ?? 0)|\(Int(now.timeIntervalSince1970 / 900))"
        let key = i.id + view.word
        if let k = kept[key], k.mark == mark, k.issue == i { return k.insight }
        let mood = MktMood.of(box.ipos, i.market, prices: box.ipoPrices, now: now, before: i.lists, small: i.board.small)
        let banks = MktFacts.banks(i, box.ipos, box.settings.sheets, prices: box.ipoPrices, now: now)
        let s = MktInsight.issue(i, sheet, mood, banks: banks, view: view, now: now, price: price)
        kept[key] = (mark, i, s)
        return s
    }
}

struct MktInsightBlock<Top: View>: View {
    let insight: MktInsight?
    var busy = false
    var gaps: [String] = []
    var words: (good: String, bad: String) = ("Reasons to buy", "Reasons to avoid")
    var name = "Rating"
    @ViewBuilder var top: () -> Top
    @State private var info: MktInfo?
    @State private var all: Set<Int> = []

    var body: some View {
        VStack(alignment: .leading, spacing: 20) {
            MktHead("Insight")
            top()
            if let s = insight, !s.isEmpty {
                if let r = s.rating { MktRatingCard(rating: r, name: name) }
                sum(s)
                list(words.good, s.good, .good)
                list(words.bad, s.bad, .bad)
                list("Could go either way", s.mixed, .mixed)
                numbers(s)
                watch(s)
                if !s.missing.isEmpty { missing(s) }
            } else if busy {
                HStack(spacing: 10) { ProgressView(); Text("Reading the accounts, prices and news…").font(.system(size: 15)).foregroundStyle(.secondary) }
                    .frame(maxWidth: .infinity, minHeight: 72)
            } else { MktQuiet(text: "There isn't enough to go on yet.") }
            ForEach(gaps, id: \.self) { MktQuiet(text: $0, icon: "exclamationmark.triangle") }
            MktQuiet(text: "General information worked out from the sources named, not advice for you. It doesn't know your plans or what you can afford to lose.")
        }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
    }

    private func sum(_ s: MktInsight) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            Text(s.headline).font(.system(size: 22, weight: .semibold)).fixedSize(horizontal: false, vertical: true)
            if !s.lead.isEmpty { Text(s.lead).font(.system(size: 16)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true) }
            if !s.good.isEmpty || !s.bad.isEmpty { MktBalance(good: s.good.reduce(0) { $0 + $1.weight }, bad: s.bad.reduce(0) { $0 + $1.weight }).padding(.top, 2) }
            HStack { Text(s.count); Spacer(minLength: 8); Text(s.basis) }.font(.system(size: 14, weight: .medium)).monospacedDigit().foregroundStyle(.secondary)
        }
        .padding(18).frame(maxWidth: .infinity, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MktInk.soft))
        .accessibilityElement(children: .combine)
    }

    @ViewBuilder private func list(_ title: String, _ some: [MktWhy], _ side: MktWhy.Side) -> some View {
        if !some.isEmpty {
            let shown = all.contains(side.rawValue) ? some : Array(some.prefix(4))
            VStack(alignment: .leading, spacing: 4) {
                Text(title).font(.system(size: 17, weight: .semibold)).accessibilityAddTraits(.isHeader)
                ForEach(shown) { w in
                    Button { Haptic.tap(); info = Self.info(w) } label: { row(w) }.buttonStyle(.plain).accessibilityHint("Shows how sure this is")
                    if w.id != shown.last?.id { Divider().padding(.leading, 38) }
                }
                if some.count > shown.count {
                    Button { Haptic.tap(); withAnimation(.snappy(duration: 0.25)) { _ = all.insert(side.rawValue) } } label: { MktMore("Show all \(some.count)") }
                        .buttonStyle(.plain).padding(.top, 6).padding(.leading, 38)
                }
            }
        }
    }
    private func row(_ w: MktWhy) -> some View {
        HStack(alignment: .top, spacing: 14) {
            MktSide(side: w.side)
            VStack(alignment: .leading, spacing: 4) {
                Text(w.title).font(.system(size: 16, weight: .medium)).foregroundStyle(.primary)
                Text(w.text).font(.system(size: 15)).foregroundStyle(.secondary)
            }
            .multilineTextAlignment(.leading).fixedSize(horizontal: false, vertical: true)
            Spacer(minLength: 0)
            Image(systemName: "chevron.right").font(.system(size: 12, weight: .semibold)).foregroundStyle(.tertiary).padding(.top, 5)
        }
        .padding(.vertical, 12).contentShape(Rectangle())
    }
    static func info(_ w: MktWhy) -> MktInfo {
        var p: [(head: String, text: String)] = [(head: "Here", text: w.text)]
        if let b = w.basis { p.append((head: "What studies found", text: b)) }
        let sure: String = switch w.proof {
        case .strong: "Many studies found the same. It still only holds on average, not every time."
        case .some: "Several studies found it, with exceptions. It holds on average, not every time."
        case .weak: "It helped in some years and countries and not in others."
        case .misleading: "People often read too much into this one."
        case .open: "A plain fact about this one. Nobody has shown that it moves the price."
        }
        p.append((head: "How sure this is", text: sure))
        p.append((head: "Where it comes from", text: w.source + "."))
        return MktInfo(title: w.title, badge: (text: w.proof.word, color: MktScore.color(w.proof)), parts: p)
    }

    @ViewBuilder private func numbers(_ s: MktInsight) -> some View {
        if !s.facts.isEmpty {
            VStack(alignment: .leading, spacing: 10) {
                Text("The numbers and what they mean").font(.system(size: 17, weight: .semibold)).accessibilityAddTraits(.isHeader)
                VStack(spacing: 0) {
                    ForEach(s.facts) { f in
                        VStack(alignment: .leading, spacing: 4) {
                            HStack(alignment: .firstTextBaseline, spacing: 12) {
                                Text(f.name).font(.system(size: 16))
                                Spacer(minLength: 8)
                                Text(f.value).font(.system(size: 16, weight: .semibold)).monospacedDigit().multilineTextAlignment(.trailing)
                            }
                            Text(f.means).font(.system(size: 14)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                        }
                        .padding(.horizontal, 16).padding(.vertical, 13).accessibilityElement(children: .combine)
                        if f.id != s.facts.last?.id { Divider().padding(.leading, 16) }
                    }
                }
                .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MktInk.soft))
            }
        }
    }

    @ViewBuilder private func watch(_ s: MktInsight) -> some View {
        if !s.watch.isEmpty {
            VStack(alignment: .leading, spacing: 10) {
                Text("What could change this").font(.system(size: 17, weight: .semibold)).accessibilityAddTraits(.isHeader)
                ForEach(s.watch, id: \.self) { w in
                    HStack(alignment: .firstTextBaseline, spacing: 14) {
                        Image(systemName: "eye").font(.system(size: 14)).foregroundStyle(.secondary).frame(width: 24)
                        Text(w).font(.system(size: 15)).fixedSize(horizontal: false, vertical: true)
                    }
                }
            }
        }
    }

    private func missing(_ s: MktInsight) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            Text("Not known yet").font(.system(size: 17, weight: .semibold)).accessibilityAddTraits(.isHeader)
            Text(s.missing.joined(separator: " · ")).font(.system(size: 15)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
        }
    }
}
extension MktInsightBlock where Top == EmptyView {
    init(insight: MktInsight?, busy: Bool = false, gaps: [String] = [], words: (good: String, bad: String) = ("Reasons to buy", "Reasons to avoid"), name: String = "Rating") {
        self.init(insight: insight, busy: busy, gaps: gaps, words: words, name: name) { EmptyView() }
    }
}

struct MktSide: View {
    let side: MktWhy.Side
    var body: some View {
        let c: Color = Skin.v2 ? .primary : side == .good ? MktInk.up : side == .bad ? MktInk.down : .secondary
        Image(systemName: side == .good ? "plus" : side == .bad ? "minus" : "arrow.left.and.right")
            .font(.system(size: 11, weight: .semibold)).foregroundStyle(side == .good ? Color(.systemBackground) : c)
            .frame(width: 24, height: 24).background(Circle().fill(side == .good ? c : c.opacity(0.12)))
            .accessibilityHidden(true)
    }
}

struct MktBalance: View {
    let good: Int
    let bad: Int
    var body: some View {
        GeometryReader { g in
            let whole = CGFloat(max(good + bad, 1)), gap: CGFloat = good > 0 && bad > 0 ? 3 : 0, wide = g.size.width - gap
            HStack(spacing: gap) {
                if good > 0 { Pill().fill(MktInk.up).frame(width: wide * CGFloat(good) / whole) }
                if bad > 0 { Pill().fill(Skin.v2 ? Color.primary.opacity(0.2) : MktInk.down).frame(width: wide * CGFloat(bad) / whole) }
            }
        }
        .frame(height: 8).accessibilityHidden(true)
    }
}

struct MktInsightCount: View {
    let issue: MktIPO
    var body: some View {
        let s = MktIssueInsight.of(issue, .day), r = MktIssueInsight.main(issue)?.rating.score
        if r != nil || !s.good.isEmpty || !s.bad.isEmpty {
            HStack(spacing: 10) {
                if let r { MktMini(score: r) }
                if !s.good.isEmpty || !s.bad.isEmpty { Text(s.count).font(.system(size: 13)).monospacedDigit().foregroundStyle(.secondary).lineLimit(1) }
            }
            .accessibilityElement(children: .combine)
        }
    }
}

struct MktBooksGlance: View {
    let books: MktBooks
    let item: MktItem

    var body: some View {
        let some = [MktBookLine.sales, .profit, .cashIn, .debt].filter { !books.years($0).isEmpty }
        if !some.isEmpty {
            VStack(alignment: .leading, spacing: 12) {
                MktHead("Accounts") { NavigationLink { MktToolPage(tool: .accounts, items: [item]) } label: { MktMore("All") }.buttonStyle(.plain) }
                LazyVGrid(columns: [GridItem(.flexible(), spacing: 12), GridItem(.flexible(), spacing: 12)], spacing: 12) {
                    ForEach(some) { l in card(l) }
                }
            }
        }
    }

    private func card(_ l: MktBookLine) -> some View {
        let p = Array(books.years(l).suffix(5)), v = p.map(\.value), g = MktBooks.grew(p, p.count - 1)
        return VStack(alignment: .leading, spacing: 4) {
            Text(l.name).font(.system(size: 14, weight: .medium)).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.85)
            Text(p.last.map { MktSay.big($0.value, item.market) } ?? "").font(.system(size: 20, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.7)
            Text(g.map { "\(MktSay.change($0, 0)) in a year" } ?? " ").font(.system(size: 13)).monospacedDigit().foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.85)
            HStack(alignment: .bottom, spacing: 6) {
                ForEach(Array(p.enumerated()), id: \.offset) { n, x in
                    VStack(spacing: 4) {
                        RoundedRectangle(cornerRadius: 3, style: .continuous)
                            .fill(x.value < 0 ? MktInk.down : Color.primary.opacity(n == p.count - 1 ? 0.85 : 0.22))
                            .frame(height: max(3, 44 * CGFloat(abs(x.value) / max(v.map(abs).max() ?? 1, 1e-9))))
                        Text(x.end.prefix(4).suffix(2)).font(.system(size: 11)).monospacedDigit().foregroundStyle(.secondary)
                    }
                    .frame(maxWidth: .infinity)
                }
            }
            .frame(height: 62, alignment: .bottom).padding(.top, 6)
        }
        .padding(14).frame(maxWidth: .infinity, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(MktInk.soft))
        .accessibilityElement(children: .combine)
    }
}
