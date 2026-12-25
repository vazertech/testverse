import SwiftUI

struct MoneyFilter: Equatable {
    var type = 0
    var span = 0
    var from = MoneyMath.monthStart(Date())
    var to = Date()
    var kinds: Set<String> = []
    var buckets: Set<String> = []
    var people: Set<String> = []
    var accounts: Set<String> = []
    var ways: Set<String> = []
    var tags: Set<String> = []
    var minText = ""
    var maxText = ""
    var unmapped = false
    var noted = false
    var moved = true
    var sort = 0

    static let spans = ["All time", "This month", "Last month", "3 months", "This year", "Dates"]

    var count: Int {
        [type != 0, span != 0, !kinds.isEmpty, !buckets.isEmpty, !people.isEmpty, !accounts.isEmpty, !ways.isEmpty,
         !tags.isEmpty, !minText.isEmpty || !maxText.isEmpty, unmapped, noted, !moved].filter { $0 }.count
    }

    var range: (Date, Date)? {
        let cal = Calendar.current, now = Date()
        let m = MoneyMath.monthStart(now)
        switch span {
        case 1: return (m, now)
        case 2: return (cal.date(byAdding: .month, value: -1, to: m) ?? m, m.addingTimeInterval(-1))
        case 3: return (cal.date(byAdding: .month, value: -2, to: m) ?? m, now)
        case 4: return (cal.date(from: cal.dateComponents([.year], from: now)) ?? m, now)
        case 5: return (cal.startOfDay(for: from), cal.date(bySettingHour: 23, minute: 59, second: 59, of: to) ?? to)
        default: return nil
        }
    }

    func keeps(_ e: MoneyEntry, _ b: MoneyBook) -> Bool {
        if type == 1 && e.income || type == 2 && !e.income { return false }
        if let r = range, e.at < r.0 || e.at > r.1 { return false }
        if !moved && MoneyKind.moved(e.category) { return false }
        if !kinds.isEmpty && !kinds.contains(e.category) && !e.parts.contains(where: { kinds.contains($0.category) }) { return false }
        if !buckets.isEmpty && (e.income || !buckets.contains(b.bucket(of: e.category))) { return false }
        if !people.isEmpty && !people.contains(b.person(e.payee)) { return false }
        if !accounts.isEmpty && !accounts.contains(e.account) { return false }
        if !ways.isEmpty && !ways.contains(e.way) { return false }
        if !tags.isEmpty && tags.isDisjoint(with: e.tags) { return false }
        if let lo = MoneyFmt.parse(minText), e.amount < lo { return false }
        if let hi = MoneyFmt.parse(maxText), e.amount > hi { return false }
        if unmapped && !MoneyAll.unmapped(e) { return false }
        if noted && e.note.isEmpty { return false }
        return true
    }
}

enum MoneySearch {
    static func keeps(_ e: MoneyEntry, _ q: String, _ b: MoneyBook) -> Bool {
        let t = q.trimmingCharacters(in: .whitespaces).lowercased()
        guard !t.isEmpty else { return true }
        let num = t.replacingOccurrences(of: ",", with: "").replacingOccurrences(of: "₹", with: "")
        if let r = num.range(of: #"^\s*([<>])=?\s*(\d+(\.\d+)?)\s*$"#, options: .regularExpression) {
            let s = String(num[r]).trimmingCharacters(in: .whitespaces)
            let v = Double(s.drop { !$0.isNumber }) ?? 0
            return s.hasPrefix(">") ? e.amount >= v : e.amount <= v
        }
        if num.range(of: #"^\d+(\.\d+)?\s*-\s*\d+(\.\d+)?$"#, options: .regularExpression) != nil {
            let p = num.split(separator: "-").compactMap { Double($0.trimmingCharacters(in: .whitespaces)) }
            if p.count == 2 { return e.amount >= min(p[0], p[1]) && e.amount <= max(p[0], p[1]) }
        }
        if num.range(of: #"^\d+(\.\d+)?$"#, options: .regularExpression) != nil {
            let whole = String(Int(e.amount.rounded(.down)))
            if whole.contains(num.split(separator: ".").first.map(String.init) ?? num) { return true }
        }
        let hay = [e.payee, e.note, e.tags.joined(separator: " "), MoneyKind.of(e.category).name, b.person(e.payee), e.account,
                   e.bank, e.ref, MoneyWay.name(e.way), e.via, e.parts.map(\.name).joined(separator: " ")]
            .joined(separator: " ").lowercased()
        return t.split(separator: " ").allSatisfy { hay.contains($0) }
    }
}

struct MoneyAll: View {
    @ObservedObject private var store = MoneyStore.shared
    @State private var query = ""
    @State private var filter: MoneyFilter
    @State private var showFilters = false
    @State private var editing: MoneyEditTarget?
    @State private var profile: String?
    private let title: String

    init(filter: MoneyFilter = MoneyFilter(), title: String = "All payments") {
        _filter = State(initialValue: filter)
        self.title = title
    }

    static func person(_ who: String) -> MoneyAll {
        var f = MoneyFilter()
        f.people = [who]
        return MoneyAll(filter: f, title: who)
    }

    static func unmapped(_ e: MoneyEntry) -> Bool { e.check || (e.category == "other" && e.parts.isEmpty) }

    var body: some View {
        let b = store.book
        let list = sorted(b.entries.filter { filter.keeps($0, b) && MoneySearch.keeps($0, query, b) })
        let out = list.filter { !$0.income && !MoneyKind.moved($0.category) }.reduce(0) { $0 + $1.amount }
        let inn = list.filter { $0.income && !MoneyKind.moved($0.category) }.reduce(0) { $0 + $1.amount }
        List {
            Group {
                quickRow
                HStack(spacing: 10) {
                    MiniStat(label: "Payments", value: "\(list.count)", icon: "list.bullet")
                    MiniStat(label: "Out", value: MoneyFmt.short(out), icon: "arrow.up.right")
                    MiniStat(label: "In", value: MoneyFmt.short(inn), icon: "arrow.down.left", tint: MoneyLook.inInk)
                }
            }
            .listRowInsets(EdgeInsets(top: 6, leading: 16, bottom: 6, trailing: 16))
            .listRowSeparator(.hidden)
            .listRowBackground(Color.clear)
            if filter.sort == 0 || filter.sort == 1 {
                ForEach(days(list)) { d in
                    Section {
                        ForEach(d.items) { e in line(e) }
                    } header: {
                        dayHead(d.day, d.items)
                    }
                }
            } else {
                ForEach(list) { e in line(e) }
            }
            if list.isEmpty {
                Text(b.entries.isEmpty ? "No payments yet." : "Nothing matches. Clear a filter or the search.")
                    .font(.subheadline).foregroundStyle(.secondary)
                    .frame(maxWidth: .infinity).padding(.vertical, 40)
                    .listRowSeparator(.hidden).listRowBackground(Color.clear)
            }
        }
        .listStyle(.plain)
        .paperList()
        .blackBar()
        .navigationTitle(title).v2Bar()
        .navigationBarTitleDisplayMode(.inline)
        .toolbar(.visible, for: .navigationBar)
        .searchable(text: $query, placement: .navigationBarDrawer(displayMode: .always), prompt: "Payee, note, #tag, person or ₹ amount")
        .sheet(isPresented: $showFilters) { MoneyFilterSheet(filter: $filter).presentationDetents([.large]) }
        .sheet(item: $editing) { t in MoneyEditor(target: t) { e in store.remove(e.id) } }
        .navigationDestination(item: $profile) { w in MoneyAll.person(w) }
    }

    private var quickRow: some View {
        let sorts = ["Newest", "Oldest", "Largest", "Smallest"]
        let open = store.book.entries.filter(Self.unmapped).count
        return FilterRow {
            FilterMore(count: filter.count) { showFilters = true }
            FilterMenu(title: sorts[min(max(filter.sort, 0), 3)], on: filter.sort != 0) {
                ForEach(0..<4, id: \.self) { i in FilterTick(title: sorts[i], on: filter.sort == i) { filter.sort = i } }
            }
            FilterPill(title: "Spent", on: filter.type == 1) { filter.type = filter.type == 1 ? 0 : 1 }
            FilterPill(title: "Money in", on: filter.type == 2) { filter.type = filter.type == 2 ? 0 : 2 }
            FilterPill(title: "This month", on: filter.span == 1) { filter.span = filter.span == 1 ? 0 : 1 }
            FilterPill(title: "Last month", on: filter.span == 2) { filter.span = filter.span == 2 ? 0 : 2 }
            FilterPill(title: "To people", on: filter.kinds == ["people"]) {
                filter.kinds = filter.kinds == ["people"] ? [] : ["people"]
            }
            FilterPill(title: "No kind yet", count: open > 0 ? open : nil, on: filter.unmapped) { filter.unmapped.toggle() }
            if filter.count > 0 || filter.sort != 0 { FilterClear { filter = MoneyFilter() } }
        }
    }

    private func sorted(_ l: [MoneyEntry]) -> [MoneyEntry] {
        switch filter.sort {
        case 1: return l.sorted { $0.at < $1.at }
        case 2: return l.sorted { $0.amount > $1.amount }
        case 3: return l.sorted { $0.amount < $1.amount }
        default: return l.sorted { $0.at > $1.at }
        }
    }

    private struct Day: Identifiable {
        let day: Date
        var items: [MoneyEntry]
        var id: Date { day }
    }

    private func days(_ l: [MoneyEntry]) -> [Day] {
        var out: [Day] = []
        let cal = Calendar.current
        for e in l {
            let d = cal.startOfDay(for: e.at)
            if let last = out.last, last.day == d { out[out.count - 1].items.append(e) } else { out.append(Day(day: d, items: [e])) }
        }
        return out
    }

    private func dayHead(_ d: Date, _ l: [MoneyEntry]) -> some View {
        let out = l.filter { !$0.income && !MoneyKind.moved($0.category) }.reduce(0) { $0 + $1.amount }
        return HStack {
            Text(Calendar.current.isDateInToday(d) ? "Today" : Calendar.current.isDateInYesterday(d) ? "Yesterday"
                 : d.formatted(.dateTime.weekday(.abbreviated).day().month(.abbreviated).year()))
            Spacer()
            if out > 0 { Text(MoneyFmt.rupees(out)) }
        }
        .font(.footnote.weight(.semibold))
        .foregroundStyle(.secondary)
        .textCase(nil)
    }

    private func line(_ e: MoneyEntry) -> some View {
        let who = store.book.person(e.payee)
        var open: ((String) -> Void)? = nil
        if !who.isEmpty && filter.people != [who] { open = { w in profile = w } }
        return MoneyLine(e: e, who: who, openWho: open)
            .contentShape(Rectangle())
            .onTapGesture { editing = MoneyEditTarget(id: e.id, entry: e, isNew: false) }
            .swipeActions(edge: .trailing, allowsFullSwipe: false) {
                Button(role: .destructive) { store.remove(e.id) } label: { Label("Delete", systemImage: "trash") }
            }
            .contextMenu {
                Menu {
                    ForEach(MoneyKind.list(income: e.income)) { k in
                        Button { var x = e; x.category = k.id; store.update(x) } label: { Label(k.name, systemImage: k.icon) }
                    }
                } label: { Label("Kind: " + MoneyKind.of(e.category).name, systemImage: "square.grid.2x2") }
                Button { editing = MoneyEditTarget(id: e.id, entry: e, isNew: false) } label: { Label("Edit", systemImage: "pencil") }
                Button(role: .destructive) { store.remove(e.id) } label: { Label("Delete", systemImage: "trash") }
            }
            .listRowInsets(EdgeInsets(top: 6, leading: 16, bottom: 6, trailing: 16))
            .listRowBackground(Color.clear)
            .listRowSeparatorTint(Paper.line)
    }
}

enum MoneyLook {
    static var lime: Color { Skin.v2 ? Skin.soft2 : classicLime }
    private static let classicLime = Color(red: 0.82, green: 0.96, blue: 0.2)
    static let ink = Color.primary
    static var inInk: Color { Skin.v2 ? Skin.ink : classicIn }
    private static let classicIn = Color(red: 0.07, green: 0.53, blue: 0.25)
    static let soft = Color.primary.opacity(0.06)
    static let solid = Color.primary
    static let onSolid = Color(uiColor: .systemBackground)
}

struct MoneyLine: View {
    let e: MoneyEntry
    var who = ""
    var openWho: ((String) -> Void)? = nil

    var body: some View {
        let k = MoneyKind.of(e.category)
        HStack(spacing: 12) {
            Image(systemName: k.icon).font(.system(size: 15, weight: .semibold)).foregroundStyle(MoneyLook.ink)
                .frame(width: 40, height: 40).background(Circle().fill(MoneyLook.soft))
                .overlay(alignment: .topTrailing) {
                    if MoneyAll.unmapped(e) { Circle().fill(Skin.c(.orange)).frame(width: 9, height: 9) }
                }
            VStack(alignment: .leading, spacing: 2) {
                HStack(spacing: 6) {
                    Text(e.payee.isEmpty ? k.name : e.payee).font(.system(size: 16, weight: .medium)).lineLimit(1)
                    if !who.isEmpty { whoChip }
                }
                Text(sub).font(.footnote).foregroundStyle(.secondary).lineLimit(1)
            }
            Spacer(minLength: 8)
            Text((e.income ? "+" : "−") + MoneyFmt.rupees(e.amount)).font(.system(size: 16, weight: .medium)).monospacedDigit()
                .foregroundStyle(e.income ? MoneyLook.inInk : Color.primary)
        }
    }

    @ViewBuilder private var whoChip: some View {
        let same = who.lowercased() == e.payee.lowercased()
        if !same || openWho != nil {
            let face = HStack(spacing: 3) {
                if same { Image(systemName: "person.fill").font(.system(size: 10, weight: .semibold)) } else { Text(who) }
                if openWho != nil { Image(systemName: "chevron.right").font(.system(size: 8, weight: .bold)) }
            }
            .font(.caption.weight(.semibold)).padding(.horizontal, 7).padding(.vertical, 2)
            .background(Pill().fill(MoneyLook.lime)).foregroundStyle(Color.black).lineLimit(1)
            if let openWho {
                Button { openWho(who) } label: { face.contentShape(Pill()) }
                    .buttonStyle(.borderless)
                    .accessibilityLabel("\(who)'s profile")
            } else {
                face
            }
        }
    }

    private var sub: String {
        var p: [String] = []
        if !e.payee.isEmpty { p.append(MoneyKind.of(e.category).name) }
        p.append(e.at.formatted(.dateTime.hour().minute()))
        if !e.tags.isEmpty { p.append(e.tags.map { "#" + $0 }.joined(separator: " ")) }
        if !e.note.isEmpty { p.append(e.note) }
        return p.joined(separator: " · ")
    }
}

struct MoneyFilterSheet: View {
    @Binding var filter: MoneyFilter
    @ObservedObject private var store = MoneyStore.shared
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        let b = store.book
        let people = Array(Set(b.people.values)).sorted()
        let accounts = Array(Set(b.entries.map(\.account).filter { !$0.isEmpty })).sorted()
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 22) {
                    group("Type") {
                        Picker("Type", selection: $filter.type) {
                            Text("All").tag(0)
                            Text("Out").tag(1)
                            Text("In").tag(2)
                        }
                        .pickerStyle(.segmented)
                    }
                    group("When") {
                        multiOne(MoneyFilter.spans.indices.map { Pick(id: String($0), name: MoneyFilter.spans[$0]) }, String(filter.span)) {
                            filter.span = Int($0) ?? 0
                        }
                        if filter.span == 5 {
                            DatePicker("From", selection: $filter.from, in: ...Date(), displayedComponents: .date)
                            DatePicker("To", selection: $filter.to, in: ...Date(), displayedComponents: .date)
                        }
                    }
                    group("Amount (₹)") {
                        HStack(spacing: 10) {
                            TextField("At least", text: $filter.minText).keyboardType(.decimalPad).padding(12)
                                .background(RoundedRectangle(cornerRadius: Skin.r(12)).fill(MoneyLook.soft))
                            TextField("At most", text: $filter.maxText).keyboardType(.decimalPad).padding(12)
                                .background(RoundedRectangle(cornerRadius: Skin.r(12)).fill(MoneyLook.soft))
                        }
                    }
                    group("Only") {
                        Toggle("No kind yet", isOn: $filter.unmapped)
                        Toggle("With a note", isOn: $filter.noted)
                        Toggle("Transfers between my accounts", isOn: $filter.moved)
                    }
                    group("Buckets") {
                        multi(b.allBuckets.map { Pick(id: $0.id, name: $0.name) }, $filter.buckets)
                    }
                    group("Kinds") {
                        multi((MoneyKind.list(income: false) + MoneyKind.list(income: true).filter { k in !MoneyKind.list(income: false).contains { $0.id == k.id } })
                            .map { Pick(id: $0.id, name: $0.name) }, $filter.kinds)
                    }
                    if !people.isEmpty {
                        group("People") { multi(people.map { Pick(id: $0, name: $0) }, $filter.people) }
                    }
                    if !accounts.isEmpty {
                        group("Accounts") { multi(accounts.map { Pick(id: $0, name: "••" + $0) }, $filter.accounts) }
                    }
                    group("Paid by") { multi(MoneyWay.all.map { Pick(id: $0, name: MoneyWay.name($0)) }, $filter.ways) }
                    if !store.tags.isEmpty {
                        group("Tags") { multi(store.tags.prefix(40).map { Pick(id: $0, name: "#" + $0) }, $filter.tags) }
                    }
                    group("Order") {
                        Picker("Order", selection: $filter.sort) {
                            Text("Newest").tag(0)
                            Text("Oldest").tag(1)
                            Text("Largest").tag(2)
                            Text("Smallest").tag(3)
                        }
                        .pickerStyle(.segmented)
                    }
                }
                .padding(16)
            }
            .background(Paper.page)
            .navigationTitle("Filters").v2Bar()
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Clear") { filter = MoneyFilter() } }
                ToolbarItem(placement: .confirmationAction) { Button("Done") { dismiss() }.fontWeight(.semibold) }
            }
        }
    }

    private func group<C: View>(_ title: String, @ViewBuilder _ c: () -> C) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            Text(title).font(.subheadline.weight(.semibold)).foregroundStyle(.secondary)
            c()
        }
    }

    private struct Pick: Identifiable {
        let id: String
        let name: String
    }

    private func multiOne(_ items: [Pick], _ on: String, _ pick: @escaping (String) -> Void) -> some View {
        LazyVGrid(columns: [GridItem(.adaptive(minimum: 98), spacing: 8)], alignment: .leading, spacing: 8) {
            ForEach(items) { i in
                pill(i.name, on == i.id) { pick(i.id) }
            }
        }
    }

    private func multi(_ items: [Pick], _ set: Binding<Set<String>>) -> some View {
        LazyVGrid(columns: [GridItem(.adaptive(minimum: 98), spacing: 8)], alignment: .leading, spacing: 8) {
            ForEach(items) { i in
                pill(i.name, set.wrappedValue.contains(i.id)) {
                    if set.wrappedValue.contains(i.id) { set.wrappedValue.remove(i.id) } else { set.wrappedValue.insert(i.id) }
                }
            }
        }
    }

    private func pill(_ t: String, _ on: Bool, _ go: @escaping () -> Void) -> some View {
        Button {
            Haptic.tap()
            go()
        } label: {
            Text(t).font(.subheadline.weight(.semibold)).lineLimit(1).minimumScaleFactor(0.8)
                .foregroundStyle(on ? MoneyLook.onSolid : Color.primary)
                .frame(maxWidth: .infinity)
                .padding(.vertical, 9)
                .background(Pill().fill(on ? MoneyLook.solid : MoneyLook.soft))
        }
        .buttonStyle(.plain)
    }
}
