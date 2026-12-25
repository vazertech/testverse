import SwiftUI
import UIKit

struct TaleTiles: View {
    struct Tile: Identifiable {
        var name: String
        var value: String
        var small = ""
        var act = false
        var id: String { name }
    }
    let tiles: [Tile]
    var across = 2

    var body: some View {
        VStack(spacing: 0) {
            ForEach(Array(stride(from: 0, to: tiles.count, by: across)), id: \.self) { from in
                HStack(spacing: 0) {
                    ForEach(from..<min(from + across, tiles.count), id: \.self) { i in
                        tile(tiles[i]).background((from / across + i - from) % 2 == 0 ? StoryInk.soft : StoryInk.soft2)
                    }
                }
                .fixedSize(horizontal: false, vertical: true)
            }
        }
    }
    private func tile(_ t: Tile) -> some View {
        VStack(alignment: .leading, spacing: 3) {
            Text(t.name).font(.system(size: 15)).foregroundStyle(StoryInk.mut).lineLimit(1).minimumScaleFactor(0.8)
            Text(t.value).font(.system(size: across > 2 ? 21 : 25, weight: .semibold)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.6)
                .foregroundStyle(t.act ? StoryInk.act : StoryInk.ink)
            if !t.small.isEmpty { Text(t.small).font(.system(size: 15)).foregroundStyle(StoryInk.mut).lineLimit(1).minimumScaleFactor(0.75) }
        }
        .padding(.leading, across > 2 ? 14 : 20).padding(.trailing, 8).padding(.vertical, 15)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        .accessibilityElement(children: .combine)
    }
}

struct TaleTitle: View {
    let text: String
    var small = ""
    var first = false
    var body: some View {
        HStack(alignment: .firstTextBaseline) {
            Text(text).font(.system(size: 21, weight: .bold)).accessibilityAddTraits(.isHeader)
            Spacer(minLength: 12)
            if !small.isEmpty { Text(small).font(.system(size: 15)).foregroundStyle(StoryInk.mut).lineLimit(1) }
        }
        .padding(.horizontal, 20).padding(.top, first ? 6 : 26).padding(.bottom, 8)
    }
}

struct TaleRow<Extra: View>: View {
    var name: String
    var small = ""
    var value = ""
    var note = ""
    var act = false
    var lines = 1
    var last = false
    var tap: (() -> Void)? = nil
    @ViewBuilder var extra: () -> Extra

    var body: some View {
        if let tap { Button(action: tap) { row }.buttonStyle(TalePress()) } else { row }
    }
    private var row: some View {
        HStack(spacing: 14) {
            VStack(alignment: .leading, spacing: 2) {
                Text(name).font(.system(size: 17, weight: .medium)).lineLimit(lines).fixedSize(horizontal: false, vertical: lines > 1)
                if !small.isEmpty { Text(small).font(.system(size: 15)).foregroundStyle(StoryInk.mut).lineLimit(2) }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            extra()
            if !value.isEmpty || !note.isEmpty {
                VStack(alignment: .trailing, spacing: 2) {
                    if !value.isEmpty { Text(value).font(.system(size: 17, weight: .semibold)).monospacedDigit().lineLimit(1) }
                    if !note.isEmpty { Text(note).font(.system(size: 15)).monospacedDigit().foregroundStyle(act ? StoryInk.act : StoryInk.mut).lineLimit(1) }
                }
                .layoutPriority(1)
            }
        }
        .multilineTextAlignment(.leading)
        .padding(.vertical, 12).padding(.horizontal, 20)
        .frame(minHeight: 60)
        .overlay(alignment: .bottom) { if !last { Rectangle().fill(StoryInk.hair).frame(height: 1).padding(.leading, 20) } }
        .contentShape(Rectangle())
        .accessibilityElement(children: .combine)
    }
}
extension TaleRow where Extra == EmptyView {
    init(name: String, small: String = "", value: String = "", note: String = "", act: Bool = false, lines: Int = 1, last: Bool = false, tap: (() -> Void)? = nil) {
        self.init(name: name, small: small, value: value, note: note, act: act, lines: lines, last: last, tap: tap, extra: { EmptyView() })
    }
}
struct TalePress: ButtonStyle {
    func makeBody(configuration c: Configuration) -> some View {
        c.label.background(c.isPressed ? StoryInk.soft : .clear).animation(.easeOut(duration: 0.12), value: c.isPressed)
    }
}

struct TaleGrow: ViewModifier {
    @EnvironmentObject private var door: StoryDoor
    @Environment(\.accessibilityReduceMotion) private var calm
    @Binding var part: Double
    var wait = 0.25
    var time = 0.9
    func body(content: Content) -> some View {
        content.onChange(of: door.isLive, initial: true) { _, on in
            if calm || StoryInk.forced { part = 1 } else if on { withAnimation(.timingCurve(0.2, 0.7, 0.2, 1, duration: time).delay(wait)) { part = 1 } }
            else { var t = Transaction(); t.disablesAnimations = true; withTransaction(t) { part = 0 } }
        }
    }
}

struct TaleBars: View {
    struct Bar: Identifiable { var name: String; var says: String; var value: Double; var id: String { name } }
    let bars: [Bar]
    var lit = true
    @State private var part = 0.0
    var body: some View {
        let high = max(bars.map(\.value).max() ?? 1, 1e-9)
        VStack(spacing: 18) {
            ForEach(Array(bars.enumerated()), id: \.element.id) { i, b in
                VStack(spacing: 7) {
                    HStack {
                        Text(b.name).font(.system(size: 17)).lineLimit(1)
                        Spacer(minLength: 12)
                        Text(b.says).font(.system(size: 17, weight: .semibold)).monospacedDigit()
                    }
                    ZStack(alignment: .leading) {
                        Rectangle().fill(StoryInk.soft)
                        Rectangle().fill(i == 0 && lit ? StoryInk.act : StoryInk.ink)
                            .scaleEffect(x: max(0.004, b.value / high * StoryMath.clamp(part * 1.5 - Double(i) * 0.08)), anchor: .leading)
                    }
                    .frame(height: 10)
                }
                .accessibilityElement(children: .combine)
            }
        }
        .padding(.horizontal, 20).padding(.vertical, 8)
        .modifier(TaleGrow(part: $part))
    }
}

struct TaleSlider: View {
    let name: String
    let low: String
    let high: String
    let at: Double
    var act = false
    @State private var part = 0.0
    var body: some View {
        VStack(alignment: .leading, spacing: 9) {
            Text(name).font(.system(size: 17, weight: .medium))
            GeometryReader { g in
                let x = (g.size.width - 16) * CGFloat(StoryMath.clamp(at) * part)
                ZStack(alignment: .leading) {
                    Rectangle().fill(StoryInk.soft2).frame(height: 5)
                    Rectangle().fill(act ? StoryInk.act : StoryInk.ink).frame(width: x + 8, height: 5)
                    Circle().fill(act ? StoryInk.act : StoryInk.ink).frame(width: 16, height: 16).offset(x: x)
                }
                .frame(height: 16)
            }
            .frame(height: 16)
            HStack { Text(low); Spacer(); Text(high) }.font(.system(size: 15)).monospacedDigit().foregroundStyle(StoryInk.mut)
        }
        .padding(.horizontal, 20).padding(.vertical, 11)
        .modifier(TaleGrow(part: $part))
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("\(name): between \(low) and \(high)")
    }
}

struct TalePick<T: Hashable>: View {
    let all: [T]
    @Binding var on: T
    let name: (T) -> String
    @Namespace private var space
    @Environment(\.accessibilityReduceMotion) private var calm
    var body: some View {
        HStack(spacing: 0) {
            ForEach(all, id: \.self) { x in
                Button {
                    guard x != on else { return }
                    StoryFeel.tick()
                    withAnimation(calm ? nil : .spring(response: 0.32, dampingFraction: 0.86)) { on = x }
                } label: {
                    Text(name(x)).font(.system(size: 16, weight: .medium)).lineLimit(1).minimumScaleFactor(0.8)
                        .foregroundStyle(x == on ? StoryInk.page : StoryInk.ink)
                        .frame(maxWidth: .infinity).frame(height: 44)
                        .background { if x == on { RoundedRectangle(cornerRadius: 9, style: .continuous).fill(StoryInk.ink).matchedGeometryEffect(id: "on", in: space) } }
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .accessibilityAddTraits(x == on ? .isSelected : [])
            }
        }
        .background(RoundedRectangle(cornerRadius: 9, style: .continuous).fill(StoryInk.soft))
        .padding(.horizontal, 20)
    }
}

struct TaleMore: View {
    let text: String
    let go: () -> Void
    @EnvironmentObject private var door: StoryDoor
    var body: some View {
        Button { door.leave(go) } label: {
            HStack {
                Text(text).font(.system(size: 17, weight: .medium))
                Spacer()
                Image(systemName: "arrow.up.right").font(.system(size: 16, weight: .semibold))
            }
            .foregroundStyle(StoryInk.act)
            .padding(.horizontal, 20).frame(height: 62).contentShape(Rectangle())
        }
        .buttonStyle(TalePress())
        .padding(.top, 14)
    }
}

struct StorySkeleton: View {
    @State private var on = false
    @Environment(\.accessibilityReduceMotion) private var calm
    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            ForEach(0..<5, id: \.self) { i in
                VStack(alignment: .leading, spacing: 9) {
                    Rectangle().fill(StoryInk.soft2).frame(width: [210, 262, 180, 240, 200][i], height: 15)
                    Rectangle().fill(StoryInk.soft).frame(width: [120, 90, 150, 110, 130][i], height: 12)
                }
                .padding(.horizontal, 20).frame(height: 66)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .opacity(on ? 0.45 : 1)
        .onAppear { if !calm && !StoryInk.forced { withAnimation(.easeInOut(duration: 0.8).repeatForever(autoreverses: true)) { on = true } } }
        .accessibilityLabel("Loading")
    }
}

struct TaleFinger: UIViewRepresentable {
    var read: (Double?) -> Void
    func makeCoordinator() -> Reader { Reader(read) }
    func makeUIView(context: Context) -> UIView {
        let v = UIView()
        let hold = UILongPressGestureRecognizer(target: context.coordinator, action: #selector(Reader.held)), side = UIPanGestureRecognizer(target: context.coordinator, action: #selector(Reader.held))
        hold.minimumPressDuration = 0.14
        side.delegate = context.coordinator
        side.maximumNumberOfTouches = 1
        v.addGestureRecognizer(hold)
        v.addGestureRecognizer(side)
        return v
    }
    func updateUIView(_ v: UIView, context: Context) { context.coordinator.read = read }

    @MainActor final class Reader: NSObject, UIGestureRecognizerDelegate {
        var read: (Double?) -> Void
        init(_ r: @escaping (Double?) -> Void) { read = r }
        @objc func held(_ g: UIGestureRecognizer) {
            guard let v = g.view, v.bounds.width > 0 else { return }
            switch g.state {
            case .began, .changed: read(StoryMath.clamp(Double(g.location(in: v).x / v.bounds.width)))
            case .ended, .cancelled, .failed: read(nil)
            default: break
            }
        }
        func gestureRecognizerShouldBegin(_ g: UIGestureRecognizer) -> Bool {
            guard let p = g as? UIPanGestureRecognizer else { return true }
            let v = p.velocity(in: p.view)
            return abs(v.x) > abs(v.y)
        }
    }
}
