#if targetEnvironment(simulator)
import SwiftUI
import UIKit

extension V2Shots {
    static func chief(_ name: String) -> AnyView? {
        guard name.hasPrefix("v2chief") else { return nil }
        let store = ChiefStore.shared, voice = ChiefVoice.shared
        ChiefVoiceKey.agent = "agent_made_up"
        ChiefVoiceKey.set("made-up")
        let me = J(["name": "Nora", "persona": "", "about": "", "memory": "# With him\n- He decides by the evening, never in the middle of focus work.\n- The launch waits for the second check of the emails.", "made": "",
                    "open": [["id": "a1", "title": "Check the new order page", "work": "assigned", "mins": 30], ["id": "f1", "title": "Write the launch plan", "work": "focus", "mins": 90]]] as [String: Any])
        switch name {
        case "v2chief": store.pretend(me, talk, photo: face)
        case "v2chiefnew": store.pretend(me, [])
        case "v2chiefpicks": store.pretend(me, [Self.night(nil)], photo: face)
        case "v2chieftaken": store.pretend(me, [Self.night(["assigned": "1", "focus": "5"]), ChiefLine(who: .her, text: "Done, they stand first in their slots. Sleep well.")], photo: face)
        case "v2chiefbusy": store.pretend(me, Array(talk.prefix(3)), busy: "Looking in Pulse", photo: face)
        case "v2chiefoff": store.pretend(me, Array(talk.prefix(3)) + [ChiefLine(who: .her, text: "No internet.", failed: true)])
        case "v2chiefme", "v2chiefmelow":
            store.pretend(me, talk, photo: name == "v2chiefme" ? face : nil)
            return AnyView(ChiefProfile().defaultScrollAnchor(name == "v2chiefmelow" ? .bottom : .top))
        case "v2chiefring", "v2chiefcall", "v2chieflook", "v2chieffail":
            store.pretend(me, talk, photo: name == "v2chieffail" ? nil : face)
            switch name {
            case "v2chiefring": voice.pretend(.ringing)
            case "v2chiefcall": voice.pretend(.on, hers: "The order page is done. What's left is the second check of the emails, and that one waits for you.", talks: true)
            case "v2chieflook": voice.pretend(.on, hers: "One moment, I look.", doing: "Looking in Pulse")
            default: voice.pretend(.failed("Calls need your own ElevenLabs key. Add it in Setup; her voice is made there."))
            }
            return AnyView(ChiefCall())
        case "v2chiefpc":
            let split: [[String: Any]] = [["name": "Shop", "seconds": 7400], ["name": "Phone app", "seconds": 4100], ["name": "Other", "seconds": 900]]
            let apps: [[String: Any]] = [["app": "Claude", "seconds": 12400, "projects": split], ["app": "Browser", "seconds": 6200], ["app": "Editor", "seconds": 2500]]
            let day = Board.dayF.string(from: Date()), t = Today(day: ["day": day, "active": 21100, "first": "10:40", "last": "19:05", "apps": apps], at: Date())
            return AnyView(ScrollView { PCStatsView(days: [t].compactMap { $0 }, focus: day).padding(.horizontal, 16) }.background(Skin.v2 ? Skin.page : Paper.page))
        case "v2chiefkey": return AnyView(NavigationStack { Form { ChiefSetupSection() } })
        default: return nil
        }
        return AnyView(ChiefChat())
    }

    private static func at(_ h: Int, _ m: Int) -> Double { (Calendar.current.date(bySettingHour: h, minute: m, second: 0, of: Date()) ?? Date()).timeIntervalSince1970 }

    private static var talk: [ChiefLine] {
        [ChiefLine(who: .call, text: "4 min. You want the order page out on Monday, and Sam writes the help text.", at: at(9, 10), noted: ["The order page goes out on Monday."]),
         ChiefLine(who: .him, text: "What is still open for it?", at: at(9, 40)),
         ChiefLine(who: .her, text: "Two things. Sam's help text isn't there yet, and nobody has looked at the page on a small phone.\n\nI'd ask Sam today: without the text it can't go out on Monday.", at: at(9, 41), looked: ["Pulse", "her notes"]),
         ChiefLine(who: .him, text: "Yes, write to Sam", at: at(9, 42)),
         ChiefLine(who: .her, text: "Here it is.", at: at(9, 42), drafts: [ChiefDraft(kind: .message, to: "Sam", text: "Hi Sam, the order page goes out on Monday. Can you send the help text by Friday noon? Then there is time to read it once.")], noted: ["Ask Sam for the help text by Friday."])]
    }

    private static func night(_ picked: [String: String]?) -> ChiefLine {
        ChiefLine(who: .her, text: "Too busy tonight? No problem. Pick one of each for tomorrow, and I put them first in your slots.", at: at(0, 0),
                  picks: [ChiefPick(id: "1", title: "Check the new order page", work: "assigned", mins: 30), ChiefPick(id: "2", title: "Answer the three open questions of the help desk", work: "assigned", mins: 20),
                          ChiefPick(id: "3", title: "Talk with Sam about the help text", work: "team", mins: 15), ChiefPick(id: "4", title: "Plan the week with everybody", work: "team", mins: 45),
                          ChiefPick(id: "5", title: "Write the launch plan", work: "focus", mins: 90), ChiefPick(id: "6", title: "Draw the second step of the page", work: "focus", mins: 120)],
                  picked: picked, day: BriefTime.add(LifeDay.key(), 1))
    }

    private static var face: UIImage {
        UIGraphicsImageRenderer(size: CGSize(width: 400, height: 400)).image { c in
            UIColor(red: 0.86, green: 0.80, blue: 0.74, alpha: 1).setFill(); c.fill(CGRect(x: 0, y: 0, width: 400, height: 400))
            UIColor(red: 0.30, green: 0.22, blue: 0.20, alpha: 1).setFill()
            c.cgContext.fillEllipse(in: CGRect(x: 128, y: 80, width: 144, height: 170))
            c.cgContext.fillEllipse(in: CGRect(x: 60, y: 260, width: 280, height: 260))
        }
    }
}
#endif
