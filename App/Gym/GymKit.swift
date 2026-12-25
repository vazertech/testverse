import SwiftUI

@MainActor
enum GymLook {
    static var accent: Accent { Look.shared.accent(for: "health") }
    static var acc: Color { accent.color }
    static var light: Color { accent.bright }
    static var tint: Color { accent.color.opacity(0.13) }
    static var page: Color { Skin.v2 ? Skin.page : Color(uiColor: .systemGroupedBackground) }
    static var card: Color { Paper.card }
    static var well: Color { Skin.v2 ? Skin.soft2 : classicWell }
    private static let classicWell = Color(uiColor: UIColor { t in
        t.userInterfaceStyle == .dark ? UIColor(white: 1, alpha: 0.08) : UIColor(red: 0.949, green: 0.949, blue: 0.969, alpha: 1)
    })
    static var rule: Color { Skin.v2 ? Skin.hair : Paper.line }
    static var resting: Color { Skin.v2 ? Skin.mut : classicResting }
    private static let classicResting = Color(.sRGB, red: 0.949, green: 0.639, blue: 0.227)
    static let dark = Color(.sRGB, red: 0.110, green: 0.110, blue: 0.118)
    static let dark2 = Color(.sRGB, red: 0.173, green: 0.173, blue: 0.180)
    static let dark3 = Color(.sRGB, red: 0.227, green: 0.227, blue: 0.235)
    static let dim = Color(.sRGB, red: 0.596, green: 0.596, blue: 0.624)
}

extension View {
    func gymCard(_ pad: CGFloat = 16, radius: CGFloat = 18) -> some View {
        padding(pad)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(RoundedRectangle(cornerRadius: Skin.r(radius), style: .continuous).fill(GymLook.card))
    }
}

struct GymHeading: View {
    let text: String
    var body: some View {
        Text(text).font(.system(size: 22, weight: .semibold)).kerning(-0.3)
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.horizontal, 4).padding(.top, 12)
            .accessibilityAddTraits(.isHeader)
    }
}

struct GymChip: View {
    let text: String
    var on = false
    var off = false
    var dim = false

    var body: some View {
        Text(text).font(.system(size: 16, weight: .medium)).monospacedDigit().lineLimit(1)
            .strikethrough(off)
            .foregroundStyle(on ? Color(uiColor: .systemBackground) : off || dim ? Color.secondary.opacity(off ? 0.6 : 1) : Color.primary)
            .padding(.horizontal, 16).padding(.vertical, 10)
            .background(RoundedRectangle(cornerRadius: Skin.r(10), style: .continuous).fill(on ? Color.primary : GymLook.well))
    }
}

struct GymPill: View {
    let text: String
    var quiet = false
    var body: some View {
        Text(text).font(.system(size: quiet ? 13 : 15, weight: .semibold)).lineLimit(1)
            .foregroundStyle(quiet ? Color.secondary : GymLook.acc)
            .padding(.horizontal, quiet ? 10 : 14).padding(.vertical, quiet ? 5 : 7)
            .background(Pill().fill(quiet ? GymLook.well : GymLook.tint))
    }
}

struct GymThumb: View {
    let lib: String
    var size: CGFloat = 52
    var moving = false

    var body: some View {
        let photo = GymPhoto.has(GymLibrary.art(lib))
        ExercisePicture(lib: lib, moving: moving)
            .padding(photo ? 0 : 4)
            .frame(width: size, height: size)
            .background(RoundedRectangle(cornerRadius: size * 0.26, style: .continuous).fill(photo ? GymLook.dark : Color.white))
            .overlay(RoundedRectangle(cornerRadius: size * 0.26, style: .continuous).fill(Color.black.opacity(photo ? 0 : 0.03)))
            .clipShape(RoundedRectangle(cornerRadius: size * 0.26, style: .continuous))
    }
}

struct GymBodyThumb: View {
    let muscles: [String]
    var size: CGFloat = 34

    var body: some View {
        let paint = Dictionary(muscles.map { ($0, GymLook.acc) }, uniquingKeysWith: { a, _ in a })
        MuscleBody(side: MuscleBody.side(for: muscles), paint: paint, crop: MuscleBody.crop(for: muscles))
            .padding(size * 0.05)
            .frame(width: size, height: size)
            .background(Circle().fill(GymLook.well))
            .clipShape(Circle())
    }
}

struct GymStartBar: View {
    var title = "Start a new session"
    var height: CGFloat = 58
    var off = false
    let action: () -> Void

    var body: some View {
        let a = GymLook.accent
        Button {
            Haptic.bump()
            action()
        } label: {
            HStack(spacing: 12) {
                Image(systemName: "timer").font(.system(size: 20, weight: .semibold))
                Text(title).font(.system(size: 18, weight: .semibold)).lineLimit(1)
                Spacer(minLength: 6)
                Image(systemName: "arrow.right").font(.system(size: 21, weight: .semibold))
                    .foregroundStyle(Skin.v2 ? Color.white : Color.black.opacity(0.78))
                    .frame(width: height, height: height)
                    .background { if Skin.v2 { Skin.second } else { Color.white.overlay(a.bright.opacity(0.78)) } }
            }
            .padding(.leading, 18)
            .foregroundStyle(Color.white)
            .frame(height: height)
            .background {
                if Skin.v2 {
                    Skin.red
                } else {
                    LinearGradient(colors: [a.deep, a.deep], startPoint: .leading, endPoint: .trailing)
                        .overlay(LinearGradient(colors: [.clear, Color.black.opacity(0.34)], startPoint: .leading, endPoint: .trailing))
                }
            }
            .clipShape(RoundedRectangle(cornerRadius: Skin.r(16), style: .continuous))
            .opacity(off ? 0.45 : 1)
        }
        .buttonStyle(ToolPress())
        .accessibilityLabel(title)
    }
}

struct GymFlow: Layout {
    var spacing: CGFloat = 8

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        let width = proposal.width ?? .infinity
        var x: CGFloat = 0, y: CGFloat = 0, row: CGFloat = 0, widest: CGFloat = 0
        for v in subviews {
            let s = v.sizeThatFits(.unspecified)
            if x > 0 && x + s.width > width {
                y += row + spacing
                x = 0
                row = 0
            }
            x += s.width + spacing
            row = max(row, s.height)
            widest = max(widest, x - spacing)
        }
        return CGSize(width: proposal.width ?? widest, height: y + row)
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        var x = bounds.minX, y = bounds.minY, row: CGFloat = 0
        for v in subviews {
            let s = v.sizeThatFits(.unspecified)
            if x > bounds.minX && x + s.width > bounds.maxX {
                y += row + spacing
                x = bounds.minX
                row = 0
            }
            v.place(at: CGPoint(x: x, y: y), proposal: ProposedViewSize(s))
            x += s.width + spacing
            row = max(row, s.height)
        }
    }
}

struct GymBar: View {
    let value: Double
    var fill: Color?
    var height: CGFloat = 6

    var body: some View {
        GeometryReader { g in
            ZStack(alignment: .leading) {
                Pill().fill(GymLook.well)
                Pill().fill(fill ?? GymLook.acc)
                    .frame(width: max(value > 0 ? height : 0, g.size.width * CGFloat(min(1, max(0, value)))))
            }
        }
        .frame(height: height)
        .accessibilityHidden(true)
    }
}

@MainActor
enum GymText {
    static let day: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "EEE d MMM"
        return f
    }()

    static func kg(_ v: Double) -> String {
        if v == v.rounded() { return String(Int(v)) }
        let half = (v * 2) == (v * 2).rounded()
        return String(format: half ? "%.1f" : "%.2f", v)
    }

    static func tags(_ l: GymLift, last s: GymSet? = nil) -> String {
        var t: [String] = [l.muscleName, l.gear]
        if l.kind == "compound" && last(s) == nil { t.append("Compound") }
        if let x = last(s) { t.append("last " + x) }
        return t.joined(separator: " · ")
    }

    static func clock(_ s: TimeInterval) -> String {
        let t = max(0, Int(s.rounded()))
        return t >= 3600 ? String(format: "%d:%02d:%02d", t / 3600, t / 60 % 60, t % 60) : String(format: "%d:%02d", t / 60, t % 60)
    }

    static func last(_ s: GymSet?) -> String? {
        guard let s else { return nil }
        return s.kg > 0 ? "\(kg(s.kg)) kg × \(s.reps)" : "\(s.reps) reps"
    }

    static func sums(_ s: GymSession) -> String {
        let ex = s.exercises.filter { $0.doneSets > 0 }.count
        var t = "\(ex) exercise\(ex == 1 ? "" : "s") · \(s.doneSets) set\(s.doneSets == 1 ? "" : "s")"
        if s.volume > 0 { t += " · " + GymBook.load(s.volume) }
        return t
    }

    static func muscles(_ s: GymSession) -> [String] {
        let parts = s.trained.isEmpty ? s.parts : s.trained
        return parts.compactMap { p in GymStart.known.first(where: { $0.id == p })?.muscles }.flatMap { $0 }
    }
}
