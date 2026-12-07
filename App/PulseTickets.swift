import Foundation
import SwiftUI

enum PulseTicketKind: String, CaseIterable, Identifiable {
    case all, manual, chatbot, created, assigned
    var id: String { rawValue }

    var title: String {
        switch self {
        case .all: return "All tickets"
        case .manual: return "Manual"
        case .chatbot: return "Chatbot"
        case .created: return "Created by me"
        case .assigned: return "Assigned to me"
        }
    }

    var args: [String: Any] {
        switch self {
        case .all: return [:]
        case .manual: return ["source": "manual"]
        case .chatbot: return ["source": "crisp"]
        case .created: return ["created_by": "me"]
        case .assigned: return ["assignee": "me"]
        }
    }
}

enum PulseTicketStage: String, CaseIterable, Identifiable {
    case open, progress, hold, resolved
    var id: String { rawValue }

    var title: String {
        switch self {
        case .open: return "Open"
        case .progress: return "In progress"
        case .hold: return "On hold"
        case .resolved: return "Resolved"
        }
    }

    var status: String {
        switch self {
        case .open: return "open"
        case .progress: return "in_progress"
        case .hold: return "on_hold"
        case .resolved: return "resolved"
        }
    }
}

struct PulseTicketPick: Hashable {
    var kind: PulseTicketKind
    var stage: PulseTicketStage

    func args(limit: Int) -> [String: Any] {
        var a = kind.args
        a["status"] = stage.status
        a["limit"] = limit
        return a
    }

    var emptyLine: String {
        let who = kind == .all ? "" : " (" + kind.title + ")"
        switch stage {
        case .open: return "No open tickets" + who + "."
        case .progress: return "Nothing in progress" + who + "."
        case .hold: return "Nothing on hold" + who + "."
        case .resolved: return "No resolved tickets" + who + "."
        }
    }
}

@MainActor
final class PulseTickets: ObservableObject {
    static let shared = PulseTickets()

    @Published private(set) var lists: [PulseTicketPick: [PulseTicketLine]] = [:]
    @Published private(set) var totals: [PulseTicketPick: Int] = [:]
    @Published private(set) var problems: [PulseTicketPick: String] = [:]
    @Published private(set) var at: [PulseTicketPick: Date] = [:]
    @Published private(set) var loading: Set<PulseTicketPick> = []
    @Published private(set) var unresolved: Int?
    private var counted: [PulseTicketKind: Date] = [:]

    private init() {}

    func load(_ p: PulseTicketPick, force: Bool = false) async {
        guard PulseKey.ready else {
            problems[p] = "Add your Pulse address and key in Setup"
            return
        }
        if !force, let a = at[p], Date().timeIntervalSince(a) < 60 { return }
        guard !loading.contains(p) else { return }
        loading.insert(p)
        do {
            let text = try await PulseClient.shared.call("pulse_list_tickets", p.args(limit: 60))
            let got = PulseInboxText.ticketLines(text)
            lists[p] = got.rows
            totals[p] = got.total ?? got.rows.count
            at[p] = Date()
            problems[p] = nil
        } catch {
            problems[p] = "Couldn't read tickets: " + PulseError.line(error)
        }
        loading.remove(p)
        await count(p.kind, but: p.stage, force: force)
    }

    private func count(_ k: PulseTicketKind, but skip: PulseTicketStage, force: Bool) async {
        if !force, let a = counted[k], Date().timeIntervalSince(a) < 60 {
            sumBadge()
            return
        }
        counted[k] = Date()
        for s in PulseTicketStage.allCases where s != skip {
            let p = PulseTicketPick(kind: k, stage: s)
            guard let text = try? await PulseClient.shared.call("pulse_list_tickets", p.args(limit: 1)),
                  let n = PulseInboxText.ticketLines(text).total else { continue }
            totals[p] = n
        }
        sumBadge()
    }

    private func sumBadge() {
        let n = [PulseTicketStage.open, .progress, .hold].map { totals[PulseTicketPick(kind: .all, stage: $0)] }
        if n.allSatisfy({ $0 != nil }) { unresolved = n.compactMap { $0 }.reduce(0, +) }
    }

    func take(_ text: String) {
        let got = PulseInboxText.ticketLines(text)
        unresolved = got.total ?? got.rows.count
    }

    func forget() {
        lists = [:]
        totals = [:]
        problems = [:]
        at = [:]
        counted = [:]
        unresolved = nil
    }
}

extension PulseTicketLine {
    func matches(_ q: String) -> Bool {
        key.lowercased().contains(q) || subject.lowercased().contains(q) || brand.lowercased().contains(q)
            || assignee.lowercased().contains(q)
    }
}

enum PulseTicketLook {
    static func state(_ s: String) -> String {
        s.trimmingCharacters(in: .whitespaces).lowercased().replacingOccurrences(of: " ", with: "_")
    }

    static func icon(_ s: String) -> String {
        switch state(s) {
        case "open": return "circle"
        case "in_progress": return "circle.lefthalf.filled"
        case "on_hold": return "pause.circle"
        case "resolved", "closed": return "checkmark.circle.fill"
        default: return "ticket"
        }
    }

    static func color(_ s: String) -> Color {
        switch state(s) {
        case "open": return PulseProjectAvatar.tint("", ticket: true)
        case "in_progress": return PulseLook.stateColor("in_progress")
        case "on_hold": return PulseLook.prioColor("high")
        case "resolved", "closed": return PulseLook.stateColor("done")
        default: return .secondary
        }
    }

    static func age(_ day: String, now: Date = Date()) -> String {
        guard let d = Board.dayF.date(from: String(day.prefix(10))) else { return "" }
        let cal = Calendar.current
        let n = cal.dateComponents([.day], from: cal.startOfDay(for: d), to: cal.startOfDay(for: now)).day ?? 0
        if n <= 0 { return "Today" }
        if n == 1 { return "Yesterday" }
        if n < 14 { return "\(n)d" }
        if n < 60 { return "\(n / 7)w" }
        return d.formatted(.dateTime.day().month(.abbreviated))
    }

    static func spokenAge(_ day: String, now: Date = Date()) -> String {
        guard let d = Board.dayF.date(from: String(day.prefix(10))) else { return "" }
        let cal = Calendar.current
        let n = cal.dateComponents([.day], from: cal.startOfDay(for: d), to: cal.startOfDay(for: now)).day ?? 0
        if n <= 0 { return "today" }
        if n == 1 { return "yesterday" }
        return "\(n) days ago"
    }
}
