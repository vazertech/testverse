import SwiftUI
import WebKit

struct MooCard: Identifiable, Equatable {
    let index: Int
    let t: String
    let content: String
    var src = ""
    var title = ""
    var line = ""
    var state = "open"
    var due = ""
    var url = ""
    var key = ""
    var until = ""
    var doneAt = ""
    var stopped = false
    var repeats = false

    var id: String { "\(index)|\(t)" }
    var mark: String { own ? "\(t)|\(key)" : key }
    var own: Bool { key.isEmpty || key.hasPrefix("_") }
    var isOpen: Bool { state == "open" }
    var canStop: Bool { src == "moo" && repeats && !stopped && state != "earlier" }
    var canUndo: Bool { state == "done" || state == "snoozed" }
    var day: String { String((due.count >= 10 ? due : t).prefix(10)) }

    init?(_ turn: [String: Any]) {
        guard let c = turn["card"] as? [String: Any], let i = (turn["i"] as? NSNumber)?.intValue else { return nil }
        index = i
        t = Self.text(turn["t"])
        content = Self.text(turn["content"])
        src = Self.text(c["src"])
        title = Self.text(c["title"])
        line = Self.text(c["line"])
        let s = Self.text(c["state"])
        state = s.isEmpty ? "open" : s
        due = Self.text(c["due"])
        url = Self.text(c["url"])
        key = Self.text(c["key"])
        until = Self.text(c["until"])
        doneAt = Self.text(c["done_at"])
        stopped = (c["stopped"] as? Bool) ?? false
        if let r = c["repeat"], !(r is NSNull) { repeats = (r as? Bool) ?? true }
    }

    private static func text(_ v: Any?) -> String {
        if let s = v as? String { return s }
        if let n = v as? NSNumber { return n.stringValue }
        return ""
    }
}

struct SnoozeChoice: Identifiable, Hashable {
    let id: String
    let label: String
}

@MainActor
enum MooCards {
    struct Chat {
        var cards: [MooCard] = []
        var open = 0
        var count = 0
        var calls = 0
        var rev = 0
        var seen = 0
        var kept: Date?
    }

    enum Answer {
        case card(MooCard?)
        case stale
        case away
        case no(String)
    }

    static func load(_ cid: String) async -> (chat: Chat?, why: String) {
        let path = "/api/chats/" + cid
        let a = await MooLink.shared.gymCall(path, post: nil)
        if a.code == 200, let d = a.data, let c = parse(d) { return (c, "") }
        if a.code == 404 { return (nil, "gone") }
        let why = a.code == 0 || a.away ? "away" : "Moo said \(a.code)"
        if let hit = ApiCache.get(path), var c = parse(hit.0) {
            c.kept = hit.1
            return (c, why)
        }
        return (nil, why)
    }

    static func parse(_ d: Data) -> Chat? {
        guard let o = (try? JSONSerialization.jsonObject(with: d)) as? [String: Any],
              let turns = o["turns"] as? [[String: Any]] else { return nil }
        let meta = (o["meta"] as? [String: Any]) ?? [:]
        func num(_ k: String) -> Int { (meta[k] as? NSNumber)?.intValue ?? 0 }
        var c = Chat()
        c.cards = turns.compactMap { MooCard($0) }
        c.count = turns.reduce(0) { max($0, (($1["i"] as? NSNumber)?.intValue ?? -1) + 1) }
        c.open = num("open")
        c.calls = num("calls")
        c.rev = num("rev")
        c.seen = num("seen")
        return c
    }

    static func act(_ cid: String, _ c: MooCard, _ what: String, opt: String? = nil) async -> Answer {
        var body: [String: Any] = ["chat": cid, "index": c.index, "t": c.t, "content": c.content, "act": what]
        if let opt { body["opt"] = opt }
        return await post("/api/reminders/act", body)
    }

    static func stop(_ cid: String, _ c: MooCard) async -> Answer {
        await post("/api/reminders/stop", ["chat": cid, "index": c.index, "t": c.t, "content": c.content])
    }

    static func doneAll(_ cid: String) async -> Int? {
        guard let data = try? JSONSerialization.data(withJSONObject: ["chat": cid]) else { return nil }
        let a = await MooLink.shared.gymCall("/api/reminders/done-all", post: data)
        guard a.code == 200, let d = a.data, let o = (try? JSONSerialization.jsonObject(with: d)) as? [String: Any] else { return nil }
        return (o["done"] as? NSNumber)?.intValue ?? 0
    }

    static func seen(_ cid: String, _ c: Chat) async {
        guard c.kept == nil, c.count > c.seen,
              let data = try? JSONSerialization.data(withJSONObject: ["count": c.count, "calls": c.calls, "rev": c.rev]) else { return }
        _ = await MooLink.shared.gymCall("/api/chats/\(cid)/seen", post: data)
    }

    private static func post(_ path: String, _ body: [String: Any]) async -> Answer {
        guard let data = try? JSONSerialization.data(withJSONObject: body) else { return .no("couldn't send that") }
        let a = await MooLink.shared.gymCall(path, post: data)
        let json = a.data.flatMap { (try? JSONSerialization.jsonObject(with: $0)) as? [String: Any] }
        if a.code == 200 { return .card((json?["turn"] as? [String: Any]).flatMap { MooCard($0) }) }
        if a.code == 409 { return .stale }
        if a.code == 0 || a.away { return .away }
        return .no((json?["detail"] as? String) ?? "Moo said \(a.code)")
    }

    nonisolated static func snoozes(_ now: Date = Date()) -> [SnoozeChoice] {
        let c = Calendar.current.dateComponents([.hour, .minute], from: now)
        let h = c.hour ?? 0, m = c.minute ?? 0
        var out = [SnoozeChoice(id: "10m", label: "In 10 minutes"), SnoozeChoice(id: "1h", label: "In 1 hour")]
        if h * 60 + m < 18 * 60 + 30 { out.append(SnoozeChoice(id: "evening", label: "This evening, 7 pm")) }
        out.append(SnoozeChoice(id: "morning", label: h < 4 ? "This morning, 9 am" : "Tomorrow, 9 am"))
        return out
    }

    static func redrawList() {
        TabState.shared.web?.evaluateJavaScript("if (typeof loadChats === 'function') loadChats().catch(function () {}); void 0",
                                                completionHandler: nil)
    }
}

enum CardTime {
    private static let weekday: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "EEE"
        return f
    }()

    private static let short: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "d MMM"
        return f
    }()

    private static let dayName: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "EEE d MMM"
        return f
    }()

    static func hm(_ s: String) -> String {
        let a = Array(s)
        return a.count >= 16 ? String(a[11..<16]) : ""
    }

    static func date(_ s: String) -> Date? { s.count >= 10 ? Board.dayF.date(from: String(s.prefix(10))) : nil }

    static func list(_ s: String) -> String {
        guard let day = date(s) else { return "" }
        let cal = Calendar.current
        if cal.isDateInToday(day) { return hm(s) }
        if cal.isDateInYesterday(day) { return "Yesterday" }
        if let w = cal.date(byAdding: .day, value: -6, to: cal.startOfDay(for: Date())), day >= w { return weekday.string(from: day) }
        return short.string(from: day)
    }

    static func ahead(_ s: String) -> String {
        guard let day = date(s) else { return hm(s) }
        let cal = Calendar.current
        if cal.isDateInToday(day) { return hm(s) }
        if cal.isDateInTomorrow(day) { return "tomorrow " + hm(s) }
        return dayName.string(from: day) + " " + hm(s)
    }

    static func day(_ ymd: String) -> String {
        guard let day = date(ymd) else { return ymd }
        let cal = Calendar.current
        if cal.isDateInToday(day) { return "today" }
        if cal.isDateInTomorrow(day) { return "tomorrow" }
        if cal.isDateInYesterday(day) { return "yesterday" }
        return dayName.string(from: day)
    }
}

struct CardChatTop<Trailing: View>: View {
    let title: String
    let line: String
    let leadingIcon: String
    let leadingLabel: String
    let leading: () -> Void
    let trailing: () -> Trailing

    init(_ title: String, line: String = "", leadingIcon: String = "chevron.left", leadingLabel: String = "Chats",
         leading: @escaping () -> Void, @ViewBuilder trailing: @escaping () -> Trailing) {
        self.title = title
        self.line = line
        self.leadingIcon = leadingIcon
        self.leadingLabel = leadingLabel
        self.leading = leading
        self.trailing = trailing
    }

    var body: some View {
        HStack(spacing: 12) {
            TopButton(icon: leadingIcon, label: leadingLabel, action: leading)
            VStack(alignment: .leading, spacing: 1) {
                Text(title).font(.system(size: 20, weight: .semibold)).foregroundStyle(TopBar.ink).lineLimit(1)
                    .accessibilityAddTraits(.isHeader)
                if !line.isEmpty {
                    Text(line).font(.system(size: 12.5)).foregroundStyle(TopBar.dim).lineLimit(1)
                }
            }
            Spacer(minLength: 8)
            trailing()
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 12)
        .frame(minHeight: 62)
        .background(Color.black.ignoresSafeArea(edges: .top))
    }
}

struct CardTopWord: View {
    let text: String
    let action: () -> Void

    var body: some View {
        Button {
            Haptic.tap()
            action()
        } label: {
            Text(text).font(.system(size: 15, weight: .semibold)).foregroundStyle(TopBar.ink)
                .padding(.horizontal, 14)
                .frame(height: 36)
                .background(Capsule().fill(TopBar.button))
        }
        .buttonStyle(.plain)
    }
}

struct RoundTick: View {
    var on: Bool
    var tint: Color

    var body: some View {
        Image(systemName: on ? "checkmark.circle.fill" : "circle")
            .font(.system(size: 23, weight: .light))
            .foregroundStyle(on ? tint : Color.secondary.opacity(0.5))
            .frame(width: 28, height: 28)
    }
}

struct CardListLabel: View {
    let text: String
    var tint: Color = .secondary

    var body: some View {
        Text(text).font(.system(size: 13, weight: .semibold)).foregroundStyle(tint)
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.top, 14)
            .listRowSeparator(.hidden)
            .listRowBackground(Color.clear)
            .listRowInsets(EdgeInsets(top: 0, leading: 20, bottom: 2, trailing: 16))
    }
}

struct CardListNote: View {
    let text: String
    var button: String?
    var action: (() -> Void)?

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text(text).font(.system(size: 15)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            if let button, let action {
                Button {
                    Haptic.tap()
                    action()
                } label: {
                    Text(button).font(.system(size: 15, weight: .semibold)).foregroundStyle(Paper.page)
                        .padding(.horizontal, 16)
                        .frame(height: 38)
                        .background(Capsule().fill(Color.primary))
                }
                .buttonStyle(.plain)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(.vertical, 18)
        .listRowSeparator(.hidden)
        .listRowBackground(Color.clear)
        .listRowInsets(EdgeInsets(top: 0, leading: 20, bottom: 0, trailing: 20))
    }
}

struct CardBulkBar: View {
    struct Item: Identifiable {
        let id: String
        let title: String
        let icon: String
        var red = false
        let action: () -> Void
    }

    let items: [Item]
    var off: Bool

    var body: some View {
        HStack(spacing: 0) {
            ForEach(items) { it in
                Button {
                    Haptic.tap()
                    it.action()
                } label: {
                    VStack(spacing: 3) {
                        Image(systemName: it.icon).font(.system(size: 19))
                        Text(it.title).font(.system(size: 11.5, weight: .medium))
                    }
                    .foregroundStyle(it.red ? Color.red : Color.primary)
                    .frame(maxWidth: .infinity, minHeight: 50)
                    .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .accessibilityLabel(it.title)
            }
        }
        .disabled(off)
        .opacity(off ? 0.35 : 1)
        .padding(.horizontal, 8)
        .padding(.top, 6)
        .padding(.bottom, 4)
        .background(Paper.page)
        .overlay(alignment: .top) { Rectangle().fill(Paper.line).frame(height: 1) }
    }
}

struct CardToast: View {
    let text: String

    var body: some View {
        Text(text).font(.system(size: 14, weight: .medium)).foregroundStyle(Paper.page)
            .multilineTextAlignment(.center)
            .padding(.horizontal, 16)
            .padding(.vertical, 10)
            .background(Capsule().fill(Color.primary.opacity(0.88)))
            .padding(.horizontal, 24)
            .padding(.bottom, 10)
            .frame(maxWidth: .infinity)
            .transition(.move(edge: .bottom).combined(with: .opacity))
            .allowsHitTesting(false)
    }
}
