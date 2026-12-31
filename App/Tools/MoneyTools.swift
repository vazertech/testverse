import SwiftUI
import UniformTypeIdentifiers

enum MoneySteps {
    static let all = [
        "Open **Shortcuts** › **Automation** › **+** (New Automation).",
        "Pick **Message**. At **Message Contains**, type **debited**. Leave **Sender** empty, or pick your bank.",
        "Choose **Run Immediately**, turn off **Notify When Run**, then tap **Next**.",
        "Tap **New Blank Automation** › **Add Action**, search **Moo** and pick **Add bank message**.",
        "Tap **Message** in the action, choose **Shortcut Input**, then **Done**.",
        "Make the same automation for **spent**, **sent** and **credited**."
    ]
}

enum MoneyMath {
    static func monthStart(_ d: Date) -> Date {
        let cal = Calendar.current
        return cal.date(from: cal.dateComponents([.year, .month], from: d)) ?? d
    }
    static func days(in month: Date) -> Int { Calendar.current.range(of: .day, in: .month, for: month)?.count ?? 30 }
}

struct MoneySlice: Identifiable {
    let id: String
    let amount: Double
}

struct MoneyDay: Identifiable {
    let id: String
    let date: Date
    var items: [MoneyEntry]
    var spent: Double
}

struct MoneyStats {
    let entries: [MoneyEntry]
    let outs: [MoneyEntry]
    let ins: [MoneyEntry]
    let spent: Double
    let earned: Double
    let slices: [MoneySlice]
    let daily: [Double]
    let today: Int?
    let budget: Double
    let start: Date
    let end: Date

    init(book: MoneyBook, month: Date) {
        let s = MoneyMath.monthStart(month)
        self.init(book: book, from: s, to: Calendar.current.date(byAdding: .month, value: 1, to: s) ?? s)
    }

    init(book: MoneyBook, from: Date, to: Date) {
        let cal = Calendar.current
        start = from
        end = to
        entries = book.entries.filter { $0.at >= from && $0.at < to }
        let cards = book.creditCards
        let out = entries.filter { !$0.income && !MoneyKind.moved($0.category) && !book.cardSpend($0, cards: cards) }
        let inn = entries.filter { $0.income && !MoneyKind.moved($0.category) }
        outs = out
        ins = inn
        spent = out.reduce(0) { $0 + $1.amount }
        earned = inn.reduce(0) { $0 + $1.amount }
        var byKind: [String: Double] = [:]
        for e in out { for p in e.pieces { byKind[p.kind, default: 0] += p.amount } }
        slices = byKind.map { MoneySlice(id: $0.key, amount: $0.value) }
            .sorted { $0.amount != $1.amount ? $0.amount > $1.amount : $0.id < $1.id }
        let first = cal.startOfDay(for: from)
        func index(_ d: Date) -> Int { cal.dateComponents([.day], from: first, to: cal.startOfDay(for: d)).day ?? -1 }
        var days = Array(repeating: 0.0, count: max(1, index(to)))
        for e in out {
            let d = index(e.at)
            if days.indices.contains(d) { days[d] += e.amount }
        }
        daily = days
        let now = Date()
        today = now >= from && now < to ? index(now) : nil
        budget = book.budget
    }

    var over: Bool { budget > 0 && spent > budget }
    var daysSoFar: Int { today.map { $0 + 1 } ?? daily.count }
    var perDay: Double { spent / Double(max(1, daysSoFar)) }
}

struct MoneyEditTarget: Identifiable {
    let id: String
    let entry: MoneyEntry
    let isNew: Bool
}

struct MoneyTool: View {
    @ObservedObject private var store = MoneyStore.shared
    @ObservedObject private var look = Look.shared
    @Environment(\.scenePhase) private var phase
    @Environment(\.dismiss) private var dismiss
    @AppStorage("tools.money.connect") private var connectOpen = true
    var inTab = false
    var bankOnly = false
    @State private var month = MoneyMath.monthStart(Date())
    @State private var bucketOpen: BucketOpen?
    @State private var editing: MoneyEditTarget?
    @State private var gone: MoneyEntry?
    @State private var askBudget = false
    @State private var budgetText = ""
    @State private var pasted = ""
    @State private var pasteNote = ""
    @State private var showReport = false
    @State private var importing = false
    @State private var importNote: String?

    private var acc: Color { look.accent.color }
    private var isThisMonth: Bool { Calendar.current.isDate(month, equalTo: Date(), toGranularity: .month) }

    var body: some View {
        if bankOnly { bankAlone } else { page }
    }

    private var bankAlone: some View {
        bankPage
            .fileImporter(isPresented: $importing, allowedContentTypes: [.commaSeparatedText, .plainText, .text]) { importCSV($0) }
            .alert("CSV import", isPresented: Binding(get: { importNote != nil }, set: { if !$0 { importNote = nil } })) {
                Button("OK", role: .cancel) {}
            } message: {
                Text(importNote ?? "")
            }
            .navigationDestination(isPresented: $showReport) { MoneyReport(month: month) }
    }

    @ViewBuilder private var page: some View {
        let st = MoneyStats(book: store.book, month: month)
        let sp = MoneyMonthSplit(stats: st, book: store.book)
        VStack(spacing: 0) {
            topRow
            ScrollView {
                VStack(alignment: .leading, spacing: 12) {
                    hero(sp)
                    MktStrip(dark: false) { Markets.shared.wanted = true }.padding(.horizontal, 4)
                    bucketsSection(sp)
                    budgetCard(sp.spent)
                    mapCard
                    recentCard
                    moreRows
                }
                .padding(.horizontal, 16)
                .padding(.top, 16)
                .padding(.bottom, 28)
                .frame(maxWidth: .infinity, alignment: .leading)
            }
            .onSheet()
        }
        .background(TopBar.ground)
        .scrollDismissesKeyboard(.interactively)
        .toolbar(.hidden, for: .navigationBar)
        .modifier(MarketsDoor())
        .sheet(item: $editing) { t in
            MoneyEditor(target: t) { e in delete(e) }
        }
        .sheet(item: $bucketOpen) { b in MoneyBucketSheet(bucket: b.isNew ? nil : b.bucket).presentationDetents([.medium, .large]) }
        .fileImporter(isPresented: $importing, allowedContentTypes: [.commaSeparatedText, .plainText, .text]) { importCSV($0) }
        .alert("CSV import", isPresented: Binding(get: { importNote != nil }, set: { if !$0 { importNote = nil } })) {
            Button("OK", role: .cancel) {}
        } message: {
            Text(importNote ?? "")
        }
        .navigationDestination(isPresented: $showReport) { MoneyReport(month: month) }
        .alert("Monthly budget", isPresented: $askBudget) {
            TextField("Amount in ₹", text: $budgetText).keyboardType(.numberPad)
            Button("Save") { store.setBudget(MoneyFmt.parse(budgetText) ?? 0) }
            if store.book.budget > 0 { Button("Remove the budget", role: .destructive) { store.setBudget(0) } }
            Button("Cancel", role: .cancel) {}
        } message: {
            Text("What you mean to spend in a month (the Spent bucket). The ring shows how much of it is gone.")
        }
        .safeAreaInset(edge: .bottom) {
            if let g = gone { undoBar(g) }
        }
        .animation(.easeOut(duration: 0.2), value: gone?.id)
        .task(id: gone?.id) {
            guard gone != nil else { return }
            try? await Task.sleep(nanoseconds: 6_000_000_000)
            if !Task.isCancelled { gone = nil }
        }
        .task {
            #if DEBUG
            for line in BankSMS.selfCheck() { print("Money self-check:", line) }
            #endif
        }
        .onAppear {
            store.reload()
            Task { await MoneySync.run() }
        }
        .onChange(of: phase) { _, p in if p == .active { store.reload() } }
    }

    private var topRow: some View {
        HStack(spacing: 10) {
            if !inTab { TopButton(icon: "chevron.left", label: "Back") { dismiss() } }
            Text("Money").font(TopBar.title).kerning(-0.4).foregroundStyle(TopBar.ink).accessibilityAddTraits(.isHeader)
            Spacer(minLength: 8)
            headMenu
        }
        .frame(height: 44)
        .padding(.horizontal, 16)
        .padding(.vertical, 14)
    }

    private func hero(_ sp: MoneyMonthSplit) -> some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack(spacing: 8) {
                monthArrow("chevron.left", off: false) { shift(-1) }
                Text(monthTitle).font(.subheadline.weight(.semibold))
                monthArrow("chevron.right", off: isThisMonth) { shift(1) }
                Spacer()
                if MoneySync.last != nil {
                    Image(systemName: "checkmark.icloud").font(.footnote).foregroundStyle(.secondary)
                        .accessibilityLabel("Kept on her PC too")
                }
            }
            Text(isThisMonth ? "Spent this month" : "Spent in " + monthTitle)
                .font(.subheadline).foregroundStyle(.secondary)
                .padding(.top, 22)
            amount(sp.spent).padding(.top, 2)
            Text(compareLine(sp.spent)).font(.footnote).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.85)
                .padding(.top, 4)
            HStack(spacing: 10) {
                action("Add expense", "arrow.up.right", solid: true) { new(income: false) }
                action("Money in", "arrow.down.left", solid: false) { new(income: true) }
                action("Report", "chart.bar", solid: false) { showReport = true }
            }
            .padding(.top, 20)
        }
        .padding(.horizontal, 4)
        .padding(.bottom, 8)
        .contentShape(Rectangle())
        .onSideSwipe { shift($0) }
    }

    private func amount(_ v: Double) -> some View {
        let parts = MoneyFmt.rupees(v).split(separator: ".", maxSplits: 1).map(String.init)
        return HStack(alignment: .firstTextBaseline, spacing: 0) {
            Text(parts.first ?? "")
            if parts.count > 1 { Text("." + parts[1]).foregroundStyle(.secondary) }
        }
        .font(.system(size: 40, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.5)
        .contentTransition(.numericText())
    }

    private func action(_ t: String, _ icon: String, solid: Bool, _ go: @escaping () -> Void) -> some View {
        Button {
            Haptic.tap()
            go()
        } label: {
            VStack(spacing: 6) {
                Image(systemName: icon).font(.system(size: 16, weight: .semibold))
                Text(t).font(.footnote.weight(.medium)).lineLimit(1).minimumScaleFactor(0.8)
            }
            .foregroundStyle(solid ? MoneyLook.onSolid : Color.primary)
            .frame(maxWidth: .infinity)
            .frame(height: 64)
            .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(solid ? MoneyLook.solid : MoneyLook.soft))
            .contentShape(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous))
        }
        .buttonStyle(.plain)
    }

    private func sectionTitle(_ t: String) -> some View {
        Text(t).font(.system(size: 17, weight: .semibold)).accessibilityAddTraits(.isHeader)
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

    private func monthArrow(_ icon: String, off: Bool, _ go: @escaping () -> Void) -> some View {
        Button(action: go) {
            Image(systemName: icon).font(.system(size: 11, weight: .semibold))
                .frame(width: 28, height: 28).background(Circle().fill(MoneyLook.soft))
                .opacity(off ? 0.35 : 1)
        }
        .buttonStyle(.plain)
        .disabled(off)
    }

    private var headMenu: some View {
        Menu {
            Button { importing = true } label: { Label("Import CSV", systemImage: "square.and.arrow.down") }
            ShareLink(item: MoneyCSV(entries: [], sample: true),
                      preview: SharePreview("Moo money sample (CSV)", image: Image(systemName: "tablecells"))) {
                Label("Sample CSV", systemImage: "doc.text")
            }
            ShareLink(item: MoneyCSV(entries: store.book.entries, people: store.book.people),
                      preview: SharePreview("Moo money (CSV)", image: Image(systemName: "tablecells"))) {
                Label("Export CSV", systemImage: "square.and.arrow.up")
            }
            .disabled(store.book.entries.isEmpty)
            Button { Task { await MoneySync.run() } } label: { Label("Sync with her PC now", systemImage: "arrow.triangle.2.circlepath") }
        } label: { TopButton.face("ellipsis") }
        .accessibilityLabel("Import, export, sync")
    }

    private func bucketsSection(_ sp: MoneyMonthSplit) -> some View {
        let parts: [MoneySplitPart] = MoneySaving.parts(sp, book: store.book)
        let middle: [MoneySplitPart] = parts.filter { $0.id != "spent" && $0.id != "saved" }
        let over: Bool = sp.earned > 0 && sp.saved < 0
        return VStack(alignment: .leading, spacing: 14) {
            HStack(alignment: .center) {
                sectionTitle("Buckets")
                Spacer()
                Button {
                    Haptic.tap()
                    bucketOpen = BucketOpen(bucket: MoneyBucket(), isNew: true)
                } label: {
                    Image(systemName: "plus").font(.system(size: 14, weight: .semibold)).foregroundStyle(Color.primary)
                        .frame(width: 32, height: 32).background(Circle().fill(Paper.page))
                }
                .buttonStyle(.plain)
                .accessibilityLabel("New bucket")
            }
            VStack(alignment: .leading, spacing: 10) {
                spentVsSaved(sp)
                MoneySplitBar(parts: parts)
                Text(splitLine(sp)).font(.footnote).foregroundStyle(over ? Skin.c(.red) : Color.secondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
            if !middle.isEmpty {
                VStack(spacing: 0) {
                    ForEach(Array(middle.enumerated()), id: \.element.id) { i, p in
                        if i > 0 { Divider().padding(.leading, 22) }
                        bucketRow(p, sp)
                    }
                }
            }
        }
        .padding(16)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MoneyLook.soft))
    }

    private func spentVsSaved(_ sp: MoneyMonthSplit) -> some View {
        let hasIn: Bool = sp.earned > 0
        let savedInk: Color = hasIn && sp.saved < 0 ? Skin.c(.red) : MoneyLook.inInk
        let savedText: String = hasIn ? MoneySaving.signed(sp.saved) : "–"
        return HStack(alignment: .bottom) {
            Button {
                Haptic.tap()
                bucketOpen = BucketOpen(bucket: MoneySaving.builtInBucket("spent"), isNew: false)
            } label: {
                splitEnd("Spent", MoneyFmt.short(sp.spent), Color.primary, lead: true)
            }
            .buttonStyle(.plain)
            .accessibilityLabel("Spent " + MoneyFmt.short(sp.spent))
            Spacer(minLength: 12)
            NavigationLink { MoneySavings() } label: {
                splitEnd("Saved", savedText, savedInk, lead: false)
            }
            .buttonStyle(.plain)
            .accessibilityLabel(hasIn ? "Saved " + savedText : "Saved: nothing came in yet")
            .accessibilityHint("Savings month by month")
        }
    }

    private func splitEnd(_ name: String, _ value: String, _ ink: Color, lead: Bool) -> some View {
        VStack(alignment: lead ? .leading : .trailing, spacing: 2) {
            HStack(spacing: 3) {
                Text(name).font(.subheadline)
                Image(systemName: "chevron.right").font(.system(size: 10, weight: .semibold))
            }
            .foregroundStyle(.secondary)
            Text(value).font(.system(size: 24, weight: .semibold)).monospacedDigit().foregroundStyle(ink)
                .lineLimit(1).minimumScaleFactor(0.6)
        }
        .contentShape(Rectangle())
    }

    private func splitLine(_ sp: MoneyMonthSplit) -> String {
        let when: String = isThisMonth ? "this month" : "in " + monthTitle
        if sp.earned <= 0 {
            if sp.out > 0 { return "No money in logged \(when) yet, so no savings to show" }
            return "Nothing logged \(when) yet"
        }
        if sp.saved < 0 {
            let more: String = MoneyFmt.short(-sp.saved), came: String = MoneyFmt.short(sp.earned)
            return "\(more) more went out than the \(came) that came in"
        }
        let spent: String = MoneySaving.percent(sp.spent / sp.earned)
        let saved: String = MoneySaving.percent(sp.saved / sp.earned)
        let came: String = MoneyFmt.short(sp.earned)
        return "Of \(came) in \(when): \(spent) spent, \(saved) saved"
    }

    private func bucketRow(_ p: MoneySplitPart, _ sp: MoneyMonthSplit) -> some View {
        let plan: Double = store.book.plan(p.id)
        let over: Bool = plan > 0 && p.amount > plan
        let sub: String
        let planText: String = MoneyFmt.short(plan)
        if over {
            let past: String = MoneyFmt.short(p.amount - plan)
            sub = "\(past) over its \(planText) plan"
        } else if plan > 0 {
            let left: String = MoneyFmt.short(plan - p.amount)
            sub = "\(left) left of \(planText)"
        } else if sp.earned > 0 {
            sub = MoneySaving.percent(p.amount / sp.earned) + " of what came in"
        } else {
            sub = "Tap to plan"
        }
        let b: MoneyBucket = store.book.allBuckets.first(where: { $0.id == p.id }) ?? MoneyBucket(id: p.id, name: p.name, icon: p.icon)
        return Button {
            Haptic.tap()
            bucketOpen = BucketOpen(bucket: b, isNew: false)
        } label: {
            HStack(spacing: 12) {
                Circle().fill(p.color).frame(width: 10, height: 10)
                VStack(alignment: .leading, spacing: 2) {
                    Text(p.name).font(.system(size: 16, weight: .medium)).lineLimit(1)
                    Text(sub).font(.footnote).foregroundStyle(over ? Skin.c(.red) : Color.secondary).lineLimit(1)
                }
                Spacer(minLength: 8)
                Text(MoneyFmt.short(p.amount)).font(.system(size: 16, weight: .semibold)).monospacedDigit()
                Image(systemName: "chevron.right").font(.footnote.weight(.semibold)).foregroundStyle(.tertiary)
            }
            .padding(.vertical, 11)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }

    private func budgetCard(_ spent: Double) -> some View {
        let plan = store.book.budget
        return Button {
            budgetText = MoneyFmt.field(plan)
            askBudget = true
        } label: {
            HStack(spacing: 14) {
                ZStack {
                    Circle().stroke(Color.primary.opacity(0.08), lineWidth: 7)
                    Circle().trim(from: 0, to: plan > 0 ? min(1, spent / plan) : 0)
                        .stroke(spent > plan && plan > 0 ? Skin.c(.red) : Color.primary, style: StrokeStyle(lineWidth: 7, lineCap: .round))
                        .rotationEffect(.degrees(-90))
                }
                .frame(width: 46, height: 46)
                VStack(alignment: .leading, spacing: 3) {
                    Text("Monthly budget").font(.system(size: 16, weight: .semibold))
                    Text(budgetWords(spent, plan)).font(.subheadline).foregroundStyle(spent > plan && plan > 0 ? Skin.c(.red) : Color.secondary)
                        .lineLimit(2)
                }
                Spacer(minLength: 6)
                if plan > 0 {
                    VStack(alignment: .trailing, spacing: 2) {
                        Text(MoneyFmt.short(max(0, plan - spent))).font(.system(size: 16, weight: .semibold)).monospacedDigit()
                        Text("left").font(.caption).foregroundStyle(.secondary)
                    }
                } else {
                    Image(systemName: "plus").font(.system(size: 15, weight: .semibold))
                }
            }
            .padding(16)
            .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MoneyLook.soft))
        }
        .buttonStyle(.plain)
        .accessibilityLabel(plan > 0 ? "Change the monthly budget" : "Set a monthly budget")
    }

    private func budgetWords(_ spent: Double, _ plan: Double) -> String {
        guard plan > 0 else { return "Set what you mean to spend in a month" }
        if spent > plan { return MoneyFmt.rupees(spent - plan) + " over " + MoneyFmt.rupees(plan) }
        guard isThisMonth else { return MoneyFmt.rupees(plan - spent) + " under " + MoneyFmt.rupees(plan) }
        let cal = Calendar.current
        let days = (cal.range(of: .day, in: .month, for: Date())?.count ?? 30) - cal.component(.day, from: Date()) + 1
        return MoneyFmt.rupees(((plan - spent) / Double(max(1, days))).rounded(.down)) + " a day for \(days) day\(days == 1 ? "" : "s")"
    }

    @ViewBuilder private var mapCard: some View {
        let n = store.book.entries.filter(MoneyAll.unmapped).count
        if n > 0 {
            NavigationLink {
                MoneyAll(filter: { var f = MoneyFilter(); f.unmapped = true; return f }())
            } label: {
                HStack(spacing: 12) {
                    Image(systemName: "tag.fill").font(.system(size: 15, weight: .semibold)).foregroundStyle(Color.black)
                        .frame(width: 40, height: 40).background(Circle().fill(MoneyLook.lime))
                    VStack(alignment: .leading, spacing: 2) {
                        Text("\(n) payment\(n == 1 ? "" : "s") without a kind").font(.system(size: 16, weight: .semibold))
                        Text("Map them, add notes and tags").font(.subheadline).foregroundStyle(.secondary)
                    }
                    Spacer(minLength: 6)
                    Image(systemName: "chevron.right").font(.footnote.weight(.semibold)).foregroundStyle(.tertiary)
                }
                .padding(14)
                .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MoneyLook.soft))
            }
            .buttonStyle(.plain)
        }
    }

    private var recentCard: some View {
        let recent = store.book.entries.sorted { $0.at > $1.at }.prefix(6)
        return VStack(alignment: .leading, spacing: 4) {
            HStack {
                sectionTitle("Recent")
                Spacer()
                NavigationLink { MoneyAll() } label: {
                    HStack(spacing: 4) {
                        Text("View all")
                        Image(systemName: "arrow.up.right").font(.caption.weight(.semibold))
                    }
                    .font(.subheadline.weight(.medium))
                    .foregroundStyle(Color.primary)
                }
            }
            .padding(.bottom, 6)
            if recent.isEmpty {
                Text("Nothing yet. Add one, paste a bank message, or import a CSV from ⋯ above.")
                    .font(.subheadline).foregroundStyle(.secondary).padding(.vertical, 10)
            }
            ForEach(Array(recent)) { e in
                Button { edit(e) } label: {
                    MoneyLine(e: e, who: store.book.person(e.payee)).padding(.vertical, 7)
                }
                .buttonStyle(.plain)
                .contextMenu {
                    Button { again(e) } label: { Label("Add again today", systemImage: "arrow.clockwise") }
                    Button { edit(e) } label: { Label("Edit", systemImage: "pencil") }
                    Button(role: .destructive) { delete(e) } label: { Label("Delete", systemImage: "trash") }
                }
            }
        }
        .padding(16)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MoneyLook.soft))
    }

    private var moreRows: some View {
        VStack(spacing: 0) {
            NavigationLink { MarketsHome() } label: {
                moreLabel("Markets", "chart.line.uptrend.xyaxis", "India and US prices, news, new issues, paper money")
            }
            .buttonStyle(.plain)
            Divider().padding(.leading, 50)
            moreLink("Report", "chart.bar", "Months, kinds, who got the most") { showReport = true }
            Divider().padding(.leading, 50)
            NavigationLink { MoneyPeople() } label: {
                moreLabel("People", "person.2", "Everyone you named, and what went between you")
            }
            .buttonStyle(.plain)
            Divider().padding(.leading, 50)
            NavigationLink { MoneyCats() } label: {
                moreLabel("Categories", "square.grid.2x2", "Your own, and which bucket each counts in")
            }
            .buttonStyle(.plain)
            Divider().padding(.leading, 50)
            NavigationLink { bankPage } label: {
                moreLabel("Bank messages & import", "message", "The automation, paste a message, CSV")
            }
            .buttonStyle(.plain)
        }
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MoneyLook.soft))
    }

    private var bankPage: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                glanceCard
                connectCard
            }
            .padding(16)
        }
        .background(Paper.page)
        .blackBar()
        .scrollDismissesKeyboard(.interactively)
        .navigationTitle("Bank messages").v2Bar()
        .navigationBarTitleDisplayMode(.inline)
        .toolbar(.visible, for: .navigationBar)
        .toolbar {
            ToolbarItemGroup(placement: .keyboard) {
                Spacer()
                Button("Done") { Keyboard.hide() }
            }
        }
    }

    private func moreLink(_ t: String, _ icon: String, _ sub: String, _ go: @escaping () -> Void) -> some View {
        Button {
            Haptic.tap()
            go()
        } label: { moreLabel(t, icon, sub) }
        .buttonStyle(.plain)
    }

    private func moreLabel(_ t: String, _ icon: String, _ sub: String) -> some View {
        HStack(spacing: 12) {
            Image(systemName: icon).font(.system(size: 15, weight: .regular)).frame(width: 26)
            VStack(alignment: .leading, spacing: 2) {
                Text(t).font(.system(size: 16, weight: .medium))
                Text(sub).font(.footnote).foregroundStyle(.secondary).lineLimit(1)
            }
            Spacer(minLength: 6)
            Image(systemName: "chevron.right").font(.footnote.weight(.semibold)).foregroundStyle(.tertiary)
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 13)
        .contentShape(Rectangle())
    }

    @ViewBuilder private var glanceCard: some View {
        let bals = store.book.balances.values.filter { !$0.limit }
        let cards = store.book.balances.values.filter(\.limit)
        let start = Calendar.current.startOfDay(for: Date())
        let next = store.book.dues.filter { ($0.on ?? $0.said) >= start }.min { ($0.on ?? $0.said) < ($1.on ?? $1.said) }
        if !bals.isEmpty || !cards.isEmpty || next != nil {
            HStack(spacing: 10) {
                if !bals.isEmpty {
                    MiniStat(label: "In \(bals.count) account\(bals.count == 1 ? "" : "s")",
                             value: MoneyFmt.short(bals.reduce(0) { $0 + $1.amount }), icon: "building.columns")
                }
                if !cards.isEmpty {
                    MiniStat(label: "Card limit left", value: MoneyFmt.short(cards.reduce(0) { $0 + $1.amount }), icon: "creditcard")
                }
                if let d = next {
                    MiniStat(label: "Due " + (d.on ?? d.said).formatted(.dateTime.day().month(.abbreviated)),
                             value: MoneyFmt.short(d.amount), icon: "bell")
                }
            }
            .contentShape(Rectangle())
            .onTapGesture { showReport = true }
        }
    }

    private var monthTitle: String {
        let f = DateFormatter()
        let sameYear = Calendar.current.isDate(month, equalTo: Date(), toGranularity: .year)
        f.dateFormat = sameYear ? "LLLL" : "LLLL yyyy"
        return f.string(from: month)
    }

    private func shift(_ n: Int) {
        guard let m = Calendar.current.date(byAdding: .month, value: n, to: month), m <= Date() else { return }
        withAnimation(.easeOut(duration: 0.2)) {
            month = MoneyMath.monthStart(m)
        }
        Haptic.tap()
    }

    private var lastSMS: MoneyEntry? { store.book.entries.filter { !$0.sms.isEmpty }.max { $0.at < $1.at } }

    private var connectLine: String {
        guard let e = lastSMS else { return "Log each payment by itself, from your bank's SMS" }
        return "On · last bank message " + MooLink.when(e.at)
    }

    private var connectCard: some View {
        VStack(alignment: .leading, spacing: 14) {
            Button {
                withAnimation(.easeOut(duration: 0.2)) { connectOpen.toggle() }
            } label: {
                HStack(spacing: 12) {
                    Image(systemName: "building.columns").font(.system(size: 16, weight: .semibold)).foregroundStyle(acc)
                        .frame(width: 38, height: 38).background(Circle().fill(acc.opacity(0.12)))
                    VStack(alignment: .leading, spacing: 2) {
                        Text("Connect your bank").font(.system(size: 16, weight: .semibold)).foregroundStyle(Color.primary)
                        Text(connectLine).font(.footnote).foregroundStyle(.secondary).lineLimit(2)
                    }
                    Spacer(minLength: 4)
                    Image(systemName: "chevron.down").font(.system(size: 13, weight: .semibold)).foregroundStyle(.secondary)
                        .rotationEffect(.degrees(connectOpen ? 180 : 0))
                }
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            if connectOpen {
                Text("Banks in India link to apps only through licensed companies, so Moo reads your bank's SMS alerts instead, here on the phone. Set it up once in the Shortcuts app:")
                    .font(.subheadline).fixedSize(horizontal: false, vertical: true)
                VStack(alignment: .leading, spacing: 11) {
                    ForEach(Array(MoneySteps.all.enumerated()), id: \.offset) { i, step in
                        HStack(alignment: .firstTextBaseline, spacing: 10) {
                            Text("\(i + 1)").font(.caption.weight(.semibold)).foregroundStyle(.white)
                                .frame(width: 22, height: 22).background(Circle().fill(acc))
                            Text(LocalizedStringKey(step)).font(.subheadline).fixedSize(horizontal: false, vertical: true)
                        }
                    }
                }
                Text("A message that two automations catch is logged once. OTPs, offers, reminders and failed payments are left out, and nothing leaves the phone.")
                    .font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                Button {
                    if let u = URL(string: "shortcuts://") { UIApplication.shared.open(u) }
                } label: {
                    Label("Open Shortcuts", systemImage: "arrow.up.forward.app")
                        .font(.subheadline.weight(.semibold)).foregroundStyle(acc)
                }
                .buttonStyle(.plain)
                Rectangle().fill(Paper.line).frame(height: 1)
                pasteBox
            }
        }
        .padding(16)
        .paperCard()
    }

    private var pasteBox: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text("Paste bank messages").font(.subheadline.weight(.semibold))
            TextField("Rs.450.00 debited from A/c XX1234…", text: $pasted, axis: .vertical)
                .lineLimit(3...6)
                .font(.subheadline)
                .padding(12)
                .paperCard(14)
            HStack(spacing: 10) {
                PasteButton(payloadType: String.self) { got in
                    let text = got.first ?? ""
                    Task { @MainActor in pasted = text }
                }
                .buttonBorderShape(.capsule)
                .labelStyle(.titleAndIcon)
                .tint(acc)
                Spacer()
                let empty = pasted.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
                Button { addPasted() } label: {
                    Text("Add it").font(.subheadline.weight(.semibold)).foregroundStyle(.white)
                        .padding(.horizontal, 20).padding(.vertical, 9)
                        .background(Pill().fill(acc))
                }
                .buttonStyle(ToolPress())
                .disabled(empty)
                .opacity(empty ? 0.4 : 1)
            }
            if !pasteNote.isEmpty {
                Text(pasteNote).font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            Text("Older payments").font(.subheadline.weight(.semibold)).padding(.top, 6)
            Text("Bring them in from a CSV: your bank statement's, or Moo's sample filled in. Payments already here are skipped.")
                .font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            HStack(spacing: 18) {
                Button { importing = true } label: {
                    Label("Import CSV", systemImage: "square.and.arrow.down").font(.subheadline.weight(.semibold))
                }
                ShareLink(item: MoneyCSV(entries: [], sample: true),
                          preview: SharePreview("Moo money sample (CSV)", image: Image(systemName: "tablecells"))) {
                    Label("Sample CSV", systemImage: "doc.text").font(.subheadline.weight(.semibold))
                }
                Spacer(minLength: 0)
            }
            .buttonStyle(.plain)
            .foregroundStyle(acc)
        }
    }

    private func importCSV(_ r: Result<URL, Error>) {
        guard case let .success(url) = r else { return }
        let open = url.startAccessingSecurityScopedResource()
        defer { if open { url.stopAccessingSecurityScopedResource() } }
        guard let data = try? Data(contentsOf: url) else { importNote = "Moo couldn't open that file."; return }
        let text = String(data: data, encoding: .utf8) ?? String(data: data, encoding: .isoLatin1) ?? ""
        let got = MoneyImport.read(text, payees: store.book.payees)
        guard !got.entries.isEmpty else {
            importNote = (got.why.isEmpty ? "No payments found in that file" : got.why) + ". The Sample CSV shows the columns Moo reads."
            return
        }
        var list = got.entries
        var ids: [String: String] = [:]
        for (n, inc) in got.newKinds.sorted(by: { $0.key < $1.key }) {
            let have = store.book.cats.first { $0.income == inc && $0.name.lowercased() == n.lowercased() }
            ids[(inc ? "in|" : "out|") + n] = have?.id ?? store.addCat(n, icon: "tag", income: inc, bucket: inc ? "" : "spent")
        }
        func real(_ k: String) -> String { k.hasPrefix("new:") ? ids[String(k.dropFirst(4))] ?? "other" : k }
        for i in list.indices {
            list[i].category = real(list[i].category)
            for j in list[i].parts.indices { list[i].parts[j].category = real(list[i].parts[j].category) }
        }
        let r = store.addMany(list)
        if !got.people.isEmpty { store.setPeople(got.people) }
        let dates = got.entries.map(\.at)
        var line = "\(r.added) payment\(r.added == 1 ? "" : "s") added"
        if let a = dates.min(), let b = dates.max() {
            line += " (" + a.formatted(.dateTime.month(.abbreviated).year()) + " to " + b.formatted(.dateTime.month(.abbreviated).year()) + ")"
        }
        var lines = [line]
        if r.same > 0 { lines.append("\(r.same) already in Money") }
        if got.skipped > 0 { lines.append("\(got.skipped) row\(got.skipped == 1 ? "" : "s") with no date or amount skipped") }
        if !got.newKinds.isEmpty { lines.append("New categories: " + got.newKinds.keys.sorted().joined(separator: ", ")) }
        if !got.people.isEmpty { lines.append("\(Set(got.people.values).count) people named") }
        importNote = lines.joined(separator: ". ") + "."
        Haptic.done()
    }

    private func addPasted() {
        let parts = pasted.replacingOccurrences(of: "\r", with: "").components(separatedBy: "\n\n")
            .map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }.filter { !$0.isEmpty }
        if parts.count > 1 {
            var got = 0, had = 0, no = 0
            for t in parts {
                switch store.addMessage(t) {
                case .logged, .due, .balance: got += 1
                case .same: had += 1
                case .skipped: no += 1
                }
            }
            pasteNote = "\(got) added" + (had > 0 ? ", \(had) already there" : "") + (no > 0 ? ", \(no) not payments" : "")
            if got > 0 { pasted = ""; Haptic.done() } else { Haptic.warn() }
            Keyboard.hide()
            return
        }
        let r = store.addMessage(pasted)
        pasteNote = r.line
        switch r {
        case .logged, .due, .balance:
            pasted = ""
            Haptic.done()
        case .same, .skipped:
            Haptic.warn()
        }
        Keyboard.hide()
    }

    private static let hm: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "HH:mm"
        return f
    }()

    private func undoBar(_ g: MoneyEntry) -> some View {
        HStack(spacing: 12) {
            Image(systemName: "trash").font(.system(size: 14, weight: .semibold)).foregroundStyle(.secondary)
            Text("Deleted \(g.payee.isEmpty ? MoneyKind.of(g.category).name : g.payee), \(MoneyFmt.rupees(g.amount))")
                .font(.subheadline).lineLimit(1)
            Spacer(minLength: 8)
            Button("Undo") {
                store.restore(g)
                gone = nil
                Haptic.tap()
            }
            .font(.subheadline.weight(.semibold))
            .foregroundStyle(acc)
        }
        .padding(.horizontal, 18).padding(.vertical, 13)
        .background(Pill().fill(Paper.card))
        .overlay(Pill().strokeBorder(Paper.line, lineWidth: 1))
        .shadow(color: .black.opacity(0.08), radius: 14, y: 4)
        .padding(.horizontal, 16).padding(.bottom, 8)
        .transition(.move(edge: .bottom).combined(with: .opacity))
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

    private func new(income: Bool) {
        editing = MoneyEditTarget(id: UUID().uuidString, entry: MoneyEntry(amount: 0, income: income, category: "other"), isNew: true)
    }

    private func edit(_ e: MoneyEntry) {
        editing = MoneyEditTarget(id: e.id, entry: e, isNew: false)
    }

    private func delete(_ e: MoneyEntry) {
        guard let g = store.remove(e.id) else { return }
        gone = g
        Haptic.tap()
    }
}

struct MoneyRing: View {
    let value: Double
    let color: Color

    var body: some View {
        let v = value.isFinite ? max(0, value) : 0
        ZStack {
            Circle().stroke(Color.primary.opacity(0.08), lineWidth: 10)
            Circle()
                .trim(from: 0, to: min(1, v))
                .stroke(v > 1 ? Skin.c(.red) : color, style: StrokeStyle(lineWidth: 10, lineCap: .round))
                .rotationEffect(.degrees(-90))
            VStack(spacing: 0) {
                Text("\(Int((v * 100).rounded()))%").font(.system(size: 19, weight: .semibold)).monospacedDigit()
                Text("of budget").font(.caption2).foregroundStyle(.secondary)
            }
        }
        .padding(5)
        .frame(width: 92, height: 92)
        .animation(.easeOut(duration: 0.5), value: v)
    }
}

struct MoneyDonut: View {
    let parts: [Double]
    let shade: (Int) -> Color
    var width: CGFloat = 24

    var body: some View {
        ZStack {
            Circle().stroke(Color.primary.opacity(0.06), lineWidth: width)
            ForEach(parts.indices, id: \.self) { i in
                let start = parts.prefix(i).reduce(0, +)
                let gap = parts.count > 1 ? 0.005 : 0
                Circle()
                    .trim(from: start, to: max(start, start + parts[i] - gap))
                    .stroke(shade(i), style: StrokeStyle(lineWidth: width, lineCap: .butt))
                    .rotationEffect(.degrees(-90))
            }
        }
        .padding(width / 2)
        .accessibilityHidden(true)
    }
}

struct MoneyBars: View {
    let values: [Double]
    let today: Int?
    let perDay: Double?
    let color: Color

    var body: some View {
        GeometryReader { g in
            let h = g.size.height
            let top = max(values.max() ?? 0, perDay ?? 0, 1)
            ZStack(alignment: .bottomLeading) {
                HStack(alignment: .bottom, spacing: 3) {
                    ForEach(values.indices, id: \.self) { i in
                        RoundedRectangle(cornerRadius: 3, style: .continuous)
                            .fill(fill(i))
                            .frame(height: values[i] > 0 ? max(4, h * CGFloat(values[i] / top)) : 4)
                            .frame(maxWidth: .infinity)
                    }
                }
                .frame(width: g.size.width, height: h, alignment: .bottom)
                if let p = perDay, p > 0 {
                    Path { path in
                        let y = h - h * CGFloat(p / top)
                        path.move(to: CGPoint(x: 0, y: y))
                        path.addLine(to: CGPoint(x: g.size.width, y: y))
                    }
                    .stroke(Color.primary.opacity(0.35), style: StrokeStyle(lineWidth: 1, dash: [3, 3]))
                }
            }
        }
        .accessibilityHidden(true)
    }

    private func fill(_ i: Int) -> Color {
        if values[i] <= 0 { return Color.primary.opacity(0.07) }
        if i == today { return color }
        return color.opacity(0.45)
    }
}

struct MoneyEditor: View {
    let target: MoneyEditTarget
    let onDelete: (MoneyEntry) -> Void
    @ObservedObject private var store = MoneyStore.shared
    @ObservedObject private var look = Look.shared
    @Environment(\.dismiss) private var dismiss
    @State private var e: MoneyEntry
    @State private var amountText: String
    @State private var picked: Bool
    @State private var others = true
    @State private var partText: [String: String]
    @State private var partPicked: Set<String> = [] // lines whose kind he chose himself
    @State private var who: String
    @State private var tagText: String
    @State private var newCat = false
    @State private var catName = ""
    @FocusState private var amountFocused: Bool

    init(target: MoneyEditTarget, onDelete: @escaping (MoneyEntry) -> Void) {
        self.target = target
        self.onDelete = onDelete
        _e = State(initialValue: target.entry)
        _amountText = State(initialValue: MoneyFmt.field(target.entry.amount))
        _picked = State(initialValue: !target.isNew)
        _partText = State(initialValue: Dictionary(target.entry.parts.map { ($0.id, MoneyFmt.field($0.amount)) }, uniquingKeysWith: { a, _ in a }))
        _who = State(initialValue: MoneyStore.shared.book.person(target.entry.payee))
        _tagText = State(initialValue: target.entry.tags.joined(separator: ", "))
    }

    private var acc: Color { look.accent.color }
    private var amount: Double? { MoneyFmt.parse(amountText) }
    private var kindChanged: Bool { !target.isNew && e.category != target.entry.category }
    private var title: String { target.isNew ? (e.income ? "Money in" : "Add expense") : "Edit" }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 14) {
                    Picker("Type", selection: $e.income) {
                        Text("Spent").tag(false)
                        Text("Money in").tag(true)
                    }
                    .pickerStyle(.segmented)
                    amountCard
                    kindCard
                    if e.category == "cardbill" && !target.isNew { billCard }
                    if !target.isNew && store.book.cardSpend(target.entry, cards: store.book.creditCards) {
                        Label("On card ··\(String(target.entry.account.suffix(4)))'s bill: counted there, not twice in Spent.",
                              systemImage: "creditcard")
                            .font(.footnote).foregroundStyle(.secondary).frame(maxWidth: .infinity, alignment: .leading)
                    }
                    partsCard
                    detailsCard
                    if !e.sms.isEmpty { smsCard }
                    if !target.isNew {
                        Button {
                            onDelete(target.entry)
                            dismiss()
                        } label: {
                            Label("Delete", systemImage: "trash").font(.system(size: 16, weight: .semibold)).foregroundStyle(Skin.c(.red))
                                .frame(maxWidth: .infinity, minHeight: 50)
                                .background(Pill().fill(Skin.c(.red).opacity(0.1)))
                        }
                        .buttonStyle(ToolPress())
                    }
                }
                .padding(16)
            }
            .background(Paper.page)
            .scrollDismissesKeyboard(.interactively)
            .navigationTitle(title).v2Bar()
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } }
                ToolbarItem(placement: .confirmationAction) {
                    Button("Save") { save() }.fontWeight(.semibold).disabled(amount == nil)
                }
                ToolbarItemGroup(placement: .keyboard) {
                    Spacer()
                    Button("Done") { Keyboard.hide() }
                }
            }
        }
        .tint(acc)
        .presentationDragIndicator(.visible)
        .task {
            guard target.isNew else { return }
            try? await Task.sleep(nanoseconds: 350_000_000)
            amountFocused = true
        }
        .onChange(of: e.income) { _, inc in
            if !picked && !e.payee.isEmpty {
                e.category = store.guess(payee: e.payee, income: inc)
            } else if !MoneyKind.fits(e.category, income: inc) {
                e.category = "other"
            }
        }
        .onChange(of: e.payee) { _, p in
            if !picked { e.category = store.guess(payee: p, income: e.income) }
        }
    }

    private var billCard: some View {
        let list = store.book.onBill(target.entry)
        let total = list.reduce(0.0) { $0 + $1.amount }
        var byKind: [String: Double] = [:]
        for x in list { for p in x.pieces { byKind[p.kind, default: 0] += p.amount } }
        let kinds = byKind.sorted { $0.value > $1.value }.prefix(4)
        return VStack(alignment: .leading, spacing: 10) {
            HStack {
                Text("On this bill").font(.system(size: 16, weight: .semibold))
                Spacer()
                if total > 0 { Text(MoneyFmt.rupees(total)).font(.subheadline.weight(.semibold)).monospacedDigit() }
            }
            if let c = MoneyBook.card(target.entry) {
                if list.isEmpty {
                    Text("No payments on card ··\(c) before this bill yet. Card payments (bank messages or a CSV) land here, not twice in Spent.")
                        .font(.subheadline).foregroundStyle(.secondary)
                } else {
                    Text(kinds.map { MoneyKind.of($0.key).name + " " + MoneyFmt.short($0.value) }.joined(separator: " · "))
                        .font(.subheadline).foregroundStyle(.secondary)
                }
            } else {
                Text("Put the card's last 4 digits in the note to see what this bill paid for.")
                    .font(.subheadline).foregroundStyle(.secondary)
            }
            ForEach(list) { x in MoneyLine(e: x, who: store.book.person(x.payee)) }
        }
        .padding(16)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).fill(MoneyLook.soft))
    }

    private var amountCard: some View {
        VStack(spacing: 4) {
            HStack(alignment: .firstTextBaseline, spacing: 4) {
                Text("₹").font(.system(size: 34, weight: .semibold)).foregroundStyle(.secondary)
                TextField("0", text: $amountText)
                    .keyboardType(.decimalPad)
                    .font(.system(size: 54, weight: .semibold).monospacedDigit())
                    .focused($amountFocused)
                    .fixedSize()
            }
            .frame(maxWidth: .infinity)
            Text(e.income ? "came in" : "spent").font(.footnote).foregroundStyle(.secondary)
        }
        .padding(.vertical, 20)
        .frame(maxWidth: .infinity)
        .paperCard()
        .contentShape(Rectangle())
        .onTapGesture { amountFocused = true }
    }

    private var kindCard: some View {
        VStack(alignment: .leading, spacing: 14) {
            Text("Kind").font(.subheadline.weight(.semibold)).foregroundStyle(.secondary)
            let sug = store.suggest(e)
            if (e.check || e.category == "other" || (target.isNew && !picked)) && sug != e.category && sug != "other"
                && MoneyKind.fits(sug, income: e.income) {
                Button {
                    e.category = sug
                    picked = true
                    Haptic.tap()
                } label: {
                    HStack(spacing: 10) {
                        Image(systemName: MoneyKind.of(sug).icon).font(.system(size: 14, weight: .semibold)).foregroundStyle(acc)
                        Text("Looks like \(MoneyKind.of(sug).name)").font(.subheadline.weight(.semibold)).foregroundStyle(Color.primary)
                        Spacer(minLength: 6)
                        Text("Use").font(.subheadline.weight(.semibold)).foregroundStyle(acc)
                    }
                    .padding(.horizontal, 14)
                    .padding(.vertical, 11)
                    .background(Pill().fill(acc.opacity(0.1)))
                }
                .buttonStyle(ToolPress())
            }
            LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 6), count: 5), spacing: 14) {
                ForEach(MoneyKind.list(income: e.income)) { k in
                    let on = e.category == k.id
                    Button {
                        e.category = k.id
                        picked = true
                        Haptic.tap()
                    } label: {
                        VStack(spacing: 6) {
                            Image(systemName: k.icon).font(.system(size: 17, weight: .semibold))
                                .foregroundStyle(on ? Color.white : acc)
                                .frame(width: 48, height: 48)
                                .background(Circle().fill(on ? acc : acc.opacity(0.12)))
                            Text(k.name).font(.caption).foregroundStyle(on ? Color.primary : Color.secondary)
                                .lineLimit(1).minimumScaleFactor(0.8)
                        }
                    }
                    .buttonStyle(ToolPress())
                    .accessibilityAddTraits(on ? .isSelected : [])
                }
                Button {
                    catName = ""
                    newCat = true
                } label: {
                    VStack(spacing: 6) {
                        Image(systemName: "plus").font(.system(size: 17, weight: .semibold))
                            .foregroundStyle(Color.primary)
                            .frame(width: 48, height: 48)
                            .background(Circle().fill(Color.primary.opacity(0.06)))
                        Text("New").font(.caption).foregroundStyle(Color.secondary)
                    }
                }
                .buttonStyle(ToolPress())
                .accessibilityLabel("New category")
            }
            .alert("New category", isPresented: $newCat) {
                TextField("Name, like Pets or Gifts", text: $catName)
                Button("Add") {
                    let n = catName.trimmingCharacters(in: .whitespacesAndNewlines)
                    guard !n.isEmpty else { return }
                    e.category = store.addCat(n, icon: "tag", income: e.income, bucket: e.income ? "" : "spent")
                    picked = true
                }
                Button("Cancel", role: .cancel) {}
            } message: {
                Text(e.income ? "A kind of money in of your own." : "It counts in Spent; move it to another bucket from Money › Categories.")
            }
            let n = store.others(like: e)
            if kindChanged && n > 0 {
                Toggle("Also the other \(n) from \(e.payee)", isOn: $others).font(.subheadline)
            }
            if !e.payee.isEmpty && kindChanged {
                Text("Moo remembers this for \(e.payee) next time.").font(.caption).foregroundStyle(.secondary)
            }
        }
        .padding(16)
        .paperCard()
    }

    private var partsCard: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                Text("Details").font(.subheadline.weight(.semibold)).foregroundStyle(.secondary)
                Spacer()
                Button { addPart() } label: {
                    Label("Add a line", systemImage: "plus").font(.subheadline.weight(.semibold))
                }
                .buttonStyle(.plain)
                .foregroundStyle(acc)
            }
            if e.parts.isEmpty {
                Text("Split it into what it was for, like a grocery bill's milk and rice, each with its own kind. Reports count each line in its kind.")
                    .font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            ForEach(e.parts) { p in partRow(p) }
            if !e.parts.isEmpty, let a = amount {
                let rest = a - partsUsed
                Text(abs(rest) < 0.005 ? "All of it split"
                     : rest > 0 ? "\(MoneyFmt.rupees(rest)) left in \(MoneyKind.of(e.category).name)"
                     : "\(MoneyFmt.rupees(-rest)) more than the payment")
                    .font(.footnote).foregroundStyle(rest < -0.005 ? Skin.c(.red) : Color.secondary)
            }
        }
        .padding(16)
        .paperCard()
    }

    private var partsUsed: Double { e.parts.reduce(0.0) { $0 + (MoneyFmt.parse(partText[$1.id] ?? "") ?? 0) } }

    private func partRow(_ p: MoneyPart) -> some View {
        let id = p.id
        let inc = e.income
        return HStack(spacing: 10) {
            Menu {
                ForEach(MoneyKind.list(income: inc)) { k in
                    Button {
                        setPart(id) { $0.category = k.id }
                        partPicked.insert(id)
                    } label: { Label(k.name, systemImage: k.icon) }
                }
            } label: {
                Image(systemName: MoneyKind.of(p.category).icon).font(.system(size: 14, weight: .semibold)).foregroundStyle(acc)
                    .frame(width: 34, height: 34).background(Circle().fill(acc.opacity(0.12)))
            }
            .accessibilityLabel("Kind: " + MoneyKind.of(p.category).name)
            TextField("What", text: Binding(
                get: { e.parts.first { $0.id == id }?.name ?? "" },
                set: { v in
                    let auto = !partPicked.contains(id) && !inc ? MoneyKind.match(v) : nil
                    setPart(id) { q in
                        q.name = v
                        if let auto { q.category = auto }
                    }
                }))
                .textInputAutocapitalization(.sentences)
            TextField("0", text: Binding(get: { partText[id] ?? "" }, set: { partText[id] = $0 }))
                .keyboardType(.decimalPad)
                .multilineTextAlignment(.trailing)
                .monospacedDigit()
                .frame(width: 84)
            Button {
                withAnimation(.easeOut(duration: 0.15)) { e.parts.removeAll { $0.id == id } }
                partText[id] = nil
            } label: {
                Image(systemName: "minus.circle.fill").font(.system(size: 18)).foregroundStyle(.tertiary)
            }
            .buttonStyle(.plain)
            .accessibilityLabel("Remove line")
        }
    }

    private func setPart(_ id: String, _ change: (inout MoneyPart) -> Void) {
        guard let i = e.parts.firstIndex(where: { $0.id == id }) else { return }
        var p = e.parts[i]
        change(&p)
        e.parts[i] = p
    }

    private func addPart() {
        let p = MoneyPart(category: e.category)
        if let a = amount, a - partsUsed > 0.005 { partText[p.id] = MoneyFmt.field(a - partsUsed) }
        withAnimation(.easeOut(duration: 0.15)) { e.parts.append(p) }
        Haptic.tap()
    }

    private var detailsCard: some View {
        VStack(spacing: 0) {
            field(e.income ? "From" : "Paid to") {
                TextField(e.income ? "Who paid you" : "A shop, an app, a person", text: $e.payee)
                    .multilineTextAlignment(.trailing)
                    .textInputAutocapitalization(.words)
            }
            if !e.payee.trimmingCharacters(in: .whitespaces).isEmpty {
                Rectangle().fill(Paper.line).frame(height: 1)
                field("Who is it") {
                    TextField("Brother, Mum, Company…", text: $who)
                        .multilineTextAlignment(.trailing)
                        .textInputAutocapitalization(.words)
                }
            }
            let saved = target.isNew ? "" : store.book.person(target.entry.payee)
            if !saved.isEmpty {
                Rectangle().fill(Paper.line).frame(height: 1)
                NavigationLink { MoneyAll.person(saved) } label: { profileRow(saved) }
                    .buttonStyle(.plain)
            }
            Rectangle().fill(Paper.line).frame(height: 1)
            field("Note") {
                TextField("Optional", text: $e.note).multilineTextAlignment(.trailing)
            }
            Rectangle().fill(Paper.line).frame(height: 1)
            field("Tags") {
                TextField("trip, office", text: $tagText)
                    .multilineTextAlignment(.trailing)
                    .textInputAutocapitalization(.never)
            }
            Rectangle().fill(Paper.line).frame(height: 1)
            VStack(alignment: .leading, spacing: 10) {
                Text("Paid by")
                ChipPicker(items: MoneyWay.all, pick: $e.way) { MoneyWay.name($0) }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.vertical, 12)
            Rectangle().fill(Paper.line).frame(height: 1)
            DatePicker("When", selection: $e.at, in: ...Date(), displayedComponents: [.date, .hourAndMinute])
                .padding(.vertical, 8)
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 4)
        .paperCard()
    }

    private func field<V: View>(_ label: String, @ViewBuilder _ input: () -> V) -> some View {
        HStack(spacing: 12) {
            Text(label)
            Spacer(minLength: 8)
            input()
        }
        .padding(.vertical, 13)
    }

    private func profileRow(_ who: String) -> some View {
        let n = store.book.entries.filter { store.book.person($0.payee) == who }.count
        return HStack(spacing: 10) {
            Text(String(who.prefix(1)).uppercased()).font(.system(size: 13, weight: .semibold)).foregroundStyle(Color.black)
                .frame(width: 28, height: 28).background(Circle().fill(MoneyLook.lime))
            Text(who + "'s profile").lineLimit(1)
            Spacer(minLength: 8)
            Text("\(n) payment\(n == 1 ? "" : "s")").foregroundStyle(.secondary).monospacedDigit()
            Image(systemName: "chevron.right").font(.caption.weight(.semibold)).foregroundStyle(.tertiary)
        }
        .padding(.vertical, 11)
        .contentShape(Rectangle())
    }

    private var smsCard: some View {
        ToolCard(title: "From your bank") {
            Text(e.sms).font(.footnote).foregroundStyle(.secondary).textSelection(.enabled)
                .fixedSize(horizontal: false, vertical: true)
            let facts = [e.account.isEmpty ? "" : "Account or card ••" + e.account, e.ref.isEmpty ? "" : "Ref " + e.ref]
                .filter { !$0.isEmpty }
            if !facts.isEmpty { Text(facts.joined(separator: " · ")).font(.caption).foregroundStyle(.secondary) }
        }
    }

    private func save() {
        guard let a = amount else { return }
        var x = e
        x.amount = a
        x.payee = BankSMS.clean(x.payee)
        x.note = x.note.trimmingCharacters(in: .whitespacesAndNewlines)
        x.parts = e.parts.compactMap { p in
            var p = p
            p.amount = MoneyFmt.parse(partText[p.id] ?? "") ?? 0
            p.name = p.name.trimmingCharacters(in: .whitespacesAndNewlines)
            return p.amount > 0 ? p : nil
        }
        var seen = Set<String>()
        x.tags = tagText.split(whereSeparator: { $0 == "," || $0 == "#" }).map {
            $0.trimmingCharacters(in: .whitespaces).lowercased()
        }.filter { !$0.isEmpty && seen.insert($0).inserted }
        if target.isNew {
            store.add(x, remember: picked)
        } else {
            store.update(x, others: kindChanged && others)
        }
        if !x.payee.isEmpty && who.trimmingCharacters(in: .whitespaces) != store.book.person(x.payee) {
            store.setPerson(x.payee, who)
        }
        Haptic.done()
        dismiss()
    }
}

struct MoneyCSV: Transferable, Sendable {
    let entries: [MoneyEntry]
    var sample = false
    var people: [String: String] = [:]

    static var transferRepresentation: some TransferRepresentation {
        FileRepresentation(exportedContentType: .commaSeparatedText) { (csv: MoneyCSV) in
            let f = DateFormatter()
            f.locale = Locale(identifier: "en_US_POSIX")
            f.dateFormat = "yyyy-MM-dd"
            let name = csv.sample ? "Moo money sample.csv" : "Moo money \(f.string(from: Date())).csv"
            let url = FileManager.default.temporaryDirectory.appendingPathComponent(name)
            try Data((csv.sample ? MoneyImport.sample : MoneyCSV.text(csv.entries, people: csv.people)).utf8).write(to: url, options: .atomic)
            return SentTransferredFile(url)
        }
    }

    static func text(_ entries: [MoneyEntry], people: [String: String] = [:]) -> String {
        let day = DateFormatter(), time = DateFormatter()
        day.locale = Locale(identifier: "en_US_POSIX")
        day.dateFormat = "yyyy-MM-dd"
        time.locale = Locale(identifier: "en_US_POSIX")
        time.dateFormat = "HH:mm"
        var rows = ["Date,Time,Type,Amount,Kind,Payee,Paid by,Account,Note,Ref,Details,Who,Tags"]
        for e in entries.sorted(by: { $0.at < $1.at }) {
            let cells = [day.string(from: e.at), time.string(from: e.at), e.income ? "Money in" : "Spent",
                         String(format: "%.2f", e.amount), MoneyKind.of(e.category).name, e.payee, MoneyWay.name(e.way),
                         e.account, e.note, e.ref,
                         e.parts.map { "\($0.name) \(String(format: "%g", $0.amount))" }.joined(separator: "; "),
                         people[BankSMS.clean(e.payee).lowercased()] ?? "", e.tags.joined(separator: ", ")]
            rows.append(cells.map(cell).joined(separator: ","))
        }
        return rows.joined(separator: "\r\n") + "\r\n"
    }

    private static func cell(_ s: String) -> String {
        var t = s
        if let f = t.first, "=+-@".contains(f) { t = "'" + t }
        guard t.contains(where: { $0 == "," || $0 == "\"" || $0 == "\n" || $0 == "\r" }) else { return t }
        return "\"" + t.replacingOccurrences(of: "\"", with: "\"\"") + "\""
    }
}
