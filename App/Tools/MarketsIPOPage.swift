import SwiftUI

struct MktIPOPage: View {
    let id: String
    @ObservedObject private var box = Markets.shared
    @State private var picked: MktMeasure.View?
    @State private var info: MktInfo?
    @State private var typing = false
    @State private var onlyKnown = false

    init(id: String) { self.id = id }

    private var view: MktMeasure.View { picked ?? box.ipos.first { $0.id == id }.flatMap { MktIssueInsight.main($0)?.view } ?? .day }
    private var choice: Binding<MktMeasure.View> { Binding(get: { view }, set: { picked = $0 }) }

    var body: some View {
        if let issue = box.ipos.first(where: { $0.id == id }) {
            page(issue)
        } else {
            MktPage(title: "New issue", top: { EmptyView() }, sheet: { MktQuiet(text: "This issue is no longer in the list.") })
        }
    }

    private func page(_ i: MktIPO) -> some View {
        MktPage(title: i.symbol ?? "New issue", top: { MktIPOTop(issue: i) }, sheet: {
            if box.settings.sample { MktSampleNote() }
            if let e = box.fault("ipo \(i.id)") { MktQuiet(text: e, icon: "exclamationmark.triangle") }
            insight(i)
            MktDeepBlock(subject: .of(i))
            dates(i)
            if i.market == .india, i.now(Markets.now) != .listed { MktBidCard(issue: i) }
            news(i)
            deal(i)
            scores(i)
            papers(i)
        })
        .toolbar {
            ToolbarItemGroup(placement: .topBarTrailing) {
                Button { Haptic.tap(); typing = true } label: { Image(systemName: "square.and.pencil") }.accessibilityLabel("Enter figures from the prospectus")
                MktStar(on: box.settings.starred.contains(i.id), top: true) { box.star(i) }
            }
        }
        .sheet(item: $info) { MktInfoSheet(info: $0) }
        .sheet(isPresented: $typing) { MktSheetEditor(issue: i) }
        .task { await box.detail(i); await box.followIPOs() }
    }

    private func insight(_ i: MktIPO) -> some View {
        let s = MktIssueInsight.of(i, view)
        return VStack(alignment: .leading, spacing: 16) {
            MktInsightBlock(insight: s, name: i.name) {
                Picker("View", selection: choice) { ForEach(MktMeasure.View.allCases) { Text($0.word).tag($0) } }.pickerStyle(.segmented)
            }
            if s.missing.count > 2 {
                Button { Haptic.tap(); typing = true } label: {
                    Label("Enter figures from the prospectus", systemImage: "square.and.pencil").font(.system(size: 15, weight: .medium))
                        .padding(.horizontal, 16).frame(height: 40).background(Pill().fill(MktInk.soft))
                }
                .buttonStyle(.plain)
            }
        }
    }

    private func dates(_ i: MktIPO) -> some View {
        let days = i.days(), today = MktClock.key(Markets.now, i.market)
        return VStack(alignment: .leading, spacing: 10) {
            MktHead("Dates")
            if days.isEmpty { MktQuiet(text: "No dates published yet.") }
            VStack(alignment: .leading, spacing: 0) {
                ForEach(Array(days.enumerated()), id: \.element.id) { n, d in
                    let gone = d.day < today, now = d.day == today
                    HStack(alignment: .top, spacing: 12) {
                        VStack(spacing: 0) {
                            Circle().fill(gone || now ? Color.primary : Color.primary.opacity(0.18)).frame(width: 9, height: 9).padding(.top, 6)
                            if n < days.count - 1 { Rectangle().fill(Color.primary.opacity(0.12)).frame(width: 1.5).frame(maxHeight: .infinity) }
                        }
                        VStack(alignment: .leading, spacing: 2) {
                            HStack(alignment: .firstTextBaseline) {
                                Text(d.name).font(.system(size: 16, weight: now ? .semibold : .regular))
                                Spacer(minLength: 8)
                                Text(MktWhen.day(d.day, i.market)).font(.system(size: 15)).monospacedDigit().foregroundStyle(now ? .primary : .secondary)
                            }
                            if d.guess { Text("Expected, by the usual rule").font(.system(size: 13)).foregroundStyle(.secondary) }
                            if let t = d.note { Text(t).font(.system(size: 13)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true) }
                        }
                        .padding(.bottom, 12)
                    }
                    .fixedSize(horizontal: false, vertical: true)
                }
            }
        }
    }

    @ViewBuilder private func scores(_ i: MktIPO) -> some View {
        let all = readings(i)
        let known = all.filter { $0.reading.known }
        VStack(alignment: .leading, spacing: 12) {
            MktHead("Scores") { Text("\(known.count) of \(all.count) known").font(.system(size: 14)).monospacedDigit().foregroundStyle(.secondary) }
            Picker("View", selection: choice) { ForEach(MktMeasure.View.allCases) { Text($0.word).tag($0) } }.pickerStyle(.segmented)
            Text(view == .day ? "What has gone with the price on the first day. These say little about later years." : "What has gone with the price over one to three years. These say little about the first day.")
                .font(.system(size: 14)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            FilterRow {
                FilterPill(title: "Known only", count: known.count, on: onlyKnown) { onlyKnown.toggle() }
                Button { Haptic.tap(); typing = true } label: {
                    Label("Enter figures", systemImage: "square.and.pencil").font(.system(size: 14, weight: .medium)).padding(.horizontal, 12).frame(height: 34).background(Pill().fill(MktInk.soft))
                }
                .buttonStyle(.plain)
            }
            ForEach(MktMeasure.Part.allCases, id: \.self) { p in
                let some = (onlyKnown ? known : all).filter { $0.measure.part == p }
                if !some.isEmpty {
                    if box.settings.look == .board { board(p, some) } else { list(p, some) }
                }
            }
            MktQuiet(text: "The rating on top uses the scores that have been shown to matter, each with its weight. The rest is here to read, and counts for nothing.")
        }
    }

    struct Line: Identifiable {
        let measure: MktMeasure
        let reading: MktReading
        var id: String { measure.id }
    }
    private func readings(_ i: MktIPO) -> [Line] {
        let mood = MktMood.of(box.ipos, i.market, prices: box.ipoPrices, now: Markets.now, before: i.lists, small: i.board.small)
        let banks = MktFacts.banks(i, box.ipos, box.settings.sheets, prices: box.ipoPrices, now: Markets.now)
        let sheet = box.settings.sheets[i.id]
        return MktMeasure.of(i, view).map { m in Line(measure: m, reading: MktFacts.read(m, i, sheet, mood, banks: banks)) }
    }

    private func list(_ p: MktMeasure.Part, _ all: [Line]) -> some View {
        VStack(alignment: .leading, spacing: 0) {
            Text(p.rawValue).font(.system(size: 14, weight: .medium)).foregroundStyle(.secondary).padding(.top, 6).padding(.bottom, 2)
            ForEach(all) { l in
                VStack(alignment: .leading, spacing: 6) {
                    HStack(alignment: .firstTextBaseline, spacing: 6) {
                        Text(l.measure.name).font(.system(size: 16)).fixedSize(horizontal: false, vertical: true)
                        MktInfoDot { info = MktScore.info(l.measure, l.reading) }
                        Spacer(minLength: 8)
                        value(l.reading, 16)
                    }
                    if let n = l.reading.note { Text(n).font(.system(size: 13)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true) }
                    HStack(spacing: 12) { MktUsed(people: l.measure.people, pros: l.measure.pros); Spacer(minLength: 0); MktProofChip(proof: l.measure.proof) }
                }
                .padding(.vertical, 10)
                Divider()
            }
        }
    }

    private func board(_ p: MktMeasure.Part, _ all: [Line]) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(p.rawValue).font(.system(size: 14, weight: .medium)).foregroundStyle(.secondary).padding(.top, 6)
            LazyVGrid(columns: [GridItem(.flexible(), spacing: 10, alignment: .top), GridItem(.flexible(), spacing: 10, alignment: .top)], spacing: 10) {
                ForEach(all) { l in
                    Button { Haptic.tap(); info = MktScore.info(l.measure, l.reading) } label: {
                        VStack(alignment: .leading, spacing: 6) {
                            HStack(alignment: .top, spacing: 4) {
                                Text(l.measure.name).font(.system(size: 13, weight: .medium)).lineLimit(2).multilineTextAlignment(.leading)
                                Spacer(minLength: 0)
                                Image(systemName: "info.circle").font(.system(size: 13)).foregroundStyle(.secondary)
                            }
                            Spacer(minLength: 0)
                            value(l.reading, 18)
                            HStack(spacing: 5) {
                                Circle().fill(MktScore.color(l.measure.proof)).frame(width: 6, height: 6)
                                Text(l.measure.proof.word).font(.system(size: 12)).foregroundStyle(.secondary).lineLimit(1)
                            }
                        }
                        .padding(12).frame(maxWidth: .infinity, minHeight: 112, alignment: .leading)
                        .background(RoundedRectangle(cornerRadius: Skin.r(18), style: .continuous).fill(MktInk.soft))
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }

    private func value(_ r: MktReading, _ size: CGFloat) -> some View {
        Text(r.text ?? MktFacts.missing).font(.system(size: r.known ? size : 14, weight: r.known ? .semibold : .regular)).monospacedDigit()
            .foregroundStyle(r.known ? .primary : .secondary).multilineTextAlignment(.trailing).lineLimit(2).minimumScaleFactor(0.75)
    }

    private func deal(_ i: MktIPO) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            MktHead("The issue")
            MktLines(lines(i))
            if i.market == .india {
                let book = MktIPOBook.on(i.opens ?? i.lists ?? "9999")
                let parts = i.board.small ? book.sme : book.main
                Text("Who the shares are kept for").font(.system(size: 14, weight: .medium)).foregroundStyle(.secondary).padding(.top, 8)
                MktLines(parts.map { MktLines.Line(name: $0.name, value: $0.share, sub: $0.note) })
                MktQuiet(text: "By the usual rule. A company that hasn't made a steady profit keeps a larger part for big funds; the prospectus has the exact split.")
            }
        }
    }
    private func lines(_ i: MktIPO) -> [MktLines.Line] {
        var o: [MktLines.Line] = []
        let m = i.market
        o.append(.init(name: "Where it lists", value: i.board.word, sub: i.board.small ? "A small-company board: fewer checks, large lots, few buyers and sellers" : nil))
        if let s = i.size { o.append(.init(name: "Size of the issue", value: MktSay.big(s, m))) }
        o.append(.init(name: i.price == nil ? "Price range" : "Issue price", value: i.priceText, sub: i.price != nil && i.low != nil && i.high != nil && i.low != i.high ? "Range \(MktSay.price(i.low!, m)) to \(MktSay.price(i.high!, m))" : nil))
        if let l = i.lot { o.append(.init(name: "Lot", value: MktSay.many(Double(l), m) + " shares")) }
        if let t = i.ticket, m == .india { o.append(.init(name: "Smallest bid", value: MktSay.money(t, m, whole: true))) }
        if let f = i.face { o.append(.init(name: "Face value", value: MktSay.money(f, m))) }
        if let s = i.sector ?? i.industry { o.append(.init(name: "Industry", value: s)) }
        if let r = i.registrar { o.append(.init(name: "Registrar", value: r, sub: "Shows who was given shares")) }
        o.append(.init(name: "From", value: i.source, sub: "Read \(MktWhen.ago(i.seen))"))
        return o
    }

    private func papers(_ i: MktIPO) -> some View {
        var all = i.papers
        if let r = i.registrarSite { all.append(MktLink(name: "Registrar: check the allotment", link: r)) }
        all.append(contentsOf: MktIPOLinks.of(i))
        return VStack(alignment: .leading, spacing: 0) {
            MktHead("Papers").padding(.bottom, 4)
            ForEach(Array(all.enumerated()), id: \.offset) { _, p in
                if let u = URL(string: p.link), u.scheme == "https" {
                    Link(destination: u) {
                        HStack(spacing: 10) {
                            Image(systemName: "doc.text").font(.system(size: 15)).foregroundStyle(.secondary).frame(width: 22)
                            VStack(alignment: .leading, spacing: 1) {
                                Text(p.name).font(.system(size: 16)).multilineTextAlignment(.leading)
                                Text(u.host ?? "").font(.system(size: 13)).foregroundStyle(.secondary)
                            }
                            Spacer(minLength: 8)
                            Image(systemName: "arrow.up.right").font(.system(size: 12, weight: .semibold)).foregroundStyle(.secondary)
                        }
                        .foregroundStyle(.primary).padding(.vertical, 10).contentShape(Rectangle())
                    }
                    Divider()
                }
            }
        }
    }

    @ViewBuilder private func news(_ i: MktIPO) -> some View {
        let own = box.news.filter { n in n.market == i.market && MktIPORead.names(n.title, i.name) }
        let rest = box.news.filter { n in n.market == i.market && n.kind == .ipo && !own.contains { $0.id == n.id } }
        VStack(alignment: .leading, spacing: 0) {
            MktHead("News") { NavigationLink { MarketsIPOs(.news) } label: { MktMore("All") }.buttonStyle(.plain) }.padding(.bottom, 4)
            if own.isEmpty { MktQuiet(text: "No headline names this company right now." + (rest.isEmpty ? "" : " Other new issues:")).padding(.vertical, 6) }
            ForEach((own.isEmpty ? Array(rest.prefix(3)) : Array(own.prefix(8)))) { n in MktNewsRow(news: n); Divider() }
        }
    }
}

enum MktIPOLinks {
    static func of(_ i: MktIPO) -> [MktLink] {
        if i.market == .us {
            return [MktLink(name: "Search the regulator's filings", link: "https://www.sec.gov/edgar/search/"),
                    i.board == .nyse ? MktLink(name: "New issues at the exchange", link: "https://www.nyse.com/ipo-center/filings") : MktLink(name: "New issues at the exchange", link: "https://www.nasdaq.com/market-activity/ipos")]
        }
        let sebi = "https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=3&ssid=15&smid="
        var o = [MktLink(name: "First drafts at the regulator", link: sebi + "10"), MktLink(name: "Prospectuses with dates and price", link: sebi + "11")]
        if i.board != .nseEmerge { o.append(MktLink(name: "Public issues at BSE", link: "https://www.bseindia.com/publicissue")) }
        if i.board != .bseSME { o.append(MktLink(name: "Public issues at NSE", link: "https://www.nseindia.in/market-data/all-upcoming-issues-ipo")) }
        return o
    }
}

struct MktIPOTop: View {
    @ObservedObject private var box = Markets.shared
    let issue: MktIPO

    var body: some View {
        let state = issue.now(Markets.now), price = box.ipoPrices[issue.id], gain = issue.since(price)
        VStack(alignment: .leading, spacing: 10) {
            Text(issue.name).font(.system(size: 24, weight: .semibold)).foregroundStyle(.white).fixedSize(horizontal: false, vertical: true)
            HStack(spacing: 8) {
                Text(state.word).font(.system(size: 13, weight: .medium)).foregroundStyle(state == .open ? Color.black : .white)
                    .padding(.horizontal, 10).padding(.vertical, 4)
                    .background(Pill().fill(state == .open ? MktInk.upTop : Color.white.opacity(0.16)))
                Text(MktIPOWords.place(issue)).font(.system(size: 14)).foregroundStyle(MktInk.quiet).lineLimit(1)
            }
            HStack(alignment: .top, spacing: 24) {
                fact(issue.price == nil ? "Price range" : "Issue price", issue.priceText, .white)
                if state == .listed {
                    if let g = gain, let p = price { fact("Now \(MktSay.price(p, issue.market))", "\(MktSay.change(g))", MktInk.of(g, top: true)) }
                    if let d = issue.dayGain { fact("First day", "\(MktSay.change(d))", MktInk.of(d, top: true)) }
                } else {
                    fact("Next", MktIPOWords.next(issue), .white)
                    if let d = issue.demand { fact("Asked for", MktSay.times(d), .white) }
                }
                Spacer(minLength: 0)
            }
        }
        .padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 16)
    }
    private func fact(_ name: String, _ value: String, _ color: Color) -> some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(name).font(.system(size: 13)).foregroundStyle(MktInk.quiet)
            Text(value).font(.system(size: 18, weight: .semibold)).monospacedDigit().foregroundStyle(color).lineLimit(1).minimumScaleFactor(0.6)
        }
    }
}

struct MktBidCard: View {
    @ObservedObject private var box = Markets.shared
    let issue: MktIPO

    var body: some View {
        let who = box.settings.bidder, m = issue.market
        VStack(alignment: .leading, spacing: 12) {
            MktHead("Applying as")
            FilterRow {
                ForEach(MktBidder.allCases) { b in FilterPill(title: b.word, on: who == b) { box.settings.bidder = b } }
            }
            if let b = issue.bid(who) {
                HStack(alignment: .top, spacing: 10) {
                    MktStat(label: "Smallest bid", value: MktSay.money(b.money, m, whole: true), sub: "\(MktSay.many(b.shares, m)) shares")
                    if let most = b.mostMoney {
                        MktStat(label: "Largest bid", value: MktSay.money(most, m, whole: true), sub: b.most.map { "\(MktSay.many($0, m)) shares" })
                    }
                }
            } else {
                MktQuiet(text: issue.lot == nil && issue.least == nil ? "The lot isn't published yet." : "This group doesn't apply to this issue.")
            }
            Text(who.says).font(.system(size: 14)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
        }
    }
}

struct MktSheetEditor: View {
    let issue: MktIPO
    @ObservedObject private var box = Markets.shared
    @Environment(\.dismiss) private var dismiss
    @State private var texts: [String: String] = [:]
    @State private var yes: [String: Bool] = [:]
    @State private var loaded = false

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    Text("Free lists don't carry these. They are in the prospectus; each line says where. What you enter stays on this phone.")
                        .font(.footnote).foregroundStyle(.secondary)
                }
                ForEach(MktField.parts, id: \.self) { p in
                    let some = MktField.of(issue.market).filter { $0.part == p }
                    if !some.isEmpty { Section(p) { ForEach(some) { row($0) } } }
                }
                if box.settings.sheets[issue.id] != nil {
                    Section { Button("Clear all figures", role: .destructive) { box.settings.sheets[issue.id] = nil; Haptic.done(); dismiss() } }
                }
            }
            .navigationTitle("Figures").navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } }
                ToolbarItem(placement: .confirmationAction) { Button("Save") { save() } }
            }
            .onAppear { if !loaded { loaded = true; load() } }
        }
    }

    @ViewBuilder private func row(_ f: MktField) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            switch f.unit {
            case .yes:
                Picker(f.name, selection: Binding(get: { yes[f.id].map { $0 ? 1 : 0 } ?? -1 }, set: { yes[f.id] = $0 < 0 ? nil : $0 == 1 })) {
                    Text("Not entered").tag(-1); Text("Yes").tag(1); Text("No").tag(0)
                }
            case .words:
                Text(f.name)
                TextField("In a few words", text: text(f.id), axis: .vertical).lineLimit(1...4)
            default:
                HStack {
                    Text(f.name).fixedSize(horizontal: false, vertical: true)
                    Spacer(minLength: 10)
                    TextField("–", text: text(f.id)).keyboardType(.numbersAndPunctuation).multilineTextAlignment(.trailing).frame(width: 96).monospacedDigit()
                    Text(unit(f)).font(.footnote).foregroundStyle(.secondary)
                }
            }
            Text(box.settings.sheets[issue.id]?.from?[f.id].map { "Read by Claude in \($0)" } ?? f.where_).font(.caption).foregroundStyle(.secondary)
        }
    }
    private func text(_ id: String) -> Binding<String> { Binding(get: { texts[id] ?? "" }, set: { texts[id] = $0 }) }

    private func unit(_ f: MktField) -> String {
        switch f.unit {
        case .times: "×"
        case .percent: "%"
        case .share: "\(issue.market.sign) a share"
        case .money: issue.market == .india ? "₹ crore" : "$ million"
        case .year: "year"
        default: ""
        }
    }
    private func scale(_ f: MktField) -> Double { f.unit == .money ? (issue.market == .india ? 1e7 : 1e6) : 1 }

    private func load() {
        guard let s = box.settings.sheets[issue.id] else { return }
        for f in MktField.of(issue.market) {
            switch f.unit {
            case .words: texts[f.id] = s.notes[f.id]
            case .yes: yes[f.id] = s.values[f.id].map { $0 > 0 }
            default: texts[f.id] = s.values[f.id].map { v in
                let r = (v / scale(f) * 1e6).rounded() / 1e6
                return r == r.rounded() ? String(format: "%.0f", r) : "\(r)"
            }
            }
        }
    }
    private func save() {
        var s = MktSheet()
        for f in MktField.of(issue.market) {
            switch f.unit {
            case .words:
                let t = (texts[f.id] ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
                if !t.isEmpty { s.notes[f.id] = t }
            case .yes: if let y = yes[f.id] { s.values[f.id] = y ? 1 : 0 }
            default:
                let t = (texts[f.id] ?? "").replacingOccurrences(of: ",", with: "").replacingOccurrences(of: "−", with: "-").trimmingCharacters(in: .whitespaces)
                if let v = Double(t), v.isFinite { s.values[f.id] = v * scale(f) }
            }
        }
        s.changed = Markets.now
        if let old = box.settings.sheets[issue.id], let from = old.from {
            let same = from.filter { k, _ in s.values[k] == old.values[k] && s.notes[k] == old.notes[k] && (s.values[k] != nil || s.notes[k] != nil) }
            s.from = same.isEmpty ? nil : same
        }
        box.settings.sheets[issue.id] = s.empty ? nil : s
        Haptic.done(); dismiss()
    }
}
