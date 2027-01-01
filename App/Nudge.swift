import SwiftUI

enum Nudge {
    static let dayKey = "routine.mini.away"
    static let gymKey = "gym.mini.away"

    static let ground = Skin.pair(0xFFFFFF, 0x1F1F1F)
    static func card(_ classic: Color) -> Color { Skin.v2 ? ground : classic }

    static func gymTag(_ s: GymSession) -> String { String(Int(s.start.timeIntervalSince1970)) }
}

struct NudgeSwipe: ViewModifier {
    let close: () -> Void
    @State private var off: CGSize = .zero

    func body(content: Content) -> some View {
        content
            .offset(off)
            .opacity(1 - min(0.7, Double(abs(off.width)) / 320))
            .highPriorityGesture(DragGesture(minimumDistance: 10).onChanged { v in off = Self.along(v.translation) }.onEnded { v in
                let t = Self.along(v.translation), far = Self.along(v.predictedEndTranslation)
                guard t.height > 26 || abs(t.width) > 70 || (abs(t.width) > 24 && abs(far.width) > 160) else {
                    withAnimation(.snappy(duration: 0.2)) { off = .zero }
                    return
                }
                Haptic.tap()
                withAnimation(.snappy(duration: 0.25)) {
                    off = t.height > 0 ? CGSize(width: 0, height: 140) : CGSize(width: t.width > 0 ? 420 : -420, height: 0)
                    close()
                }
                Task {
                    try? await Task.sleep(nanoseconds: 350_000_000)
                    off = .zero
                }
            })
            .accessibilityAction(named: Text("Close")) { close() }
    }

    private static func along(_ t: CGSize) -> CGSize {
        abs(t.width) > abs(t.height) ? CGSize(width: t.width, height: 0) : CGSize(width: 0, height: max(0, t.height))
    }
}
