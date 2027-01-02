import AVFoundation
import CoreMotion
import Network
import SafariServices
import SwiftUI
import UserNotifications
import WebKit
import WidgetKit

@main
struct MooApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) private var delegate
    init() {
        Background.register()
        _ = Places.shared
        UNUserNotificationCenter.current().delegate = NoticeTaps.shared
        UNUserNotificationCenter.current().setNotificationCategories([PlannedCalls.categories(), RtBedNote.categories()])
        _ = CallRing.shared
        LiveTimer.gymDone = { GymBook.shared.tickNext() }
        RtInputs.shared.begin()
        LiveTimer.dayAct = { tag, act in await RoutineStore.shared.liveButton(tag, act) }
    }
    var body: some Scene { WindowGroup { first } }

    @ViewBuilder private var first: some View {
        #if targetEnvironment(simulator)
        if Shots.on { ShotView() } else { Root() }
        #else
        Root()
        #endif
    }
}

final class NoticeTaps: NSObject, UNUserNotificationCenterDelegate {
    static let shared = NoticeTaps()

    func userNotificationCenter(_ c: UNUserNotificationCenter, willPresent n: UNNotification,
                                withCompletionHandler done: @escaping (UNNotificationPresentationOptions) -> Void) {
        let chat = n.request.content.userInfo["chat"] is String
        let tool = n.request.identifier.hasPrefix("tools.")
        if n.request.identifier == CallRing.ringNow {
            done([.banner, .list, .sound])
            return
        }
        if n.request.content.userInfo["call"] is String {
            Task { @MainActor in
                await CallRing.shared.check()
                done([])
            }
            return
        }
        Task { @MainActor in
            let tab = MooLink.shared.tab
            if chat && tab == "moo" { done([]); return }
            if tool && tab == "tools" { done([.sound, .list]); return }
            done([.banner, .list, .sound])
        }
    }

    func userNotificationCenter(_ c: UNUserNotificationCenter, didReceive r: UNNotificationResponse,
                                withCompletionHandler done: @escaping () -> Void) {
        let info = r.notification.request.content.userInfo
        let chat = info["chat"] as? String, gym = info["gym"] as? String, open = info["open"] as? String
        if let call = info["call"] as? String {
            let action = r.actionIdentifier, now = r.notification.request.identifier == "moo.callnow"
            Task { @MainActor in
                if action == PlannedCalls.decline {
                    await CallRing.shared.declineFromAlert()
                } else if !now {
                    await CallRing.shared.answerFromAlert(chat: call)
                }
                done()
            }
            return
        }
        if r.actionIdentifier == RtBedNote.go, let day = RtBedNote.night(open) {
            Task { @MainActor in
                await RtBedNote.went(day)
                done()
            }
            return
        }
        Task { @MainActor in
            if let o = open { MooRoute.open(o); done(); return }
            if chat != nil || gym != nil { TabState.shared.pc = false }
            if let id = chat {
                MooLink.shared.openChat = id
                MooLink.shared.tab = "moo"
                NotificationCenter.default.post(name: .mooOpenChat, object: nil)
            } else if gym != nil {
                GymStart.open()
            }
            done()
        }
    }
}

struct HighlightArticle: Identifiable {
    let id: Int
    let url: URL

    init?(id: Int, link: String) {
        guard let url = URL(string: link), url.scheme?.lowercased() == "https",
              let host = url.host, !host.isEmpty, url.user == nil, url.password == nil else { return nil }
        self.id = id
        self.url = url
    }
}

private struct HighlightReader: UIViewControllerRepresentable {
    let article: HighlightArticle
    @Environment(\.dismiss) private var dismiss

    final class Coordinator: NSObject, SFSafariViewControllerDelegate {
        let close: DismissAction
        init(close: DismissAction) { self.close = close }
        func safariViewControllerDidFinish(_ controller: SFSafariViewController) { close() }
    }

    func makeCoordinator() -> Coordinator { Coordinator(close: dismiss) }
    func makeUIViewController(context: Context) -> SFSafariViewController {
        let configuration = SFSafariViewController.Configuration()
        configuration.entersReaderIfAvailable = true
        let reader = SFSafariViewController(url: article.url, configuration: configuration)
        reader.dismissButtonStyle = .close
        reader.delegate = context.coordinator
        return reader
    }
    func updateUIViewController(_ controller: SFSafariViewController, context: Context) {}
}

@MainActor
final class TabState: ObservableObject {
    static let shared = TabState()
    @Published var tab = "chats"
    @Published var pc = false
    @Published var bar = true
    @Published var inCall = false
    @Published var article: HighlightArticle?
    private var readingID: Int?

    func readArticle(_ link: String, id: Int) {
        guard story, readingID == nil, MooLink.shared.tab == "moo",
              let item = HighlightArticle(id: id, link: link) else {
            web?.evaluateJavaScript("window.MooIOS?.articleClosed?.(\(id), false)")
            return
        }
        readingID = id
        article = item
    }

    func articleClosed() {
        guard let id = readingID else { return }
        readingID = nil
        web?.evaluateJavaScript("window.MooIOS?.articleClosed?.(\(id), true)")
    }

    @Published var story = false
    @Published var webOpened = false
    @Published var webSheet = false
    @Published var webPage: String?
    @Published var webAway = false
    static let native: Set<String> = ["updates", "health", "you"]
    var nativePage: Bool { Skin.v2 && Self.native.contains(tab) && bar && webPage != tab && !webOpened && !webSheet && !webAway && !inCall && !gymFull }
    @Published var gymFull = false
    @Published var tool: String?
    @Published var pulse = false
    @Published var insta = false
    @Published var instaChat = false
    @Published var instaCover = false
    var instaShown: Bool { insta && tab == "chats" && bar && !pc && !pulse && !money && !inCall }
    @Published var pcFocus: String?
    @Published var money = false
    @Published var moneyOpened = false
    @Published private(set) var whiteTops: Set<String> = ["updates"]
    func whiteTop(_ tab: String, _ on: Bool) {
        guard whiteTops.contains(tab) != on else { return }
        if on { whiteTops.insert(tab) } else { whiteTops.remove(tab) }
    }
    @Published var gym = false
    @Published var chats = ""
    @Published var updates = ""
    @Published var me: UIImage? = UserDefaults.standard.data(forKey: "moo.me").flatMap(UIImage.init(data:))
    weak var web: WKWebView?
    static let logo = UIImage(contentsOfFile: Bundled.root.appendingPathComponent("site/icon-180.png").path)

    var lit: String { pc ? "you" : money ? "money" : tab }

    func dismissPageDrawers() {
        web?.evaluateJavaScript("window.dispatchEvent(new Event('kosmos:tabchange'))")
    }

    func select(_ key: String) {
        dismissPageDrawers()
        let link = MooLink.shared
        if ["pc", "tools", "widgets", "body", "goal", "here", "deadlines", "routine", "alarms", "timer"].contains(link.tab) {
            link.tab = "moo"
        }
        UISelectionFeedbackGenerator().selectionChanged()
        if Skin.v2 {
            V2Bar.shared.set(false)
            V2Web.close()
            if key == lit { NotificationCenter.default.post(name: .v2Top, object: nil) }
            if webAway, let w = web, let home = URL(string: "/", relativeTo: w.url)?.absoluteURL { w.load(URLRequest(url: home)) }
        }
        if gym {
            withAnimation(.snappy(duration: 0.25)) { gym = false }
            if key == "health" && lit == "health" { return }
        }
        if pulse {
            withAnimation(.snappy(duration: 0.25)) { pulse = false }
            if key == "chats" && lit == "chats" { return }
        }
        if key == lit && !pc && key != "money" {
            web?.evaluateJavaScript("""
            if (window.MooUI && window.MooUI.tab) window.MooUI.tab('\(key)');
            ["uiPage", "chatList"].forEach(id => { const e = document.getElementById(id); if (e && e.offsetParent) e.scrollTo({ top: 0, behavior: "smooth" }); })
            """)
            return
        }
        withAnimation(.snappy(duration: 0.25)) { pc = key == "pc"; money = key == "money" }
        if key == "pc" || key == "money" { return }
        tab = key
        web?.evaluateJavaScript("window.MooUI && window.MooUI.tab && window.MooUI.tab('\(key)')")
        if key == "you" { tellMoney() }
        if key == "updates" { tellDeadlines(); RoutineStore.shared.tellPage() }
        if key == "health" { tellGoal(); tellGymCard(); HealthLog.handle(["ask": true]) }
    }

    func tellGoal() {
        let store = BodyStore.shared
        if store.loadedAt.map({ Date().timeIntervalSince($0) > 600 }) ?? true {
            Task { await store.load(); self.sendGoal() }
        }
        sendGoal()
    }

    private func sendGoal() {
        let d: [String: Any] = BodyStore.shared.estimate?.forPage ?? [:]
        guard let data = try? JSONSerialization.data(withJSONObject: d), let json = String(data: data, encoding: .utf8) else { return }
        web?.evaluateJavaScript("window.__mooGoal = \(json); dispatchEvent(new Event('moo:goal'))")
    }

    func tellDeadlines() {
        guard let data = try? JSONSerialization.data(withJSONObject: Deadlines.shared.forPage),
              let json = String(data: data, encoding: .utf8) else { return }
        web?.evaluateJavaScript("window.__mooDeadlines = \(json); dispatchEvent(new Event('moo:deadlines'))")
    }

    func tellRoutine(_ json: String) {
        web?.evaluateJavaScript("window.__mooRoutine = \(json); dispatchEvent(new Event('moo:deadlines'))")
        Task { await Deadlines.shared.sync() }
    }

    func tellInsta() {
        web?.evaluateJavaScript("window.__mooInsta = \(InstaWeb.shared.unread); dispatchEvent(new Event('moo:insta'))")
    }

    func tellPulse() {
        let n = PulseKey.ready ? PulseInbox.shared.unread : 0
        web?.evaluateJavaScript("window.__mooPulse = \(n); dispatchEvent(new Event('moo:pulse'))")
    }

    func tellBrief() {
        let b = BriefStore.shared
        web?.evaluateJavaScript("window.__mooBrief = \(b.open(b.today)); dispatchEvent(new Event('moo:brief'))")
    }

    func tellGym() {
        web?.evaluateJavaScript("window.__mxAtGym = \(Places.shared.atGym); dispatchEvent(new Event('moo:atgym'))")
        tellGymCard()
    }

    func tellGymCard() {
        guard let data = try? JSONSerialization.data(withJSONObject: GymBook.shared.forPage),
              let json = String(data: data, encoding: .utf8) else { return }
        web?.evaluateJavaScript("window.__mooGym = \(json); dispatchEvent(new Event('moo:gym'))")
    }

    func tellMoney() {
        YouTotals.tell()
        let st = MoneyStats(book: MoneyStore.shared.book, month: Date())
        let link = MooLink.shared
        let d: [String: Any] = ["spent": st.spent, "earned": st.earned, "budget": st.budget, "count": st.outs.count,
                                "pc": link.paired && link.status != nil ? (link.on ? "on" : "off") : "",
                                "top": st.slices.first.map { MoneyKind.of($0.id).name } ?? "",
                                "here": Here.shared.forPage,
                                "month": Date().formatted(.dateTime.month(.wide))]
        guard let data = try? JSONSerialization.data(withJSONObject: d), let json = String(data: data, encoding: .utf8) else { return }
        web?.evaluateJavaScript("window.__mooMoney = \(json); dispatchEvent(new Event('moo:money'))")
        if tab == "you" { Here.shared.refresh() }
    }

    private var pills: Set<String> = []
    @Published var pilled = false
    func pill(_ name: String, _ on: Bool) {
        let was = pills.isEmpty
        if on { pills.insert(name) } else { pills.remove(name) }
        guard pills.isEmpty != was else { return }
        pilled = !pills.isEmpty
        tellPill()
    }
    private func tellPill() { web?.evaluateJavaScript("document.documentElement.classList.toggle('mx-pill', \(!pills.isEmpty))") }

    func take(_ d: [String: Any]) {
        if let t = d["tabs"] as? [String: Any] {
            let was = tab
            if !pills.isEmpty { tellPill() }
            if let k = t["tab"] as? String, !k.isEmpty { tab = k }
            if tab == "gym" {
                tab = "health"
                web?.evaluateJavaScript("window.MooUI && window.MooUI.tab && window.MooUI.tab('health')")
                withAnimation(.snappy(duration: 0.25)) { gym = true }
            }
            if tab == "you" { tellMoney() }
            if tab == "updates" && was != "updates" { tellDeadlines(); RoutineStore.shared.tellPage() }
            if (tab == "gym" || tab == "health") && was != tab { tellGoal(); tellGymCard(); HealthLog.handle(["ask": true]) }
            bar = (t["bar"] as? Bool) ?? bar
            if pulse && (tab != "chats" || !bar) { pulse = false }
            chats = (t["chats"] as? String) ?? ""
            updates = PulseStore.shared.badge ?? ((t["updates"] as? String) ?? "")
        }
        if let c = d["call"] as? Bool { inCall = c; if c { pc = false; StoryStage.drop(); RtInputs.shared.close() } }
        if let s = d["me"] as? String {
            if let i = s.range(of: "base64,"), let data = Data(base64Encoded: String(s[i.upperBound...])),
               let img = UIImage(data: data) {
                me = img
                UserDefaults.standard.set(data, forKey: "moo.me")
            } else {
                me = nil
                UserDefaults.standard.removeObject(forKey: "moo.me")
            }
        }
    }
}

struct Root: View {
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var bar = TabState.shared
    @ObservedObject private var pulse = PulseStore.shared
    @ObservedObject private var look = Look.shared
    @ObservedObject private var design = Design.shared
    @ObservedObject private var gym = GymBook.shared
    @Environment(\.scenePhase) private var phase
    @Environment(\.colorScheme) private var scheme
    @State private var sharedItem: SharedItem?
    @State private var keyboard = false

    @ViewBuilder private var nudge: some View {
        if showBar && gym.live != nil {
            if link.tab != "gymlive" && link.tab != "gymstart" { GymMiniBar() }
        } else if showBar {
            RtMiniBar(activity: bar.lit == "updates", gymPage: bar.gym && bar.lit == "health")
        }
    }

    private var showBar: Bool { bar.bar && !bar.inCall && !bar.story && !bar.gymFull && !keyboard && !(bar.instaShown && bar.instaChat) }

    var body: some View {
        VStack(spacing: 0) {
            window
                .overlay(alignment: .bottom) {
                    if design.v2 { V2NowFeed() } else { nudge.padding(.bottom, 12) }
                }
            if showBar && !design.v2 { MooTabBar(state: bar) }
        }
        .overlay(alignment: .bottom) {
            if design.v2 {
                VStack(spacing: 10) {
                    nudge
                    if showBar { V2TabBar(state: bar).transition(.move(edge: .bottom).combined(with: .opacity)) }
                }
                .animation(.snappy(duration: 0.25), value: showBar)
                .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .bottom)
                .ignoresSafeArea(.container, edges: .bottom)
            }
        }
        .background { base.ignoresSafeArea() }
        .onAppear { clock() }
        .onChange(of: darkClock) { _, _ in clock() }
        .onChange(of: link.tab) { _, _ in clock() }
        .tint(bar.lit == "money" ? Color.primary : look.accent(for: bar.lit).color)
        .onChange(of: bar.lit) { _, _ in look.push() }
        .sheet(isPresented: cover("pc")) { PCView().presentationDragIndicator(.visible) }
        .sheet(isPresented: cover("setup")) { SetupView().presentationDragIndicator(.visible) }
        .sheet(isPresented: cover("tools"), onDismiss: { HealthLog.tell() }) {
            ToolsHub(start: bar.tool).presentationDragIndicator(.visible)
        }
        .sheet(isPresented: cover("widgets")) { WidgetsView().presentationDragIndicator(.visible) }
        .sheet(isPresented: cover("body")) { BodyView().presentationDragIndicator(.visible) }
        .sheet(isPresented: cover("goal")) { GoalPlanSheet().presentationDragIndicator(.visible) }
        .sheet(isPresented: cover("here")) { HereSheet().presentationDragIndicator(.visible) }
        .sheet(isPresented: cover("deadlines")) { DeadlinesView().presentationDragIndicator(.visible) }
        .sheet(isPresented: cover("alarmask")) { AlarmAnswerSheet().presentationDragIndicator(.visible) }
        .sheet(isPresented: cover("routine")) { RoutinePage().presentationDragIndicator(.visible) }
        .sheet(isPresented: cover("routineask")) { RoutineAsk().presentationDragIndicator(.visible) }
        .sheet(isPresented: cover("alarms")) { NavigationStack { RtAlarms(close: true) }.presentationDragIndicator(.visible) }
        .sheet(isPresented: cover("timer")) { RtTimerSheet().presentationDragIndicator(.visible) }
        .fullScreenCover(isPresented: cover("video")) { VideoCall() }
        .fullScreenCover(isPresented: covers(["gymstart", "gymlive"])) { GymCover() }
        .fullScreenCover(isPresented: cover("pulsechat")) { PulseChatView() }
        .fullScreenCover(isPresented: cover("gmailchat")) { GmailChatView() }
        .fullScreenCover(isPresented: cover("brief")) { BriefPage() }
        .fullScreenCover(isPresented: cover("chief")) { ChiefChat() }
        .fullScreenCover(isPresented: cover("reels")) { SavedReelsView() }
        .onReceive(NotificationCenter.default.publisher(for: UIResponder.keyboardWillShowNotification)) { _ in keyboard = true }
        .onReceive(NotificationCenter.default.publisher(for: UIResponder.keyboardWillHideNotification)) { _ in keyboard = false }
        .onChange(of: phase) { _, p in
            if p == .active { checkRoutineControl(); if sharedItem == nil { sharedItem = SharedItem.next() }; link.start(); Task { await DayCalendar.shared.resume() } } else { link.stop() }
            if p == .active { RoutineStore.shared.settleDay(); RoutineStore.shared.closeOver(); RoutineStore.shared.live(); RoutineAlarms.shared.reschedule(); Task { await RoutineStore.shared.flush() } }
            if p == .active { RoutineKeep.shared.end(); RoutineSync.shared.start() } else if p == .background { RoutineSync.shared.stop(); RoutineKeep.shared.begin() }
            if p == .active {
                PulseStore.shared.start()
                let waiting = RoutineStore.shared.toAnswer().filter { $0.start + 15 <= RTime.nowRel() }
                if waiting.count >= 2 { Attention.check("alarms",RTime.today() + waiting[0].key, Date(),"") }
            } else { PulseStore.shared.stop() }
            if p == .active { MarketsStory.wake(); StoryDay.shared.wake() }
            if p == .active { SlackStore.shared.start() } else if p == .background { SlackStore.shared.stop() }
            if p == .active { GmailStore.shared.foreground() }
            if p == .background { Background.schedule() }
            if p == .active { Places.shared.checkGym() }
            if p == .active { GymBook.shared.closeStale(); Task { await GymBook.shared.sync() } }
            if p == .active { GymStart.cameToFront() }
            if p == .active { LiveTimer.sweep() }
            if p == .active { InstaWeb.shared.warm() }
            if p == .active { ReelStore.shared.wake() }
            if p == .active { BriefStore.shared.load(); BriefNote.plan(); TabState.shared.tellBrief() }
            if p == .active { ChiefFill.run(); ChiefFill.tell(); ChiefStore.shared.front() }
        }
        .onChange(of: bar.inCall) { _, c in
            if !c { GymStart.cameToFront() }
        }
        .onChange(of: link.tab) { _, t in
            if t != "moo" { bar.article = nil }
            if t == "moo" { GymStart.cameToFront() }
        }
        .onChange(of: link.on) { _, on in
            if on { Task { await GymBook.shared.sync() } }
        }
        .onAppear {
            if !link.paired && link.tab == "moo" { link.tab = "setup" }
            link.start()
            if link.paired && UserDefaults.standard.bool(forKey:"routine.focus") { MooRoute.open("routine") }
            PulseStore.shared.start()
            SlackStore.shared.start()
            RoutineSync.shared.start()
            GmailStore.shared.start()
            LiveTimer.sweep()
            UIApplication.shared.shortcutItems = QuickActions.items
            if let p = QuickActions.pending {
                QuickActions.pending = nil
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.8) { QuickActions.run(p) }
            }
            DispatchQueue.main.asyncAfter(deadline: .now() + 1.2) { GymStart.cameToFront() }
            DispatchQueue.main.asyncAfter(deadline: .now() + 3) { InstaWeb.shared.warm() }
        }
        .onOpenURL { open($0) }
        .task { sharedItem = SharedItem.next(); checkRoutineControl() }
        .onReceive(NotificationCenter.default.publisher(for:Notification.Name("open.routine"))) { _ in checkRoutineControl() }
        .sheet(item: $bar.article, onDismiss: bar.articleClosed) { article in
            HighlightReader(article: article)
                .ignoresSafeArea(edges: .bottom)
                .presentationDragIndicator(.visible)
        }
        .sheet(item:$sharedItem) { item in SharedReview(item:item) }
        .sheet(item: $pulse.editing) { TodoSheet(draft: $0) }
        .fullScreenCover(item: $pulse.story) { StoryView(open: $0) }
    }

    private func checkRoutineControl() {
        guard let d = MooGroup.defaults else { return }
        for key in ["routine","money","pc","away","brief"] {
            let at = d.double(forKey:"open."+key)
            if abs(Date().timeIntervalSince1970 - at) < 30 {
                d.removeObject(forKey:"open."+key)
                MooRoute.open(key)
                break
            }
        }
    }
    private func open(_ url: URL) { MooRoute.open(url) }

    private var opened: Bool {
        if bar.pc || bar.gym && bar.tab == "health" { return true }
        if bar.money { return bar.moneyOpened }
        if bar.pulse && bar.tab == "chats" || bar.instaShown { return false }
        return bar.webOpened || bar.webPage == bar.tab
    }

    private var darkTop: Bool {
        if opened { return true }
        return (bar.money || bar.nativePage) && !bar.whiteTops.contains(bar.lit)
    }

    private var base: Color {
        guard design.v2 else { return .black }
        return bar.inCall || bar.story ? .black : darkTop ? Skin.top : Skin.page
    }

    private var darkClock: Bool {
        design.v2 && scheme == .light && !darkTop && !bar.inCall && !bar.story
            && !["pulsechat", "gmailchat", "brief", "chief", "reels", "video", "gymstart", "gymlive"].contains(link.tab)
    }

    private func clock() { StatusBar.base(dark: darkClock) }

    private var room: CGFloat { (bar.pilled && showBar ? 76 : 0) + (design.v2 && showBar ? V2.room : 0) }

    private var content: some View {
        ZStack {
            VStack(spacing: 0) {
                WebPage(path: "/")
                    .ignoresSafeArea(.container, edges: edges)
            }
            if design.v2 { V2WebTop(bar: bar); V2Pages(bar: bar, room: room) }
            if bar.pulse && bar.tab == "chats" && !bar.pc && !bar.inCall { PulseView().environment(\.topKind, .tab).id(design.v2).safeAreaPadding(.bottom, room).transition(.opacity) }
            if bar.instaShown { InstaView().transition(.opacity) }
            if bar.pc && !bar.inCall { PCView(inTab: true).id(design.v2).safeAreaPadding(.bottom, room).transition(.opacity) }
            if bar.money && !bar.pc && !bar.inCall { NavigationStack { money }.id(design.v2).safeAreaPadding(.bottom, room).transition(.opacity) }
            if bar.gym && bar.tab == "health" && !bar.pc && !bar.money && !bar.inCall { GymHome().id(design.v2).safeAreaPadding(.bottom, room).transition(.opacity) }
        }
    }

    @ViewBuilder private var money: some View {
        if design.v2 { V2Money() } else { MoneyTool(inTab: true) }
    }

    private var blackTop: Bool { !bar.inCall && !(bar.instaShown && bar.instaCover) }

    private var window: some View {
        let v2 = design.v2
        let r: CGFloat = showBar && !v2 ? 32 : 0
        let t: CGFloat = blackTop && !v2 ? 24 : 0
        let shape = UnevenRoundedRectangle(topLeadingRadius: t, bottomLeadingRadius: r, bottomTrailingRadius: r,
                                           topTrailingRadius: t, style: .continuous)
        return content
            .background(v2 ? base : Color(uiColor: .systemBackground))
            .mask { shape.padding(.top, blackTop && !v2 ? 0 : -600).padding(.bottom, showBar && !v2 ? 0 : -200) }
            .overlay {
                if showBar && !v2 && scheme == .dark {
                    shape.stroke(Color.white.opacity(0.16), lineWidth: 1)
                        .mask(VStack(spacing: 0) { Spacer(minLength: 0); Rectangle().frame(height: r + 4) })
                        .allowsHitTesting(false)
                }
            }
    }

    private var edges: Edge.Set {
        var e: Edge.Set = []
        if !blackTop { e.insert(.top) }
        if !showBar || design.v2 { e.insert(.bottom) }
        return e
    }

    private func cover(_ name: String) -> Binding<Bool> {
        Binding(get: { link.tab == name }, set: { on in
            if !on && link.tab == name { link.tab = link.paired || name == "setup" ? "moo" : "setup" }
        })
    }

    private func covers(_ names: Set<String>) -> Binding<Bool> {
        Binding(get: { names.contains(link.tab) }, set: { on in
            if !on && names.contains(link.tab) { link.tab = "moo" }
        })
    }
}

@MainActor
enum StatusBar {
    static func hide(_ on: Bool) { UIApplication.shared.isStatusBarHidden = on }

    private static var dark = false
    static func base(dark on: Bool) { dark = on; back() }
    static func light() { UIApplication.shared.statusBarStyle = .lightContent }
    static func back() { UIApplication.shared.statusBarStyle = dark ? .darkContent : .lightContent }
}

@MainActor
enum MooRoute {
    private static let free: Set<String> = ["moo", "setup", "tools", "widgets", "gymstart", "gymlive", "body", "goal", "reels", "routine", "alarms", "timer", "brief", "chief"]

    static func open(_ url: URL) {
        guard url.scheme == "mooapp", let key = url.host else { return }
        open(key == "away" ? "brief" : key + url.path)
    }

    static func open(_ what: String) {
        StoryStage.drop()
        let link = MooLink.shared, bar = TabState.shared
        let parts = what.split(separator: "/").map(String.init)
        guard let key = parts.first, free.contains(link.tab) else { return }
        if key != "routine" { RtInputs.shared.close() }
        if ["money", "pc", "chats", "updates", "health", "journal", "gym", "pulse", "todo"].contains(key) {
            bar.dismissPageDrawers()
        }
        switch key {
        case "tools":
            bar.tool = parts.count > 1 ? parts[1] : nil
            link.tab = "tools"
        case "widgets":
            link.tab = "widgets"
        case "gymstart":
            GymStart.open()
        case "gymlive":
            GymStart.openLive()
        case "gym":
            guard link.paired else { return }
            GymStart.openGymPage()
        case "deadlines":
            let sub = parts.count > 1 ? parts[1] : ""
            Deadlines.shared.startNew = sub == "new"
            if !sub.isEmpty && sub != "new" { Deadlines.shared.openId = sub }
            link.tab = "deadlines"
        case "routine":
            if parts.count > 3, parts[3] == "start", RoutineStore.shared.startNow(parts[1], id: parts[2]) { return }
            if parts.count > 3, parts[3] == "more" { RoutineStore.shared.more(parts[1], id: parts[2]); return }
            if parts.count > 3, parts[3] == "cancel", let b = RoutineStore.shared.blocks(parts[1]).first(where: { $0.id == parts[2] }),
               !RoutineStore.shared.drop(parts[1], b) { return }

            if parts.count == 3 || parts.count == 4 && parts[3] == "details", RtInputs.shared.takes(parts[1], parts[2]) { return }
            RtInputs.shared.close()
            if parts.count == 3, let b = RoutineStore.shared.blocks(parts[1]).first(where: { $0.id == parts[2] }), GymRoom.opens(parts[1], b) {
                GymStart.openGymPage()
                return
            }
            if parts.count > 2 {
                RoutineStore.shared.askDay = parts[1]
                RoutineStore.shared.askBlock = parts[2]
                let what = parts.count > 3 && parts[3] == "alarm" ? "why" : parts.count > 3 ? parts[3] : ""
                RoutineStore.shared.askWhat = ["why", "cancel", "details"].contains(what) ? what : ""
                link.tab = "routineask"
            } else { link.tab = "routine" }
        case "alarms":
            link.tab = "alarms"
        case "timer":
            link.tab = "timer"
        case "here":
            link.tab = "here"
        case "reels":
            link.tab = "reels"
        case "brief", "away":
            if key == "away" {
                BriefStore.shared.setAway(!BriefStore.shared.away.on)
            }
            BriefStore.shared.ask = parts.count > 1 && BriefDay.valid(parts[1]) ? parts[1] : BriefStore.shared.today
            link.tab = "brief"
        case "chief":
            ChiefChat.call = parts.count > 1 && parts[1] == "call"
            link.tab = "chief"
        case "pulsechat", "gmailchat":
            link.tab = key
        case "body", "goal":
            guard link.paired else { return }
            link.tab = key
        case "todo":
            guard link.paired else { return }
            let wait: UInt64 = link.tab == "moo" ? 250_000_000 : 700_000_000
            link.tab = "moo"
            bar.pc = false
            bar.money = false
            bar.tab = "updates"
            link.route = "tab:updates"
            NotificationCenter.default.post(name: .mooRoute, object: nil)
            guard PulseStore.shared.hasKey else { return }
            Task { @MainActor in
                try? await Task.sleep(nanoseconds: wait)
                if PulseStore.shared.editing == nil { PulseStore.shared.editing = TodoDraft() }
            }
        case "money":
            link.tab = "moo"
            bar.pc = false
            bar.pulse = false
            withAnimation(.snappy(duration: 0.25)) { bar.money = true }
            if parts.count > 1, parts[1] == "markets" { Markets.shared.wanted = true }
        case "pulse":
            guard link.paired else { return }
            if parts.count > 1 {
                let work = parts[1] == "work"
                UserDefaults.standard.set(work ? 1 : 0, forKey: "pulse.segment")
                if work {
                    UserDefaults.standard.set(PulseFilter.assigned.rawValue, forKey: "pulse.filter")
                    UserDefaults.standard.set("", forKey: "pulse.project")
                    UserDefaults.standard.set(false, forKey: "pulse.hot")
                }
            }
            link.tab = "moo"
            bar.pc = false
            bar.money = false
            let away = bar.tab != "chats"
            if away {
                bar.tab = "chats"
                link.route = "tab:chats"
                NotificationCenter.default.post(name: .mooRoute, object: nil)
            }
            Task { @MainActor in
                if away { try? await Task.sleep(nanoseconds: 600_000_000) }
                withAnimation(.snappy(duration: 0.25)) { bar.pulse = true }
            }
        case "insta", "instasaved", "instareel":
            link.tab = "moo"
            bar.pc = false
            bar.money = false
            bar.pulse = false
            let away = bar.tab != "chats"
            if away {
                bar.tab = "chats"
                link.route = "tab:chats"
                NotificationCenter.default.post(name: .mooRoute, object: nil)
            }
            Task { @MainActor in
                if away { try? await Task.sleep(nanoseconds: 600_000_000) }
                bar.web?.evaluateJavaScript("window.iosChip && window.iosChip('insta')", completionHandler: nil)
                guard key != "insta" else { return }
                for _ in 0..<20 where InstaWeb.shared.web == nil { try? await Task.sleep(nanoseconds: 150_000_000) }
                if key == "instasaved" { InstaWeb.shared.openSaved() } else if parts.count > 1 { InstaWeb.shared.openReel(parts[1]) }
            }
        case "pc", "chats", "updates", "health", "journal":
            guard link.paired else { return }
            link.tab = "moo"
            bar.money = false
            bar.gym = false
            if key == "pc" {
                bar.pc = true
                if parts.count > 1 { bar.pcFocus = parts[1] }
                return
            }
            bar.pc = false
            bar.tab = key == "journal" ? "you" : key
            link.route = "tab:" + key
            if key == "chats" && parts.count > 1 && parts[1] == "slack" {
                bar.pulse = false
                link.route = "chats-slack"
            }
            NotificationCenter.default.post(name: .mooRoute, object: nil)
        default:
            return
        }
    }
}

final class AppDelegate: NSObject, UIApplicationDelegate {
    func application(_ a: UIApplication, configurationForConnecting s: UISceneSession,
                     options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        if let item = options.shortcutItem { QuickActions.pending = item.type }
        let c = UISceneConfiguration(name: nil, sessionRole: s.role)
        c.delegateClass = SceneDelegate.self
        return c
    }

    func application(_ a: UIApplication, supportedInterfaceOrientationsFor window: UIWindow?) -> UIInterfaceOrientationMask {
        Orient.mask
    }
}

final class SceneDelegate: NSObject, UIWindowSceneDelegate {
    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        if let item = connectionOptions.shortcutItem { QuickActions.pending = item.type }
    }

    func windowScene(_ w: UIWindowScene, performActionFor item: UIApplicationShortcutItem,
                     completionHandler: @escaping (Bool) -> Void) {
        Task { @MainActor in QuickActions.run(item.type) }
        completionHandler(true)
    }
}

enum QuickActions {
    static var pending: String?

    @MainActor static func run(_ type: String) {
        let what = type.hasPrefix("app.moo.") ? String(type.dropFirst(8)) : type
        MooRoute.open(what == "gym" ? "gymstart" : what)
    }

    static let items: [UIApplicationShortcutItem] = [
        UIApplicationShortcutItem(type: "app.moo.tools/rest", localizedTitle: "Rest timer", localizedSubtitle: nil,
                                  icon: UIApplicationShortcutIcon(systemImageName: "timer")),
        UIApplicationShortcutItem(type: "app.moo.gym", localizedTitle: "Gym", localizedSubtitle: nil,
                                  icon: UIApplicationShortcutIcon(systemImageName: "dumbbell")),
        UIApplicationShortcutItem(type: "app.moo.tools", localizedTitle: "Tools", localizedSubtitle: nil,
                                  icon: UIApplicationShortcutIcon(systemImageName: "wrench.and.screwdriver")),
        UIApplicationShortcutItem(type: "app.moo.widgets", localizedTitle: "Widgets", localizedSubtitle: nil,
                                  icon: UIApplicationShortcutIcon(systemImageName: "square.grid.2x2"))
    ]
}

enum LiquidGlass {
    static var on: Bool { if #available(iOS 26.0, *) { return true } else { return false } }
}

extension View {
    @ViewBuilder func glass<S: Shape>(_ shape: S, tint: Color? = nil, fallback: Color? = nil) -> some View {
        if #available(iOS 26.0, *) {
            self.glassEffect(tint.map { Glass.regular.tint($0) } ?? Glass.regular, in: shape)
        } else if let f = fallback {
            self.background(shape.fill(f))
        } else {
            self.background(.ultraThinMaterial, in: shape)
        }
    }
}

struct PressStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed ? 0.9 : 1)
            .opacity(configuration.isPressed ? 0.75 : 1)
            .animation(.easeOut(duration: 0.12), value: configuration.isPressed)
    }
}

struct MooTabBar: View {
    @ObservedObject var state: TabState
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var look = Look.shared

    var body: some View {
        HStack(spacing: 0) {
            item("chats", "Chats", "bubble.left.and.bubble.right.fill", state.chats)
            item("health", "Health", "heart.fill", "")
            item("updates", "Activity", "circle.dashed.inset.filled", state.updates)
            item("money", "Money", "indianrupeesign.circle.fill", "")
            you
        }
        .padding(.horizontal, 10)
        .frame(height: 62)
        .frame(maxWidth: .infinity)
        .background(Color.black.ignoresSafeArea(edges: .bottom))
        .animation(.snappy(duration: 0.22), value: state.lit)
    }

    private func cell<Icon: View>(_ key: String, _ label: String, _ says: String, @ViewBuilder icon: () -> Icon) -> some View {
        let lit = state.lit == key
        return Button { state.select(key) } label: {
            icon()
                .foregroundStyle(lit ? litColor(key) : Color.white.opacity(0.42))
                .scaleEffect(lit ? 1.06 : 1)
                .frame(maxWidth: .infinity, maxHeight: .infinity)
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel(says)
        .accessibilityAddTraits(lit ? .isSelected : [])
    }

    private func litColor(_ key: String) -> Color { .white }

    private var pcItem: some View {
        cell("pc", "PC", link.on ? "PC, on" : "PC, off") {
            Image(systemName: "desktopcomputer")
                .font(.system(size: 21, weight: .semibold))
                .frame(height: 28)
                .overlay(alignment: .topTrailing) {
                    Circle().fill(link.on ? look.accent.color : Color.red.opacity(0.9))
                        .frame(width: 9, height: 9)
                        .overlay(Circle().stroke(Color.black, lineWidth: 1.5))
                        .offset(x: 5, y: -1)
                        .opacity(link.paired && link.status != nil ? 1 : 0)
                }
        }
    }

    private func item(_ key: String, _ label: String, _ symbol: String, _ badge: String) -> some View {
        cell(key, label, badge.isEmpty ? label : "\(label), \(badge)") {
            Image(systemName: symbol)
                .font(.system(size: 21, weight: .semibold))
                .frame(height: 28)
                .overlay(alignment: .topTrailing) { badgeView(badge) }
        }
    }

    @ViewBuilder private func badgeView(_ n: String) -> some View {
        if !n.isEmpty {
            Text(n).font(.system(size: 11, weight: .semibold)).monospacedDigit().foregroundStyle(.white)
                .padding(.horizontal, 5).frame(minWidth: 18, minHeight: 18)
                .background(Pill().fill(look.accent.deep))
                .fixedSize()
                .offset(x: 12, y: -6)
        }
    }

    private var you: some View {
        let lit = state.lit == "you"
        return cell("you", "You", "You") {
            Group {
                if let img = state.me ?? TabState.logo {
                    Image(uiImage: img).resizable().scaledToFill()
                } else {
                    Image(systemName: "person.crop.circle.fill").resizable().scaledToFit()
                }
            }
            .frame(width: 26, height: 26)
            .clipShape(Circle())
            .opacity(lit ? 1 : 0.55)
            .padding(2.5)
            .overlay(Circle().strokeBorder(lit ? litColor("you") : Color.clear, lineWidth: 1.5))
        }
    }
}

struct VideoCall: View {
    @ObservedObject private var link = MooLink.shared
    @ObservedObject private var desk = DeskPage.shared
    @State private var holding = false
    @State private var muted = false
    @State private var wakeWasOn = false
    @State private var drawer: Bool
    @State private var dressing = false

    @State private var since: Date?

    @State private var here = false
    @State private var stage: V2CallStart.Stage?
    private var held: V2CallStart.Stage?

    init(drawer: Bool = false, held: V2CallStart.Stage? = nil) {
        _drawer = State(initialValue: drawer)
        _stage = State(initialValue: Skin.v2 ? held ?? .ringing : nil)
        self.held = held
    }

    static func cut(_ go: () -> Void) {
        var how = Transaction()
        how.disablesAnimations = Skin.v2
        withTransaction(how, go)
    }

    private func leave(_ go: @escaping () -> Void) {
        guard Skin.v2 else { go(); return }
        withAnimation(.easeIn(duration: 0.22)) { here = false }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.24) { Self.cut(go) }
    }

    private var early: Bool { stage == .ringing || stage == .joining }
    private var buttons: Bool { !desk.prefsOpen && (Skin.v2 ? stage == nil || early : !dressing) }

    var body: some View {
        call
            .opacity(here || !Skin.v2 ? 1 : 0)
            .scaleEffect(here || !Skin.v2 ? 1 : 1.06)
            .onAppear { if !here { withAnimation(.easeOut(duration: 0.3)) { here = true } } }
            .presentationBackground { if Skin.v2 { Color.clear } else { Color.black } }
    }

    private var call: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            if held == nil { WebPage(path: "/desk?call=1").ignoresSafeArea() }
            if Skin.v2 { start }
            Group {
                if Skin.v2 { deck } else {
                    VStack(spacing: 0) {
                        heads
                        Spacer()
                        talk
                        rounds
                    }
                }
            }
            .zIndex(1)
            .opacity(buttons ? 1 : 0)
            .allowsHitTesting(buttons)
            .animation(.easeOut(duration: 0.2), value: buttons)
            .animation(.easeOut(duration: 0.35), value: early)
            if dressing && !Skin.v2 { Wardrobe { dress(false) }.zIndex(2).transition(.opacity) }
        }
        .environment(\.colorScheme, .dark)
        .sheet(isPresented: Skin.v2 ? Binding.constant(false) : $drawer) { CallDrawer(teach: teach) }
        .onChange(of: desk.face.ready && desk.face.momo) { _, there in if !there { dressing = false } }
        .statusBarHidden()
        .onAppear { StatusBar.hide(true) }
        .onChange(of: desk.face.momo) { _, enabled in desk.feel(enabled) }
        .onAppear { desk.feel(desk.face.momo) }
        .onDisappear { desk.feel(false) }
        .onDisappear { StatusBar.hide(false) }
        .onDisappear { if holding { holding = false; desk.talk("pointercancel") } }
        .onDisappear { desk.drive = false; desk.prefsOpen = false; desk.face = CallFace() }
        .onDisappear { if muted { mute(false) } }
    }

    private var deck: some View {
        V2CallDeck(mode: dressing ? .closet : drawer ? .setup : .call, early: early, since: since, muted: muted, holding: holding,
                   mute: { mute(!muted) }, voice: { leave { link.switchCall(drive: false) } }, drive: drive, end: hangUp,
                   hold: press, closet: dress, setup: setup, teach: teach)
    }

    private func setup(_ on: Bool) {
        if on, holding { holding = false; desk.talk("pointercancel") }
        withAnimation(.easeOut(duration: 0.25)) { drawer = on }
    }

    private func teach() {
        if Skin.v2 { setup(false) } else { drawer = false }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) { desk.set("teach", true) }
    }

    private func press(_ on: Bool) {
        guard on != holding, !(on && muted) else { return }
        holding = on
        desk.talk(on ? "pointerdown" : "pointerup")
    }

    private func drive() {
        if muted { mute(false) }
        desk.setDrive(!desk.drive)
    }

    private var heads: some View {
        HStack(spacing: 10) {
            top("waveform", desk.hearing == "listening" ? "Listening" : desk.hearing == "ready" ? "Waiting for Momo" : "Momo",
                dot: desk.hearing == "listening" ? Color.blue : desk.hearing == "ready" ? Color.green : nil) { desk.tap("wake-button") }
            Spacer()
            if desk.face.momo {
                top("tshirt.fill", "Her wardrobe") { dress(true) }
                    .disabled(!desk.face.ready).opacity(desk.face.ready ? 1 : 0.45)
            }
            top("slider.horizontal.3", "Settings") { drawer = true }
        }
        .padding(.horizontal, 16)
        .padding(.top, 6)
    }

    private var talk: some View {
        Label(muted ? "Muted" : desk.drive ? "Hands-free · just talk" : holding ? "Release to send" : "Hold to talk",
              systemImage: muted ? "mic.slash.fill" : desk.drive ? "waveform" : "mic.fill")
            .font(.subheadline.weight(.semibold)).foregroundStyle(.white)
            .padding(.horizontal, 20).frame(height: 46)
            .glass(Pill(), tint: holding || desk.drive ? Color.blue : nil,
                   fallback: holding || desk.drive ? Color.blue.opacity(0.55) : Color.white.opacity(0.18))
            .scaleEffect(holding ? 0.95 : 1)
            .animation(.easeOut(duration: 0.12), value: holding)
            .contentShape(Pill())
            .gesture(DragGesture(minimumDistance: 0)
                .onChanged { _ in press(true) }
                .onEnded { _ in press(false) })
            .accessibilityLabel(muted ? "Muted" : desk.drive ? "Hands-free, just talk" : "Hold to talk")
            .padding(.bottom, 18)
    }

    private var rounds: some View {
        HStack(spacing: 22) {
            round(muted ? "mic.slash.fill" : "mic.fill", muted ? "Unmute" : "Mute",
                  muted ? Color.white.opacity(0.9) : Color.white.opacity(0.22), dark: muted) { mute(!muted) }
            round("phone.fill", "Voice", Color.white.opacity(0.22)) { leave { link.switchCall(drive: false) } }
            round("car.fill", desk.drive ? "Drive on" : "Drive", desk.drive ? Color.blue : Color.white.opacity(0.22)) { drive() }
            round("phone.down.fill", "End", Color.red) { hangUp() }
        }
        .padding(.bottom, 24)
    }

    @ViewBuilder private var start: some View {
        #if targetEnvironment(simulator)
        if let held { V2CallStart(held: held) } else { starts }
        #else
        starts
        #endif
    }

    private var starts: some View {
        V2CallStart(end: { leave { link.tab = "moo" } }, retry: { desk.callAgain() },
                    voice: { leave { link.switchCall(drive: false) } }, picked: { since = Date() }, says: { stage = $0 })
    }

    private func hangUp() { leave { link.tab = "moo" } }

    private func dress(_ on: Bool) {
        if on {
            if holding { holding = false; desk.talk("pointercancel") }
            drawer = false
        }
        desk.set("room", on ? Wardrobe.covers(desk) : 0)
        withAnimation(.easeOut(duration: 0.25)) { dressing = on }
    }

    private func mute(_ on: Bool) {
        if on {
            if holding { holding = false; desk.talk("pointercancel") }
            if desk.drive { desk.setDrive(false) }
            wakeWasOn = desk.hearing == "listening" || desk.hearing == "ready"
            if wakeWasOn { desk.tap("wake-button") }
        } else if wakeWasOn {
            wakeWasOn = false
            desk.tap("wake-button")
        }
        muted = on
    }

    private func top(_ symbol: String, _ label: String, dot: Color? = nil, _ act: @escaping () -> Void) -> some View {
        Button(action: act) {
            Image(systemName: symbol).font(.system(size: 18, weight: .semibold)).foregroundStyle(.white)
                .frame(width: 44, height: 44)
                .glass(Circle(), tint: nil, fallback: Color.white.opacity(0.18))
                .overlay(alignment: .topTrailing) {
                    if let dot { Circle().fill(dot).frame(width: 8, height: 8).padding(6) }
                }
                .contentShape(Circle())
        }
        .buttonStyle(PressStyle())
        .accessibilityLabel(label)
    }

    private func round(_ symbol: String, _ label: String, _ fill: Color, dark: Bool = false,
                       _ act: @escaping () -> Void) -> some View {
        Button(action: { UIImpactFeedbackGenerator(style: .medium).impactOccurred(); act() }) {
            VStack(spacing: 6) {
                Image(systemName: symbol).font(.system(size: 22, weight: .semibold)).foregroundStyle(dark ? Color.black : Color.white)
                    .frame(width: 62, height: 62)
                    .glass(Circle(), tint: fill == Color.red || fill == Color.blue || dark ? fill : nil, fallback: fill)
                Text(label).font(.caption.weight(.medium)).foregroundStyle(.white)
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(PressStyle())
        .accessibilityLabel(label)
    }
}

@MainActor
final class DeskPage: ObservableObject {
    static let shared = DeskPage()
    weak var web: WKWebView?
    @Published var hearing = ""
    @Published var drive = false
    @Published var prefsOpen = false
    @Published var face = CallFace()
    @Published var pictures: [String: UIImage] = [:]

    func set(_ key: String, _ value: Any, tick: Bool = true) {
        guard let d = try? JSONSerialization.data(withJSONObject: [key, value]), let s = String(data: d, encoding: .utf8) else { return }
        if tick { UIImpactFeedbackGenerator(style: .light).impactOccurred() }
        web?.evaluateJavaScript("window.KosmosCall?.set(...\(s))", completionHandler: nil)
    }

    @MainActor func playLibrary(_ data: [String: Any], expecting key: String) async -> Bool {
        guard let web, let d = try? JSONSerialization.data(withJSONObject: ["libraryEmote", data]),
              let args = String(data: d, encoding: .utf8) else { return false }
        return await withCheckedContinuation { done in
            web.evaluateJavaScript("window.KosmosCall?.set(...\(args))") { value, error in
                done.resume(returning: error == nil && (value as? String) == key)
            }
        }
    }

    private let motion = CMMotionManager()
    func feel(_ on: Bool) {
        guard motion.isDeviceMotionAvailable else { return }
        guard on else {
            motion.stopDeviceMotionUpdates()
            web?.evaluateJavaScript("window.KosmosFace?.momo3d?.phone?.(null)", completionHandler: nil)
            return
        }
        guard !motion.isDeviceMotionActive else { return }
        motion.deviceMotionUpdateInterval = 1.0 / 30
        motion.startDeviceMotionUpdates(to: .main) { [weak self] m, _ in
            guard let m, let self, self.face.momo, let web = self.web else { return }
            let g = m.gravity, a = m.userAcceleration
            web.evaluateJavaScript(String(format: "window.KosmosFace?.momo3d?.phone?.(%.3f,%.3f,%.3f,%.3f,%.3f,%.3f)", g.x, g.y, g.z, a.x, a.y, a.z), completionHandler: nil)
        }
    }

    func lag() {
        let s = AVAudioSession.sharedInstance(), air = s.currentRoute.outputs.contains { [.bluetoothA2DP, .bluetoothLE, .bluetoothHFP, .airPlay, .carAudio].contains($0.portType) }
        let late = min(0.4, max(s.outputLatency, air ? 0.15 : 0.01))
        web?.evaluateJavaScript("if (window.KosmosFace) KosmosFace.outLag = \(late)", completionHandler: nil)
    }

    func take(pictures d: [String: String]) {
        Task.detached(priority: .userInitiated) {
            let got = d.compactMapValues { Data(base64Encoded: $0).flatMap { UIImage(data: $0) } }
            await MainActor.run { DeskPage.shared.pictures = got }
        }
    }

    func setDrive(_ on: Bool) {
        drive = on
        run("window.MooDeskDrive?.set(\(on))")
    }

    func tap(_ id: String) {
        run("document.getElementById('\(id)')?.click()")
    }

    func talk(_ event: String) {
        run("document.getElementById('talk-button')?.dispatchEvent(new PointerEvent('\(event)',"
            + " { pointerId: 4242, button: 0, isPrimary: true, bubbles: true, cancelable: true }))")
    }

    func run(_ js: String) {
        UIImpactFeedbackGenerator(style: .light).impactOccurred()
        web?.evaluateJavaScript(js)
    }
}

struct WebPage: UIViewRepresentable {
    let path: String
    func makeCoordinator() -> WebCoordinator { WebCoordinator() }
    func makeUIView(context: Context) -> WKWebView { context.coordinator.make(path) }
    func updateUIView(_ v: WKWebView, context: Context) {}
}

final class MooWebView: WKWebView {
    private var said: CGFloat = -1
    private var saidBottom: CGFloat = -1

    override func layoutSubviews() {
        super.layoutSubviews()
        tellTop()
    }

    override func safeAreaInsetsDidChange() {
        super.safeAreaInsetsDidChange()
        tellTop()
    }

    func retell() {
        said = -1
        saidBottom = -1
        tellTop()
    }

    func tellTop() {
        guard let win = window else { return }
        let y = convert(CGPoint.zero, to: nil).y
        let top = max(0, (win.safeAreaInsets.top - y).rounded())
        let gap = win.bounds.height - (y + bounds.height)
        let bottom = max(0, (win.safeAreaInsets.bottom - gap).rounded())
        guard top != said || bottom != saidBottom else { return }
        said = top
        saidBottom = bottom
        evaluateJavaScript("document.documentElement.style.setProperty('--ios-sat','\(Int(top))px');"
                           + "document.documentElement.style.setProperty('--ios-sab','\(Int(bottom))px')", completionHandler: nil)
    }
}

@MainActor
final class WebCoordinator: NSObject, WKUIDelegate, WKNavigationDelegate, WKScriptMessageHandler {
    weak var web: WKWebView?
    private var observers: [NSObjectProtocol] = []

    func make(_ path: String) -> WKWebView {
        let c = WKWebViewConfiguration()
        c.setURLSchemeHandler(MooScheme.shared, forURLScheme: "moo")
        c.setURLSchemeHandler(SlackImages.shared, forURLScheme: SlackImages.scheme)
        c.allowsInlineMediaPlayback = true
        c.mediaTypesRequiringUserActionForPlayback = []
        c.userContentController.addUserScript(WKUserScript(source: Bridge.js, injectionTime: .atDocumentStart,
                                                           forMainFrameOnly: true))
        if path == "/" {
            c.userContentController.addUserScript(WKUserScript(source: Look.js, injectionTime: .atDocumentStart,
                                                               forMainFrameOnly: true))
            c.userContentController.addUserScript(WKUserScript(source: Bridge.tabs, injectionTime: .atDocumentStart,
                                                               forMainFrameOnly: true))
            c.userContentController.addUserScript(WKUserScript(source: Bridge.pulse, injectionTime: .atDocumentStart,
                                                               forMainFrameOnly: true))
        }
        if path.hasPrefix("/desk") {
            c.userContentController.addUserScript(WKUserScript(source: Bridge.deskStart, injectionTime: .atDocumentStart,
                                                               forMainFrameOnly: true))
            if let hook = Bundled.file("ios/madison/hook.js") {
                c.userContentController.addUserScript(WKUserScript(source: String(decoding: hook.0, as: UTF8.self),
                                                                   injectionTime: .atDocumentStart, forMainFrameOnly: true))
            }
            c.userContentController.addUserScript(WKUserScript(source: Bridge.desk, injectionTime: .atDocumentEnd,
                                                               forMainFrameOnly: true))
        }
        c.userContentController.add(WeakHandler(self), name: "shell")
        let w = MooWebView(frame: .zero, configuration: c)
        w.uiDelegate = self
        w.navigationDelegate = self
        w.allowsBackForwardNavigationGestures = !path.hasPrefix("/desk")
        w.scrollView.contentInsetAdjustmentBehavior = .never
        w.isOpaque = false
        w.backgroundColor = .clear
        if #available(iOS 16.4, *) { w.isInspectable = true }
        web = w
        if path.hasPrefix("/desk") { DeskPage.shared.web = w; DeskPage.shared.hearing = "" }
        if path == "/mictest.html" { LocalServer.shared.start() }
        w.load(URLRequest(url: URL(string: "moo://localhost" + path)!))
        observe(.mooPaired) { me in
            if me.web?.url?.path == "/login" { me.web?.load(URLRequest(url: URL(string: "moo://localhost/")!)) }
        }
        if path == "/" {
            TabState.shared.web = w
            observe(.mooOpenChat) { $0.showChat() }
            observe(.mooRoute) { $0.showRoute() }
            observe(.mooRunJS) { me in
                Task { @MainActor in
                    try? await Task.sleep(nanoseconds: 450_000_000)
                    me.runPending()
                }
            }
        }
        return w
    }

    private func observe(_ name: Notification.Name, _ act: @escaping @MainActor (WebCoordinator) -> Void) {
        observers.append(NotificationCenter.default.addObserver(forName: name, object: nil, queue: .main) { [weak self] _ in
            MainActor.assumeIsolated { if let me = self { act(me) } }
        })
    }

    private var ready: Bool { web?.url?.path == "/" && web?.isLoading == false }

    func showChat() {
        guard let id = MooLink.shared.openChat, ready, let w = web,
              let quoted = try? JSONSerialization.data(withJSONObject: [id]),
              let arg = String(data: quoted, encoding: .utf8) else { return }
        MooLink.shared.openChat = nil
        w.evaluateJavaScript("location.hash = '#/c/' + encodeURIComponent(\(arg)[0])")
    }

    func showRoute() {
        guard let r = MooLink.shared.route, ready, let w = web else { return }
        TabState.shared.pc = false
        MooLink.shared.route = nil
        if r == "gym-fresh" || r == "gym-full" {
            w.evaluateJavaScript((r == "gym-full" ? "window.__mxFull = 1;" : "") + Self.gymFresh)
            return
        }
        if r == "chats-slack" {
            w.evaluateJavaScript("if (window.MooUI && window.MooUI.tab) window.MooUI.tab('chats'); else location.hash = '#/';"
                                 + " if (window.iosChip) window.iosChip('slack');")
            return
        }
        let key = r.hasPrefix("tab:") ? String(r.dropFirst(4)) : "gym"
        let hash = key == "chats" ? "#/" : "#/" + key
        let open = "if (window.MooUI && window.MooUI.tab) window.MooUI.tab('\(key)'); else location.hash = '\(hash)';"
        w.evaluateJavaScript(r == "gym-in" ? open + " if (window.MooLife) window.MooLife.checkIn();" : open)
    }

    private static let gymFresh = """
    (() => {
      const was = location.hash === "#/gym";
      if (window.MooUI && window.MooUI.tab) window.MooUI.tab("gym"); else location.hash = "#/gym";
      const b = document.getElementById("uiLife");
      if (was && b && window.MooLife && window.MooLife.page) window.MooLife.page("gym", b);
    })();
    """

    func runPending() {
        guard let js = MooLink.shared.runJS, ready, let w = web else { return }
        MooLink.shared.runJS = nil
        w.evaluateJavaScript(js)
    }

    func webView(_ w: WKWebView, didFinish n: WKNavigation!) {
        (w as? MooWebView)?.retell(); showChat(); showRoute(); runPending()
        if TabState.shared.web === w { TabState.shared.webAway = !["", "/"].contains(w.url?.path ?? "/") }
        TabState.shared.tellDeadlines()
        RoutineStore.shared.tellPage()
        TabState.shared.tellGoal()
        TabState.shared.tellPulse()
        TabState.shared.tellBrief()
        ChiefStore.shared.pushRow()
        TabState.shared.tellInsta()
        TabState.shared.tellGym()
    }

    private var stops: [Date] = []
    func webViewWebContentProcessDidTerminate(_ w: WKWebView) {
        let now = Date.now
        stops = stops.filter { now.timeIntervalSince($0) < 120 } + [now]
        guard stops.count <= 2 else { return }
        guard let u = w.url, u.path == "/desk", var c = URLComponents(url: u, resolvingAgainstBaseURL: false) else { w.reload(); return }
        c.queryItems = (c.queryItems ?? []).filter { $0.name != "stopped" } + [URLQueryItem(name: "stopped", value: String(stops.count))]
        if let again = c.url { w.load(URLRequest(url: again)) }
    }

    func open(_ how: String) {
        guard let w = web else { return }
        switch how {
        case "file":
            w.loadFileURL(Bundled.root.appendingPathComponent("mictest.html"), allowingReadAccessTo: Bundled.root)
        case "local":
            w.load(URLRequest(url: URL(string: "http://127.0.0.1:\(LocalServer.shared.port)/mictest.html")!))
        default:
            w.load(URLRequest(url: URL(string: "moo://localhost/mictest.html")!))
        }
    }

    func userContentController(_ u: WKUserContentController, didReceive m: WKScriptMessage) {
        if let s = m.body as? String, s.hasPrefix("open:") { return open(String(s.dropFirst(5))) }
        guard let d = m.body as? [String: Any] else { return }
        if let ms = d["vibrate"] as? NSNumber {
            UIImpactFeedbackGenerator(style: ms.intValue > 60 ? .heavy : .light).impactOccurred()
        }
        if d["wake"] != nil { Task { @MainActor in await MooLink.shared.wake() } }
        if d["pair"] != nil { MooLink.shared.tab = "setup" }
        if let p = d["panel"] as? String, p == "pc" || p == "setup" { MooLink.shared.tab = p }
        if d["video"] != nil { VideoCall.cut { MooLink.shared.tab = "video" } }
        if let h = d["deskHear"] as? String { DeskPage.shared.hearing = h }
        if let v = d["deskDrive"] as? NSNumber { DeskPage.shared.drive = v.boolValue }
        if let v = d["deskPrefs"] as? NSNumber { DeskPage.shared.prefsOpen = v.boolValue }
        if let f = d["momo"] as? [String: Any] { DeskPage.shared.face = CallFace(f) }
        if d["lag"] != nil { DeskPage.shared.lag() }
        if let p = d["thumbs"] as? [String: String] { DeskPage.shared.take(pictures: p) }
        if d["tabs"] != nil || d["call"] != nil || d["me"] != nil { TabState.shared.take(d) }
        if let p = d["pulse"] as? [String: Any] { PulseStore.shared.handle(p) }
        if let t = d["tales"] as? [String: Any], m.frameInfo.isMainFrame, m.frameInfo.securityOrigin.protocol == "moo" { StoryBridge.handle(t) }
        if let s = d["slack"] as? [String: Any], m.frameInfo.isMainFrame, m.frameInfo.securityOrigin.protocol == "moo" {
            SlackStore.shared.handle(s)
        }
        if let g = d["gmail"] as? [String: Any], m.frameInfo.isMainFrame, m.frameInfo.securityOrigin.protocol == "moo" {
            GmailStore.shared.handle(g)
        }
        if let c = d["chief"] as? [String: Any], m.frameInfo.isMainFrame, m.frameInfo.securityOrigin.protocol == "moo" {
            ChiefStore.shared.handle(c)
        }
        if let l = d["log"] as? [String: Any], m.frameInfo.isMainFrame, m.frameInfo.securityOrigin.protocol == "moo" {
            HealthLog.handle(l)
        }
        if let k = d["kv"] as? [String: Any] {
            if let on = k["opened"] as? Bool, TabState.shared.webOpened != on { TabState.shared.webOpened = on }
            if let small = k["small"] as? Bool, !TabState.shared.nativePage { V2Bar.shared.set(small) }
            if k["now"] != nil { V2NowFeed.tell() }
            if let up = k["sheet"] as? Bool, TabState.shared.webSheet != up { TabState.shared.webSheet = up }
            if let l = k["hers"] as? [[String: Any]] { V2Highlights.shared.take(l) }
            if let l = k["notes"] as? [[String: Any]] { V2Notes.shared.take(l) }
        }
        if let s = d["story"] as? Bool {
            if !s { TabState.shared.article = nil }
            withAnimation(.easeOut(duration: 0.2)) { TabState.shared.story = s }
        }
        if let link = d["article"] as? String, let id = d["readerID"] as? Int,
           m.frameInfo.isMainFrame, m.frameInfo.securityOrigin.protocol == "moo", m.webView === TabState.shared.web {
            TabState.shared.readArticle(link, id: id)
            return
        }
        if let g = d["gymfull"] as? Bool {
            withAnimation(.easeOut(duration: 0.2)) { TabState.shared.gymFull = g }
            UIApplication.shared.isIdleTimerDisabled = g
        }
        if let o = d["open"] as? String { MooRoute.open(o) }
        if let i = d["insta"] as? [String: Any] {
            let on = (i["on"] as? Bool) ?? false
            if on, let t = i["top"] as? NSNumber { InstaWeb.shared.top = CGFloat(t.doubleValue) }
            if TabState.shared.insta != on { TabState.shared.insta = on }
        }
        if d["instaTop"] != nil { InstaWeb.shared.toTop() }
        if let q = d["instaFind"] as? String { InstaWeb.shared.find(q) }
        if let m = d["instaMenu"] {
            if let at = m as? [String: Any], let x = at["x"] as? NSNumber, let y = at["y"] as? NSNumber {
                InstaWeb.shared.menuAt = CGPoint(x: x.doubleValue, y: y.doubleValue)
            }
            InstaWeb.shared.menu = true
        }
        if let r = d["rest"] as? NSNumber {
            let secs = r.doubleValue
            Task { @MainActor in if secs > 0 { GymRest.start(secs) } else { GymRest.stop() } }
        }
        if let g = d["game"] as? [String: Any], GameBoard.take(g) {
            WidgetCenter.shared.reloadTimelines(ofKind: "MooGym")
            NotificationCenter.default.post(name: .mooBoard, object: nil)
        }
    }

    func webView(_ webView: WKWebView, requestMediaCapturePermissionFor origin: WKSecurityOrigin,
                 initiatedByFrame frame: WKFrameInfo, type: WKMediaCaptureType,
                 decisionHandler: @escaping (WKPermissionDecision) -> Void) {
        decisionHandler(.grant)
    }

    func webView(_ w: WKWebView, decidePolicyFor a: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let u = a.request.url, let s = u.scheme?.lowercased() else { return decisionHandler(.cancel) }
        if s == "moo", u.path == "/health", u.fragment == "profile", a.targetFrame?.isMainFrame != false {
            MooRoute.open("body")
            return decisionHandler(.cancel)
        }
        if ["moo", "about", "blob", "data", "file"].contains(s) || a.targetFrame?.isMainFrame == false
            || (s == "http" && u.host == "127.0.0.1") {
            return decisionHandler(.allow)
        }
        UIApplication.shared.open(u)
        decisionHandler(.cancel)
    }

    func webView(_ w: WKWebView, createWebViewWith c: WKWebViewConfiguration, for a: WKNavigationAction,
                 windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let u = a.request.url {
            if u.scheme == "moo" { w.load(URLRequest(url: u)) } else { UIApplication.shared.open(u) }
        }
        return nil
    }

    private func present(_ w: WKWebView, _ text: String, _ setup: (UIAlertController) -> Void) -> Bool {
        var top = w.window?.rootViewController
        while let p = top?.presentedViewController { top = p }
        guard let vc = top else { return false }
        let a = UIAlertController(title: nil, message: text, preferredStyle: .alert)
        setup(a)
        vc.present(a, animated: true)
        return true
    }

    func webView(_ w: WKWebView, runJavaScriptAlertPanelWithMessage m: String, initiatedByFrame f: WKFrameInfo,
                 completionHandler: @escaping () -> Void) {
        if !present(w, m, { $0.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler() }) }) {
            completionHandler()
        }
    }

    func webView(_ w: WKWebView, runJavaScriptConfirmPanelWithMessage m: String, initiatedByFrame f: WKFrameInfo,
                 completionHandler: @escaping (Bool) -> Void) {
        let shown = present(w, m) { a in
            a.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in completionHandler(false) })
            a.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler(true) })
        }
        if !shown { completionHandler(false) }
    }

    func webView(_ w: WKWebView, runJavaScriptTextInputPanelWithPrompt p: String, defaultText: String?,
                 initiatedByFrame f: WKFrameInfo, completionHandler: @escaping (String?) -> Void) {
        let shown = present(w, p) { a in
            a.addTextField { $0.text = defaultText }
            a.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in completionHandler(nil) })
            a.addAction(UIAlertAction(title: "OK", style: .default) { [weak a] _ in
                completionHandler(a?.textFields?.first?.text ?? "")
            })
        }
        if !shown { completionHandler(nil) }
    }
}

final class WeakHandler: NSObject, WKScriptMessageHandler {
    weak var to: WKScriptMessageHandler?
    init(_ to: WKScriptMessageHandler) { self.to = to }
    func userContentController(_ u: WKUserContentController, didReceive m: WKScriptMessage) {
        to?.userContentController(u, didReceive: m)
    }
}

enum Bridge {
    static var version: String { Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? "" }
    static var js: String {
        """
        (() => {
          if (window.MooDesk) return;
          const post = m => { try { webkit.messageHandlers.shell.postMessage(m); } catch (_) {} };
          window.MooDesk = {
            platform: "ios",
            version: () => "ios-\(version)",
            getItem: k => localStorage.getItem(k),
            setItem: (k, v) => localStorage.setItem(k, String(v)),
            removeItem: k => localStorage.removeItem(k),
            vibrate: ms => post({ vibrate: Number(ms) || 30 }),
            wakeStatus: () => JSON.stringify({ ready: \(Pairing.cookie != nil) }),
            wakePc: () => post({ wake: true }),
            pair: () => post({ pair: true }),
            panel: p => post({ panel: String(p) }),
          };
          const fetch0 = window.fetch;
          window.fetch = async function (input, init) {
            const b = init && init.body;
            if (b && (b instanceof Blob || b instanceof FormData)) {
              const r = new Response(b), bytes = await r.arrayBuffer(), type = r.headers.get("content-type");
              const h = new Headers(init.headers || {});
              if (type && !h.has("content-type")) h.set("content-type", type);
              init = Object.assign({}, init, { body: bytes, headers: h });
            }
            return fetch0.call(this, input, init);
          };
        })();
        """
    }

    static var tabs: String { tabsJS.replacingOccurrences(of: "GLASS_ON", with: LiquidGlass.on ? "true" : "false")
        .replacingOccurrences(of: "GLASS_CSS", with: glassCSS) }
    private static let tabsJS = """
    (() => {
      const post = m => { try { webkit.messageHandlers.shell.postMessage(m); } catch (_) {} };
      let me = null;
      const sendMe = () => {
        const el = document.querySelector('[data-pic="boo"] img');
        const src = el ? el.currentSrc || el.src : "";
        if (src === me) return;
        me = src;
        if (!el) return post({ me: "" });
        const img = new Image();
        img.decoding = "async";
        img.src = src;
        const draw = () => {
          try {
            const c = document.createElement("canvas"), z = 96, s = Math.min(img.naturalWidth, img.naturalHeight);
            c.width = c.height = z;
            c.getContext("2d").drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, z, z);
            post({ me: c.toDataURL("image/png") });
          } catch (_) { post({ me: "" }); }
        };
        if (img.complete && img.naturalWidth) draw(); else { img.addEventListener("load", draw, { once: true }); img.addEventListener("error", () => { me = null; }, { once: true }); }
      };
      window.addEventListener("moo:tabs", e => { post({ tabs: e.detail || {} }); sendMe(); });
      window.addEventListener("moo:avatars", () => setTimeout(sendMe, 300));
      document.addEventListener("DOMContentLoaded", () => {
        document.documentElement.classList.add("ios-app");
        if (GLASS_ON) {
          document.documentElement.classList.add("ios-glass");
          const st = document.createElement("style");
          st.id = "iosGlass";
          st.textContent = `GLASS_CSS`;
          document.head.appendChild(st);
        }
        const css = document.createElement("link");
        css.rel = "stylesheet"; css.href = "/ios/ios.css";
        document.head.appendChild(css);
        const js = document.createElement("script");
        js.src = "/ios/ios.js";
        document.head.appendChild(js);
        const mcss = document.createElement("link");
        mcss.rel = "stylesheet"; mcss.href = "/ios/mx.css";
        document.head.appendChild(mcss);
        const mjs = document.createElement("script");
        mjs.src = "/ios/mx.js";
        document.head.appendChild(mjs);
        const scss = document.createElement("link");
        scss.rel = "stylesheet"; scss.href = "/ios/slack.css";
        document.head.appendChild(scss);
        const sjs = document.createElement("script");
        sjs.src = "/ios/slack.js";
        document.head.appendChild(sjs);
        const kcss = document.createElement("link");
        kcss.rel = "stylesheet"; kcss.href = "/ios/kv2.css";
        document.head.appendChild(kcss);
        const kjs = document.createElement("script");
        kjs.src = "/ios/kv2.js";
        document.head.appendChild(kjs);
        const tjs = document.createElement("script");
        tjs.src = "/ios/stories.js";
        document.head.appendChild(tjs);
        const body = document.body;
        let on = body.classList.contains("in-call");
        new MutationObserver(() => {
          const now = body.classList.contains("in-call");
          if (now !== on) { on = now; post({ call: now }); }
        }).observe(body, { attributes: true, attributeFilter: ["class"] });
        const tr = document.querySelector("#call .call-tr");
        if (tr && !document.getElementById("callVideo")) {
          const b = document.createElement("button");
          b.className = "call-ico"; b.id = "callVideo"; b.type = "button";
          b.setAttribute("aria-label", "Video call"); b.title = "Video call";
          b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h9A1.5 1.5 0 0 1 16 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 4 16.5zM16 10.5l4-2.5v8l-4-2.5"/></svg>';
          b.addEventListener("click", () => {
            try { if (typeof endCall === "function") endCall(true); } catch (_) {}
            post({ video: true });
          });
          tr.prepend(b);
        }
      });
    })();
    """

    static let glassCSS = """
    html.v2.ios-glass { --gl-bg: color-mix(in srgb, var(--card) 58%, transparent);
      --gl-edge: inset 0 .5px 0 rgba(255,255,255,.5), inset 0 0 0 .5px color-mix(in srgb, var(--ink) 12%, transparent); }
    html.v2.ios-glass .side { padding-bottom: 28px !important; }
    html.v2.ios-glass .side-search, html.v2.ios-glass .v2-say, html.v2.ios-glass .v2-pback, html.v2.ios-glass #composer {
      background: var(--gl-bg) !important; border-color: transparent !important;
      -webkit-backdrop-filter: blur(22px) saturate(1.8); backdrop-filter: blur(22px) saturate(1.8);
      box-shadow: var(--gl-edge), 0 6px 20px rgba(0,0,0,.08) !important; }
    html.v2.ios-glass .side-search, html.v2.ios-glass .v2-say, html.v2.ios-glass .v2-pback { border-radius: 999px; }
    html.v2.ios-glass .v2-pback { padding: 0 12px 0 6px; margin-left: -4px; }
    html.v2.ios-glass .call-ico { background: rgba(255,255,255,.16); -webkit-backdrop-filter: blur(16px) saturate(1.8);
      backdrop-filter: blur(16px) saturate(1.8); box-shadow: inset 0 .5px 0 rgba(255,255,255,.45), inset 0 0 0 .5px rgba(255,255,255,.18); }
    html.v2.ios-glass::after { content: ""; position: fixed; z-index: 4; left: 0; right: 0; top: 0; pointer-events: none;
      height: calc(env(safe-area-inset-top) + 12px); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);
      -webkit-mask-image: linear-gradient(#000 55%, transparent); mask-image: linear-gradient(#000 55%, transparent); }
    """

    static let deskStart = """
    (() => {
      document.documentElement.classList.add("ios-call");
      Object.defineProperty(window, "MooDeskDeck", { configurable: false, get: () => undefined, set: () => {} });
      let line = null, timer = 0;
      addEventListener("error", e => {
        if (!document.body) return;
        if (!line) {
          line = document.createElement("div");
          line.style.cssText = "position:fixed;left:16px;right:16px;top:calc(env(safe-area-inset-top) + 58px);z-index:9;" +
            "font:11px -apple-system,sans-serif;color:#ffb4b4;text-align:center;pointer-events:none;";
          document.body.appendChild(line);
        }
        const where = String(e.filename || "").split("/").pop().split("?")[0];
        line.textContent = "Page error: " + e.message + (where ? " (" + where + ":" + e.lineno + ")" : "");
        clearTimeout(timer); timer = setTimeout(() => { line.textContent = ""; }, 20000);
      });
    })();
    """

    static let desk = """
    (() => {
      const low = "env(safe-area-inset-bottom)";
      const s = document.createElement("style");
      s.textContent = `
        html.ios-call #controls { display:none; }
        @media (orientation: portrait) { html.ios-call [data-style="photo"] #photo { translate:0 9%; } }
        html.ios-call #teach { position:fixed; inset:auto 0 0 0; margin:0; width:100%; max-width:none;
          max-height:78vh; border:none; border-radius:34px 34px 0 0; overflow:auto; overscroll-behavior:contain;
          padding:30px 24px calc(env(safe-area-inset-bottom) + 18px); background:#17171cb8;
          -webkit-backdrop-filter:blur(30px) saturate(1.6); backdrop-filter:blur(30px) saturate(1.6); box-shadow:none; }
        html.ios-call #teach[open] { animation:moo-sheet .3s cubic-bezier(.2,.8,.2,1); }
        html.ios-call #teach::before { content:""; position:absolute; top:9px; left:50%; width:38px; height:5px;
          margin-left:-19px; border-radius:3px; background:#ffffff38; }
        html.ios-call #teach::backdrop { background:#0005; backdrop-filter:none; }
        html.ios-call #teach .eyebrow { display:none; }
        html.ios-call #teach h1 { font-size:20px; margin:0 0 6px; }
        @keyframes moo-sheet { from { transform:translateY(100%); } to { transform:none; } }
        html.ios-call #cap { top:calc(max(12px, env(safe-area-inset-top)) + 60px); }
        html.ios-call #dot { top:calc(env(safe-area-inset-top) + 66px); right:22px; }
        html.ios-call #listen-label { bottom:calc(${low} + 190px); }
        html.ios-call #side { top:calc(env(safe-area-inset-top) + 64px); bottom:calc(${low} + 180px); }`;
      document.head.appendChild(s);

      const post = m => { try { webkit.messageHandlers.shell.postMessage(m); } catch (_) {} };
      let heard = null;
      const hear = () => { const h = document.body.dataset.hearing || ""; if (h !== heard) { heard = h; post({ deskHear: h }); } };
      new MutationObserver(hear).observe(document.body, { attributes: true, attributeFilter: ["data-hearing"] });
      hear();

      let drove = null;
      const drv = () => { const v = document.body.dataset.drive === "on"; if (v !== drove) { drove = v; post({ deskDrive: v }); } };
      new MutationObserver(drv).observe(document.body, { attributes: true, attributeFilter: ["data-drive"] });
      drv();
      const teach = document.getElementById("teach");
      if (teach) {
        const tell = () => post({ deskPrefs: teach.open });
        new MutationObserver(tell).observe(teach, { attributes: true, attributeFilter: ["open"] });
        teach.addEventListener("click", e => {
          if (e.target !== teach) return;
          const r = teach.getBoundingClientRect();
          if (e.clientY < r.top) teach.close();
        });
        let y0 = null, dy = 0;
        teach.addEventListener("touchstart", e => { y0 = teach.scrollTop <= 0 ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
        teach.addEventListener("touchmove", e => {
          if (y0 === null) return;
          dy = Math.max(0, e.touches[0].clientY - y0);
          teach.style.transform = dy ? "translateY(" + dy + "px)" : "";
        }, { passive: true });
        teach.addEventListener("touchend", () => {
          if (y0 !== null && dy > 90) teach.close();
          y0 = null; dy = 0; teach.style.transform = "";
        });
      }

      const talk = document.getElementById("talk-button");
      if (talk) { talk.setPointerCapture = () => {}; talk.releasePointerCapture = () => {}; talk.hasPointerCapture = () => false; }

      const face = document.getElementById("face");
      if (!face) return;
      const pts = new Map();
      let z = 1, tx = 0, ty = 0, pinch = null;
      const apply = () => {
        face.style.transformOrigin = "0 0";
        face.style.transform = z > 1.001 ? "translate(" + tx + "px," + ty + "px) scale(" + z + ")" : "";
      };
      const two = () => {
        const [a, b] = [...pts.values()];
        return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      };
      const momo = () => document.documentElement.classList.contains("kosmos-momo3d");
      new MutationObserver(() => { if (momo() && z !== 1) { z = 1; tx = ty = 0; pts.clear(); pinch = null; apply(); } })
        .observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      const onFace = e => !momo() && (e.target === face || face.contains(e.target));
      addEventListener("pointerdown", e => {
        if (!e.isTrusted || !onFace(e)) return;
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pts.size < 2) return;
        e.stopImmediatePropagation(); e.preventDefault();
        if (pts.size > 2) return;
        const g = two();
        pinch = { d: g.d, z, px: (g.x - tx) / z, py: (g.y - ty) / z };
        for (const id of pts.keys()) if (id !== e.pointerId) face.dispatchEvent(new PointerEvent("pointercancel", { pointerId: id, bubbles: true }));
      }, true);
      addEventListener("pointermove", e => {
        if (!e.isTrusted || !pts.has(e.pointerId)) return;
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (!pinch) return;
        e.stopImmediatePropagation();
        if (pts.size < 2) return;
        const g = two(), W = innerWidth, H = innerHeight;
        z = Math.min(2.6, Math.max(1, pinch.z * g.d / pinch.d));
        tx = Math.min(0, Math.max(W - W * z, g.x - pinch.px * z));
        ty = Math.min(0, Math.max(H - H * z, g.y - pinch.py * z));
        if (z <= 1.001) { z = 1; tx = ty = 0; }
        apply();
      }, true);
      const end = e => {
        if (!e.isTrusted || !pts.delete(e.pointerId)) return;
        if (pinch) e.stopImmediatePropagation();
        if (!pts.size) pinch = null;
      };
      for (const t of ["pointerup", "pointercancel"]) addEventListener(t, end, true);
    })();
    """
}

enum Bundled {
    static let root = Bundle.main.url(forResource: "web", withExtension: nil)!

    static func file(_ path: String) -> (Data, String)? {
        let clean = path.split(separator: "/").filter { $0 != ".." && $0 != "." }.joined(separator: "/")
        let u = root.appendingPathComponent(clean.isEmpty ? "mictest.html" : clean).standardizedFileURL
        guard u.path.hasPrefix(root.standardizedFileURL.path), let d = try? Data(contentsOf: u) else { return nil }
        return (d, mime(u.pathExtension))
    }

    static func mime(_ ext: String) -> String {
        ["html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8", "css": "text/css; charset=utf-8",
         "json": "application/json", "webmanifest": "application/manifest+json", "png": "image/png",
         "jpg": "image/jpeg", "jpeg": "image/jpeg", "svg": "image/svg+xml", "webp": "image/webp",
         "ico": "image/x-icon", "mp3": "audio/mpeg", "wav": "audio/wav", "ogg": "audio/ogg", "woff2": "font/woff2",
         "glb": "model/gltf-binary"
        ][ext.lowercased()] ?? "application/octet-stream"
    }
}

final class LocalServer {
    static let shared = LocalServer()
    let port: UInt16 = 8417
    private var listener: NWListener?

    func start() {
        if listener != nil { return }
        let p = NWParameters.tcp
        p.requiredLocalEndpoint = .hostPort(host: .ipv4(.loopback), port: NWEndpoint.Port(rawValue: port)!)
        guard let l = try? NWListener(using: p) else { return }
        l.newConnectionHandler = { [weak self] c in
            c.start(queue: .global())
            self?.serve(c)
        }
        l.start(queue: .global())
        listener = l
    }

    private func serve(_ c: NWConnection) {
        c.receive(minimumIncompleteLength: 1, maximumLength: 65536) { data, _, _, _ in
            let head = String(decoding: data ?? Data(), as: UTF8.self)
            let target = head.split(separator: " ").dropFirst().first.map(String.init) ?? "/"
            let path = String(target.split(separator: "?").first ?? "/")
            var out: Data
            if head.hasPrefix("GET "), let got = Bundled.file(path) {
                out = Data("HTTP/1.1 200 OK\r\nContent-Type: \(got.1)\r\nContent-Length: \(got.0.count)\r\nConnection: close\r\n\r\n".utf8)
                out.append(got.0)
            } else {
                out = Data("HTTP/1.1 404 Not Found\r\nContent-Length: 0\r\nConnection: close\r\n\r\n".utf8)
            }
            c.send(content: out, completion: .contentProcessed { _ in c.cancel() })
        }
    }
}
