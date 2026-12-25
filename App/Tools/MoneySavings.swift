import Charts
import SwiftUI

struct MoneyMonthSplit: Identifiable {
    let month: Date
    var earned: Double = 0
    var out: Double = 0
    var use: [String: Double] = [:]

    var id: Date { month }

    init(month: Date) {
        self.month = month
    }

    init(stats st: MoneyStats, book: MoneyBook) {
        month = st.start
        earned = st.earned
        out = st.spent
        for e in st.outs { bucketize(e, book) }
    }

    mutating func bucketize(_ e: MoneyEntry, _ book: MoneyBook) {
        for p in e.pieces {
            let b = book.bucket(of: p.kind)
            if !b.isEmpty { use[b, default: 0] += p.amount }
        }
    }

    var invested: Double { use["invested"] ?? 0 }
    var deposited: Double { use["saved"] ?? 0 }
    var own: Double {
        var s = 0.0
        for (k, v) in use where !MoneySaving.builtIn.contains(k) { s += v }
        return s
    }
    var gone: Double { max(0, out - invested - deposited) }
    var spent: Double { max(0, gone - own) }
    var saved: Double { earned - out + deposited }
    var rate: Double? { earned > 0 ? saved / earned : nil }
    var empty: Bool { earned <= 0 && out <= 0 }
}

struct MoneySplitPart: Identifiable {
    let id: String
    let name: String
    let icon: String
    let amount: Double
    let color: Color
}

enum MoneySaving {
    static let builtIn: Set<String> = ["spent", "invested", "saved"]

    static let meaning = "Saved is what came in, less what went to Spent, your own buckets and Invested: what stayed in your accounts, plus anything put into an FD or RD. Moves between your own accounts don't count, and a credit card's payments count once, as its bill."

    static func months(_ book: MoneyBook, now: Date = Date()) -> [MoneyMonthSplit] {
        let cards = book.creditCards
        var by: [Date: MoneyMonthSplit] = [:]
        for e in book.entries where !MoneyKind.moved(e.category) {
            let m = MoneyMath.monthStart(e.at)
            var s = by[m] ?? MoneyMonthSplit(month: m)
            if e.income {
                s.earned += e.amount
            } else if !book.cardSpend(e, cards: cards) {
                s.out += e.amount
                s.bucketize(e, book)
            }
            by[m] = s
        }
        guard let first = by.keys.min() else { return [] }
        let cal = Calendar.current
        let last = MoneyMath.monthStart(now)
        var list: [MoneyMonthSplit] = []
        var m = first
        while m <= last && list.count < 600 {
            list.append(by[m] ?? MoneyMonthSplit(month: m))
            guard let n = cal.date(byAdding: .month, value: 1, to: m) else { break }
            m = MoneyMath.monthStart(n)
        }
        return list
    }

    static func builtInBucket(_ id: String) -> MoneyBucket {
        MoneyBucket.builtIn.first(where: { $0.id == id }) ?? MoneyBucket(id: id, name: id.capitalized, icon: "square.stack")
    }

    static func parts(_ sp: MoneyMonthSplit, book: MoneyBook) -> [MoneySplitPart] {
        let s = builtInBucket("spent"), i = builtInBucket("invested"), v = builtInBucket("saved")
        var list: [MoneySplitPart] = [MoneySplitPart(id: s.id, name: s.name, icon: s.icon, amount: sp.spent, color: Color.primary)]
        for (n, b) in book.buckets.enumerated() {
            let shade: Double = max(0.3, 0.62 - Double(n) * 0.1)
            list.append(MoneySplitPart(id: b.id, name: b.name, icon: b.icon, amount: sp.use[b.id] ?? 0,
                                       color: Color.primary.opacity(shade)))
        }
        list.append(MoneySplitPart(id: i.id, name: i.name, icon: i.icon, amount: sp.invested, color: Color.primary.opacity(0.22)))
        list.append(MoneySplitPart(id: v.id, name: v.name, icon: v.icon, amount: sp.saved, color: MoneyLook.inInk))
        return list
    }

    static func signed(_ v: Double, full: Bool = false) -> String {
        (v < 0 ? "−" : "") + (full ? MoneyFmt.rupees(v) : MoneyFmt.short(v))
    }

    static func percent(_ r: Double) -> String {
        guard r.isFinite, abs(r) < 1e6 else { return "–" }
        let n = Int((r * 100).rounded())
        return (n < 0 ? "−" : "") + "\(abs(n))%"
    }
}

struct MoneySplitBar: View {
    let parts: [MoneySplitPart]
    var height: CGFloat = 14

    var body: some View {
        let shown: [MoneySplitPart] = parts.filter { $0.amount > 0 && $0.amount.isFinite }
        let total: Double = shown.reduce(0) { $0 + $1.amount }
        GeometryReader { g in
            let gap: CGFloat = 2
            let room: CGFloat = max(0, g.size.width - gap * CGFloat(max(0, shown.count - 1)))
            HStack(spacing: gap) {
                if total <= 0 {
                    Rectangle().fill(Color.primary.opacity(0.08))
                } else {
                    ForEach(shown) { p in
                        Rectangle().fill(p.color).frame(width: room * CGFloat(p.amount / total))
                    }
                }
            }
            .frame(width: g.size.width, alignment: .leading)
        }
        .frame(height: height)
        .clipShape(Pill())
        .animation(.easeOut(duration: 0.3), value: total)
        .accessibilityHidden(true)
    }
}

struct MoneySavings: View {
    @ObservedObject private var store = MoneyStore.shared
    @State private var span = 12
    @State private var goalOpen = false

    var body: some View {
        let all: [MoneyMonthSplit] = MoneySaving.months(store.book)
        let shown: [MoneyMonthSplit] = span > 0 ? Array(all.suffix(span)) : all
        let goal: Double = store.book.plan("saved")
        ScrollView {
            VStack(alignment: .leading, spacing: 12) {
                if shown.isEmpty {
                    emptyCard
                } else {
                    Picker("Months", selection: $span) {
                        Text("6 months").tag(6)
                        Text("12 months").tag(12)
                        Text("All").tag(0)
                    }
                    .pickerStyle(.segmented)
                    summary(shown)
                    MoneySavingsChart(months: shown, goal: goal)
                        .padding(16)
                        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MoneyLook.soft))
                    goalRow(shown, goal)
                    monthList(shown)
                }
                Text(MoneySaving.meaning)
                    .font(.footnote).foregroundStyle(.secondary)
                    .fixedSize(horizontal: false, vertical: true)
                    .padding(.horizontal, 4)
            }
            .padding(16)
            .padding(.bottom, 12)
        }
        .background(Paper.page)
        .blackBar()
        .navigationTitle("Savings").v2Bar()
        .navigationBarTitleDisplayMode(.inline)
        .toolbar(.visible, for: .navigationBar)
        .sheet(isPresented: $goalOpen) {
            MoneyBucketSheet(bucket: MoneySaving.builtInBucket("saved")).presentationDetents([.medium, .large])
        }
    }

    private func summary(_ list: [MoneyMonthSplit]) -> some View {
        let saved: Double = list.reduce(0) { $0 + $1.saved }
        let earned: Double = list.reduce(0) { $0 + $1.earned }
        let avg: Double = saved / Double(max(1, list.count))
        let title: String
        if span > 0 {
            title = "Saved in the last \(list.count) month\(list.count == 1 ? "" : "s")"
        } else {
            title = "Saved since " + (list.first?.month.formatted(.dateTime.month(.abbreviated).year()) ?? "the start")
        }
        var bits: [String] = ["About " + MoneySaving.signed(avg) + " a month"]
        if earned > 0 { bits.append(MoneySaving.percent(saved / earned) + " of what came in") }
        return VStack(alignment: .leading, spacing: 4) {
            Text(title).font(.subheadline).foregroundStyle(.secondary)
            Text(MoneySaving.signed(saved, full: true))
                .font(.system(size: 34, weight: .semibold)).monospacedDigit()
                .foregroundStyle(saved < 0 ? Skin.c(.red) : Color.primary)
                .lineLimit(1).minimumScaleFactor(0.5)
            Text(bits.joined(separator: " · ")).font(.footnote).foregroundStyle(.secondary).lineLimit(2)
        }
        .padding(16)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MoneyLook.soft))
    }

    private func goalRow(_ list: [MoneyMonthSplit], _ goal: Double) -> some View {
        let full: [MoneyMonthSplit] = list.filter { !Calendar.current.isDate($0.month, equalTo: Date(), toGranularity: .month) }
        let met: Int = full.filter { $0.saved >= goal }.count
        let title: String = goal > 0 ? "Goal: \(MoneyFmt.short(goal)) a month" : "Monthly savings goal"
        let sub: String
        if goal <= 0 {
            sub = "Set how much you mean to keep each month"
        } else if full.isEmpty {
            sub = "Your first full month shows here"
        } else {
            sub = "Met in \(met) of \(full.count) full month\(full.count == 1 ? "" : "s")"
        }
        return Button {
            Haptic.tap()
            goalOpen = true
        } label: {
            HStack(spacing: 12) {
                Image(systemName: "flag").font(.system(size: 15, weight: .semibold)).foregroundStyle(Color.primary)
                    .frame(width: 40, height: 40).background(Circle().fill(Paper.page))
                VStack(alignment: .leading, spacing: 2) {
                    Text(title).font(.system(size: 16, weight: .semibold))
                    Text(sub).font(.subheadline).foregroundStyle(.secondary).lineLimit(1)
                }
                Spacer(minLength: 6)
                Image(systemName: goal > 0 ? "chevron.right" : "plus")
                    .font(.footnote.weight(.semibold)).foregroundStyle(.tertiary)
            }
            .padding(14)
            .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MoneyLook.soft))
        }
        .buttonStyle(.plain)
        .accessibilityLabel(goal > 0 ? "Change the monthly savings goal" : "Set a monthly savings goal")
    }

    private func monthList(_ list: [MoneyMonthSplit]) -> some View {
        let rows: [MoneyMonthSplit] = Array(list.filter { !$0.empty }.reversed())
        return VStack(alignment: .leading, spacing: 0) {
            Text("Each month").font(.system(size: 17, weight: .semibold)).accessibilityAddTraits(.isHeader)
                .padding(.bottom, 6)
            if rows.isEmpty {
                Text("Nothing logged in these months.").font(.subheadline).foregroundStyle(.secondary).padding(.vertical, 8)
            }
            ForEach(Array(rows.enumerated()), id: \.element.id) { i, m in
                NavigationLink { MoneyReport(month: m.month) } label: { monthRow(m) }
                    .buttonStyle(.plain)
                if i < rows.count - 1 { Divider() }
            }
        }
        .padding(16)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MoneyLook.soft))
    }

    private func monthRow(_ m: MoneyMonthSplit) -> some View {
        let now: Bool = Calendar.current.isDate(m.month, equalTo: Date(), toGranularity: .month)
        let name: String = m.month.formatted(.dateTime.month(.wide).year()) + (now ? ", so far" : "")
        var bits: [String] = [MoneyFmt.short(m.earned) + " in", MoneyFmt.short(m.gone) + " spent"]
        if m.invested > 0 { bits.append(MoneyFmt.short(m.invested) + " invested") }
        let ink: Color = m.saved < 0 ? Skin.c(.red) : MoneyLook.inInk
        return HStack(spacing: 12) {
            VStack(alignment: .leading, spacing: 2) {
                Text(name).font(.system(size: 16, weight: .medium)).lineLimit(1)
                Text(bits.joined(separator: " · ")).font(.footnote).foregroundStyle(.secondary).lineLimit(1)
            }
            Spacer(minLength: 8)
            VStack(alignment: .trailing, spacing: 2) {
                Text(MoneySaving.signed(m.saved)).font(.system(size: 16, weight: .semibold)).monospacedDigit().foregroundStyle(ink)
                Text(m.rate.map(MoneySaving.percent) ?? "–").font(.caption).monospacedDigit().foregroundStyle(.secondary)
            }
            Image(systemName: "chevron.right").font(.footnote.weight(.semibold)).foregroundStyle(.tertiary)
        }
        .padding(.vertical, 11)
        .contentShape(Rectangle())
        .accessibilityElement(children: .combine)
    }

    private var emptyCard: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text("No months yet").font(.system(size: 17, weight: .semibold))
            Text("Savings show here once payments and money in are logged.").font(.subheadline).foregroundStyle(.secondary)
        }
        .padding(16)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MoneyLook.soft))
    }
}

struct MoneySavingsChart: View {
    let months: [MoneyMonthSplit]
    let goal: Double
    @State private var picked: Date?

    private var focus: MoneyMonthSplit? {
        if let picked {
            let m = MoneyMath.monthStart(picked)
            if let hit = months.first(where: { $0.month == m }) { return hit }
        }
        return months.last
    }

    var body: some View {
        let f: MoneyMonthSplit? = focus
        let value: Double = f?.saved ?? 0
        VStack(alignment: .leading, spacing: 12) {
            HStack(alignment: .lastTextBaseline, spacing: 8) {
                VStack(alignment: .leading, spacing: 2) {
                    Text(f.map { stamp($0.month) } ?? "").font(.caption).foregroundStyle(.secondary)
                    Text(MoneySaving.signed(value)).font(.system(size: 22, weight: .semibold)).monospacedDigit()
                        .foregroundStyle(value < 0 ? Skin.c(.red) : MoneyLook.inInk)
                        .contentTransition(.numericText())
                }
                Spacer(minLength: 8)
                if let r = f?.rate {
                    Text(MoneySaving.percent(r) + " of what came in").font(.caption).foregroundStyle(.secondary).lineLimit(1)
                }
            }
            Chart {
                ForEach(months) { m in
                    BarMark(x: .value("Month", m.month, unit: .month), y: .value("Saved", m.saved))
                        .foregroundStyle(color(m, f))
                        .cornerRadius(3)
                }
                RuleMark(y: .value("Nothing", 0.0))
                    .foregroundStyle(Color.primary.opacity(0.18))
                    .lineStyle(StrokeStyle(lineWidth: 1))
                if goal > 0 {
                    RuleMark(y: .value("Goal", goal))
                        .foregroundStyle(Color.primary.opacity(0.4))
                        .lineStyle(StrokeStyle(lineWidth: 1, dash: [3, 3]))
                        .annotation(position: .top, alignment: .leading) {
                            Text("Goal " + MoneyFmt.short(goal)).font(.caption2).foregroundStyle(.secondary)
                        }
                }
            }
            .chartXSelection(value: $picked)
            .chartYAxis {
                AxisMarks(position: .leading, values: .automatic(desiredCount: 3)) { v in
                    AxisGridLine(stroke: StrokeStyle(lineWidth: 0.5)).foregroundStyle(Color.secondary.opacity(0.25))
                    AxisValueLabel {
                        if let d = v.as(Double.self) { Text(MoneySaving.signed(d)).font(.caption2) }
                    }
                }
            }
            .chartXAxis {
                AxisMarks(values: .stride(by: .month, count: step)) { v in
                    AxisValueLabel {
                        if let d = v.as(Date.self) { Text(axis(d)).font(.caption2) }
                    }
                }
            }
            .frame(height: 190)
            .accessibilityElement(children: .ignore)
            .accessibilityLabel(readout(f))
        }
    }

    private func readout(_ f: MoneyMonthSplit?) -> String {
        guard let f else { return "No months yet" }
        return "\(stamp(f.month)): saved \(MoneySaving.signed(f.saved))"
    }

    private var step: Int { months.count <= 12 ? 1 : months.count <= 24 ? 3 : 12 }

    private func axis(_ d: Date) -> String {
        if months.count > 24 { return d.formatted(.dateTime.year()) }
        if months.count > 6 && months.count <= 12 { return d.formatted(.dateTime.month(.narrow)) }
        return d.formatted(.dateTime.month(.abbreviated))
    }

    private func stamp(_ d: Date) -> String {
        let now = Calendar.current.isDate(d, equalTo: Date(), toGranularity: .month)
        return d.formatted(.dateTime.month(.wide).year()) + (now ? ", so far" : "")
    }

    private func color(_ m: MoneyMonthSplit, _ f: MoneyMonthSplit?) -> Color {
        let base: Color = m.saved < 0 ? Skin.c(.red) : MoneyLook.inInk
        if picked != nil { return f?.month == m.month ? base : base.opacity(0.3) }
        return Calendar.current.isDate(m.month, equalTo: Date(), toGranularity: .month) ? base.opacity(0.5) : base
    }
}
