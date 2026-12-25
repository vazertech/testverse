import SwiftUI

enum MktSource: String, CaseIterable, Identifiable {
    case upstox, alpaca, finnhub, massive, sec
    var id: String { rawValue }

    var name: String {
        switch self { case .upstox: "Upstox"; case .alpaca: "Alpaca"; case .finnhub: "Finnhub"; case .massive: "Massive"; case .sec: "Your contact email" }
    }
    var gives: String {
        switch self {
        case .upstox: "Prices in India, option chains, new issues"
        case .alpaca: "Prices in the US"
        case .finnhub: "Results dates in the US"
        case .massive: "New issues in the US"
        case .sec: "Filing pages in the US"
        }
    }
    var icon: String {
        switch self { case .upstox: "indianrupeesign"; case .alpaca: "dollarsign"; case .finnhub: "calendar"; case .massive: "sparkles"; case .sec: "envelope" }
    }
    var parts: [(key: MktKey, label: String)] {
        switch self {
        case .upstox: [(key: .upstox, label: "Analytics token")]
        case .alpaca: [(key: .alpacaID, label: "Key ID"), (key: .alpacaSecret, label: "Secret key")]
        case .finnhub: [(key: .finnhub, label: "Key")]
        case .massive: [(key: .massive, label: "Key")]
        case .sec: [(key: .contact, label: "Email")]
        }
    }
    var cost: String {
        switch self {
        case .upstox: "Free to use. It needs an Upstox account, which can have a yearly fee."
        case .alpaca: "Free, with a paper-only account."
        case .finnhub, .massive: "Free for private use."
        case .sec: "Free."
        }
    }
    var steps: [String] {
        switch self {
        case .upstox: ["Open an account at Upstox, or sign in.", "Go to Developer Apps, then Analytics.", "Make an Analytics token. It lasts a year.", "Copy it and paste it here."]
        case .alpaca: ["Open a paper-only account at Alpaca, or sign in.", "Choose the paper account and make a new key pair.", "Copy the key ID and the secret key and paste both here."]
        case .finnhub: ["Make a free account at Finnhub.", "Copy the key from the first page and paste it here."]
        case .massive: ["Make a free account at Massive.", "Copy the key from the Keys page and paste it here."]
        case .sec: ["The US regulator asks every reader of its filing pages for a contact address.", "Type one you are happy to share with it. Without it, those pages stay out and the rest works."]
        }
    }
    var link: MktLink? {
        switch self {
        case .upstox: MktLink(name: "Open Upstox", link: "https://account.upstox.com/developer/apps")
        case .alpaca: MktLink(name: "Open Alpaca", link: "https://app.alpaca.markets/")
        case .finnhub: MktLink(name: "Open Finnhub", link: "https://finnhub.io/dashboard")
        case .massive: MktLink(name: "Open Massive", link: "https://massive.com/dashboard/keys")
        case .sec: nil
        }
    }
    var note: String {
        switch self {
        case .upstox: "This token can only read. It can't place, change or cancel an order. It could also read your Upstox account, but Kosmos never asks for that."
        case .alpaca: "Use the paper account's keys, not a live account's. Kosmos only reads prices with them and has no way to send an order."
        case .finnhub, .massive: "Used for these dates only."
        case .sec: "It is sent to the US regulator with each filing page and to nobody else."
        }
    }

    var saved: Bool { parts.allSatisfy { $0.key.saved } }

    private var trial: MktAsk? {
        switch self {
        case .upstox: return MktUpstox.quotes(["NSE_INDEX|Nifty 50"])
        case .alpaca: return MktAlpaca.quotes(["SPY"])
        case .finnhub:
            let day = MktClock.key(Date(), .us)
            return MktReports.dates(from: day, to: day)
        case .massive: return MktIPORead.usWaiting()
        case .sec: return nil
        }
    }

    func connect(_ typed: [String]) async -> (ok: Bool, says: String) {
        let old = parts.map { $0.key.read() }
        for (n, p) in parts.enumerated() where typed.indices.contains(n) && !typed[n].isEmpty {
            guard p.key.set(typed[n]) else { return (false, "The phone couldn't save it") }
        }
        guard let ask = trial else { return (true, "Saved") }
        do {
            _ = try await MktNet.shared.get(ask)
            return (true, "\(name) answers")
        } catch let f as MktFault {
            if f.says == "No internet" { return (true, "Saved. It is tried when there is internet.") }
            for (n, p) in parts.enumerated() { p.key.set(old[n]) }
            return (false, f.says)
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

struct MarketsKeysPage: View {
    @ObservedObject private var box = Markets.shared
    @State private var on: Set<MktSource> = []

    var body: some View {
        MktPage(title: "Keys", top: {
            Text("Each source gives you its own key. It stays on this phone and only reads.")
                .font(.system(size: 15)).foregroundStyle(MktInk.quiet).fixedSize(horizontal: false, vertical: true)
                .padding(.horizontal, 16).padding(.top, 6).padding(.bottom, 16)
        }, sheet: {
            VStack(alignment: .leading, spacing: 26) {
                group("Prices", [.upstox, .alpaca])
                group("Dates and new issues", [.finnhub, .massive, .sec])
                VStack(alignment: .leading, spacing: 10) {
                    MktHead("Without a key")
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
                if !line.isEmpty { Text(line).font(.footnote).foregroundStyle(.secondary) }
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
                box.look()
            }
        } message: { Text("What was loaded stays. New prices need a key again.") }
    }

    @ViewBuilder private func field(_ n: Int) -> some View {
        let p = source.parts[n]
        if p.key == .contact {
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
