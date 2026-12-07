import SwiftUI
import UIKit

struct PulseChat: Identifiable, Equatable {
    var key: String
    var ticket: Bool
    var title: String
    var last: PulseMention
    var mentions: [PulseMention]
    var unread: Int
    var replied: Bool

    var id: String { key.uppercased() }
    var count: Int { mentions.count }

    func matches(_ q: String) -> Bool {
        if key.lowercased().contains(q) || title.lowercased().contains(q) { return true }
        return mentions.contains { $0.who.lowercased().contains(q) || $0.text.lowercased().contains(q) }
    }
}

struct PulseProjectAvatar: View {
    var key: String
    var ticket = false
    var size: CGFloat = 46

    static func tint(_ key: String, ticket: Bool) -> Color {
        ticket ? Color(red: 0.56, green: 0.36, blue: 0.97) : PulseLook.color(key.components(separatedBy: "-").first ?? key)
    }

    var body: some View {
        let c = PulseProjectAvatar.tint(key, ticket: ticket)
        let project = String((key.components(separatedBy: "-").first ?? key).prefix(3))
        ZStack {
            Circle().fill(c.opacity(0.14))
            if ticket {
                Image(systemName: "ticket").font(.system(size: size * 0.38, weight: .semibold))
            } else {
                Text(project).font(.system(size: size * (project.count > 2 ? 0.28 : 0.34), weight: .semibold))
            }
        }
        .foregroundStyle(c)
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}

struct PulseChatRow: View {
    let chat: PulseChat
    var me = ""
    @ObservedObject private var look = Look.shared

    static let avatar: CGFloat = 46

    var body: some View {
        let unread = chat.unread > 0
        HStack(alignment: .center, spacing: 12) {
            PulseProjectAvatar(key: chat.key, ticket: chat.ticket, size: PulseChatRow.avatar)
            VStack(alignment: .leading, spacing: 3) {
                HStack(alignment: .firstTextBaseline, spacing: 8) {
                    Text(chat.title.isEmpty ? chat.key : chat.title)
                        .font(.body.weight(unread ? .semibold : .medium))
                        .foregroundStyle(.primary)
                        .lineLimit(1)
                    Spacer(minLength: 4)
                    Text(PulseInboxText.ago(chat.last.at))
                        .font(.caption.weight(unread ? .semibold : .regular))
                        .foregroundStyle(unread ? look.accent.color : Color.secondary)
                        .lineLimit(1)
                }
                HStack(alignment: .top, spacing: 8) {
                    HStack(alignment: .firstTextBaseline, spacing: 4) {
                        if chat.replied {
                            Image(systemName: "arrowshape.turn.up.left.fill")
                                .font(.system(size: 10, weight: .semibold))
                                .foregroundStyle(.secondary)
                        }
                        Text(preview)
                            .font(.subheadline)
                            .foregroundStyle(.secondary)
                            .lineLimit(2)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                    .frame(maxWidth: .infinity, alignment: .leading)
                    badge
                        .padding(.top, 1)
                }
            }
        }
        .padding(.vertical, 11)
        .frame(maxWidth: .infinity, alignment: .leading)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(spoken)
    }

    private static func first(_ name: String) -> String {
        name.split(separator: " ").first.map(String.init) ?? name
    }

    private var preview: AttributedString {
        var out = AttributedString(chat.key)
        out.foregroundColor = PulseProjectAvatar.tint(chat.key, ticket: chat.ticket)
        out.font = Font.footnote.weight(.semibold)
        out += AttributedString("  ")
        var who = AttributedString((chat.last.reply == true ? "\u{21B3} " : "") + PulseChatRow.first(chat.last.who) + ": ")
        who.foregroundColor = Color.primary
        out += who
        let words = PulseInboxText.snippet(chat.last.text).replacingOccurrences(of: "\n", with: " ")
        out += PulseInboxText.styled(words.isEmpty ? "…" : words, me: me, accent: look.accent.color)
        return out
    }

    @ViewBuilder private var badge: some View {
        if chat.count > 1 || chat.unread > 0 {
            let lit = chat.unread > 0
            HStack(spacing: 1) {
                Image(systemName: "at").font(.system(size: 9, weight: .semibold))
                Text("\(chat.count)").font(.caption.weight(.semibold)).monospacedDigit()
            }
            .foregroundStyle(lit ? Color.white : Color.secondary)
            .padding(.horizontal, 7)
            .frame(minWidth: 24, minHeight: 20)
            .background(Capsule().fill(lit ? look.accent.color : FilterLook.off))
        }
    }

    private var spoken: String {
        let name: String = chat.title.isEmpty ? chat.key : chat.title
        let n: String = chat.count == 1 ? "1 mention" : "\(chat.count) mentions"
        let words: String = PulseInboxText.snippet(chat.last.text)
        let when: String = PulseInboxText.ago(chat.last.at)
        var s = "\(name), \(chat.key). \(chat.last.who)\(chat.last.reply == true ? " replied" : ""): \(words). \(n), \(when)"
        if chat.unread > 0 { s += ", unread" }
        if chat.replied { s += ", replied" }
        return s
    }
}

struct PulseItemRow: View {
    let item: PulseItem
    let mentioned: Bool
    var me = ""
    var onState: ((String) -> Void)?
    var onComment: (() -> Void)?
    @ObservedObject private var look = Look.shared

    static let icon: CGFloat = 34

    var body: some View {
        HStack(alignment: .top, spacing: 12) {
            Image(systemName: PulseLook.stateIcon(item.state))
                .font(.system(size: 15, weight: .semibold))
                .foregroundStyle(PulseLook.stateColor(item.state))
                .frame(width: PulseItemRow.icon, height: PulseItemRow.icon)
                .background(Circle().fill(PulseLook.stateColor(item.state).opacity(0.12)))
                .accessibilityHidden(true)
            VStack(alignment: .leading, spacing: 5) {
                HStack(alignment: .firstTextBaseline, spacing: 8) {
                    Text(item.title.isEmpty ? item.key : item.title)
                        .font(.body.weight(.medium))
                        .foregroundStyle(.primary)
                        .lineLimit(2)
                        .fixedSize(horizontal: false, vertical: true)
                        .frame(maxWidth: .infinity, alignment: .leading)
                    marks
                }
                HStack(alignment: .center, spacing: 8) {
                    facts
                    Spacer(minLength: 4)
                    if let onComment {
                        Button(action: onComment) {
                            Image(systemName: "bubble.left")
                                .font(.system(size: 13, weight: .medium))
                                .foregroundStyle(.secondary)
                                .frame(width: 30, height: 22)
                                .contentShape(Rectangle())
                        }
                        .buttonStyle(.borderless)
                        .accessibilityLabel("Comment on \(item.key)")
                    }
                }
            }
            .alignmentGuide(.listRowSeparatorLeading) { d in d[.leading] }
        }
        .padding(.vertical, 11)
        .frame(maxWidth: .infinity, alignment: .leading)
        .accessibilityElement(children: .contain)
    }

    @ViewBuilder private var marks: some View {
        if mentioned {
            Image(systemName: "at")
                .font(.caption.weight(.semibold))
                .foregroundStyle(look.accent.color)
                .accessibilityLabel("You're mentioned")
        }
        if !item.priority.isEmpty && item.priority != "none" {
            PulseLook.prioIcon(item.priority)
                .font(.caption.weight(.semibold))
                .foregroundStyle(PulseLook.prioColor(item.priority))
                .accessibilityLabel(PulseLook.prioName(item.priority))
        }
    }

    private var dot: some View {
        Text("·").font(.caption.weight(.semibold)).foregroundStyle(.tertiary).accessibilityHidden(true)
    }

    private var facts: some View {
        HStack(spacing: 5) {
            Text(item.key)
                .font(.caption.weight(.semibold))
                .foregroundStyle(PulseProjectAvatar.tint(item.key, ticket: false))
                .monospacedDigit()
                .lineLimit(1)
                .layoutPriority(2)
            dot
            if item.state.isEmpty {
                Text("Not in the open list").font(.caption).foregroundStyle(.secondary).lineLimit(1)
            } else {
                status.layoutPriority(1)
            }
            if !item.due.isEmpty {
                dot
                due.layoutPriority(1)
            }
            let who = item.who.trimmingCharacters(in: .whitespaces)
            if !who.isEmpty && who != me {
                dot
                HStack(spacing: 3) {
                    Image(systemName: "person.fill").font(.system(size: 9, weight: .semibold))
                    Text(who.split(separator: " ").first.map(String.init) ?? who).lineLimit(1)
                }
                .font(.caption)
                .foregroundStyle(.secondary)
                .accessibilityElement(children: .ignore)
                .accessibilityLabel("With \(who)")
            }
        }
    }

    @ViewBuilder private var status: some View {
        if let onState {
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
                statusFace(more: true)
            }
            .accessibilityLabel("Status: \(PulseLook.stateName(item.state)). Change")
        } else {
            statusFace(more: false)
        }
    }

    private func statusFace(more: Bool) -> some View {
        HStack(spacing: 3) {
            Text(PulseLook.stateName(item.state)).lineLimit(1)
            if more { Image(systemName: "chevron.down").font(.system(size: 8, weight: .semibold)).opacity(0.7) }
        }
        .font(.caption.weight(.medium))
        .foregroundStyle(PulseLook.stateColor(item.state))
        .contentShape(Rectangle())
    }

    private var due: some View {
        let today = Board.dayF.string(from: Date())
        let late = item.due < today
        let now = item.due == today
        let tint = late ? PulseLook.prioColor("urgent") : now ? PulseLook.prioColor("high") : Color.secondary
        let day = Board.dayF.date(from: item.due).map { $0.formatted(.dateTime.day().month(.abbreviated)) } ?? item.due
        let shown: String = now ? "Today" : day
        var spoken = "Due " + day
        if late { spoken = "Overdue, due " + day } else if now { spoken = "Due today" }
        return HStack(spacing: 3) {
            Image(systemName: late ? "exclamationmark.circle" : "calendar").font(.system(size: 10, weight: .semibold))
            Text(shown).lineLimit(1)
        }
        .font(.caption.weight(late || now ? .semibold : .regular))
        .foregroundStyle(tint)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(spoken)
    }
}

struct PulseTicketRow: View {
    let ticket: PulseTicketLine

    var body: some View {
        let tint = PulseTicketLook.color(ticket.status)
        HStack(alignment: .top, spacing: 12) {
            Image(systemName: PulseTicketLook.icon(ticket.status))
                .font(.system(size: 15, weight: .semibold))
                .foregroundStyle(tint)
                .frame(width: PulseItemRow.icon, height: PulseItemRow.icon)
                .background(Circle().fill(tint.opacity(0.12)))
                .accessibilityHidden(true)
            VStack(alignment: .leading, spacing: 5) {
                HStack(alignment: .firstTextBaseline, spacing: 8) {
                    Text(ticket.subject.isEmpty ? ticket.key : ticket.subject)
                        .font(.body.weight(.medium))
                        .foregroundStyle(.primary)
                        .lineLimit(2)
                        .fixedSize(horizontal: false, vertical: true)
                        .frame(maxWidth: .infinity, alignment: .leading)
                    if !ticket.priority.isEmpty && ticket.priority != "none" {
                        PulseLook.prioIcon(ticket.priority)
                            .font(.caption.weight(.semibold))
                            .foregroundStyle(PulseLook.prioColor(ticket.priority))
                    }
                }
                HStack(alignment: .center, spacing: 8) {
                    facts
                    Spacer(minLength: 4)
                    Text(PulseTicketLook.age(ticket.filed))
                        .font(.caption)
                        .foregroundStyle(.secondary)
                        .lineLimit(1)
                        .layoutPriority(3)
                }
            }
            .alignmentGuide(.listRowSeparatorLeading) { d in d[.leading] }
        }
        .padding(.vertical, 11)
        .frame(maxWidth: .infinity, alignment: .leading)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(spoken)
    }

    private var dot: some View {
        Text("·").font(.caption.weight(.semibold)).foregroundStyle(.tertiary).accessibilityHidden(true)
    }

    private var facts: some View {
        HStack(spacing: 5) {
            Text(ticket.key)
                .font(.caption.weight(.semibold))
                .foregroundStyle(PulseProjectAvatar.tint(ticket.key, ticket: true))
                .monospacedDigit()
                .lineLimit(1)
                .layoutPriority(3)
            dot
            kind.layoutPriority(2)
            if !ticket.brand.isEmpty {
                dot
                Text(ticket.brand)
                    .font(.caption)
                    .foregroundStyle(.secondary)
                    .lineLimit(1)
            }
            dot
            HStack(spacing: 3) {
                Image(systemName: "person.fill").font(.system(size: 9, weight: .semibold))
                Text(who).lineLimit(1)
            }
            .font(.caption)
            .foregroundStyle(.secondary)
            .layoutPriority(1)
        }
    }

    @ViewBuilder private var kind: some View {
        if ticket.source == "chatbot" {
            HStack(spacing: 3) {
                Image(systemName: "bubble.left.fill").font(.system(size: 9, weight: .semibold))
                Text("Chatbot").lineLimit(1)
            }
            .font(.caption.weight(.medium))
            .foregroundStyle(PulseProjectAvatar.tint(ticket.key, ticket: true))
        } else {
            Text(filer.isEmpty ? "Manual" : "by " + filer)
                .font(.caption)
                .foregroundStyle(.secondary)
                .lineLimit(1)
        }
    }

    private var filer: String {
        let n = ticket.filedBy.trimmingCharacters(in: .whitespaces)
        return n.split(separator: " ").first.map(String.init) ?? n
    }

    private var who: String {
        let name = ticket.assignee.trimmingCharacters(in: .whitespaces)
        if name.isEmpty { return "Unassigned" }
        return name.split(separator: " ").first.map(String.init) ?? name
    }

    private var spoken: String {
        let title: String = ticket.subject.isEmpty ? ticket.key : ticket.subject
        var s = "\(title), \(ticket.key)"
        if !ticket.status.isEmpty { s += ". " + ticket.status }
        if ticket.source == "chatbot" { s += ", from the chatbot" } else if !ticket.filedBy.isEmpty { s += ", filed by " + ticket.filedBy }
        if !ticket.priority.isEmpty && ticket.priority != "none" { s += ", " + PulseLook.prioName(ticket.priority) + " priority" }
        if !ticket.brand.isEmpty { s += ", " + ticket.brand }
        if ticket.assignee.isEmpty { s += ", unassigned" } else { s += ", assigned to " + ticket.assignee }
        let when: String = PulseTicketLook.spokenAge(ticket.filed)
        if !when.isEmpty { s += ", filed " + when }
        return s
    }
}

struct PulseBadge: View {
    let title: String
    var count: Int
    var dot = false
    var on = false
    let action: () -> Void
    @ObservedObject private var look = Look.shared

    var body: some View {
        Button {
            UISelectionFeedbackGenerator().selectionChanged()
            action()
        } label: {
            HStack(spacing: 7) {
                if dot { Circle().fill(look.accent.color).frame(width: 7, height: 7) }
                Text(title).font(FilterLook.font).lineLimit(1)
                Text(count > 999 ? "999+" : "\(count)")
                    .font(.system(size: 12, weight: .semibold))
                    .monospacedDigit()
                    .padding(.horizontal, 6)
                    .frame(minWidth: 20, minHeight: 18)
                    .background(Capsule().fill(on ? Color(.systemBackground).opacity(0.22) : Color.primary.opacity(0.07)))
            }
            .foregroundStyle(on ? Color(.systemBackground) : Color.primary)
            .padding(.leading, 14)
            .padding(.trailing, 8)
            .frame(height: FilterLook.height)
            .background(Capsule().fill(on ? Color.primary : FilterLook.off))
            .contentShape(Capsule())
        }
        .buttonStyle(.plain)
        .accessibilityLabel("\(title), \(count)\(dot ? ", unread" : "")")
        .accessibilityAddTraits(on ? .isSelected : [])
    }
}
