import AppIntents
import Foundation
import SwiftUI

enum RoutineCommand: String, AppEnum {
    case start, finish, delay, bedtime, next, deficit
    static var typeDisplayRepresentation: TypeDisplayRepresentation = "Routine action"
    static var caseDisplayRepresentations: [Self: DisplayRepresentation] = [
        .start: "Start", .finish: "Finish", .delay: "Delay", .bedtime: "Going to bed", .next: "What’s next", .deficit: "My deficit"]
}

struct DayAction: AppIntent {
    static let title: LocalizedStringResource = "Manage my routine"
    static var authenticationPolicy: IntentAuthenticationPolicy { .requiresAuthentication }
    @Parameter(title: "Action") var action: RoutineCommand
    @Parameter(title: "Delay in minutes", default: 15) var minutes: Int
    init() {}
    init(_ a: RoutineCommand) { action = a }

    @MainActor func perform() async throws -> some IntentResult & ProvidesDialog {
        let s = RoutineStore.shared, day = RTime.today()
        let running = s.on().first?.block
        let due = s.toAnswer().first ?? s.next()
        var line = "Nothing is waiting."
        switch action {
        case .next:
            if let b = due { line = "\(b.bare) at \(b.at)." }
            if let b = running { line = "\(b.bare) is on. " + line }
        case .deficit:
            if let b = s.blocks(day).last(where: { $0.kind == "meal" && $0.of.isEmpty && $0.start <= RTime.nowRel() && !s.isOff($0, day) }) {
                let ate = s.ate(day, b)
                let gap = s.short(day, b, kcal: ate.map(\.kcal).reduce(0,+), protein: ate.map(\.protein).reduce(0,+))
                line = "Through \(b.bare). " + Routine.deficit(kcal: gap.meal + gap.before, protein: gap.protein)
            } else { line = "Your first meal is still ahead." }
        case .bedtime:
            if let b = s.blocks(day).first(where: { $0.kind == "bed" }), s.answers(day)[b.key] == nil {
                s.toBed(day, b, at: RTime.clock(RTime.nowRel()))
                line = "Bedtime saved."
            }
        case .start:
            if let b = due {
                s.start(day, id: b.id)
                line = "Started \(b.bare)."
            }
        case .finish:
            if let b = running {
                if ["wake","meal"].contains(b.kind), s.answers(day)[b.key] == nil {
                    line = "Open the activity to confirm the details."
                } else {
                    s.finish(day,b)
                    line = "Finished \(b.bare)."
                }
            }
        case .delay:
            if let b = due {
                let m = max(b.start, RTime.nowRel()) + min(240,max(1,minutes))
                if m < 1440 {
                    let at = RTime.clock(m)
                    s.delay(day,b,to: at,reason: "")
                    line = s.blocks(day).contains { $0.id == b.id && $0.at == at } ? "\(b.bare) moved to \(at)." : "That time isn’t available."
                } else { line = "That would cross into tomorrow." }
            }
        }
        if action != .next && action != .deficit { await RoutineAlarms.shared.apply() }
        return .result(dialog: "\(line)")
    }
}

struct DrinkWater: AppIntent {
    static let title: LocalizedStringResource = "Log water"
    @Parameter(title: "Millilitres", default: 250) var amount: Int
    @MainActor func perform() async throws -> some IntentResult & ProvidesDialog {
        guard (1...3000).contains(amount) else { return .result(dialog: "Check the amount in millilitres.") }
        _ = await HealthLog.addWater(amount)
        return .result(dialog: "Logged \(amount) ml.")
    }
}

struct LogExpense: AppIntent {
    static let title: LocalizedStringResource = "Log an expense"
    static var authenticationPolicy: IntentAuthenticationPolicy { .requiresAuthentication }
    @Parameter(title: "Rupees") var amount: Double
    @Parameter(title: "Paid to") var name: String
    @MainActor func perform() async throws -> some IntentResult & ProvidesDialog {
        guard amount.isFinite, amount > 0, amount < 1e10 else { return .result(dialog: "Check the amount.") }
        let book = MoneyStore.shared
        book.reload()
        var entry = MoneyEntry(amount: amount, payee: String(name.prefix(120)), way: "cash")
        entry.category = book.suggest(entry)
        book.add(entry)
        return .result(dialog: "Expense saved.")
    }
}

struct LogPlate: AppIntent {
    static let title: LocalizedStringResource = "Log food"
    @Parameter(title: "What did you eat?") var food: String
    @MainActor func perform() async throws -> some IntentResult & ProvidesDialog {
        let line = Self.log(food)
        return .result(dialog: "\(line)")
    }
    @MainActor static func log(_ food: String) -> String {
        let s = RoutineStore.shared, day = RTime.today()
        let text = food.trimmingCharacters(in:.whitespacesAndNewlines)
        guard !text.isEmpty, text.count <= 300 else { return "Use a short food description." }
        let available = s.blocks(day).filter { $0.kind == "meal" && $0.of.isEmpty && !s.isOff($0,day) && s.answers(day)[$0.key] == nil }
        guard let b = available.min(by: { abs($0.start - RTime.nowRel()) < abs($1.start - RTime.nowRel()) }) else { return "All meals are logged. Add a snack in Health." }
        s.answer(day,b,"other",note:text,filed:true)
        return "Saved as " + b.bare + "."
    }
}

enum PCCommand: String, AppEnum {
    case wake, sleep, game
    static var typeDisplayRepresentation: TypeDisplayRepresentation = "PC action"
    static var caseDisplayRepresentations: [Self: DisplayRepresentation] = [.wake:"Wake",.sleep:"Sleep",.game:"Game mode"]
}
struct PCAction: AppIntent {
    static let title: LocalizedStringResource = "Control my PC"
    static var authenticationPolicy: IntentAuthenticationPolicy { .requiresAuthentication }
    @Parameter(title: "Action") var action: PCCommand
    init() {}
    init(_ a: PCCommand) { action = a }
    @MainActor func perform() async throws -> some IntentResult & ProvidesDialog {
        let pc = MooLink.shared
        guard pc.paired else { return .result(dialog: "Pair your PC first.") }
        var line = ""
        switch action {
        case .wake:
            await pc.wake()
            line = pc.problem.isEmpty ? "Wake requested." : pc.problem
        case .sleep:
            try await requestConfirmation(result: .result(dialog: "Put your PC to sleep?"))
            await pc.sleepPC()
            line = pc.sleepNote
        case .game:
            let r = await pc.postJSON("/api/models/free", ["why":"game"])
            line = r.json?["ok"] as? Bool == true ? "Requested memory for your game." : "Couldn’t reach game mode."
        }
        return .result(dialog: "\(line)")
    }
}

struct AskCompanion: AppIntent {
    static let title: LocalizedStringResource = "Ask Moo"
    static var authenticationPolicy: IntentAuthenticationPolicy { .requiresAuthentication }
    @Parameter(title: "Question") var question: String
    @MainActor func perform() async throws -> some IntentResult & ProvidesDialog {
        let result = await MooLink.shared.askFromShortcut(question)
        return .result(dialog: "\(result)")
    }
}

struct SuggestedFocus: AppIntent {
    static let title: LocalizedStringResource = "Suggested Focus"
    @MainActor func perform() async throws -> some IntentResult & ReturnsValue<String> {
        let s = RoutineStore.shared, day = RTime.today()
        let work = s.on().contains { $0.block.kind == "work" }
        let sleep = s.answers(day)["bed"]?.choice == "bed"
        return .result(value: sleep ? "Sleep" : work ? "Work" : "Personal")
    }
}

struct KosmosFocus: SetFocusFilterIntent {
    static let title: LocalizedStringResource = "Show my routine"
    @Parameter(title: "Open Activity first") var showDay: Bool?
    var displayRepresentation: DisplayRepresentation { "Open Activity first" }
    func perform() async throws -> some IntentResult {
        UserDefaults.standard.set(showDay ?? false,forKey:"routine.focus")
        return .result()
    }
}

struct KosmosPhrases: AppShortcutsProvider {
    static var appShortcuts: [AppShortcut] {
        AppShortcut(intent: DayAction(.next), phrases: ["What’s next in \(.applicationName)"], shortTitle: "What’s next", systemImageName: "clock")
        AppShortcut(intent: DayAction(.start), phrases: ["Start my block in \(.applicationName)"], shortTitle: "Start activity", systemImageName: "play")
        AppShortcut(intent: DayAction(.finish), phrases: ["Finish my block in \(.applicationName)"], shortTitle: "Finish activity", systemImageName: "checkmark")
        AppShortcut(intent: DayAction(.delay), phrases: ["Delay my block in \(.applicationName)"], shortTitle: "Delay activity", systemImageName: "clock.arrow.circlepath")
        AppShortcut(intent: DayAction(.bedtime), phrases: ["Going to bed with \(.applicationName)"], shortTitle: "Going to bed", systemImageName: "moon")
        AppShortcut(intent: DayAction(.deficit), phrases: ["My deficit in \(.applicationName)"], shortTitle: "My deficit", systemImageName: "fork.knife")
        AppShortcut(intent: DrinkWater(), phrases: ["Log water in \(.applicationName)"], shortTitle: "Log water", systemImageName: "drop")
        AppShortcut(intent: LogPlate(), phrases: ["Log food in \(.applicationName)"], shortTitle: "Log food", systemImageName: "carrot")
        AppShortcut(intent: LogExpense(), phrases: ["Log expense in \(.applicationName)"], shortTitle: "Log expense", systemImageName: "indianrupeesign")
        AppShortcut(intent: AskCompanion(), phrases: ["Ask \(.applicationName)"], shortTitle: "Ask Moo", systemImageName: "bubble.left")
    }
}
