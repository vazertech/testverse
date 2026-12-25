import SwiftUI
import UIKit
import WebKit

@MainActor
final class InstaWeb: NSObject, ObservableObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
    static let shared = InstaWeb()
    static let home = URL(string: "https://www.instagram.com/direct/inbox/?hl=en")!
    static let language = "en-US,en;q=0.9"
    private static let store = UUID(uuidString: "6D6F6F69-6E73-7461-0000-000000000001")!

    @Published private(set) var unread = 0
    @Published private(set) var atList = true
    @Published private(set) var saved = false
    private var hopping = false
    private var allowOnce = ""
    private var storyOf = ""
    private var storyFromList = false
    private var homeLoads: [Date] = []
    private var crashes: [Date] = []
    @Published private(set) var profile = ""
    @Published private(set) var storyAt = ""
    @Published private(set) var shared = false
    @Published var top: CGFloat = 0
    @Published var menu = false
    var menuAt = CGPoint(x: 16, y: 0)
    @Published private(set) var viewer = false
    @Published private(set) var loading = false
    @Published private(set) var note = ""
    @Published private(set) var log: [String] = []
    private var lastPath = ""
    private var lastSignIn = true
    private var noteId = 0
    private var englished: (path: String, at: Date)?
    private var edgeDone = false

    var cover: Bool { shared || viewer }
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
        c.allowsPictureInPictureMediaPlayback = true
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
        let edge = UIScreenEdgePanGestureRecognizer(target: self, action: #selector(swiped(_:)))
        edge.edges = .left
        w.addGestureRecognizer(edge)
        w.scrollView.panGestureRecognizer.require(toFail: edge)
        watch = [
            w.observe(\.title, options: [.new]) { [weak self] w, _ in
                let t = w.title ?? ""
                Task { @MainActor in self?.counted(t) }
            },
            w.observe(\.isLoading, options: [.new]) { [weak self] w, _ in
                let l = w.isLoading
                Task { @MainActor in self?.loading = l }
            },
            w.observe(\.url, options: [.new]) { [weak self] w, _ in
                let u = w.url
                Task { @MainActor in self?.moved(to: u) }
            }
        ]
        web = w
        UserDefaults.standard.set(true, forKey: "insta.used")
        w.load(Self.english(Self.home))
        return w
    }

    static func english(_ u: URL) -> URLRequest {
        var r = URLRequest(url: withEnglish(u))
        r.setValue(language, forHTTPHeaderField: "Accept-Language")
        return r
    }

    static func withEnglish(_ u: URL) -> URL {
        guard InstaPage.isInstagram(u.host ?? ""), var c = URLComponents(url: u, resolvingAgainstBaseURL: false) else { return u }
        var q = (c.queryItems ?? []).filter { $0.name != "hl" }
        q.append(URLQueryItem(name: "hl", value: "en"))
        c.queryItems = q
        return c.url ?? u
    }

    static func isEnglish(_ u: URL) -> Bool {
        URLComponents(url: u, resolvingAgainstBaseURL: false)?.queryItems?.contains { $0.name == "hl" && $0.value == "en" } == true
    }

    private func covered() {
        let c = cover
        if TabState.shared.instaCover != c { TabState.shared.instaCover = c }
        guard let w = web else { return }
        w.scrollView.contentInsetAdjustmentBehavior = c ? .never : .automatic
        let i = UIApplication.shared.connectedScenes.compactMap { ($0 as? UIWindowScene)?.keyWindow }.first?.safeAreaInsets ?? .zero
        let t = c ? Int(i.top.rounded()) : 0, b = c ? Int(i.bottom.rounded()) : 0
        w.evaluateJavaScript("(() => { const s = document.documentElement.style; s.setProperty('--moo-st', '\(t)px'); s.setProperty('--moo-sb', '\(b)px'); })()", completionHandler: nil)
    }

    func toTop() {
        web?.evaluateJavaScript("(() => { const f = window[Symbol.for('moo.insta.top')]; return f ? f() : false; })()", completionHandler: nil)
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

    func remember(_ s: String) {
        let line = Date.now.formatted(date: .omitted, time: .standard) + "  " + s
        log.append(line)
        if log.count > 30 { log.removeFirst(log.count - 30) }
    }

    static func bare(_ u: URL?) -> String {
        guard let u else { return "nothing" }
        return (u.host ?? u.scheme ?? "") + u.path
    }

    private func signingIn(_ u: URL?) -> Bool {
        guard let u else { return true }
        return InstaPage.kind(u) == .signIn
    }

    private func moved(to u: URL?) {
        guard let u, let w = web else { return }
        let p = u.path.isEmpty ? "/" : u.path
        guard p != lastPath else { return }
        let was = lastPath
        switch InstaPage.kind(u) {
        case .chats:
            lastPath = p; lastSignIn = false
            storyOf = ""
            if !profile.isEmpty { profile = "" }
            place(p, shared: false)
        case .signIn:
            lastPath = p; lastSignIn = true
            place(p, shared: false)
        case .other:
            lastPath = p
        case .shared where was.hasPrefix("/direct/t/") || InstaPage.sharedPath(was) || InstaPage.savedPath(was) || letIn(p) || fromProfile(p, was) || (InstaPage.storyPath(p) && InstaPage.isList(was)):
            lastPath = p; lastSignIn = false
            if p == allowOnce { allowOnce = "" }
            if InstaPage.storyPath(p), storyOf.isEmpty, InstaPage.isList(was) {
                storyOf = InstaPage.storyUser(p)
                storyFromList = true
            }
            place(p, shared: true)
        case .saved:
            lastPath = p; lastSignIn = false
            if !hopping { place(p, shared: false) }
        case .locked where profileIn(p, from: was):
            lastPath = p; lastSignIn = false
            if !storyOf.isEmpty { say("No story from them right now") }
            endStory()
            let who = InstaPage.profileUser(p)
            if profile != who { profile = who }
            place(p, shared: false)
        case .home:
            lastPath = p; lastSignIn = false
            if InstaPage.storyPath(was), let item = lastProfile(w) ?? lastChat(w) {
                endStory()
                w.go(to: item)
            } else if let item = w.backForwardList.backList.last(where: { InstaPage.kind($0.url) == .chats && InstaPage.top($0.url.path) }) {
                w.go(to: item)
            } else {
                homeAgain(w)
            }
        case .locked where lastSignIn && InstaPage.isInstagram(u.host ?? ""):
            lastPath = p
            place(p, shared: false)
        default:
            remember("sent back from " + Self.bare(u))
            if !storyOf.isEmpty {
                let seen = InstaPage.storyPath(was) && was.split(separator: "/").count >= 3
                say(seen ? "That's all their stories" : "No story from them right now")
                endStory()
                if let item = lastChat(w) { w.go(to: item); return }
            } else {
                say(only)
            }
            if w.canGoBack { w.goBack() } else { w.load(Self.english(Self.home)) }
        }
    }

    private func letIn(_ p: String) -> Bool {
        if !allowOnce.isEmpty && p == allowOnce { return true }
        guard !storyOf.isEmpty else { return false }
        let s = p.lowercased()
        return s == "/stories/" + storyOf || s.hasPrefix("/stories/" + storyOf + "/")
    }

    private func profileIn(_ p: String, from was: String) -> Bool {
        let who = InstaPage.profileUser(p)
        guard !who.isEmpty else { return false }
        if who == profile || was.hasPrefix("/direct/t/") { return true }
        return who == storyOf && !storyFromList && InstaPage.storyPath(was) && was.split(separator: "/").count < 3
    }

    private func fromProfile(_ p: String, _ was: String) -> Bool {
        guard !profile.isEmpty else { return false }
        if InstaPage.storyPath(p) { return [profile, "highlights"].contains(InstaPage.storyUser(p)) }
        return InstaPage.profileUser(was) == profile
    }

    private func lastProfile(_ w: WKWebView) -> WKBackForwardListItem? {
        guard !profile.isEmpty else { return nil }
        return w.backForwardList.backList.last { InstaPage.profileUser($0.url.path) == profile }
    }

    private var only: String { profile.isEmpty ? "Only your chats open here" : "Only this profile opens here" }

    private func endStory() {
        storyOf = ""
        storyFromList = false
        if allowOnce.hasPrefix("/stories/") { allowOnce = "" }
    }

    private func lastChat(_ w: WKWebView) -> WKBackForwardListItem? {
        w.backForwardList.backList.last { InstaPage.kind($0.url) == .chats && (!storyFromList || InstaPage.top($0.url.path)) }
    }

    private func place(_ p: String, shared s: Bool) {
        let l = InstaPage.top(p), sv = InstaPage.savedPath(p), st = InstaPage.storyPath(p) ? p : ""
        if l && viewer { viewer = false }
        if st != storyAt { storyAt = st }
        guard l != atList || s != shared || sv != saved else { return covered() }
        atList = l
        shared = s
        saved = sv
        TabState.shared.instaChat = !l
        covered()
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
        if shared || !profile.isEmpty { return historyBack() }
        w.evaluateJavaScript("(() => { const f = window[Symbol.for('moo.insta.back')]; return f ? f() : false; })()") { [weak self] r, _ in
            let done = (r as? Bool) == true
            Task { @MainActor in if !done { self?.historyBack() } }
        }
    }

    private func historyBack() {
        guard let w = web else { return }
        if InstaPage.storyPath(lastPath), let item = lastProfile(w) ?? lastChat(w) {
            endStory()
            w.go(to: item)
            return
        }
        if !profile.isEmpty, InstaPage.profileUser(lastPath) == profile, lastPath.split(separator: "/").count == 1, let item = lastChat(w) {
            w.go(to: item)
            return
        }
        if w.canGoBack { w.goBack() } else { w.load(Self.english(Self.home)) }
    }

    @objc private func swiped(_ g: UIScreenEdgePanGestureRecognizer) {
        if g.state == .began { edgeDone = false }
        guard g.state == .changed || g.state == .ended, !edgeDone, !atList, g.translation(in: g.view).x > 40 else { return }
        edgeDone = true
        UIImpactFeedbackGenerator(style: .light).impactOccurred()
        back()
    }

    func find(_ q: String) {
        guard let w = web, let d = try? JSONEncoder().encode(q), let s = String(data: d, encoding: .utf8) else { return }
        w.evaluateJavaScript("(() => { const f = window[Symbol.for('moo.insta.find')]; return f ? f(\(s)) : false; })()")
    }

    func openSaved(tries: Int = 0) {
        guard let w = web else { return }
        w.evaluateJavaScript("(() => { const f = window[Symbol.for('moo.insta.me')]; return f ? f() : ''; })()") { [weak self] r, _ in
            let found = (r as? String) ?? ""
            Task { @MainActor in
                guard let self else { return }
                if !found.isEmpty { UserDefaults.standard.set(found, forKey: "insta.me") }
                let me = found.isEmpty ? (UserDefaults.standard.string(forKey: "insta.me") ?? "") : found
                guard me.range(of: "^[A-Za-z0-9._]{1,30}$", options: .regularExpression) != nil,
                      let u = URL(string: "https://www.instagram.com/\(me)/saved/") else {
                    if tries < 6 {
                        Task { @MainActor in try? await Task.sleep(nanoseconds: 800_000_000); self.openSaved(tries: tries + 1) }
                        return
                    }
                    self.say("Open your chats once, then Saved reels")
                    return
                }
                self.web?.load(Self.english(u))
            }
        }
    }

    func openReel(_ code: String) {
        guard code.range(of: "^[A-Za-z0-9_-]{5,40}$", options: .regularExpression) != nil,
              let u = URL(string: "https://www.instagram.com/reel/\(code)/") else { return }
        allowOnce = u.path
        ReelStore.shared.watch(code)
        web?.load(Self.english(u))
    }

    func reelInfo(_ code: String) async -> [String: Any]? {
        guard ReelStore.code(code) != nil else { return nil }
        return await ask("const f = window[Symbol.for('moo.insta.reel')]; return f ? await f(code) : { status: -3 };", ["code": code])
    }

    func savedPage(_ next: String) async -> [String: Any]? {
        await ask("const f = window[Symbol.for('moo.insta.saved')]; return f ? await f(next) : { status: -3 };", ["next": next])
    }

    private func ask(_ js: String, _ args: [String: Any]) async -> [String: Any]? {
        for n in 0..<2 {
            let w = web ?? view()
            var waited = 0
            while waited < 48, w.isLoading || !InstaPage.isInstagram(w.url?.host ?? "") {
                try? await Task.sleep(nanoseconds: 250_000_000)
                waited += 1
            }
            let r = await call(w, js, args)
            let s = (r?["status"] as? NSNumber)?.intValue ?? -1
            if n == 0, r == nil || s == -2 || s == -3 {
                try? await Task.sleep(nanoseconds: 1_500_000_000)
                continue
            }
            return r
        }
        return nil
    }

    private func call(_ w: WKWebView, _ js: String, _ args: [String: Any]) async -> [String: Any]? {
        await withCheckedContinuation { (k: CheckedContinuation<[String: Any]?, Never>) in
            w.callAsyncJavaScript(js, arguments: args, in: nil, in: .page) { r in
                if case .success(let v) = r { k.resume(returning: v as? [String: Any]) } else { k.resume(returning: nil) }
            }
        }
    }

    func storyNow() async -> [String: Any]? {
        guard !storyAt.isEmpty, let w = web else { return nil }
        return await call(w, "const f = window[Symbol.for('moo.insta.story')]; return f ? await f() : { status: -3 };", [:])
    }

    func openStory(_ user: String, fromList: Bool = false) {
        let name = user.lowercased()
        guard name.range(of: "^[a-z0-9._]{1,30}$", options: .regularExpression) != nil,
              let u = URL(string: "https://www.instagram.com/stories/\(name)/") else { return }
        storyOf = name
        storyFromList = fromList
        allowOnce = u.path
        web?.load(Self.english(u))
    }

    func newMessage() {
        web?.evaluateJavaScript("(() => { const a = document.querySelector('a[href=\"/direct/new/\"]'); if (a) a.click(); else location.assign('/direct/new/'); })()")
    }

    @Published var loadFailed = false

    func retryCurrent() {
        loadFailed = false
        if let w = web, let path = w.url?.path, path.hasPrefix("/direct/") {
            w.reload()
        } else { reload() }
    }

    func reload() {
        loadFailed = false
        web?.load(Self.english(Self.home))
    }

    private func homeAgain(_ w: WKWebView) {
        let now = Date.now
        homeLoads = homeLoads.filter { now.timeIntervalSince($0) < 30 } + [now]
        guard homeLoads.count <= 3 else {
            remember("didn't load the list again: Instagram kept going to its home")
            say("Instagram keeps going to its home: try again in a minute")
            return
        }
        w.load(Self.english(Self.home))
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
        let kind = InstaPage.kind(url)
        if signingIn(w.url), kind != .home, InstaPage.isMeta(url.host ?? "") {
            return decisionHandler(.allow)
        }
        switch kind {
        case .chats where (a.request.httpMethod ?? "GET").uppercased() == "GET" && !Self.isEnglish(url):
            if let e = englished, e.path == url.path, Date.now.timeIntervalSince(e.at) < 5 { return decisionHandler(.allow) }
            englished = (url.path, Date.now)
            decisionHandler(.cancel)
            w.load(Self.english(url))
        case .chats, .signIn:
            decisionHandler(.allow)
        case .shared:
            let from = w.url?.path ?? ""
            decisionHandler(from.hasPrefix("/direct/t/") || InstaPage.savedPath(from) || InstaPage.sharedPath(from) || letIn(url.path)
                            || fromProfile(url.path, from)
                            || (InstaPage.storyPath(url.path) && InstaPage.isList(from)) ? .allow : .cancel)
        case .saved:
            decisionHandler(.allow)
        case .home:
            decisionHandler(.cancel)
            homeAgain(w)
        case .out(let to):
            decisionHandler(.cancel)
            if a.navigationType == .linkActivated { UIApplication.shared.open(to) } else { remember("stopped " + Self.bare(url)) }
        case .locked where profileIn(url.path, from: w.url?.path ?? ""):
            decisionHandler(.allow)
        case .locked:
            decisionHandler(.cancel)
            remember("stopped " + Self.bare(url))
            if !storyOf.isEmpty && !InstaPage.storyPath(w.url?.path ?? "") {
                say("No story from them right now")
                endStory()
            } else {
                say(only)
            }
        case .other:
            let ok = ["about", "blob", "data"].contains(url.scheme?.lowercased() ?? "")
            if !ok { remember("stopped " + Self.bare(url)) }
            decisionHandler(ok ? .allow : .cancel)
        }
    }

    func webView(_ w: WKWebView, didFailProvisionalNavigation n: WKNavigation!, withError e: Error) { failed(e) }
    func webView(_ w: WKWebView, didFail n: WKNavigation!, withError e: Error) { failed(e) }

    private func failed(_ e: Error) {
        let n = e as NSError
        if n.domain == NSURLErrorDomain && n.code == NSURLErrorCancelled { return }
        if n.domain == "WebKitErrorDomain" && n.code == 102 { return }
        loadFailed = true
        let at = (n.userInfo[NSURLErrorFailingURLErrorKey] as? URL).map { Self.bare($0) } ?? "?"
        remember("didn't load " + at + ": " + n.localizedDescription + " (" + n.domain + " " + String(n.code) + ")")
    }

    func webView(_ w: WKWebView, createWebViewWith c: WKWebViewConfiguration, for a: WKNavigationAction,
                 windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = a.request.url {
            switch InstaPage.kind(url) {
            case .out(let to): UIApplication.shared.open(to)
            case .chats: w.load(Self.english(url))
            case .signIn: w.load(a.request)
            case .shared where (w.url?.path ?? "").hasPrefix("/direct/t/"): w.load(a.request)
            case .locked where profileIn(url.path, from: w.url?.path ?? ""): w.load(Self.english(url))
            default: remember("stopped a new window " + Self.bare(url))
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
        let now = Date.now
        crashes = crashes.filter { now.timeIntervalSince($0) < 60 } + [now]
        if crashes.count <= 2 { w.reload() } else { remember("the page stopped again: not reloaded (pull to load it)") }
    }

    func webView(_ w: WKWebView, didFinish n: WKNavigation!) {
        loadFailed = false
        if cover { covered() }
        w.evaluateJavaScript("navigator.userAgent") { r, _ in
            guard let s = r as? String, !s.isEmpty, UserDefaults.standard.string(forKey: "insta.ua") != s else { return }
            UserDefaults.standard.set(s, forKey: "insta.ua")
        }
    }

    func userContentController(_ u: WKUserContentController, didReceive m: WKScriptMessage) {
        guard let d = m.body as? [String: Any] else { return }
        if d["locked"] != nil { say(only) }
        if let s = d["why"] as? String { remember(s) }
        if let s = d["out"] as? String, let u = URL(string: s), ["http", "https"].contains(u.scheme?.lowercased() ?? "") {
            UIApplication.shared.open(u)
        }
        if let n = d["buzz"] as? NSNumber { UIImpactFeedbackGenerator(style: n.intValue > 12 ? .medium : .light).impactOccurred() }
        if d["refresh"] != nil { reload() }
        if let n = d["chip"] as? NSNumber {
            TabState.shared.web?.evaluateJavaScript("window.iosChipStep && window.iosChipStep(\(n.intValue > 0 ? 1 : -1))", completionHandler: nil)
        }
        if d["back"] != nil { back() }
        if let s = d["story"] as? String { openStory(s, fromList: d["list"] != nil) }
        if let r = d["reels"] as? [String: Any] { ReelStore.shared.took(r) }
        if let g = d["reelGone"] as? String { ReelStore.shared.gone(g) }
        if let h = d["hop"] as? Bool {
            hopping = h
            if h { DispatchQueue.main.asyncAfter(deadline: .now() + 4) { [weak self] in self?.hopping = false } }
        }
        if let f = d["full"] as? Bool {
            if f { Orient.mask = .allButUpsideDown } else { Orient.portrait() }
        }
        if let v = d["viewer"] as? Bool, v != viewer {
            viewer = v
            covered()
        }
    }
}

enum InstaPage {
    enum Kind: Equatable { case chats, signIn, shared, saved, home, out(URL), locked, other }

    static func isInstagram(_ host: String) -> Bool {
        let h = host.lowercased()
        return h == "instagram.com" || h.hasSuffix(".instagram.com")
    }

    static func isMeta(_ host: String) -> Bool {
        let h = host.lowercased()
        return ["instagram.com", "facebook.com", "meta.com", "fbsbx.com"].contains { h == $0 || h.hasSuffix("." + $0) }
    }

    static func signInPath(_ path: String) -> Bool {
        let seg = path.split(separator: "/").map(String.init)
        guard let first = seg.first else { return false }
        if ["accounts", "challenge", "auth_platform", "two_factor", "consent"].contains(first) { return true }
        return first == "privacy" && seg.count > 1 && seg[1] == "checks"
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
        if isMeta(host) && !isInstagram(host) { return .signIn }
        guard isInstagram(host) else { return .out(u) }
        let p = u.path.isEmpty ? "/" : u.path
        let seg = p.split(separator: "/").map(String.init)
        if seg.isEmpty { return .home }
        if signInPath(p) { return .signIn }
        switch seg[0] {
        case "direct": return .chats
        case "p", "reel", "reels", "tv": return seg.count >= 2 ? .shared : .locked
        case "stories": return seg.count >= 2 ? .shared : .locked
        default: return savedPath(p) ? .saved : sharedPath(p) ? .shared : .locked
        }
    }

    static func savedPath(_ path: String) -> Bool {
        let seg = path.split(separator: "/").map(String.init)
        return seg.count >= 2 && seg[1] == "saved" && !["direct", "p", "reel", "reels", "tv", "stories"].contains(seg[0])
    }

    static func storyPath(_ path: String) -> Bool { path.hasPrefix("/stories/") }

    static func storyUser(_ path: String) -> String {
        let seg = path.split(separator: "/").map(String.init)
        return seg.count >= 2 && seg[0] == "stories" ? seg[1].lowercased() : ""
    }

    static func profileUser(_ path: String) -> String {
        let seg = path.split(separator: "/").map(String.init)
        guard let name = seg.first?.lowercased(), seg.count <= 3, !notPeople.contains(name),
              name.range(of: "^[a-z0-9._]{1,30}$", options: .regularExpression) != nil else { return "" }
        return seg.count == 1 || profileTabs.contains(seg[1]) ? name : ""
    }
    private static let profileTabs: Set<String> = ["reels", "tagged", "reposts", "guides", "channel", "feed", "followers", "following"]
    private static let notPeople: Set<String> = ["direct", "explore", "reels", "reel", "p", "tv", "stories", "accounts", "about", "legal",
        "developer", "web", "emails", "challenge", "privacy", "your_activity", "settings", "notifications", "session", "oauth", "api", "graphql",
        "ajax", "static", "directory", "topics", "locations", "music", "audio", "create", "lite", "help", "terms", "auth_platform", "two_factor", "consent"]

    static func isList(_ path: String) -> Bool { path == "/direct" || path == "/direct/" || path.hasPrefix("/direct/inbox") }

    static func sharedPath(_ path: String) -> Bool {
        let seg = path.split(separator: "/").map(String.init)
        if seg.count >= 2, ["p", "reel", "reels", "tv"].contains(seg[0]) { return true }
        return seg.count >= 3 && seg[0] != "direct" && ["p", "reel", "tv"].contains(seg[1])
    }
}

struct InstaView: View {
    @ObservedObject private var insta = InstaWeb.shared
    @ObservedObject private var bar = TabState.shared
    @State private var asking = false
    @State private var why = false

    var body: some View {
        let full = !insta.atList, cover = full && insta.cover
        ZStack(alignment: .topLeading) {
            VStack(spacing: 0) {
                if full && insta.saved && !cover { ownTop("Saved") }
                if full && !insta.profile.isEmpty && !insta.saved && !cover { ownTop(insta.profile) }
                if insta.loadFailed {
                    HStack {
                        Text("Instagram didn’t load.").font(.subheadline)
                        Spacer()
                        Button("Retry") { insta.retryCurrent() }
                    }.padding()
                }
                InstaWebView()
                    .ignoresSafeArea(.all, edges: cover ? .all : [])
            }
            if cover {
                Button { insta.back() } label: {
                    Image(systemName: "xmark")
                        .font(.system(size: 15, weight: .semibold))
                        .foregroundStyle(.white)
                        .frame(width: 36, height: 36)
                        .background(Circle().fill(Color.black.opacity(0.6)))
                }
                .accessibilityLabel("Close")
                .padding(.leading, 12)
                .padding(.top, 8)
                .transition(.opacity)
            }
        }
        .padding(.top, full ? 0 : max(insta.top, 0))
        .background { if cover { Color.black.ignoresSafeArea() } }
        .overlay(alignment: .bottomTrailing) {
            if cover && !insta.storyAt.isEmpty {
                StorySaveButton(at: insta.storyAt).padding(.trailing, 12).padding(.bottom, 84)
            }
        }
        .statusBarHidden(cover)
        .overlay(alignment: .bottom) {
            if !insta.note.isEmpty {
                Text(insta.note)
                    .font(.system(size: 15, weight: .semibold))
                    .foregroundStyle(.white)
                    .padding(.horizontal, 16).padding(.vertical, 10)
                    .background(Pill().fill(Color.black.opacity(0.86)))
                    .multilineTextAlignment(.center)
                    .padding(.horizontal, 20)
                    .padding(.bottom, insta.storyAt.isEmpty ? 90 : 146)
                    .transition(.opacity)
                    .allowsHitTesting(false)
            }
        }
        .overlay(alignment: .topLeading) { if insta.menu { chipMenu } }
        .onChange(of: bar.instaShown) { _, on in if !on { insta.menu = false } }
        .modifier(StorySaveAsk())
        .confirmationDialog("Sign out of Instagram here?", isPresented: $asking, titleVisibility: .visible) {
            Button("Sign out", role: .destructive) { insta.signOut() }
        } message: {
            Text("Instagram's sign-in in Kosmos is removed. The Instagram app isn't changed.")
        }
        .alert("What went wrong", isPresented: $why) {
            Button("Copy") { UIPasteboard.general.string = insta.log.joined(separator: "\n") }
            Button("OK", role: .cancel) {}
        } message: {
            Text(insta.log.suffix(12).joined(separator: "\n"))
        }
    }

    private var chipMenu: some View {
        GeometryReader { geo in
            let w: CGFloat = 248
            let x = min(max(insta.menuAt.x, 12), max(geo.size.width - w - 12, 12))
            let y = insta.atList ? max(insta.menuAt.y, 0) + 6 : 56
            ZStack(alignment: .topLeading) {
                Color.black.opacity(0.001)
                    .ignoresSafeArea()
                    .onTapGesture { insta.menu = false }
                VStack(spacing: 0) {
                    menuRow("New message", "square.and.pencil") { insta.newMessage() }
                    menuRow("Reload", "arrow.clockwise") { insta.reload() }
                    if Downloads.settled { menuRow("Where stories save", "folder") { StorySaver.shared.pick() } }
                    if !insta.log.isEmpty { menuRow("What went wrong", "exclamationmark.bubble") { why = true } }
                    menuRow("Sign out of Instagram", "rectangle.portrait.and.arrow.right", red: true) { asking = true }
                }
                .padding(.vertical, 6)
                .frame(width: w)
                .background(RoundedRectangle(cornerRadius: Skin.r(16), style: .continuous).fill(Color.white))
                .shadow(color: .black.opacity(0.14), radius: 22, x: 0, y: 8)
                .offset(x: x, y: y)
            }
        }
    }

    private func menuRow(_ title: String, _ icon: String, red: Bool = false, _ act: @escaping () -> Void) -> some View {
        Button {
            insta.menu = false
            act()
        } label: {
            HStack(spacing: 12) {
                Image(systemName: icon)
                    .font(.system(size: 16, weight: .medium))
                    .frame(width: 22)
                Text(title).font(.system(size: 16, weight: .regular))
                Spacer(minLength: 0)
            }
            .foregroundStyle(red ? Skin.c(.red) : Color.black)
            .padding(.horizontal, 16)
            .frame(height: 44)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }

    private func ownTop(_ title: String) -> some View {
        ZStack {
            Text(title).font(.system(size: 17, weight: .semibold)).lineLimit(1).padding(.horizontal, 48)
            HStack {
                Button { insta.back() } label: {
                    Image(systemName: "chevron.left")
                        .font(.system(size: 19, weight: .semibold))
                        .frame(width: 44, height: 44)
                }
                .accessibilityLabel("Back")
                Spacer()
            }
        }
        .foregroundStyle(.black)
        .frame(height: 44)
        .padding(.horizontal, 4)
        .background(Color.white)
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
