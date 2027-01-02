import SwiftUI

struct GmailChatView: View {
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var look = Look.shared
    @ObservedObject private var g = GmailStore.shared
    @State private var selecting = false
    @State private var picked: Set<String> = []
    @State private var open: GmailRow?
    @State private var ask: Ask?
    @State private var query = ""
    @State private var found: [GmailRow] = []
    @State private var foundFor = ""
    @State private var looking = false
    @State private var lookNote = ""
    @FocusState private var typing: Bool

    private enum Ask {
        case snooze([GmailRow]), doneAll(Int)
    }

    private static var green: Color { Skin.v2 ? Skin.ink : Color(red: 0.12, green: 0.66, blue: 0.33) }

    private var accent: Color { look.accent(for: "chats").color }
    private var pinTint: Color { Skin.v2 ? Color.black : accent }
    private var visible: [GmailRow] { g.visible }
    private var rest: [GmailRow] { g.hidden }
    private var shown: [GmailRow] { q.isEmpty ? (g.showAll ? visible + rest : visible) : matched }
    private var pickedRows: [GmailRow] { shown.filter { picked.contains($0.id) } }

    private var q: String { query.trimmingCharacters(in: .whitespacesAndNewlines) }

    private var matched: [GmailRow] {
        let words = q.lowercased().split(separator: " ").map(String.init)
        return (visible + rest).filter { r in
            let hay = (r.from + " " + r.subject + " " + r.snippet).lowercased()
            return words.allSatisfy { hay.contains($0) }
        }
    }

    private var more: [GmailRow] {
        guard foundFor == q else { return [] }
        let have = Set(matched.map(\.id))
        return found.filter { !have.contains($0.id) }
    }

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
            .refreshable { await g.refresh() }
            .scrollDismissesKeyboard(.immediately)
            .safeAreaInset(edge: .bottom, spacing: 0) {
                if g.signedIn && !selecting { searchBar }
            }
            .onSheet()
            if selecting {
                CardBulkBar(items: bulkItems, off: picked.isEmpty)
                    .background(Paper.page.ignoresSafeArea(edges: .bottom))
            }
        }
        .background(TopBar.ground)
        .overlay(alignment: .bottom) {
            if let t = g.toast { CardToast(text: t).padding(.bottom, selecting ? 70 : g.signedIn ? 72 : 24) }
        }
        .task(id: query) { await lookUp() }
        .confirmationDialog(askTitle, isPresented: askShown, titleVisibility: .visible, presenting: ask) { a in
            askButtons(a)
        } message: { a in
            askMessage(a)
        }
        .sheet(item: $open) { r in
            GmailThreadView(row: r)
                .presentationDetents([.large])
                .presentationDragIndicator(.visible)
        }
        .onAppear {
            g.beginVisit()
            Task { await g.refresh() }
        }
        .onDisappear { g.pushRow() }
    }

    @ViewBuilder private var top: some View {
        if selecting {
            CardChatTop(picked.isEmpty ? "Select mails" : "\(picked.count) selected", leadingIcon: "xmark",
                        leadingLabel: "Stop selecting", leading: { endSelect() }) {
                let every = !shown.isEmpty && shown.allSatisfy { picked.contains($0.id) }
                CardTopWord(text: every ? "None" : "All") { picked = every ? [] : Set(shown.map(\.id)) }
            }
        } else {
            CardChatTop("Gmail", line: topLine, leading: { link.tab = "moo" }) { menu }
        }
    }

    private var topLine: String {
        guard g.signedIn else { return g.ended ? "sign in again" : "your important mail" }
        if g.refreshing && g.refreshedAt == nil { return g.email.isEmpty ? "reading your mail…" : g.email }
        var s = visible.isEmpty ? "nothing new" : "\(visible.count) to look at"
        if !rest.isEmpty { s += " · \(rest.count) hidden" }
        return s
    }

    private var menu: some View {
        Menu {
            if g.signedIn {
                Button { startSelect() } label: { Label("Select", systemImage: "checkmark.circle") }
                if g.showAll {
                    Button { g.setShowAll(false) } label: { Label("Hide read", systemImage: "eye.slash") }
                } else {
                    Button { g.setShowAll(true) } label: { Label(rest.isEmpty ? "Unhide all" : "Unhide all (\(rest.count))", systemImage: "eye") }
                }
                if !visible.isEmpty {
                    Button { ask = .doneAll(visible.count) } label: { Label("Mark all done", systemImage: "checkmark.circle.badge.questionmark") }
                }
                Button { Task { await g.refresh() } } label: { Label("Refresh", systemImage: "arrow.clockwise") }
            }
            Button { openGmail() } label: { Label("Open Gmail", systemImage: "arrow.up.forward.app") }
        } label: {
            TopButton.face("ellipsis")
        }
        .accessibilityLabel("More")
    }

    @ViewBuilder private var content: some View {
        if !g.signedIn {
            signInCard
        } else if !q.isEmpty {
            searchResults
        } else {
            if !g.problem.isEmpty {
                CardListNote(text: "Couldn't read your mail: \(g.problem). Pull to try again.")
            }
            if g.rows.isEmpty {
                if g.problem.isEmpty {
                    CardListNote(text: g.refreshedAt == nil ? "Reading your mail from Gmail…" : "No important mail in the last two weeks.")
                }
            } else {
                if visible.isEmpty {
                    CardListNote(text: rest.isEmpty ? "Nothing new." : "Nothing new. \(rest.count) read or done \(rest.count == 1 ? "mail is" : "mails are") hidden.",
                                 button: rest.isEmpty || g.showAll ? nil : "Unhide all") { g.setShowAll(true) }
                }
                if Skin.v2 && !selecting {
                    LiveMail(list: visible.filter { self.g.isUnread($0) }, time: { GmailStore.time($0) }, done: { r in self.g.done([r]) }, open: { r in self.open = r })
                        .listRowInsets(EdgeInsets())
                        .listRowBackground(Paper.page)
                        .listRowSeparator(.hidden)
                }
                ForEach(visible) { row($0) }
                if g.showAll && !rest.isEmpty {
                    CardListLabel(text: "Read, done and hidden")
                    ForEach(rest) { row($0) }
                }
            }
        }
    }

    @ViewBuilder private var searchResults: some View {
        ForEach(matched) { row($0) }
        if !selecting && !more.isEmpty {
            CardListLabel(text: "More in Gmail")
            ForEach(more) { row($0, onList: false) }
        }
        if !selecting {
            if looking && more.isEmpty {
                CardListNote(text: matched.isEmpty ? "Searching Gmail…" : "Searching the rest of Gmail…")
            } else if !lookNote.isEmpty {
                CardListNote(text: "Couldn't search Gmail: \(lookNote)")
            } else if matched.isEmpty && more.isEmpty && (foundFor == q || q.count < 2) {
                CardListNote(text: "Nothing in your mail matches “\(q)”.")
            }
        }
    }

    private var searchBar: some View {
        HStack(spacing: 8) {
            Image(systemName: "magnifyingglass")
                .font(.system(size: 16, weight: .medium))
                .foregroundStyle(.secondary)
                .accessibilityHidden(true)
            TextField("Search mail", text: $query)
                .font(.system(size: 16))
                .focused($typing)
                .submitLabel(.search)
                .autocorrectionDisabled()
                .textInputAutocapitalization(.never)
                .onSubmit { typing = false }
            if looking {
                ProgressView().controlSize(.small)
            }
            if !query.isEmpty {
                Button {
                    query = ""
                    typing = false
                } label: {
                    Image(systemName: "xmark.circle.fill").font(.system(size: 17)).foregroundStyle(.secondary)
                }
                .buttonStyle(.plain)
                .accessibilityLabel("Clear search")
            }
        }
        .padding(.horizontal, 16)
        .frame(height: 48)
        .contentShape(Pill())
        .onTapGesture { typing = true }
        .glass(Pill(), fallback: FilterLook.off)
        .padding(.horizontal, 16)
        .padding(.top, 6)
        .padding(.bottom, 8)
    }

    private func lookUp() async {
        let text = q
        guard text.count >= 2, g.signedIn else {
            found = []
            foundFor = ""
            lookNote = ""
            looking = false
            return
        }
        try? await Task.sleep(nanoseconds: 650_000_000)
        guard !Task.isCancelled else { return }
        looking = true
        lookNote = ""
        do {
            let rows = try await GmailAPI.search(text)
            guard !Task.isCancelled, text == q else { return }
            found = rows
        } catch {
            guard !Task.isCancelled, text == q else { return }
            if (error as? GmailError) == .signedOut { g.endSignIn() }
            found = []
            lookNote = GmailError.line(error)
        }
        foundFor = text
        looking = false
    }

    @ViewBuilder private var signInCard: some View {
        if g.hasClient {
            CardListNote(text: g.ended ? "Google ended the Gmail sign-in (it does that after 7 days while your Google app is in Testing). Sign in again to see your mail."
                                       : "Sign in with Google and your important mail shows here: the phone reads it from Gmail itself.",
                         button: g.signingIn ? "Signing in…" : g.ended ? "Sign in again" : "Sign in with Google") {
                Task { await g.signIn() }
            }
            if !g.setupLine.isEmpty { CardListNote(text: g.setupLine) }
        } else {
            CardListNote(text: "Gmail now works from the phone itself. Add your Google iOS client ID in Setup › Gmail, then sign in with Google.",
                         button: "Open Setup") { openSetup() }
        }
    }

    private func row(_ r: GmailRow, onList: Bool = true) -> some View {
        let away = g.isHidden(r)
        let fresh = g.isUnread(r) && !away
        let word = g.hiddenWord(r)
        let third = [word, r.snippet].filter { !$0.isEmpty }.joined(separator: " · ")
        let active = g.isOpen(r)
        let hiddenHere = g.mark(r)?.state == "hide"
        let pinned = g.isPinned(r)
        return HStack(alignment: .top, spacing: 10) {
            if selecting {
                RoundTick(on: picked.contains(r.id), tint: accent)
            } else {
                Circle().fill(fresh ? accent : Color.clear).frame(width: 9, height: 9)
                    .padding(.top, 7)
                    .accessibilityHidden(true)
            }
            VStack(alignment: .leading, spacing: 2) {
                HStack(alignment: .firstTextBaseline, spacing: 6) {
                    Text(r.from).font(.system(size: 16, weight: .semibold))
                        .foregroundStyle(away ? Color.secondary : Color.primary)
                        .lineLimit(1)
                    if r.count > 1 {
                        Text("\(r.count)").font(.system(size: 13)).foregroundStyle(Color.secondary)
                    }
                    Spacer(minLength: 6)
                    Text(GmailStore.time(r)).font(.system(size: 13)).foregroundStyle(Color.secondary)
                }
                HStack(alignment: .firstTextBaseline, spacing: 6) {
                    Text(r.subject).font(.system(size: 15))
                        .foregroundStyle(away ? Color.secondary : Color.primary)
                        .lineLimit(1)
                    if pinned {
                        Spacer(minLength: 6)
                        PinMark()
                    }
                }
                if !third.isEmpty {
                    Text(third).font(.system(size: 14)).foregroundStyle(Color.secondary).lineLimit(2)
                }
            }
        }
        .padding(.vertical, 5)
        .contentShape(Rectangle())
        .onTapGesture {
            if selecting { pick(r.id) } else {
                typing = false
                self.open = r
            }
        }
        .accessibilityElement(children: .combine)
        .accessibilityAddTraits(.isButton)
        .listRowBackground(Paper.page)
        .listRowSeparatorTint(Paper.line)
        .listRowInsets(EdgeInsets(top: 6, leading: 14, bottom: 6, trailing: 16))
        .swipeActions(edge: .trailing, allowsFullSwipe: true) {
            if !selecting && onList {
                if active {
                    Button { g.done([r]) } label: { Label("Done", systemImage: "checkmark") }
                        .tint(Self.green)
                    Button { ask = .snooze([r]) } label: { Label("Snooze", systemImage: "clock") }
                        .tint(Skin.c(.indigo))
                } else {
                    Button { g.unhide([r]) } label: { Label("Undo", systemImage: "arrow.uturn.backward") }
                        .tint(.gray)
                }
            }
        }
        .swipeActions(edge: .leading, allowsFullSwipe: true) {
            if !selecting {
                Button { g.pin([r], !pinned) } label: {
                    Label(pinned ? "Unpin" : "Pin", systemImage: pinned ? "pin.slash" : "pin")
                }
                .tint(pinTint)
            }
            if !selecting && onList {
                if away {
                    Button { g.unhide([r]) } label: { Label("Unhide", systemImage: "eye") }
                        .tint(.gray)
                } else if !hiddenHere {
                    Button { g.hide([r]) } label: { Label("Hide", systemImage: "eye.slash") }
                        .tint(.gray)
                }
            }
        }
        .contextMenu {
            if !selecting {
                Button { self.open = r } label: { Label("Open", systemImage: "envelope.open") }
                Button { GmailOpen.open(thread: r.id) } label: { Label("Open in Gmail", systemImage: "arrow.up.forward.app") }
                Button { g.pin([r], !pinned) } label: {
                    Label(pinned ? "Unpin" : "Pin", systemImage: pinned ? "pin.slash" : "pin")
                }
                if !onList {
                } else if active {
                    Button { g.done([r]) } label: { Label("Done", systemImage: "checkmark") }
                    Menu {
                        ForEach(MooCards.snoozes()) { s in
                            Button(s.label) { g.snooze([r], s) }
                        }
                    } label: {
                        Label("Snooze", systemImage: "clock")
                    }
                } else {
                    Button { g.unhide([r]) } label: { Label("Undo", systemImage: "arrow.uturn.backward") }
                }
                if !onList {
                } else if away {
                    Button { g.unhide([r]) } label: { Label("Unhide", systemImage: "eye") }
                } else {
                    Button { g.hide([r]) } label: { Label("Hide", systemImage: "eye.slash") }
                }
            }
        }
    }

    private var bulkItems: [CardBulkBar.Item] {
        let rows = pickedRows
        let allHidden = !rows.isEmpty && rows.allSatisfy { g.isHidden($0) }
        var out = [
            CardBulkBar.Item(id: "done", title: "Done", icon: "checkmark.circle") {
                g.done(rows)
                endSelect()
            },
            CardBulkBar.Item(id: "snooze", title: "Snooze", icon: "clock") { ask = .snooze(rows) }
        ]
        if allHidden {
            out.append(CardBulkBar.Item(id: "unhide", title: "Unhide", icon: "eye") {
                g.unhide(rows)
                endSelect()
            })
        } else {
            out.append(CardBulkBar.Item(id: "hide", title: "Hide", icon: "eye.slash") {
                g.hide(rows)
                endSelect()
            })
        }
        let allPinned = !rows.isEmpty && rows.allSatisfy { g.isPinned($0) }
        out.append(CardBulkBar.Item(id: "pin", title: allPinned ? "Unpin" : "Pin", icon: allPinned ? "pin.slash" : "pin") {
            g.pin(rows, !allPinned)
            endSelect()
        })
        return out
    }

    private func startSelect() {
        typing = false
        picked = []
        selecting = true
    }

    private func endSelect() {
        selecting = false
        picked = []
    }

    private func pick(_ id: String) {
        if picked.contains(id) { picked.remove(id) } else { picked.insert(id) }
    }

    private func openGmail() { GmailOpen.open() }

    private func openSetup() {
        link.tab = "moo"
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) { MooLink.shared.tab = "setup" }
    }

    private var askShown: Binding<Bool> {
        Binding(get: { ask != nil }, set: { if !$0 { ask = nil } })
    }

    private var askTitle: String {
        switch ask {
        case .snooze(let rows)?: return rows.count == 1 ? "Snooze till" : "Snooze \(rows.count) till"
        case .doneAll(let n)?: return "Mark all \(n) done?"
        case nil: return ""
        }
    }

    @ViewBuilder private func askButtons(_ a: Ask) -> some View {
        switch a {
        case .snooze(let rows):
            ForEach(MooCards.snoozes()) { s in
                Button(s.label) {
                    g.snooze(rows, s)
                    endSelect()
                }
            }
            Button("Cancel", role: .cancel) {}
        case .doneAll:
            Button("Mark all done") { g.doneAll() }
            Button("Cancel", role: .cancel) {}
        }
    }

    private func askMessage(_ a: Ask) -> Text {
        switch a {
        case .snooze:
            return Text("It comes back on the list then. Nothing changes in Gmail.")
        case .doneAll:
            return Text("Every mail on the list is marked done on this phone. Nothing changes in Gmail.")
        }
    }
}

#if targetEnvironment(simulator)
extension GmailChatView {
    init(picking: Set<String>) {
        self.init()
        _selecting = State(initialValue: true)
        _picked = State(initialValue: picking)
    }
}
#endif

private struct PinMark: View {
    var body: some View {
        Image(systemName: "pin.fill")
            .font(.system(size: 12, weight: .medium))
            .rotationEffect(.degrees(45))
            .foregroundStyle(Color.secondary.opacity(0.7))
            .accessibilityLabel("Pinned")
    }
}
