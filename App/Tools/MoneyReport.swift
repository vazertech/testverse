import SwiftUI

enum MoneySpan: String, CaseIterable, Identifiable {
    case day, week, month, year, custom
    var id: String { rawValue }
    var name: String {
        switch self {
        case .day: return "Day"
        case .week: return "Week"
        case .month: return "Month"
        case .year: return "Year"
        case .custom: return "Custom"
        }
    }
    var before: String {
        switch self {
        case .day: return "the day before"
        case .week: return "the week before"
        case .month: return "last month"
        case .year: return "last year"
        case .custom: return "the days before"
        }
    }
}

struct MoneyReport: View {
    @ObservedObject private var store = MoneyStore.shared
    @State private var span: MoneySpan = .month
    @State private var anchor: Date
    @State private var from = Calendar.current.date(byAdding: .day, value: -29, to: Date()) ?? Date()
    @State private var to = Date()
    @State private var editing: MoneyEditTarget?
    @State private var pickedDay: Int?
    @State private var limitKind: String?
    @State private var limitText = ""

    init(month: Date) {
        let m = MoneyMath.monthStart(month)
        _anchor = State(initialValue: Calendar.current.isDate(m, equalTo: Date(), toGranularity: .month) ? Date() : m)
    }

    private struct Part: Identifiable {
        let id: String
        let name: String
        let total: Double
        let n: Int
    }

    private struct Bucket {
        let label: String
        let out: Double
        let inn: Double
        let now: Bool
    }

    private var cal: Calendar { Calendar.current }

    var body: some View {
        let (s, e) = period(anchor)
        let st = MoneyStats(book: store.book, from: s, to: e)
        let (bs, be) = before
        let prev = MoneyStats(book: store.book, from: bs, to: be)
        ScrollView {
            VStack(alignment: .leading, spacing: 12) {
                Group {
                    spanRow
                    periodBar(s, e)
                    flowCard(st)
                    statGrid(st, prev)
                    if span == .month && st.budget > 0 { budget(st) }
                    needsLook
                    overTime(st)
                }
                Group {
                    if st.spent > 0 {
                        bucketsCard(st)
                        if span == .month { days(st) }
                        kinds(st)
                        biggest(st)
                        payees(st)
                        ways(st)
                        weekdays(st)
                    }
                }
                Group {
                    if st.earned > 0 { cameIn(st) }
                    repeatsCard
                    accounts
                    coming
                    if st.entries.isEmpty { emptyNote(label(s, e)) }
                }
            }
            .padding(.horizontal, 16)
            .padding(.top, 10)
            .padding(.bottom, 28)
        }
        .background(Paper.page)
        .blackBar()
        .onSideSwipe { go($0) }
        .navigationTitle("Report").v2Bar()
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .primaryAction) {
                ShareLink(item: summary(st, label(s, e))) { Image(systemName: "square.and.arrow.up") }
                    .disabled(st.entries.isEmpty)
                    .accessibilityLabel("Share a summary")
            }
        }
        .alert("Monthly limit", isPresented: Binding(get: { limitKind != nil }, set: { if !$0 { limitKind = nil } })) {
            TextField("Rupees a month", text: $limitText).keyboardType(.numberPad)
            Button("Save") {
                if let k = limitKind { store.setLimit(k, MoneyFmt.parse(limitText) ?? 0) }
                limitKind = nil
            }
            Button("Cancel", role: .cancel) { limitKind = nil }
        } message: {
            Text(limitKind.map { "For \(MoneyKind.of($0).name). Leave it empty for no limit." } ?? "")
        }
        .sheet(item: $editing) { t in
            MoneyEditor(target: t) { e in _ = store.remove(e.id) }
        }
        .onAppear { store.reload() }
    }

    private func period(_ a: Date) -> (Date, Date) {
        switch span {
        case .day:
            let s = cal.startOfDay(for: a)
            return (s, cal.date(byAdding: .day, value: 1, to: s) ?? s)
        case .week:
            let s = cal.dateInterval(of: .weekOfYear, for: a)?.start ?? cal.startOfDay(for: a)
            return (s, cal.date(byAdding: .day, value: 7, to: s) ?? s)
        case .month:
            let s = MoneyMath.monthStart(a)
            return (s, cal.date(byAdding: .month, value: 1, to: s) ?? s)
        case .year:
            let s = cal.dateInterval(of: .year, for: a)?.start ?? a
            return (s, cal.date(byAdding: .year, value: 1, to: s) ?? s)
        case .custom:
            let s = cal.startOfDay(for: min(from, to))
            return (s, cal.date(byAdding: .day, value: 1, to: cal.startOfDay(for: max(from, to))) ?? s)
        }
    }

    private func moved(_ d: Int) -> Date {
        switch span {
        case .day: return cal.date(byAdding: .day, value: d, to: anchor) ?? anchor
        case .week: return cal.date(byAdding: .day, value: 7 * d, to: anchor) ?? anchor
        case .month: return cal.date(byAdding: .month, value: d, to: anchor) ?? anchor
        case .year: return cal.date(byAdding: .year, value: d, to: anchor) ?? anchor
        case .custom: return anchor
        }
    }

    private var before: (Date, Date) {
        let (s, e) = period(anchor)
        if span == .custom {
            let n = cal.dateComponents([.day], from: s, to: e).day ?? 1
            return (cal.date(byAdding: .day, value: -n, to: s) ?? s, s)
        }
        return period(moved(-1))
    }

    private var isNow: Bool {
        let (s, e) = period(anchor)
        return Date() >= s && Date() < e
    }

    private func go(_ d: Int) {
        guard span != .custom else { return }
        let n = moved(d)
        guard period(n).0 <= Date() else { return }
        Haptic.tap()
        pickedDay = nil
        withAnimation(.snappy(duration: 0.25)) { anchor = n }
    }

    private func pick(_ x: MoneySpan) {
        pickedDay = nil
        withAnimation(.snappy(duration: 0.2)) { span = x }
    }

    private func label(_ s: Date, _ e: Date) -> String {
        let last = cal.date(byAdding: .day, value: -1, to: e) ?? e
        switch span {
        case .day:
            if cal.isDateInToday(s) { return "Today · " + s.formatted(.dateTime.day().month(.abbreviated)) }
            if cal.isDateInYesterday(s) { return "Yesterday · " + s.formatted(.dateTime.day().month(.abbreviated)) }
            return s.formatted(.dateTime.weekday(.abbreviated).day().month(.abbreviated).year())
        case .month: return s.formatted(.dateTime.month(.wide).year())
        case .year: return s.formatted(.dateTime.year())
        default: return s.formatted(.dateTime.day().month(.abbreviated)) + " – " + last.formatted(.dateTime.day().month(.abbreviated).year())
        }
    }

    private var spanRow: some View {
        FilterRow {
            ForEach([MoneySpan.day, .week, .month, .year]) { x in
                FilterPill(title: x.name, on: span == x) { pick(x) }
            }
            customPill
        }
    }

    private var customPill: some View {
        let on = span == .custom
        return Button {
            UISelectionFeedbackGenerator().selectionChanged()
            pick(.custom)
        } label: {
            Image(systemName: "plus").font(.system(size: 15, weight: .medium))
                .foregroundStyle(on ? Color(.systemBackground) : Color.primary)
                .frame(width: FilterLook.height, height: FilterLook.height)
                .background(Circle().fill(on ? Color.primary : FilterLook.off))
                .contentShape(Circle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel("Custom dates")
        .accessibilityAddTraits(on ? .isSelected : [])
    }

    @ViewBuilder private func periodBar(_ s: Date, _ e: Date) -> some View {
        if span == .custom {
            HStack(spacing: 8) {
                DatePicker("From", selection: $from, in: ...Date(), displayedComponents: .date).labelsHidden()
                Text("to").font(.subheadline).foregroundStyle(.secondary)
                DatePicker("To", selection: $to, in: ...Date(), displayedComponents: .date).labelsHidden()
                Spacer(minLength: 0)
            }
        } else {
            HStack(spacing: 10) {
                arrow("chevron.left", name: "Before", off: false) { go(-1) }
                Spacer(minLength: 4)
                Text(label(s, e)).font(.system(size: 17, weight: .semibold)).lineLimit(1).minimumScaleFactor(0.7)
                Spacer(minLength: 4)
                arrow("chevron.right", name: "After", off: isNow) { go(1) }
            }
        }
    }

    private func arrow(_ icon: String, name: String, off: Bool, _ act: @escaping () -> Void) -> some View {
        Button(action: act) {
            Image(systemName: icon).font(.system(size: 14, weight: .semibold)).foregroundStyle(Color.primary)
                .frame(width: 36, height: 36)
                .background(Circle().fill(MoneyLook.soft))
                .contentShape(Circle())
        }
        .buttonStyle(.plain)
        .disabled(off)
        .opacity(off ? 0.3 : 1)
        .accessibilityLabel(name)
    }

    private func statGrid(_ st: MoneyStats, _ prev: MoneyStats) -> some View {
        LazyVGrid(columns: [GridItem(.flexible(), spacing: 12), GridItem(.flexible(), spacing: 12)], spacing: 12) {
            spentCard(st, prev)
            inCard(st)
            keptCard(st)
            dayCard(st, prev)
            if !st.outs.isEmpty {
                paymentsCard(st)
                biggestCard(st)
                topKindCard(st)
                topPayeeCard(st)
            }
        }
    }

    private func spentCard(_ st: MoneyStats, _ prev: MoneyStats) -> some View {
        let t = trend(st)
        return ReportCard("Spent", sub: change(st, prev)) {
            ReportAmount(value: st.spent, size: 24, weight: .semibold)
        } visual: {
            ReportMiniBars(values: t.values, lit: t.lit)
        }
    }

    private func change(_ st: MoneyStats, _ prev: MoneyStats) -> String {
        if st.spent <= 0 { return prev.spent > 0 ? "Nothing yet, \(MoneyFmt.short(prev.spent)) \(span.before)" : "Nothing spent" }
        if prev.spent <= 0 { return "Nothing \(span.before)" }
        let p = (st.spent - prev.spent) / prev.spent * 100
        if abs(p) < 1 { return "Same as \(span.before)" }
        return String(format: "%@ %.0f%% %@ than %@", p > 0 ? "↑" : "↓", abs(p), p > 0 ? "more" : "less", span.before)
    }

    private func inCard(_ st: MoneyStats) -> some View {
        let n = st.ins.count
        return ReportCard("Money in", sub: n > 0 ? "\(n) payment\(n == 1 ? "" : "s") in" : "Nothing came in") {
            ReportAmount(value: st.earned, size: 24, weight: .semibold, ink: st.earned > 0 ? MoneyLook.inInk : Color.primary)
        } visual: {
            VStack(alignment: .leading, spacing: 6) {
                HStack {
                    Text("Out").font(.caption2).foregroundStyle(.secondary)
                    Spacer(minLength: 4)
                    Text("In").font(.caption2).foregroundStyle(.secondary)
                }
                FlowBar(out: st.spent, moneyIn: st.earned, color: MoneyLook.inInk, height: 8)
            }
        }
    }

    private func keptCard(_ st: MoneyStats) -> some View {
        let net = st.earned - st.spent
        let share = st.earned > 0 ? net / st.earned : 0
        let pct = Int((share * 100).rounded())
        let sub: String = st.earned > 0 ? "Of \(MoneyFmt.short(st.earned)) that came in" : "Nothing came in"
        return ReportCard(net >= 0 ? "Kept" : "Over", sub: sub) {
            ReportAmount(value: abs(net), size: 24, weight: .semibold)
        } visual: {
            HStack(spacing: 10) {
                ReportRing(value: st.earned > 0 ? abs(share) : 0, color: net >= 0 ? Color.primary : Skin.c(.red),
                           text: st.earned > 0 ? "\(abs(pct))%" : "–")
                    .frame(width: 40, height: 40)
                Text(net >= 0 ? "saved" : "past what came in").font(.caption).foregroundStyle(.secondary)
                    .lineLimit(2).minimumScaleFactor(0.8)
            }
        }
    }

    private func dayCard(_ st: MoneyStats, _ prev: MoneyStats) -> some View {
        let one = span == .day
        let usual: Double = one ? usualDay(st.start) : prev.perDay
        let now = st.perDay
        let top = max(now, usual, 1)
        let days = st.daysSoFar
        let sub: String = one ? "Over the 30 days before"
            : (usual > 0 ? "\(MoneyFmt.short(usual)) \(span.before)" : "Over \(days) day\(days == 1 ? "" : "s")")
        return ReportCard(one ? "A usual day" : "Average a day", sub: sub) {
            ReportAmount(value: one ? usual : now, size: 24, weight: .semibold)
        } visual: {
            VStack(alignment: .leading, spacing: 8) {
                compare(one ? "This day" : "Now", now / top, Color.primary)
                compare(one ? "Usual" : "Before", usual / top, Color.primary.opacity(0.35))
            }
        }
    }

    private func compare(_ name: String, _ v: Double, _ c: Color) -> some View {
        HStack(spacing: 8) {
            Text(name).font(.caption2).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.7)
                .frame(width: 48, alignment: .leading)
            SlimBar(value: v, color: c, height: 6)
        }
    }

    private func usualDay(_ s: Date) -> Double {
        let a = cal.date(byAdding: .day, value: -30, to: s) ?? s
        return MoneyStats(book: store.book, from: a, to: s).perDay
    }

    private func paymentsCard(_ st: MoneyStats) -> some View {
        let n = st.outs.count
        let avg = n > 0 ? st.spent / Double(n) : 0
        let w = wayParts(st)
        let words = w.prefix(3).map { "\($0.name) \($0.n)" }.joined(separator: " · ")
        return ReportCard("Payments", sub: "\(MoneyFmt.short(avg)) each on average") {
            Text("\(n)").font(.system(size: 24, weight: .semibold)).monospacedDigit().lineLimit(1)
        } visual: {
            VStack(alignment: .leading, spacing: 6) {
                Text(words).font(.caption2).foregroundStyle(.secondary).lineLimit(1)
                ReportSplit(parts: w.map { Double($0.n) })
            }
        }
    }

    @ViewBuilder private func biggestCard(_ st: MoneyStats) -> some View {
        if let big = st.outs.max(by: { $0.amount < $1.amount }) {
            let k = MoneyKind.of(big.category)
            let share = big.amount / max(st.spent, 1)
            let when = big.at.formatted(.dateTime.day().month(.abbreviated))
            Button {
                editing = MoneyEditTarget(id: big.id, entry: big, isNew: false)
            } label: {
                ReportCard("Biggest payment", sub: big.payee.isEmpty ? k.name : big.payee) {
                    ReportAmount(value: big.amount, size: 24, weight: .semibold)
                } visual: {
                    VStack(alignment: .leading, spacing: 6) {
                        Text("\(Int((share * 100).rounded()))% of spent · " + when)
                            .font(.caption2).foregroundStyle(.secondary).lineLimit(1)
                        SlimBar(value: share, color: Color.primary, height: 6)
                    }
                }
            }
            .buttonStyle(.plain)
        }
    }

    @ViewBuilder private func topKindCard(_ st: MoneyStats) -> some View {
        if let top = st.slices.first {
            let k = MoneyKind.of(top.id)
            let share = top.amount / max(st.spent, 1)
            ReportCard("Top kind", sub: MoneyFmt.rupees(top.amount)) {
                Text(k.name).font(.system(size: 24, weight: .semibold)).lineLimit(1).minimumScaleFactor(0.55)
            } visual: {
                HStack(spacing: 10) {
                    ReportRing(value: share, text: "\(Int((share * 100).rounded()))%").frame(width: 40, height: 40)
                    Text("of spent").font(.caption).foregroundStyle(.secondary).lineLimit(1)
                }
            }
        }
    }

    private func topPayeeCard(_ st: MoneyStats) -> some View {
        let top = payeeParts(st).first
        let share = (top?.total ?? 0) / max(st.spent, 1)
        let pct = Int((share * 100).rounded())
        let who: String = top.map { store.book.person($0.name) } ?? ""
        let sub: String = top.map { MoneyFmt.rupees($0.total) + " · \($0.n)×" } ?? "No payee names yet"
        return ReportCard("Top payee", sub: sub) {
            Text(top?.name ?? "–").font(.system(size: 24, weight: .semibold)).lineLimit(1).minimumScaleFactor(0.55)
        } visual: {
            VStack(alignment: .leading, spacing: 6) {
                Text(who.isEmpty ? "\(pct)% of spent" : "\(who) · \(pct)% of spent")
                    .font(.caption2).foregroundStyle(.secondary).lineLimit(1)
                SlimBar(value: share, color: Color.primary, height: 6)
            }
        }
    }

    private func trend(_ st: MoneyStats) -> (values: [Double], lit: Int?) {
        switch span {
        case .day:
            var v = Array(repeating: 0.0, count: 8)
            for e in st.outs {
                let h = cal.component(.hour, from: e.at)
                v[min(7, max(0, h / 3))] += e.amount
            }
            let lit: Int? = isNow ? min(7, cal.component(.hour, from: Date()) / 3) : nil
            return (v, lit)
        case .year:
            return monthly(st)
        default:
            if st.daily.count > 62 { return monthly(st) }
            return (st.daily, st.today)
        }
    }

    private func monthly(_ st: MoneyStats) -> (values: [Double], lit: Int?) {
        var out: [Double] = []
        var lit: Int?
        var a = MoneyMath.monthStart(st.start)
        let now = Date()
        while a < st.end && out.count < 240 {
            let b = cal.date(byAdding: .month, value: 1, to: a) ?? st.end
            if now >= a && now < b { lit = out.count }
            out.append(st.outs.filter { $0.at >= a && $0.at < b }.reduce(0) { $0 + $1.amount })
            a = b
        }
        return (out, lit)
    }

    private func budget(_ st: MoneyStats) -> some View {
        let used = st.spent / st.budget
        let pace = st.perDay * Double(st.daily.count)
        let left = max(0, st.daily.count - st.daysSoFar)
        return HStack(alignment: .center, spacing: 14) {
            VStack(alignment: .leading, spacing: 0) {
                Text("Budget").font(.subheadline).foregroundStyle(.secondary)
                ReportAmount(value: st.over ? st.spent - st.budget : st.budget - st.spent, size: 24, weight: .semibold)
                    .padding(.top, 6)
                Text(st.over ? "over the \(MoneyFmt.rupees(st.budget)) for the month" : "left of \(MoneyFmt.rupees(st.budget)) for the month")
                    .font(.footnote).foregroundStyle(st.over ? Skin.c(.red) : Color.secondary)
                    .fixedSize(horizontal: false, vertical: true)
                    .padding(.top, 2)
                if isNow {
                    Text(pace > st.budget ? "At this pace about \(MoneyFmt.short(pace)) by the end" : "On pace for about \(MoneyFmt.short(pace))")
                        .font(.footnote).foregroundStyle(pace > st.budget ? Skin.c(.red) : Color.secondary)
                        .fixedSize(horizontal: false, vertical: true)
                        .padding(.top, 8)
                    if left > 0 && !st.over {
                        Text("\(MoneyFmt.short((st.budget - st.spent) / Double(left))) a day keeps you in it")
                            .font(.footnote).foregroundStyle(.secondary)
                            .fixedSize(horizontal: false, vertical: true)
                            .padding(.top, 2)
                    }
                }
            }
            Spacer(minLength: 8)
            ReportRing(value: min(used, 1), color: st.over ? Skin.c(.red) : Color.primary,
                       text: "\(Int((used * 100).rounded()))%", line: 7, textSize: 15)
                .frame(width: 76, height: 76)
        }
        .padding(14)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MoneyLook.soft))
    }

    @ViewBuilder private func flowCard(_ st: MoneyStats) -> some View {
        if st.spent > 0 || st.earned > 0 {
            let f = MoneyFlow.points(st, hourly: span == .day)
            if f.points.count > 1 {
                ReportBlock("Earned vs spent", note: st.earned >= st.spent ? nil : "Spending ran past what came in") {
                    MoneyFlowChart(points: f.points, unit: f.unit)
                }
                .id("\(st.start.timeIntervalSince1970)-\(st.end.timeIntervalSince1970)")
            }
        }
    }

    private var overTitle: String {
        switch span {
        case .day: return "Seven days"
        case .month: return "Six months"
        default: return "Over time"
        }
    }

    @ViewBuilder private func overTime(_ st: MoneyStats) -> some View {
        let b = buckets(st)
        let lit: Int? = span == .month || span == .day ? b.count - 1 : b.firstIndex(where: { $0.now })
        if b.count > 1, b.contains(where: { $0.out > 0 || $0.inn > 0 }) {
            ReportBlock(overTitle, note: "Bars: spent. Line: came in") {
                ReportBars(values: b.map(\.out), labels: b.map(\.label), line: b.map(\.inn), lit: lit)
            }
        }
    }

    private func buckets(_ st: MoneyStats) -> [Bucket] {
        if span == .month {
            let months = (0..<6).compactMap { cal.date(byAdding: .month, value: $0 - 5, to: st.start) }
            return months.map { m in
                let x = MoneyStats(book: store.book, month: m)
                return Bucket(label: m.formatted(.dateTime.month(.abbreviated)), out: x.spent, inn: x.earned, now: false)
            }
        }
        if span == .day {
            let days = (0..<7).compactMap { cal.date(byAdding: .day, value: $0 - 6, to: st.start) }
            return days.map { d in
                let x = MoneyStats(book: store.book, from: d, to: cal.date(byAdding: .day, value: 1, to: d) ?? d)
                return Bucket(label: d.formatted(.dateTime.weekday(.narrow)), out: x.spent, inn: x.earned, now: false)
            }
        }
        let days = st.daily.count
        var unit = Calendar.Component.day, step = 1
        switch span {
        case .week: break
        case .year: unit = .month
        default:
            if days > 190 { unit = .month } else if days > 31 { step = 7 }
        }
        var out: [Bucket] = []
        var a = st.start, last: Date?
        let now = Date()
        while a < st.end && out.count < 400 {
            let b = min(cal.date(byAdding: unit, value: step, to: a) ?? st.end, st.end)
            let name: String
            if span == .week {
                name = a.formatted(.dateTime.weekday(.narrow))
            } else if unit == .month {
                name = a.formatted(.dateTime.month(.narrow))
            } else if step == 7 {
                name = last.map { cal.isDate($0, equalTo: a, toGranularity: .month) } == true ? "" : a.formatted(.dateTime.month(.abbreviated))
            } else {
                name = out.count % 5 == 0 ? a.formatted(.dateTime.day()) : ""
            }
            let o = st.outs.filter { $0.at >= a && $0.at < b }.reduce(0) { $0 + $1.amount }
            let i = st.ins.filter { $0.at >= a && $0.at < b }.reduce(0) { $0 + $1.amount }
            out.append(Bucket(label: name, out: o, inn: i, now: now >= a && now < b))
            last = a
            a = b
        }
        return out
    }

    private func days(_ st: MoneyStats) -> some View {
        let top = st.daily.enumerated().max { $0.element < $1.element }
        let note: String? = {
            if let p = pickedDay, st.daily.indices.contains(p), let d = cal.date(byAdding: .day, value: p, to: st.start) {
                return "\(d.formatted(.dateTime.weekday(.abbreviated).day().month(.abbreviated))): " + (st.daily[p] > 0 ? MoneyFmt.rupees(st.daily[p]) : "nothing")
            }
            return top.flatMap { t -> String? in
                guard t.element > 0, let d = cal.date(byAdding: .day, value: t.offset, to: st.start) else { return nil }
                return "Most on \(d.formatted(.dateTime.day().month(.abbreviated))): \(MoneyFmt.short(t.element))"
            }
        }()
        return ReportBlock("Day by day", note: note) {
            ReportDays(month: st.start, values: st.daily, picked: $pickedDay, today: st.today)
        }
    }

    private func bucketUse(_ st: MoneyStats) -> [String: Double] {
        var u: [String: Double] = [:]
        let b = store.book
        for e in st.outs {
            for p in e.pieces {
                let k = b.bucket(of: p.kind)
                if !k.isEmpty { u[k, default: 0] += p.amount }
            }
        }
        return u
    }

    @ViewBuilder private func bucketsCard(_ st: MoneyStats) -> some View {
        let use = bucketUse(st)
        let list = store.book.allBuckets.filter { (use[$0.id] ?? 0) > 0 }
        if list.count > 1 {
            ReportBlock("Buckets") {
                VStack(spacing: 0) {
                    ForEach(Array(list.enumerated()), id: \.element.id) { i, bk in
                        bucketRow(bk, use[bk.id] ?? 0, st.spent)
                        if i < list.count - 1 { Divider().padding(.leading, 48) }
                    }
                }
            }
        }
    }

    private func bucketRow(_ bk: MoneyBucket, _ used: Double, _ spent: Double) -> some View {
        let plan: Double = span == .month ? store.book.plan(bk.id) : 0
        let over = plan > 0 && used > plan
        let sub: String
        if plan > 0 {
            sub = over ? "\(MoneyFmt.short(used - plan)) over its \(MoneyFmt.short(plan)) plan" : "\(MoneyFmt.short(plan - used)) left of \(MoneyFmt.short(plan))"
        } else {
            sub = "\(Int((used / max(spent, 1) * 100).rounded()))% of what went out"
        }
        return HStack(spacing: 12) {
            bubble(bk.icon)
            VStack(alignment: .leading, spacing: 6) {
                HStack(alignment: .firstTextBaseline) {
                    Text(bk.name).font(.system(size: 16, weight: .medium)).lineLimit(1)
                    Spacer(minLength: 8)
                    ReportAmount(value: used)
                }
                SlimBar(value: plan > 0 ? min(used / plan, 1) : used / max(spent, 1), color: over ? Skin.c(.red) : Color.primary, height: 6)
                Text(sub).font(.footnote).foregroundStyle(over ? Skin.c(.red) : Color.secondary).lineLimit(1)
            }
        }
        .padding(.vertical, 8)
    }

    private func kinds(_ st: MoneyStats) -> some View {
        ReportBlock("Where it went", note: span == .month ? "Tap a kind to give it a monthly limit" : nil) {
            viewAll(periodFilter(st, type: 1))
        } content: {
            VStack(spacing: 0) {
                ForEach(Array(st.slices.enumerated()), id: \.element.id) { i, s in
                    kindRow(st, s)
                    if i < st.slices.count - 1 { Divider().padding(.leading, 48) }
                }
            }
        }
    }

    private func kindRow(_ st: MoneyStats, _ s: MoneySlice) -> some View {
        let k = MoneyKind.of(s.id)
        let n = st.outs.filter { e in e.pieces.contains { $0.kind == s.id } }.count
        let share = s.amount / max(st.spent, 1)
        let lim: Double = span == .month ? store.book.limits[s.id] ?? 0 : 0
        let over = lim > 0 && s.amount > lim
        return HStack(spacing: 12) {
            bubble(k.icon)
            VStack(alignment: .leading, spacing: 6) {
                HStack(alignment: .firstTextBaseline) {
                    Text(k.name).font(.system(size: 16, weight: .medium)).lineLimit(1)
                    Spacer(minLength: 8)
                    ReportAmount(value: s.amount)
                }
                SlimBar(value: lim > 0 ? min(s.amount / lim, 1) : share, color: over ? Skin.c(.red) : Color.primary, height: 6)
                Text(kindLine(n: n, share: share, amount: s.amount, limit: lim))
                    .font(.footnote).foregroundStyle(over ? Skin.c(.red) : Color.secondary).lineLimit(1)
            }
        }
        .padding(.vertical, 8)
        .contentShape(Rectangle())
        .onTapGesture {
            guard span == .month else { return }
            limitText = lim > 0 ? MoneyFmt.field(lim) : ""
            limitKind = s.id
        }
    }

    private func kindLine(n: Int, share: Double, amount: Double, limit: Double) -> String {
        let count = "\(n) payment\(n == 1 ? "" : "s")"
        guard limit > 0 else { return count + " · \(Int((share * 100).rounded()))%" }
        if amount > limit { return count + " · \(MoneyFmt.short(amount - limit)) over its \(MoneyFmt.short(limit)) limit" }
        return count + " · \(MoneyFmt.short(limit - amount)) left of \(MoneyFmt.short(limit))"
    }

    private func payeeParts(_ st: MoneyStats) -> [Part] {
        let out = st.outs.filter { !$0.payee.isEmpty }
        let groups = Dictionary(grouping: out) { BankSMS.clean($0.payee).lowercased() }
        return groups.map { k, es in Part(id: k, name: es[0].payee, total: es.reduce(0) { $0 + $1.amount }, n: es.count) }
            .sorted { $0.total != $1.total ? $0.total > $1.total : $0.id < $1.id }
    }

    @ViewBuilder private func payees(_ st: MoneyStats) -> some View {
        let top = Array(payeeParts(st).prefix(5))
        if !top.isEmpty {
            ReportBlock("Most paid") {
                if !store.book.people.isEmpty {
                    NavigationLink { MoneyPeople() } label: { linkFace("People") }
                        .buttonStyle(.plain)
                }
            } content: {
                VStack(spacing: 0) {
                    ForEach(Array(top.enumerated()), id: \.element.id) { i, p in
                        payeeRow(i, p, st.spent)
                        if i < top.count - 1 { Divider().padding(.leading, 48) }
                    }
                }
            }
        }
    }

    private func payeeRow(_ i: Int, _ p: Part, _ spent: Double) -> some View {
        let who = store.book.person(p.name)
        let share = Int((p.total / max(spent, 1) * 100).rounded())
        let lead: String = who.isEmpty ? "" : who + " · "
        let sub: String = lead + "\(p.n) payment\(p.n == 1 ? "" : "s") · \(share)%"
        return HStack(spacing: 12) {
            Text("\(i + 1)").font(.system(size: 14, weight: .medium)).monospacedDigit().foregroundStyle(.secondary)
                .frame(width: 36, height: 36).background(Circle().fill(Paper.page))
            VStack(alignment: .leading, spacing: 2) {
                Text(p.name).font(.system(size: 16, weight: .medium)).lineLimit(1)
                Text(sub).font(.footnote).foregroundStyle(.secondary).lineLimit(1)
            }
            Spacer(minLength: 8)
            ReportAmount(value: p.total)
        }
        .padding(.vertical, 8)
    }

    private func wayParts(_ st: MoneyStats) -> [Part] {
        Dictionary(grouping: st.outs, by: \.way)
            .map { Part(id: $0.key, name: MoneyWay.name($0.key), total: $0.value.reduce(0) { $0 + $1.amount }, n: $0.value.count) }
            .sorted { $0.total != $1.total ? $0.total > $1.total : $0.id < $1.id }
    }

    private func ways(_ st: MoneyStats) -> some View {
        let parts = wayParts(st)
        let whole = max(st.spent, 1)
        return ReportBlock("How you paid") {
            VStack(alignment: .leading, spacing: 12) {
                ReportSplit(parts: parts.map(\.total), height: 10)
                VStack(spacing: 0) {
                    ForEach(Array(parts.enumerated()), id: \.element.id) { i, w in
                        HStack(spacing: 10) {
                            Circle().fill(Color.primary.opacity(ReportSplit.shade(i))).frame(width: 9, height: 9)
                            Image(systemName: MoneyWay.icon(w.id)).font(.system(size: 13, weight: .medium)).foregroundStyle(.secondary)
                                .frame(width: 20)
                            Text(w.name).font(.system(size: 16, weight: .medium)).lineLimit(1)
                            Text("\(w.n)×").font(.footnote).foregroundStyle(.secondary)
                            Spacer(minLength: 8)
                            Text("\(Int((w.total / whole * 100).rounded()))%").font(.footnote).foregroundStyle(.secondary).monospacedDigit()
                            ReportAmount(value: w.total)
                        }
                        .padding(.vertical, 9)
                        if i < parts.count - 1 { Divider() }
                    }
                }
            }
        }
    }

    @ViewBuilder private func weekdays(_ st: MoneyStats) -> some View {
        let order = (0..<7).map { (cal.firstWeekday - 1 + $0) % 7 + 1 }
        let sums = order.map { wd in st.outs.filter { cal.component(.weekday, from: $0.at) == wd }.reduce(0) { $0 + $1.amount } }
        if span != .week && span != .day, let top = sums.indices.max(by: { sums[$0] < sums[$1] }), sums[top] > 0 {
            let names = cal.shortWeekdaySymbols
            ReportBlock("By weekday", note: "Most on \(cal.weekdaySymbols[order[top] - 1])s") {
                ReportBars(values: sums, labels: order.map { String(names[$0 - 1].prefix(2)) }, lit: top)
            }
        }
    }

    private struct Repeat: Identifiable {
        let id: String
        let name: String
        let amount: Double
        let next: Date
        let kind: String
    }

    private var repeats: [Repeat] {
        let since = cal.date(byAdding: .month, value: -6, to: Date()) ?? Date()
        let out = store.book.entries.filter { !$0.income && !$0.payee.isEmpty && $0.at >= since && !MoneyKind.moved($0.category) }
        return Dictionary(grouping: out) { BankSMS.clean($0.payee).lowercased() }.compactMap { k, es -> Repeat? in
            let amounts = es.map(\.amount).sorted()
            let mid = amounts[amounts.count / 2]
            let steady = es.filter { abs($0.amount - mid) <= mid * 0.15 }
            let months = Set(steady.map { cal.dateComponents([.year, .month], from: $0.at) })
            guard months.count >= 3, steady.count <= months.count + 2, let last = steady.map(\.at).max(),
                  let next = cal.date(byAdding: .month, value: 1, to: last) else { return nil }
            return Repeat(id: k, name: es[0].payee, amount: mid, next: next, kind: es[0].category)
        }
        .sorted { $0.amount != $1.amount ? $0.amount > $1.amount : $0.id < $1.id }
    }

    @ViewBuilder private var repeatsCard: some View {
        let list = Array(repeats.prefix(6))
        if !list.isEmpty {
            let total = list.reduce(0) { $0 + $1.amount }
            ReportBlock("Repeats", note: "About \(MoneyFmt.short(total)) a month, from the last six months") {
                VStack(spacing: 0) {
                    ForEach(Array(list.enumerated()), id: \.element.id) { i, r in
                        row(MoneyKind.of(r.kind).icon, r.name,
                            sub: (r.next < Date() ? "Was due around " : "Next around ") + r.next.formatted(.dateTime.day().month(.abbreviated)),
                            value: r.amount)
                        if i < list.count - 1 { Divider().padding(.leading, 48) }
                    }
                }
            }
        }
    }

    private func summary(_ st: MoneyStats, _ title: String) -> String {
        var lines = ["Money, " + title, "Spent " + MoneyFmt.rupees(st.spent) + " · Came in " + MoneyFmt.rupees(st.earned)]
        for x in st.slices.prefix(8) { lines.append(MoneyKind.of(x.id).name + ": " + MoneyFmt.rupees(x.amount)) }
        return lines.joined(separator: "\n")
    }

    @ViewBuilder private func biggest(_ st: MoneyStats) -> some View {
        let top = Array(st.outs.sorted { $0.amount > $1.amount }.prefix(5))
        if top.count > 1 {
            ReportBlock("Biggest payments") {
                viewAll(periodFilter(st, type: 1, sort: 2))
            } content: {
                VStack(spacing: 0) {
                    ForEach(Array(top.enumerated()), id: \.element.id) { i, e in
                        Button {
                            editing = MoneyEditTarget(id: e.id, entry: e, isNew: false)
                        } label: {
                            entryRow(e)
                        }
                        .buttonStyle(.plain)
                        if i < top.count - 1 { Divider().padding(.leading, 48) }
                    }
                }
            }
        }
    }

    private func entryRow(_ e: MoneyEntry) -> some View {
        let k = MoneyKind.of(e.category)
        let sub = e.at.formatted(.dateTime.day().month(.abbreviated)) + (e.parts.isEmpty ? "" : " · \(e.parts.count) details")
        return row(k.icon, e.payee.isEmpty ? k.name : e.payee, sub: sub, value: e.amount)
    }

    private enum Source: Int {
        case income, people, savings, refunds, other
        var name: String { ["Income", "From people", "Savings", "Refunds", "Other"][rawValue] }
        var icon: String { ["briefcase", "person.2", "banknote", "arrow.uturn.backward", "square.grid.2x2"][rawValue] }
    }

    private struct Giver: Identifiable {
        let id: String
        let person: Bool
        var total = 0.0
        var n = 0
        var kinds = Set<String>()
    }

    private struct SourceGroup: Identifiable {
        let source: Source
        let total: Double
        let list: [Giver]
        var id: Int { source.rawValue }
    }

    private func source(_ e: MoneyEntry) -> (Source, String, Bool) {
        let who = store.book.person(e.payee)
        let payee = e.payee.isEmpty ? MoneyKind.of(e.category).name : e.payee
        if MoneyKind.of(e.category).name.lowercased() == "savings" { return (.savings, payee, false) }
        if !who.isEmpty && !["me", "company"].contains(who.lowercased()) { return (.people, who, true) }
        switch e.category {
        case "people": return (.people, payee, false)
        case "refund": return (.refunds, payee, false)
        case "other": return (.other, payee, false)
        default: return (.income, payee, false)
        }
    }

    private func sourceGroups(_ st: MoneyStats) -> [SourceGroup] {
        var all: [Source: [String: Giver]] = [:]
        for e in st.ins {
            let (s, id, person) = source(e)
            var g = all[s]?[id] ?? Giver(id: id, person: person)
            g.total += e.amount
            g.n += 1
            g.kinds.insert(MoneyKind.of(e.category).name)
            all[s, default: [:]][id] = g
        }
        var out: [SourceGroup] = []
        for (s, givers) in all {
            let list = givers.values.sorted { $0.total != $1.total ? $0.total > $1.total : $0.id < $1.id }
            out.append(SourceGroup(source: s, total: list.reduce(0) { $0 + $1.total }, list: list))
        }
        return out.sorted { $0.total != $1.total ? $0.total > $1.total : $0.id < $1.id }
    }

    private func cameIn(_ st: MoneyStats) -> some View {
        let groups = sourceGroups(st)
        return ReportBlock("Where it came from") {
            viewAll(periodFilter(st, type: 2))
        } content: {
            VStack(alignment: .leading, spacing: 16) {
                if groups.count > 1 { ReportSplit(parts: groups.map(\.total), height: 10) }
                ForEach(Array(groups.enumerated()), id: \.element.id) { i, g in
                    sourceGroup(i, g, st.earned)
                }
            }
        }
    }

    private func sourceGroup(_ i: Int, _ g: SourceGroup, _ earned: Double) -> some View {
        let pct = Int((g.total / max(earned, 1) * 100).rounded())
        let shown = Array(g.list.prefix(5))
        let rest = g.list.count - shown.count
        return VStack(alignment: .leading, spacing: 0) {
            HStack(spacing: 8) {
                Pill().fill(Color.primary.opacity(ReportSplit.shade(i))).frame(width: 14, height: 8)
                Text(g.source.name).font(.system(size: 15, weight: .semibold)).lineLimit(1)
                Text("\(pct)%").font(.subheadline).foregroundStyle(.secondary).monospacedDigit()
                Spacer(minLength: 8)
                ReportAmount(value: g.total, sign: "+", ink: MoneyLook.inInk)
            }
            .padding(.bottom, 2)
            ForEach(shown) { x in
                if x.person {
                    NavigationLink { MoneyAll.person(x.id) } label: { giverRow(g.source, x) }
                        .buttonStyle(.plain)
                } else {
                    giverRow(g.source, x)
                }
            }
            if rest > 0 {
                Text("and \(rest) more").font(.footnote).foregroundStyle(.secondary).padding(.leading, 48)
            }
        }
    }

    private func giverRow(_ s: Source, _ x: Giver) -> some View {
        let count = "\(x.n) payment\(x.n == 1 ? "" : "s")"
        let kinds: String = x.kinds.sorted().joined(separator: ", ")
        let sub: String = s == .income ? kinds + " · " + count : count
        return row(x.person ? "person" : s.icon, x.id, sub: sub, value: x.total, sign: "+", ink: MoneyLook.inInk, chevron: x.person)
    }

    @ViewBuilder private var accounts: some View {
        let list = store.book.balances.values.sorted { $0.at > $1.at }
        if !list.isEmpty {
            ReportBlock("Accounts and cards", note: "As your bank last said") {
                VStack(spacing: 0) {
                    ForEach(Array(list.enumerated()), id: \.offset) { i, b in
                        let name = [b.bank, b.account.isEmpty ? "" : "•• " + b.account].filter { !$0.isEmpty }.joined(separator: " ")
                        row(b.limit ? "creditcard" : "building.columns", name.isEmpty ? "Account" : name,
                            sub: (b.limit ? "Limit left, " : "Balance, ") + b.at.formatted(.relative(presentation: .named)),
                            value: b.amount)
                        if i < list.count - 1 { Divider().padding(.leading, 48) }
                    }
                }
            }
        }
    }

    @ViewBuilder private var coming: some View {
        let start = cal.startOfDay(for: Date())
        let list = store.book.dues.filter { ($0.on ?? $0.said) >= start }.sorted { ($0.on ?? $0.said) < ($1.on ?? $1.said) }
        if !list.isEmpty {
            ReportBlock("Coming up", note: "From your bank's reminders") {
                VStack(spacing: 0) {
                    ForEach(Array(list.enumerated()), id: \.element.id) { i, d in
                        row("calendar.badge.clock", d.payee.isEmpty ? "A payment" : d.payee,
                            sub: d.on.map { $0.formatted(.dateTime.weekday(.abbreviated).day().month(.abbreviated)) } ?? "Soon",
                            value: d.amount)
                        if i < list.count - 1 { Divider().padding(.leading, 48) }
                    }
                }
            }
        }
    }

    @ViewBuilder private var needsLook: some View {
        let list = store.book.entries.filter { $0.check || ($0.category == "other" && $0.parts.isEmpty) }.sorted { $0.at > $1.at }
        if !list.isEmpty {
            let shown = Array(list.prefix(8))
            ReportBlock("Needs a look", note: "Hard-to-read bank messages, and payments with no kind yet. Tap one to sort it") {
                viewAll(lookFilter)
            } content: {
                VStack(spacing: 0) {
                    ForEach(Array(shown.enumerated()), id: \.element.id) { i, e in
                        Button {
                            editing = MoneyEditTarget(id: e.id, entry: e, isNew: false)
                        } label: {
                            lookRow(e)
                        }
                        .buttonStyle(.plain)
                        if i < shown.count - 1 { Divider().padding(.leading, 48) }
                    }
                }
            }
        }
    }

    private func lookRow(_ e: MoneyEntry) -> some View {
        let name: String = e.payee.isEmpty ? (e.income ? "Money in" : "Money out") : e.payee
        let why: String = e.check ? " · Not sure of this read" : " · No kind yet"
        let sub: String = e.at.formatted(.dateTime.day().month(.abbreviated)) + why
        let ink: Color = e.income ? MoneyLook.inInk : Color.primary
        return row(e.check ? "questionmark" : "tag", name, sub: sub, value: e.amount, sign: e.income ? "+" : "", ink: ink, chevron: true)
    }

    private func emptyNote(_ title: String) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text("Nothing here yet").font(.system(size: 17, weight: .semibold))
            Text("No payments for \(title). Payments from your bank's SMS, a CSV, and the ones you add show up here.")
                .font(.subheadline).foregroundStyle(.secondary)
                .fixedSize(horizontal: false, vertical: true)
        }
        .padding(16)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MoneyLook.soft))
    }

    private func row(_ icon: String, _ title: String, sub: String = "", value: Double, sign: String = "",
                     ink: Color = .primary, chevron: Bool = false) -> some View {
        HStack(spacing: 12) {
            bubble(icon)
            VStack(alignment: .leading, spacing: 2) {
                Text(title).font(.system(size: 16, weight: .medium)).lineLimit(1)
                if !sub.isEmpty { Text(sub).font(.footnote).foregroundStyle(.secondary).lineLimit(1) }
            }
            Spacer(minLength: 8)
            ReportAmount(value: value, sign: sign, ink: ink)
            if chevron {
                Image(systemName: "chevron.right").font(.caption.weight(.semibold)).foregroundStyle(.tertiary)
            }
        }
        .padding(.vertical, 8)
        .contentShape(Rectangle())
    }

    private func bubble(_ icon: String) -> some View {
        Image(systemName: icon).font(.system(size: 14, weight: .medium)).foregroundStyle(Color.primary)
            .frame(width: 36, height: 36)
            .background(Circle().fill(Paper.page))
    }

    private func viewAll(_ f: MoneyFilter) -> some View {
        NavigationLink { MoneyAll(filter: f) } label: { linkFace("View all") }
            .buttonStyle(.plain)
    }

    private func linkFace(_ t: String) -> some View {
        HStack(spacing: 4) {
            Text(t)
            Image(systemName: "arrow.up.right").font(.caption.weight(.semibold))
        }
        .font(.subheadline.weight(.medium))
        .foregroundStyle(Color.primary)
        .contentShape(Rectangle())
    }

    private func periodFilter(_ st: MoneyStats, type: Int, sort: Int = 0) -> MoneyFilter {
        var f = MoneyFilter()
        f.type = type
        f.span = 5
        f.from = st.start
        f.to = cal.date(byAdding: .day, value: -1, to: st.end) ?? st.start
        f.moved = false
        f.sort = sort
        return f
    }

    private var lookFilter: MoneyFilter {
        var f = MoneyFilter()
        f.unmapped = true
        return f
    }
}

private struct ReportAmount: View {
    let value: Double
    var size: CGFloat = 16
    var weight: Font.Weight = .medium
    var sign = ""
    var ink: Color = .primary

    var body: some View {
        let parts = MoneyFmt.rupees(value).split(separator: ".", maxSplits: 1).map(String.init)
        HStack(alignment: .firstTextBaseline, spacing: 0) {
            Text(sign + (parts.first ?? "")).foregroundStyle(ink)
            if parts.count > 1 { Text("." + parts[1]).foregroundStyle(.secondary) }
        }
        .font(.system(size: size, weight: weight))
        .monospacedDigit()
        .lineLimit(1)
        .minimumScaleFactor(0.5)
    }
}

private struct ReportCard<Value: View, Visual: View>: View {
    let label: String
    let sub: String
    let value: Value
    let visual: Visual

    init(_ label: String, sub: String = "", @ViewBuilder value: () -> Value, @ViewBuilder visual: () -> Visual) {
        self.label = label
        self.sub = sub
        self.value = value()
        self.visual = visual()
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Text(label).font(.subheadline).foregroundStyle(.secondary).lineLimit(1)
            value.padding(.top, 6)
            if !sub.isEmpty {
                Text(sub).font(.footnote).foregroundStyle(.secondary).lineLimit(2).minimumScaleFactor(0.85)
                    .fixedSize(horizontal: false, vertical: true)
                    .padding(.top, 3)
            }
            Spacer(minLength: 8)
            visual.frame(maxWidth: .infinity, minHeight: 40, maxHeight: 40, alignment: .bottomLeading)
        }
        .padding(14)
        .frame(maxWidth: .infinity, minHeight: 172, maxHeight: 172, alignment: .topLeading)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MoneyLook.soft))
        .contentShape(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous))
        .accessibilityElement(children: .combine)
    }
}

private struct ReportBlock<Trailing: View, Content: View>: View {
    let title: String
    let note: String?
    let trailing: Trailing
    let content: Content

    init(_ title: String, note: String? = nil, @ViewBuilder trailing: () -> Trailing, @ViewBuilder content: () -> Content) {
        self.title = title
        self.note = note
        self.trailing = trailing()
        self.content = content()
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            VStack(alignment: .leading, spacing: 3) {
                HStack(alignment: .firstTextBaseline, spacing: 8) {
                    Text(title).font(.system(size: 17, weight: .semibold)).lineLimit(1)
                        .accessibilityAddTraits(.isHeader)
                    Spacer(minLength: 8)
                    trailing
                }
                if let note, !note.isEmpty {
                    Text(note).font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                }
            }
            content
        }
        .padding(16)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MoneyLook.soft))
    }
}

extension ReportBlock where Trailing == EmptyView {
    init(_ title: String, note: String? = nil, @ViewBuilder content: () -> Content) {
        self.init(title, note: note, trailing: { EmptyView() }, content: content)
    }
}

private struct ReportRing: View {
    let value: Double
    var color: Color = .primary
    var text = ""
    var line: CGFloat = 5
    var textSize: CGFloat = 10

    var body: some View {
        let v = value.isFinite ? min(max(value, 0), 1) : 0
        ZStack {
            Circle().stroke(Color.primary.opacity(0.1), lineWidth: line)
            Circle().trim(from: 0, to: CGFloat(v))
                .stroke(color, style: StrokeStyle(lineWidth: line, lineCap: .round))
                .rotationEffect(.degrees(-90))
            if !text.isEmpty {
                Text(text).font(.system(size: textSize, weight: .semibold)).monospacedDigit()
                    .lineLimit(1).minimumScaleFactor(0.6)
                    .padding(line + 2)
            }
        }
        .padding(line / 2)
        .animation(.easeOut(duration: 0.4), value: v)
        .accessibilityHidden(true)
    }
}

private struct ReportSplit: View {
    let parts: [Double]
    var height: CGFloat = 8

    static func shade(_ i: Int) -> Double {
        let s: [Double] = [0.85, 0.55, 0.35, 0.2, 0.1]
        return s[min(max(i, 0), s.count - 1)]
    }

    var body: some View {
        GeometryReader { g in
            let total = parts.reduce(0, +)
            let gap: CGFloat = 3
            let room = max(0, g.size.width - gap * CGFloat(max(parts.count - 1, 0)))
            HStack(spacing: gap) {
                if total > 0 {
                    ForEach(parts.indices, id: \.self) { i in
                        Pill().fill(Color.primary.opacity(ReportSplit.shade(i)))
                            .frame(width: max(3, room * CGFloat(parts[i] / total)))
                    }
                } else {
                    Pill().fill(Color.primary.opacity(0.08))
                }
            }
        }
        .frame(height: height)
        .accessibilityHidden(true)
    }
}

private struct ReportMiniBars: View {
    let values: [Double]
    var lit: Int? = nil

    var body: some View {
        GeometryReader { g in
            let top = max(values.max() ?? 0, 0.0001)
            let n = max(values.count, 1)
            let slot = g.size.width / CGFloat(n)
            let want: CGFloat = n > 16 ? 2 : 4
            let gap = min(want, slot * 0.4)
            let w = max(0.5, slot - gap)
            HStack(alignment: .bottom, spacing: gap) {
                ForEach(values.indices, id: \.self) { i in
                    RoundedRectangle(cornerRadius: min(3, w / 2), style: .continuous)
                        .fill(shade(i))
                        .frame(width: w, height: values[i] > 0 ? max(3, g.size.height * CGFloat(values[i] / top)) : 2)
                }
            }
            .frame(width: g.size.width, height: g.size.height, alignment: .bottomLeading)
        }
        .accessibilityHidden(true)
    }

    private func shade(_ i: Int) -> Color {
        if values[i] <= 0 { return Color.primary.opacity(0.1) }
        guard let lit else { return Color.primary.opacity(0.75) }
        return i == lit ? Color.primary : Color.primary.opacity(0.3)
    }
}

private struct ReportBars: View {
    let values: [Double]
    var labels: [String] = []
    var line: [Double] = []
    var lit: Int? = nil
    var height: CGFloat = 110

    var body: some View {
        VStack(spacing: 6) {
            GeometryReader { g in
                let top = max((values + line).max() ?? 0, 1)
                let n = max(values.count, 1)
                let slot = g.size.width / CGFloat(n)
                let bw = min(22, slot * 0.6)
                ZStack(alignment: .bottomLeading) {
                    ForEach(values.indices, id: \.self) { i in
                        RoundedRectangle(cornerRadius: min(6, bw / 2), style: .continuous)
                            .fill(fill(i))
                            .frame(width: bw, height: values[i] > 0 ? max(4, g.size.height * CGFloat(values[i] / top)) : 3)
                            .offset(x: slot * (CGFloat(i) + 0.5) - bw / 2)
                    }
                    if line.count == values.count, line.contains(where: { $0 > 0 }) {
                        Path { p in
                            for i in line.indices {
                                let q = CGPoint(x: slot * (CGFloat(i) + 0.5), y: g.size.height * (1 - CGFloat(line[i] / top)))
                                if i == 0 { p.move(to: q) } else { p.addLine(to: q) }
                            }
                        }
                        .stroke(MoneyLook.inInk, style: StrokeStyle(lineWidth: 2, lineCap: .round, lineJoin: .round))
                    }
                }
                .frame(width: g.size.width, height: g.size.height, alignment: .bottomLeading)
            }
            .frame(height: height)
            if !labels.isEmpty { names }
        }
        .accessibilityHidden(true)
    }

    private var names: some View {
        HStack(spacing: 0) {
            ForEach(labels.indices, id: \.self) { i in
                Text(labels[i]).font(.system(size: 11, weight: i == lit ? .semibold : .regular))
                    .foregroundStyle(i == lit ? Color.primary : Color.secondary)
                    .lineLimit(1).minimumScaleFactor(0.7)
                    .frame(maxWidth: .infinity)
            }
        }
    }

    private func fill(_ i: Int) -> Color {
        guard values[i] > 0 else { return Color.primary.opacity(0.07) }
        return i == lit ? Color.primary : Color.primary.opacity(0.25)
    }
}

private struct ReportDays: View {
    let month: Date
    let values: [Double]
    @Binding var picked: Int?
    var today: Int?

    var body: some View {
        let cal = Calendar.current
        let first = cal.date(from: cal.dateComponents([.year, .month], from: month)) ?? month
        let lead = (cal.component(.weekday, from: first) + 5) % 7
        let top = values.max() ?? 0
        VStack(spacing: 6) {
            HStack(spacing: 5) {
                ForEach(Array("MTWTFSS".enumerated()), id: \.offset) { _, c in
                    Text(String(c)).font(.caption2).foregroundStyle(.secondary).frame(maxWidth: .infinity)
                }
            }
            .accessibilityHidden(true)
            LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 5), count: 7), spacing: 5) {
                ForEach(0..<(lead + values.count), id: \.self) { i in
                    if i < lead {
                        Color.clear.aspectRatio(1, contentMode: .fit)
                    } else {
                        cell(i - lead, top)
                    }
                }
            }
        }
    }

    private func cell(_ d: Int, _ top: Double) -> some View {
        let v = values[d]
        let f = top > 0 ? v / top : 0
        let step = v <= 0 ? 0 : f > 0.6 ? 3 : f > 0.25 ? 2 : 1
        let future = today.map { d > $0 } ?? false
        let on = picked == d
        let isToday = d == today
        let shades: [Double] = [0, 0.16, 0.4, 0.85]
        let back: Color = on ? Color.primary : (v > 0 ? Color.primary.opacity(shades[step]) : Color.primary.opacity(future ? 0.025 : 0.06))
        let ink: Color = on || step == 3 ? Color(uiColor: .systemBackground) : (v > 0 || isToday ? Color.primary : Color.secondary)
        return Button {
            picked = on ? nil : d
            Haptic.tap()
        } label: {
            ZStack(alignment: .bottom) {
                RoundedRectangle(cornerRadius: Skin.r(8), style: .continuous).fill(back)
                Text("\(d + 1)").font(.system(size: 11, weight: isToday ? .semibold : .regular)).monospacedDigit()
                    .foregroundStyle(ink)
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                if isToday {
                    Circle().fill(ink).frame(width: 3, height: 3).padding(.bottom, 4)
                }
            }
            .aspectRatio(1, contentMode: .fit)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .disabled(future)
        .opacity(future ? 0.6 : 1)
        .accessibilityLabel("\(d + 1): " + (v > 0 ? MoneyFmt.rupees(v) : "nothing"))
        .accessibilityAddTraits(on ? .isSelected : [])
    }
}
