import SwiftUI
import UIKit

@MainActor
final class RichText: ObservableObject {
    enum Mark: Hashable { case bold, italic, underline, list }

    weak var view: UITextView?
    @Published private(set) var text = NSAttributedString()
    @Published private(set) var on: Set<Mark> = []

    static let size: CGFloat = 16
    static var font: UIFont { UIFont.systemFont(ofSize: size) }
    static var base: [NSAttributedString.Key: Any] { [.font: font, .foregroundColor: UIColor.label] }
    static var boldBase: [NSAttributedString.Key: Any] { [.font: flip(font, .traitBold, on: true), .foregroundColor: UIColor.label] }

    var isEmpty: Bool { text.string.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty }

    func set(_ s: NSAttributedString) {
        text = NSAttributedString(attributedString: s)
        guard let v = view else { return }
        v.attributedText = text
        v.typingAttributes = Self.base
        v.selectedRange = NSRange(location: text.length, length: 0)
        refresh()
    }

    func changed(_ v: UITextView) {
        text = NSAttributedString(attributedString: v.attributedText)
        refresh()
    }

    func toggle(_ t: UIFontDescriptor.SymbolicTraits) {
        guard let v = view else { return }
        let r = v.selectedRange
        if r.length == 0 {
            var a = v.typingAttributes
            let f = (a[.font] as? UIFont) ?? Self.font
            a[.font] = Self.flip(f, t, on: !f.fontDescriptor.symbolicTraits.contains(t))
            v.typingAttributes = a
            refresh()
            return
        }
        let m = NSMutableAttributedString(attributedString: v.attributedText)
        var all = true
        m.enumerateAttribute(.font, in: r) { val, _, _ in
            if !((val as? UIFont)?.fontDescriptor.symbolicTraits.contains(t) ?? false) { all = false }
        }
        m.enumerateAttribute(.font, in: r) { val, sub, _ in
            m.addAttribute(.font, value: Self.flip((val as? UIFont) ?? Self.font, t, on: !all), range: sub)
        }
        put(m, select: r)
    }

    func underline() {
        guard let v = view else { return }
        let r = v.selectedRange
        if r.length == 0 {
            var a = v.typingAttributes
            let u = ((a[.underlineStyle] as? Int) ?? 0) != 0
            a[.underlineStyle] = u ? 0 : NSUnderlineStyle.single.rawValue
            v.typingAttributes = a
            refresh()
            return
        }
        let m = NSMutableAttributedString(attributedString: v.attributedText)
        var all = true
        m.enumerateAttribute(.underlineStyle, in: r) { val, _, _ in if ((val as? Int) ?? 0) == 0 { all = false } }
        if all { m.removeAttribute(.underlineStyle, range: r) } else { m.addAttribute(.underlineStyle, value: NSUnderlineStyle.single.rawValue, range: r) }
        put(m, select: r)
    }

    func bullets() {
        guard let v = view else { return }
        let s = v.attributedText.string as NSString
        let r = v.selectedRange
        let lines = s.lineRange(for: r)
        var paras: [NSRange] = []
        s.enumerateSubstrings(in: lines, options: [.byParagraphs, .substringNotRequired]) { _, sub, _, _ in paras.append(sub) }
        if paras.isEmpty { paras = [NSRange(location: lines.location, length: 0)] }
        let all = paras.allSatisfy { s.substring(with: $0).hasPrefix("• ") }
        let m = NSMutableAttributedString(attributedString: v.attributedText)
        var shift = 0
        for p in paras {
            let at = p.location + shift
            if all {
                m.deleteCharacters(in: NSRange(location: at, length: 2))
                shift -= 2
            } else if !s.substring(with: p).hasPrefix("• ") {
                m.insert(NSAttributedString(string: "• ", attributes: Self.base), at: at)
                shift += 2
            }
        }
        let sel = r.length == 0
            ? NSRange(location: max(lines.location, min(m.length, r.location + shift)), length: 0)
            : NSRange(location: lines.location, length: max(0, min(m.length - lines.location, lines.length + shift)))
        put(m, select: sel)
    }

    func newLine(at r: NSRange) -> Bool {
        guard let v = view, r.length == 0 else { return true }
        let s = v.attributedText.string as NSString
        let para = s.paragraphRange(for: NSRange(location: r.location, length: 0))
        let line = s.substring(with: para).trimmingCharacters(in: .newlines)
        guard line.hasPrefix("•") else { return true }
        if line.trimmingCharacters(in: .whitespaces) == "•" {
            v.textStorage.replaceCharacters(in: NSRange(location: para.location, length: min(2, para.length)), with: "")
            v.selectedRange = NSRange(location: para.location, length: 0)
        } else {
            v.textStorage.replaceCharacters(in: r, with: NSAttributedString(string: "\n• ", attributes: v.typingAttributes))
            v.selectedRange = NSRange(location: r.location + 3, length: 0)
        }
        changed(v)
        return false
    }

    private func put(_ m: NSAttributedString, select r: NSRange) {
        guard let v = view else { return }
        let keep = v.typingAttributes
        v.attributedText = m
        v.selectedRange = NSRange(location: min(r.location, m.length), length: min(r.length, max(0, m.length - r.location)))
        v.typingAttributes = keep
        changed(v)
    }

    func refresh() {
        guard let v = view else {
            on = []
            return
        }
        let r = v.selectedRange
        var a: [NSAttributedString.Key: Any] = v.typingAttributes
        if r.length > 0, r.location < v.attributedText.length { a = v.attributedText.attributes(at: r.location, effectiveRange: nil) }
        let tr = (a[.font] as? UIFont)?.fontDescriptor.symbolicTraits ?? []
        var o: Set<Mark> = []
        if tr.contains(.traitBold) { o.insert(.bold) }
        if tr.contains(.traitItalic) { o.insert(.italic) }
        if ((a[.underlineStyle] as? Int) ?? 0) != 0 { o.insert(.underline) }
        let s = v.attributedText.string as NSString
        if s.length > 0 || r.location > 0 {
            let p = s.paragraphRange(for: NSRange(location: min(r.location, s.length), length: 0))
            if s.substring(with: p).hasPrefix("• ") { o.insert(.list) }
        }
        if o != on { on = o }
    }

    static func flip(_ f: UIFont, _ t: UIFontDescriptor.SymbolicTraits, on: Bool) -> UIFont {
        var tr = f.fontDescriptor.symbolicTraits
        if on { tr.insert(t) } else { tr.remove(t) }
        guard let d = f.fontDescriptor.withSymbolicTraits(tr) else { return f }
        return UIFont(descriptor: d, size: f.pointSize)
    }

    static func html(_ a: NSAttributedString) -> String {
        let ns = a.string as NSString
        var out = ""
        var list = false
        ns.enumerateSubstrings(in: NSRange(location: 0, length: ns.length), options: [.byParagraphs, .substringNotRequired]) { _, r, _, _ in
            let line = a.attributedSubstring(from: r)
            let dot = line.string.hasPrefix("• ")
            let inner = runs(dot ? line.attributedSubstring(from: NSRange(location: 2, length: line.length - 2)) : line)
            if dot {
                if !list { out += "<ul>" }
                list = true
                out += "<li>" + inner + "</li>"
            } else {
                if list { out += "</ul>" }
                list = false
                out += "<div>" + (inner.isEmpty ? "<br>" : inner) + "</div>"
            }
        }
        if list { out += "</ul>" }
        return "<div dir=\"auto\">" + out + "</div>"
    }

    private static func runs(_ a: NSAttributedString) -> String {
        var s = ""
        a.enumerateAttributes(in: NSRange(location: 0, length: a.length)) { at, r, _ in
            var t = MailPage.escape((a.string as NSString).substring(with: r))
            let tr = (at[.font] as? UIFont)?.fontDescriptor.symbolicTraits ?? []
            if ((at[.underlineStyle] as? Int) ?? 0) != 0 { t = "<u>" + t + "</u>" }
            if tr.contains(.traitItalic) { t = "<i>" + t + "</i>" }
            if tr.contains(.traitBold) { t = "<b>" + t + "</b>" }
            s += t
        }
        return s
    }

    static func markdown(_ a: NSAttributedString) -> String {
        var s = ""
        a.enumerateAttributes(in: NSRange(location: 0, length: a.length)) { at, r, _ in
            let t = (a.string as NSString).substring(with: r)
            let bold = ((at[.font] as? UIFont)?.fontDescriptor.symbolicTraits ?? []).contains(.traitBold)
            if bold, !t.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty, !t.contains("\n") { s += "**" + t + "**" } else { s += t }
        }
        return s.components(separatedBy: "\n")
            .map { (l: String) -> String in l.hasPrefix("• ") ? "- " + String(l.dropFirst(2)) : l }
            .joined(separator: "\n")
    }

    static func fromMarkdown(_ md: String) -> NSAttributedString {
        let out = NSMutableAttributedString()
        let lines = md.replacingOccurrences(of: "\r\n", with: "\n").trimmingCharacters(in: .whitespacesAndNewlines)
            .components(separatedBy: "\n")
        for (i, raw) in lines.enumerated() {
            var line = raw
            var allBold = false
            let lead = raw.drop(while: { $0 == " " })
            if lead.hasPrefix("- ") || lead.hasPrefix("* ") || lead.hasPrefix("• ") {
                line = "• " + String(lead.dropFirst(2))
            } else if lead.hasPrefix("#") {
                let hashes = lead.prefix(while: { $0 == "#" })
                let rest = lead.dropFirst(hashes.count)
                if hashes.count <= 6, rest.hasPrefix(" ") {
                    line = String(rest.dropFirst())
                    allBold = true
                }
            }
            let parts = line.components(separatedBy: "**")
            if parts.count % 2 == 0 {
                out.append(NSAttributedString(string: line, attributes: allBold ? boldBase : base))
            } else {
                for (k, p) in parts.enumerated() where !p.isEmpty {
                    out.append(NSAttributedString(string: p, attributes: allBold || k % 2 == 1 ? boldBase : base))
                }
            }
            if i < lines.count - 1 { out.append(NSAttributedString(string: "\n", attributes: base)) }
        }
        return out
    }
}

struct RichTextField: UIViewRepresentable {
    @ObservedObject var rich: RichText
    let placeholder: String

    func makeCoordinator() -> Coordinator { Coordinator(rich) }

    func makeUIView(context: Context) -> UITextView {
        let v = UITextView()
        v.overrideUserInterfaceStyle = .light
        v.backgroundColor = .clear
        v.font = RichText.font
        v.textColor = .label
        v.allowsEditingTextAttributes = true
        v.attributedText = rich.text
        v.typingAttributes = RichText.base
        v.textContainerInset = UIEdgeInsets(top: 6, left: 0, bottom: 6, right: 0)
        v.textContainer.lineFragmentPadding = 0
        v.keyboardDismissMode = .interactive
        v.delegate = context.coordinator
        let p = UILabel()
        p.tag = 77
        p.text = placeholder
        p.font = RichText.font
        p.textColor = .placeholderText
        p.numberOfLines = 0
        p.translatesAutoresizingMaskIntoConstraints = false
        p.isHidden = rich.text.length > 0
        v.addSubview(p)
        NSLayoutConstraint.activate([
            p.topAnchor.constraint(equalTo: v.contentLayoutGuide.topAnchor, constant: 6),
            p.leadingAnchor.constraint(equalTo: v.frameLayoutGuide.leadingAnchor),
            p.trailingAnchor.constraint(equalTo: v.frameLayoutGuide.trailingAnchor)
        ])
        rich.view = v
        v.selectedRange = NSRange(location: rich.text.length, length: 0)
        Task { @MainActor in
            v.becomeFirstResponder()
            rich.refresh()
        }
        return v
    }

    func updateUIView(_ v: UITextView, context: Context) {
        if rich.view !== v { rich.view = v }
        guard let p = v.viewWithTag(77) as? UILabel else { return }
        if p.text != placeholder { p.text = placeholder }
        p.isHidden = rich.text.length > 0
    }

    @MainActor
    final class Coordinator: NSObject, UITextViewDelegate {
        let rich: RichText
        init(_ r: RichText) { rich = r }

        func textViewDidChange(_ v: UITextView) { rich.changed(v) }
        func textViewDidChangeSelection(_ v: UITextView) { rich.refresh() }
        func textView(_ v: UITextView, shouldChangeTextIn r: NSRange, replacementText t: String) -> Bool {
            t == "\n" ? rich.newLine(at: r) : true
        }
    }
}
