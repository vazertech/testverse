import Foundation
import SwiftUI

@MainActor final class MktPack: ObservableObject {
    static let shared = MktPack()
    @Published private(set) var traits: [Mkt: [MktTraits]] = [:]
    @Published private(set) var traded: [String: Double] = [:]
    @Published private(set) var left: [Mkt: Int] = [:]
    @Published private(set) var why: [Mkt: String] = [:]
    private var of: [Mkt: String] = [:]

    func load(_ m: Mkt, force: Bool = false) async {
        let box = Markets.shared, sample = box.settings.sample, now = Markets.now
        guard left[m] == nil, box.prices(m) else { return }
        let all = MktCompanies.of(m).map(MktCompanies.item)
        let stamp = "\(sample) \(MktClock.key(now, m)) \(Markets.closed(now, all[0]).map { "\($0)" } ?? "")"
        if !force, of[m] == stamp, traits[m] != nil { return }
        left[m] = all.count; why[m] = nil
        defer { left[m] = nil }
        var out: [MktTraits] = [], fails = 0, at = 0
        while at < all.count {
            if Task.isCancelled { return }
            let some = Array(all[at..<min(at + 5, all.count)]); at += some.count
            var got: [(MktItem, [MktBar])] = []
            await withTaskGroup(of: (MktItem, [MktBar]?).self) { g in
                for i in some {
                    g.addTask {
                        if sample { return (i, MktMade.days(i, now)) }
                        return (i, try? await Markets.shared.days(i, months: 15))
                    }
                }
                for await (i, b) in g { if let b { got.append((i, b)) } else { fails += 1 } }
            }
            for (i, b) in got {
                guard let t = MktTraits.of(i, b) else { continue }
                out.append(t)
                let last = b.suffix(20)
                traded[i.id] = last.reduce(0.0) { (s: Double, x: MktBar) -> Double in s + x.close * x.volume } / Double(max(last.count, 1))
            }
            left[m] = all.count - at
            if fails > 9, out.isEmpty { break }
        }
        guard !out.isEmpty else { why[m] = "No prices came back. Try again in a while."; return }
        if fails > 0 { why[m] = "\(fails) of \(all.count) companies did not answer." }
        traits[m] = out; of[m] = fails == 0 ? stamp : nil
        if !sample { await box.refreshPrices(all) }
    }

    func now(_ m: Mkt) -> [MktTraits] {
        let box = Markets.shared, sample = box.settings.sample
        return (traits[m] ?? []).map { t in
            guard let q = box.quote(t.item) ?? (sample ? MktMade.quote(t.item, Markets.now) : nil), let p = q.percent else { return t }
            var u = t
            u.price = q.price; u.day = p
            return u
        }
    }
}
