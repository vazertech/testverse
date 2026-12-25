import SwiftUI
import WebKit
import WidgetKit

@MainActor
final class Look: ObservableObject {
    static let shared = Look()
    var accent: Accent {
        get { Skin.v2 ? .red : picked }
        set { picked = newValue }
    }
    @Published private var picked: Accent = Accent(rawValue: UserDefaults.standard.string(forKey: "moo.accent") ?? "") ?? .green {
        didSet {
            UserDefaults.standard.set(picked.rawValue, forKey: "moo.accent")
            push()
            MooGroup.defaults?.set(picked.rawValue, forKey: "moo.accent")
            WidgetCenter.shared.reloadAllTimelines()
        }
    }

    @Published var tabs: [String: Accent] = ((UserDefaults.standard.dictionary(forKey: "moo.accent.tabs") as? [String: String]) ?? [:])
        .compactMapValues { Accent(rawValue: $0) } {
        didSet {
            UserDefaults.standard.set(tabs.mapValues(\.rawValue), forKey: "moo.accent.tabs")
            push()
        }
    }

    static let tabDefaults: [String: Accent] = ["health": .pink, "updates": .purple, "you": .blue]
    static let tabNames: [(key: String, name: String)] = [("health", "Health"), ("updates", "Activity"), ("you", "You")]

    init() {
        if MooGroup.defaults?.string(forKey: "moo.accent") != picked.rawValue { MooGroup.defaults?.set(picked.rawValue, forKey: "moo.accent") }
    }

    func accent(for tab: String) -> Accent { Skin.v2 ? .red : tab == "chats" ? accent : tabs[tab] ?? Self.tabDefaults[tab] ?? accent }

    func push() {
        TabState.shared.web?.evaluateJavaScript("window.MooIOS && window.MooIOS.accent('\(accent(for: TabState.shared.lit).rawValue)')")
    }

    static var js: String { "window.__mooAccent = '\(shared.accent(for: TabState.shared.lit).rawValue)';" + Design.js }
}

struct AccentPicker: View {
    var tab: String? = nil
    @ObservedObject private var look = Look.shared

    private var chosen: Accent { tab.map { look.accent(for: $0) } ?? look.accent }

    var body: some View {
        HStack(spacing: 0) {
            ForEach(Accent.allCases) { a in
                Button {
                    UISelectionFeedbackGenerator().selectionChanged()
                    if let t = tab { look.tabs[t] = a } else { look.accent = a }
                } label: {
                    Circle().fill(a.color).frame(width: 30, height: 30)
                        .overlay(Circle().stroke(Color.primary, lineWidth: 2).padding(-4).opacity(chosen == a ? 1 : 0))
                        .overlay(Image(systemName: "checkmark").font(.system(size: 13, weight: .semibold)).foregroundStyle(.white)
                            .opacity(chosen == a ? 1 : 0))
                        .frame(maxWidth: .infinity, minHeight: 44)
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .accessibilityLabel(a.label)
                .accessibilityAddTraits(chosen == a ? .isSelected : [])
            }
        }
    }
}
