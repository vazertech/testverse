#if targetEnvironment(simulator)
import SwiftUI

extension V2Shots {
    static func story(_ name: String) -> AnyView? {
        switch name {
        case "v2ring": return overCall(V2CallStart(held: .ringing))
        case "v2ringjoin": return overCall(V2CallStart(held: .joining))
        case "v2ringfail": return overCall(V2CallStart(held: .failed, why: .asleep))
        case "v2callend": return overCall(V2CallEnd(seconds: 754, again: {}, close: {}))
        default: return nil
        }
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
        .onAppear { StatusBar.hide(true) })
    }
}
#endif
