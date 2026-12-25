import SwiftUI

struct MktFlow: Layout {
    var gap: CGFloat = 8

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        let wide = proposal.width ?? 340
        return CGSize(width: wide, height: rows(subviews, wide).last.map { $0.y + $0.high } ?? 0)
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        for row in rows(subviews, bounds.width) {
            var x = bounds.minX
            for n in row.from..<row.to {
                let s = subviews[n].sizeThatFits(ProposedViewSize(width: bounds.width, height: nil))
                subviews[n].place(at: CGPoint(x: x, y: bounds.minY + row.y + (row.high - s.height) / 2), proposal: ProposedViewSize(s))
                x += s.width + gap
            }
        }
    }

    private struct Row { var from = 0; var to = 0; var y: CGFloat = 0; var high: CGFloat = 0 }

    private func rows(_ all: Subviews, _ wide: CGFloat) -> [Row] {
        var out: [Row] = []
        var row = Row(), x: CGFloat = 0
        for n in all.indices {
            let s = all[n].sizeThatFits(ProposedViewSize(width: wide, height: nil))
            if n > row.from, x + s.width > wide {
                row.to = n
                out.append(row)
                row = Row(from: n, to: n, y: row.y + row.high + gap, high: 0)
                x = 0
            }
            x += s.width + gap
            row.high = max(row.high, s.height)
        }
        if !all.isEmpty { row.to = all.count; out.append(row) }
        return out
    }
}

struct MktWordPart: View {
    let text: String
    var opens = true

    var body: some View {
        HStack(spacing: 5) {
            Text(text).font(.system(size: 15, weight: .medium))
            if opens { Image(systemName: "chevron.up.chevron.down").font(.system(size: 9, weight: .semibold)).foregroundStyle(.secondary) }
        }
        .foregroundStyle(.primary)
        .padding(.horizontal, 12)
        .frame(minHeight: 36)
        .background(Color(.tertiarySystemFill), in: Pill())
    }
}

struct MktWordPick<T: Hashable>: View {
    let all: [T]
    let on: T
    let word: (T) -> String
    let pick: (T) -> Void

    var body: some View {
        Menu {
            ForEach(all, id: \.self) { v in
                Button { Haptic.tap(); pick(v) } label: {
                    if v == on { Label(word(v), systemImage: "checkmark") } else { Text(word(v)) }
                }
            }
        } label: { MktWordPart(text: word(on)) }
    }
}

struct MktNumber: View {
    let value: Double
    var before = ""
    var after = ""
    var step = 1.0
    var range: ClosedRange<Double> = 0...1_000_000_000
    var whole = false
    let set: (Double) -> Void

    @State private var text = ""
    @FocusState private var typing: Bool

    var body: some View {
        HStack(spacing: 4) {
            knob("minus", -step)
            if !before.isEmpty { Text(before).foregroundStyle(.secondary) }
            TextField("0", text: $text)
                .keyboardType(range.lowerBound < 0 ? .numbersAndPunctuation : whole ? .numberPad : .decimalPad)
                .multilineTextAlignment(.center)
                .focused($typing)
                .fixedSize()
                .frame(minWidth: 26)
            if !after.isEmpty { Text(after).foregroundStyle(.secondary) }
            knob("plus", step)
        }
        .font(.system(size: 15, weight: .medium).monospacedDigit())
        .padding(.horizontal, 4)
        .frame(minHeight: 36)
        .background(Color(.tertiarySystemFill), in: Pill())
        .onAppear { text = show(value) }
        .onChange(of: value) { _, v in if !typing { text = show(v) } }
        .onChange(of: text) { _, t in
            guard typing, let v = Double(t.replacingOccurrences(of: ",", with: ".")), range.contains(v) else { return }
            set(whole ? v.rounded() : v)
        }
        .onChange(of: typing) { _, now in if !now { text = show(value) } }
    }

    private func knob(_ icon: String, _ by: Double) -> some View {
        Button {
            Haptic.tap()
            typing = false
            let v = min(max(value + by, range.lowerBound), range.upperBound)
            set(v)
            text = show(v)
        } label: {
            Image(systemName: icon).font(.system(size: 11, weight: .semibold)).foregroundStyle(.secondary)
                .frame(width: 28, height: 36).contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel(by < 0 ? "Less" : "More")
    }

    private func show(_ v: Double) -> String { MktSay.trim(String(format: whole ? "%.0f" : "%.2f", v)) }
}

extension MktTerm {
    static func fresh(_ k: MktTerm.Kind) -> MktTerm {
        switch k {
        case .average: MktTerm(kind: k, n: 200)
        case .rsi, .range: MktTerm(kind: k, n: 14)
        case .high: MktTerm(kind: k, n: 50)
        case .drive: MktTerm(kind: k, n: 250)
        case .coin: MktTerm(kind: k, n: 1)
        case .quick, .low, .change, .stretch, .swing, .busy: MktTerm(kind: k, n: 20)
        case .jump: MktTerm(kind: k, n: 60)
        case .number, .price, .left, .held: MktTerm(kind: k)
        }
    }
}

extension MktCond {
    static func fresh(_ k: MktTerm.Kind) -> MktCond {
        func n(_ v: Double) -> MktTerm { MktTerm(kind: .number, value: v) }
        switch k {
        case .rsi: return MktCond(left: .fresh(k), sign: .below, right: n(30))
        case .change: return MktCond(left: .fresh(k), sign: .above, right: n(0))
        case .stretch: return MktCond(left: .fresh(k), sign: .below, right: n(-2))
        case .swing: return MktCond(left: .fresh(k), sign: .below, right: n(2))
        case .left: return MktCond(left: .fresh(k), sign: .below, right: n(3.5))
        case .held: return MktCond(left: .fresh(k), sign: .above, right: n(9.5))
        case .coin: return MktCond(left: .fresh(k), sign: .below, right: n(5))
        case .jump: return MktCond(left: .fresh(k), sign: .above, right: n(3))
        case .busy: return MktCond(left: .fresh(k), sign: .above, right: n(2))
        default: return MktCond(left: .fresh(k), sign: .above, right: .fresh(.average))
        }
    }
}

struct MktCondCard: View {
    let cond: MktCond
    let kinds: [MktTerm.Kind]
    let set: (MktCond) -> Void
    let drop: () -> Void
    let ask: (MktTerm.Kind) -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(alignment: .top, spacing: 8) {
                Text(cond.word).font(.system(size: 15, weight: .semibold)).fixedSize(horizontal: false, vertical: true)
                Spacer(minLength: 0)
                MktInfoDot { ask(cond.left.kind) }
                Button { Haptic.tap(); drop() } label: {
                    Image(systemName: "xmark").font(.system(size: 12, weight: .semibold)).foregroundStyle(.secondary)
                        .frame(width: 28, height: 28).contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .accessibilityLabel("Remove this line")
            }
            MktFlow {
                MktWordPick(all: kinds, on: cond.left.kind, word: { cap($0.word) }) { k in if k != cond.left.kind { set(.fresh(k)) } }
                if cond.left.kind == .coin { coin } else if cond.left.kind.counts { days } else { usual }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .miniCard()
    }

    @ViewBuilder private var usual: some View {
        if let d = cond.left.kind.days { length(cond.left, d) { v in var c = cond; c.left = v; set(c) } }
        MktWordPick(all: MktCond.Sign.allCases, on: cond.sign, word: sign) { s in var c = cond; c.sign = s; set(c) }
        if cond.left.kind.isPrice {
            MktWordPick(all: MktTerm.Kind.against, on: cond.right.kind, word: { $0.word }) { k in
                guard k != cond.right.kind else { return }
                var c = cond; c.right = .fresh(k); set(c)
            }
        }
        if cond.right.kind == .number { number } else if let d = cond.right.kind.days {
            length(cond.right, d) { v in var c = cond; c.right = v; set(c) }
        }
    }

    private var number: some View {
        let k = cond.left.kind
        let low = [.change, .stretch, .jump].contains(k) ? -1000.0 : 0
        return MktNumber(value: cond.right.value, after: k.unit, step: k == .stretch || k == .swing || k == .jump || k == .busy ? 0.5 : 1, range: low...10_000_000) { v in
            var c = cond; c.right.value = v; set(c)
        }
    }

    @ViewBuilder private var days: some View {
        let over = cond.sign == .above || cond.sign == .crossesUp
        let now = over ? cond.right.value.rounded(.down) + 1 : cond.right.value.rounded(.up) - 1
        MktWordPick(all: [true, false], on: over, word: { $0 ? "at least" : "at most" }) { o in put(o, now) }
        MktNumber(value: now, after: now == 1 ? "day" : "days", range: 0...500, whole: true) { v in put(over, v) }
    }

    private func put(_ over: Bool, _ k: Double) {
        var c = cond
        c.sign = over ? .above : .below
        c.right = MktTerm(kind: .number, value: over ? k - 0.5 : k + 0.5)
        set(c)
    }

    @ViewBuilder private var coin: some View {
        MktNumber(value: cond.right.value, after: "of 100", range: 0...100, whole: true) { v in var c = cond; c.right.value = v; set(c) }
        MktNumber(value: Double(cond.left.n), before: "set", range: 1...99, whole: true) { v in var c = cond; c.left.n = Int(v); set(c) }
    }

    private func length(_ t: MktTerm, _ d: ClosedRange<Int>, _ put: @escaping (MktTerm) -> Void) -> some View {
        MktNumber(value: Double(t.n), after: "days", step: t.n >= 50 ? 10 : 1, range: Double(d.lowerBound)...Double(d.upperBound), whole: true) { v in
            var x = t; x.n = Int(v); put(x)
        }
    }

    private func sign(_ s: MktCond.Sign) -> String {
        switch s { case .above: "is above"; case .below: "is below"; case .crossesUp: "climbs over"; case .crossesDown: "drops under" }
    }
    private func cap(_ s: String) -> String { s.prefix(1).uppercased() + s.dropFirst() }
}

struct MktRuleEditor: View {
    let id: String
    @ObservedObject private var box = Markets.shared
    @Environment(\.dismiss) private var dismiss
    @State private var rule: MktRule?
    @State private var cash = 0.0
    @State private var broker = MktBroker.usual
    @State private var idle = 0.0
    @State private var info: MktInfo?

    var body: some View {
        NavigationStack {
            ScrollView {
                if let r = rule {
                    VStack(alignment: .leading, spacing: 26) {
                        buy(r)
                        sell(r)
                        amount(r)
                        place(r)
                        money(r)
                        changes(r)
                    }
                    .padding(.horizontal, 18)
                    .padding(.vertical, 16)
                }
            }
            .scrollDismissesKeyboard(.interactively)
            .background(Color(.systemBackground))
            .navigationTitle("Change the rule")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } }
                ToolbarItemGroup(placement: .keyboard) { Spacer(); Button("Done") { Keyboard.hide() } }
            }
            .safeAreaInset(edge: .bottom) { foot }
        }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
        .onAppear {
            guard rule == nil, let p = box.plan(id) else { return }
            rule = p.rule; cash = p.cash; broker = p.broker; idle = p.idle
        }
    }

    private func edit(_ f: (inout MktRule) -> Void) {
        guard var r = rule else { return }
        f(&r)
        withAnimation(.snappy(duration: 0.2)) { rule = r }
    }

    @ViewBuilder private func buy(_ r: MktRule) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            MktHead(r.enter.count > 1 ? "Buy when all of these are true" : "Buy when")
            ForEach(r.enter.indices, id: \.self) { n in
                MktCondCard(cond: r.enter[n], kinds: MktTerm.Kind.forEntry, set: { c in edit { if $0.enter.indices.contains(n) { $0.enter[n] = c } } },
                            drop: { edit { if $0.enter.indices.contains(n) { $0.enter.remove(at: n) } } }, ask: ask)
            }
            if let k = r.rank { ranked(k) }
            HStack(spacing: 8) {
                add("Add a line") { edit { $0.enter.append(.fresh(.price)) } }
                if r.rank == nil, r.symbols.count > 2 {
                    add("Keep the best few") { edit { $0.rank = MktRank(by: .fresh(.change), keep: 3) } }
                }
            }
        }
    }

    private func ranked(_ k: MktRank) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(spacing: 8) {
                Text("Among the best \(k.keep) by \(k.by.word)").font(.system(size: 15, weight: .semibold)).fixedSize(horizontal: false, vertical: true)
                Spacer(minLength: 0)
                MktInfoDot { ask(k.by.kind) }
                Button { Haptic.tap(); edit { $0.rank = nil } } label: {
                    Image(systemName: "xmark").font(.system(size: 12, weight: .semibold)).foregroundStyle(.secondary)
                        .frame(width: 28, height: 28).contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .accessibilityLabel("Remove this line")
            }
            MktFlow {
                MktNumber(value: Double(k.keep), before: "best", range: 1...20, whole: true) { v in edit { $0.rank?.keep = Int(v) } }
                MktWordPick(all: [MktTerm.Kind.change, .drive, .rsi, .stretch], on: k.by.kind, word: { "by " + $0.word }) { v in
                    if v != k.by.kind { edit { $0.rank?.by = .fresh(v) } }
                }
                if let d = k.by.kind.days {
                    MktNumber(value: Double(k.by.n), after: "days", step: 10, range: Double(d.lowerBound)...Double(d.upperBound), whole: true) { v in
                        edit { $0.rank?.by.n = Int(v) }
                    }
                }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .miniCard()
    }

    @ViewBuilder private func sell(_ r: MktRule) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            MktHead(r.leave.count > 1 ? "Sell when any of these is true" : "Sell when")
            ForEach(r.leave.indices, id: \.self) { n in
                MktCondCard(cond: r.leave[n], kinds: MktTerm.Kind.forExit, set: { c in edit { if $0.leave.indices.contains(n) { $0.leave[n] = c } } },
                            drop: { edit { if $0.leave.indices.contains(n) { $0.leave.remove(at: n) } } }, ask: ask)
            }
            add("Add a line") { edit { $0.leave.append(.fresh(.held)) } }
            VStack(alignment: .leading, spacing: 12) {
                line("Stop") {
                    MktWordPick(all: MktStop.Kind.allCases, on: r.stop.kind, word: { $0 == .none ? "none" : $0 == .percent ? "percent away" : "daily ranges away" }) { k in
                        edit { $0.stop.kind = k; $0.stop.value = k == .none ? 0 : k == .percent ? 8 : 2 }
                    }
                    if r.stop.kind != .none {
                        MktNumber(value: r.stop.value, after: r.stop.kind == .percent ? "%" : "×", step: r.stop.kind == .percent ? 1 : 0.5, range: 0.1...90) { v in edit { $0.stop.value = v } }
                        MktWordPick(all: [false, true], on: r.stop.trails, word: { $0 ? "follows the price" : "stays put" }) { v in edit { $0.stop.trails = v } }
                    }
                }
                Divider()
                line("Take the gain") {
                    MktWordPick(all: [false, true], on: r.target > 0, word: { $0 ? "at" : "never" }) { v in edit { $0.target = v ? 10 : 0 } }
                    if r.target > 0 { MktNumber(value: r.target, after: "%", range: 0.1...1000) { v in edit { $0.target = v } } }
                }
            }
            .miniCard()
        }
    }

    @ViewBuilder private func amount(_ r: MktRule) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            MktHead("How much") { MktInfoDot { info = Self.sizes } }
            VStack(alignment: .leading, spacing: 12) {
                line("Size") {
                    MktWordPick(all: MktSize.Kind.allCases, on: r.size.kind, word: { $0 == .share ? "share of the money" : $0 == .risk ? "loss at the stop" : "yearly swing" }) { k in
                        edit { $0.size.kind = k; $0.size.value = k == .share ? 100 / Double(max($0.most, 1)) : k == .risk ? 0.5 : 10 }
                    }
                    MktNumber(value: r.size.value, after: "%", step: r.size.kind == .risk ? 0.25 : 5, range: 0.1...100) { v in edit { $0.size.value = v } }
                }
                if r.rank == nil {
                    Divider()
                    line("At once") {
                        MktNumber(value: Double(r.most), after: "at most", range: 1...20, whole: true) { v in edit { $0.most = Int(v) } }
                    }
                }
                Divider()
                line("While it holds") {
                    MktWordPick(all: [false, true], on: r.resize, word: { $0 ? "brings it back to size" : "leaves it alone" }) { v in edit { $0.resize = v } }
                }
            }
            .miniCard()
        }
    }

    @ViewBuilder private func place(_ r: MktRule) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            MktHead("Where and when")
            VStack(alignment: .leading, spacing: 12) {
                NavigationLink { MktRuleThings(market: r.market, on: r.symbols) { s in edit { $0.symbols = s } } } label: {
                    HStack(spacing: 8) {
                        Text("Trades").font(.system(size: 15))
                        Spacer(minLength: 8)
                        Text(r.symbols.isEmpty ? "Choose" : r.symbols.count > 3 ? "\(r.symbols.count) instruments" : r.symbols.joined(separator: ", "))
                            .font(.system(size: 15, weight: .medium)).lineLimit(1)
                        Image(systemName: "chevron.right").font(.system(size: 12, weight: .semibold)).foregroundStyle(.tertiary)
                    }
                    .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                Divider()
                line("Looks") {
                    MktWordPick(all: MktLook.allCases, on: r.look, word: { $0.word.lowercased() }) { v in edit { $0.look = v } }
                }
                Divider()
                line("After a sale") {
                    MktNumber(value: Double(r.rest), before: "waits", after: r.rest == 1 ? "day" : "days", range: 0...250, whole: true) { v in edit { $0.rest = Int(v) } }
                }
            }
            .miniCard()
            MktQuiet(text: "It decides on the closing price and trades at the next opening, \(r.market == .india ? "09:15 in India" : "09:30 in New York"). So the phone can catch up on days it was closed and always gets the same result.")
        }
    }

    @ViewBuilder private func money(_ r: MktRule) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            MktHead("Dummy money")
            VStack(alignment: .leading, spacing: 12) {
                line("Starts with") {
                    MktNumber(value: cash, before: r.market.sign, step: MktPlan.money(r.market) / 10, range: 1000...1_000_000_000, whole: true) { cash = $0 }
                }
                Divider()
                line("Waiting money earns") {
                    MktNumber(value: idle, after: "% a year", step: 0.5, range: 0...20) { idle = $0 }
                }
                if MktBroker.of(r.market).count > 1 {
                    Divider()
                    line("Costs") { MktWordPick(all: MktBroker.of(r.market), on: broker, word: { $0.word }) { broker = $0 } }
                }
            }
            .miniCard()
        }
    }

    @ViewBuilder private func changes(_ r: MktRule) -> some View {
        if let p = box.plan(id), p.rule != r {
            let all = r.changes(from: p.rule)
            VStack(alignment: .leading, spacing: 10) {
                MktHead("What changes")
                VStack(alignment: .leading, spacing: 8) {
                    ForEach(all.indices, id: \.self) { n in
                        Text(all[n]).font(.system(size: 14)).fixedSize(horizontal: false, vertical: true)
                    }
                    if p.seenCheck {
                        Text("You have seen how it did in the check years. After this change they prove less; only the days from now on are new to it.")
                            .font(.system(size: 13)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                    }
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .miniCard()
            }
        }
    }

    private var differs: Bool {
        guard let r = rule, let p = box.plan(id) else { return false }
        return r != p.rule || cash != p.cash || broker != p.broker || idle != p.idle
    }

    private var foot: some View {
        let wrong = rule?.problems ?? []
        return VStack(spacing: 8) {
            if let w = wrong.first { Text(w).font(.system(size: 13)).foregroundStyle(MktInk.warm) }
            WideButton(title: "Run it again", icon: "arrow.clockwise", action: save)
                .disabled(!wrong.isEmpty || !differs)
                .opacity(wrong.isEmpty && differs ? 1 : 0.4)
        }
        .padding(.horizontal, 18)
        .padding(.vertical, 10)
        .background(Color(.systemBackground))
    }

    private func save() {
        guard let r = rule, var q = box.plan(id) else { return }
        Keyboard.hide()
        q.change(to: r, now: Date())
        q.cash = cash; q.broker = broker; q.idle = idle
        box.put(q)
        Haptic.done()
        let done = q
        Task { await box.run(done) }
        dismiss()
    }

    private func ask(_ k: MktTerm.Kind) {
        info = MktInfo(title: k.word.prefix(1).uppercased() + k.word.dropFirst(), parts: [(head: "What it is", text: k.says)])
    }

    private static let sizes = MktInfo(title: "How much", parts: [
        (head: "Share of the money", text: "Each position gets this part of the dummy account."),
        (head: "Loss at the stop", text: "Small when the stop is far away, bigger when it is close, so a hit stop always costs about the same part of the account."),
        (head: "Yearly swing", text: "Less of a wild price, more of a calm one, so the account moves about this much a year. Never more than all of the money: nothing is borrowed."),
    ])

    private func line<C: View>(_ name: String, @ViewBuilder _ chips: () -> C) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(name).font(.system(size: 13)).foregroundStyle(.secondary)
            MktFlow { chips() }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    private func add(_ title: String, _ go: @escaping () -> Void) -> some View {
        Button { Haptic.tap(); go() } label: {
            HStack(spacing: 6) { Image(systemName: "plus").font(.system(size: 12, weight: .semibold)); Text(title) }
                .font(.system(size: 14, weight: .medium)).foregroundStyle(.secondary)
                .padding(.horizontal, 4).frame(minHeight: 36).contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

struct MktRuleThings: View {
    let market: Mkt
    @State private var on: Set<String>
    @State private var find = ""
    let done: ([String]) -> Void

    init(market: Mkt, on: [String], done: @escaping ([String]) -> Void) {
        self.market = market
        _on = State(initialValue: Set(on))
        self.done = done
    }

    private var funds: [String] {
        var all = [MktStart.fund(market)]
        for s in MktStart.spread(market) where !all.contains(s) { all.append(s) }
        return all
    }

    var body: some View {
        List {
            Section("Funds") {
                ForEach(funds.filter { fits($0, MktPaper.name($0, market)) }, id: \.self) { s in row(s, MktPaper.name(s, market)) }
            }
            ForEach(MktSector.all, id: \.self) { sector in
                let some = MktCompanies.of(market).filter { $0.sector == sector && fits($0.symbol, $0.name) }
                if !some.isEmpty {
                    Section(sector) { ForEach(some) { c in row(c.symbol, c.name) } }
                }
            }
            Section {
                EmptyView()
            } footer: {
                Text("Companies that are big today were picked by their past. A test on them looks better than it would have been. Funds don't have that problem.")
            }
        }
        .listStyle(.plain)
        .searchable(text: $find, prompt: "Name or symbol")
        .navigationTitle("\(on.count) chosen")
        .navigationBarTitleDisplayMode(.inline)
    }

    private func fits(_ a: String, _ b: String) -> Bool {
        find.isEmpty || a.localizedCaseInsensitiveContains(find) || b.localizedCaseInsensitiveContains(find)
    }

    private func row(_ s: String, _ name: String) -> some View {
        Button {
            Haptic.tap()
            mktFlip(&on, s)
            done(on.sorted())
        } label: {
            HStack {
                VStack(alignment: .leading, spacing: 2) {
                    Text(name).font(.system(size: 15, weight: .medium)).foregroundStyle(.primary)
                    if name != s { Text(s).font(.system(size: 12)).foregroundStyle(.secondary) }
                }
                Spacer()
                if on.contains(s) { Image(systemName: "checkmark").font(.system(size: 14, weight: .semibold)) }
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}
