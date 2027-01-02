import AppIntents
import Charts
import SwiftUI
import WidgetKit

private actor Fetcher {
    static let shared = Fetcher()
    private var job: Task<Board, Never>?

    func board() async -> Board {
        if let j = job { return await j.value }
        let b = Board.saved()
        let stale = b.tried.map({ Date().timeIntervalSince($0) > 600 }) ?? true
        let j = Task { () -> Board in
            async let heard: Void = PulseGlance.look()
            guard stale else {
                await heard
                return b
            }
            let n = await Board.fetch(origin: MooGroup.address, cookie: MooGroup.cookie)
            n.save()
            await heard
            return n
        }
        job = j
        let n = await j.value
        job = nil
        return n
    }
}

struct MooProvider: TimelineProvider {
    func placeholder(in context: Context) -> MooEntry { MooEntry(date: Date(), board: .sample, linked: true, game: .sample) }

    func getSnapshot(in context: Context, completion: @escaping (MooEntry) -> Void) {
        let b = Board.saved()
        var e = MooEntry(date: Date(), board: b.isEmpty && b.todo == nil && context.isPreview ? .sample : b,
                         linked: MooGroup.defaults != nil)
        if context.isPreview && e.game == nil { e.game = .sample }
        completion(e)
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<MooEntry>) -> Void) {
        Task {
            let b = await Fetcher.shared.board()
            completion(Timeline(entries: MooProvider.entries(b, ring: .screen), policy: .after(Date().addingTimeInterval(15 * 60))))
        }
    }

    static func entries(_ b: Board, ring: RingKind) -> [MooEntry] {
        let now = Date()
        return (0..<4).map {
            MooEntry(date: now.addingTimeInterval(Double($0) * 15 * 60), board: b, linked: MooGroup.defaults != nil, ring: ring)
        }
    }
}

enum RingChoice: String, AppEnum {
    case screen, work, diet, messages, slack

    static let typeDisplayRepresentation: TypeDisplayRepresentation = "Ring"
    static let caseDisplayRepresentations: [RingChoice: DisplayRepresentation] = [
        .screen: "Screen time", .work: "Work done", .diet: "Diet", .messages: "Pulse messages", .slack: "Slack"
    ]

    var kind: RingKind { RingKind(rawValue: rawValue) ?? .screen }
}

struct RingIntent: WidgetConfigurationIntent {
    static var title: LocalizedStringResource { "Quick stat" }
    static var description: IntentDescription { "Pick what the ring shows." }

    @Parameter(title: "Show", default: .screen)
    var ring: RingChoice
}

struct RingProvider: AppIntentTimelineProvider {
    func placeholder(in context: Context) -> MooEntry { MooEntry(date: Date(), board: .sample, linked: true, game: .sample) }

    func snapshot(for configuration: RingIntent, in context: Context) async -> MooEntry {
        let b = Board.saved()
        return MooEntry(date: Date(), board: b.isEmpty && b.todo == nil && context.isPreview ? .sample : b,
                        linked: MooGroup.defaults != nil, ring: configuration.ring.kind)
    }

    func timeline(for configuration: RingIntent, in context: Context) async -> Timeline<MooEntry> {
        let b = await Fetcher.shared.board()
        return Timeline(entries: MooProvider.entries(b, ring: configuration.ring.kind), policy: .after(Date().addingTimeInterval(15 * 60)))
    }
}

private struct Sized<V: View>: View {
    @Environment(\.widgetFamily) private var family
    let make: (WidgetFamily) -> V
    var body: some View { make(family) }
}

struct MooStats: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MooStats", provider: MooProvider()) { e in
            Sized { StatsView(entry: e, family: $0) }.containerBackground(for: .widget) { Color(uiColor: .systemBackground) }
        }
        .configurationDisplayName("Daily summary")
        .description("Screen time by app, work done, Slack and your Pulse messages as four rings. On the Lock Screen: your Slack and Pulse messages, and your open work items as a ring.")
        .supportedFamilies([.systemSmall, .systemMedium, .systemLarge, .accessoryRectangular, .accessoryCircular, .accessoryInline])
    }
}

struct MooTodo: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MooTodo", provider: MooProvider()) { e in
            Sized { TodoView(entry: e, family: $0) }.containerBackground(for: .widget) { Color(uiColor: .systemBackground) }
        }
        .configurationDisplayName("Task tracker")
        .description("Today's List and your open Pulse to-dos, with their due days.")
        .supportedFamilies([.systemSmall, .systemMedium, .systemLarge, .accessoryRectangular, .accessoryInline])
    }
}

struct MooGym: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MooGym", provider: MooProvider()) { e in
            Sized { GymView(entry: e, family: $0) }.containerBackground(for: .widget) { Color(uiColor: .systemBackground) }
        }
        .configurationDisplayName("Workout tracker")
        .description("Your gym level, streak and today's session.")
        .supportedFamilies([.systemSmall, .systemMedium, .accessoryRectangular, .accessoryCircular, .accessoryInline])
    }
}

struct MooRing: Widget {
    var body: some WidgetConfiguration {
        AppIntentConfiguration(kind: "MooRing", intent: RingIntent.self, provider: RingProvider()) { e in
            RingCard(entry: e, kind: e.ring).containerBackground(for: .widget) { Color(uiColor: .systemBackground) }
        }
        .configurationDisplayName("Quick stat")
        .description("One ring: screen time by app, work done, diet, Slack or Pulse messages. Edit the widget to pick.")
        .supportedFamilies([.systemSmall])
    }
}

@main
struct MooWidgets: WidgetBundle {
    var body: some Widget {
        MooStats()
        DayLinks()
        if #available(iOS 18.0, *) { DayControl(); MoneyControl(); PCControl(); AwayControl() }
        MooTodo()
        MooGym()
        MooRing()
        TimerLiveActivity()
    }
}

@available(iOS 18.0, *)
struct DayControl: ControlWidget {
    var body: some ControlWidgetConfiguration {
        StaticControlConfiguration(kind:"app.moo.phone.routine") {
            ControlWidgetButton(action:OpenRoutineControl()) { Label("Today",systemImage:"calendar") }
        }.displayName("Today in Kosmos")
    }
}
struct DayLinks: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind:"KosmosDay",provider:MooProvider()) { _ in
            HStack {
                ForEach(["routine","gym","money","pc"],id:\.self) { key in
                    Link(destination:URL(string:"mooapp://" + key)!) {
                        VStack(spacing:8) {
                            Image(systemName:["routine":"calendar","gym":"dumbbell","money":"indianrupeesign","pc":"desktopcomputer"][key] ?? "circle").font(.title2)
                            Text(key == "pc" ? "PC" : key.capitalized).font(.caption)
                        }.frame(maxWidth:.infinity)
                    }
                }
            }.containerBackground(for:.widget) { Color(uiColor:.systemBackground) }
        }.configurationDisplayName("Quick actions").supportedFamilies([.systemMedium])
    }
}

@available(iOS 18.0, *)
struct MoneyControl: ControlWidget {
    var body: some ControlWidgetConfiguration {
        StaticControlConfiguration(kind:"app.moo.phone.money") {
            ControlWidgetButton(action:OpenMoneyControl()) { Label("Money",systemImage:"indianrupeesign.circle") }
        }.displayName("Money in Kosmos")
    }
}

@available(iOS 18.0, *)
struct AwayControl: ControlWidget {
    var body: some ControlWidgetConfiguration {
        StaticControlConfiguration(kind:"app.moo.phone.away") {
            ControlWidgetButton(action:AwayControlIntent()) { Label("Away from the PC",systemImage:"figure.walk") }
        }.displayName("Away from the PC")
    }
}

@available(iOS 18.0, *)
struct PCControl: ControlWidget {
    var body: some ControlWidgetConfiguration {
        StaticControlConfiguration(kind:"app.moo.phone.pc") {
            ControlWidgetButton(action:OpenPCControl()) { Label("PC",systemImage:"desktopcomputer") }
        }.displayName("PC in Kosmos")
    }
}
