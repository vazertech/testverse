import SwiftUI

enum MktPaper {
    static func rate(_ v: Double?, _ places: Int = 1) -> String { v.map { "\(MktSay.change($0, places))" } ?? "–" }

    static func out(_ o: MktTrade.Out?) -> String {
        switch o {
        case .rule: "the rule said sell"
        case .stop: "stop hit"
        case .target: "target reached"
        case .rank: "no longer among the best"
        case .hours: "end of its hours"
        case .margin: "not enough margin left"
        case .size: "size brought back"
        case nil: "still held"
        }
    }

    static func name(_ symbol: String, _ m: Mkt) -> String { MktCompanies.find(m, symbol)?.name ?? symbol }

    static func about(_ r: MktRule) -> String {
        let what = r.symbols.count == 1 ? name(r.symbols[0], r.market) : "\(r.symbols.count) \(r.kind == .futures ? "futures" : "shares")"
        return "\(r.market.name), \(what)"
    }

    static func stats(_ p: MktPlan, _ run: MktRun?, _ part: MktPlan.Part?) -> MktStats? {
        guard let run else { return nil }
        if let part { return p.stats(run, part) }
        return run.stats()
    }

    static func points(_ p: MktPlan, _ run: MktRun, _ part: MktPlan.Part?) -> [MktPoint] {
        switch part {
        case nil: return run.points
        case .practice?: return run.points.filter { $0.at < min(p.checkFrom, p.savedAt) }
        case .check?: return run.points.filter { $0.at >= p.checkFrom && $0.at < p.savedAt }
        case .live?: return run.points.filter { $0.at >= p.savedAt }
        }
    }

    static func thin(_ all: [MktPoint], _ most: Int = 320) -> [MktPoint] {
        guard all.count > most, most > 1 else { return all }
        let step = Double(all.count - 1) / Double(most - 1)
        var out: [MktPoint] = []
        for k in 0..<most { out.append(all[Int((Double(k) * step).rounded())]) }
        return out
    }

    static let how = MktInfo(
        title: "How a run works",
        badge: (text: "Dummy money", color: MktInk.warm),
        parts: [
            (head: "What it does", text: "It goes through past daily prices one day at a time. A rule only sees days that have closed. What it decides at the close is bought or sold at the next day's opening price."),
            (head: "Stops", text: "If a day opens past the stop, it sells at that worse opening price. When a stop and a target fall on the same day, the stop counts."),
            (head: "Costs", text: "Brokerage, taxes, exchange fees and a small slip in price are taken from every buy and sell."),
            (head: "Same result every time", text: "The same rule on the same prices always gives the same trades. The app works out the days it missed when you open it."),
            (head: "Three stretches", text: "Practice years are for trying settings. Check years are the last three before you saved the rule. Since you saved it is the only stretch nobody could have fitted."),
            (head: "What it leaves out", text: "Dividends on the index, the cost of selling what is still held, and the cost of moving a future to the next month. Orders so large that they move the price aren't modelled."),
            (head: "What it isn't", text: "It is a record of what a rule did, not advice. A good past run often doesn't repeat.")
        ])

    static func info(_ s: MktStart) -> MktInfo {
        var parts: [(head: String, text: String)] = []
        parts.append((head: "The rule", text: s.says))
        parts.append((head: "Where it comes from", text: s.from))
        parts.append((head: "What tests showed", text: s.shown))
        parts.append((head: "When it goes wrong", text: s.fails))
        if let n = s.note { parts.append((head: "What ours does differently", text: n)) }
        return MktInfo(title: s.name, badge: (text: s.proof.word, color: MktScore.color(s.proof)), parts: parts)
    }
}

enum MktPaperSort: String, CaseIterable {
    case newest = "Newest", gain = "Most gained", beat = "Most ahead of the index", worst = "Smallest drop", name = "Name"
}

struct MktPlanRow: View {
    let plan: MktPlan
    var part: MktPlan.Part? = nil
    @ObservedObject private var box = Markets.shared

    var body: some View {
        let run = box.runs[plan.id]
        let s = MktPaper.stats(plan, run, part)
        HStack(spacing: 12) {
            VStack(alignment: .leading, spacing: 3) {
                Text(plan.rule.name).font(.system(size: 16, weight: .medium)).lineLimit(1)
                Text(MktPaper.about(plan.rule)).font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(1)
            }
            Spacer(minLength: 8)
            if let run, let s {
                MiniLine(values: MktPaper.thin(MktPaper.points(plan, run, part), 48).map(\.value), color: MktInk.of(s.gain), fill: false)
                    .frame(width: 54, height: 26)
            }
            VStack(alignment: .trailing, spacing: 3) {
                if run == nil, box.busy.contains("run \(plan.id)") {
                    ProgressView().controlSize(.small)
                } else {
                    Text(MktPaper.rate(s?.gain)).font(.system(size: 16, weight: .medium)).monospacedDigit().foregroundStyle(MktInk.of(s?.gain))
                    Text("Index \(MktPaper.rate(s?.indexGain))").font(.system(size: 13)).monospacedDigit().foregroundStyle(.secondary)
                }
            }
            .lineLimit(1)
        }
        .padding(.vertical, 11)
        .contentShape(Rectangle())
        .accessibilityElement(children: .combine)
    }
}

struct MktPlanTile: View {
    let plan: MktPlan
    var part: MktPlan.Part? = nil
    @ObservedObject private var box = Markets.shared

    var body: some View {
        let run = box.runs[plan.id]
        let s = MktPaper.stats(plan, run, part)
        VStack(alignment: .leading, spacing: 4) {
            Text(plan.rule.name).font(.system(size: 14, weight: .medium)).lineLimit(2).fixedSize(horizontal: false, vertical: true)
            Text(MktPaper.about(plan.rule)).font(.system(size: 12)).foregroundStyle(.secondary).lineLimit(1)
            Spacer(minLength: 6)
            Text(MktPaper.rate(s?.gain)).font(.system(size: 17, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.7)
            Text("Index \(MktPaper.rate(s?.indexGain))").font(.system(size: 12)).monospacedDigit().foregroundStyle(.secondary).lineLimit(1)
        }
        .frame(maxWidth: .infinity, minHeight: 112, alignment: .topLeading)
        .padding(14)
        .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(MktInk.tint(s?.gain, full: 60)))
        .contentShape(Rectangle())
        .accessibilityElement(children: .combine)
    }
}

extension MktInk {
    static func tint(_ v: Double?, full: Double = 3) -> Color {
        guard let v, abs(v) >= 0.005 else { return soft }
        return (v > 0 ? up : down).opacity(0.10 + min(abs(v) / full, 1) * 0.42)
    }
}

struct MktPlanList: View {
    let most: Int
    @ObservedObject private var box = Markets.shared

    var body: some View {
        let some = Array(box.settings.plans.prefix(most))
        VStack(spacing: 0) {
            if some.isEmpty {
                NavigationLink { MarketsPaper() } label: {
                    MktQuiet(text: "No rules yet. Start with a ready-made one.", icon: "slider.horizontal.3")
                }
                .buttonStyle(.plain)
            }
            ForEach(some) { p in
                NavigationLink { MktPlanPage(id: p.id) } label: { MktPlanRow(plan: p) }.buttonStyle(.plain)
                if p.id != some.last?.id { Divider() }
            }
        }
        .task(id: some.map(\.id)) {
            for p in some where box.runs[p.id] == nil { await box.run(p) }
        }
    }
}

struct MarketsPaper: View {
    enum Tab: String, CaseIterable { case mine = "My rules", ready = "Ready-made", costs = "Costs" }

    @ObservedObject private var box = Markets.shared
    @State private var tab: Tab
    @State private var market: Mkt? = nil
    @State private var part: MktPlan.Part? = nil
    @State private var ahead: Bool? = nil
    @State private var proofs: Set<MktMeasure.Proof> = []
    @State private var sort = MktPaperSort.newest
    @State private var info: MktInfo? = nil
    @State private var made: String? = nil

    init(_ tab: Tab = .mine) { _tab = State(initialValue: tab) }

    var body: some View {
        MktPage(title: "Paper rules") {
            VStack(alignment: .leading, spacing: 12) {
                HStack(spacing: 6) {
                    Text("Dummy money. Nothing here can buy or sell for real.")
                        .font(.system(size: 14)).foregroundStyle(MktInk.quiet)
                        .fixedSize(horizontal: false, vertical: true)
                    Spacer(minLength: 4)
                    MktInfoDot { info = MktPaper.how }.environment(\.colorScheme, .dark)
                }
                MktSegments(all: Tab.allCases.map(\.rawValue), on: tab.rawValue) { v in
                    tab = Tab(rawValue: v) ?? .mine
                }
            }
            .padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 16)
        } sheet: {
            switch tab {
            case .mine: mine
            case .ready: ready
            case .costs: costs
            }
        }
        .toolbar { ToolbarItem(placement: .topBarTrailing) { MktLookSwitch() } }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
        .navigationDestination(item: $made) { MktPlanPage(id: $0) }
        .task(id: box.settings.plans.map(\.id)) {
            for p in box.settings.plans where box.runs[p.id] == nil { await box.run(p) }
        }
    }

    private var shown: [MktPlan] {
        var all = box.settings.plans
        if let market { all = all.filter { $0.rule.market == market } }
        if let ahead {
            all = all.filter { p in
                guard let s = MktPaper.stats(p, box.runs[p.id], part), let i = s.indexGain else { return false }
                return (s.gain > i) == ahead
            }
        }
        func by(_ key: (MktStats) -> Double?) -> [MktPlan] {
            var keyed: [(plan: MktPlan, v: Double)] = []
            for p in all { keyed.append((plan: p, v: MktPaper.stats(p, box.runs[p.id], part).flatMap(key) ?? -.infinity)) }
            return keyed.sorted { $0.v > $1.v }.map(\.plan)
        }
        switch sort {
        case .newest: return all.sorted { $0.savedAt > $1.savedAt }
        case .name: return all.sorted { $0.rule.name.localizedCompare($1.rule.name) == .orderedAscending }
        case .gain: return by { $0.gain }
        case .beat: return by { s in s.indexGain.map { s.gain - $0 } }
        case .worst: return by { $0.worst }
        }
    }

    @ViewBuilder private var mine: some View {
        if box.settings.sample { MktSampleNote() }
        if box.settings.plans.isEmpty {
            MktQuiet(text: "No rules yet. Pick a ready-made one, then change what you like.", icon: "slider.horizontal.3")
            starts(Array(MktStart.all.prefix(3)))
            Button { tab = .ready } label: { MktMore("All ready-made rules") }.buttonStyle(.plain)
        } else {
            FilterRow {
                FilterPill(title: "Both", on: market == nil) { market = nil }
                ForEach(Mkt.allCases, id: \.self) { m in
                    FilterPill(title: m.name, on: market == m) { market = market == m ? nil : m }
                }
                FilterMenu(title: part?.word ?? "All years", on: part != nil) {
                    FilterTick(title: "All years", on: part == nil) { part = nil }
                    ForEach(MktPlan.Part.allCases) { p in
                        FilterTick(title: p.word, on: part == p) { part = p }
                    }
                }
                FilterMenu(title: ahead == nil ? "Against the index" : ahead == true ? "Ahead of the index" : "Behind the index", on: ahead != nil) {
                    FilterTick(title: "All", on: ahead == nil) { ahead = nil }
                    FilterTick(title: "Ahead of the index", on: ahead == true) { ahead = true }
                    FilterTick(title: "Behind the index", on: ahead == false) { ahead = false }
                }
                FilterMenu(title: "Sort: \(sort.rawValue)", on: sort != .newest) {
                    ForEach(MktPaperSort.allCases, id: \.self) { s in
                        FilterTick(title: s.rawValue, on: sort == s) { sort = s }
                    }
                }
                if market != nil || part != nil || ahead != nil || sort != .newest {
                    FilterClear { market = nil; part = nil; ahead = nil; sort = .newest }
                }
            }
            let list = shown
            if list.isEmpty { MktQuiet(text: "No rule fits these filters") }
            if box.settings.look == .board {
                LazyVGrid(columns: [GridItem(.flexible(), spacing: 10), GridItem(.flexible(), spacing: 10)], spacing: 10) {
                    ForEach(list) { p in
                        NavigationLink { MktPlanPage(id: p.id) } label: { MktPlanTile(plan: p, part: part) }.buttonStyle(.plain)
                    }
                }
            } else {
                VStack(spacing: 0) {
                    ForEach(list) { p in
                        NavigationLink { MktPlanPage(id: p.id) } label: { MktPlanRow(plan: p, part: part) }.buttonStyle(.plain)
                        if p.id != list.last?.id { Divider() }
                    }
                }
            }
            if let f = box.settings.plans.compactMap({ box.fault("run \($0.id)") }).first {
                MktQuiet(text: f, icon: "exclamationmark.circle")
            }
            Button { tab = .ready } label: { MktMore("Add a ready-made rule") }.buttonStyle(.plain)
        }
    }

    @ViewBuilder private var ready: some View {
        FilterRow {
            FilterPill(title: "All", on: proofs.isEmpty) { proofs = [] }
            ForEach(kinds, id: \.self) { p in
                FilterPill(title: p.word, count: MktStart.all.filter { $0.proof == p }.count, on: proofs.contains(p)) { mktFlip(&proofs, p) }
            }
        }
        starts(MktStart.all.filter { proofs.isEmpty || proofs.contains($0.proof) })
        Text("The label says how well a rule held up in published tests, not whether it will work now.")
            .font(.system(size: 13)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
    }

    private var kinds: [MktMeasure.Proof] {
        var o: [MktMeasure.Proof] = []
        for s in MktStart.all where !o.contains(s.proof) { o.append(s.proof) }
        return o.sorted { $0.rawValue < $1.rawValue }
    }

    private func starts(_ all: [MktStart]) -> some View {
        VStack(spacing: 10) {
            ForEach(all, id: \.id) { s in MktStartCard(start: s, info: { info = MktPaper.info(s) }, add: { m in add(s, m) }) }
        }
    }

    private func add(_ s: MktStart, _ m: Mkt) {
        Haptic.done()
        made = box.add(s, m)
    }

    @ViewBuilder private var costs: some View {
        Text("Taken from every paper buy and sell, so a rule that trades a lot has to earn it back.")
            .font(.system(size: 14)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
        ForEach(Mkt.allCases, id: \.self) { m in
            MktHead(m.name)
            MktLines(lines(MktCosts.of(m, MktBroker.of(m)[0], futures: false, sameDay: false).lines(m)))
        }
    }

    private func lines(_ all: [(name: String, text: String)]) -> [MktLines.Line] {
        var o: [MktLines.Line] = []
        for l in all { o.append(MktLines.Line(name: l.name, value: l.text)) }
        return o
    }
}

struct MktStartCard: View {
    let start: MktStart
    let info: () -> Void
    let add: (Mkt) -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(spacing: 10) {
                Image(systemName: start.icon).font(.system(size: 17)).frame(width: 26)
                Text(start.name).font(.system(size: 16, weight: .medium))
                Spacer(minLength: 4)
                MktProofChip(proof: start.proof)
                MktInfoDot(action: info)
            }
            Text(start.says).font(.system(size: 14)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            HStack(spacing: 8) {
                ForEach(Mkt.allCases, id: \.self) { m in
                    Button { add(m) } label: {
                        Text("Try in \(m.name)").font(.system(size: 14, weight: .medium))
                            .frame(maxWidth: .infinity, minHeight: 40)
                            .background(Pill().fill(MktInk.soft))
                    }
                    .buttonStyle(.plain)
                }
            }
        }
        .padding(14)
        .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(MktInk.soft))
    }
}
