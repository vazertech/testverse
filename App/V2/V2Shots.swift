#if targetEnvironment(simulator)
import SwiftUI

@MainActor
enum V2Shots {
    static func view(_ name: String) -> AnyView? {
        guard name.hasPrefix("v2") else { return nil }
        if name.hasPrefix("v2root-") {
            let tab = String(name.dropFirst(7))
            return AnyView(Root().task {
                try? await Task.sleep(nanoseconds: 700_000_000)
                MooLink.shared.tab = "moo"
                TabState.shared.select(tab == "pulse" ? "chats" : tab)
                if tab == "pulse" { TabState.shared.pulse = true }
                if tab == "small" { V2Bar.shared.set(true) }
            })
        }
        switch name {
        case "v2setup": return AnyView(SetupView())
        case "v2sheet": return AnyView(Color.gray.ignoresSafeArea().sheet(isPresented: .constant(true)) { SetupView() })
        default: return today(name) ?? health(name) ?? money(name) ?? story(name) ?? AnyView(Text(name))
        }
    }
}
#endif
