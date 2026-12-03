import SwiftUI

struct MoneyPeople: View {
    @ObservedObject private var store = MoneyStore.shared

    private struct Who: Identifiable {
        let id: String
        var count = 0
        var out = 0.0
        var inn = 0.0
        var last = Date.distantPast
        var payees = Set<String>()
    }

    private var people: [Who] {
        let b = store.book
        var all: [String: Who] = [:]
        for e in b.entries {
            let w = b.person(e.payee)
            guard !w.isEmpty else { continue }
            var p = all[w] ?? Who(id: w)
            p.count += 1
            if e.income { p.inn += e.amount } else { p.out += e.amount }
            p.last = max(p.last, e.at)
            if !e.payee.isEmpty && e.payee.lowercased() != w.lowercased() { p.payees.insert(e.payee) }
            all[w] = p
        }
        return all.values.sorted { $0.out + $0.inn != $1.out + $1.inn ? $0.out + $0.inn > $1.out + $1.inn : $0.id < $1.id }
    }

    var body: some View {
        let list = people
        List {
            if list.isEmpty {
                Text("Open a payment and say who the payee is (Mum, Brother, a friend's name), or fill the Who column of a CSV. Each name gets a profile here.")
                    .font(.subheadline).foregroundStyle(.secondary)
            }
            ForEach(list) { p in
                NavigationLink { MoneyAll(filter: only(p.id)) } label: { row(p) }
            }
        }
        .listStyle(.insetGrouped)
        .scrollContentBackground(.hidden)
        .background(Paper.page)
        .blackBar()
        .navigationTitle("People")
        .navigationBarTitleDisplayMode(.inline)
        .toolbar(.visible, for: .navigationBar)
    }

    private func only(_ who: String) -> MoneyFilter {
        var f = MoneyFilter()
        f.people = [who]
        return f
    }

    private func row(_ p: Who) -> some View {
        HStack(spacing: 12) {
            Text(String(p.id.prefix(1)).uppercased()).font(.system(size: 15, weight: .semibold)).foregroundStyle(Color.black)
                .frame(width: 38, height: 38).background(Circle().fill(MoneyLook.lime))
            VStack(alignment: .leading, spacing: 2) {
                Text(p.id).font(.system(size: 16, weight: .medium)).lineLimit(1)
                Text(sub(p)).font(.footnote).foregroundStyle(.secondary).lineLimit(1)
            }
            Spacer(minLength: 6)
            VStack(alignment: .trailing, spacing: 2) {
                if p.out > 0 { Text(MoneyFmt.short(p.out)).font(.subheadline.weight(.semibold)).monospacedDigit() }
                if p.inn > 0 {
                    Text("+" + MoneyFmt.short(p.inn)).font(.footnote.weight(.semibold)).monospacedDigit().foregroundStyle(MoneyLook.inInk)
                }
            }
        }
        .padding(.vertical, 2)
    }

    private func sub(_ p: Who) -> String {
        var bits: [String] = []
        if !p.payees.isEmpty { bits.append(p.payees.sorted().joined(separator: ", ")) }
        bits.append("\(p.count) payment\(p.count == 1 ? "" : "s")")
        if p.last > .distantPast { bits.append("last " + p.last.formatted(.dateTime.day().month(.abbreviated))) }
        return bits.joined(separator: " · ")
    }
}
