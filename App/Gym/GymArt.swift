import SwiftUI

struct SVGShape {
    let path: Path
    let fill: Color
    let opacity: Double
    var white = false
}

struct SVGDoc {
    let size: CGSize
    let shift: CGPoint
    let shapes: [SVGShape]
}

@MainActor
enum SVGArt {
    private static var kept: [String: SVGDoc] = [:]

    static func doc(_ rel: String) -> SVGDoc? {
        if let d = kept[rel] { return d }
        guard let got = Bundled.file("site/gym/" + rel) else { return nil }
        let r = SVGReader()
        let p = XMLParser(data: got.0)
        p.delegate = r
        guard p.parse() || !r.shapes.isEmpty else { return nil }
        let d = SVGDoc(size: r.size, shift: r.shift ?? .zero, shapes: r.shapes)
        kept[rel] = d
        return d
    }

    nonisolated static func draw(_ d: SVGDoc, in ctx: GraphicsContext, rect: CGRect, by: CGPoint = .zero, tint: Color? = nil,
                                 ink: Color? = nil, paper: Color? = nil) {
        guard d.size.width > 0, d.size.height > 0 else { return }
        let s = min(rect.width / d.size.width, rect.height / d.size.height)
        var c = ctx
        c.translateBy(x: rect.midX - d.size.width * s / 2, y: rect.midY - d.size.height * s / 2)
        c.scaleBy(x: s, y: s)
        c.translateBy(x: by.x, y: by.y)
        for sh in d.shapes {
            if let ink {
                if sh.white {
                    if let paper { c.fill(sh.path, with: .color(paper.opacity(sh.opacity))) }
                } else {
                    c.fill(sh.path, with: .color(ink.opacity(sh.opacity)))
                }
                continue
            }
            c.fill(sh.path, with: .color((tint ?? sh.fill).opacity(sh.opacity)))
        }
    }
}

struct SVGPicture: View {
    let file: String
    var tint: Color?
    var ink: Color?
    var paper: Color?

    var body: some View {
        let d = SVGArt.doc(file)
        Canvas { ctx, size in
            guard let d else { return }
            SVGArt.draw(d, in: ctx, rect: CGRect(origin: .zero, size: size), tint: tint, ink: ink, paper: paper)
        }
        .accessibilityHidden(true)
    }
}

struct ExercisePicture: View {
    let lib: String
    var moving = true
    var ink: Color?
    var paper: Color?
    var fill = false
    @State private var tense = false

    private var art: String { GymLibrary.art(lib) }

    @MainActor @ViewBuilder private func pose(_ p: String) -> some View {
        if GymPhoto.has(art), let i = GymPhoto.image(art + "-" + p) {
            Image(uiImage: i).resizable().scaledToFit().accessibilityHidden(true)
        } else {
            SVGPicture(file: art + "-" + p + ".svg", ink: ink, paper: paper)
        }
    }

    var body: some View {
        filled
    }

    @MainActor @ViewBuilder private var filled: some View {
        if fill, GymPhoto.has(art), let b = GymPhoto.box(art) {
            GeometryReader { g in
                let w: CGFloat = b.width * 1.1, h: CGFloat = b.height * 1.08
                let side: CGFloat = min(g.size.width * 1.6, min(g.size.width / w, g.size.height / h))
                poses
                    .frame(width: side, height: side)
                    .position(x: g.size.width / 2 + (0.5 - b.midX) * side, y: g.size.height / 2 + (0.5 - b.midY) * side)
            }
            .clipped()
        } else {
            poses
        }
    }

    @ViewBuilder private var poses: some View {
        if moving {
            ZStack {
                pose("relaxation").opacity(tense ? 0 : 1)
                pose("tension").opacity(tense ? 1 : 0)
            }
            .task(id: lib) {
                tense = false
                while !Task.isCancelled {
                    try? await Task.sleep(nanoseconds: 1_000_000_000)
                    if Task.isCancelled { break }
                    withAnimation(.easeInOut(duration: 0.42)) { tense.toggle() }
                }
            }
        } else {
            pose("relaxation")
        }
    }
}

@MainActor
enum GymPhoto {
    private static var cache: [String: UIImage] = [:]

    static func image(_ name: String) -> UIImage? {
        if let i = cache[name] { return i }
        guard let d = Bundled.file("ios/gym3d/\(name).webp")?.0, let i = UIImage(data: d) else { return nil }
        cache[name] = i
        return i
    }

    static func has(_ lib: String) -> Bool { image(lib + "-relaxation") != nil && image(lib + "-tension") != nil }

    private static var boxes: [String: [Double]]?

    static func box(_ lib: String) -> CGRect? {
        if boxes == nil {
            boxes = Bundled.file("ios/gym3d/boxes.json").flatMap { try? JSONDecoder().decode([String: [Double]].self, from: $0.0) } ?? [:]
        }
        guard let b = boxes?[lib], b.count == 4, b[2] > b[0], b[3] > b[1] else { return nil }
        return CGRect(x: b[0], y: b[1], width: b[2] - b[0], height: b[3] - b[1])
    }
}

struct MuscleBody: View {
    enum Crop { case whole, upper, lower }

    let side: String
    let paint: [String: Color]
    var crop = Crop.whole
    var ink: Color?
    var paper: Color?

    static func crop(for muscles: [String]) -> Crop {
        let legs: Set<String> = ["quads", "hamstrings", "glutes", "calves"]
        return !muscles.isEmpty && muscles.allSatisfy { legs.contains($0) } ? .lower : .upper
    }

    static func side(for muscles: [String]) -> String {
        muscles.filter { MuscleMap.back.contains($0) }.count > muscles.filter { MuscleMap.front.contains($0) }.count ? "back" : "front"
    }

    var body: some View {
        let fig = SVGArt.doc("muscles/\(side).svg")
        let set = side == "back" ? MuscleMap.back : MuscleMap.front
        let lit = paint.filter { set.contains($0.key) }.sorted { $0.key < $1.key }
            .compactMap { m in SVGArt.doc("muscles/\(m.key).svg").map { ($0, m.value) } }
        let part: CGRect = {
            switch crop {
            case .whole: return CGRect(x: 0, y: 0, width: 1, height: 1)
            case .upper: return CGRect(x: 0.14, y: 0.02, width: 0.72, height: 0.41)
            case .lower: return CGRect(x: 0.175, y: 0.41, width: 0.65, height: 0.41)
            }
        }()
        Canvas { ctx, size in
            guard let fig, fig.size.width > 0, fig.size.height > 0 else { return }
            let s = min(size.width / (fig.size.width * part.width), size.height / (fig.size.height * part.height))
            let full = CGSize(width: fig.size.width * s, height: fig.size.height * s)
            let rect = CGRect(x: size.width / 2 - part.midX * full.width, y: size.height / 2 - part.midY * full.height,
                              width: full.width, height: full.height)
            SVGArt.draw(fig, in: ctx, rect: rect, ink: ink, paper: paper)
            for (o, colour) in lit {
                let by = CGPoint(x: fig.shift.x - o.shift.x, y: fig.shift.y - o.shift.y)
                SVGArt.draw(SVGDoc(size: fig.size, shift: fig.shift, shapes: o.shapes), in: ctx, rect: rect, by: by, tint: colour)
            }
        }
        .clipped()
        .accessibilityHidden(true)
    }
}

struct MuscleMap: View {
    let muscles: [String]
    var tint: Color?
    var dim = false

    static let front: Set<String> = ["chest", "shoulders", "biceps", "abs", "obliques", "quads"]
    static let back: Set<String> = ["triceps", "lats", "traps", "hamstrings", "glutes", "calves"]

    var body: some View {
        let f = muscles.filter { Self.front.contains($0) }, b = muscles.filter { Self.back.contains($0) }
        let side = b.count > f.count ? "back" : "front"
        let fig = SVGArt.doc("muscles/\(side).svg")
        let lit = (side == "back" ? b : f).compactMap { SVGArt.doc("muscles/\($0).svg") }
        let paint = tint ?? Look.shared.accent.color
        Canvas { ctx, size in
            guard let fig else { return }
            let rect = CGRect(origin: .zero, size: size)
            SVGArt.draw(fig, in: ctx, rect: rect)
            for o in lit {
                let by = CGPoint(x: fig.shift.x - o.shift.x, y: fig.shift.y - o.shift.y)
                let fit = SVGDoc(size: fig.size, shift: fig.shift, shapes: o.shapes)
                SVGArt.draw(fit, in: ctx, rect: rect, by: by, tint: paint)
            }
        }
        .opacity(dim ? 0.4 : 1)
        .accessibilityHidden(true)
    }
}

final class SVGReader: NSObject, XMLParserDelegate {
    var size = CGSize(width: 100, height: 100)
    var shift: CGPoint?
    var shapes: [SVGShape] = []
    private var stack: [(fill: String?, opacity: Double, move: CGPoint)] = [(nil, 1, .zero)]

    func parser(_ parser: XMLParser, didStartElement name: String, namespaceURI: String?, qualifiedName: String?,
                attributes a: [String: String] = [:]) {
        let top = stack.last ?? (nil, 1, .zero)
        switch name {
        case "svg":
            if let vb = a["viewBox"] {
                let n = vb.split(whereSeparator: { $0 == " " || $0 == "," }).compactMap { Double($0) }
                if n.count == 4 { size = CGSize(width: n[2], height: n[3]) }
            } else if let w = a["width"].flatMap(Self.number), let h = a["height"].flatMap(Self.number) {
                size = CGSize(width: w, height: h)
            }
        case "g":
            let mv = Self.translate(a["transform"])
            if shift == nil, a["transform"] != nil { shift = mv }
            stack.append((a["fill"] ?? top.fill, top.opacity * Self.op(a), CGPoint(x: top.move.x + mv.x, y: top.move.y + mv.y)))
        case "path":
            let fill = a["fill"] ?? top.fill ?? "#000"
            guard fill != "none", let d = a["d"], let color = Self.color(fill) else { return }
            let mv = Self.translate(a["transform"])
            var p = SVGPathData.path(d)
            let dx = top.move.x + mv.x, dy = top.move.y + mv.y
            if dx != 0 || dy != 0 { p = p.applying(CGAffineTransform(translationX: dx, y: dy)) }
            let w = ["#fff", "#ffffff", "white"].contains(fill.trimmingCharacters(in: .whitespaces).lowercased())
            shapes.append(SVGShape(path: p, fill: color, opacity: top.opacity * Self.op(a), white: w))
        default:
            break
        }
    }

    func parser(_ parser: XMLParser, didEndElement name: String, namespaceURI: String?, qualifiedName: String?) {
        if name == "g", stack.count > 1 { stack.removeLast() }
    }

    private static func number(_ s: String) -> Double? {
        Double(s.trimmingCharacters(in: CharacterSet(charactersIn: "0123456789.-+eE").inverted))
    }

    private static func op(_ a: [String: String]) -> Double {
        (a["opacity"].flatMap(Double.init) ?? 1) * (a["fill-opacity"].flatMap(Double.init) ?? 1)
    }

    static func translate(_ t: String?) -> CGPoint {
        guard let t, let lp = t.firstIndex(of: "("), t.hasPrefix("translate"), let rp = t.firstIndex(of: ")"), lp < rp else { return .zero }
        let n = t[t.index(after: lp)..<rp].split(whereSeparator: { $0 == " " || $0 == "," }).compactMap { Double($0) }
        return CGPoint(x: n.first ?? 0, y: n.count > 1 ? n[1] : 0)
    }

    static func color(_ s: String) -> Color? {
        let t = s.trimmingCharacters(in: .whitespaces).lowercased()
        if t == "white" { return .white }
        if t == "black" { return .black }
        guard t.hasPrefix("#") else { return nil }
        var h = String(t.dropFirst())
        if h.count == 3 { h = h.map { "\($0)\($0)" }.joined() }
        guard h.count == 6, let v = UInt32(h, radix: 16) else { return nil }
        return Color(.sRGB, red: Double((v >> 16) & 0xFF) / 255, green: Double((v >> 8) & 0xFF) / 255,
                     blue: Double(v & 0xFF) / 255)
    }
}

enum SVGPathData {
    static func path(_ d: String) -> Path {
        var p = Path()
        let b = Array(d.utf8)
        var i = 0
        var cmd: UInt8 = 0
        var cur = CGPoint.zero, start = CGPoint.zero
        var lastC: CGPoint?, lastQ: CGPoint?

        func skip() { while i < b.count, b[i] == 32 || b[i] == 44 || b[i] == 10 || b[i] == 13 || b[i] == 9 { i += 1 } }
        func isNum(_ c: UInt8) -> Bool { (c >= 48 && c <= 57) || c == 45 || c == 43 || c == 46 }
        func num() -> CGFloat? {
            skip()
            guard i < b.count, isNum(b[i]) else { return nil }
            let s = i
            if b[i] == 45 || b[i] == 43 { i += 1 }
            var dot = false
            while i < b.count {
                let c = b[i]
                if c >= 48 && c <= 57 { i += 1 }
                else if c == 46 && !dot { dot = true; i += 1 }
                else if c == 101 || c == 69 {
                    i += 1
                    if i < b.count, b[i] == 45 || b[i] == 43 { i += 1 }
                } else { break }
            }
            return Double(String(decoding: b[s..<i], as: UTF8.self)).map { CGFloat($0) }
        }
        func flag() -> Bool? {
            skip()
            guard i < b.count, b[i] == 48 || b[i] == 49 else { return nil }
            defer { i += 1 }
            return b[i] == 49
        }

        while true {
            skip()
            guard i < b.count else { break }
            let c = b[i]
            if (c >= 65 && c <= 90) || (c >= 97 && c <= 122), c != 101, c != 69 { cmd = c; i += 1 }
            else if cmd == 0 { i += 1; continue }
            let rel = cmd >= 97
            let up = rel ? cmd - 32 : cmd
            let o = rel ? cur : .zero
            switch up {
            case 77:
                guard let x = num(), let y = num() else { cmd = 0; continue }
                cur = CGPoint(x: o.x + x, y: o.y + y); start = cur
                p.move(to: cur)
                cmd = rel ? 108 : 76
                lastC = nil; lastQ = nil
            case 76:
                guard let x = num(), let y = num() else { cmd = 0; continue }
                cur = CGPoint(x: o.x + x, y: o.y + y); p.addLine(to: cur); lastC = nil; lastQ = nil
            case 72:
                guard let x = num() else { cmd = 0; continue }
                cur = CGPoint(x: (rel ? cur.x : 0) + x, y: cur.y); p.addLine(to: cur); lastC = nil; lastQ = nil
            case 86:
                guard let y = num() else { cmd = 0; continue }
                cur = CGPoint(x: cur.x, y: (rel ? cur.y : 0) + y); p.addLine(to: cur); lastC = nil; lastQ = nil
            case 67:
                guard let x1 = num(), let y1 = num(), let x2 = num(), let y2 = num(), let x = num(), let y = num() else { cmd = 0; continue }
                let c2 = CGPoint(x: o.x + x2, y: o.y + y2)
                cur = CGPoint(x: o.x + x, y: o.y + y)
                p.addCurve(to: cur, control1: CGPoint(x: o.x + x1, y: o.y + y1), control2: c2)
                lastC = c2; lastQ = nil
            case 83:
                guard let x2 = num(), let y2 = num(), let x = num(), let y = num() else { cmd = 0; continue }
                let c1 = lastC.map { CGPoint(x: 2 * cur.x - $0.x, y: 2 * cur.y - $0.y) } ?? cur
                let c2 = CGPoint(x: o.x + x2, y: o.y + y2)
                cur = CGPoint(x: o.x + x, y: o.y + y)
                p.addCurve(to: cur, control1: c1, control2: c2)
                lastC = c2; lastQ = nil
            case 81:
                guard let x1 = num(), let y1 = num(), let x = num(), let y = num() else { cmd = 0; continue }
                let q = CGPoint(x: o.x + x1, y: o.y + y1)
                cur = CGPoint(x: o.x + x, y: o.y + y)
                p.addQuadCurve(to: cur, control: q)
                lastQ = q; lastC = nil
            case 84:
                guard let x = num(), let y = num() else { cmd = 0; continue }
                let q = lastQ.map { CGPoint(x: 2 * cur.x - $0.x, y: 2 * cur.y - $0.y) } ?? cur
                cur = CGPoint(x: o.x + x, y: o.y + y)
                p.addQuadCurve(to: cur, control: q)
                lastQ = q; lastC = nil
            case 65:
                guard let rx = num(), let ry = num(), let rot = num(), let large = flag(), let sweep = flag(),
                      let x = num(), let y = num() else { cmd = 0; continue }
                let to = CGPoint(x: o.x + x, y: o.y + y)
                arc(&p, from: cur, rx: rx, ry: ry, degrees: rot, large: large, sweep: sweep, to: to)
                cur = to; lastC = nil; lastQ = nil
            case 90:
                p.closeSubpath(); cur = start; lastC = nil; lastQ = nil
                cmd = 0
            default:
                cmd = 0
            }
        }
        return p
    }

    static func arc(_ p: inout Path, from p0: CGPoint, rx rx0: CGFloat, ry ry0: CGFloat, degrees: CGFloat, large: Bool,
                    sweep: Bool, to p1: CGPoint) {
        if p0 == p1 { return }
        var rx = abs(rx0), ry = abs(ry0)
        if rx == 0 || ry == 0 { p.addLine(to: p1); return }
        let phi = degrees * .pi / 180, cs = cos(phi), sn = sin(phi)
        let dx = (p0.x - p1.x) / 2, dy = (p0.y - p1.y) / 2
        let x1 = cs * dx + sn * dy, y1 = -sn * dx + cs * dy
        let lam = (x1 * x1) / (rx * rx) + (y1 * y1) / (ry * ry)
        if lam > 1 { let r = sqrt(lam); rx *= r; ry *= r }
        let num = rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1
        let den = rx * rx * y1 * y1 + ry * ry * x1 * x1
        var co = den == 0 ? 0 : sqrt(max(0, num / den))
        if large == sweep { co = -co }
        let cx1 = co * rx * y1 / ry, cy1 = -co * ry * x1 / rx
        let cx = cs * cx1 - sn * cy1 + (p0.x + p1.x) / 2
        let cy = sn * cx1 + cs * cy1 + (p0.y + p1.y) / 2
        func ang(_ ux: CGFloat, _ uy: CGFloat, _ vx: CGFloat, _ vy: CGFloat) -> CGFloat {
            atan2(ux * vy - uy * vx, ux * vx + uy * vy)
        }
        let t1 = ang(1, 0, (x1 - cx1) / rx, (y1 - cy1) / ry)
        var dt = ang((x1 - cx1) / rx, (y1 - cy1) / ry, (-x1 - cx1) / rx, (-y1 - cy1) / ry)
        if !sweep && dt > 0 { dt -= 2 * .pi } else if sweep && dt < 0 { dt += 2 * .pi }
        let n = max(1, Int(ceil(abs(dt) / (.pi / 2) - 0.001)))
        let step = dt / CGFloat(n)
        let k = 4.0 / 3.0 * tan(step / 4)
        func map(_ ux: CGFloat, _ uy: CGFloat) -> CGPoint {
            let X = rx * ux, Y = ry * uy
            return CGPoint(x: cs * X - sn * Y + cx, y: sn * X + cs * Y + cy)
        }
        var t = t1
        for _ in 0..<n {
            let t2 = t + step
            let c1 = map(cos(t) - k * sin(t), sin(t) + k * cos(t))
            let c2 = map(cos(t2) + k * sin(t2), sin(t2) - k * cos(t2))
            p.addCurve(to: map(cos(t2), sin(t2)), control1: c1, control2: c2)
            t = t2
        }
    }
}
