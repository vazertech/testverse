import SwiftUI
import UIKit
import WebKit

@MainActor
final class InstaWeb: NSObject, ObservableObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
    static let shared = InstaWeb()
    static let home = URL(string: "https://www.instagram.com/direct/inbox/")!
    private static let store = UUID(uuidString: "6D6F6F69-6E73-7461-0000-000000000001")!

    @Published private(set) var unread = 0
    @Published private(set) var atList = true
    @Published private(set) var loading = false
    @Published private(set) var note = ""
    private var noteId = 0
    private(set) var web: WKWebView?
    private var watch: [NSKeyValueObservation] = []

    private var used: Bool { UserDefaults.standard.bool(forKey: "insta.used") }

    func view() -> WKWebView {
        if let web { return web }
        let c = WKWebViewConfiguration()
        c.websiteDataStore = WKWebsiteDataStore(forIdentifier: Self.store)
        let major = UIDevice.current.systemVersion.split(separator: ".").first.map(String.init) ?? "18"
        c.applicationNameForUserAgent = "Version/\(major).0 Mobile/15E148 Safari/604.1"
        c.allowsInlineMediaPlayback = true
        c.mediaTypesRequiringUserActionForPlayback = []
        if let js = try? String(contentsOf: Bundled.root.appendingPathComponent("insta/insta.js"), encoding: .utf8) {
            c.userContentController.addUserScript(WKUserScript(source: js, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        }
        c.userContentController.add(self, name: "insta")
        let w = WKWebView(frame: .zero, configuration: c)
        w.overrideUserInterfaceStyle = .light
        w.backgroundColor = .white
        w.scrollView.backgroundColor = .white
        w.allowsLinkPreview = false
        w.allowsBackForwardNavigationGestures = false
        w.navigationDelegate = self
        w.uiDelegate = self
        watch = [
            w.observe(\.title, options: [.new]) { [weak self] w, _ in
                let t = w.title ?? ""
                Task { @MainActor in self?.counted(t) }
            },
            w.observe(\.isLoading, options: [.new]) { [weak self] w, _ in
                let l = w.isLoading
                Task { @MainActor in self?.loading = l }
            }
        ]
        web = w
        UserDefaults.standard.set(true, forKey: "insta.used")
        w.load(URLRequest(url: Self.home))
        return w
    }

    func warm() {
        guard used, web == nil else { return }
        _ = view()
    }

    private func counted(_ title: String) {
        var n = 0
        if title.hasPrefix("("), let end = title.firstIndex(of: ")") { n = Int(title[title.index(after: title.startIndex)..<end]) ?? 0 }
        guard n != unread else { return }
        unread = n
        TabState.shared.tellInsta()
    }

    func say(_ s: String) {
        noteId += 1
        let me = noteId
        withAnimation(.easeOut(duration: 0.2)) { note = s }
        DispatchQueue.main.asyncAfter(deadline: .now() + 2.2) { [weak self] in
            guard let self, self.noteId == me else { return }
            withAnimation(.easeIn(duration: 0.25)) { self.note = "" }
        }
    }

    func back() {
        guard let w = web else { return }
        if w.canGoBack { w.goBack() } else { w.load(URLRequest(url: Self.home)) }
    }

    func newMessage() {
        web?.evaluateJavaScript("(() => { const a = document.querySelector('a[href=\"/direct/new/\"]'); if (a) a.click(); else location.assign('/direct/new/'); })()")
    }

    func reload() {
        web?.load(URLRequest(url: Self.home))
    }

    func signOut() {
        guard let w = web else { return }
        w.configuration.websiteDataStore.removeData(ofTypes: WKWebsiteDataStore.allWebsiteDataTypes(), modifiedSince: .distantPast) { [weak self] in
            guard let self else { return }
            self.unread = 0
            TabState.shared.tellInsta()
            self.reload()
        }
    }

    func webView(_ w: WKWebView, decidePolicyFor a: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = a.request.url else { return decisionHandler(.cancel) }
        if let f = a.targetFrame, !f.isMainFrame { return decisionHandler(.allow) }
        switch InstaPage.kind(url) {
        case .chats, .signIn:
            decisionHandler(.allow)
        case .shared:
            decisionHandler((w.url?.path ?? "").hasPrefix("/direct/t/") ? .allow : .cancel)
        case .home:
            decisionHandler(.cancel)
            w.load(URLRequest(url: Self.home))
        case .out(let to):
            decisionHandler(.cancel)
            if a.navigationType == .linkActivated { UIApplication.shared.open(to) }
        case .locked:
            decisionHandler(.cancel)
            say("Only your chats open here")
        case .other:
            decisionHandler(["about", "blob", "data"].contains(url.scheme?.lowercased() ?? "") ? .allow : .cancel)
        }
    }

    func webView(_ w: WKWebView, createWebViewWith c: WKWebViewConfiguration, for a: WKNavigationAction,
                 windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = a.request.url {
            switch InstaPage.kind(url) {
            case .out(let to): UIApplication.shared.open(to)
            case .chats, .signIn: w.load(a.request)
            default: break
            }
        }
        return nil
    }

    func webView(_ w: WKWebView, requestMediaCapturePermissionFor origin: WKSecurityOrigin, initiatedByFrame f: WKFrameInfo,
                 type: WKMediaCaptureType, decisionHandler: @escaping (WKPermissionDecision) -> Void) {
        decisionHandler(InstaPage.isInstagram(origin.host) && type == .microphone ? .grant : .deny)
    }

    func webView(_ w: WKWebView, runJavaScriptAlertPanelWithMessage m: String, initiatedByFrame f: WKFrameInfo,
                 completionHandler: @escaping () -> Void) {
        say(m)
        completionHandler()
    }

    func webViewWebContentProcessDidTerminate(_ w: WKWebView) {
        w.reload()
    }

    func userContentController(_ u: WKUserContentController, didReceive m: WKScriptMessage) {
        guard let d = m.body as? [String: Any] else { return }
        if let p = d["path"] as? String {
            let l = InstaPage.top(p)
            if l != atList {
                withAnimation(.snappy(duration: 0.2)) {
                    atList = l
                    TabState.shared.instaChat = !l
                }
            }
        }
        if d["locked"] != nil { say("Only your chats open here") }
        if let s = d["out"] as? String, let u = URL(string: s), ["http", "https"].contains(u.scheme?.lowercased() ?? "") {
            UIApplication.shared.open(u)
        }
    }
}

enum InstaPage {
    enum Kind: Equatable { case chats, signIn, shared, home, out(URL), locked, other }

    static func isInstagram(_ host: String) -> Bool {
        let h = host.lowercased()
        return h == "instagram.com" || h.hasSuffix(".instagram.com")
    }

    static func top(_ path: String) -> Bool {
        let first = path.split(separator: "/").first.map(String.init) ?? ""
        if ["accounts", "challenge", "auth_platform", "two_factor", "consent"].contains(first) { return true }
        return path == "/direct" || path == "/direct/" || path.hasPrefix("/direct/inbox")
    }

    static func kind(_ u: URL) -> Kind {
        guard ["http", "https"].contains(u.scheme?.lowercased() ?? ""), let host = u.host?.lowercased() else { return .other }
        if host == "l.instagram.com" {
            let to = URLComponents(url: u, resolvingAgainstBaseURL: false)?.queryItems?.first { $0.name == "u" }?.value
            return to.flatMap(URL.init(string:)).map(Kind.out) ?? .locked
        }
        if host == "facebook.com" || host.hasSuffix(".facebook.com") { return .signIn }
        guard isInstagram(host) else { return .out(u) }
        let p = u.path.isEmpty ? "/" : u.path
        let seg = p.split(separator: "/").map(String.init)
        if seg.isEmpty { return .home }
        switch seg[0] {
        case "direct": return .chats
        case "accounts", "challenge", "auth_platform", "two_factor", "consent": return .signIn
        case "p", "reel", "reels", "tv": return seg.count >= 2 ? .shared : .locked
        case "stories": return seg.count >= 3 ? .shared : .locked
        default: return .locked
        }
    }
}

struct InstaView: View {
    @ObservedObject private var insta = InstaWeb.shared
    @State private var asking = false

    static func close() {
        UISelectionFeedbackGenerator().selectionChanged()
        withAnimation(.snappy(duration: 0.25)) { TabState.shared.insta = false }
    }

    var body: some View {
        VStack(spacing: 0) {
            header
            InstaWebView().onSheet()
        }
        .background(Color.black)
        .overlay(alignment: .bottom) {
            if !insta.note.isEmpty {
                Text(insta.note)
                    .font(.system(size: 15, weight: .semibold))
                    .foregroundStyle(.white)
                    .padding(.horizontal, 16).padding(.vertical, 10)
                    .background(Capsule().fill(Color.black.opacity(0.86)))
                    .padding(.bottom, 90)
                    .transition(.opacity)
                    .allowsHitTesting(false)
            }
        }
        .confirmationDialog("Sign out of Instagram here?", isPresented: $asking, titleVisibility: .visible) {
            Button("Sign out", role: .destructive) { insta.signOut() }
        } message: {
            Text("Instagram's sign-in in Moo is removed. The Instagram app isn't changed.")
        }
    }

    private var header: some View {
        HStack(spacing: 10) {
            TopButton(icon: "chevron.left", label: insta.atList ? "Back to your chats" : "Back") {
                if insta.atList { Self.close() } else { insta.back() }
            }
            Text("Instagram").font(TopBar.title).kerning(-0.4).foregroundStyle(TopBar.ink).lineLimit(1)
                .accessibilityAddTraits(.isHeader)
            if insta.loading { ProgressView().controlSize(.small).tint(TopBar.ink) }
            Spacer(minLength: 0)
            if insta.atList {
                TopButton(icon: "square.and.pencil", label: "New message") { insta.newMessage() }
            }
            Menu {
                Button("Reload", systemImage: "arrow.clockwise") { insta.reload() }
                Button("Sign out of Instagram", systemImage: "rectangle.portrait.and.arrow.right", role: .destructive) { asking = true }
            } label: {
                TopButton.face("ellipsis")
            }
            .accessibilityLabel("More")
        }
        .frame(height: 44)
        .padding(.horizontal, 16)
        .padding(.vertical, 14)
        .background(Color.black)
        .contentShape(Rectangle())
        .gesture(DragGesture(minimumDistance: 30).onEnded { v in
            if v.translation.width > 80 && abs(v.translation.height) < 60 { Self.close() }
        })
    }
}

struct InstaWebView: UIViewRepresentable {
    func makeUIView(context: Context) -> UIView {
        let v = UIView()
        v.backgroundColor = .white
        attach(v)
        return v
    }

    func updateUIView(_ v: UIView, context: Context) { attach(v) }

    private func attach(_ v: UIView) {
        let w = InstaWeb.shared.view()
        guard w.superview !== v else { return }
        w.removeFromSuperview()
        w.frame = v.bounds
        w.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        v.addSubview(w)
    }
}
