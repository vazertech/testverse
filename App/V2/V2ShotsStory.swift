#if targetEnvironment(simulator)
import SwiftUI

extension V2Shots {
    static func story(_ name: String) -> AnyView? {
        switch name {
        case "v2ring": return AnyView(VideoCall(held: .ringing))
        case "v2ringjoin": return AnyView(VideoCall(held: .joining))
        case "v2ringfail": return overCall(V2CallStart(held: .failed, why: .asleep))
        case "v2deck": return deck(.call)
        case "v2deckhold": return deck(.call, holding: true)
        case "v2deckmute": return deck(.call, muted: true)
        case "v2decktops": return deck(.closet, tab: "tops")
        case "v2deckmakeup": return deck(.closet, tab: "makeup")
        case "v2deckposes": return deck(.closet, tab: "emotes")
        case "v2deckview": return deck(.setup, page: .view)
        case "v2decklight": return deck(.setup, page: .light)
        case "v2decktalk": return deck(.setup, page: .talk)
        case "v2deckaway": return deck(.setup, page: .view, away: true)
        case "v2callend": return overCall(V2CallEnd(seconds: 754, again: {}, close: {}))
        default: return nil
        }
    }

    private static func deck(_ mode: V2CallDeck.Mode, tab: String = "sets", page: V2CallDeck.Page = .view,
                             muted: Bool = false, holding: Bool = false, away: Bool = false) -> AnyView {
        var d = Shots.closet(tab)
        d["rooms"] = [["morning", "Morning"], ["day", "Day"], ["evening", "Evening"], ["night", "Night"]]
        d["captions"] = true
        d["taught"] = true
        d["wake"] = true
        d["moved"] = true
        if away {
            d["who"] = "photo"
            d["why"] = "Her file didn\u{2019}t load."
        }
        if var room = d["room"] as? [String: Any], var slots = room["slots"] as? [[String: Any]] {
            slots.append(["key": "makeup", "name": "Makeup", "need": true, "on": ["smooth"], "options": [["key": "smooth", "name": "Smooth skin"], ["key": "raw", "name": "No makeup"]]])
            room["slots"] = slots
            room["fit"] = "active"
            if tab == "makeup" { room["why"] = "The makeup didn\u{2019}t load. Try again." }
            d["room"] = room
        }
        let face = CallFace(d)
        return overCall(V2CallDeck(mode: mode, early: false, since: Date().addingTimeInterval(-160), muted: muted, holding: holding, page: page)
            .onAppear {
                DeskPage.shared.face = face
                DeskPage.shared.hearing = mode == .call ? "ready" : ""
            })
    }

    private static func overCall<V: View>(_ v: V) -> AnyView {
        AnyView(ZStack {
            LinearGradient(colors: [Color(white: 0.3), Color(white: 0.45)], startPoint: .top, endPoint: .bottom).ignoresSafeArea()
            VStack(spacing: -40) {
                Ellipse().fill(Color(white: 0.72)).frame(width: 190, height: 250)
                RoundedRectangle(cornerRadius: 90).fill(Color(white: 0.85)).frame(width: 330, height: 420)
            }
            v
        }
        .environment(\.colorScheme, .dark)
        .onAppear { StatusBar.hide(true) })
    }
}
#endif
