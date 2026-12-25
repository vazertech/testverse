import SwiftUI
import UserNotifications

struct MktMixPage: View {
    @State var items: [MktItem]
    @StateObject private var daily = MktDaily()
    @ObservedObject private var box = Markets.shared
    @State private var reach = MktReach.year
    @State private var at: Int?
    @State private var info: MktInfo?

    private var parts: [MktPart] { box.settings.mix }
    private var whole: Double { parts.reduce(0) { $0 + $1.weight } }
    private var home: Mkt { parts.first?.item.market ?? .india }
    private var index: MktItem { Markets.main(home) }

    private struct Result { let days: [String]; let mix: MktSums.Mix; let line: [Double]; let beside: [Double]; let names: [String] }

    private var chosen: Binding<[MktItem]> {
        Binding(get: { box.settings.mix.map(\.item) }, set: { new in
            var next: [MktPart] = []
            for i in new { next.append(box.settings.mix.first { $0.item.id == i.id } ?? MktPart(item: i, weight: max(0, min(20, 100 - whole)))) }
            box.settings.mix = next; at = nil
        })
    }

    var body: some View {
        let r = result()
        MktStudy(.mix, chosen, most: 8) {
            if let r {
                let n = min(at ?? r.line.count - 1, r.line.count - 1)
                MktTopLine(big: MktSay.change(r.line[n] - 100), sub: at == nil ? "over \(reach.says). \(index.name) \(MktSay.change(r.beside[n] - 100))" : "\(MktWhen.day(r.days[n], home)). \(index.name) \(MktSay.change(r.beside[n] - 100))", value: r.line[n])
                MktRace(lines: [r.line, r.beside], flat: 100, at: $at).frame(height: 160)
                HStack(spacing: 16) { key("Your mix", MktHue.at(0)); key(index.name, MktHue.at(1)); Spacer() }
            } else if parts.isEmpty {
                MktWait(busy: false, why: "Add a few shares, then say how much of each.")
            } else { MktWait(busy: daily.busy, why: daily.why ?? "These have too few days in common.") }
            MktSegments(all: MktReach.allCases.map(\.rawValue), on: reach.rawValue) { reach = MktReach(rawValue: $0) ?? .year; at = nil }
        } sheet: {
            if !parts.isEmpty { weights }
            if let r { risk(r); share(r) }
            MktQuiet(text: "The weights are made up here for testing. They are kept apart from the spending book, and nothing is bought. The mix is set back to these weights every day, and costs are left out.\(Set(parts.map(\.item.market)).count > 1 ? " Changes in the rupee are left out too." : "")")
        }
        .task(id: parts.map(\.id)) { start(); if !parts.isEmpty { await daily.load(box.settings.mix.map(\.item) + [index], practice: true) } }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
    }

    private func key(_ name: String, _ hue: Color) -> some View {
        HStack(spacing: 6) { Circle().fill(hue).frame(width: 8, height: 8); Text(name).font(.system(size: 14)).foregroundStyle(.white.opacity(0.8)) }
    }

    private var weights: some View {
        VStack(alignment: .leading, spacing: 10) {
            MktHead("How much of each") {
                Button { Haptic.tap(); even() } label: { Text("Make even").font(.system(size: 15, weight: .medium)).foregroundStyle(.secondary) }.buttonStyle(.plain)
            }
            MktCard {
                ForEach(parts) { (p: MktPart) in
                    MktStep(name: p.item.name, value: weight(p), step: 5, range: 0...100) { (v: Double) -> String in "\(Int(v.rounded()))%" }
                    Divider()
                }
                rest
            }
            if whole > 100.01 { MktQuiet(text: "More than 100% means borrowed money, with no interest counted.") }
        }
    }

    private var rest: some View {
        let over: Bool = whole > 100.01, gap: Int = Int(abs(100 - whole).rounded())
        let ink: Color = over ? MktInk.warm : Color.secondary
        return HStack {
            Text(over ? "Over 100% by" : "Kept as cash").font(.system(size: 16)).foregroundStyle(ink)
            Spacer()
            Text("\(gap)%").font(.system(size: 16, weight: .medium)).monospacedDigit()
        }.frame(minHeight: 36)
    }

    private func weight(_ p: MktPart) -> Binding<Double> {
        Binding(get: { box.settings.mix.first { $0.id == p.id }?.weight ?? 0 }, set: { v in
            if let n = box.settings.mix.firstIndex(where: { $0.id == p.id }) { box.settings.mix[n].weight = v }
        })
    }

    private func risk(_ r: Result) -> some View {
        var l: [MktLines.Line] = []
        let swing: String = r.mix.swing.map { (v: Double) -> String in String(format: "%.1f%%", v) } ?? "–"
        let bad: String = r.mix.bad.map { (v: Double) -> String in "−" + String(format: "%.1f%%", v) } ?? "–"
        let awful: String = r.mix.awful.map { (v: Double) -> String in "−" + String(format: "%.1f%%", v) } ?? "–"
        let raw: Double? = r.mix.beta?.raw
        let beta: String = raw.map { (v: Double) -> String in String(format: "%.2f", v) + "×" } ?? "–"
        l.append(.init(name: "Yearly swing", value: swing, sub: nil, info: MktInfo(title: "Yearly swing", parts: [
            (head: "What it is", text: "How widely the mix moved, as a yearly figure. A larger number means a rougher ride."),
            (head: "How it is worked out", text: "The spread of the mix's daily moves, times the square root of 252 trading days."),
            (head: "How much it is used", text: "Very widely. It is the usual first measure of risk, but it counts good and bad days alike.")])))
        l.append(.init(name: "A bad day", value: bad, sub: "Lost more than this on 1 day in 20", info: MktInfo(title: "A bad day", parts: [
            (head: "What it is", text: "The loss that was passed on one trading day in twenty. Banks call it value at risk, or VaR."),
            (head: "How it is worked out", text: "All daily moves in this period are put in order, and the worst twentieth is cut off."),
            (head: "How far to trust it", text: "It says nothing about how bad the worst days were, and a calm period makes it look too small.")])))
        l.append(.init(name: "Average of those days", value: awful, sub: nil, info: MktInfo(title: "Average of the worst days", parts: [
            (head: "What it is", text: "The average loss on the worst one in twenty days. It fills the gap that the line above leaves."),
            (head: "How much it is used", text: "Bank rules moved to this measure because it looks at the whole bad end. It rests on few days, so it jumps around.")])))
        l.append(.init(name: "Moves with \(index.name)", value: beta, sub: "When the index moves 1%", info: MktInfo(title: "Beta of the mix", parts: [
            (head: "What it is", text: "How much the mix moved, on average, for each 1% move of the index."),
            (head: "How far to trust it", text: "It describes this period only. It changes over time, and most when markets fall hard.")])))
        return VStack(alignment: .leading, spacing: 10) { MktHead("Risk"); MktLines(l) }
    }

    @ViewBuilder private func share(_ r: Result) -> some View {
        if r.mix.parts.count == r.names.count, !r.names.isEmpty {
            VStack(alignment: .leading, spacing: 10) {
                MktHead("Who brings the risk") {
                    MktInfoDot { info = MktInfo(title: "Who brings the risk", parts: [
                        (head: "What it is", text: "Each share's part of the mix's swing. The parts add up to 100%."),
                        (head: "Why it differs from the weight", text: "A wild share brings more than its weight. One that moves against the others brings less, and can even be below zero."),
                        (head: "How it is worked out", text: "The weight, times how the share moved together with the whole mix, over the mix's own swing.")]) }
                }
                MktCard {
                    ForEach(Array(r.names.enumerated()), id: \.offset) { n, name in
                        MktBar2(name: name, text: "\(Int(r.mix.parts[n].rounded()))%", part: max(0, min(1, r.mix.parts[n] / 100)))
                    }
                }
            }
        }
    }

    private func start() {
        guard box.settings.mix.isEmpty else { return }
        var from = items.filter { $0.kind != .option }
        if from.count < 2 {
            let m = from.first?.market ?? .india
            for i in box.settings.watch where i.market == m && (i.kind == .share || i.kind == .fund) && !from.contains(where: { $0.id == i.id }) && from.count < 4 { from.append(i) }
            for c in MktCompanies.of(m) where from.count < 4 { let i = MktCompanies.item(c); if !from.contains(where: { $0.id == i.id }) { from.append(i) } }
        }
        var new: [MktPart] = []
        for i in from.prefix(8) { new.append(MktPart(item: i, weight: 0)) }
        box.settings.mix = new; even()
    }

    private func even() {
        let n = box.settings.mix.count
        guard n > 0 else { return }
        let each = (100 / Double(n)).rounded(.down)
        for k in 0..<n { box.settings.mix[k].weight = each }
    }

    private func result() -> Result? {
        guard !parts.isEmpty else { return nil }
        var all: [[MktClose]] = []
        for p in parts { all.append(daily.closes(p.item, reach.days + 1)) }
        all.append(daily.closes(index, reach.days + 1))
        guard all.allSatisfy({ $0.count > 20 }) else { return nil }
        let s = MktSums.shared(all)
        guard s.days.count > 21, let bench = s.closes.last, let first = bench.first, first > 0 else { return nil }
        let own = Array(s.closes.dropLast())
        guard let mix = MktSums.mix(own, parts.map(\.weight), index: bench) else { return nil }
        var line: [Double] = [100]
        for m in mix.moves { line.append(line[line.count - 1] * (1 + m / 100)) }
        let beside: [Double] = bench.map { $0 / first * 100 }
        guard line.count == beside.count else { return nil }
        return Result(days: s.days, mix: mix, line: line, beside: beside, names: parts.map(\.item.name))
    }
}

struct MktAlertsPage: View {
    @State var items: [MktItem]
    @ObservedObject private var box = Markets.shared
    @State private var on: MktItem?
    @State private var over = true
    @State private var text = ""
    @State private var picking: MktPick?
    @State private var show = "All"
    @State private var allowed: Bool?
    @FocusState private var typing: Bool

    private var waiting: [MktAlert] { box.settings.alerts.filter { $0.rang == nil } }
    private var shown: [MktAlert] {
        switch show {
        case "Waiting": return waiting
        case "Reached": return box.settings.alerts.filter { $0.rang != nil }
        default: return box.settings.alerts
        }
    }
    private var typed: Double? { Double(text.replacingOccurrences(of: ",", with: "")).flatMap { $0 > 0 ? $0 : nil } }

    var body: some View {
        MktStudy(.alerts, .constant([]), most: 0) {
            MktTopLine(big: waiting.isEmpty ? "None set" : "\(waiting.count) waiting", sub: "Kosmos tells you once when a price is reached.")
        } sheet: {
            form
            if box.settings.sample { MktQuiet(text: "Alerts need real prices. They can be set once a price key is in.", icon: "bell.slash") }
            if allowed == false { MktQuiet(text: "Notifications are off for Kosmos. Turn them on in the iPhone's Settings, or look here.", icon: "bell.slash") }
            if !box.settings.alerts.isEmpty {
                FilterRow {
                    ForEach(["All", "Waiting", "Reached"], id: \.self) { s in FilterPill(title: s, on: show == s) { show = s } }
                }
                if shown.isEmpty { MktQuiet(text: "None here.") } else {
                    MktCard { ForEach(shown) { a in row(a); if a.id != shown.last?.id { Divider() } } }
                }
            }
            MktQuiet(text: "Prices are looked at while Markets is open, and now and then in the background. The iPhone decides when that is, so an alert can come late, and a short jump can be missed. A delayed price counts as it is.")
        }
        .task {
            if on == nil { on = items.first ?? box.settings.watch.first ?? Markets.main(.india) }
            let s = await UNUserNotificationCenter.current().notificationSettings()
            if s.authorizationStatus != .notDetermined { allowed = s.authorizationStatus != .denied }
            await box.refreshPrices(waiting.map(\.item) + (on.map { [$0] } ?? []))
        }
        .sheet(item: $picking) { _ in MktPicker { i in on = i; text = ""; Task { await box.refreshPrices([i]) } } }
    }

    private var ready: Bool { typed != nil && on != nil && !box.settings.sample }
    private var form: some View {
        MktCard { VStack(alignment: .leading, spacing: 12) {
            Button { Haptic.tap(); typing = false; picking = MktPick(at: 0) } label: {
                HStack(spacing: 10) {
                    VStack(alignment: .leading, spacing: 2) {
                        Text(on?.name ?? "Pick a share").font(.system(size: 17, weight: .medium)).lineLimit(1)
                        if let on, let q = box.quote(on) { Text("Now \(MktSay.price(q.price, on.market))").font(.system(size: 14)).foregroundStyle(.secondary).monospacedDigit() }
                    }
                    Spacer()
                    Text("Change").font(.system(size: 15, weight: .medium)).foregroundStyle(.secondary)
                }.contentShape(Rectangle())
            }.buttonStyle(.plain)
            MktSegments(all: ["Goes over", "Goes under"], on: over ? "Goes over" : "Goes under") { over = $0 == "Goes over" }
            HStack(spacing: 8) {
                Text(on?.market.sign ?? "").font(.system(size: 22, weight: .medium)).foregroundStyle(.secondary)
                TextField("Price", text: $text).keyboardType(.decimalPad).focused($typing).font(.system(size: 24, weight: .medium)).monospacedDigit()
                Button { add() } label: {
                    Text("Add").font(.system(size: 16, weight: .semibold)).foregroundStyle(ready ? Color(.systemBackground) : Color.secondary).padding(.horizontal, 20).frame(height: 40)
                        .background(Pill().fill(ready ? Color.primary : Color(.tertiarySystemFill)))
                }.buttonStyle(.plain).disabled(!ready)
            }
            if let on, let q = box.quote(on), q.price > 0 { hints(on, q.price) }
        }.padding(.vertical, 6) }
    }

    private func hints(_ i: MktItem, _ price: Double) -> some View {
        HStack(spacing: 8) {
            ForEach([2.0, 5.0, 10.0], id: \.self) { p in
                Button { Haptic.tap(); let v: Double = price * (1 + (over ? p : -p) / 100); text = String(format: "%.2f", v) } label: {
                    Text("\(over ? "+" : "−")\(Int(p))%").font(.system(size: 15, weight: .medium)).monospacedDigit().frame(maxWidth: .infinity).frame(height: 34)
                        .background(Pill().fill(Color(.tertiarySystemFill)))
                }.buttonStyle(.plain)
            }
        }
    }

    private func row(_ a: MktAlert) -> some View {
        HStack(spacing: 12) {
            Image(systemName: a.rang == nil ? "bell" : "bell.fill").font(.system(size: 16)).foregroundStyle(a.rang == nil ? Color.secondary : MktInk.warm).frame(width: 22)
            VStack(alignment: .leading, spacing: 2) {
                Text(a.says).font(.system(size: 16, weight: .medium)).fixedSize(horizontal: false, vertical: true)
                Text(sub(a)).font(.system(size: 14)).foregroundStyle(.secondary)
            }
            Spacer(minLength: 4)
            Menu {
                if a.rang != nil { Button("Set it again") { change(a) { $0.rang = nil } } }
                Button("Remove", role: .destructive) { Haptic.tap(); box.settings.alerts.removeAll { $0.id == a.id } }
            } label: { Image(systemName: "ellipsis").font(.system(size: 15, weight: .semibold)).foregroundStyle(.secondary).frame(width: 36, height: 36).contentShape(Rectangle()) }
        }.padding(.vertical, 4)
    }

    private func sub(_ a: MktAlert) -> String {
        if let r = a.rang { return "Reached \(MktWhen.show(r, "d MMM, HH:mm"))" }
        guard let q = box.quote(a.item), q.price > 0 else { return "Waiting" }
        let away: Double = (a.value / q.price - 1) * 100
        return "Waiting, \(String(format: "%.1f", abs(away)))% away"
    }

    private func change(_ a: MktAlert, _ how: (inout MktAlert) -> Void) {
        Haptic.tap()
        if let n = box.settings.alerts.firstIndex(where: { $0.id == a.id }) { how(&box.settings.alerts[n]) }
    }

    private func add() {
        guard let on, let v = typed else { return }
        Haptic.bump(); typing = false; text = ""
        box.settings.alerts.insert(MktAlert(item: on, over: over, value: v), at: 0)
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound]) { ok, _ in Task { @MainActor in allowed = ok } }
    }
}
