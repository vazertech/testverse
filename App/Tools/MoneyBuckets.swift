import SwiftUI

struct BucketOpen: Identifiable {
    var bucket: MoneyBucket
    var isNew: Bool
    var id: String { (isNew ? "new-" : "") + bucket.id }
}

struct MoneyBucketSheet: View {
    let bucket: MoneyBucket?
    @ObservedObject private var store = MoneyStore.shared
    @Environment(\.dismiss) private var dismiss
    @State private var name: String
    @State private var icon: String
    @State private var planText: String
    @State private var askRemove = false

    init(bucket: MoneyBucket?) {
        self.bucket = bucket
        _name = State(initialValue: bucket?.name ?? "")
        _icon = State(initialValue: bucket?.icon ?? MoneyBucket.icons[0])
        let p = bucket.map { MoneyStore.shared.book.plan($0.id) } ?? 0
        _planText = State(initialValue: p > 0 ? MoneyFmt.field(p) : "")
    }

    private var builtIn: Bool { bucket.map { b in MoneyBucket.builtIn.contains { $0.id == b.id } } ?? false }
    private var isSaved: Bool { bucket?.id == "saved" }
    private var planHint: String { isSaved ? "No goal" : "No plan" }

    private var planNote: String {
        switch bucket?.id ?? "" {
        case "spent": return "This is your monthly budget."
        case "saved": return "What you mean to keep of each month's money in. Savings (tap Saved on the Money page) shows every month against it."
        default: return "Its row under Buckets on the Money page shows how much of it this month has used."
        }
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 18) {
                    if !builtIn {
                        VStack(alignment: .leading, spacing: 10) {
                            TextField("Name, like Family or Trips", text: $name)
                                .font(.system(size: 17, weight: .semibold))
                                .textInputAutocapitalization(.words)
                                .padding(14)
                                .background(RoundedRectangle(cornerRadius: Skin.r(16), style: .continuous).fill(MoneyLook.soft))
                            LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 10), count: 6), spacing: 10) {
                                ForEach(MoneyBucket.icons, id: \.self) { i in
                                    Button { icon = i } label: {
                                        Image(systemName: i).font(.system(size: 17, weight: .semibold))
                                            .foregroundStyle(icon == i ? Color.black : Color.primary)
                                            .frame(width: 46, height: 46)
                                            .background(Circle().fill(icon == i ? MoneyLook.lime : MoneyLook.soft))
                                    }
                                    .buttonStyle(.plain)
                                    .accessibilityLabel(i)
                                    .accessibilityAddTraits(icon == i ? .isSelected : [])
                                }
                            }
                        }
                    }
                    VStack(alignment: .leading, spacing: 6) {
                        Text(isSaved ? "Savings goal for a month" : "Plan for a month").font(.system(size: 16, weight: .semibold))
                        HStack {
                            Text("₹").font(.title2.weight(.semibold)).foregroundStyle(.secondary)
                            TextField(planHint, text: $planText).keyboardType(.numberPad).font(.title2.weight(.semibold))
                        }
                        .padding(14)
                        .background(RoundedRectangle(cornerRadius: Skin.r(16), style: .continuous).fill(MoneyLook.soft))
                        Text(planNote).font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                    }
                    if let b = bucket { kinds(b) }
                    if let b = bucket, !builtIn {
                        Button(role: .destructive) { askRemove = true } label: {
                            Text("Remove this bucket").font(.system(size: 16, weight: .medium)).frame(maxWidth: .infinity).padding(.vertical, 14)
                        }
                        .confirmationDialog("Remove \(b.name)?", isPresented: $askRemove, titleVisibility: .visible) {
                            Button("Remove", role: .destructive) {
                                store.removeBucket(b.id)
                                dismiss()
                            }
                        } message: {
                            Text("Its kinds count in Spent again. Payments stay as they are.")
                        }
                    }
                }
                .padding(16)
            }
            .background(Paper.page)
            .navigationTitle(bucket == nil ? "New bucket" : (builtIn ? bucket!.name : "Bucket")).v2Bar()
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } }
                ToolbarItem(placement: .confirmationAction) {
                    Button(bucket == nil ? "Add" : "Save") { save() }
                        .disabled(!builtIn && name.trimmingCharacters(in: .whitespaces).isEmpty)
                }
            }
        }
    }

    @ViewBuilder private func kinds(_ b: MoneyBucket) -> some View {
        let st = MoneyStats(book: store.book, month: Date())
        let here = MoneyKind.list(income: false).filter { store.book.bucket(of: $0.id) == b.id }
        let used = Dictionary(st.slices.map { ($0.id, $0.amount) }, uniquingKeysWith: +)
        VStack(alignment: .leading, spacing: 8) {
            Text(b.id == "saved" ? "Put into savings (counts as saved)" : "Counts in it").font(.system(size: 16, weight: .semibold))
            if here.isEmpty {
                Text("No kind yet. Pick one for it in Money › Categories.").font(.subheadline).foregroundStyle(.secondary)
            }
            ForEach(here) { k in
                HStack(spacing: 10) {
                    Image(systemName: k.icon).font(.system(size: 14, weight: .semibold)).frame(width: 30, height: 30)
                        .background(Circle().fill(MoneyLook.soft))
                    Text(k.name)
                    Spacer()
                    Text(used[k.id].map(MoneyFmt.short) ?? "–").monospacedDigit().foregroundStyle(.secondary)
                }
            }
        }
    }

    private func save() {
        let plan = MoneyFmt.parse(planText) ?? 0
        let n = name.trimmingCharacters(in: .whitespacesAndNewlines)
        if let b = bucket {
            if !builtIn, n != b.name || icon != b.icon {
                var x = store.book
                if let i = x.buckets.firstIndex(where: { $0.id == b.id }) {
                    x.buckets[i].name = n
                    x.buckets[i].icon = icon
                    store.renameBucket(x.buckets[i])
                }
            }
            if plan != store.book.plan(b.id) { store.setPlan(b.id, plan) }
        } else {
            store.addBucket(n, icon: icon, plan: plan)
        }
        Haptic.tap()
        dismiss()
    }
}

struct MoneyCats: View {
    @ObservedObject private var store = MoneyStore.shared
    @State private var editing: MoneyCat?
    @State private var adding = false

    var body: some View {
        List {
            Section {
                ForEach(store.book.cats) { c in
                    Button { editing = c } label: {
                        HStack(spacing: 12) {
                            Image(systemName: c.icon).font(.system(size: 14, weight: .semibold)).frame(width: 32, height: 32)
                                .background(Circle().fill(MoneyLook.soft))
                            VStack(alignment: .leading, spacing: 2) {
                                Text(c.name).foregroundStyle(Color.primary)
                                Text(c.income ? "Money in" : bucketName(c.bucket)).font(.footnote).foregroundStyle(.secondary)
                            }
                            Spacer()
                            Text("\(store.book.entries.filter { $0.category == c.id }.count)")
                                .font(.footnote).monospacedDigit().foregroundStyle(.secondary)
                        }
                    }
                    .swipeActions {
                        Button(role: .destructive) { store.removeCat(c.id) } label: { Label("Remove", systemImage: "trash") }
                    }
                }
                Button { adding = true } label: {
                    Label("New category", systemImage: "plus").font(.system(size: 16, weight: .medium))
                }
            } header: {
                Text("Yours")
            } footer: {
                Text("Removing one moves its payments to Other.")
            }
            Section {
                ForEach(MoneyKind.spend.filter { !MoneyKind.moved($0.id) }) { k in
                    Menu {
                        ForEach(store.book.allBuckets) { b in
                            Button {
                                store.setBucket(kind: k.id, b.id)
                            } label: {
                                if store.book.bucket(of: k.id) == b.id { Label(b.name, systemImage: "checkmark") } else { Text(b.name) }
                            }
                        }
                    } label: {
                        HStack(spacing: 12) {
                            Image(systemName: k.icon).font(.system(size: 14, weight: .semibold)).frame(width: 32, height: 32)
                                .background(Circle().fill(MoneyLook.soft))
                            Text(k.name).foregroundStyle(Color.primary)
                            Spacer()
                            Text(bucketName(store.book.bucket(of: k.id))).font(.subheadline).foregroundStyle(.secondary)
                            Image(systemName: "chevron.up.chevron.down").font(.caption2).foregroundStyle(.tertiary)
                        }
                    }
                }
            } header: {
                Text("Which bucket each counts in")
            }
        }
        .listStyle(.insetGrouped)
        .scrollContentBackground(.hidden)
        .background(Paper.page)
        .blackBar()
        .navigationTitle("Categories").v2Bar()
        .navigationBarTitleDisplayMode(.inline)
        .toolbar(.visible, for: .navigationBar)
        .sheet(item: $editing) { c in MoneyCatSheet(cat: c).presentationDetents([.medium, .large]) }
        .sheet(isPresented: $adding) { MoneyCatSheet(cat: nil).presentationDetents([.medium, .large]) }
    }

    private func bucketName(_ id: String) -> String { store.book.allBuckets.first { $0.id == id }?.name ?? "Spent" }
}

struct MoneyCatSheet: View {
    let cat: MoneyCat?
    @ObservedObject private var store = MoneyStore.shared
    @Environment(\.dismiss) private var dismiss
    @State private var c: MoneyCat

    static let icons = ["tag", "gift", "pawprint", "heart", "house", "car", "airplane", "graduationcap", "cross.case",
                        "figure.2.and.child.holdinghands", "building.2", "gamecontroller", "music.note", "book", "dumbbell",
                        "cup.and.saucer", "tshirt", "wrench.and.screwdriver", "briefcase", "sparkles"]

    init(cat: MoneyCat?) {
        self.cat = cat
        _c = State(initialValue: cat ?? MoneyCat())
    }

    var body: some View {
        NavigationStack {
            Form {
                TextField("Name, like Pets or Gifts", text: $c.name).textInputAutocapitalization(.words)
                Picker("Money", selection: $c.income) {
                    Text("Out").tag(false)
                    Text("In").tag(true)
                }
                .pickerStyle(.segmented)
                if !c.income {
                    Picker("Counts in", selection: $c.bucket) {
                        ForEach(store.book.allBuckets) { b in Text(b.name).tag(b.id) }
                    }
                }
                Section("Icon") {
                    LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 8), count: 6), spacing: 10) {
                        ForEach(Self.icons, id: \.self) { i in
                            Button { c.icon = i } label: {
                                Image(systemName: i).font(.system(size: 16, weight: .semibold))
                                    .foregroundStyle(c.icon == i ? Color.black : Color.primary)
                                    .frame(width: 42, height: 42)
                                    .background(Circle().fill(c.icon == i ? MoneyLook.lime : MoneyLook.soft))
                            }
                            .buttonStyle(.plain)
                            .accessibilityLabel(i)
                        }
                    }
                    .padding(.vertical, 4)
                }
            }
            .navigationTitle(cat == nil ? "New category" : "Category").v2Bar()
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } }
                ToolbarItem(placement: .confirmationAction) {
                    Button(cat == nil ? "Add" : "Save") {
                        if cat == nil {
                            store.addCat(c.name, icon: c.icon, income: c.income, bucket: c.income ? "" : c.bucket)
                        } else {
                            var x = c
                            x.name = x.name.trimmingCharacters(in: .whitespacesAndNewlines)
                            store.updateCat(x)
                        }
                        dismiss()
                    }
                    .disabled(c.name.trimmingCharacters(in: .whitespaces).isEmpty)
                }
            }
        }
    }
}
