import SwiftUI

struct V2Pages: View {
    @ObservedObject var bar: TabState
    let room: CGFloat

    var body: some View {
        let on = bar.nativePage && !bar.pc && !bar.money && !(bar.gym && bar.tab == "health")
        ZStack {
            switch bar.tab {
            case "updates": V2Today()
            case "health": V2Health()
            case "you": V2You()
            default: EmptyView()
            }
        }
        .safeAreaPadding(.bottom, room)
        .opacity(on ? 1 : 0)
        .allowsHitTesting(on)
        .accessibilityHidden(!on)
        .animation(.easeOut(duration: 0.16), value: on)
    }
}

struct V2WebTop: View {
    @ObservedObject var bar: TabState

    var body: some View {
        if let tab = bar.webPage, bar.tab == tab, bar.bar, !bar.webOpened, !bar.webAway, !bar.inCall, !bar.pc, !bar.money {
            VStack(spacing: 0) {
                V2OpenedTop(tab == "updates" ? "All of Activity" : tab == "health" ? "All of Health" : "All of You", back: { V2Web.close() }) { EmptyView() }
                Spacer(minLength: 0)
            }
            .background(alignment: .top) { Skin.top.frame(height: 56).ignoresSafeArea(edges: .top) }
            .transition(.opacity)
        }
    }
}

@MainActor
enum V2Web {
    static func open(_ tab: String, _ what: String = "") {
        if what.isEmpty {
            TabState.shared.webPage = tab
            js("page(true)")
        } else if let d = try? JSONEncoder().encode(what), let s = String(data: d, encoding: .utf8) {
            js("go(\(s))")
        }
    }

    static func close() {
        guard TabState.shared.webPage != nil else { return }
        TabState.shared.webPage = nil
        V2Bar.shared.set(false)
        js("page(false)")
    }

    private static func js(_ call: String) {
        TabState.shared.web?.evaluateJavaScript("window.KV2 && window.KV2.\(call)", completionHandler: nil)
    }
}
