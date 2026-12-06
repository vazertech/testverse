import SwiftUI

@MainActor
final class GmailChatModel: ObservableObject {
    @Published private(set) var chat: MooCards.Chat? = nil
    @Published private(set) var why = ""
    @Published private(set) var loaded = false
    @Published private(set) var showAll: Bool
    @Published private(set) var hidden: [String: Double]
    @Published private(set) var kept: [String: Double]
    @Published var selecting = false
    @Published var picked: Set<String> = []
    @Published private(set) var toast: String? = nil
    @Published private(set) var busy = false
    private(set) var seen: [String: Double]
    let visit = Date()
    private var toastGen = 0

    init() {
        let d = UserDefaults.standard
        showAll = d.bool(forKey: "gmailchat.showAll")
        hidden = (d.dictionary(forKey: "gmailchat.hidden") as? [String: Double]) ?? [:]
        kept = (d.dictionary(forKey: "gmailchat.kept") as? [String: Double]) ?? [:]
        let edge = Date().addingTimeInterval(-45 * 86400).timeIntervalSince1970
        seen = ((d.dictionary(forKey: "gmailchat.seen") as? [String: Double]) ?? [:]).filter { $0.value > edge }
    }

    var mails: [MooCard] {
        guard let c = chat else { return [] }
        var marks = Set<String>()
        var out: [MooCard] = []
        for card in c.cards.reversed() where !marks.contains(card.mark) {
            marks.insert(card.mark)
            out.append(card)
        }
        return out.sorted { GmailChatText.sortKey($0) > GmailChatText.sortKey($1) }
    }

    func seenBefore(_ c: MooCard) -> Bool { (seen[c.mark] ?? .infinity) < visit.timeIntervalSince1970 }

    func isHidden(_ c: MooCard) -> Bool {
        if hidden[c.mark] != nil || !c.isOpen { return true }
        return kept[c.mark] == nil && seenBefore(c) && c.day < Board.dayF.string(from: Date())
    }

    func hiddenWord(_ c: MooCard) -> String {
        switch c.state {
        case "done": return "Done"
        case "snoozed": return c.until.isEmpty ? "Snoozed" : "Snoozed till " + CardTime.ahead(c.until)
        case "earlier": return "Earlier"
        default: break
        }
        if hidden[c.mark] != nil { return "Hidden" }
        return isHidden(c) ? "Seen" : ""
    }

    func sawIt(_ c: MooCard) {
        guard seen[c.mark] == nil else { return }
        seen[c.mark] = Date().timeIntervalSince1970
        UserDefaults.standard.set(seen, forKey: "gmailchat.seen")
    }

    func card(_ mark: String) -> MooCard? { mails.first { $0.mark == mark } }

    func setShowAll(_ on: Bool) {
        showAll = on
        UserDefaults.standard.set(on, forKey: "gmailchat.showAll")
    }

    func hide(_ marks: [String], _ on: Bool) {
        let now = Date().timeIntervalSince1970
        for k in marks {
            hidden[k] = on ? now : nil
            kept[k] = on ? nil : now
        }
        persist()
        say(on ? (marks.count == 1 ? "Hidden" : "\(marks.count) hidden") : (marks.count == 1 ? "Back on the list" : "\(marks.count) back on the list"))
    }

    private func persist() {
        let d = UserDefaults.standard
        let edge = Date().addingTimeInterval(-45 * 86400).timeIntervalSince1970
        hidden = hidden.filter { $0.value > edge }
        kept = kept.filter { $0.value > edge }
        d.set(hidden, forKey: "gmailchat.hidden")
        d.set(kept, forKey: "gmailchat.kept")
    }

    func load(quiet: Bool = false) async {
        guard MooLink.shared.paired else {
            why = "unpaired"
            loaded = true
            return
        }
        let r = await MooCards.load("gmail")
        why = r.why
        if r.chat != nil || r.why == "gone" { chat = r.chat }
        loaded = true
        if let c = r.chat, r.why.isEmpty { await MooCards.seen("gmail", c) }
    }

    func act(_ marks: [String], _ what: String, opt: String? = nil, said: String) {
        guard !marks.isEmpty, !busy else { return }
        let now = what == "done" ? "done" : what == "snooze" ? "snoozed" : "open"
        if var c = chat {
            for i in c.cards.indices where marks.contains(c.cards[i].mark) && c.cards[i].state != "earlier" {
                c.cards[i].state = now
            }
            withAnimation(.easeOut(duration: 0.2)) { chat = c }
        }
        let all = marks.count
        run(marks) { card in await MooCards.act("gmail", card, what, opt: opt) } done: { ok, why in
            if ok == all { return said }
            if ok == 0 { return "Couldn't: " + why }
            return "\(ok) of \(all): " + why
        }
    }

    func stop(_ marks: [String]) {
        let these = marks.filter { card($0)?.canStop == true }
        guard !these.isEmpty, !busy else {
            say("Moo can only stop her own repeating reminders")
            return
        }
        run(these) { card in await MooCards.stop("gmail", card) } done: { ok, why in
            ok == these.count ? "Stopped" : "Couldn't stop: " + why
        }
    }

    private func run(_ marks: [String], _ call: @escaping (MooCard) async -> MooCards.Answer,
                     done words: @escaping (Int, String) -> String) {
        busy = true
        Task { @MainActor in
            var ok = 0
            var why = ""
            var reread = false
            for mk in marks {
                guard let first = self.card(mk) else { continue }
                var a = await call(first)
                if case .stale = a, !reread {
                    reread = true
                    await self.load(quiet: true)
                    if let fresh = self.card(mk) { a = await call(fresh) }
                }
                var away = false
                switch a {
                case .card: ok += 1
                case .stale: why = "the chat changed, try again"
                case .away:
                    why = "Moo is away"
                    away = true
                case .no(let w): why = w
                }
                if away { break }
            }
            await self.load(quiet: true)
            self.busy = false
            self.say(words(ok, why))
        }
    }

    func doneAll() {
        busy = true
        Task { @MainActor in
            let n = await MooCards.doneAll("gmail")
            await self.load(quiet: true)
            self.busy = false
            if let n { self.say(n == 0 ? "Nothing open" : "\(n) marked done") } else { self.say("Moo is away: try again later") }
        }
    }

    func startSelect() {
        picked = []
        selecting = true
    }

    func endSelect() {
        selecting = false
        picked = []
    }

    func pick(_ mark: String) {
        if picked.contains(mark) { picked.remove(mark) } else { picked.insert(mark) }
    }

    func say(_ s: String) {
        toastGen += 1
        let g = toastGen
        withAnimation(.easeOut(duration: 0.2)) { toast = s }
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: 2_400_000_000)
            if self.toastGen == g { withAnimation(.easeIn(duration: 0.2)) { self.toast = nil } }
        }
    }
}

enum GmailChatText {
    static func sortKey(_ c: MooCard) -> String {
        let s = c.due.isEmpty ? c.t : c.due.replacingOccurrences(of: "T", with: " ")
        return String(s.prefix(19))
    }

    static func time(_ c: MooCard) -> String { CardTime.list(sortKey(c)) }

    static func split(_ c: MooCard) -> (sender: String, snippet: String) {
        if c.own { return ("Moo", c.line) }
        guard let r = c.line.range(of: " · ") else { return (c.line.isEmpty ? "Gmail" : c.line, "") }
        return (String(c.line[..<r.lowerBound]), String(c.line[r.upperBound...]))
    }

    static func name(_ from: String) -> String {
        let s = from.trimmingCharacters(in: .whitespaces)
        guard let lt = s.firstIndex(of: "<"), lt > s.startIndex else { return s }
        let n = s[..<lt].trimmingCharacters(in: CharacterSet(charactersIn: " \""))
        return n.isEmpty ? s : n
    }
}

struct GmailChatView: View {
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var look = Look.shared
    @StateObject private var m = GmailChatModel()
    @Environment(\.openURL) private var openURL
    @State private var ask: Ask?

    private enum Ask {
        case snooze([String]), doneAll(Int)
    }

    private static let green = Color(red: 0.12, green: 0.66, blue: 0.33)

    private var accent: Color { look.accent(for: "chats").color }
    private var all: [MooCard] { m.mails }
    private var visible: [MooCard] { all.filter { !m.isHidden($0) } }
    private var rest: [MooCard] { all.filter { m.isHidden($0) } }
    private var shown: [MooCard] { m.showAll ? visible + rest : visible }
    private var openCount: Int { all.filter(\.isOpen).count }

    var body: some View {
        VStack(spacing: 0) {
            top
            List {
                content
                Color.clear.frame(height: 12)
                    .listRowSeparator(.hidden)
                    .listRowBackground(Color.clear)
            }
            .listStyle(.plain)
            .scrollContentBackground(.hidden)
            .environment(\.defaultMinListRowHeight, 1)
            .refreshable { await m.load() }
            .onSheet()
            if m.selecting {
                CardBulkBar(items: bulkItems, off: m.picked.isEmpty || m.busy)
                    .background(Paper.page.ignoresSafeArea(edges: .bottom))
            }
        }
        .background(Color.black.ignoresSafeArea())
        .overlay(alignment: .bottom) {
            if let t = m.toast { CardToast(text: t).padding(.bottom, m.selecting ? 70 : 24) }
        }
        .confirmationDialog(askTitle, isPresented: askShown, titleVisibility: .visible, presenting: ask) { a in
            askButtons(a)
        } message: { a in
            askMessage(a)
        }
        .onAppear { Task { await m.load() } }
        .onDisappear { MooCards.redrawList() }
    }

    @ViewBuilder private var top: some View {
        if m.selecting {
            CardChatTop(m.picked.isEmpty ? "Select mails" : "\(m.picked.count) selected", leadingIcon: "xmark",
                        leadingLabel: "Stop selecting", leading: { m.endSelect() }) {
                let every = !shown.isEmpty && shown.allSatisfy { m.picked.contains($0.mark) }
                CardTopWord(text: every ? "None" : "All") { m.picked = every ? [] : Set(shown.map(\.mark)) }
            }
        } else {
            CardChatTop("Gmail", line: topLine, leading: { link.tab = "moo" }) { menu }
        }
    }

    private var topLine: String {
        if m.why == "away", let k = m.chat?.kept { return "Moo is away · as of " + CardTime.list(GmailChatText.clock.string(from: k)) }
        if m.why == "away" { return "Moo is away" }
        guard m.chat != nil else { return "your important mail" }
        var s = visible.isEmpty ? "nothing new" : "\(visible.count) to look at"
        if !rest.isEmpty { s += " · \(rest.count) hidden" }
        return s
    }

    private var menu: some View {
        Menu {
            Button { m.startSelect() } label: { Label("Select", systemImage: "checkmark.circle") }
            if m.showAll {
                Button { m.setShowAll(false) } label: { Label("Hide seen", systemImage: "eye.slash") }
            } else {
                Button { m.setShowAll(true) } label: { Label(rest.isEmpty ? "Unhide all" : "Unhide all (\(rest.count))", systemImage: "eye") }
            }
            if openCount > 0 {
                Button { ask = .doneAll(openCount) } label: { Label("Mark all done", systemImage: "checkmark.circle.badge.questionmark") }
            }
            Button { Task { await m.load() } } label: { Label("Refresh", systemImage: "arrow.clockwise") }
        } label: {
            TopButton.face("ellipsis")
        }
        .accessibilityLabel("More")
    }

    @ViewBuilder private var content: some View {
        if !link.paired {
            CardListNote(text: "Pair this phone with Moo and the mail she flags shows here.")
        } else if m.why == "gone" {
            CardListNote(text: "Gmail isn't connected to Moo. On the PC, run tools\\gmail_login.py and click Allow.")
        } else if m.chat == nil {
            CardListNote(text: m.loaded ? (m.why == "away" ? "Moo is away. Your mail shows here when her PC is on." : "Moo couldn't read the mail: \(m.why)")
                                        : "Reading your mail from Moo…")
        } else {
            if visible.isEmpty {
                CardListNote(text: rest.isEmpty ? "No mail from Moo yet." : "Nothing new. \(rest.count) seen or done \(rest.count == 1 ? "mail is" : "mails are") hidden.",
                             button: rest.isEmpty || m.showAll ? nil : "Unhide all") { m.setShowAll(true) }
            }
            ForEach(visible, id: \.mark) { row($0) }
            if m.showAll && !rest.isEmpty {
                CardListLabel(text: "Seen, done and hidden")
                ForEach(rest, id: \.mark) { row($0) }
            }
        }
    }

    private func row(_ c: MooCard) -> some View {
        let parts = GmailChatText.split(c)
        let away = m.isHidden(c)
        let fresh = !m.seenBefore(c) && c.isOpen
        let word = away ? m.hiddenWord(c) : ""
        let third = [word, parts.snippet].filter { !$0.isEmpty }.joined(separator: " · ")
        return HStack(alignment: .top, spacing: 10) {
            if m.selecting {
                RoundTick(on: m.picked.contains(c.mark), tint: accent)
            } else {
                Circle().fill(fresh ? accent : Color.clear).frame(width: 9, height: 9)
                    .padding(.top, 7)
                    .accessibilityHidden(true)
            }
            VStack(alignment: .leading, spacing: 2) {
                HStack(alignment: .firstTextBaseline, spacing: 8) {
                    Text(GmailChatText.name(parts.sender)).font(.system(size: 16, weight: .semibold))
                        .foregroundStyle(away ? Color.secondary : Color.primary)
                        .lineLimit(1)
                    Spacer(minLength: 6)
                    Text(GmailChatText.time(c)).font(.system(size: 13)).foregroundStyle(Color.secondary)
                }
                Text(c.title.isEmpty ? "(no subject)" : c.title).font(.system(size: 15))
                    .foregroundStyle(away ? Color.secondary : Color.primary)
                    .lineLimit(1)
                if !third.isEmpty {
                    Text(third).font(.system(size: 14)).foregroundStyle(Color.secondary).lineLimit(2)
                }
            }
        }
        .padding(.vertical, 5)
        .contentShape(Rectangle())
        .onTapGesture {
            if m.selecting { m.pick(c.mark) } else { open(c) }
        }
        .onAppear { m.sawIt(c) }
        .accessibilityElement(children: .combine)
        .accessibilityAddTraits(.isButton)
        .listRowBackground(Paper.page)
        .listRowSeparatorTint(Paper.line)
        .listRowInsets(EdgeInsets(top: 6, leading: 14, bottom: 6, trailing: 16))
        .swipeActions(edge: .trailing, allowsFullSwipe: true) {
            if !m.selecting {
                if c.isOpen {
                    Button { m.act([c.mark], "done", said: "Done") } label: { Label("Done", systemImage: "checkmark") }
                        .tint(Self.green)
                    Button { ask = .snooze([c.mark]) } label: { Label("Snooze", systemImage: "clock") }
                        .tint(.indigo)
                } else if c.canUndo {
                    Button { m.act([c.mark], "open", said: "Back on the list") } label: { Label("Undo", systemImage: "arrow.uturn.backward") }
                        .tint(.gray)
                }
            }
        }
        .swipeActions(edge: .leading, allowsFullSwipe: true) {
            if !m.selecting {
                if m.hidden[c.mark] != nil || (away && c.isOpen) {
                    Button { m.hide([c.mark], false) } label: { Label("Unhide", systemImage: "eye") }
                        .tint(.gray)
                } else if !away {
                    Button { m.hide([c.mark], true) } label: { Label("Hide", systemImage: "eye.slash") }
                        .tint(.gray)
                }
            }
        }
        .contextMenu {
            if !m.selecting {
                if URL(string: c.url) != nil && !c.url.isEmpty {
                    Button { open(c) } label: { Label("Open in Gmail", systemImage: "envelope.open") }
                }
                if c.isOpen {
                    Button { m.act([c.mark], "done", said: "Done") } label: { Label("Done", systemImage: "checkmark") }
                    Menu {
                        ForEach(MooCards.snoozes()) { s in
                            Button(s.label) { m.act([c.mark], "snooze", opt: s.id, said: "Snoozed: " + s.label) }
                        }
                    } label: {
                        Label("Snooze", systemImage: "clock")
                    }
                } else if c.canUndo {
                    Button { m.act([c.mark], "open", said: "Back on the list") } label: { Label("Undo", systemImage: "arrow.uturn.backward") }
                }
                if m.hidden[c.mark] != nil || (away && c.isOpen) {
                    Button { m.hide([c.mark], false) } label: { Label("Unhide", systemImage: "eye") }
                } else if !away {
                    Button { m.hide([c.mark], true) } label: { Label("Hide", systemImage: "eye.slash") }
                }
                if c.canStop {
                    Button(role: .destructive) { m.stop([c.mark]) } label: { Label("Stop repeating", systemImage: "bell.slash") }
                }
            }
        }
    }

    private func open(_ c: MooCard) {
        m.sawIt(c)
        if let u = URL(string: c.url), !c.url.isEmpty {
            openURL(u)
        } else if c.key == "_login" {
            m.say("On the PC, run tools\\gmail_login.py")
        }
    }

    private var bulkItems: [CardBulkBar.Item] {
        let marks = shown.map(\.mark).filter { m.picked.contains($0) }
        let cards = shown.filter { m.picked.contains($0.mark) }
        let open = cards.filter(\.isOpen).map(\.mark)
        let allHidden = !cards.isEmpty && cards.allSatisfy { m.isHidden($0) && (m.hidden[$0.mark] != nil || $0.isOpen) }
        var out = [
            CardBulkBar.Item(id: "done", title: "Done", icon: "checkmark.circle") {
                m.act(open, "done", said: open.count == 1 ? "Done" : "\(open.count) done")
                m.endSelect()
            },
            CardBulkBar.Item(id: "snooze", title: "Snooze", icon: "clock") { ask = .snooze(open) }
        ]
        if allHidden {
            out.append(CardBulkBar.Item(id: "unhide", title: "Unhide", icon: "eye") {
                m.hide(marks, false)
                m.endSelect()
            })
        } else {
            out.append(CardBulkBar.Item(id: "hide", title: "Hide", icon: "eye.slash") {
                m.hide(marks, true)
                m.endSelect()
            })
        }
        if cards.contains(where: \.canStop) {
            out.append(CardBulkBar.Item(id: "stop", title: "Stop", icon: "bell.slash", red: true) {
                m.stop(marks)
                m.endSelect()
            })
        }
        return out
    }

    private var askShown: Binding<Bool> {
        Binding(get: { ask != nil }, set: { if !$0 { ask = nil } })
    }

    private var askTitle: String {
        switch ask {
        case .snooze(let marks)?: return marks.count == 1 ? "Snooze till" : "Snooze \(marks.count) till"
        case .doneAll(let n)?: return "Mark all \(n) done?"
        case nil: return ""
        }
    }

    @ViewBuilder private func askButtons(_ a: Ask) -> some View {
        switch a {
        case .snooze(let marks):
            ForEach(MooCards.snoozes()) { s in
                Button(s.label) {
                    m.act(marks, "snooze", opt: s.id, said: "Snoozed: " + s.label)
                    m.endSelect()
                }
            }
            Button("Cancel", role: .cancel) {}
        case .doneAll:
            Button("Mark all done") { m.doneAll() }
            Button("Cancel", role: .cancel) {}
        }
    }

    private func askMessage(_ a: Ask) -> Text {
        switch a {
        case .snooze:
            return Text("Moo brings it back then. Nothing changes in Gmail.")
        case .doneAll:
            return Text("Every open and snoozed card in Moo's Gmail chat is marked done. Nothing changes in Gmail.")
        }
    }
}

extension GmailChatText {
    static let clock: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "yyyy-MM-dd HH:mm:ss"
        return f
    }()
}
