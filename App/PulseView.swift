import SwiftUI
import UIKit

enum PulseLook {
    static let palette: [Color] = [
        Color(red: 0.31, green: 0.42, blue: 1), Color(red: 0.95, green: 0.44, blue: 0.11), Color(red: 0.12, green: 0.66, blue: 0.33),
        Color(red: 0.06, green: 0.62, blue: 0.69), Color(red: 0.91, green: 0.21, blue: 0.36), Color(red: 0.56, green: 0.36, blue: 0.97),
        Color(red: 0.94, green: 0.55, blue: 0), Color(red: 0.18, green: 0.53, blue: 0.88)
    ]

    static func color(_ s: String) -> Color {
        var h: UInt32 = 5381
        for b in s.utf8 { h = (h &* 33) &+ UInt32(b) }
        return palette[Int(h % UInt32(palette.count))]
    }

    static func initials(_ name: String) -> String {
        let parts = name.split(separator: " ").prefix(2)
        let s = parts.compactMap { $0.first.map(String.init) }.joined()
        return s.isEmpty ? "?" : s.uppercased()
    }

    static func stateName(_ s: String) -> String {
        switch s {
        case "triage": return "Triage"
        case "backlog": return "Backlog"
        case "todo": return "To do"
        case "in_progress": return "In progress"
        case "in_review": return "In review"
        case "blocked": return "Blocked"
        case "done": return "Done"
        case "canceled": return "Canceled"
        case "": return "Other"
        default: return s.replacingOccurrences(of: "_", with: " ").capitalized
        }
    }

    static func stateIcon(_ s: String) -> String {
        switch s {
        case "triage": return "tray"
        case "backlog": return "circle.dashed"
        case "todo": return "circle"
        case "in_progress": return "circle.lefthalf.filled"
        case "in_review": return "eye.circle"
        case "blocked": return "exclamationmark.octagon"
        case "done": return "checkmark.circle.fill"
        case "canceled": return "xmark.circle"
        default: return "archivebox"
        }
    }

    static func stateColor(_ s: String) -> Color {
        switch s {
        case "in_progress": return Color(red: 0.18, green: 0.53, blue: 0.88)
        case "in_review": return Color(red: 0.95, green: 0.44, blue: 0.11)
        case "blocked": return Color(red: 0.9, green: 0.28, blue: 0.3)
        case "done": return Color(red: 0.12, green: 0.66, blue: 0.33)
        default: return .secondary
        }
    }

    static let states = ["in_progress", "in_review", "todo", "backlog", "blocked", "triage", ""]
    static let prios = ["urgent", "high", "medium", "low", "none"]

    static func prioName(_ p: String) -> String { p.isEmpty || p == "none" ? "No priority" : p.capitalized }

    static func prioColor(_ p: String) -> Color {
        switch p {
        case "urgent": return Color(red: 0.9, green: 0.28, blue: 0.3)
        case "high": return Color(red: 0.94, green: 0.55, blue: 0)
        default: return .secondary
        }
    }

    @ViewBuilder static func prioIcon(_ p: String) -> some View {
        switch p {
        case "urgent": Image(systemName: "exclamationmark.square.fill")
        case "high": Image(systemName: "cellularbars", variableValue: 1)
        case "medium": Image(systemName: "cellularbars", variableValue: 0.66)
        case "low": Image(systemName: "cellularbars", variableValue: 0.33)
        default: Image(systemName: "minus")
        }
    }

    static func web(_ key: String) -> URL? {
        guard let a = PulseKey.address, let host = URLComponents(string: a)?.host else { return nil }
        return URL(string: "https://\(host)/i/\(key)")
    }

    static var tabRoom: CGFloat { 0 }
}

struct PulseAvatar: View {
    var name: String
    var size: CGFloat = 32

    var body: some View {
        let c = PulseLook.color(name)
        Text(PulseLook.initials(name))
            .font(.system(size: size * 0.38, weight: .semibold))
            .foregroundStyle(c)
            .frame(width: size, height: size)
            .background(Circle().fill(c.opacity(0.15)))
            .accessibilityHidden(true)
    }
}

struct PulseKeyChip: View {
    var key: String
    var ticket = false

    var body: some View {
        let c = ticket ? Color(red: 0.56, green: 0.36, blue: 0.97) : PulseLook.color(key.components(separatedBy: "-").first ?? key)
        HStack(spacing: 3) {
            if ticket { Image(systemName: "ticket").font(.system(size: 9, weight: .semibold)) }
            Text(key).font(.caption2.weight(.semibold)).monospacedDigit()
        }
        .foregroundStyle(c)
        .padding(.horizontal, 6)
        .padding(.vertical, 2)
        .background(Capsule().fill(c.opacity(0.13)))
    }
}

struct PulseSectionHeader: View {
    var title: String
    var icon: String
    var count: Int?
    var tint: Color = .secondary

    var body: some View {
        HStack(spacing: 7) {
            Image(systemName: icon).font(.footnote.weight(.semibold)).foregroundStyle(tint)
            Text(title).font(.footnote.weight(.semibold)).foregroundStyle(.primary)
            if let count { Text("\(count)").font(.footnote.weight(.medium)).foregroundStyle(.secondary).monospacedDigit() }
            Spacer()
        }
        .textCase(nil)
        .padding(.top, 14)
        .padding(.bottom, 2)
        .accessibilityElement(children: .combine)
        .accessibilityAddTraits(.isHeader)
    }
}

struct PulseTopRow: View {
    var onChats: () -> Void

    var body: some View {
        HStack(spacing: 20) {
            Button(action: onChats) {
                Text("Chats").font(TopBar.title).kerning(-0.4).foregroundStyle(TopBar.dim)
                    .frame(height: 44).contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityHint("Back to your chats")
            Text("Pulse").font(TopBar.title).kerning(-0.4).foregroundStyle(TopBar.ink)
                .accessibilityAddTraits([.isSelected, .isHeader])
        }
        .frame(height: 44)
    }
}

struct PulseSegment: View {
    @Binding var selection: Int
    var unread: Int
    @Namespace private var ns

    var body: some View {
        HStack(spacing: 0) {
            part(0, "Chats", "bubble.left.and.bubble.right", badge: unread)
            part(1, "Work items", "checklist", badge: 0)
        }
        .padding(3)
        .background(Capsule().fill(FilterLook.off))
    }

    private func part(_ i: Int, _ title: String, _ icon: String, badge: Int) -> some View {
        Button {
            guard selection != i else { return }
            UISelectionFeedbackGenerator().selectionChanged()
            withAnimation(.snappy(duration: 0.22)) { selection = i }
        } label: {
            HStack(spacing: 6) {
                Image(systemName: icon).font(.footnote.weight(.medium))
                Text(title).font(FilterLook.font).lineLimit(1)
                if badge > 0 {
                    Text(badge > 99 ? "99+" : "\(badge)").font(.caption2.weight(.semibold)).monospacedDigit()
                        .foregroundStyle(.white)
                        .padding(.horizontal, 6).padding(.vertical, 1)
                        .background(Capsule().fill(Look.shared.accent.color))
                }
            }
            .foregroundStyle(selection == i ? Color(.systemBackground) : Color.primary)
            .frame(maxWidth: .infinity)
            .frame(height: FilterLook.height)
            .background {
                if selection == i {
                    Capsule().fill(Color.primary)
                        .matchedGeometryEffect(id: "pill", in: ns)
                }
            }
            .contentShape(Capsule())
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(selection == i ? .isSelected : [])
    }
}

enum PulseFilter: String, CaseIterable, Identifiable {
    case mentioned, assigned, review, created, due, all
    var id: String { rawValue }

    var title: String {
        switch self {
        case .mentioned: return "Mentioned"
        case .assigned: return "Assigned to me"
        case .review: return "In review"
        case .created: return "Created by me"
        case .due: return "Due soon"
        case .all: return "All open"
        }
    }

    var icon: String {
        switch self {
        case .mentioned: return "at"
        case .assigned: return "person.crop.circle"
        case .review: return "eye"
        case .created: return "square.and.pencil"
        case .due: return "calendar.badge.exclamationmark"
        case .all: return "tray.full"
        }
    }
}

struct PulseOpen: Identifiable {
    var key: String
    var ticket: Bool
    var focus: String?
    var reply = false
    var id: String { key + "|" + (focus ?? "") }
}

struct PulseStateAsk: Identifiable {
    var key: String
    var state: String
    var id: String { key + state }
}

struct PulseView: View {
    @ObservedObject private var inbox = PulseInbox.shared
    @ObservedObject private var store = PulseStore.shared
    @ObservedObject private var look = Look.shared
    @AppStorage("pulse.segment") private var segment = 0
    @AppStorage("pulse.filter") private var filterRaw = PulseFilter.assigned.rawValue
    @AppStorage("pulse.group") private var groupRaw = "state"
    @AppStorage("pulse.project") private var project = ""
    @AppStorage("pulse.hot") private var hotOnly = false
    @State private var query = ""
    @State private var open: PulseOpen?
    @State private var quick: PulseReplyTo?
    @State private var ask: PulseStateAsk?
    @State private var toast = ""
    @State private var toastId = 0
    @State private var keyboard = false
    @State private var newItem = false
    @FocusState private var searching: Bool

    private var filter: PulseFilter { PulseFilter(rawValue: filterRaw) ?? .assigned }

    var body: some View {
        VStack(spacing: 0) {
            header
            VStack(spacing: 0) {
                sheetTop
                if !store.hasKey {
                    noKey
                } else if segment == 0 {
                    mentionsList
                } else {
                    itemsList
                }
            }
            .onSheet()
        }
        .background(Color.black)
        .safeAreaInset(edge: .bottom, spacing: 0) { bottom }
        .overlay(alignment: .bottom) { toastView }
        .sheet(item: $open) { PulseThreadSheet(open: $0) }
        .sheet(isPresented: $newItem) { PulseNewItem { say($0) } }
        .pulseStateConfirm($ask) { say($0) }
        .onAppear {
            inbox.start()
            if store.stats == nil { Task { await store.look(numbers: true) } }
        }
        .onDisappear { inbox.stop() }
        .onReceive(NotificationCenter.default.publisher(for: UIApplication.didBecomeActiveNotification)) { _ in
            Task { await inbox.refresh() }
        }
        .onReceive(NotificationCenter.default.publisher(for: UIResponder.keyboardWillShowNotification)) { _ in keyboard = true }
        .onReceive(NotificationCenter.default.publisher(for: UIResponder.keyboardWillHideNotification)) { _ in keyboard = false }
    }

    private func close() {
        UISelectionFeedbackGenerator().selectionChanged()
        withAnimation(.snappy(duration: 0.25)) { TabState.shared.pulse = false }
    }

    private func say(_ s: String) {
        toastId += 1
        let me = toastId
        withAnimation(.easeOut(duration: 0.2)) { toast = s }
        DispatchQueue.main.asyncAfter(deadline: .now() + 3) {
            if toastId == me { withAnimation(.easeIn(duration: 0.25)) { toast = "" } }
        }
    }

    private var header: some View {
        HStack(alignment: .center, spacing: 10) {
            PulseTopRow(onChats: close)
            if inbox.busy { ProgressView().controlSize(.small).tint(TopBar.ink) }
            Spacer(minLength: 0)
            if segment == 0 && inbox.unread > 0 {
                TopButton(icon: "envelope.open", label: "Mark all read") { inbox.markAllRead() }
            }
            if store.hasKey {
                TopButton(icon: "plus", label: "New work item") { newItem = true }
            }
        }
        .frame(height: 44)
        .padding(.horizontal, 16)
        .padding(.vertical, 14)
        .background(Color.black)
        .contentShape(Rectangle())
        .gesture(DragGesture(minimumDistance: 30).onEnded { v in
            if v.translation.width > 80 && abs(v.translation.height) < 60 { close() }
        })
    }

    private var sheetTop: some View {
        VStack(alignment: .leading, spacing: 12) {
            PulseSegment(selection: $segment, unread: inbox.unread)
            if segment == 1 && store.hasKey {
                search
                chips
            }
        }
        .padding(.horizontal, 16)
        .padding(.top, 16)
        .padding(.bottom, 6)
    }

    private var search: some View {
        HStack(spacing: 8) {
            Image(systemName: "magnifyingglass").foregroundStyle(.secondary)
            TextField("Search keys, titles, people", text: $query)
                .focused($searching)
                .submitLabel(.search)
                .autocorrectionDisabled()
            if !query.isEmpty {
                Button { query = "" } label: { Image(systemName: "xmark.circle.fill").foregroundStyle(.secondary) }
                    .buttonStyle(.plain)
                    .accessibilityLabel("Clear search")
            }
        }
        .font(.subheadline)
        .padding(.horizontal, 12)
        .padding(.vertical, 9)
        .background(Capsule().fill(Color(uiColor: .tertiarySystemFill)))
    }

    private var chips: some View {
        let on = (groupRaw == "state" ? 0 : 1) + (project.isEmpty ? 0 : 1) + (hotOnly ? 1 : 0)
        return FilterRow {
            FilterOptions(count: on) {
                Section("Group by") {
                    ForEach(0..<Self.groupings.count, id: \.self) { i in
                        FilterTick(title: Self.groupings[i].1, on: groupRaw == Self.groupings[i].0) { groupRaw = Self.groupings[i].0 }
                    }
                }
                Section("Project") {
                    FilterTick(title: "All projects", on: project.isEmpty) { project = "" }
                    ForEach(projects, id: \.self) { p in FilterTick(title: p, on: project == p) { project = p } }
                }
                Section {
                    Toggle("Urgent and high only", isOn: $hotOnly)
                    if on > 0 {
                        Button("Reset options") {
                            groupRaw = "state"
                            project = ""
                            hotOnly = false
                        }
                    }
                }
            }
            ForEach(PulseFilter.allCases) { f in
                FilterPill(title: f.title, count: narrow(items(f)).count, on: f == filter) {
                    withAnimation(.snappy(duration: 0.2)) { filterRaw = f.rawValue }
                }
            }
        }
    }

    private static let groupings = [("state", "Status"), ("due", "Due date"), ("priority", "Priority"), ("project", "Project")]

    private var projects: [String] {
        var n: [String: Int] = [:]
        for it in items(.all) + items(filter) where !it.project.isEmpty { n[it.project, default: 0] += 1 }
        if !project.isEmpty && n[project] == nil { n[project] = 0 }
        return n.sorted { $0.value != $1.value ? $0.value > $1.value : $0.key < $1.key }.map(\.key)
    }

    private func narrow(_ l: [PulseItem]) -> [PulseItem] {
        l.filter { (project.isEmpty || $0.project == project) && (!hotOnly || $0.hot) }
    }

    private var noKey: some View {
        VStack(spacing: 14) {
            Spacer()
            Image(systemName: "key.horizontal").font(.system(size: 34, weight: .semibold)).foregroundStyle(.secondary)
            Text("Connect Pulse").font(.title3.weight(.semibold))
            Text("Add your Pulse address and key in Setup: your mentions and work items show here.")
                .font(.subheadline).foregroundStyle(.secondary).multilineTextAlignment(.center)
            Button {
                MooLink.shared.tab = "setup"
            } label: {
                Text("Open Setup").font(.subheadline.weight(.semibold)).foregroundStyle(Paper.page)
                    .padding(.horizontal, 22).padding(.vertical, 11)
                    .background(Capsule().fill(Color.primary))
            }
            .buttonStyle(.plain)
            Spacer()
        }
        .padding(32)
        .frame(maxWidth: .infinity)
    }

    @ViewBuilder private var bottom: some View {
        if let q = quick {
            PulseReplyBar(key: q.key, ticket: q.ticket, title: q.title, target: $quick, autoFocus: true,
                          onSent: { _ in
                              let k = q.key
                              withAnimation(.snappy(duration: 0.2)) { quick = nil }
                              say(q.ticket ? "Note added to \(k)" : "Replied on \(k)")
                          })
                .padding(.bottom, keyboard ? 0 : PulseLook.tabRoom)
                .transition(.move(edge: .bottom).combined(with: .opacity))
        } else {
            Color.clear.frame(height: keyboard ? 0 : PulseLook.tabRoom)
        }
    }

    @ViewBuilder private var toastView: some View {
        if !toast.isEmpty {
            Text(toast)
                .font(.footnote.weight(.semibold))
                .foregroundStyle(Paper.page)
                .lineLimit(2)
                .padding(.horizontal, 16).padding(.vertical, 10)
                .background(Capsule().fill(Color.primary))
                .padding(.horizontal, 24)
                .padding(.bottom, (quick == nil ? PulseLook.tabRoom : 150) + 12)
                .transition(.move(edge: .bottom).combined(with: .opacity))
                .allowsHitTesting(false)
                .accessibilityAddTraits(.updatesFrequently)
        }
    }

    private struct MentionGroup: Identifiable {
        var id: String
        var title: String
        var icon: String
        var tint: Color = .secondary
        var items: [PulseMention]

        var lines: [MentionLine] {
            var out: [MentionLine] = []
            var prev: PulseMention?
            for m in items {
                let first = prev.map { $0.who != m.who || abs($0.at.timeIntervalSince(m.at)) > 1800 } ?? true
                let showKey = first || prev?.key != m.key
                out.append(MentionLine(m: m, first: first, showKey: showKey))
                prev = m
            }
            return out
        }
    }

    private struct MentionLine: Identifiable {
        var m: PulseMention
        var first: Bool
        var showKey: Bool
        var id: String { m.id }
    }

    private var groups: [MentionGroup] {
        let cal = Calendar.current
        var unread: [PulseMention] = []
        var today: [PulseMention] = []
        var yesterday: [PulseMention] = []
        var week: [PulseMention] = []
        var older: [PulseMention] = []
        let weekAgo = Date().addingTimeInterval(-7 * 86400)
        for m in inbox.mentions {
            if !inbox.read.contains(m.id) { unread.append(m) }
            else if cal.isDateInToday(m.at) { today.append(m) }
            else if cal.isDateInYesterday(m.at) { yesterday.append(m) }
            else if m.at > weekAgo { week.append(m) }
            else { older.append(m) }
        }
        var out: [MentionGroup] = []
        if !unread.isEmpty { out.append(MentionGroup(id: "new", title: "New", icon: "circle.fill", tint: look.accent.color, items: unread)) }
        if !today.isEmpty { out.append(MentionGroup(id: "today", title: "Today", icon: "sun.max", items: today)) }
        if !yesterday.isEmpty { out.append(MentionGroup(id: "yday", title: "Yesterday", icon: "clock.arrow.circlepath", items: yesterday)) }
        if !week.isEmpty { out.append(MentionGroup(id: "week", title: "This week", icon: "calendar", items: week)) }
        if !older.isEmpty { out.append(MentionGroup(id: "older", title: "Earlier", icon: "archivebox", items: older)) }
        return out
    }

    private var mentionsList: some View {
        ScrollView {
            LazyVStack(alignment: .leading, spacing: 0) {
                if inbox.mentions.isEmpty {
                    empty(inbox.busy ? "Looking for your mentions…" : inbox.handle.isEmpty ? "Your mentions show here" : "No mentions yet",
                          inbox.problem.isEmpty ? "Comments and ticket notes with @\(inbox.handle.isEmpty ? "you" : inbox.handle) in them, newest first." : inbox.problem,
                          icon: "at")
                }
                ForEach(groups) { g in
                    dayChip(g)
                    ForEach(g.lines) { line in mentionRow(line) }
                }
                if !inbox.mentions.isEmpty { footer(inbox.problem, at: inbox.at) }
            }
            .padding(.bottom, 8)
        }
        .scrollDismissesKeyboard(.immediately)
        .refreshable { await inbox.refresh(force: true) }
    }

    private func dayChip(_ g: MentionGroup) -> some View {
        HStack(spacing: 5) {
            if g.id == "new" { Circle().fill(g.tint).frame(width: 6, height: 6) }
            Text(g.title)
            if g.id == "new" { Text("\(g.items.count)").foregroundStyle(.secondary).monospacedDigit() }
        }
        .font(.caption.weight(.semibold))
        .foregroundStyle(.primary)
        .padding(.horizontal, 11)
        .padding(.vertical, 5)
        .background(Capsule().fill(Color(uiColor: .tertiarySystemFill)))
        .frame(maxWidth: .infinity)
        .padding(.top, 16)
        .padding(.bottom, 2)
        .accessibilityElement(children: .combine)
        .accessibilityAddTraits(.isHeader)
    }

    private func mentionRow(_ line: MentionLine) -> some View {
        let m = line.m
        let unread = !inbox.read.contains(m.id)
        let readName: String = unread ? "Mark as read" : "Mark as unread"
        let openIt = { () -> Void in
            inbox.markRead(m.id)
            open = PulseOpen(key: m.key, ticket: m.ticket, focus: m.id)
        }
        return MentionBubble(m: m, unread: unread, replied: inbox.replied.contains(m.id), me: inbox.handle,
                             first: line.first, showKey: line.showKey)
            .padding(.horizontal, 16)
            .padding(.top, line.first ? 12 : 3)
            .contentShape(Rectangle())
            .onTapGesture(perform: openIt)
            .contextMenu {
                Button { quickReply(m) } label: { Label("Reply", systemImage: "arrowshape.turn.up.left") }
                Button(action: openIt) { Label("Open the thread", systemImage: "text.bubble") }
                Button { inbox.toggleRead(m.id) } label: {
                    Label(readName, systemImage: unread ? "envelope.open" : "envelope.badge")
                }
                Button { UIPasteboard.general.string = m.key } label: { Label("Copy \(m.key)", systemImage: "doc.on.doc") }
            }
            .modifier(PulseDrag(right: { quickReply(m) }, left: { inbox.toggleRead(m.id) },
                                leftIcon: unread ? "envelope.open.fill" : "envelope.badge.fill"))
            .accessibilityAction(named: Text("Reply")) { quickReply(m) }
            .accessibilityAction(named: Text(readName)) { inbox.toggleRead(m.id) }
    }

    private func quickReply(_ m: PulseMention) {
        UIImpactFeedbackGenerator(style: .light).impactOccurred()
        inbox.markRead(m.id)
        withAnimation(.snappy(duration: 0.22)) {
            quick = PulseReplyTo(key: m.key, ticket: m.ticket, title: m.title, who: m.who, text: m.text, mention: m.id)
        }
    }

    private var openByKey: [String: PulseItem] {
        Dictionary((store.stats?.open ?? []).map { ($0.key, $0) }, uniquingKeysWith: { a, _ in a })
    }

    private var createdKeys: [String] {
        var keys = Set(inbox.created.keys)
        let me = inbox.name
        if !me.isEmpty {
            for e in store.stats?.feed ?? [] where e.who == me && e.what.hasPrefix("created") && !e.key.isEmpty { keys.insert(e.key) }
        }
        return keys.sorted()
    }

    private func items(_ f: PulseFilter) -> [PulseItem] {
        guard let s = store.stats else { return [] }
        let me = inbox.name
        switch f {
        case .assigned:
            return s.mine
        case .review:
            return s.review.filter { me.isEmpty || $0.who != me }
        case .all:
            return s.open
        case .due:
            let soon = Board.dayF.string(from: Date().addingTimeInterval(3 * 86400))
            return s.mine.filter { !$0.due.isEmpty && $0.due <= soon }.sorted { $0.due < $1.due }
        case .created:
            let open = openByKey
            return createdKeys.compactMap { open[$0] }
        case .mentioned:
            let open = openByKey
            var seen = Set<String>()
            var out: [PulseItem] = []
            for m in inbox.mentions where !m.ticket && !seen.contains(m.key) {
                seen.insert(m.key)
                out.append(open[m.key] ?? PulseItem(key: m.key, title: m.title.isEmpty ? inbox.title(m.key) : m.title))
            }
            return out
        }
    }

    private var shown: [PulseItem] {
        let q = query.trimmingCharacters(in: .whitespaces).lowercased()
        let all = narrow(items(filter))
        guard !q.isEmpty else { return all }
        return all.filter { $0.key.lowercased().contains(q) || $0.title.lowercased().contains(q) || $0.who.lowercased().contains(q) }
    }

    private struct ItemGroup: Identifiable {
        var id: String
        var title: String
        var icon: String
        var tint: Color
        var items: [PulseItem]
    }

    private var itemGroups: [ItemGroup] {
        let list = shown
        if filter == .due {
            let today = Board.dayF.string(from: Date())
            let late = list.filter { $0.due < today }
            let now = list.filter { $0.due == today }
            let next = list.filter { $0.due > today }
            var out: [ItemGroup] = []
            if !late.isEmpty { out.append(ItemGroup(id: "late", title: "Overdue", icon: "exclamationmark.circle", tint: PulseLook.prioColor("urgent"), items: late)) }
            if !now.isEmpty { out.append(ItemGroup(id: "today", title: "Due today", icon: "sun.max", tint: PulseLook.prioColor("high"), items: now)) }
            if !next.isEmpty { out.append(ItemGroup(id: "next", title: "Next 3 days", icon: "calendar", tint: .secondary, items: next)) }
            return out
        }
        switch groupRaw {
        case "priority":
            var by: [String: [PulseItem]] = [:]
            for it in list { by[PulseLook.prios.contains(it.priority) ? it.priority : "none", default: []].append(it) }
            return PulseLook.prios.compactMap { p in
                guard let l = by[p], !l.isEmpty else { return nil }
                return ItemGroup(id: "p-" + p, title: PulseLook.prioName(p), icon: "flag", tint: PulseLook.prioColor(p), items: l)
            }
        case "project":
            var by: [String: [PulseItem]] = [:]
            for it in list { by[it.project, default: []].append(it) }
            return by.sorted { $0.value.count != $1.value.count ? $0.value.count > $1.value.count : $0.key < $1.key }.map {
                ItemGroup(id: "j-" + $0.key, title: $0.key.isEmpty ? "No project" : $0.key, icon: "folder", tint: .secondary, items: $0.value)
            }
        case "due":
            let today = Board.dayF.string(from: Date()), week = Board.dayF.string(from: Date().addingTimeInterval(7 * 86400))
            let sorted = list.sorted { ($0.due.isEmpty ? "9" : $0.due) < ($1.due.isEmpty ? "9" : $1.due) }
            var out: [ItemGroup] = []
            func add(_ id: String, _ t: String, _ icon: String, _ tint: Color, _ keep: (PulseItem) -> Bool) {
                let l = sorted.filter(keep)
                if !l.isEmpty { out.append(ItemGroup(id: id, title: t, icon: icon, tint: tint, items: l)) }
            }
            add("d-late", "Overdue", "exclamationmark.circle", PulseLook.prioColor("urgent")) { !$0.due.isEmpty && $0.due < today }
            add("d-today", "Due today", "sun.max", PulseLook.prioColor("high")) { $0.due == today }
            add("d-week", "This week", "calendar", .secondary) { $0.due > today && $0.due <= week }
            add("d-later", "Later", "calendar.badge.clock", .secondary) { $0.due > week }
            add("d-none", "No due date", "minus.circle", .secondary) { $0.due.isEmpty }
            return out
        default:
            break
        }
        var by: [String: [PulseItem]] = [:]
        for it in list { by[PulseLook.states.contains(it.state) ? it.state : "", default: []].append(it) }
        return PulseLook.states.compactMap { s in
            guard let l = by[s], !l.isEmpty else { return nil }
            return ItemGroup(id: s.isEmpty ? "other" : s, title: PulseLook.stateName(s), icon: PulseLook.stateIcon(s), tint: PulseLook.stateColor(s), items: l)
        }
    }

    private var itemsList: some View {
        let mentioned = Set(inbox.mentions.filter { !$0.ticket }.map(\.key))
        let groups = itemGroups
        return List {
            if store.stats == nil {
                empty("Reading Pulse…", store.problem, icon: "arrow.triangle.2.circlepath")
            } else if groups.isEmpty {
                empty(query.isEmpty ? "Nothing here" : "No match", emptyLine, icon: filter.icon)
            }
            ForEach(groups) { g in
                Section {
                    ForEach(g.items, id: \.key) { it in itemRow(it, mentioned: mentioned.contains(it.key)) }
                } header: {
                    PulseSectionHeader(title: g.title, icon: g.icon, count: g.items.count, tint: g.tint)
                }
                .listSectionSeparator(.hidden)
            }
            if store.stats != nil { footer(store.problem, at: store.stats?.at) }
        }
        .listStyle(.plain)
        .scrollContentBackground(.hidden)
        .scrollDismissesKeyboard(.immediately)
        .environment(\.defaultMinListHeaderHeight, 0)
        .refreshable {
            await store.look(numbers: true, force: true)
            await inbox.refresh(force: true)
        }
    }

    private var emptyLine: String {
        if !query.isEmpty { return "Nothing in \(filter.title) matches \u{201C}\(query)\u{201D}." }
        switch filter {
        case .mentioned: return "Work items where someone @mentioned you show here."
        case .assigned: return "No open work assigned to you."
        case .review: return "Nothing is waiting for review."
        case .created: return "Open items you created show here (from what Pulse's feeds list)."
        case .due: return "Nothing of yours is due in the next 3 days."
        case .all: return "No open items."
        }
    }

    private func itemRow(_ it: PulseItem, mentioned: Bool) -> some View {
        ItemCard(item: it, mentioned: mentioned,
                 onState: { s in
                     if s == "done" { store.markDoneOnPulse(it.key) } else { ask = PulseStateAsk(key: it.key, state: s) }
                 },
                 onComment: { open = PulseOpen(key: it.key, ticket: false, focus: nil, reply: true) })
            .contentShape(Rectangle())
            .onTapGesture { open = PulseOpen(key: it.key, ticket: false, focus: nil) }
            .swipeActions(edge: .leading, allowsFullSwipe: false) {
                if it.state != "in_progress" && !it.state.isEmpty {
                    Button { ask = PulseStateAsk(key: it.key, state: "in_progress") } label: { Label("Start", systemImage: "play.fill") }
                        .tint(PulseLook.stateColor("in_progress"))
                }
                if it.state != "in_review" && !it.state.isEmpty {
                    Button { ask = PulseStateAsk(key: it.key, state: "in_review") } label: { Label("Review", systemImage: "eye.fill") }
                        .tint(PulseLook.stateColor("in_review"))
                }
            }
            .swipeActions(edge: .trailing, allowsFullSwipe: true) {
                Button { open = PulseOpen(key: it.key, ticket: false, focus: nil, reply: true) } label: {
                    Label("Reply", systemImage: "arrowshape.turn.up.left.fill")
                }
                .tint(look.accent.color)
            }
            .contextMenu {
                Button { open = PulseOpen(key: it.key, ticket: false, focus: nil) } label: { Label("Open", systemImage: "text.bubble") }
                Button { open = PulseOpen(key: it.key, ticket: false, focus: nil, reply: true) } label: {
                    Label("Comment", systemImage: "arrowshape.turn.up.left")
                }
                if !it.state.isEmpty {
                    Divider()
                    if it.state != "in_progress" {
                        Button { ask = PulseStateAsk(key: it.key, state: "in_progress") } label: { Label("Start (In progress)", systemImage: "play") }
                    }
                    if it.state != "in_review" {
                        Button { ask = PulseStateAsk(key: it.key, state: "in_review") } label: { Label("Send to review", systemImage: "eye") }
                    }
                    if PulseStore.canMarkDoneOnPulse(it.key, state: it.state) {
                        Button { store.markDoneOnPulse(it.key) } label: { Label("Mark as done on Pulse", systemImage: "checkmark.circle") }
                    }
                    PulsePriorityMenu(key: it.key, current: it.priority) { say($0) }
                }
                Divider()
                Button { UIPasteboard.general.string = it.key } label: { Label("Copy \(it.key)", systemImage: "doc.on.doc") }
                if let u = PulseLook.web(it.key) { Link(destination: u) { Label("Open in Pulse", systemImage: "safari") } }
            }
            .modifier(CardRow())
    }

    private func empty(_ title: String, _ line: String, icon: String) -> some View {
        VStack(spacing: 10) {
            Image(systemName: icon).font(.system(size: 28, weight: .semibold)).foregroundStyle(.secondary)
            Text(title).font(.headline)
            if !line.isEmpty {
                Text(line).font(.subheadline).foregroundStyle(.secondary).multilineTextAlignment(.center)
            }
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 48)
        .padding(.horizontal, 24)
        .listRowSeparator(.hidden)
        .listRowBackground(Color.clear)
    }

    private func footer(_ problem: String, at: Date?) -> some View {
        HStack(spacing: 6) {
            Image(systemName: problem.isEmpty ? "checkmark.circle" : "exclamationmark.triangle")
            Text(problem.isEmpty ? "Synced with Pulse\(at.map { " · " + $0.formatted(date: .omitted, time: .shortened) } ?? "") · pull down to refresh" : problem)
                .lineLimit(2)
        }
        .font(.caption)
        .foregroundStyle(problem.isEmpty ? Color.secondary : Color.orange)
        .frame(maxWidth: .infinity)
        .padding(.vertical, 16)
        .listRowSeparator(.hidden)
        .listRowBackground(Color.clear)
    }
}

private struct CardRow: ViewModifier {
    func body(content: Content) -> some View {
        content
            .listRowInsets(EdgeInsets(top: 4, leading: 16, bottom: 4, trailing: 16))
            .listRowSeparator(.hidden)
            .listRowBackground(Color.clear)
    }
}

private struct ChipEdge: ViewModifier {
    var on: Bool
    @ViewBuilder func body(content: Content) -> some View {
        if on { content } else { content.paperChip() }
    }
}

struct MentionBubble: View {
    let m: PulseMention
    let unread: Bool
    let replied: Bool
    let me: String
    let first: Bool
    let showKey: Bool
    @ObservedObject private var look = Look.shared

    var body: some View {
        HStack(alignment: .top, spacing: 9) {
            if first { PulseAvatar(name: m.who, size: 30) } else { Color.clear.frame(width: 30, height: 1) }
            VStack(alignment: .leading, spacing: 4) {
                if first {
                    HStack(spacing: 6) {
                        Text(m.who).font(.caption.weight(.semibold)).foregroundStyle(PulseLook.color(m.who)).lineLimit(1)
                        Text(PulseInboxText.ago(m.at)).font(.caption2).foregroundStyle(.secondary)
                    }
                }
                VStack(alignment: .leading, spacing: 5) {
                    if showKey {
                        HStack(spacing: 6) {
                            PulseKeyChip(key: m.key, ticket: m.ticket)
                            Text(m.title.isEmpty ? (m.ticket ? "Ticket" : "Work item") : m.title)
                                .font(.caption).foregroundStyle(.secondary).lineLimit(1)
                        }
                    }
                    let words = PulseInboxText.snippet(m.text, photo: false)
                    if !words.isEmpty {
                        Text(PulseInboxText.styled(words, me: me, accent: look.accent.color))
                            .font(.subheadline)
                            .foregroundStyle(.primary)
                            .lineLimit(8)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                    let pics = PulseInboxText.pictures(m.text)
                    if !pics.isEmpty { PulsePictureStack(ids: pics, width: 210) }
                }
                .padding(.horizontal, 12)
                .padding(.vertical, 8)
                .background(RoundedRectangle(cornerRadius: 18, style: .continuous)
                    .fill(unread ? look.accent.color.opacity(0.11) : Color(uiColor: .secondarySystemBackground)))
                .overlay(alignment: .topTrailing) {
                    if unread {
                        Circle().fill(look.accent.color).frame(width: 8, height: 8).offset(x: 3, y: -3)
                    }
                }
                if replied || m.ticket {
                    HStack(spacing: 10) {
                        if replied { Label("Replied", systemImage: "arrowshape.turn.up.left.fill") }
                        if m.ticket { Label("Internal note", systemImage: "lock.fill") }
                    }
                    .font(.caption2.weight(.medium))
                    .foregroundStyle(.secondary)
                    .padding(.leading, 4)
                }
            }
            Spacer(minLength: 40)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .accessibilityElement(children: .combine)
        .accessibilityLabel("\(m.who), \(m.key): \(PulseInboxText.snippet(m.text))\(unread ? ", unread" : "")\(replied ? ", replied" : "")")
    }
}

struct ItemCard: View {
    let item: PulseItem
    let mentioned: Bool
    var onState: ((String) -> Void)?
    var onComment: (() -> Void)?
    @ObservedObject private var look = Look.shared

    var body: some View {
        HStack(alignment: .top, spacing: 11) {
            Image(systemName: PulseLook.stateIcon(item.state))
                .font(.system(size: 15, weight: .semibold))
                .foregroundStyle(PulseLook.stateColor(item.state))
                .frame(width: 30, height: 30)
                .background(Circle().fill(PulseLook.stateColor(item.state).opacity(0.12)))
                .accessibilityLabel(PulseLook.stateName(item.state))
            VStack(alignment: .leading, spacing: 4) {
                HStack(spacing: 6) {
                    PulseKeyChip(key: item.key)
                    if mentioned {
                        Image(systemName: "at").font(.caption2.weight(.semibold)).foregroundStyle(look.accent.color)
                            .accessibilityLabel("You're mentioned")
                    }
                    Spacer(minLength: 4)
                    if !item.priority.isEmpty && item.priority != "none" {
                        PulseLook.prioIcon(item.priority)
                            .font(.caption.weight(.semibold))
                            .foregroundStyle(PulseLook.prioColor(item.priority))
                            .accessibilityLabel(PulseLook.prioName(item.priority))
                    }
                }
                Text(item.title).font(.subheadline.weight(.semibold)).lineLimit(2).fixedSize(horizontal: false, vertical: true)
                HStack(spacing: 10) {
                    if !item.due.isEmpty { due }
                    if !item.who.isEmpty {
                        Label(item.who, systemImage: "person").font(.caption).foregroundStyle(.secondary).lineLimit(1)
                    }
                    if item.state.isEmpty {
                        Text("Not in the open list").font(.caption).foregroundStyle(.secondary)
                    }
                }
                if onState != nil || onComment != nil { actions }
            }
        }
        .padding(12)
        .frame(maxWidth: .infinity, alignment: .leading)
        .paperCard(18)
        .accessibilityElement(children: onState == nil && onComment == nil ? .combine : .contain)
    }

    private var actions: some View {
        HStack(spacing: 8) {
            if let onState, !item.state.isEmpty {
                Menu {
                    ForEach(["in_progress", "in_review"], id: \.self) { s in
                        Button { onState(s) } label: {
                            if s == item.state {
                                Label(PulseLook.stateName(s), systemImage: "checkmark")
                            } else {
                                Label(PulseLook.stateName(s), systemImage: PulseLook.stateIcon(s))
                            }
                        }
                        .disabled(s == item.state)
                    }
                    if PulseStore.canMarkDoneOnPulse(item.key, state: item.state) {
                        Divider()
                        Button { onState("done") } label: { Label("Mark as done on Pulse", systemImage: "checkmark.circle") }
                    }
                } label: {
                    HStack(spacing: 5) {
                        Image(systemName: PulseLook.stateIcon(item.state))
                        Text(PulseLook.stateName(item.state))
                        Image(systemName: "chevron.down").font(.system(size: 9, weight: .bold))
                    }
                    .font(.caption.weight(.semibold))
                    .foregroundStyle(PulseLook.stateColor(item.state))
                    .padding(.horizontal, 10).padding(.vertical, 6)
                    .background(Capsule().fill(PulseLook.stateColor(item.state).opacity(0.12)))
                }
                .accessibilityLabel("Status: \(PulseLook.stateName(item.state)). Change")
            }
            if let onComment {
                Button(action: onComment) {
                    Label("Comment", systemImage: "bubble.left")
                        .font(.caption.weight(.semibold))
                        .foregroundStyle(.primary)
                        .padding(.horizontal, 10).padding(.vertical, 6)
                        .background(Capsule().fill(Color(uiColor: .tertiarySystemFill)))
                }
                .buttonStyle(.borderless)
            }
            Spacer(minLength: 0)
        }
        .padding(.top, 4)
    }

    private var due: some View {
        let today = Board.dayF.string(from: Date())
        let late = item.due < today
        let now = item.due == today
        let tint = late ? PulseLook.prioColor("urgent") : now ? PulseLook.prioColor("high") : Color.secondary
        let day = Board.dayF.date(from: item.due).map { $0.formatted(.dateTime.day().month(.abbreviated)) } ?? item.due
        return Label(late ? "Overdue · \(day)" : now ? "Due today" : "Due \(day)", systemImage: late ? "exclamationmark.circle" : "calendar")
            .font(.caption.weight(late || now ? .semibold : .regular))
            .foregroundStyle(tint)
    }
}

struct PulsePriorityMenu: View {
    var key: String
    var current: String
    var done: (String) -> Void

    var body: some View {
        Menu {
            ForEach(PulseLook.prios, id: \.self) { p in
                Button {
                    Task { @MainActor in
                        do {
                            try await PulseStore.shared.change(key, priority: p)
                            done("\(key): \(PulseLook.prioName(p))")
                        } catch {
                            done("Couldn't change \(key): " + PulseError.line(error))
                        }
                    }
                } label: {
                    if p == current || (p == "none" && current.isEmpty) {
                        Label(PulseLook.prioName(p), systemImage: "checkmark")
                    } else {
                        Text(PulseLook.prioName(p))
                    }
                }
            }
        } label: {
            Label("Priority", systemImage: "cellularbars")
        }
    }
}

extension View {
    func pulseStateConfirm(_ ask: Binding<PulseStateAsk?>, done: @escaping (String) -> Void) -> some View {
        let a = ask.wrappedValue
        return confirmationDialog("Move \(a?.key ?? "") to \(PulseLook.stateName(a?.state ?? ""))?",
                                  isPresented: Binding(get: { ask.wrappedValue != nil }, set: { if !$0 { ask.wrappedValue = nil } }),
                                  titleVisibility: .visible, presenting: a) { a in
            Button("Move to \(PulseLook.stateName(a.state))") {
                UIImpactFeedbackGenerator(style: .medium).impactOccurred()
                Task { @MainActor in
                    do {
                        try await PulseStore.shared.change(a.key, state: a.state)
                        done("\(a.key) is \(PulseLook.stateName(a.state).lowercased()) now")
                    } catch {
                        done("Couldn't move \(a.key): " + PulseError.line(error))
                    }
                }
            }
            Button("Cancel", role: .cancel) {}
        } message: { _ in
            Text("Your team sees it on Pulse.")
        }
    }
}

struct PulseThreadSheet: View {
    let open: PulseOpen
    @ObservedObject private var inbox = PulseInbox.shared
    @ObservedObject private var look = Look.shared
    @State private var thread: PulseThread?
    @State private var problem = ""
    @State private var target: PulseReplyTo?
    @State private var more = false
    @State private var ask: PulseStateAsk?
    @State private var toast = ""
    @State private var detent: PresentationDetent = .large
    @State private var doneAsk = false
    @State private var away = false
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            ScrollViewReader { proxy in
                ScrollView {
                    VStack(alignment: .leading, spacing: 20) {
                        if let t = thread {
                            headCard(t)
                            if !t.body.isEmpty { bodyCard(t) }
                            trail(t)
                        } else if !problem.isEmpty {
                            failed
                        } else {
                            ProgressView().frame(maxWidth: .infinity).padding(.top, 60)
                        }
                    }
                    .padding(.horizontal, 16)
                    .padding(.top, 8)
                    .padding(.bottom, 12)
                }
                .scrollDismissesKeyboard(.interactively)
                .onChange(of: thread?.notes.count ?? -1) { _, _ in
                    guard let t = thread else { return }
                    let to = t.notes.first(where: { $0.mid == open.focus })?.id ?? t.notes.last?.id
                    if let to {
                        DispatchQueue.main.asyncAfter(deadline: .now() + 0.15) {
                            withAnimation(.easeOut(duration: 0.25)) { proxy.scrollTo(to, anchor: open.focus == nil ? .bottom : .center) }
                        }
                    }
                }
            }
            .background(Paper.page)
            .safeAreaInset(edge: .bottom, spacing: 0) {
                if thread != nil {
                    PulseReplyBar(key: open.key, ticket: open.ticket, title: thread?.title ?? "", target: $target,
                                  autoFocus: open.reply, onSent: { words in
                                      say(open.ticket ? "Note added" : "Comment sent")
                                      show(words)
                                  })
                }
            }
            .overlay(alignment: .top) {
                if !toast.isEmpty {
                    Text(toast).font(.footnote.weight(.semibold)).foregroundStyle(Paper.page)
                        .padding(.horizontal, 14).padding(.vertical, 8)
                        .background(Capsule().fill(Color.primary))
                        .padding(.top, 6)
                        .transition(.move(edge: .top).combined(with: .opacity))
                }
            }
            .navigationTitle(open.key)
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button { dismiss() } label: { Image(systemName: "xmark").font(.subheadline.weight(.semibold)) }
                        .accessibilityLabel("Close")
                }
                ToolbarItem(placement: .primaryAction) { menu }
            }
            .pulseStateConfirm($ask) { s in
                say(s)
                Task { await load(force: true) }
            }
            .confirmationDialog("Mark \(open.key) as done?", isPresented: $doneAsk, titleVisibility: .visible) {
                Button("Mark as done") { resolveTicket() }
                Button("Cancel", role: .cancel) {}
            } message: {
                Text("It's resolved and closed on Pulse. Your team sees it; nothing goes to the merchant.")
            }
        }
        .presentationDetents([.medium, .large], selection: $detent)
        .presentationDragIndicator(.visible)
        .presentationContentInteraction(.scrolls)
        .task { await load() }
        .onReceive(NotificationCenter.default.publisher(for: UIApplication.didBecomeActiveNotification)) { _ in
            guard away else { return }
            away = false
            Task { await load(force: true) }
        }
    }

    private func canResolve(_ t: PulseThread) -> Bool { t.ticket && !PulseStates.closed(t.state) }

    private func canDoneOnPulse(_ t: PulseThread) -> Bool {
        !t.ticket && PulseStore.canMarkDoneOnPulse(t.key, state: t.state.replacingOccurrences(of: " ", with: "_"))
    }

    private func doneOnPulse(_ t: PulseThread) {
        away = true
        PulseStore.shared.markDoneOnPulse(t.key)
    }

    private func resolveTicket() {
        UIImpactFeedbackGenerator(style: .medium).impactOccurred()
        let k = open.key
        Task { @MainActor in
            do {
                try await PulseStore.shared.resolve(ticket: k)
                UINotificationFeedbackGenerator().notificationOccurred(.success)
                say("\(k) is done")
            } catch {
                UINotificationFeedbackGenerator().notificationOccurred(.error)
                say("Couldn't mark \(k) done: " + PulseError.line(error))
            }
            await load(force: true)
        }
    }

    @ViewBuilder private func doneButton(_ t: PulseThread) -> some View {
        if canResolve(t) {
            Button { doneAsk = true } label: { Label("Mark as done", systemImage: "checkmark.circle") }
        } else if canDoneOnPulse(t) {
            Button { doneOnPulse(t) } label: { Label("Mark as done on Pulse", systemImage: "checkmark.circle") }
        }
    }

    private func say(_ s: String) {
        withAnimation(.easeOut(duration: 0.2)) { toast = s }
        DispatchQueue.main.asyncAfter(deadline: .now() + 2.5) { withAnimation { toast = "" } }
    }

    private func show(_ words: String) {
        if var t = thread {
            let now = Date()
            t.notes.append(PulseNote(id: "me#\(Int(now.timeIntervalSince1970 * 1000))", mid: "", who: inbox.name.isEmpty ? "You" : inbox.name,
                                     text: words, at: now, mine: true))
            withAnimation(.snappy(duration: 0.2)) { thread = t }
        }
        Task {
            guard let t = try? await inbox.thread(open.key, ticket: open.ticket) else { return }
            if t.notes.count >= (thread?.notes.count ?? 0) { thread = t }
        }
    }

    private func load(force: Bool = false) async {
        do {
            let t = try await inbox.thread(open.key, ticket: open.ticket, force: force)
            if thread == nil, let f = open.focus, let n = t.notes.first(where: { $0.mid == f }) {
                target = PulseReplyTo(key: t.key, ticket: t.ticket, title: t.title, who: n.who, text: n.text, mention: f)
            }
            thread = t
            problem = ""
        } catch {
            problem = PulseError.line(error)
        }
    }

    private var failed: some View {
        VStack(spacing: 12) {
            Image(systemName: "wifi.exclamationmark").font(.system(size: 28, weight: .semibold)).foregroundStyle(.secondary)
            Text("Couldn't open \(open.key)").font(.headline)
            Text(problem).font(.subheadline).foregroundStyle(.secondary).multilineTextAlignment(.center)
            Button("Try again") { Task { await load(force: true) } }
                .buttonStyle(.bordered)
        }
        .frame(maxWidth: .infinity)
        .padding(.top, 50)
    }

    private var menu: some View {
        Menu {
            Button { Task { await load(force: true) } } label: { Label("Read again", systemImage: "arrow.clockwise") }
            if !open.ticket, let t = thread, PulseLook.states.dropLast().contains(t.state) {
                if t.state != "in_progress" {
                    Button { ask = PulseStateAsk(key: t.key, state: "in_progress") } label: { Label("Start (In progress)", systemImage: "play") }
                }
                if t.state != "in_review" {
                    Button { ask = PulseStateAsk(key: t.key, state: "in_review") } label: { Label("Send to review", systemImage: "eye") }
                }
                PulsePriorityMenu(key: t.key, current: t.priority) { s in
                    say(s)
                    Task { await load(force: true) }
                }
            }
            if let t = thread { doneButton(t) }
            Button { UIPasteboard.general.string = open.key } label: { Label("Copy \(open.key)", systemImage: "doc.on.doc") }
            if let u = URL(string: thread?.link ?? "") ?? (open.ticket ? nil : PulseLook.web(open.key)), u.scheme == "https" {
                Link(destination: u) { Label("Open in Pulse", systemImage: "safari") }
            }
        } label: {
            Image(systemName: "ellipsis.circle").font(.body.weight(.semibold))
        }
        .accessibilityLabel("More")
    }

    private func headCard(_ t: PulseThread) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(spacing: 6) {
                PulseKeyChip(key: t.key, ticket: t.ticket)
                if !t.project.isEmpty {
                    Text(t.project).font(.caption).foregroundStyle(.secondary).lineLimit(1)
                }
                Spacer()
            }
            Text(t.title.isEmpty ? t.key : t.title).font(.title3.weight(.semibold)).fixedSize(horizontal: false, vertical: true)
            FlowRow().callAsFunction {
                if !t.state.isEmpty { stateChip(t) }
                if !t.priority.isEmpty && t.priority != "none" {
                    HStack(spacing: 4) {
                        PulseLook.prioIcon(t.priority)
                        Text(PulseLook.prioName(t.priority))
                    }
                    .font(.caption.weight(.semibold))
                    .foregroundStyle(PulseLook.prioColor(t.priority))
                    .padding(.horizontal, 9).padding(.vertical, 5)
                    .background(Capsule().fill(Color(uiColor: .tertiarySystemFill)))
                }
                if !t.assignee.isEmpty { fact(t.assignee, "person", .secondary) }
                if !t.due.isEmpty { fact("Due " + t.due, "calendar", .secondary) }
            }
        }
        .padding(16)
        .frame(maxWidth: .infinity, alignment: .leading)
        .paperCard(20)
    }

    @ViewBuilder private func stateChip(_ t: PulseThread) -> some View {
        let now = t.state.replacingOccurrences(of: " ", with: "_")
        let chip = fact(PulseLook.stateName(now), PulseLook.stateIcon(now), PulseLook.stateColor(now))
        if (!open.ticket && PulseLook.states.dropLast().contains(now)) || canResolve(t) {
            Menu {
                if !open.ticket {
                    ForEach(["in_progress", "in_review"], id: \.self) { n in
                        Button { ask = PulseStateAsk(key: t.key, state: n) } label: {
                            Label(PulseLook.stateName(n), systemImage: n == now ? "checkmark" : PulseLook.stateIcon(n))
                        }
                        .disabled(n == now)
                    }
                    Divider()
                }
                doneButton(t)
            } label: {
                HStack(spacing: 3) {
                    chip
                    Image(systemName: "chevron.down").font(.system(size: 9, weight: .bold)).foregroundStyle(.secondary)
                }
            }
            .accessibilityLabel("Status: \(PulseLook.stateName(now)). Change")
        } else {
            chip
        }
    }

    private func fact(_ text: String, _ icon: String, _ tint: Color) -> some View {
        Label(text, systemImage: icon)
            .font(.caption.weight(.semibold))
            .foregroundStyle(tint == .secondary ? Color.primary : tint)
            .lineLimit(1)
            .padding(.horizontal, 9).padding(.vertical, 5)
            .background(Capsule().fill(Color(uiColor: .tertiarySystemFill)))
    }

    private func bodyCard(_ t: PulseThread) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            PulseSectionHeader(title: t.ticket ? "Details" : "Description", icon: "doc.text", count: nil)
                .padding(.top, -14)
            Text(PulseInboxText.styled(PulseInboxText.clean(t.body), me: inbox.handle, accent: look.accent.color))
                .font(.subheadline)
                .lineLimit(more ? nil : 6)
                .fixedSize(horizontal: false, vertical: true)
            if PulseInboxText.clean(t.body).count > 280 {
                Button(more ? "Show less" : "Show more") { withAnimation(.snappy) { more.toggle() } }
                    .font(.caption.weight(.semibold))
                    .buttonStyle(.borderless)
            }
            let pics = PulseInboxText.pictures(t.body)
            if !pics.isEmpty { PulsePictureStack(ids: pics, width: 250) }
        }
        .padding(16)
        .frame(maxWidth: .infinity, alignment: .leading)
        .paperCard(20)
    }

    private func trail(_ t: PulseThread) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            PulseSectionHeader(title: t.ticket ? "Notes" : "Comments", icon: "text.bubble", count: t.notes.count)
                .padding(.top, -14)
            if t.trimmed {
                Label("Older comments are left out here; Open in Pulse shows them all.", systemImage: "ellipsis.bubble")
                    .font(.caption).foregroundStyle(.secondary)
            }
            if t.notes.isEmpty {
                Text(t.ticket ? "No notes yet." : "No comments yet.").font(.subheadline).foregroundStyle(.secondary)
                    .frame(maxWidth: .infinity).padding(.vertical, 20)
            }
            VStack(alignment: .leading, spacing: 0) {
                ForEach(PulseThreadSheet.runs(t.notes), id: \.note.id) { r in
                    bubble(r.note, t, first: r.first)
                        .padding(.top, r.first ? 12 : 3)
                        .id(r.note.id)
                }
            }
            .padding(.top, -12)
            if t.ticket {
                Label("Notes here are internal. Nothing from this screen reaches the merchant or the chat.", systemImage: "lock")
                    .font(.caption).foregroundStyle(.secondary)
                    .padding(.top, 4)
            }
        }
    }

    struct Run {
        var note: PulseNote
        var first: Bool
    }

    static func runs(_ notes: [PulseNote]) -> [Run] {
        var out: [Run] = []
        var prev: PulseNote?
        for n in notes {
            var first = true
            if let p = prev, p.who == n.who, p.mine == n.mine {
                if let a = p.at, let b = n.at { first = abs(b.timeIntervalSince(a)) > 1800 } else { first = false }
            }
            out.append(Run(note: n, first: first))
            prev = n
        }
        return out
    }

    private func bubble(_ n: PulseNote, _ t: PulseThread, first: Bool = true) -> some View {
        let hot = n.mid == open.focus
        let parts = PulseInboxText.split(n.text)
        let pics = PulseInboxText.pictures(n.text)
        let answer = { () -> Void in
            UIImpactFeedbackGenerator(style: .light).impactOccurred()
            target = PulseReplyTo(key: t.key, ticket: t.ticket, title: t.title, who: n.who, text: n.text,
                                  mention: inbox.mentions.contains(where: { $0.id == n.mid }) ? n.mid : nil)
        }
        let fill: Color = n.mine ? look.accent.color.opacity(0.14)
            : hot ? look.accent.color.opacity(0.10) : Color(uiColor: .secondarySystemBackground)
        return HStack(alignment: .top, spacing: 9) {
            if n.mine {
                Spacer(minLength: 44)
            } else if first {
                PulseAvatar(name: n.who, size: 28)
            } else {
                Color.clear.frame(width: 28, height: 1)
            }
            VStack(alignment: n.mine ? .trailing : .leading, spacing: 4) {
                if first {
                    HStack(spacing: 5) {
                        if n.reply { Image(systemName: "arrowshape.turn.up.left").font(.caption2).foregroundStyle(.secondary) }
                        Text(n.mine ? "You" : n.who).font(.caption.weight(.semibold))
                        if let at = n.at { Text(PulseInboxText.ago(at)).font(.caption2).foregroundStyle(.secondary) }
                    }
                }
                VStack(alignment: .leading, spacing: 6) {
                    if !parts.quote.isEmpty {
                        HStack(alignment: .top, spacing: 7) {
                            Capsule().fill(Color.secondary.opacity(0.45)).frame(width: 3)
                            Text(parts.quote).font(.footnote).foregroundStyle(.secondary).lineLimit(4)
                        }
                        .fixedSize(horizontal: false, vertical: true)
                    }
                    if !parts.main.isEmpty {
                        Text(PulseInboxText.styled(parts.main, me: inbox.handle, accent: look.accent.color))
                            .font(.subheadline)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                    if !pics.isEmpty { PulsePictureStack(ids: pics, width: 210) }
                }
                .padding(.horizontal, 12)
                .padding(.vertical, 9)
                .background(RoundedRectangle(cornerRadius: 16, style: .continuous).fill(fill))
            }
            if !n.mine { Spacer(minLength: 28) }
        }
        .contentShape(Rectangle())
        .contextMenu {
            if !n.mine { Button(action: answer) { Label("Reply", systemImage: "arrowshape.turn.up.left") } }
            Button { UIPasteboard.general.string = PulseInboxText.clean(n.text) } label: { Label("Copy", systemImage: "doc.on.doc") }
        }
        .modifier(PulseDrag(right: n.mine ? nil : answer))
        .accessibilityElement(children: .combine)
        .accessibilityAction(named: "Reply", answer)
    }
}

struct PulseDrag: ViewModifier {
    var right: (() -> Void)?
    var left: (() -> Void)?
    var rightIcon = "arrowshape.turn.up.left.fill"
    var leftIcon = "envelope.open.fill"
    @State private var dx: CGFloat = 0
    @State private var armed = false

    private static let limit: CGFloat = 76
    private static let fire: CGFloat = 58

    @ViewBuilder func body(content: Content) -> some View {
        if right == nil && left == nil {
            content
        } else {
            content
                .offset(x: dx)
                .background(alignment: .leading) { cue(rightIcon, dx) }
                .background(alignment: .trailing) { cue(leftIcon, -dx) }
                .modifier(PulsePan(right: right != nil, left: left != nil, moved: move, ended: end))
        }
    }

    private func cue(_ icon: String, _ d: CGFloat) -> some View {
        let k = Double(min(max(d, 0) / Self.fire, 1))
        let on = armed && d > 0
        return Image(systemName: icon)
            .font(.system(size: 14, weight: .semibold))
            .foregroundStyle(on ? Look.shared.accent.color : Color.secondary)
            .frame(width: 32, height: 32)
            .background(Circle().fill(Color(uiColor: .tertiarySystemFill)))
            .scaleEffect(0.6 + 0.4 * k)
            .opacity(k)
            .padding(.horizontal, 8)
            .accessibilityHidden(true)
    }

    private func move(_ x: CGFloat) {
        var d: CGFloat = x * 0.62
        if right == nil { d = min(d, 0) }
        if left == nil { d = max(d, 0) }
        d = min(max(d, -Self.limit), Self.limit)
        dx = d
        if abs(d) >= Self.fire && !armed {
            armed = true
            UIImpactFeedbackGenerator(style: .light).impactOccurred()
        } else if armed && abs(d) < Self.fire - 8 {
            armed = false
        }
    }

    private func end() {
        let act: (() -> Void)? = armed ? (dx > 0 ? right : left) : nil
        armed = false
        withAnimation(.spring(response: 0.3, dampingFraction: 0.82)) { dx = 0 }
        act?()
    }
}

private struct PulsePan: ViewModifier {
    var right: Bool
    var left: Bool
    var moved: (CGFloat) -> Void
    var ended: () -> Void

    @ViewBuilder func body(content: Content) -> some View {
        if #available(iOS 18.0, *) {
            content.gesture(PulsePanGesture(right: right, left: left, moved: moved, ended: ended))
        } else {
            content.simultaneousGesture(
                DragGesture(minimumDistance: 18)
                    .onChanged { v in
                        let w: CGFloat = v.translation.width
                        let h: CGFloat = v.translation.height
                        guard abs(w) > abs(h) * 1.6 else { return }
                        moved(w)
                    }
                    .onEnded { _ in ended() }
            )
        }
    }
}

@available(iOS 18.0, *)
private struct PulsePanGesture: UIGestureRecognizerRepresentable {
    typealias Coordinator = PulsePanLock

    var right: Bool
    var left: Bool
    var moved: (CGFloat) -> Void
    var ended: () -> Void

    func makeCoordinator(converter: CoordinateSpaceConverter) -> PulsePanLock { PulsePanLock() }

    func makeUIGestureRecognizer(context: Context) -> UIPanGestureRecognizer {
        let g = UIPanGestureRecognizer()
        g.maximumNumberOfTouches = 1
        g.delegate = context.coordinator
        context.coordinator.right = right
        context.coordinator.left = left
        return g
    }

    func updateUIGestureRecognizer(_ recognizer: UIPanGestureRecognizer, context: Context) {
        context.coordinator.right = right
        context.coordinator.left = left
    }

    func handleUIGestureRecognizerAction(_ recognizer: UIPanGestureRecognizer, context: Context) {
        switch recognizer.state {
        case .began, .changed:
            moved(recognizer.translation(in: recognizer.view).x)
        case .ended, .cancelled, .failed:
            ended()
        default:
            break
        }
    }
}

@MainActor
private final class PulsePanLock: NSObject, UIGestureRecognizerDelegate {
    var right = true
    var left = false

    func gestureRecognizerShouldBegin(_ g: UIGestureRecognizer) -> Bool {
        guard let p = g as? UIPanGestureRecognizer else { return false }
        let v: CGPoint = p.velocity(in: p.view)
        let t: CGPoint = p.translation(in: p.view)
        let x: CGFloat = abs(v.x) > 1 ? v.x : t.x
        let y: CGFloat = abs(v.x) > 1 ? v.y : t.y
        guard abs(x) > abs(y) * 1.6 else { return false }
        return x > 0 ? right : left
    }
}

struct FlowRow: Layout {
    var spacing: CGFloat = 6

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        let width = proposal.width ?? .infinity
        var x: CGFloat = 0
        var y: CGFloat = 0
        var line: CGFloat = 0
        var widest: CGFloat = 0
        for s in subviews {
            let z = s.sizeThatFits(.unspecified)
            if x > 0 && x + z.width > width {
                y += line + spacing
                x = 0
                line = 0
            }
            x += z.width + spacing
            line = max(line, z.height)
            widest = max(widest, x - spacing)
        }
        return CGSize(width: proposal.width ?? widest, height: y + line)
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        var x = bounds.minX
        var y = bounds.minY
        var line: CGFloat = 0
        for s in subviews {
            let z = s.sizeThatFits(.unspecified)
            if x > bounds.minX && x + z.width > bounds.maxX {
                y += line + spacing
                x = bounds.minX
                line = 0
            }
            s.place(at: CGPoint(x: x, y: y), proposal: ProposedViewSize(z))
            x += z.width + spacing
            line = max(line, z.height)
        }
    }
}

struct PulseReplyBar: View {
    let key: String
    let ticket: Bool
    let title: String
    @Binding var target: PulseReplyTo?
    var autoFocus = false
    var onSent: ((String) -> Void)?
    @ObservedObject private var inbox = PulseInbox.shared
    @ObservedObject private var look = Look.shared
    @State private var draft = ""
    @State private var sending = false
    @State private var problem = ""
    @FocusState private var typing: Bool

    private var empty: Bool { draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty }

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            if let t = target, !t.who.isEmpty {
                HStack(spacing: 9) {
                    Capsule().fill(look.accent.color).frame(width: 3, height: 30)
                    VStack(alignment: .leading, spacing: 1) {
                        Text("Replying to \(t.who)").font(.caption.weight(.semibold)).foregroundStyle(look.accent.color)
                        Text(PulseInboxText.snippet(t.text)).font(.caption).foregroundStyle(.secondary).lineLimit(1)
                    }
                    Spacer(minLength: 4)
                    Button {
                        withAnimation(.snappy(duration: 0.2)) { target = nil }
                    } label: {
                        Image(systemName: "xmark.circle.fill").font(.body).foregroundStyle(.secondary)
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("Don't reply to \(t.who)")
                }
            }
            if ticket {
                Label("Internal note · the merchant doesn't see it", systemImage: "lock.fill")
                    .font(.caption2.weight(.medium)).foregroundStyle(.secondary)
            }
            HStack(alignment: .bottom, spacing: 8) {
                TextField(ticket ? "Add an internal note" : target?.who.isEmpty == false ? "Reply" : "Comment on \(key)",
                          text: $draft, axis: .vertical)
                    .lineLimit(1...5)
                    .focused($typing)
                    .font(.subheadline)
                    .padding(.horizontal, 14)
                    .padding(.vertical, 10)
                    .background(RoundedRectangle(cornerRadius: 20, style: .continuous).fill(Color(uiColor: .tertiarySystemFill)))
                Button(action: send) {
                    Group {
                        if sending { ProgressView().tint(Paper.page) } else { Image(systemName: "arrow.up").font(.body.weight(.semibold)) }
                    }
                    .foregroundStyle(Paper.page)
                    .frame(width: 38, height: 38)
                    .background(Circle().fill(Color.primary))
                }
                .buttonStyle(.plain)
                .disabled(empty || sending)
                .opacity(empty && !sending ? 0.3 : 1)
                .accessibilityLabel(ticket ? "Add note" : "Send")
            }
            if !problem.isEmpty {
                Text(problem).font(.caption).foregroundStyle(.red)
            }
        }
        .padding(.horizontal, 16)
        .padding(.top, 10)
        .padding(.bottom, 8)
        .background(Paper.page)
        .overlay(alignment: .top) { Rectangle().fill(Paper.line).frame(height: 1) }
        .onAppear {
            if autoFocus { DispatchQueue.main.asyncAfter(deadline: .now() + 0.4) { typing = true } }
        }
        .onChange(of: target?.id) { _, id in
            if id != nil { typing = true }
        }
    }

    private func send() {
        let text = draft.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty, !sending else { return }
        sending = true
        problem = ""
        let to = target ?? PulseReplyTo(key: key, ticket: ticket, title: title)
        Task { @MainActor in
            do {
                try await inbox.reply(to, text)
                draft = ""
                sending = false
                typing = false
                UINotificationFeedbackGenerator().notificationOccurred(.success)
                if target?.id == to.id { target = nil }
                onSent?(text)
            } catch {
                sending = false
                problem = "Couldn't send: " + PulseError.line(error)
                UINotificationFeedbackGenerator().notificationOccurred(.error)
            }
        }
    }
}
