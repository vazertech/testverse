#if targetEnvironment(simulator)
import SwiftUI

extension V2Shots {
    static func brief(_ name: String) -> AnyView? {
        let store = BriefStore.shared
        let here = BriefTime.today("22:31")
        switch name {
        case "v2brief", "v2brieflow":
            store.pretend(index(), [whole, before], readAt: here)
            return AnyView(BriefPage(low: name == "v2brieflow"))
        case "v2briefmore":
            return cards(["c2", "c3", "c6"])
        case "v2briefrest":
            return cards(["c5", "c4", "c8", "c9"])
        case "v2briefopen":
            return cards(["c1", "c2", "c3"], marked: [today + "/c1"], open: true)
        case "v2briefaway":
            store.pretend(index(running: true, away: true, since: "18:10"), [whole], away: BriefAway(on: true, since: BriefTime.today("18:10")?.timeIntervalSince1970 ?? 0, back: "", waits: false), readAt: here)
            return AnyView(BriefPage())
        case "v2briefback":
            store.pretend(index(written: false), [before], away: BriefAway(on: true, since: BriefTime.today("18:10")?.timeIntervalSince1970 ?? 0, back: "19:30", waits: true), trouble: .off, readAt: here)
            return AnyView(BriefPage())
        case "v2briefnone":
            store.pretend(index(written: false), [before], readAt: here)
            return AnyView(BriefPage())
        case "v2briefoff":
            store.pretend(index(), [whole, before], trouble: .off, readAt: BriefTime.today("17:40"))
            return AnyView(BriefPage())
        case "v2briefquiet":
            store.pretend(index(), [day([], opening: "Nothing moved today.")], readAt: here)
            return AnyView(BriefPage())
        case "v2briefgym":
            UserDefaults.standard.set(true, forKey: "brief.known")
            store.pretend(index(), [whole], readAt: here)
            return AnyView(GymSessionSetup())
        default: return nil
        }
    }

    private static func cards(_ ids: [String], marked: Set<String> = [], open: Bool = false) -> AnyView {
        let d = day(ids)
        BriefStore.shared.pretend(index(), [d], readAt: BriefTime.today("22:31"), marked: marked)
        return AnyView(ScrollView {
            VStack(spacing: Skin.v2 ? Live.gap : 10) {
                ForEach(d.order) { c in BriefCard(day: d, card: c, open: open && !c.more.isEmpty) }
            }
            .padding(.horizontal, Skin.v2 ? 0 : 12)
            .padding(.top, 8)
        }
        .foregroundStyle(Skin.ink)
        .background(Skin.v2 ? Skin.page : Paper.page))
    }

    private static var today: String { LifeDay.key() }
    private static var whole: BriefDay { day(nil) }
    private static var before: BriefDay { day(["c3", "c6", "c5"], on: BriefTime.add(today, -1), opening: "A quiet day: one thing finished, nothing waits for you.") }

    private static func index(written: Bool = true, running: Bool = false, away: Bool = false, since: String = "") -> BriefIndex {
        let gone = [3, 9]
        let days: [[String: Any]] = ((written ? 0 : 1)..<12).filter { !gone.contains($0) }.map { n in
            ["day": BriefTime.add(today, -n), "made": "", "cards": 7, "needs_you": n == 0 ? 1 : n == 4 ? 2 : 0]
        }
        return BriefIndex(J(["name": "Assistant", "photo": "", "days": days,
                             "state": ["running": running, "away": away, "since": since, "next": "22:00"] as [String: Any]] as [String: Any]))
    }

    private static func day(_ only: [String]?, on: String? = nil, opening: String = "The cart release moved a day, and two stores are waiting for an answer only you can give.") -> BriefDay {
        let d = on ?? today
        var j = (try? JSONSerialization.jsonObject(with: Data(file.utf8))) as? [String: Any] ?? [:]
        j["day"] = d
        j["made"] = d + "T22:21:00"
        j["opening"] = opening
        if let only {
            let all = (j["cards"] as? [[String: Any]]) ?? []
            j["cards"] = only.compactMap { id in all.first { $0["id"] as? String == id } }
        }
        return BriefDay(J(j)) ?? BriefDay(J(["day": d] as [String: Any]))!
    }

    private static let file = #"""
    {"v":1,"name":"Assistant","cards":[
    {"id":"c1","source":"pulse","kind":"needs_you","title":"Approve the price for the yearly plan","text":"Asha finished the page. It can't go live until you choose one of the two prices.","who":["Asha"],"at":"18:40","link":"https://example.com/i/AB-12","more":[{"text":"Asha: both versions are ready, I need one number","at":"18:40","link":"https://example.com/i/AB-12"}]},
    {"id":"c2","source":"slack","kind":"moved","title":"Cart release is now tomorrow","text":"The last test failed on the discount line. Dev fixed it at five and wants one more night of testing.","who":["Dev","Ira"],"at":"17:12","more":[{"text":"Dev: the discount line fails again","at":"15:20"},{"text":"Dev: fixed, running it again overnight","at":"17:05"},{"text":"Ira: telling the two stores now","at":"17:12"}]},
    {"id":"c3","source":"pulse","kind":"stuck","title":"Points export has stood still for nine days","text":"Everyone thinks someone else has it. It was last touched on 20 December.","who":["Kabir"],"at":"11:30","link":"https://example.com/i/AB-31","figure":{"value":9,"unit":"days","was":4}},
    {"id":"c4","source":"mail","kind":"said","title":"Northwind asks for a date","text":"Their second mail this week about the import. Nobody has answered yet.","who":["Northwind"],"at":"14:10"},
    {"id":"c5","source":"slack","kind":"decided","title":"Support answers move to one channel","text":"From Monday all of them go to one place, and Ira keeps the list.","who":["Ira"],"at":"12:45"},
    {"id":"c6","source":"pulse","kind":"number","title":"Finished today","at":"21:50","figure":{"value":11,"unit":"items","was":6,"points":[4,6,5,7,3,6,11]}},
    {"id":"c7","source":"code","kind":"moved","title":"Your own session: flow screens","text":"Three screens are done, the last one waits for a picture.","at":"20:15"},
    {"id":"c8","source":"meetings","kind":"risk","title":"The import may not be ready by Friday","text":"Two of five parts are open and Kabir is away on Thursday.","who":["Kabir","Asha"],"at":"16:00"},
    {"id":"c9","source":"desk","kind":"something","title":"A kind this app doesn't know","text":"It is still a plain card.","at":"09:30"}],
    "slots":[{"at":"10:50","mins":90,"work":"assigned","items":[{"title":"Yearly plan review","mins":30,"next":"Choose one of the two prices","why":"It blocks the release"},{"title":"Test the cart release","mins":45,"done":true}]},
    {"at":"14:10","mins":90,"work":"focus","items":[{"title":"Final model","mins":90,"next":"Write down what it has to do"}]}],
    "sources":[{"id":"pulse","label":"Pulse","at":"22:04","ok":true},{"id":"slack","label":"Slack","at":"22:09","ok":true},{"id":"mail","label":"Work mail","at":"22:11","ok":true},{"id":"meetings","label":"Meetings","ok":false,"note":"not connected yet"}]}
    """#
}
#endif
