import SwiftUI

enum MktSource: String, CaseIterable, Identifiable {
    case alpaca, alpha, upstox, finnhub, massive, sec
    var id: String { rawValue }

    var name: String {
        switch self { case .upstox: "Upstox"; case .alpaca: "Alpaca"; case .alpha: "Alpha Vantage"; case .finnhub: "Finnhub"; case .massive: "Massive"; case .sec: "Your contact email" }
    }
    var gives: String {
        switch self {
        case .upstox: "India: options, lines within a day, new issues, accounts"
        case .alpaca: "Prices in the US"
        case .alpha: "Results dates and new issues in the US"
        case .finnhub: "Results dates in the US, with what was earned"
        case .massive: "New issues in the US, with their size"
        case .sec: "Filing pages in the US"
        }
    }
    var icon: String {
        switch self { case .upstox: "indianrupeesign"; case .alpaca: "dollarsign"; case .alpha: "calendar.badge.clock"; case .finnhub: "calendar"; case .massive: "sparkles"; case .sec: "envelope" }
    }
    var parts: [(key: MktKey, label: String)] {
        switch self {
        case .upstox: [(key: .upstox, label: "Analytics token")]
        case .alpaca: [(key: .alpacaID, label: "Key ID"), (key: .alpacaSecret, label: "Secret key")]
        case .alpha: [(key: .alpha, label: "Key")]
        case .finnhub: [(key: .finnhub, label: "Key")]
        case .massive: [(key: .massive, label: "Key")]
        case .sec: [(key: .contact, label: "Email")]
        }
    }
    var cost: String {
        switch self {
        case .upstox: "You can leave this out. It needs an Upstox account with your bank account linked. Opening is free; after the first year Upstox lists a yearly fee of ₹300 plus tax."
        case .alpaca: "Free, with a paper-only account: an email address, no bank account."
        case .alpha: "Free for private use, 25 readings a day. Kosmos needs three or four."
        case .finnhub, .massive: "Free for private use."
        case .sec: "Free."
        }
    }
    var steps: [String] {
        switch self {
        case .upstox: ["Open an account at Upstox, or sign in.", "Go to Developer Apps, then Analytics.", "Make an Analytics token. It lasts a year.", "Copy it and paste it here."]
        case .alpaca: ["Open a paper-only account at Alpaca, or sign in.", "Choose the paper account and make a new key pair. Its key ID starts with PK.", "Copy the key ID and the secret key and paste both here."]
        case .alpha: ["Open the key page and fill in the short form with an email address.", "The key shows at once. Copy it and paste it here."]
        case .finnhub: ["Make a free account at Finnhub.", "Copy the key from the first page and paste it here."]
        case .massive: ["Make a free account at Massive.", "Copy the key from the Keys page and paste it here."]
        case .sec: ["The US regulator likes to know whom to write to when a reader asks too much of its pages.", "Type an address you are happy to share with it, or leave this out: the pages come without it too."]
        }
    }
    var link: MktLink? {
        switch self {
        case .upstox: MktLink(name: "Open Upstox", link: "https://account.upstox.com/developer/apps")
        case .alpaca: MktLink(name: "Open Alpaca", link: "https://app.alpaca.markets/")
        case .alpha: MktLink(name: "Open Alpha Vantage", link: "https://www.alphavantage.co/support/#api-key")
        case .finnhub: MktLink(name: "Open Finnhub", link: "https://finnhub.io/dashboard")
        case .massive: MktLink(name: "Open Massive", link: "https://massive.com/dashboard/keys")
        case .sec: nil
        }
    }
    var note: String {
        switch self {
        case .upstox: "This token can only read. It can't place, change or cancel an order. It could also read your Upstox account, but Kosmos never asks for that."
        case .alpaca: "Paper keys are the right ones. Kosmos only reads prices with them and has no way to send an order."
        case .alpha: "Used for these dates only. This source takes its key in the web address, over a secure connection."
        case .finnhub, .massive: "Used for these dates only. You don't need it next to Alpha Vantage."
        case .sec: "It is sent to the US regulator with each filing page and to nobody else."
        }
    }

    var saved: Bool { parts.allSatisfy { $0.key.saved } }

    private var trial: MktAsk? {
        switch self {
        case .upstox: return MktUpstox.quotes(["NSE_INDEX|Nifty 50"])
        case .alpaca: return MktAlpaca.quotes(["SPY"])
        case .alpha: return MktAlpha.issues()
        case .finnhub:
            let day = MktClock.key(Date(), .us)
            return MktReports.dates(from: day, to: day)
        case .massive: return MktIPORead.usWaiting()
        case .sec: return nil
        }
    }

    func connect(_ typed: [String]) async -> (ok: Bool, says: String) {
        let old = parts.map { $0.key.read() }
        let typed = self == .alpaca ? MktAlpaca.pair(typed) : typed.map(MktRead.key)
        for (n, p) in parts.enumerated() where typed.indices.contains(n) && !typed[n].isEmpty {
            guard p.key.set(typed[n]) else { return (false, "The phone couldn't save it") }
        }
        guard let ask = trial else { return (true, "Saved") }
        do {
            _ = try await MktNet.shared.get(ask)
            return (true, "\(name) answers")
        } catch let f as MktFault {
            if f.says == "No internet" { return (true, "Saved. It is tried when there is internet.") }
            var says = f.says
            if self == .alpaca, f.code == 401 || f.code == 403 {
                let id = MktKey.alpacaID.read() ?? "", secret = MktKey.alpacaSecret.read() ?? ""
                var list = 200
                do { _ = try await MktNet.shared.get(MktAlpaca.share("SPY")) } catch let g as MktFault { list = g.code } catch { list = 0 }
                if [200, 401, 403].contains(list) { says = MktAlpaca.why(id: id, secret: secret, code: f.code, list: list) }
                if list == 200 { return (false, says) }
            }
            for (n, p) in parts.enumerated() { p.key.set(old[n]) }
            return (false, says)
        } catch { return (true, "Saved") }
    }

    func forget() { for p in parts { p.key.set(nil) } }
}

struct MktSourceRow: View {
    let source: MktSource
    let on: Bool

    var body: some View {
        HStack(spacing: 12) {
            Image(systemName: source.icon).font(.system(size: 16, weight: .medium)).frame(width: 26)
            VStack(alignment: .leading, spacing: 2) {
                Text(source.name).font(.system(size: 16, weight: .medium)).foregroundStyle(.primary)
                Text(source.gives).font(.system(size: 13)).foregroundStyle(.secondary)
            }
            Spacer(minLength: 8)
            if on { Image(systemName: "checkmark").font(.system(size: 13, weight: .semibold)).foregroundStyle(MktInk.up).accessibilityLabel("Connected") }
        }
        .contentShape(Rectangle())
    }
}

struct MktOpen: View, Identifiable {
    let name: String, gives: String, icon: String
    var id: String { name }

    static let all = [
        MktOpen(name: "NSE", gives: "Prices in India: shares, funds and indices, 1 to 3 minutes late", icon: "indianrupeesign"),
        MktOpen(name: "News", gives: "Headlines of the papers and notices of the exchanges", icon: "newspaper"),
        MktOpen(name: "Rates and economy", gives: "Government bonds, currencies, prices, growth, jobs", icon: "percent"),
        MktOpen(name: "The US regulator", gives: "Company accounts, filings, new issues", icon: "doc.text"),
    ]

    var body: some View {
        HStack(spacing: 12) {
            Image(systemName: icon).font(.system(size: 16, weight: .medium)).frame(width: 26)
            VStack(alignment: .leading, spacing: 2) {
                Text(name).font(.system(size: 16, weight: .medium))
                Text(gives).font(.system(size: 13)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            Spacer(minLength: 8)
            Image(systemName: "checkmark").font(.system(size: 13, weight: .semibold)).foregroundStyle(MktInk.up).accessibilityLabel("Works")
        }
        .padding(.vertical, 12)
        .accessibilityElement(children: .combine)
    }
}

struct MarketsKeysPage: View {
    @ObservedObject private var box = Markets.shared
    @State private var on: Set<MktSource> = []

    var body: some View {
        MktPage(title: "Keys", top: {
            Text("Most of Markets works without a key. A key stays on this phone and only reads.")
                .font(.system(size: 15)).foregroundStyle(MktInk.quiet).fixedSize(horizontal: false, vertical: true)
                .padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 16)
        }, sheet: {
            VStack(alignment: .leading, spacing: 26) {
                VStack(alignment: .leading, spacing: 10) {
                    MktHead("No key needed")
                    VStack(spacing: 0) {
                        ForEach(MktOpen.all) { o in
                            o
                            if o.id != MktOpen.all.last?.id { Divider().padding(.leading, 38) }
                        }
                    }
                    .miniCard(14)
                }
                group("Free, with an email address", [.alpaca, .alpha])
                group("Extras you can leave out", [.upstox, .finnhub, .massive, .sec])
                VStack(alignment: .leading, spacing: 10) {
                    MktHead("Just looking around")
                    Toggle(isOn: Binding(get: { box.settings.sample }, set: { Haptic.tap(); box.sample($0) })) {
                        VStack(alignment: .leading, spacing: 2) {
                            Text("Made-up prices").font(.system(size: 16, weight: .medium))
                            Text("To try the pages and the paper rules. Everything is marked as a sample.").font(.system(size: 13)).foregroundStyle(.secondary)
                        }
                    }
                    .miniCard()
                }
            }
        })
        .onAppear(perform: look)
    }

    private func look() { on = Set(MktSource.allCases.filter(\.saved)); box.look() }

    private func group(_ title: String, _ all: [MktSource]) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            MktHead(title)
            VStack(spacing: 0) {
                ForEach(all) { s in
                    NavigationLink { MktSourcePage(source: s) } label: {
                        HStack(spacing: 8) {
                            MktSourceRow(source: s, on: on.contains(s))
                            Image(systemName: "chevron.right").font(.system(size: 12, weight: .semibold)).foregroundStyle(.tertiary)
                        }
                        .padding(.vertical, 12)
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    if s != all.last { Divider().padding(.leading, 38) }
                }
            }
            .miniCard(14)
        }
    }
}

struct MktSourcePage: View {
    let source: MktSource
    @ObservedObject private var box = Markets.shared
    @Environment(\.openURL) private var openURL
    @State private var typed = ["", ""]
    @State private var saved = false
    @State private var busy = false
    @State private var line = ""
    @State private var failed = false
    @State private var forgetting = false

    var body: some View {
        Form {
            Section {
                ForEach(source.steps.indices, id: \.self) { n in
                    HStack(alignment: .firstTextBaseline, spacing: 10) {
                        if source.steps.count > 2 || source != .sec { Text("\(n + 1)").font(.system(size: 13, weight: .semibold)).foregroundStyle(.secondary).frame(width: 16) }
                        Text(source.steps[n]).font(.system(size: 15))
                    }
                }
                if let l = source.link, let u = URL(string: l.link) { Button(l.name) { openURL(u) } }
            } header: { Text(source.gives) } footer: { Text(source.cost) }

            Section {
                ForEach(source.parts.indices, id: \.self) { n in field(n) }
                Button(busy ? "Checking…" : source == .sec ? "Save" : saved ? "Save and check" : "Connect") { go() }
                    .disabled(busy || !ready)
                if !line.isEmpty { Text(line).font(.system(size: 15, weight: failed ? .medium : .regular)).foregroundStyle(failed ? Color.primary : .secondary) }
                if saved { Button("Forget it", role: .destructive) { forgetting = true } }
            } footer: { Text(source.note + " It stays in this phone's Keychain.") }
        }
        .paperList()
        .contentMargins(.top, 18, for: .scrollContent)
        .navigationTitle(source.name)
        .navigationBarTitleDisplayMode(.inline)
        .blackBar()
        .onAppear { saved = source.saved }
        .confirmationDialog("Forget \(source.name)?", isPresented: $forgetting, titleVisibility: .visible) {
            Button("Forget it", role: .destructive) {
                source.forget()
                saved = false
                line = "Forgotten"
                failed = false
                box.look()
            }
        } message: { Text("What was loaded stays. New prices need a key again.") }
    }

    @ViewBuilder private func field(_ n: Int) -> some View {
        let p = source.parts[n]
        if p.key == .alpacaID {
            TextField(saved ? "\(p.label) saved (type a new one to replace it)" : p.label, text: $typed[n])
                .textInputAutocapitalization(.never).autocorrectionDisabled()
        } else if p.key == .contact {
            TextField(saved ? "Saved (type a new one to replace it)" : p.label, text: $typed[n])
                .keyboardType(.emailAddress).textInputAutocapitalization(.never).autocorrectionDisabled()
        } else {
            SecureField(saved ? "\(p.label) saved (type a new one to replace it)" : p.label, text: $typed[n])
                .textInputAutocapitalization(.never).autocorrectionDisabled()
        }
    }

    private var clean: [String] { typed.map { $0.trimmingCharacters(in: .whitespacesAndNewlines) } }
    private var ready: Bool {
        let full = source.parts.indices.filter { !clean[$0].isEmpty }.count
        if source == .sec { return clean[0].contains("@") }
        return full == source.parts.count || (saved && full == 0)
    }

    private func go() {
        busy = true
        line = ""
        Keyboard.hide()
        let words = clean
        Task {
            let r = await source.connect(words)
            busy = false
            line = r.says
            failed = !r.ok
            saved = source.saved
            typed = ["", ""]
            r.ok ? Haptic.done() : Haptic.warn()
            box.look()
            if r.ok {
                if source == .upstox || source == .alpaca, box.settings.sample { box.sample(false) }
                await box.refreshAll(force: true)
                await box.refreshPrices()
            }
        }
    }
}

struct MarketsSetupSection: View {
    @State private var on: Set<MktSource> = []

    var body: some View {
        Section {
            ForEach(MktSource.allCases) { s in
                NavigationLink { MktSourcePage(source: s) } label: { MktSourceRow(source: s, on: on.contains(s)) }
            }
        } header: { Text("Markets") } footer: {
            Text("Prices for the Markets pages in Money. News, rates and most new issues work without a key. Keys stay on this phone and only read; Kosmos can't place an order.")
        }
        .onAppear { on = Set(MktSource.allCases.filter(\.saved)) }
    }
}
