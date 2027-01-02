import SwiftUI

struct V2Money: View {
    @ObservedObject private var store = MoneyStore.shared
    @ObservedObject private var link = MooLink.shared
    @Environment(\.scenePhase) private var phase
    @State private var month = MoneyMath.monthStart(Date())
    @State private var page: Page?
    @State private var editing: MoneyEditTarget?
    @State private var bucketOpen: BucketOpen?
    @State private var gone: MoneyEntry?
    @State private var swiped: String?
    @State private var askBudget = false
    @State private var budgetOpen = false
    @State private var budgetText = ""
    @State private var syncing = false

    private enum Page: Hashable {
        case all, look, report, came, people, cats, savings, bank, markets
        case person(String)
        case bucket(String)
    }

    var body: some View {
        sheets
            .safeAreaInset(edge: .bottom, spacing: 0) {
                if let g = gone { undoBar(g) }
            }
            .animation(.easeOut(duration: 0.2), value: gone?.id)
            .task(id: gone?.id) {
                guard gone != nil else { return }
                try? await Task.sleep(nanoseconds: 6_000_000_000)
                if !Task.isCancelled { gone = nil }
            }
            .onAppear {
                store.reload()
                TabState.shared.moneyOpened = page != nil
                Task { await MoneySync.run() }
            }
            .onChange(of: phase) { _, p in if p == .active { store.reload() } }
            .onChange(of: page) { _, p in TabState.shared.moneyOpened = p != nil }
    }

    private var sheets: some View {
        screen
            .toolbar(.hidden, for: .navigationBar)
            .navigationDestination(item: $page) { p in opened(p).environment(\.topKind, .opened) }
            .modifier(V2MoneyDoor(open: { page = .markets }))
            .sheet(item: $editing) { t in
                MoneyEditor(target: t) { e in delete(e) }
            }
            .sheet(item: $bucketOpen) { b in
                MoneyBucketSheet(bucket: b.isNew ? nil : b.bucket).presentationDetents([.medium, .large])
            }
            .sheet(isPresented: $budgetOpen) {
                LiveBudget(now: store.book.budget, spent: MoneyMonthSplit(stats: MoneyStats(book: store.book, month: MoneyMath.monthStart(Date())), book: store.book).spent,
                           save: { store.setBudget($0) }, type: typeBudget)
            }
            .alert("Monthly budget", isPresented: $askBudget) {
                TextField("Amount in ₹", text: $budgetText).keyboardType(.numberPad)
                Button("Save") { store.setBudget(MoneyFmt.parse(budgetText) ?? 0) }
                if store.book.budget > 0 { Button("Remove the budget", role: .destructive) { store.setBudget(0) } }
                Button("Cancel", role: .cancel) {}
            } message: {
                Text("What you mean to spend in a month (the Spent bucket).")
            }
    }

    @ViewBuilder private func opened(_ p: Page) -> some View {
        switch p {
        case .all: MoneyAll()
        case .look: MoneyAll(filter: V2MoneyList.unmapped)
        case .report: MoneyReport(month: month)
        case .came: MoneyAll(filter: V2MoneyList.month(month, type: 2), title: "Money in")
        case .people: MoneyPeople()
        case .cats: MoneyCats()
        case .savings: MoneySavings()
        case .bank: MoneyTool(bankOnly: true)
        case .markets: MarketsHome()
        case .person(let who): MoneyAll.person(who)
        case .bucket(let id): V2MoneyBucketPage(id: id, month: month)
        }
    }

    private var screen: some View {
        let sp = MoneyMonthSplit(stats: MoneyStats(book: store.book, month: month), book: store.book)
        return V2TabPage("money", "Money", refresh: { await pull() }) {
            topButtons
        } banner: {
            banner(sp)
        } content: {
            look
            days
            recent
            buckets(sp)
            people
            more
        }
    }

    @ViewBuilder private var topButtons: some View {
        V2TopButton("magnifyingglass", "Search payments") { page = .all }
        Menu {
            Button { new(income: false) } label: { Label("Expense", systemImage: "arrow.up.right") }
            Button { new(income: true) } label: { Label("Money in", systemImage: "arrow.down.left") }
        } label: {
            V2TopButton.face("plus", main: true)
        }
        .accessibilityLabel("Add")
    }

    private func banner(_ sp: MoneyMonthSplit) -> some View {
        let plan: Double = store.book.budget
        return VStack(alignment: .leading, spacing: 0) {
            VStack(alignment: .leading, spacing: 0) {
                HStack(spacing: 6) {
                    HStack(alignment: .firstTextBaseline, spacing: 7) {
                        Text(MoneyFmt.rupees(sp.spent.rounded())).font(.system(size: 34, weight: .semibold)).kerning(-0.8).monospacedDigit()
                            .contentTransition(.numericText())
                        Text("spent").font(.system(size: 17, weight: .medium)).opacity(0.9)
                    }
                    .lineLimit(1).minimumScaleFactor(0.6)
                    Spacer(minLength: 4)
                    months
                }
                if plan > 0 { V2Meter(sp.spent / plan, on: .white, off: .white.opacity(0.3), height: 5).padding(.top, 8) }
                Button { V2.haptic(); page = .report } label: {
                    HStack(spacing: 6) {
                        Text(heroNote(sp.spent, plan)).font(.system(size: 16)).lineLimit(1).minimumScaleFactor(0.8)
                        Spacer(minLength: 8)
                        Text("Report").font(.system(size: 16, weight: .semibold))
                        Image(systemName: "chevron.right").font(.system(size: 13, weight: .semibold))
                    }
                    .frame(minHeight: 44)
                    .contentShape(Rectangle())
                }
                .buttonStyle(PressStyle())
            }
            .modifier(V2MoneyFlick { n in shift(n) })
            MktStrip { page = .markets }
        }
        .padding(.horizontal, V2.side)
        .padding(.top, 2)
        .padding(.bottom, 14)
    }

    private var months: some View {
        HStack(spacing: 0) {
            arrow("chevron.left", "The month before", off: false) { shift(-1) }
            Text(month.formatted(.dateTime.month(.abbreviated))).font(.system(size: 16, weight: .semibold))
            arrow("chevron.right", "The month after", off: isThisMonth) { shift(1) }
        }
        .fixedSize()
        .padding(.trailing, -14)
    }

    private func arrow(_ icon: String, _ label: String, off: Bool, _ go: @escaping () -> Void) -> some View {
        Button(action: go) {
            Image(systemName: icon).font(.system(size: 16, weight: .semibold)).foregroundStyle(Color.white)
                .opacity(off ? 0.35 : 1)
                .frame(width: 44, height: 44)
                .contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
        .disabled(off)
        .accessibilityLabel(label)
    }

    private func heroNote(_ spent: Double, _ plan: Double) -> String {
        guard plan > 0 else { return compareLine(spent) }
        let whole: String = MoneyFmt.rupees(plan.rounded())
        let apart: String = MoneyFmt.rupees(abs(plan - spent).rounded())
        if spent > plan { return apart + " over " + whole }
        return isThisMonth ? apart + " left of " + whole : apart + " under " + whole
    }

    private func compareLine(_ spent: Double) -> String {
        let cal = Calendar.current
        guard let before = cal.date(byAdding: .month, value: -1, to: month) else { return "" }
        var end: Date = month
        if isThisMonth { end = min(month, before.addingTimeInterval(Date().timeIntervalSince(month))) }
        let prev: Double = MoneyMonthSplit(stats: MoneyStats(book: store.book, from: before, to: end), book: store.book).spent
        let name: String = isThisMonth ? "this time last month" : before.formatted(.dateTime.month(.wide))
        if prev <= 0 {
            if spent <= 0 { return isThisMonth ? "Nothing spent yet" : "Nothing spent" }
            return isThisMonth ? "Nothing spent by this time last month" : "Nothing spent in " + name
        }
        let d: Double = spent - prev
        if abs(d) < max(1, prev * 0.01) { return "About the same as " + name }
        let by: String = MoneyFmt.short(abs(d))
        let way: String = d < 0 ? "less" : "more"
        return "\(by) \(way) than \(name)"
    }

    @ViewBuilder private var look: some View {
        let list: [MoneyEntry] = store.book.entries.filter(MoneyAll.unmapped).sorted { $0.at > $1.at }
        if !list.isEmpty {
            LiveSort(list: list, guess: { e in store.suggest(e) }, when: { e in V2MoneyDay.head(e.at) }, take: { e, k in
                var x = e
                x.category = k
                store.update(x)
            }, edit: { e in edit(e) }, all: { page = .look })
        }
    }

    @ViewBuilder private var days: some View {
        let stats = MoneyStats(book: store.book, month: month)
        if stats.daily.contains(where: { $0 > 0 }) {
            V2Section("Day by day", link: "Report", go: { page = .report }) {
                LiveSpent(daily: stats.daily, today: stats.today) { n in
                    (Calendar.current.date(byAdding: .day, value: n, to: stats.start) ?? stats.start).formatted(.dateTime.weekday(.wide).day().month(.abbreviated))
                }
                .id(month)
            }
        }
    }

    @ViewBuilder private var recent: some View {
        let list: [MoneyEntry] = Array(store.book.entries.sorted { $0.at > $1.at }.prefix(6))
        if list.isEmpty {
            V2Section("Recent") {
                V2Empty(title: "No payments yet", text: "Your bank's messages can fill this by themselves. You can also import a CSV, or add one with the +.",
                        button: "Connect your bank") { page = .bank }
            }
        } else {
            V2Section("Recent", link: "View all", go: { page = .all }) {
                ForEach(list) { e in line(e, last: e.id == list.last?.id) }
            }
        }
    }

    private func line(_ e: MoneyEntry, last: Bool) -> some View {
        V2MoneySwipe(id: e.id, shown: $swiped, again: { again(e) }, edit: { edit(e) }, remove: { delete(e) }) {
            row(e, last: last)
        }
        .contextMenu {
            Button { again(e) } label: { Label("Add again today", systemImage: "arrow.clockwise") }
            Button { edit(e) } label: { Label("Edit", systemImage: "pencil") }
            Button(role: .destructive) { delete(e) } label: { Label("Delete", systemImage: "trash") }
        }
        .accessibilityAction(named: "Add again today") { again(e) }
        .accessibilityAction(named: "Delete") { delete(e) }
    }

    private func row(_ e: MoneyEntry, last: Bool) -> some View {
        let kind = MoneyKind.of(e.category)
        let who: String = store.book.person(e.payee)
        let isPerson: Bool = !e.payee.isEmpty && (!who.isEmpty || e.category == "people")
        let title: String = e.payee.isEmpty ? kind.name : e.payee
        let lead: V2Row<V2MoneyAmount>.Lead = isPerson ? .letter(String(title.prefix(1)).uppercased()) : .icon(kind.icon)
        return V2Row(title, sub: sub(e, kind.name, who), lead: lead, last: last, action: { tap(e) }, trailing: { V2MoneyAmount(entry: e) })
    }

    private func sub(_ e: MoneyEntry, _ kind: String, _ who: String) -> String {
        var l: [String] = []
        if !who.isEmpty && who.lowercased() != e.payee.lowercased() { l.append(who) }
        if MoneyAll.unmapped(e) { l.append("No kind yet") } else if !e.payee.isEmpty { l.append(kind) }
        let at: String = V2MoneyDay.said(e.at)
        l.append(l.isEmpty ? at.prefix(1).uppercased() + String(at.dropFirst()) : at)
        return l.joined(separator: ", ")
    }

    private func tap(_ e: MoneyEntry) {
        if swiped != nil {
            withAnimation(.snappy(duration: 0.25)) { swiped = nil }
        } else {
            edit(e)
        }
    }

    private func buckets(_ sp: MoneyMonthSplit) -> some View {
        let own: [MoneyBucket] = store.book.buckets
        let odd: Bool = own.count % 2 == 1
        return V2Section("Buckets", link: "New bucket", go: { bucketOpen = BucketOpen(bucket: MoneyBucket(), isNew: true) }) {
            V2Tiles(tiles: tiles(sp, own, came: !odd)).padding(.top, 4)
            if odd {
                V2Row("Money in", lead: .icon("arrow.down.left"), value: MoneyFmt.rupees(sp.earned.rounded()), action: { page = .came })
            }
            V2Row("Monthly budget", sub: budgetWords(sp.spent, store.book.budget), lead: .icon("target"), last: true, action: { setBudget() })
        }
    }

    private func tiles(_ sp: MoneyMonthSplit, _ own: [MoneyBucket], came: Bool) -> [V2Tiles.Tile] {
        var l: [V2Tiles.Tile] = ["spent", "saved", "invested"].map { tile(MoneySaving.builtInBucket($0), sp) }
        for b in own { l.append(tile(b, sp)) }
        if came {
            l.append(V2Tiles.Tile(label: "Money in", value: MoneyFmt.rupees(sp.earned.rounded()),
                                  sub: isThisMonth ? "this month" : "in " + V2MoneyDay.month(month), open: { page = .came }))
        }
        return l
    }

    private func tile(_ b: MoneyBucket, _ sp: MoneyMonthSplit) -> V2Tiles.Tile {
        let v: Double = V2MoneyList.amount(b.id, sp)
        let plan: Double = store.book.plan(b.id)
        let saved: Bool = b.id == "saved"
        let none: Bool = saved && sp.earned <= 0
        let over: Bool = !saved && plan > 0 && v > plan
        let value: String = none ? "–" : MoneySaving.signed(v.rounded(), full: true)
        return V2Tiles.Tile(label: b.name, value: value, sub: tileSub(b.id, v, plan, sp), hot: over, open: { page = .bucket(b.id) })
    }

    private func tileSub(_ id: String, _ v: Double, _ plan: Double, _ sp: MoneyMonthSplit) -> String {
        if id == "saved" {
            if sp.earned <= 0 { return "Nothing came in yet" }
            if v < 0 { return "More went out" }
        } else if plan > 0 && v > plan {
            return MoneyFmt.rupees((v - plan).rounded()) + " over"
        }
        if plan > 0 {
            let whole: String = MoneyFmt.rupees(plan.rounded())
            return id == "spent" ? MoneySaving.percent(v / plan) + " of " + whole : "of " + whole
        }
        return sp.earned > 0 ? MoneySaving.percent(v / sp.earned) + " of money in" : ""
    }

    private func budgetWords(_ spent: Double, _ plan: Double) -> String {
        guard plan > 0 else { return "Set what you mean to spend in a month" }
        if spent > plan { return MoneyFmt.rupees(spent - plan) + " over " + MoneyFmt.rupees(plan) }
        guard isThisMonth else { return MoneyFmt.rupees(plan - spent) + " under " + MoneyFmt.rupees(plan) }
        let cal = Calendar.current
        let whole: Int = cal.range(of: .day, in: .month, for: Date())?.count ?? 30
        let days: Int = max(1, whole - cal.component(.day, from: Date()) + 1)
        let each: Double = ((plan - spent) / Double(days)).rounded(.down)
        return MoneyFmt.rupees(each) + " a day for \(days) day" + (days == 1 ? "" : "s")
    }

    private func setBudget() { budgetOpen = true }

    private func typeBudget() {
        budgetText = MoneyFmt.field(store.book.budget)
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: 450_000_000)
            askBudget = true
        }
    }

    private struct Person: Identifiable {
        let name: String
        let last: MoneyEntry
        var id: String { name }
    }

    private var latestPeople: [Person] {
        let b = store.book
        guard !b.people.isEmpty else { return [] }
        var known: [String: String] = [:]
        var by: [String: MoneyEntry] = [:]
        for e in b.entries where !e.payee.isEmpty {
            let who: String = known[e.payee] ?? b.person(e.payee)
            known[e.payee] = who
            if who.isEmpty { continue }
            if let had = by[who], had.at >= e.at { continue }
            by[who] = e
        }
        let all: [Person] = by.map { Person(name: $0.key, last: $0.value) }
        return Array(all.sorted { $0.last.at > $1.last.at }.prefix(3))
    }

    @ViewBuilder private var people: some View {
        let l: [Person] = latestPeople
        if l.isEmpty {
            V2Section("People") {
                V2Row("Nobody named yet", sub: "Say who a payee is, and all of it is kept together", lead: .icon("person.2"), last: true, action: { page = .people })
            }
        } else {
            V2Section("People", link: "All", go: { page = .people }) {
                ForEach(l) { p in
                    V2Row(p.name, sub: personSub(p.last), lead: .letter(String(p.name.prefix(1)).uppercased()), last: p.id == l.last?.id,
                          action: { page = .person(p.name) })
                }
            }
        }
    }

    private func personSub(_ e: MoneyEntry) -> String {
        let sum: String = MoneyFmt.rupees(e.amount)
        return (e.income ? "Paid you " : "You paid ") + sum + ", " + V2MoneyDay.said(e.at)
    }

    private var more: some View {
        V2Section("More") {
            coming
            V2Row("Savings", sub: "What stayed, month by month", lead: .icon("banknote"), action: { page = .savings })
            V2Row("Categories", sub: "Your own, and their buckets", lead: .icon("square.grid.2x2"), action: { page = .cats })
            export
            sync
            V2Row("Bank messages and import", sub: "The automation, paste a message, CSV", lead: .icon("message"), last: true, action: { page = .bank })
        }
    }

    @ViewBuilder private var coming: some View {
        let start: Date = Calendar.current.startOfDay(for: Date())
        let l: [Date] = store.book.dues.map { $0.on ?? $0.said }.filter { $0 >= start }.sorted()
        if let next = l.first {
            V2Row("Coming up", sub: (l.count == 1 ? "1 bill, " : "\(l.count) bills, the next ") + V2MoneyDay.ahead(next), lead: .icon("calendar"),
                  action: { page = .report })
        }
    }

    @ViewBuilder private var export: some View {
        if !store.book.entries.isEmpty {
            ShareLink(item: MoneyCSV(entries: store.book.entries, people: store.book.people),
                      preview: SharePreview("Moo money (CSV)", image: Image(systemName: "tablecells"))) {
                V2Row("Export as CSV", sub: "Every payment, for a sheet", lead: .icon("square.and.arrow.up"), trailing: { V2Go() })
            }
            .buttonStyle(V2RowPress())
        }
    }

    @ViewBuilder private var sync: some View {
        if link.paired {
            V2Row("Sync with your PC", sub: syncWords, lead: .icon("arrow.triangle.2.circlepath"), action: { runSync() }, trailing: {
                if syncing { ProgressView() }
            })
        }
    }

    private var syncWords: String {
        if syncing { return "Syncing" }
        guard let at = MoneySync.last else { return link.on ? "Not synced yet" : "By itself, once your PC is awake" }
        return "Last " + MooLink.when(at)
    }

    private func runSync() {
        guard !syncing else { return }
        syncing = true
        Task {
            await MoneySync.run()
            syncing = false
        }
    }

    private func undoBar(_ g: MoneyEntry) -> some View {
        let name: String = g.payee.isEmpty ? MoneyKind.of(g.category).name : g.payee
        return HStack(spacing: 12) {
            Text(name + ", " + MoneyFmt.rupees(g.amount) + " deleted").font(.system(size: 16, weight: .medium)).lineLimit(1)
            Spacer(minLength: 8)
            Button {
                store.restore(g)
                gone = nil
                Haptic.done()
            } label: {
                Text("Undo").font(.system(size: 15, weight: .semibold)).foregroundStyle(Color.black)
                    .padding(.horizontal, 16)
                    .frame(height: 40)
                    .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(Color.white))
                    .padding(.vertical, 8)
                    .contentShape(Rectangle())
            }
            .buttonStyle(PressStyle())
        }
        .foregroundStyle(Color.white)
        .padding(.leading, 18)
        .padding(.trailing, 8)
        .frame(height: 56)
        .background(RoundedRectangle(cornerRadius: 18, style: .continuous).fill(Skin.pair(0x111111, 0x2E2E2E)))
        .padding(.horizontal, 16)
        .padding(.bottom, 8)
        .transition(.move(edge: .bottom).combined(with: .opacity))
    }

    private var isThisMonth: Bool { Calendar.current.isDate(month, equalTo: Date(), toGranularity: .month) }

    private func shift(_ n: Int) {
        guard let m = Calendar.current.date(byAdding: .month, value: n, to: month), m <= Date() else { return }
        withAnimation(.easeOut(duration: 0.2)) { month = MoneyMath.monthStart(m) }
        Haptic.tap()
    }

    private func pull() async {
        store.reload()
        await MoneySync.run()
    }

    private func new(income: Bool) {
        editing = MoneyEditTarget(id: UUID().uuidString, entry: MoneyEntry(amount: 0, income: income, category: "other"), isNew: true)
    }

    private func edit(_ e: MoneyEntry) {
        editing = MoneyEditTarget(id: e.id, entry: e, isNew: false)
    }

    private func again(_ e: MoneyEntry) {
        var x = e
        x.id = UUID().uuidString
        x.at = Date()
        x.ref = ""
        x.sms = ""
        x.check = false
        store.add(x)
        Haptic.done()
    }

    private func delete(_ e: MoneyEntry) {
        guard let g = store.remove(e.id) else { return }
        gone = g
        Haptic.tap()
    }
}

private struct V2MoneyBucketPage: View {
    let id: String
    @ObservedObject private var store = MoneyStore.shared
    @Environment(\.dismiss) private var dismiss
    @State private var month: Date
    @State private var deep: Deep?
    @State private var editing: MoneyEditTarget?
    @State private var plan: BucketOpen?

    private enum Deep: Hashable {
        case savings, cats, came
        case kind(String)
        case bucket(String)
    }

    private struct Kind: Identifiable {
        let id: String
        var amount: Double
        var times: Int
    }

    init(id: String, month: Date) {
        self.id = id
        _month = State(initialValue: month)
    }

    private var bucket: MoneyBucket { store.book.allBuckets.first { $0.id == id } ?? MoneySaving.builtInBucket(id) }
    private var isSaved: Bool { id == "saved" }
    private var goal: Double { store.book.plan(id) }

    var body: some View {
        page
            .navigationDestination(item: $deep) { d in opened(d).environment(\.topKind, .opened) }
            .sheet(item: $editing) { t in MoneyEditor(target: t) { _ in } }
            .sheet(item: $plan) { b in MoneyBucketSheet(bucket: b.bucket).presentationDetents([.medium, .large]) }
            .onChange(of: store.book.buckets) { _, l in
                if !MoneySaving.builtIn.contains(id) && !l.contains(where: { $0.id == id }) { dismiss() }
            }
    }

    private var page: some View {
        let months: [MoneyMonthSplit] = MoneySaving.months(store.book)
        let now: MoneyMonthSplit = months.first { $0.month == month } ?? MoneyMonthSplit(month: month)
        return V2OpenedPage(bucket.name, back: { dismiss() }) {
            hero(now)
            chart(months)
            sums(months)
            if isSaved { addsUp(now) }
            counts
        }
    }

    @ViewBuilder private func opened(_ d: Deep) -> some View {
        switch d {
        case .savings: MoneySavings()
        case .cats: MoneyCats()
        case .came: MoneyAll(filter: V2MoneyList.month(month, type: 2), title: "Money in")
        case .kind(let k): MoneyAll(filter: V2MoneyList.month(month, type: 1, kind: k), title: MoneyKind.of(k).name)
        case .bucket(let b): MoneyAll(filter: V2MoneyList.month(month, type: 1, bucket: b), title: name(of: b))
        }
    }

    private func name(of b: String) -> String { store.book.allBuckets.first { $0.id == b }?.name ?? "Payments" }

    private func hero(_ now: MoneyMonthSplit) -> some View {
        let v: Double = V2MoneyList.amount(id, now)
        let part: Double? = goal > 0 ? v / goal : nil
        let unit: String = goal > 0 ? "of " + MoneyFmt.rupees(goal.rounded()) : ""
        let change: String = isSaved ? (goal > 0 ? "Change goal" : "Set a goal") : (goal > 0 ? "Change plan" : "Set a plan")
        return V2Hero(V2MoneyDay.month(month), value: MoneySaving.signed(v.rounded(), full: true), unit: unit, part: part, note: note(v, now)) {
            V2Button(isSaved ? "Add money" : "Add expense", .red) { add() }
            V2Button(change, .dark) { plan = BucketOpen(bucket: bucket, isNew: false) }
        }
    }

    private func note(_ v: Double, _ now: MoneyMonthSplit) -> String {
        if isSaved && now.earned <= 0 { return "Nothing came in, so there is nothing to have saved from" }
        if goal > 0 && !isSaved && v > goal { return MoneyFmt.rupees((v - goal).rounded()) + " over" }
        if goal > 0 && v >= 0 && v < goal { return MoneyFmt.rupees((goal - v).rounded()) + (isSaved ? " to go" : " left") }
        return now.earned > 0 && v >= 0 ? MoneySaving.percent(v / now.earned) + " of what came in" : ""
    }

    @ViewBuilder private func chart(_ months: [MoneyMonthSplit]) -> some View {
        let l: [MoneyMonthSplit] = Array(months.suffix(6))
        if l.count > 1 {
            V2Section("Month by month", link: isSaved ? "All months" : "", go: { deep = .savings }) {
                V2Columns(values: l.map { max(0, V2MoneyList.amount(id, $0)) }, labels: l.map { V2MoneyDay.mon($0.month) },
                          lit: l.firstIndex { $0.month == month }, goal: goal > 0 ? goal : nil, pick: { i in pick(l, i) })
                    .padding(.horizontal, V2.side)
                    .padding(.top, 10)
                    .padding(.bottom, 14)
            }
        }
    }

    private func pick(_ l: [MoneyMonthSplit], _ i: Int) {
        guard l.indices.contains(i), l[i].month != month else { return }
        V2.haptic()
        month = l[i].month
    }

    @ViewBuilder private func sums(_ months: [MoneyMonthSplit]) -> some View {
        let used: [MoneyMonthSplit] = Array(months.drop(while: { V2MoneyList.amount(id, $0) == 0 }))
        if let first = used.first {
            let all: Double = used.reduce(0) { $0 + V2MoneyList.amount(id, $1) }
            V2Tiles(tiles: [
                V2Tiles.Tile(label: isSaved ? "Goal" : "Plan", value: goal > 0 ? MoneyFmt.rupees(goal.rounded()) : "None",
                             sub: goal > 0 ? "each month" : "", open: { plan = BucketOpen(bucket: bucket, isNew: false) }),
                V2Tiles.Tile(label: "Since " + V2MoneyDay.month(first.month), value: MoneySaving.signed(all.rounded(), full: true),
                             sub: used.count == 1 ? "1 month" : "\(used.count) months", open: isSaved ? { deep = .savings } : nil)
            ])
        }
    }

    private func addsUp(_ now: MoneyMonthSplit) -> some View {
        let out: [MoneySplitPart] = MoneySaving.parts(now, book: store.book).filter { $0.id != "saved" && $0.amount > 0 }
        return V2Section("How it adds up") {
            V2Row("Money in", value: MoneyFmt.rupees(now.earned.rounded()), last: out.isEmpty, action: { deep = .came })
            ForEach(out) { p in
                V2Row(p.name, value: "−" + MoneyFmt.rupees(p.amount.rounded()), last: p.id == out.last?.id, action: { deep = .bucket(p.id) })
            }
            Text(MoneySaving.meaning).font(.system(size: 14)).foregroundStyle(Skin.mut).fixedSize(horizontal: false, vertical: true)
                .padding(.horizontal, V2.side)
                .padding(.top, 8)
        }
    }

    private var kinds: [Kind] {
        var by: [String: Kind] = [:]
        for e in MoneyStats(book: store.book, month: month).outs {
            for p in e.pieces where store.book.bucket(of: p.kind) == id {
                var k = by[p.kind] ?? Kind(id: p.kind, amount: 0, times: 0)
                k.amount += p.amount
                k.times += 1
                by[p.kind] = k
            }
        }
        return by.values.sorted { $0.amount != $1.amount ? $0.amount > $1.amount : $0.id < $1.id }
    }

    private var counts: some View {
        let l: [Kind] = kinds
        return V2Section("What counts here", link: "Change", go: { deep = .cats }) {
            if l.isEmpty {
                V2Empty(title: "Nothing yet in " + V2MoneyDay.month(month), text: "Change says which kinds of payment count here.")
            }
            ForEach(l) { k in
                V2Row(MoneyKind.of(k.id).name, sub: k.times == 1 ? "Once" : "\(k.times) times", value: MoneyFmt.rupees(k.amount.rounded()),
                      last: k.id == l.last?.id, action: { deep = .kind(k.id) })
            }
        }
    }

    private func add() {
        var kind = "other"
        if isSaved {
            kind = "savings"
        } else if id == "invested" {
            kind = "invest"
        } else if let own = store.book.cats.first(where: { $0.bucket == id && !$0.income }) {
            kind = own.id
        } else if let moved = store.book.kindBucket.filter({ $0.value == id }).keys.sorted().first {
            kind = moved
        }
        editing = MoneyEditTarget(id: UUID().uuidString, entry: MoneyEntry(amount: 0, income: false, category: kind), isNew: true)
    }
}

private enum V2MoneyList {
    static var unmapped: MoneyFilter {
        var f = MoneyFilter()
        f.unmapped = true
        return f
    }

    static func month(_ m: Date, type: Int, kind: String = "", bucket: String = "") -> MoneyFilter {
        var f = MoneyFilter()
        let next: Date = Calendar.current.date(byAdding: .month, value: 1, to: m) ?? m
        f.type = type
        f.span = 5
        f.from = m
        f.to = min(Date(), next.addingTimeInterval(-1))
        f.moved = false
        if !kind.isEmpty { f.kinds = [kind] }
        if !bucket.isEmpty { f.buckets = [bucket] }
        return f
    }

    static func amount(_ id: String, _ sp: MoneyMonthSplit) -> Double {
        switch id {
        case "spent": return sp.spent
        case "saved": return sp.saved
        case "invested": return sp.invested
        default: return sp.use[id] ?? 0
        }
    }
}

private enum V2MoneyDay {
    private static func form(_ s: String) -> DateFormatter {
        let f = DateFormatter()
        f.dateFormat = s
        return f
    }
    private static let clockF = form("HH:mm")
    private static let weekF = form("EEE")
    private static let dayF = form("d MMM")
    private static let oldF = form("d MMM yyyy")
    private static let monF = form("LLL")
    private static let monthF = form("LLLL")
    private static let longF = form("LLLL yyyy")

    private static func thisYear(_ d: Date) -> Bool { Calendar.current.isDate(d, equalTo: Date(), toGranularity: .year) }

    static func mon(_ d: Date) -> String { monF.string(from: d) }
    static func month(_ d: Date) -> String { (thisYear(d) ? monthF : longF).string(from: d) }

    static func said(_ d: Date) -> String {
        let cal = Calendar.current
        if cal.isDateInToday(d) { return clockF.string(from: d) }
        if cal.isDateInYesterday(d) { return "yesterday" }
        let n: Int = cal.dateComponents([.day], from: cal.startOfDay(for: d), to: cal.startOfDay(for: Date())).day ?? 99
        if n > 0 && n < 7 { return weekF.string(from: d) }
        return (thisYear(d) ? dayF : oldF).string(from: d)
    }

    static func head(_ d: Date) -> String {
        let s = said(d)
        return s.prefix(1).uppercased() + s.dropFirst()
    }

    static func ahead(_ d: Date) -> String {
        let cal = Calendar.current
        if cal.isDateInToday(d) { return "today" }
        if cal.isDateInTomorrow(d) { return "tomorrow" }
        let n: Int = cal.dateComponents([.day], from: cal.startOfDay(for: Date()), to: cal.startOfDay(for: d)).day ?? 99
        return "on " + (n < 7 ? weekF : dayF).string(from: d)
    }
}

private struct V2MoneyAmount: View {
    let entry: MoneyEntry

    var body: some View {
        Text((entry.income ? "+" : "") + MoneyFmt.rupees(entry.amount))
            .font(.system(size: 17, weight: .medium)).monospacedDigit().lineLimit(1)
    }
}

private struct V2MoneyDoor: ViewModifier {
    @ObservedObject private var box = Markets.shared
    let open: () -> Void

    init(open: @escaping () -> Void) { self.open = open }

    func body(content: Content) -> some View {
        content
            .onAppear { take() }
            .onChange(of: box.wanted) { _, _ in take() }
    }

    private func take() {
        guard box.wanted else { return }
        box.wanted = false
        open()
    }
}

private struct V2MoneyFlick: ViewModifier {
    let go: (Int) -> Void
    @State private var x: CGFloat = 0

    init(_ go: @escaping (Int) -> Void) { self.go = go }

    func body(content: Content) -> some View {
        content.modifier(V2MoneyPan(right: true, left: true, moved: { x = $0 }, ended: {
            let d: CGFloat = x
            x = 0
            if abs(d) > 48 { go(d < 0 ? 1 : -1) }
        }))
    }
}

private struct V2MoneySwipe<Row: View>: View {
    let id: String
    @Binding var shown: String?
    let again: () -> Void
    let edit: () -> Void
    let remove: () -> Void
    let row: () -> Row
    @State private var drag: CGFloat = 0

    init(id: String, shown: Binding<String?>, again: @escaping () -> Void, edit: @escaping () -> Void, remove: @escaping () -> Void,
         @ViewBuilder row: @escaping () -> Row) {
        self.id = id
        _shown = shown
        self.again = again
        self.edit = edit
        self.remove = remove
        self.row = row
    }

    private var one: CGFloat { 84 }
    private var wide: CGFloat { one * 3 }
    private var isOpen: Bool { shown == id }
    private var x: CGFloat { min(0, max(-wide - 24, (isOpen ? -wide : 0) + drag)) }

    var body: some View {
        row()
            .background(Skin.page)
            .offset(x: x)
            .background(alignment: .trailing) { if x < 0 { actions } }
            .clipped()
            .modifier(V2MoneyPan(right: isOpen, left: true, moved: { drag = $0 }, ended: { end() }))
    }

    private func end() {
        let on: Bool = x < (isOpen ? -wide * 0.75 : -wide * 0.25)
        withAnimation(.snappy(duration: 0.25)) {
            drag = 0
            if on { shown = id } else if isOpen { shown = nil }
        }
    }

    private var actions: some View {
        HStack(spacing: 0) {
            action("Again", "arrow.clockwise", Skin.soft2, Skin.ink, again)
            action("Edit", "pencil", Skin.pair(0x111111, 0x111111), .white, edit)
            action("Delete", "trash", Skin.red, .white, remove)
        }
        .accessibilityHidden(true)
    }

    private func action(_ word: String, _ icon: String, _ ground: Color, _ ink: Color, _ go: @escaping () -> Void) -> some View {
        Button {
            withAnimation(.snappy(duration: 0.25)) { shown = nil }
            go()
        } label: {
            VStack(spacing: 5) {
                Image(systemName: icon).font(.system(size: 17, weight: .semibold))
                Text(word).font(.system(size: 13, weight: .medium))
            }
            .foregroundStyle(ink)
            .frame(width: one)
            .frame(maxHeight: .infinity)
            .background(ground)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

private struct V2MoneyPan: ViewModifier {
    var right: Bool
    var left: Bool
    var moved: (CGFloat) -> Void
    var ended: () -> Void

    @ViewBuilder func body(content: Content) -> some View {
        if #available(iOS 18.0, *) {
            content.gesture(V2MoneyPanGesture(right: right, left: left, moved: moved, ended: ended))
        } else {
            content.simultaneousGesture(
                DragGesture(minimumDistance: 18)
                    .onChanged { v in
                        let w: CGFloat = v.translation.width
                        let h: CGFloat = v.translation.height
                        guard abs(w) > abs(h) * 1.6 else { return }
                        moved(w)
                    }
                    .onEnded { _ in ended() }
            )
        }
    }
}

@available(iOS 18.0, *)
private struct V2MoneyPanGesture: UIGestureRecognizerRepresentable {
    typealias Coordinator = V2MoneyPanLock

    var right: Bool
    var left: Bool
    var moved: (CGFloat) -> Void
    var ended: () -> Void

    func makeCoordinator(converter: CoordinateSpaceConverter) -> V2MoneyPanLock { V2MoneyPanLock() }

    func makeUIGestureRecognizer(context: Context) -> UIPanGestureRecognizer {
        let g = UIPanGestureRecognizer()
        g.maximumNumberOfTouches = 1
        g.delegate = context.coordinator
        context.coordinator.right = right
        context.coordinator.left = left
        return g
    }

    func updateUIGestureRecognizer(_ recognizer: UIPanGestureRecognizer, context: Context) {
        context.coordinator.right = right
        context.coordinator.left = left
    }

    func handleUIGestureRecognizerAction(_ recognizer: UIPanGestureRecognizer, context: Context) {
        switch recognizer.state {
        case .began, .changed:
            moved(recognizer.translation(in: recognizer.view).x)
        case .ended, .cancelled, .failed:
            ended()
        default:
            break
        }
    }
}

@MainActor
private final class V2MoneyPanLock: NSObject, UIGestureRecognizerDelegate {
    var right = true
    var left = true

    func gestureRecognizerShouldBegin(_ g: UIGestureRecognizer) -> Bool {
        guard let p = g as? UIPanGestureRecognizer else { return false }
        let v: CGPoint = p.velocity(in: p.view)
        let t: CGPoint = p.translation(in: p.view)
        let x: CGFloat = abs(v.x) > 1 ? v.x : t.x
        let y: CGFloat = abs(v.x) > 1 ? v.y : t.y
        guard abs(x) > abs(y) * 1.6 else { return false }
        return x > 0 ? right : left
    }
}
