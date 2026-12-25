import SwiftUI

struct MktPlanPage: View {
    let id: String
    @ObservedObject private var box = Markets.shared
    @State private var part: MktPlan.Part? = nil
    @State private var at: Int? = nil
    @State private var editing = false
    @State private var asking = false
    @State private var info: MktInfo? = nil
    @State private var kept = "All"
    @State private var most = 12
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        MktPage(title: box.plan(id)?.rule.name ?? "Paper rule", folds: true) {
            if let p = box.plan(id) { top(p) }
        } sheet: {
            if let p = box.plan(id) { sheet(p) } else { MktQuiet(text: "This rule was removed") }
        }
        .toolbar { ToolbarItem(placement: .topBarTrailing) { MktLookSwitch() } }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
        .sheet(isPresented: $editing) { MktRuleEditor(id: id) }
        .confirmationDialog("Remove this rule and its run?", isPresented: $asking, titleVisibility: .visible) {
            Button("Remove", role: .destructive) { dismiss(); box.drop(id) }
        }
        .task(id: box.plan(id)?.savedAt) {
            guard let p = box.plan(id) else { return }
            await box.run(p)
            if box.runs[id] != nil, var q = box.plan(id), !q.seenCheck { q.seenCheck = true; box.put(q) }
        }
    }

    @ViewBuilder private func top(_ p: MktPlan) -> some View {
        let m = p.rule.market
        let run = box.runs[id]
        let pts = run.map { MktPaper.thin(MktPaper.points(p, $0, part)) } ?? []
        let s = MktPaper.stats(p, run, part)
        VStack(alignment: .leading, spacing: 10) {
            HStack(spacing: 6) {
                Text("Dummy money").font(.system(size: 14)).foregroundStyle(MktInk.quiet)
                MktInfoDot { info = MktPaper.how }.environment(\.colorScheme, .dark)
                Spacer(minLength: 4)
                if let k = at, pts.indices.contains(k) {
                    Text(MktWhen.show(pts[k].at, "d MMM yyyy")).font(.system(size: 14)).foregroundStyle(MktInk.quiet)
                }
            }
            if let last = (at.flatMap { pts.indices.contains($0) ? pts[$0] : nil }) ?? pts.last {
                MktBig(text: MktSay.money(last.value, m, whole: true), value: last.value, size: 38)
            }
            if let s {
                HStack(spacing: 16) {
                    Text("Rule \(MktPaper.rate(s.gain))").foregroundStyle(MktInk.of(s.gain, top: true))
                    Text("Holding the index \(MktPaper.rate(s.indexGain))").foregroundStyle(MktInk.quiet)
                }
                .font(.system(size: 14, weight: .medium)).monospacedDigit()
            }
            if pts.count > 1 {
                MktChart(values: pts.map(\.value), second: second(pts), split: split(p, pts),
                         color: MktInk.of(s?.gain, top: true), dim: MktInk.quiet, under: MktInk.ground, inScroll: true, at: $at)
                    .frame(height: 180)
                    .mktSmall(p.rule.name, pts.last.map { MktSay.money($0.value, m, whole: true) } ?? "–", change: s.map { "Dummy money, \(MktPaper.rate($0.gain))" } ?? "", moved: s?.gain,
                              line: pts.map(\.value), color: MktInk.of(s?.gain, top: true))
                    .padding(.horizontal, -16)
                if part == nil {
                    Text("Before the dashed line: practice years. After it: check years.")
                        .font(.system(size: 12)).foregroundStyle(MktInk.quiet).fixedSize(horizontal: false, vertical: true)
                }
            } else if box.busy.contains("run \(id)") {
                ProgressView().tint(.white).frame(maxWidth: .infinity, minHeight: 120)
            }
            MktSegments(all: ["All"] + MktPlan.Part.allCases.map(\.short), on: part?.short ?? "All") { v in
                at = nil
                part = MktPlan.Part.allCases.first { $0.short == v }
            }
        }
        .padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 16)
    }

    private func second(_ pts: [MktPoint]) -> [Double] {
        guard let a = pts.first, let b = a.index, b > 0, pts.allSatisfy({ $0.index != nil }) else { return [] }
        let k = a.value / b
        return pts.map { ($0.index ?? 0) * k }
    }
    private func split(_ p: MktPlan, _ pts: [MktPoint]) -> Int? {
        guard part == nil, let k = pts.firstIndex(where: { $0.at >= p.checkFrom }), k > 0 else { return nil }
        return k
    }

    @ViewBuilder private func sheet(_ p: MktPlan) -> some View {
        let run = box.runs[id]
        if box.settings.sample { MktSampleNote() }
        if let f = box.fault("run \(id)") { MktQuiet(text: f, icon: "exclamationmark.circle") }
        if let note = p.checkNote, part != .practice { MktQuiet(text: note, icon: "eye") }
        if let run {
            if box.settings.look == .board { MktMonths(months: run.months(p.rule.market), check: MktClock.key(p.checkFrom, p.rule.market)) }
            if let s = MktPaper.stats(p, run, part) { cards(p, run, s) } else { MktQuiet(text: "Nothing in this stretch yet") }
            waiting(p, run)
        }
        rule(p)
        if let run { trades(p, run) }
        costs(p)
        past(p)
        Button(role: .destructive) { asking = true } label: {
            Text("Remove this rule").font(.system(size: 15)).frame(maxWidth: .infinity, minHeight: 44)
        }
    }

    private func cards(_ p: MktPlan, _ run: MktRun, _ s: MktStats) -> some View {
        let won = s.won.map { Int(($0 * Double(s.trades) / 100).rounded()) }
        let busy = run.busy(from: s.from, to: s.to)
        return LazyVGrid(columns: [GridItem(.flexible(), spacing: 10), GridItem(.flexible(), spacing: 10)], spacing: 10) {
            MktStat(label: "Worst drop", value: MktSay.percent(s.worst), sub: s.indexWorst.map { "Index \(MktSay.percent($0))" })
            MktStat(label: "Trades won", value: won.map { "\($0) of \(s.trades)" } ?? "None yet", sub: s.tooFew ? "Too few to judge" : s.won.map { MktSay.percent($0, 0) })
            MktStat(label: "Costs paid", value: MktSay.money(s.costs, p.rule.market, whole: true), sub: "\(MktSay.percent(s.costs / run.cash * 100)) of the money")
            MktStat(label: "Time in the market", value: busy.map { MktSay.percent($0, 0) } ?? "–", sub: s.perYear.map { "\(MktPaper.rate($0)) a year" })
        }
    }

    @ViewBuilder private func waiting(_ p: MktPlan, _ run: MktRun) -> some View {
        if !run.waiting.isEmpty {
            MktHead("At the next open")
            VStack(alignment: .leading, spacing: 8) {
                ForEach(Array(run.waiting.enumerated()), id: \.offset) { _, o in
                    Text("Paper \(o.buy ? "buy" : "sell"): \(MktSay.trim(String(format: "%.2f", o.qty))) \(MktPaper.name(o.symbol, p.rule.market))")
                        .font(.system(size: 15))
                }
            }
        }
    }

    @ViewBuilder private func rule(_ p: MktPlan) -> some View {
        let w = p.rule.words
        MktHead("The rule") {
            if let s = p.start.flatMap({ MktStart.named($0) }) { MktInfoDot { info = MktPaper.info(s) } }
        }
        VStack(alignment: .leading, spacing: 12) {
            words("Buy when", w.buy)
            words("Sell when", w.sell)
            words("How much", w.size)
            words("Where and when", w.place)
        }
        WideButton(title: "Change the rule", icon: "slider.horizontal.3") { editing = true }
    }
    @ViewBuilder private func words(_ head: String, _ all: [String]) -> some View {
        if !all.isEmpty {
            VStack(alignment: .leading, spacing: 3) {
                Text(head).font(.system(size: 13)).foregroundStyle(.secondary)
                ForEach(all, id: \.self) { Text($0).font(.system(size: 15)).fixedSize(horizontal: false, vertical: true) }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        }
    }

    private func list(_ run: MktRun) -> [MktTrade] {
        let all = run.trades.sorted { ($0.outAt ?? .distantFuture) > ($1.outAt ?? .distantFuture) }
        switch kept {
        case "Won": return all.filter { ($0.gain ?? 0) > 0 }
        case "Lost": return all.filter { ($0.gain ?? 1) <= 0 }
        case "Held": return all.filter { $0.outAt == nil }
        default: return all
        }
    }
    @ViewBuilder private func trades(_ p: MktPlan, _ run: MktRun) -> some View {
        let all = list(run)
        MktHead("Trades")
        FilterRow {
            ForEach(["All", "Won", "Lost", "Held"], id: \.self) { k in
                FilterPill(title: k, on: kept == k) { kept = k; most = 12 }
            }
        }
        if all.isEmpty { MktQuiet(text: "No trades here") }
        VStack(spacing: 0) {
            ForEach(Array(all.prefix(most).enumerated()), id: \.offset) { n, t in
                if n > 0 { Divider() }
                MktTradeRow(trade: t, market: p.rule.market)
            }
        }
        if all.count > most {
            Button { most += 40 } label: { MktMore("Show more, \(all.count - most) left") }.buttonStyle(.plain)
        }
    }

    @ViewBuilder private func costs(_ p: MktPlan) -> some View {
        MktHead("Costs it pays")
        MktLines(p.costs.lines(p.rule.market).map { MktLines.Line(name: $0.name, value: $0.text) })
    }
    @ViewBuilder private func past(_ p: MktPlan) -> some View {
        if !p.past.isEmpty {
            MktHead("Earlier versions")
            VStack(spacing: 0) {
                ForEach(Array(p.past.enumerated().reversed()), id: \.offset) { _, v in
                    HStack(alignment: .firstTextBaseline, spacing: 10) {
                        VStack(alignment: .leading, spacing: 3) {
                            Text(MktWhen.show(v.at, "d MMM yyyy")).font(.system(size: 15))
                            Text(v.words.joined(separator: ". ")).font(.system(size: 13)).foregroundStyle(.secondary)
                        }
                        Spacer(minLength: 8)
                        Button("Bring back") {
                            guard var q = box.plan(id) else { return }
                            q.change(to: v.rule, now: Date())
                            box.put(q)
                        }
                        .font(.system(size: 14, weight: .medium))
                    }
                    .padding(.vertical, 10)
                }
            }
        }
    }
}

struct MktTradeRow: View {
    let trade: MktTrade
    let market: Mkt

    var body: some View {
        let g = trade.gain
        let base = trade.qty * trade.inPrice
        HStack(spacing: 10) {
            VStack(alignment: .leading, spacing: 3) {
                Text(MktPaper.name(trade.symbol, market)).font(.system(size: 15, weight: .medium)).lineLimit(1)
                Text(dates).font(.system(size: 13)).foregroundStyle(.secondary).lineLimit(2)
            }
            Spacer(minLength: 8)
            VStack(alignment: .trailing, spacing: 3) {
                Text(g.map { MktSay.money($0, market, whole: true) } ?? "Held").font(.system(size: 15, weight: .medium)).foregroundStyle(MktInk.of(g))
                if let g, base > 0 { Text(MktPaper.rate(g / base * 100)).font(.system(size: 13)).foregroundStyle(.secondary) }
            }
            .monospacedDigit().lineLimit(1)
        }
        .padding(.vertical, 10)
        .accessibilityElement(children: .combine)
    }
    private var dates: String {
        let a = MktWhen.show(trade.inAt, "d MMM yy")
        guard let o = trade.outAt else { return "\(a), \(MktPaper.out(nil))" }
        return "\(a) to \(MktWhen.show(o, "d MMM yy")), \(MktPaper.out(trade.out))"
    }
}

struct MktMonths: View {
    let months: [MktMonth]
    let check: String
    @State private var picked: String? = nil

    var body: some View {
        let years = Array(Set(months.map { String($0.key.prefix(4)) })).sorted()
        let by = Dictionary(months.map { ($0.key, $0) }, uniquingKeysWith: { a, _ in a })
        VStack(alignment: .leading, spacing: 5) {
            ForEach(years, id: \.self) { y in
                HStack(spacing: 4) {
                    Text(y).font(.system(size: 12)).monospacedDigit().foregroundStyle(.secondary).frame(width: 32, alignment: .leading)
                    ForEach(1...12, id: \.self) { k in
                        let key = y + (k < 10 ? "-0\(k)" : "-\(k)")
                        cell(by[key], key)
                    }
                }
                .opacity(y >= check.prefix(4) ? 1 : 0.55)
            }
            Text(says(by)).font(.system(size: 13)).foregroundStyle(.secondary)
        }
    }
    private func cell(_ m: MktMonth?, _ key: String) -> some View {
        RoundedRectangle(cornerRadius: 5, style: .continuous)
            .fill(m == nil ? Color.clear : m!.held ? MktInk.tint(m!.gain, full: 8) : MktInk.soft)
            .frame(maxWidth: .infinity).frame(height: 24)
            .overlay { if picked == key { RoundedRectangle(cornerRadius: 5, style: .continuous).strokeBorder(Color.primary.opacity(0.5)) } }
            .contentShape(Rectangle())
            .onTapGesture { if m != nil { Haptic.tap(); picked = picked == key ? nil : key } }
    }
    private func says(_ by: [String: MktMonth]) -> String {
        guard let picked, let m = by[picked] else { return "Grey is cash. Paler rows are practice years. Tap a month." }
        return "\(m.key): \(m.held ? MktPaper.rate(m.gain) : "cash")"
    }
}
