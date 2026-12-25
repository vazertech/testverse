import SwiftUI
import UIKit
import UniformTypeIdentifiers
import WebKit

struct MailPicture: Sendable {
    let mime: String
    let data: Data
}

enum MailPage {
    private static let cidRE = try? NSRegularExpression(pattern: #"(?i)cid:([^"'\s>)]+)"#)

    static func referenced(_ mail: GmailMail) -> Set<String> {
        guard !mail.html.isEmpty, let re = cidRE else { return [] }
        let s = mail.html
        var out = Set<String>()
        for m in re.matches(in: s, range: NSRange(s.startIndex..., in: s)) {
            if let r = Range(m.range(at: 1), in: s) { out.insert(cid(String(s[r]))) }
        }
        return out
    }

    static func cid(_ s: String) -> String {
        (s.removingPercentEncoding ?? s).trimmingCharacters(in: CharacterSet(charactersIn: "<> ")).lowercased()
    }

    static func files(_ mail: GmailMail) -> [GmailFile] {
        let shown = referenced(mail)
        return mail.files.filter { $0.cid.isEmpty || !shown.contains($0.cid.lowercased()) }
    }

    private static let style = """
    :root{color-scheme:light only}
    html,body{margin:0;padding:0;background:#fff}
    body{font:15px/1.45 -apple-system,system-ui,sans-serif;color:#1d1d1f;overflow-wrap:break-word;word-wrap:break-word;\
    -webkit-text-size-adjust:100%}
    img{max-width:100%;height:auto}
    pre{white-space:pre-wrap}
    .moo-plain{white-space:pre-wrap;font:15px/1.45 -apple-system,system-ui,sans-serif}
    details.moo-q{margin:10px 0 0}
    details.moo-q>summary{list-style:none;display:inline-block;padding:0 10px;border-radius:8px;background:#f2f2f7;\
    color:#6e6e73;font:600 13px/22px -apple-system,system-ui,sans-serif;letter-spacing:1px;cursor:pointer}
    details.moo-q>summary::-webkit-details-marker{display:none}
    details.moo-q[open]>summary{margin-bottom:10px}
    """

    static func build(_ mail: GmailMail, pictures: [String: MailPicture]) -> String {
        let head = "<!doctype html><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, "
            + "initial-scale=1, shrink-to-fit=no\"><style>" + style + "</style>"
        if mail.html.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
            return head + "<body>" + plain(mail.text.isEmpty ? mail.body : mail.text) + "</body>"
        }
        return head + fold(inline(mail.html, pictures))
    }

    private static func inline(_ html: String, _ pictures: [String: MailPicture]) -> String {
        guard !pictures.isEmpty, let re = cidRE else { return html }
        var out = ""
        var at = html.startIndex
        for m in re.matches(in: html, range: NSRange(html.startIndex..., in: html)) {
            guard let all = Range(m.range, in: html), let id = Range(m.range(at: 1), in: html),
                  let p = pictures[cid(String(html[id]))] else { continue }
            out += html[at..<all.lowerBound]
            out += "data:" + (p.mime.isEmpty ? "image/png" : p.mime) + ";base64," + p.data.base64EncodedString()
            at = all.upperBound
        }
        out += html[at...]
        return out
    }

    private static let quoteMarks = ["class=\"gmail_quote", "class='gmail_quote", "id=\"appendonsend\"", "id=\"divrplyfwdmsg\"",
                                     "type=\"cite\"", "class=\"yahoo_quoted", "class=\"moz-cite-prefix\""]

    private static func fold(_ html: String) -> String {
        var first: Range<String.Index>?
        for k in quoteMarks {
            if let r = html.range(of: k, options: .caseInsensitive), first.map({ r.lowerBound < $0.lowerBound }) ?? true { first = r }
        }
        guard let mark = first, let lt = html[..<mark.lowerBound].lastIndex(of: "<") else { return html }
        let after = String(html[lt...].prefix(700)).lowercased()
        if after.contains("forwarded message") { return html }
        let before = GmailParse.unhtml(String(html[..<lt])).trimmingCharacters(in: .whitespacesAndNewlines)
        guard !before.isEmpty else { return html }
        var tail = String(html[lt...])
        if let end = tail.range(of: "</body", options: [.caseInsensitive, .backwards]) {
            tail.insert(contentsOf: "</details>", at: end.lowerBound)
        } else {
            tail += "</details>"
        }
        return String(html[..<lt]) + "<details class=\"moo-q\"><summary aria-label=\"Show the quoted mails\">•••</summary>" + tail
    }

    private static func plain(_ raw: String) -> String {
        let t = raw.replacingOccurrences(of: "\r\n", with: "\n").replacingOccurrences(of: "\r", with: "\n")
            .trimmingCharacters(in: .whitespacesAndNewlines)
        if let re = GmailParse.quoteRE, let m = re.firstMatch(in: t, range: NSRange(t.startIndex..., in: t)),
           let r = Range(m.range, in: t) {
            let head = String(t[..<r.lowerBound]).trimmingCharacters(in: .whitespacesAndNewlines)
            let tail = String(t[r.lowerBound...])
            if !head.isEmpty, !tail.lowercased().contains("forwarded message") {
                return "<div class=\"moo-plain\">" + escape(head) + "</div><details class=\"moo-q\"><summary aria-label=\""
                    + "Show the quoted mails\">•••</summary><div class=\"moo-plain\">" + escape(tail) + "</div></details>"
            }
        }
        return "<div class=\"moo-plain\">" + escape(t) + "</div>"
    }

    static func escape(_ s: String) -> String {
        s.replacingOccurrences(of: "&", with: "&amp;").replacingOccurrences(of: "<", with: "&lt;")
            .replacingOccurrences(of: ">", with: "&gt;").replacingOccurrences(of: "\"", with: "&quot;")
    }
}

struct MailWebView: UIViewRepresentable {
    let page: String
    let plain: Bool
    @Binding var height: CGFloat

    static let measure = """
    (function(){
      var post = function(){
        var b = document.body, d = document.documentElement;
        if (!b) return;
        var cs = getComputedStyle(b);
        var h = Math.max(b.scrollHeight + (parseFloat(cs.marginTop) || 0) + (parseFloat(cs.marginBottom) || 0),
                         b.getBoundingClientRect().bottom + window.scrollY);
        try { window.webkit.messageHandlers.moomail.postMessage({h: h, w: Math.max(b.scrollWidth, d.scrollWidth), vw: window.innerWidth}); } catch (e) {}
      };
      try { new ResizeObserver(post).observe(document.body); } catch (e) {}
      document.addEventListener('toggle', post, true);
      window.addEventListener('load', post);
      post();
    })();
    """

    func makeCoordinator() -> Coordinator { Coordinator(height: $height) }

    func makeUIView(context: Context) -> WKWebView {
        let c = WKWebViewConfiguration()
        c.websiteDataStore = .nonPersistent()
        c.defaultWebpagePreferences.allowsContentJavaScript = false
        c.dataDetectorTypes = plain ? [.link, .phoneNumber] : [.link]
        let u = WKUserContentController()
        u.addUserScript(WKUserScript(source: Self.measure, injectionTime: .atDocumentEnd, forMainFrameOnly: true, in: .defaultClient))
        u.add(WeakHandler(context.coordinator), contentWorld: .defaultClient, name: "moomail")
        c.userContentController = u
        let w = WKWebView(frame: CGRect(x: 0, y: 0, width: 320, height: 40), configuration: c)
        w.isOpaque = false
        w.backgroundColor = .white
        w.scrollView.backgroundColor = .white
        w.scrollView.isScrollEnabled = false
        w.scrollView.bounces = false
        w.scrollView.showsHorizontalScrollIndicator = false
        w.scrollView.contentInsetAdjustmentBehavior = .never
        w.navigationDelegate = context.coordinator
        w.uiDelegate = context.coordinator
        context.coordinator.watch(w)
        context.coordinator.loaded = page
        w.loadHTMLString(page, baseURL: nil)
        return w
    }

    func updateUIView(_ w: WKWebView, context: Context) {
        context.coordinator.height = $height
        guard context.coordinator.loaded != page else { return }
        context.coordinator.loaded = page
        context.coordinator.fitted = false
        w.loadHTMLString(page, baseURL: nil)
    }

    static func dismantleUIView(_ w: WKWebView, coordinator: Coordinator) {
        coordinator.stop()
        w.configuration.userContentController.removeAllScriptMessageHandlers()
        w.navigationDelegate = nil
        w.uiDelegate = nil
    }

    @MainActor
    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
        var height: Binding<CGFloat>
        var loaded = ""
        var fitted = false
        private var measured = false
        private var watcher: NSKeyValueObservation?

        init(height: Binding<CGFloat>) { self.height = height }

        func watch(_ w: WKWebView) {
            watcher = w.scrollView.observe(\.contentSize, options: [.new]) { [weak self] sv, _ in
                let h = sv.contentSize.height
                Task { @MainActor in self?.grew(h) }
            }
        }

        func stop() {
            watcher?.invalidate()
            watcher = nil
        }

        private func set(_ h: CGFloat) {
            let v = max(24, ceil(h))
            if abs(height.wrappedValue - v) > 0.5 { height.wrappedValue = v }
        }

        private func grew(_ h: CGFloat) {
            guard !measured, h > height.wrappedValue + 0.5 else { return }
            set(h)
        }

        func userContentController(_ u: WKUserContentController, didReceive m: WKScriptMessage) {
            guard let d = m.body as? [String: Any], let w = m.webView else { return }
            let h = CGFloat((d["h"] as? NSNumber)?.doubleValue ?? 0)
            let cw = CGFloat((d["w"] as? NSNumber)?.doubleValue ?? 0)
            let vw = CGFloat((d["vw"] as? NSNumber)?.doubleValue ?? 0)
            measured = true
            if !fitted, vw > 0, cw > vw + 2 {
                fitted = true
                w.pageZoom = max(0.3, w.pageZoom * vw / cw)
                return
            }
            set(h * w.pageZoom)
        }

        func webView(_ w: WKWebView, didFinish n: WKNavigation!) {
            guard !measured, !fitted else { return }
            let cw = w.scrollView.contentSize.width, vw = w.bounds.width
            if vw > 0, cw > vw + 2 {
                fitted = true
                w.pageZoom = max(0.3, vw / cw)
            }
        }

        func webView(_ w: WKWebView, decidePolicyFor a: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            let u = a.request.url
            let s = u?.scheme?.lowercased() ?? ""
            if a.navigationType == .linkActivated || a.targetFrame == nil {
                if let u, ["http", "https", "mailto", "tel", "sms", "facetime"].contains(s) { UIApplication.shared.open(u) }
                decisionHandler(.cancel)
                return
            }
            decisionHandler(s == "about" || s.isEmpty ? .allow : .cancel)
        }

        func webView(_ w: WKWebView, createWebViewWith c: WKWebViewConfiguration, for a: WKNavigationAction,
                     windowFeatures f: WKWindowFeatures) -> WKWebView? {
            if let u = a.request.url, ["http", "https", "mailto", "tel"].contains(u.scheme?.lowercased() ?? "") {
                UIApplication.shared.open(u)
            }
            return nil
        }
    }
}

struct MailBody: View {
    let mail: GmailMail
    let page: String?
    @State private var height: CGFloat = 60

    var body: some View {
        if let page {
            MailWebView(page: page, plain: mail.html.isEmpty, height: $height)
                .frame(height: height)
                .frame(maxWidth: .infinity)
        } else {
            ProgressView().frame(maxWidth: .infinity).frame(height: 60)
        }
    }
}

struct MailFiles: View {
    let files: [GmailFile]
    @ObservedObject var m: GmailThreadModel

    private let cols = [GridItem(.flexible(), spacing: 8), GridItem(.flexible(), spacing: 8)]

    var body: some View {
        let pics = files.filter { $0.isPicture }
        let rest = files.filter { !$0.isPicture }
        VStack(alignment: .leading, spacing: 8) {
            Text(files.count == 1 ? "1 attachment" : "\(files.count) attachments")
                .font(.system(size: 13, weight: .semibold))
                .foregroundStyle(.secondary)
            if !pics.isEmpty {
                LazyVGrid(columns: cols, spacing: 8) {
                    ForEach(pics) { tile($0) }
                }
            }
            ForEach(rest) { row($0) }
            if !m.fileNote.isEmpty {
                Text(m.fileNote).font(.system(size: 13)).foregroundStyle(.secondary)
            }
        }
    }

    private func tile(_ f: GmailFile) -> some View {
        Button { m.open(f) } label: {
            Color(white: 0.965)
                .aspectRatio(4.0 / 3.0, contentMode: .fit)
                .overlay {
                    if let i = m.thumbs[f.id] {
                        Image(uiImage: i).resizable().scaledToFill()
                    } else {
                        Image(systemName: "photo").font(.system(size: 22)).foregroundStyle(.secondary)
                    }
                }
                .overlay { if m.opening == f.id { ProgressView() } }
                .clipShape(RoundedRectangle(cornerRadius: Skin.r(14), style: .continuous))
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .onAppear { m.thumb(f) }
        .accessibilityLabel(f.name.isEmpty ? "Picture" : f.name)
    }

    private func row(_ f: GmailFile) -> some View {
        let k = Self.kind(f)
        return Button { m.open(f) } label: {
            HStack(spacing: 12) {
                Image(systemName: k.icon)
                    .font(.system(size: 19, weight: .medium))
                    .foregroundStyle(k.tint)
                    .frame(width: 40, height: 40)
                    .background(RoundedRectangle(cornerRadius: Skin.r(10), style: .continuous).fill(k.tint.opacity(0.12)))
                VStack(alignment: .leading, spacing: 2) {
                    Text(f.name.isEmpty ? "Attachment" : f.name)
                        .font(.system(size: 15, weight: .medium))
                        .lineLimit(1)
                        .truncationMode(.middle)
                    Text(Self.line(f)).font(.system(size: 12.5)).foregroundStyle(.secondary)
                }
                Spacer(minLength: 6)
                if m.opening == f.id { ProgressView() }
            }
            .padding(10)
            .background(RoundedRectangle(cornerRadius: Skin.r(14), style: .continuous).fill(Color(white: 0.965)))
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel((f.name.isEmpty ? "Attachment" : f.name) + ", " + Self.line(f))
    }

    static func line(_ f: GmailFile) -> String {
        let ext = (f.name as NSString).pathExtension.uppercased()
        let size = f.size > 0 ? ByteCountFormatter.string(fromByteCount: Int64(f.size), countStyle: .file) : ""
        return [ext, size].filter { !$0.isEmpty }.joined(separator: " · ")
    }

    static func kind(_ f: GmailFile) -> (icon: String, tint: Color) {
        let mt = f.mime, ext = (f.name as NSString).pathExtension.lowercased()
        if mt == "application/pdf" || ext == "pdf" { return ("doc.richtext", Skin.c(.red)) }
        if mt.contains("spreadsheet") || mt.contains("excel") || ["xls", "xlsx", "csv", "numbers"].contains(ext) {
            return ("tablecells", Skin.c(.green))
        }
        if mt.contains("presentation") || mt.contains("powerpoint") || ["ppt", "pptx", "key"].contains(ext) {
            return ("rectangle.on.rectangle", Skin.c(.orange))
        }
        if mt.contains("zip") || mt.contains("compressed") || ["zip", "rar", "7z", "gz", "tar"].contains(ext) {
            return ("doc.zipper", .brown)
        }
        if mt.hasPrefix("audio/") { return ("waveform", Skin.c(.pink)) }
        if mt.hasPrefix("video/") { return ("film", Skin.c(.purple)) }
        if mt == "text/calendar" || ext == "ics" { return ("calendar", Skin.c(.red)) }
        if mt.hasPrefix("image/") { return ("photo", Skin.c(.teal)) }
        if mt.contains("word") || ["doc", "docx", "pages", "rtf"].contains(ext) { return ("doc.text", Skin.c(.blue)) }
        if mt.hasPrefix("text/") { return ("doc.plaintext", .gray) }
        return ("doc", .gray)
    }

    static func fileName(_ f: GmailFile) -> String {
        var n = SlackFiles.safe(f.name.isEmpty ? "attachment" : f.name)
        if (n as NSString).pathExtension.isEmpty, let e = UTType(mimeType: f.mime)?.preferredFilenameExtension { n += "." + e }
        return n
    }
}
