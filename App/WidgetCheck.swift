import SwiftUI
import WidgetKit

struct WidgetsView: View {
    @ObservedObject private var look = Look.shared
    @Environment(\.dismiss) private var dismiss
    @State private var kind = 0
    @State private var tick = 0
    @State private var placed: [String]?

    private var entry: MooEntry {
        _ = tick
        return MooEntry(date: Date(), board: Board.saved(), linked: MooGroup.defaults != nil, accent: look.accent.color,
                        game: GameBoard.saved())
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 22) {
                    Picker("Widget", selection: $kind) {
                        Text("Today").tag(0)
                        Text("Rings").tag(1)
                        Text("To-do").tag(2)
                        Text("Gym").tag(3)
                        Text("Lock").tag(4)
                    }
                    .pickerStyle(.segmented)
                    previews
                    checkCard
                    howCard
                }
                .padding(.horizontal, 16)
                .padding(.bottom, 28)
            }
            .background(Paper.page)
            .navigationTitle("Widgets").v2Bar()
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Done") { dismiss() } } }
            .refreshable { tick += 1; await loadPlaced() }
            .task { await loadPlaced() }
            .onReceive(NotificationCenter.default.publisher(for: .mooBoard)) { _ in tick += 1 }
        }
    }

    @ViewBuilder private var previews: some View {
        let e = entry
        VStack(spacing: 14) {
            switch kind {
            case 0:
                WidgetFrame(size: .medium) { StatsView(entry: e, family: .systemMedium) }
                WidgetFrame(size: .large) { StatsView(entry: e, family: .systemLarge) }
            case 1:
                HStack(spacing: 12) {
                    WidgetFrame(size: .small, opens: "pc/day") { RingCard(entry: e, kind: .screen) }
                    WidgetFrame(size: .small, opens: "updates") { RingCard(entry: e, kind: .work) }
                }
                HStack(spacing: 12) {
                    WidgetFrame(size: .small, opens: "chats/slack") { RingCard(entry: e, kind: .slack) }
                    WidgetFrame(size: .small, opens: "pulse/mentions") { RingCard(entry: e, kind: .messages) }
                }
            case 2:
                WidgetFrame(size: .small, opens: "updates") { TodoView(entry: e, family: .systemSmall) }
                WidgetFrame(size: .medium, opens: "updates") { TodoView(entry: e, family: .systemMedium) }
                WidgetFrame(size: .large, opens: "updates") { TodoView(entry: e, family: .systemLarge) }
            case 3:
                WidgetFrame(size: .small, opens: "gym") { GymView(entry: e, family: .systemSmall) }
                WidgetFrame(size: .medium, opens: "gym") { GymView(entry: e, family: .systemMedium) }
            default:
                LockFrame(width: 160, height: 72, opens: "todo/new") { StatsView(entry: e, family: .accessoryRectangular) }
                HStack(spacing: 14) {
                    LockFrame(width: 72, height: 72, opens: "updates") { StatsView(entry: e, family: .accessoryCircular) }
                    LockFrame(width: 72, height: 72, opens: "gym") { GymView(entry: e, family: .accessoryCircular) }
                }
                LockFrame(width: 250, height: 24, opens: "todo/new") {
                    StatsView(entry: e, family: .accessoryInline).font(.subheadline.weight(.semibold))
                }
            }
            Text(note).font(.footnote).foregroundStyle(.secondary).multilineTextAlignment(.center)
                .frame(maxWidth: .infinity)
        }
        .frame(maxWidth: .infinity)
    }

    private var note: String {
        switch kind {
        case 0: return "Daily summary, medium and large. A ring opens its page; the + opens a new to-do."
        case 1: return "Quick stat, small. Touch and hold it on the Home Screen, then Edit Widget, to pick screen time, work done, diet, Slack or Pulse messages."
        case 2: return "Task tracker. The + opens a new to-do."
        case 3: return "Workout tracker. Also on the Lock Screen: a ring with your level, or a line with today's session."
        default: return "Daily summary on the Lock Screen: your open tasks, the time spent today and a +. A tap opens a new to-do."
        }
    }

    private struct Check: Identifiable {
        let id: String
        let ok: Bool?
        let detail: String
    }

    private var checks: [Check] {
        let fm = FileManager.default
        let appex = Bundle.main.builtInPlugInsURL?.appendingPathComponent("MooWidget.appex")
        let inside = appex.map { fm.fileExists(atPath: $0.path) } ?? false
        let profile = appex?.appendingPathComponent("embedded.mobileprovision")
        let signed = profile.map { fm.fileExists(atPath: $0.path) } ?? false
        let theirs = Set(MooGroup.groups(inProfileAt: profile) ?? [])
        let mine = Set(MooGroup.groups(inProfileAt: Bundle.main.url(forResource: "embedded", withExtension: "mobileprovision")) ?? [])
        let shared = !theirs.isDisjoint(with: mine) || theirs.contains(MooGroup.id)
        let ours = (placed ?? []).filter { $0.hasPrefix("Moo") }
        var out = [Check(id: "The widget is inside the app", ok: inside,
                         detail: inside ? "MooWidget is in this install." : "This install has no widget: the installer removed it. Install again and keep the app's extensions.")]
        if inside {
            out.append(Check(id: "It has its own signature", ok: signed,
                             detail: signed ? "Signed with its own profile, as iOS needs." : "Not signed on its own, so iOS won't list it. Install with SideStore (it signs extensions too)."))
            if signed {
                out.append(Check(id: "It shares the app's group", ok: shared,
                                 detail: shared ? "It can read what the app saves for it." : "Its group isn't the app's, so it would show “Open the app once”. Install again with SideStore."))
            }
        }
        out.append(Check(id: "The app's own group works", ok: MooGroup.defaults != nil,
                         detail: MooGroup.defaults != nil ? "The app saves the numbers there for the widgets." : "This install has no app group: the widgets can't get the numbers."))
        out.append(Check(id: "On your Home or Lock Screen", ok: placed == nil ? nil : !ours.isEmpty,
                         detail: placed == nil ? "Checking…" : ours.isEmpty ? "None placed yet: see below." : ours.count == 1 ? "1 Moo widget placed." : "\(ours.count) Moo widgets placed."))
        return out
    }

    private var checkCard: some View {
        VStack(alignment: .leading, spacing: 0) {
            MXLabel(text: "On this iPhone")
            ForEach(checks) { c in
                HStack(alignment: .top, spacing: 12) {
                    Image(systemName: c.ok == nil ? "circle.dotted" : c.ok == true ? "checkmark.circle.fill" : "exclamationmark.circle.fill")
                        .font(.system(size: 19)).foregroundStyle(c.ok == nil ? Color.secondary : c.ok == true ? look.accent.color : Skin.c(.orange))
                        .frame(width: 22)
                    VStack(alignment: .leading, spacing: 2) {
                        Text(c.id).font(.subheadline.weight(.semibold))
                        Text(c.detail).font(.footnote).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                    }
                    Spacer(minLength: 0)
                }
                .padding(.vertical, 10)
                if c.id != checks.last?.id { Divider().padding(.leading, 34) }
            }
        }
        .padding(16)
        .paperCard()
    }

    private var howCard: some View {
        VStack(alignment: .leading, spacing: 12) {
            MXLabel(text: "Add one")
            step(1, "Home Screen: touch and hold an empty spot, tap Edit (top left), then Add Widget, and search Moo.")
            step(2, "Lock Screen: touch and hold it, tap Customize › Lock Screen, tap the widget row, then Moo.")
            step(3, "Moo not in the list? Install Moo again with SideStore and choose Keep App Extensions when it asks. Then restart the iPhone once: iOS sometimes lists a new widget only after that.")
        }
        .padding(16)
        .paperCard()
    }

    private func step(_ n: Int, _ text: String) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 10) {
            Text("\(n)").font(.system(size: 12, weight: .semibold)).monospacedDigit()
                .frame(width: 22, height: 22).background(Circle().fill(look.accent.color.opacity(0.2)))
            Text(text).font(.subheadline).fixedSize(horizontal: false, vertical: true)
        }
    }

    private func loadPlaced() async {
        let got: [String] = await withCheckedContinuation { done in
            WidgetCenter.shared.getCurrentConfigurations { r in
                let list = (try? r.get()) ?? []
                done.resume(returning: list.map { "\($0.kind) \(String(describing: $0.family))" })
            }
        }
        placed = got
    }
}

struct MXLabel: View {
    let text: String

    var body: some View {
        Text(text.prefix(1).uppercased() + text.dropFirst())
            .font(.footnote.weight(.semibold)).foregroundStyle(.secondary).lineLimit(1)
            .padding(.bottom, 4)
    }
}

struct LockFrame<Face: View>: View {
    let width: CGFloat
    let height: CGFloat
    var opens: String = ""
    @ViewBuilder let face: () -> Face

    var body: some View {
        face()
            .frame(width: width, height: height)
            .foregroundStyle(Color.white)
            .tint(Color.white)
            .padding(.horizontal, 14).padding(.vertical, 12)
            .background(RoundedRectangle(cornerRadius: Skin.r(20), style: .continuous).fill(Color(red: 0.11, green: 0.11, blue: 0.118)))
            .environment(\.colorScheme, .dark)
            .contentShape(RoundedRectangle(cornerRadius: Skin.r(20), style: .continuous))
            .onTapGesture { let to = opens; if !to.isEmpty { Task { @MainActor in MooRoute.open(to) } } }
    }
}

struct WidgetFrame<Face: View>: View {
    enum Size { case small, medium, large }
    let size: Size
    var opens: String = ""
    @ViewBuilder let face: () -> Face

    private var dims: CGSize {
        switch size {
        case .small: return CGSize(width: 158, height: 158)
        case .medium: return CGSize(width: 338, height: 158)
        case .large: return CGSize(width: 338, height: 354)
        }
    }

    var body: some View {
        face()
            .padding(16)
            .frame(width: dims.width, height: dims.height)
            .background(Paper.card)
            .clipShape(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous))
            .overlay(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous).strokeBorder(Paper.line, lineWidth: 1))
            .shadow(color: .black.opacity(0.06), radius: 10, y: 4)
            .contentShape(RoundedRectangle(cornerRadius: Skin.r(22), style: .continuous))
            .onTapGesture { let to = opens; if !to.isEmpty { Task { @MainActor in MooRoute.open(to) } } }
            .environment(\.openURL, OpenURLAction { url in Task { @MainActor in MooRoute.open(url) }; return .handled })
    }
}
