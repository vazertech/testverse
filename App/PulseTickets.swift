import Foundation
import SwiftUI

enum PulseTicketKind: String, CaseIterable, Identifiable {
    case manual, chatbot
    var id: String { rawValue }

    var title: String { self == .manual ? "Tickets" : "Chatbot" }

    var source: String { self == .manual ? "manual" : "crisp" }

    var line: String { self == .manual ? "manual" : "chatbot" }
}

enum PulseTicketStage: String, CaseIterable, Identifiable {
    case all, open, progress, hold, resolved
    var id: String { rawValue }

    var title: String {
        switch self {
        case .all: return "All"
        case .open: return "Open"
        case .progress: return "In progress"
        case .hold: return "On hold"
        case .resolved: return "Resolved"
        }
    }

    var status: String {
        switch self {
        case .all: return "all"
        case .open: return "open"
        case .progress: return "in_progress"
        case .hold: return "on_hold"
        case .resolved: return "resolved"
        }
    }

    static let unresolved: [PulseTicketStage] = [.open, .progress, .hold]
}

struct PulseTicketPick: Hashable {
    var kind: PulseTicketKind
    var stage: PulseTicketStage

    func args(limit: Int) -> [String: Any] {
        ["source": kind.source, "status": stage.status, "limit": limit]
    }

    var emptyLine: String {
        let what = kind == .manual ? "tickets" : "chatbot tickets"
        switch stage {
        case .all: return "No " + what + " yet."
        case .open: return "No open " + what + "."
        case .progress: return "No " + what + " in progress."
        case .hold: return "No " + what + " on hold."
        case .resolved: return "No resolved " + what + "."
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
    @Published private(set) var unresolved: [PulseTicketKind: Int] = [:]
    private var counted: [PulseTicketKind: Date] = [:]
    private var badged: Date?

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
            sumBadge(k)
            return
        }
        counted[k] = Date()
        for s in PulseTicketStage.allCases where s != skip {
            let p = PulseTicketPick(kind: k, stage: s)
            guard let text = try? await PulseClient.shared.call("pulse_list_tickets", p.args(limit: 1)),
                  let n = PulseInboxText.ticketLines(text).total else { continue }
            totals[p] = n
        }
        sumBadge(k)
    }

    private func sumBadge(_ k: PulseTicketKind) {
        let n = PulseTicketStage.unresolved.map { totals[PulseTicketPick(kind: k, stage: $0)] }
        if n.allSatisfy({ $0 != nil }) { unresolved[k] = n.compactMap { $0 }.reduce(0, +) }
    }

    func badges() async {
        guard PulseKey.ready else { return }
        if let b = badged, Date().timeIntervalSince(b) < 60 { return }
        badged = Date()
        for k in PulseTicketKind.allCases {
            guard let text = try? await PulseClient.shared.call("pulse_list_tickets", ["source": k.source, "limit": 1]),
                  let n = PulseInboxText.ticketLines(text).total else { continue }
            unresolved[k] = n
        }
    }

    func take(_ text: String) {
        let got = PulseInboxText.ticketLines(text)
        guard (got.total ?? got.rows.count) <= got.rows.count else { return }
        for k in PulseTicketKind.allCases { unresolved[k] = got.rows.filter { $0.source == k.line }.count }
    }

    func forget() {
        lists = [:]
        totals = [:]
        problems = [:]
        at = [:]
        counted = [:]
        badged = nil
        unresolved = [:]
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
