#if targetEnvironment(simulator)
import AVFoundation
import SwiftUI

@MainActor
enum Shots {
    nonisolated static var name: String { ProcessInfo.processInfo.environment["MOO_SHOT"] ?? "" }
    static func closet(_ tab: String) -> [String: Any] {
        func slot(_ k: String, _ n: String, _ o: [(String, String)], on: [String] = []) -> [String: Any] {
            ["key": k, "name": n, "on": on, "options": o.map { x -> [String: Any] in ["key": x.0, "name": x.1] }]
        }
        let emotes = [("wave", "Wave"), ("namaste", "Namaste"), ("thumbs", "Thumbs up"), ("peace", "Peace + wink"), ("clap", "Clap"), ("laugh", "Giggle"), ("touched", "Hand on heart"), ("shrug", "Shrug")]
        return ["who": "momo3d", "ready": true, "room": ["open": true, "tab": tab, "slots": [
            slot("sets", "Outfits", [("a", "Red set"), ("b", "Denim")]),
            slot("tops", "Tops", [("redtop", "Red top"), ("croptop", "Crop top"), ("net", "Net top")], on: ["redtop"]),
            slot("bottoms", "Bottoms", [("jeans", "Jeans"), ("pants", "Pants")], on: ["jeans"]),
            slot("inner", "Inner wear", [("inner", "Inner wear")], on: ["inner"]),
            slot("feet", "Feet", [("heels", "Heels")], on: ["heels"]),
            slot("necklace", "Necklace", [("chain", "Chain")]),
            slot("earrings", "Earrings", [("hoops", "Hoops")]),
            slot("bracelet", "Bracelets", [("bangle", "Bangle")]),
            slot("head", "Head", [("tikka", "Tikka")]),
            slot("nails", "Nails", [("red", "Red")]),
            slot("emotes", "Emotes", emotes, on: tab == "emotes" ? ["wave"] : [])] as [[String: Any]]] as [String: Any]]
    }
    nonisolated static var on: Bool { !name.isEmpty }

    static func clean() {
        let dir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        try? FileManager.default.removeItem(at: dir.appendingPathComponent("routine.json"))
    }

    @MainActor static func planWork(_ day: String) {
        let store = RoutineStore.shared
        store.setWork { $0 = [] }
        store.pretend(day, type: "normal")
        let all: [(String, String, Int, String)] = [("Fix the header on small phones", "assigned", 60, "WEB-214"), ("Check the new form", "assigned", 30, ""), ("Answer the client about the invoice", "assigned", 20, ""),
                             ("Rework the search page", "assigned", 120, "WEB-201"), ("Test the import with a big file", "assigned", 60, ""), ("Write the onboarding page", "focus", 45, ""),
                             ("Think through the referral flow", "focus", 60, ""), ("Sketch the empty pages", "focus", 30, ""), ("Review two open changes", "team", 40, ""),
                             ("Reply to mails", "mixed", 20, ""), ("Plan the next sprint", "mixed", 30, "")]
        for (t, k, m, p) in all {
            store.addWork(t, k, from: day, pulse: p.isEmpty ? nil : p, mins: m)
        }
    }
    static let work = V2WorkMade(offers: [
        "assigned": [WorkOffer(title: "Make the menu work with the keyboard", pulse: "WEB-188", line: "WEB-188, late"), WorkOffer(title: "Show the delivery date in the cart", pulse: "APP-140", line: "APP-140, high"),
                     WorkOffer(title: "Shorter texts on the first page", pulse: "WEB-230", line: "WEB-230")],
        "mixed": [WorkOffer(title: "Renew the domain")],
        "focus": [WorkOffer(title: "Write the release note", line: "On today's list"), WorkOffer(title: "Check the new prices", line: "On today's list")]])

    @MainActor static func workPage(_ name: String, _ day: String) -> AnyView {
        let store = RoutineStore.shared, next = RTime.add(day, 1), tag = WorkRule.tag(day, "f1")
        var made = work
        func page(_ id: String) -> AnyView { AnyView(V2Work(day: day, id: id, made: made) {}) }
        store.pretend(next, type: "normal")
        planWork(name.hasPrefix("workplan") ? next : day)
        if name.hasPrefix("workplan") {
            if name == "workplankept" { store.setWorks(next, [:], set: true) }
            let p = V2WorkPlan(day: next, made: made) {}
            return name == "workplanlow" ? AnyView(p.defaultScrollAnchor(.bottom)) : AnyView(p)
        }
        if name == "workwait" {
            let cur = RTime.nowRel()
            if let l = store.blocks(day).first(where: { $0.id == "lunch" }) { store.answer(day, l, "planned", at: l.at) }
            if let f = store.blocks(day).first(where: { $0.id == "f1" }) { store.move(day, f, to: RTime.clock(max(0, cur - 2)), every: false, push: false) }
            return page("f1")
        }
        V2Shots.workOn(day)
        if name == "workempty" { store.setWork { l in l.removeAll { $0.work == "focus" } }; return page("f1") }
        if let id = store.addWork("List what slows sign-up", "focus", from: day, mins: 30) { store.setDone(id, true, in: tag) }
        switch name {
        case "workslide": made.slide = 150; made.card = 120
        case "workitem": made.item = store.carried(tag).first?.id ?? ""
        case "workover":
            for o in store.on() { store.finish(day, o.block) }
        default: break
        }
        return name == "worklow" ? AnyView(V2Work(day: day, id: "f1", made: made) {}.defaultScrollAnchor(.bottom)) : page("f1")
    }

    @MainActor static func unsaid(_ day: String) {
        let store = RoutineStore.shared
        for b in store.blocks(day) where b.kind == "meal" && b.of.isEmpty && b.start < RTime.nowRel() { store.unsay(day, b) }
    }
}

struct StoryShot: View {
    var body: some View {
        ZStack(alignment: .topLeading) {
            LinearGradient(colors: [.orange, .pink, .purple], startPoint: .top, endPoint: .bottom).ignoresSafeArea()
            Image(systemName: "xmark").font(.system(size: 15, weight: .semibold)).foregroundStyle(.white)
                .frame(width: 36, height: 36).background(Circle().fill(Color.black.opacity(0.6))).padding(.leading, 12).padding(.top, 8)
            Text("Reply\u{2026}").foregroundStyle(.white).padding(.horizontal, 16).frame(maxWidth: .infinity, minHeight: 44, alignment: .leading)
                .overlay(Capsule().stroke(.white.opacity(0.7))).padding(.horizontal, 12).padding(.bottom, 12)
                .frame(maxHeight: .infinity, alignment: .bottom)
        }
        .overlay(alignment: .bottomTrailing) { StorySaveButton(at: "/stories/someone/1/").padding(.trailing, 12).padding(.bottom, 84) }
        .modifier(StorySaveAsk())
        .onAppear { if Shots.name == "storyask" { StorySaver.shared.asking = true } }
    }
}

struct ReelsShot: View {
    @State private var ready = false

    var body: some View {
        ZStack {
            Color.white.ignoresSafeArea()
            if ready { SavedReelsView() }
        }
        .task {
            await Self.make()
            ready = true
        }
    }

    @MainActor private static func make() async {
        let fm = FileManager.default
        let base = fm.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        let reels = base.appendingPathComponent("SavedReels", isDirectory: true)
        let own = fm.urls(for: .documentDirectory, in: .userDomainMask)[0].appendingPathComponent("Downloads", isDirectory: true)
        for d in [reels, own] { try? fm.createDirectory(at: d, withIntermediateDirectories: true) }
        Downloads.useOwn()
        UserDefaults.standard.set(Shots.name == "reelsauto", forKey: "reels.auto")
        let clip = "some.one_story_2026-12-17_1405_000004.mp4"
        await video(own.appendingPathComponent(clip), 0.55)
        for (n, who) in ["some.one", "another", "some.one", "wide"].enumerated() {
            let size = who == "wide" ? CGSize(width: 1200, height: 900) : CGSize(width: 1080, height: 1920)
            try? photo(size, 0.1 + Double(n) * 0.2).write(to: own.appendingPathComponent("\(who)_story_2026-12-1\(3 + n)_0930_00000\(n).jpg"))
        }
        if Shots.name == "reelsgrid" {
            for n in 0..<2 {
                let f = fm.temporaryDirectory.appendingPathComponent("same-\(n).jpg")
                try? photo(CGSize(width: 1080, height: 1920), 0.35 + Double(n) * 0.3).write(to: f)
                if let p = Downloads.put(f, "same.name_story_2026-12-17_1200_000009.jpg") { StoryShelf.keep(f, p.name) }
            }
        }
        for (n, code) in ["AAAAA1", "AAAAA2"].enumerated() {
            await video(reels.appendingPathComponent(code + ".mp4"), 0.8 + Double(n) * 0.1)
            try? photo(CGSize(width: 540, height: 960), 0.8 + Double(n) * 0.1).write(to: reels.appendingPathComponent(code + ".jpg"))
        }
        let items = ["AAAAA1", "AAAAA2"].map { c in
            "\"\(c)\":{\"code\":\"\(c)\",\"kind\":\"reel\",\"video\":\"\",\"cover\":\"\",\"caption\":\"A reel's own words, long enough to go over more than one line here\",\"user\":\"reel.maker\",\"w\":540,\"h\":960}"
        }
        let index = "{\"order\":[\"AAAAA1\",\"AAAAA2\"],\"items\":{" + items.joined(separator: ",") + "},\"skip\":[],\"kept\":[\"AAAAA1\",\"AAAAA2\"]}"
        if Shots.name == "reelsgrid" {
            try? fm.removeItem(at: reels.appendingPathComponent("index.json"))
        } else {
            try? Data(index.utf8).write(to: reels.appendingPathComponent("index.json"))
        }
        if Shots.name == "reelsreel" { ReelOpen.shared.code = "AAAAA1"; return }
        StoryShelf.shared.wake()
        for _ in 0..<50 where StoryShelf.shared.list.count < 5 { try? await Task.sleep(nanoseconds: 100_000_000) }
        let list = StoryShelf.shared.list
        switch Shots.name {
        case "reelsphoto", "reelsauto": ReelOpen.shared.code = list.first { $0.photo && $0.user == "another" }?.code
        case "reelswide": ReelOpen.shared.code = list.first { $0.user == "wide" }?.code
        case "reelsstory": ReelOpen.shared.code = StoryShelf.code(clip)
        default: ReelOpen.shared.code = nil
        }
    }

    @MainActor private static func photo(_ size: CGSize, _ hue: Double) -> Data {
        let f = UIGraphicsImageRendererFormat()
        f.scale = 1
        return UIGraphicsImageRenderer(size: size, format: f).jpegData(withCompressionQuality: 0.9) { c in
            for y in stride(from: 0, to: size.height, by: 60) {
                UIColor(hue: hue, saturation: 0.6, brightness: 0.35 + 0.6 * y / size.height, alpha: 1).setFill()
                c.fill(CGRect(x: 0, y: y, width: size.width, height: 60))
            }
            UIColor.white.setFill()
            c.cgContext.fillEllipse(in: CGRect(x: size.width / 2 - 150, y: size.height / 2 - 150, width: 300, height: 300))
        }
    }

    @MainActor private static func video(_ to: URL, _ hue: Double) async {
        try? FileManager.default.removeItem(at: to)
        let w = 540, h = 960
        guard let out = try? AVAssetWriter(outputURL: to, fileType: .mp4) else { return }
        let track = AVAssetWriterInput(mediaType: .video, outputSettings: [AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: w, AVVideoHeightKey: h])
        let into = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: track, sourcePixelBufferAttributes: [
            kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA, kCVPixelBufferWidthKey as String: w, kCVPixelBufferHeightKey as String: h])
        out.add(track)
        guard out.startWriting() else { return }
        out.startSession(atSourceTime: .zero)
        for n in 0..<40 {
            while !track.isReadyForMoreMediaData { try? await Task.sleep(nanoseconds: 5_000_000) }
            var made: CVPixelBuffer?
            CVPixelBufferCreate(nil, w, h, kCVPixelFormatType_32BGRA, nil, &made)
            guard let b = made else { continue }
            CVPixelBufferLockBaseAddress(b, [])
            if let c = CGContext(data: CVPixelBufferGetBaseAddress(b), width: w, height: h, bitsPerComponent: 8,
                                 bytesPerRow: CVPixelBufferGetBytesPerRow(b), space: CGColorSpaceCreateDeviceRGB(),
                                 bitmapInfo: CGImageAlphaInfo.premultipliedFirst.rawValue | CGBitmapInfo.byteOrder32Little.rawValue) {
                c.setFillColor(UIColor(hue: hue, saturation: 0.5, brightness: 0.7, alpha: 1).cgColor)
                c.fill(CGRect(x: 0, y: 0, width: w, height: h))
                c.setFillColor(UIColor.white.cgColor)
                c.fillEllipse(in: CGRect(x: 190, y: 780 - n * 18, width: 160, height: 160))
            }
            CVPixelBufferUnlockBaseAddress(b, [])
            _ = into.append(b, withPresentationTime: CMTime(value: CMTimeValue(n), timescale: 4))
        }
        track.markAsFinished()
        await out.finishWriting()
    }
}

struct LockShot: View {
    let cards: [DayNow]
    @ObservedObject private var look = Look.shared
    @Environment(\.colorScheme) private var scheme
    var body: some View {
        VStack(spacing: 16) {
            ForEach(cards.indices, id: \.self) { i in
                DayFace(n: cards[i], over: cards[i].end <= Date(), acc: look.accent.color)
                    .background(RoundedRectangle(cornerRadius: 24, style: .continuous).fill(scheme == .dark ? Color.black : Color.white))
            }
            Spacer()
        }
        .padding(.horizontal, 14).padding(.top, 90)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(Color.gray.opacity(0.35).ignoresSafeArea())
    }
    static func late(_ n: DayNow) -> DayNow {
        var x = n
        x.start = Date().addingTimeInterval(-6000)
        x.end = Date().addingTimeInterval(-400)
        return x
    }
}

@MainActor
enum GmailShots {
    static func view(_ name: String) -> AnyView {
        let now = Date().timeIntervalSince1970, h = 3600.0, d = 86400.0
        func row(_ id: String, _ from: String, _ subject: String, _ snippet: String, _ ago: Double, unread: Bool = false, n: Int = 1) -> GmailRow {
            GmailRow(id: id, key: id + "-m", newest: id + "-m", from: from, subject: subject, snippet: snippet,
                     at: now - ago, unread: unread, count: n)
        }
        let rows = [
            row("t1", "Legal team", "Contract for Q1, final version", "Attached the signed copy. Let me know if anything else is needed.", 2 * h, unread: true, n: 3),
            row("t4", "Release team", "Release notes 2.4", "What changed this week, and two fixes that need a look.", 5 * h, unread: true),
            row("t5", "Supper club", "Dinner on Saturday?", "Thinking of the new place near the park, 8 pm?", 2 * d, n: 2),
            row("t3", "Lease office", "Flat lease renewal", "The owner agreed to the new terms. Sign by Friday.", 3 * d, n: 4),
            row("t6", "Tax adviser", "Tax papers for 2026", "All the forms in one folder, ready when you are.", 6 * d),
            row("t2", "Visa desk", "Visa appointment documents", "Here are the documents you asked for, all in one place.", 20 * d, n: 2)
        ]
        let pins = ["t2": now, "t3": now - 600, "t6": now - 1200]
        let marks = ["t6": GmailStore.Mark(key: "t6-m", state: "done", until: 0, at: now - h)]
        let g = GmailStore.shared
        g.pretend(rows, pins: pins, marks: marks)
        g.setShowAll(name == "gmailpinall")
        if name == "gmailpick" { return AnyView(GmailChatView(picking: ["t1", "t2"])) }
        return AnyView(GmailChatView())
    }
}

struct ShotView: View {
    @State private var view: AnyView?

    var body: some View {
        ZStack {
            Paper.page.ignoresSafeArea()
            if let view { view }
        }
        .onAppear { if view == nil { view = make() } }
    }

    @MainActor private func gym() -> AnyView {
        Shots.clean()
        let book = GymBook.shared
        var s = GymSaved()
        func did(_ d: GymDay, _ ago: Double) -> GymSession {
            let start = Date().addingTimeInterval(-ago * 86400)
            let w: [String: Double] = ["0122": 50, "0042": 40, "0025": 45, "k01": 12.5, "0211": 20, "0198": 15, "0118": 50, "k09": 45,
                                       "0080": 15, "0127": 100, "0018": 7, "0205": 20, "0227": 10]
            let list = d.slots.compactMap { p -> GymEx? in
                guard let l = GymLibrary.byID[p.lib] else { return nil }
                let reps = p.lib == "0042" ? p.hi : p.lo
                return GymEx(lib: p.lib, name: l.title, part: p.part,
                             sets: (0..<p.sets).map { GymSet(kg: w[p.lib] ?? 0, reps: reps, done: start.addingTimeInterval(Double($0) * 180)) }, rest: p.rest)
            }
            var x = GymSession(start: start, parts: ["legs", "chest", "back", "shoulders", "biceps", "triceps"], place: "Gym", minutes: 60,
                               intensity: "steady", exercises: list)
            x.day = d.id
            x.end = start.addingTimeInterval(3900)
            x.sync.done = true
            return x
        }
        s.sessions = [did(GymPlan.days[0], 5), did(GymPlan.days[1], 2)]
        for x in s.sessions { for e in x.exercises { s.last[e.lib] = e.sets.last } }
        book.pretend(s)
        let next = book.planned(book.nextDay)
        switch Shots.name {
        case "gymhome": return AnyView(GymHome())
        case "roomwait", "roomsoon", "roomout", "roomdone":
            let store = RoutineStore.shared, day = RTime.today(), cur = RTime.nowRel()
            store.pretend(day, type: "gym")
            guard let b = store.blocks(day).first(where: { $0.kind == "gym" }) else { return AnyView(GymHome()) }
            let by = ["roomwait": 12, "roomsoon": -75, "roomout": 52, "roomdone": 110][Shots.name] ?? 0
            store.move(day, b, to: RTime.clock(cur - by), every: false, push: false)
            let left = RTime.clock(cur - by - 3)
            if by > 20 {
                store.start(day, id: "gym", at: RTime.moment(day, left) ?? Date())
                store.setAway(day, RoutineAway(left: left, gym: true), started: left)
            }
            if Shots.name == "roomdone", let g = store.blocks(day).first(where: { $0.kind == "gym" }) {
                var a = RoutineAway(left: left, gym: true)
                a.back = RTime.clock(cur - 12)
                store.setAway(day, a)
                store.finish(day, g, at: RTime.clock(cur - 12))
            }
            return AnyView(GymHome())
        case "gymplan": return AnyView(NavigationStack { GymPlanView() })
        case "gymplanb": return AnyView(NavigationStack { GymPlanView(start: "full_b") }.defaultScrollAnchor(.bottom))
        case "gymplanc": return AnyView(NavigationStack { GymPlanView(start: "upper_c") })
        case "gymsetup": return AnyView(GymSessionSetup())
        case "gymlift": return AnyView(GymLiftSheet(lift: GymLibrary.byID["k02"] ?? GymLibrary.all[0]))
        case "gympick", "gympickown":
            let mine = Shots.name == "gympickown", d = GymPlan.days[0], s = d.slots[mine ? 3 : 0]
            return AnyView(GymPickSheet(title: "Swap", part: s.part, muscle: GymLibrary.byID[s.lib]?.muscle,
                                        skip: mine ? [s.lib] : Set(d.slots.map(\.lib)).subtracting([s.lib]).union(["0127"]), like: mine ? s.lib : "0127",
                                        slot: mine ? nil : s, note: mine ? nil : "Keeps 3 × 8–10 and its place, for today.") { _, _ in })
        case "gymdone": return AnyView(GymDoneView(session: s.sessions[1]) {})
        case "gymhers", "gymherslow", "gymhersdone":
            let day = RTime.add(RTime.today(), -1)
            let rows: [[String: Any]] = GymPlan.days[2].slots.flatMap { p in
                (0..<p.sets).map { _ -> [String: Any] in ["lib": p.lib, "name": p.her, "kg": 0, "reps": p.lo, "at": day + " 21:00:00"] }
            }
            s.older = GymBook.read([["plan_id": 9001, "day": day, "name": "Upper body C", "sets": rows]], but: [])
            book.pretend(s)
            if Shots.name == "gymhersdone", let c = book.finished.first { return AnyView(GymDoneView(session: c, title: GymText.day.string(from: c.start)) {}) }
            return Shots.name == "gymherslow" ? AnyView(GymHome().defaultScrollAnchor(.bottom)) : AnyView(GymHome())
        default:
            var x = GymSession(start: Date().addingTimeInterval(-300), parts: ["legs"], place: "Gym", minutes: 60, intensity: "steady", exercises: next)
            x.day = book.nextDay.id
            x.current = Shots.name == "gymfirst" ? 0 : 1
            s.sessions.append(x)
            book.pretend(s)
            if Shots.name == "gymlast" {
                book.tick(1, 0)
                book.setReps(1, 1, (next[1].lo ?? 8) - 2)
                book.tick(1, 1)
            }
            if Shots.name == "gymorder" { return AnyView(GymOrderSheet()) }
            return AnyView(GymWorkoutView { _ in })
        }
    }

    @MainActor private func make() -> AnyView {
        if Shots.name.hasPrefix("gym") || Shots.name.hasPrefix("room") { return gym() }
        if Shots.name.hasPrefix("story") { return AnyView(StoryShot()) }
        if Shots.name.hasPrefix("gmail") { return GmailShots.view(Shots.name) }
        if Shots.name.hasPrefix("mkt") { return MarketsShots.view(Shots.name) }
        if Shots.name.hasPrefix("tale") { return AnyView(TaleShot()) }
        if Shots.name.hasPrefix("wardrobe") {
            let tab = Shots.name == "wardrobe" ? "emotes" : "tops"
            return AnyView(ZStack {
                LinearGradient(colors: [Color(white: 0.36), Color(white: 0.1)], startPoint: .top, endPoint: .bottom).ignoresSafeArea()
                Wardrobe {}
            }.onAppear { DeskPage.shared.face = CallFace(Shots.closet(tab)) })
        }
        if Shots.name.hasPrefix("reels") { return AnyView(ReelsShot()) }
        Shots.clean()
        let store = RoutineStore.shared, day = RTime.today(), cur = RTime.nowRel()
        func find(_ id: String) -> RBlock { store.blocks(day).first { $0.id == id } ?? store.blocks(day)[0] }
        store.setProject(day, find("f1"), "Project A", every: true)
        if let v = night(store, day, cur) { return v }
        if ["seen", "edit", "swipe"].contains(where: { Shots.name.hasPrefix($0) }) || ["offwhy", "offran", "offelse"].contains(Shots.name) {
            return full(store, day, cur)
        }
        if let lunch = store.blocks(day).first(where: { $0.id == "lunch" }) {
            store.move(day, lunch, to: RTime.clock(max(0, cur - 2)), every: false, push: false)
        }
        for b in store.blocks(day) where b.start < cur - 2 && b.id != "lunch" && b.of.isEmpty {
            let c = Routine.choices[b.kind]?.first?.0 ?? "done"
            store.answer(day, b, b.id == "brk1" ? "none" : c, project: b.project, rating: b.rate.isEmpty ? nil : 4, at: b.at)
        }
        let lunch = find("lunch"), focus = find("f1"), bed = find("bed"), wake = store.blocks(RTime.add(day, 1)).first { $0.id == "wake" } ?? lunch
        let next = RTime.add(day, 1)
        func nav<V: View>(_ v: V) -> AnyView { AnyView(NavigationStack { v }) }
        if let v = V2Shots.view(Shots.name) { return v }
        switch Shots.name {
        case "call": return AnyView(VideoCall(drawer: true))
        case "callfile":
            AvatarStore.save("momo.json", Data("{}".utf8), tag: nil)
            AvatarStore.save("momo.glb", Data(repeating: 7, count: 45_000_000), tag: nil)
            return AnyView(VideoCall(drawer: true))
        case "food": return AnyView(BlockSheet(day: day, block: lunch, full: true, plate: RtEaten()))
        case "foodpicked":
            return AnyView(BlockSheet(day: day, block: lunch, full: true, plate: RtEaten(n: ["roti": 2, "dal": 1], order: ["roti", "dal"], typed: ["home pickle"])))
        case "foodsearch": return AnyView(BlockSheet(day: day, block: lunch, full: true, plate: RtEaten(n: ["roti": 3], order: ["roti"], q: "sweet p")))
        case "foodkind":
            return nav(ScrollView { RtFoodPicker(eaten: .constant(RtEaten(n: ["sweet potato": 1], order: ["sweet potato"])), plan: "", meals: [], kind: "Sabzi & sides").padding(20) }.background(Paper.page))
        case "foodquick": return nav(ScrollView { RtFoodPicker(eaten: .constant(RtEaten()), plan: "", meals: [], kind: RtFoods.quickName).padding(20) }.background(Paper.page))
        case "swapadd": return nav(RtSwap(part: nil, scopes: true) { _, _ in })
        case "vitals", "vitalsday", "vitalsrow":
            let ate = ["breakfast": "5 egg omelette, 2 roti, 1 banana", "lunch": "3 roti, dal, 1 katori curd", "snack": "2 soya chilla, 1 banana"]
            for n in 1...5 {
                let d = RTime.add(day, -n)
                for b in store.blocks(d) { if let t = ate[b.meal], b.of.isEmpty { store.answer(d, b, "other", note: t, at: b.at, filed: true) } }
            }
            if Shots.name == "vitalsrow" { return AnyView(BlockSheet(day: day, block: lunch, full: true)) }
            return nav(RtVitalsPage(day: day, opensDay: Shots.name == "vitalsday"))
        case "fillers", "fillersnack", "fillersday":
            store.answer(day, find("breakfast"), "other", note: "5 egg omelette, 2 roti, 1 banana", at: find("breakfast").at, filed: true)
            if Shots.name == "fillers" { return AnyView(BlockSheet(day: day, block: find("lunch"), full: true)) }
            store.answer(day, find("lunch"), "none", at: find("lunch").at, filed: true)
            return Shots.name == "fillersday" ? AnyView(RoutinePage()) : AnyView(BlockSheet(day: day, block: find("snack"), full: true))
        case "answer": return AnyView(BlockSheet(day: day, block: lunch, full: true))
        case "inputsmeal", "inputsfood", "inputslist":
            let b = find(Shots.name == "inputslist" ? "bath" : "lunch")
            if b.id == "bath", let a = store.answers(day)["bath"] { store.undo(a) }
            store.start(day, id: b.id)
            let s = RtInputsState(day, b)
            if Shots.name == "inputsfood" { s.turn(true); s.eaten = RtEaten(n: ["roti": 2, "dal": 1], order: ["roti", "dal"]) }
            return AnyView(RtInputsPage(state: s) {})
        case "inputslate", "opensheet", "openday", "openedit":
            working(store, day, cur, 34)
            Shots.unsaid(day)
            let b = find("breakfast")
            if Shots.name == "openday" { return AnyView(RoutinePage()) }
            if Shots.name == "openedit" { return nav(RtEdit(day: day, block: b) {}) }
            return Shots.name == "opensheet" ? AnyView(BlockSheet(day: day, block: b, full: true)) : AnyView(RtInputsPage(state: RtInputsState(day, b, again: true)) {})
        case "bedalarm": return nav(RtAlarmEdit(day: day, block: bed, start: bed.at, long: bed.mins) {})
        case "inputsinstead", "inputsbreak":
            working(store, day, cur, 34)
            if Shots.name == "inputsbreak" {
                if let a = store.answers(day)["brk1"] { store.undo(a) }
                store.start(day, id: "brk1")
            }
            let s = RtInputsState(day, find(Shots.name == "inputsbreak" ? "brk1" : "f1"))
            if Shots.name == "inputsinstead" { s.turn(true) }
            return AnyView(RtInputsPage(state: s) {})
        case "workon", "worklow", "workslide", "workitem", "workwait", "workover", "workempty", "workplan", "workplankept", "workplanlow":
            return Shots.workPage(Shots.name, day)
        case "daywork":
            store.pretend(day, type: "normal")
            Shots.planWork(day)
            return AnyView(RoutinePage())
        case "yearplan", "yearpicked", "yearread", "yearempty", "yearwater", "yeardone", "yearmonth", "yearnext", "yearform", "yearformonce", "yearedit", "yeargoal":
            return Shots.year(Shots.name)
        case "yearday": return AnyView(RoutinePage())
        case "focus": return AnyView(BlockSheet(day: day, block: focus))
        case "bath": return AnyView(BlockSheet(day: day, block: find("bath")).onAppear { if let a = store.answers(day)["bath"] { store.undo(a) } })
        case "bed": return AnyView(BlockSheet(day: day, block: bed))
        case "tomorrow": return AnyView(BlockSheet(day: next, block: wake))
        case "cancel": return nav(RtCancel(day: day, block: lunch) {})
        case "event": return nav(RtEventForm(day: day, block: find("f1")) {})
        case "endday": return nav(RtEndDay(day: day, block: lunch) {})
        case "off": return nav(OffSheet(day: day))
        case "playing", "playsheet", "playlock", "played", "playown", "untaken", "latestart", "latesheet":
            func ago(_ m: Int) -> Date { Date().addingTimeInterval(Double(-m * 60)) }
            if Shots.name == "untaken" {
                store.answer(day, lunch, "planned", at: lunch.at)
                store.move(day, find("brk2"), to: RTime.clock(cur - 21), every: false, push: false)
                store.closeOver()
                return AnyView(BlockSheet(day: day, block: find("brk2"), full: true))
            }
            store.answer(day, lunch, "planned", at: lunch.at)
            if Shots.name.hasPrefix("late") {
                store.move(day, focus, to: RTime.clock(cur - 38), every: false, push: false)
                store.start(day, id: "f1")
                return Shots.name == "latesheet" ? AnyView(BlockSheet(day: day, block: find("f1"), full: true)) : AnyView(RoutinePage())
            }
            if Shots.name == "playown" {
                RoutinePlay.shared.pretend([RoutinePlay.Sitting(from: ago(170), to: ago(110)), RoutinePlay.Sitting(from: ago(43), to: ago(0))])
                store.played()
                return AnyView(RoutinePage())
            }
            let on = Shots.name != "played"
            store.move(day, find("game"), to: RTime.clock(cur - (on ? 50 : 100)), every: false, push: false)
            RoutinePlay.shared.pretend([RoutinePlay.Sitting(from: ago(on ? 43 : 93), to: ago(on ? 0 : 14))])
            store.played()
            if Shots.name == "playlock", let o = store.on().first { return AnyView(LockShot(cards: [store.liveCard(o)])) }
            return Shots.name == "playsheet" ? AnyView(BlockSheet(day: day, block: find("game"), full: true)) : AnyView(RoutinePage())
        case "ticks", "tickday", "ticksheet":
            for id in ["brk1", "lunch"] { if let a = store.answers(day)[id] { store.undo(a) } }
            store.move(day, find("lunch"), to: RTime.clock(max(0, cur - 90)), every: false, push: false)
            let later = store.blocks(day).filter { $0.start > cur && store.canTick(day, $0) }
            store.tick(day, Dictionary(later.prefix(4).map { ($0.key, true) }, uniquingKeysWith: { $1 }))
            if Shots.name == "ticks" { return nav(RtTickOff(day: day) {}) }
            return Shots.name == "tickday" ? AnyView(RoutinePage()) : AnyView(BlockSheet(day: day, block: later.first ?? bed, full: true))
        case "settings": return nav(RoutineSettingsView())
        case "week": return nav(RoutineWeek())
        case "busy":
            store.saveEvent(day, RoutineEvent(id: "ev-shot", name: "Doctor", at: RTime.clock(cur + 60), mins: 90, covers: ["f1", "brk2"]))
            return AnyView(RoutinePage())
        case "busyend", "covered", "offevent":
            let ev = RoutineEvent(id: "ev-shot", name: "Doctor", at: RTime.clock(cur + 60), mins: 90, covers: ["f1", "brk2"])
            store.saveEvent(day, ev)
            if Shots.name == "covered" { return AnyView(BlockSheet(day: day, block: find("f1"), full: true)) }
            if Shots.name == "offevent" { return nav(RtCancel(day: day, block: find("ev-shot")) {}) }
            return AnyView(RoutinePage().defaultScrollAnchor(.bottom))
        case "alarms": return nav(RtAlarms())
        case "alarmsown":
            store.saveExtra(day, RoutineExtra(id: "ex-shot1", name: "Minoxidil", at: "21:40", mins: 5))
            store.saveExtra(day, RoutineExtra(id: "ex-shot2", name: "Walk", at: "20:30", mins: 30, days: ["tue", "thu", "sat"]))
            return nav(RtAlarms().defaultScrollAnchor(.bottom))
        case "ringing": return nav(RtRinging())
        case "add": return nav(RtAlarmAdd(day: day) {})
        case "preset": return nav(RtExtraEdit(day: day, extra: RoutineExtra(name: "Minoxidil", at: "21:40", mins: 5), fresh: true) {})
        case "longer": return nav(RtAlarmEdit(day: day, block: lunch, start: RTime.clock(cur + 45), long: lunch.mins + 30) {})
        case "yourpc": RoutineSync.shared.pretend([], nil); return AnyView(PCView())
        case "why", "whypicked", "late", "waits", "pc", "pcon":
            store.move(day, lunch, to: RTime.clock(max(0, cur - 14)), every: false, push: false)
            let l = find("lunch")
            if Shots.name == "why" { return nav(RtWhy(day: day, block: l, answer: {}) {}) }
            if Shots.name == "whypicked" { return nav(RtWhy(day: day, block: l, start: "food", answer: {}) {}) }
            if Shots.name == "late" { return AnyView(BlockSheet(day: day, block: l, full: true)) }
            if Shots.name == "pc" { RoutineSync.shared.pretend([], nil, "K7TQ4MXP"); return nav(RtTimerPage()) }
            let seen = Date().timeIntervalSince1970 - 8
            RoutineSync.shared.pretend([RoutineSync.PC(id: "a1", name: "Desktop", seen: seen)],
                                       RoutineSync.Clock(mode: "break", until: Date().addingTimeInterval(540), left: 0, pc: true))
            if Shots.name == "pcon" { return nav(RtTimerPage()) }
            return AnyView(RoutinePage())
        case "start", "started", "startday", "startedday", "workwhy", "laterpick":
            store.answer(day, lunch, "planned", at: lunch.at)
            store.move(day, focus, to: RTime.clock(max(0, cur - 12)), every: false, push: false)
            if Shots.name.hasPrefix("started") { store.start(day, id: "f1") } else { store.stop(day, id: "f1") }
            if Shots.name == "workwhy" { return nav(RtWhy(day: day, block: find("f1")) {}) }
            if Shots.name == "laterpick" { return nav(RtWhy(day: day, block: find("f1"), pick: 30) {}) }
            return Shots.name.hasSuffix("day") ? AnyView(RoutinePage()) : AnyView(BlockSheet(day: day, block: find("f1"), full: true))
        case "on", "onsheet", "onover", "onoversheet", "onwait", "onlist", "onlock", "oninstead", "swiping", "onelse", "cancelled":
            working(store, day, cur, Shots.name.hasPrefix("onover") ? 96 : 34, lunch: Shots.name == "onwait" ? -6 : 25)
            if Shots.name == "oninstead" { store.answer(day, find("f1"), "other", note: "Fixing the server") }
            if Shots.name == "onlock", let o = store.on().first {
                let n = store.liveCard(o)
                return AnyView(LockShot(cards: [n, LockShot.late(n)] + (store.upcoming().map { [store.waitCard($0, nil)] } ?? [])))
            }
            if Shots.name == "onelse" { return nav(RtEventForm(day: day, starts: true) {}) }
            if Shots.name == "swiping" {
                let ahead = store.blocks(day).filter { $0.start > cur }
                if let a = ahead.first { RoutinePage.held[a.id] = 70 }
                if ahead.count > 1 { RoutinePage.held[ahead[1].id] = -70 }
                return AnyView(RoutinePage().defaultScrollAnchor(.center))
            }
            if Shots.name == "cancelled", let b = store.blocks(day).first(where: { $0.start > cur }) {
                _ = store.drop(day, b)
                return nav(RtCancel(day: day, block: b) {})
            }
            if Shots.name == "onlist" { return AnyView(RoutinePage().defaultScrollAnchor(.center)) }
            return ["on", "onover", "onwait"].contains(Shots.name) ? AnyView(RoutinePage()) : AnyView(BlockSheet(day: day, block: find("f1"), full: true))
        case "onmeal", "onmealsheet":
            store.answer(day, lunch, "planned")
            return Shots.name == "onmeal" ? AnyView(RoutinePage()) : AnyView(BlockSheet(day: day, block: find("lunch"), full: true))
        case "plate": return AnyView(BlockSheet(day: day, block: lunch, full: true))
        case "platepicked":
            if let b = store.blocks(day).first(where: { $0.id == "breakfast" }) { store.setParts(day, b, Array(store.parts(day, b).prefix(1)), every: false) }
            return AnyView(BlockSheet(day: day, block: find("lunch"), full: true, having: 2))
        case "plateswapped":
            store.setParts(day, lunch, RtPlan.parts("1 katori rice, 1 katori rajma, 1 katori sabzi, 1 katori curd", meal: "lunch"), every: false)
            return AnyView(BlockSheet(day: day, block: find("lunch"), full: true))
        case "swap", "swappaneer", "swapegg":
            let words = ["swap": "3 roti", "swappaneer": "100 g paneer", "swapegg": "5 egg omelette"][Shots.name] ?? ""
            return nav(RtSwap(part: RtPlan.parts(words, meal: "lunch").first, scopes: true) { _, _ in })
        case "swapadd": return nav(RtSwap(part: nil, scopes: true) { _, _ in })
        case "meals": return nav(RtMeals())
        case "details", "instead", "insteadpick", "insteadon", "insteadday":
            working(store, day, cur, 34)
            if Shots.name.hasPrefix("details") { store.setNote(day, find("f1"), "Export bug fixed, now the tests") }
            if Shots.name == "instead" { return AnyView(BlockSheet(day: day, block: find("f1"), full: true, picking: RtOther())) }
            if Shots.name == "insteadpick" { return AnyView(BlockSheet(day: day, block: find("f1"), full: true, picking: RtOther(work: "Team time", project: "Website"))) }
            if Shots.name == "insteadday" || Shots.name == "insteadon" { store.instead(day, find("f1"), RtOther(work: "Team time", project: "Website", typed: "client call")) }
            return Shots.name == "insteadday" ? AnyView(RoutinePage()) : AnyView(BlockSheet(day: day, block: find("f1"), full: true))
        case "done": return AnyView(BlockSheet(day: day, block: find("wake"), full: true))
        case "nextmeal": return AnyView(BlockSheet(day: next, block: store.blocks(next).first { $0.id == "lunch" } ?? lunch, full: true))
        case "overask":
            store.answer(day, lunch, "planned", at: lunch.at)
            store.move(day, focus, to: RTime.clock(max(0, cur - focus.mins - 30)), every: false, push: false)
            return AnyView(BlockSheet(day: day, block: find("f1"), full: true))
        case "overbath": return AnyView(BlockSheet(day: day, block: find("bath"), full: true))
        case "pillwait": return pill()
        case "pillon", "pillover":
            working(store, day, cur, Shots.name == "pillover" ? 96 : 34)
            return pill()
        case "placegym": return nav(RtGymPlace())
            store.endDay(day, from: lunch, reason: "unwell", note: "", keep: true)
            return AnyView(RoutinePage().defaultScrollAnchor(.bottom))
        case "dayoff":
            store.endDay(day, from: lunch, reason: "unwell", note: "", keep: true)
            return AnyView(RoutinePage())
        default: return AnyView(RoutinePage())
        }
    }

    @MainActor private func working(_ store: RoutineStore, _ day: String, _ cur: Int, _ ago: Int, lunch: Int = 25) {
        let from = cur - ago
        func at(_ id: String, _ m: Int) {
            guard let b = store.blocks(day).first(where: { $0.id == id }) else { return }
            store.move(day, b, to: RTime.clock(max(0, m)), every: false, push: false)
        }
        for b in store.blocks(day) where b.start >= from - 4 && b.start < cur - 2 && b.of.isEmpty && !["f1", "lunch", "brk1"].contains(b.id) {
            let m = from - 6 - b.mins
            at(b.id, m)
            store.answer(day, b, Routine.choices[b.kind]?.first?.0 ?? "done", project: b.project, rating: b.rate.isEmpty ? nil : 4, at: RTime.clock(m))
        }
        at("lunch", cur + lunch)
        at("f1", from - 4)
        store.start(day, id: "f1", at: RTime.moment(day, RTime.clock(from)) ?? Date())
    }

    @MainActor private func full(_ store: RoutineStore, _ day: String, _ cur: Int) -> AnyView {
        let n = Shots.name, last = RTime.add(day, -1), next = RTime.add(day, 1)
        store.pretend(day, type: "gym")
        func find(_ id: String, _ d: String? = nil) -> RBlock { store.blocks(d ?? day).first { $0.id == id } ?? store.blocks(d ?? day)[0] }
        func nav<V: View>(_ v: V) -> AnyView { AnyView(NavigationStack { v }) }
        func add(_ t: String, _ by: Int) -> String { RTime.clock(RTime.rel(t) + by) }
        store.setProject(day, find("f1"), "Project A", every: true)
        store.record(last, find("bed", last), "bed", from: nil, to: nil, at: "01:20")
        store.record(day, find("wake"), "up", from: nil, to: nil, rating: 4, at: "09:40", asleep: 40)
        let bath = find("bath"), f1 = find("f1"), lunch = find("lunch"), gym = find("gym")
        store.record(day, bath, "done", from: add(bath.at, 5), to: add(bath.endClock, 5), items: Array(store.settings.morning.dropLast(2)))
        store.record(day, find("breakfast"), "planned", from: find("breakfast").at, to: find("breakfast").endClock, at: find("breakfast").at)
        store.record(day, f1, "done", from: add(f1.at, 22), to: add(f1.endClock, 10), project: "Project A", rating: 4, note: "Export bug fixed, tests still to write")
        store.setParts(day, lunch, RtPlan.parts("1 katori rice, 1 katori rajma, 1 katori sabzi, 1 katori curd", meal: "lunch"), every: false)
        store.record(day, lunch, "planned", from: add(lunch.at, 8), to: add(lunch.at, 34), at: add(lunch.at, 8))
        for b in store.blocks(day) where b.start < cur && store.answers(day)[b.key] == nil && b.of.isEmpty && !["gym", "game", "call", "f2"].contains(b.id) {
            store.record(day, b, Routine.choices[b.kind]?.first?.0 ?? "done", from: b.at, to: b.endClock, project: b.project, rating: b.rate.isEmpty ? nil : 4, at: b.at)
        }
        if store.blocks(day).contains(where: { $0.id == "f2" }) {
            store.recordOther(day, find("f2"), RtOther(work: "Team time", project: "Website", typed: "client call about the launch"), from: find("f2").at, to: find("f2").endClock)
        }
        store.record(day, find("game"), "none", from: nil, to: nil, note: RtWhyNot.ran(day, find("game")), reason: "overran")
        if gym.kind == "gym" {
            store.record(day, gym, "done", from: add(gym.at, -5), to: add(gym.endClock, -20), rating: 5)
            let start = RTime.moment(day, add(gym.at, 25)) ?? Date(), book = GymBook.shared
            var x = GymSession(start: start, parts: ["legs"], place: "Gym", minutes: 50, intensity: "steady", exercises: book.planned(GymPlan.days[0]))
            for i in x.exercises.indices { for j in x.exercises[i].sets.indices { x.exercises[i].sets[j].kg = Double(20 + i * 5); x.exercises[i].sets[j].done = start.addingTimeInterval(Double(i * 400 + j * 120)) } }
            x.end = start.addingTimeInterval(2900)
            var s = GymSaved()
            s.sessions = [x]
            book.pretend(s)
        }
        let call = find("call"), tomorrow = find("f1", next)
        func see(_ id: String) -> AnyView { AnyView(BlockSheet(day: day, block: find(id), full: true)) }
        func edit(_ b: RBlock, _ d: String? = nil, _ w: RtRecord.What? = nil) -> AnyView { nav(RtEdit(day: d ?? day, block: b, start: w) {}) }
        switch n {
        case "seenwork": return see("f1")
        case "seenmeal": return see("lunch")
        case "seensleep": return see("wake")
        case "seenlist": return see("bath")
        case "seengym": return see("gym")
        case "seenother": return see("f2")
        case "seenoff": return see("game")
        case "seenplan": return AnyView(BlockSheet(day: next, block: tomorrow, full: true))
        case "editwork": return edit(find("f1"))
        case "editmeal": return edit(find("lunch"))
        case "editsleep": return edit(find("wake"))
        case "editbed": return edit(find("bed", last), last)
        case "editlist": return edit(find("bath"))
        case "editgym": return edit(find("gym"))
        case "editother": return edit(find("f2"))
        case "editoff": return edit(find("game"))
        case "editplan": return edit(tomorrow, next)
        case "editplanmeal": return edit(find("lunch", next), next)
        case "editevent":
            store.saveEvent(next, RoutineEvent(id: "ev-shot", name: "Doctor", at: "16:00", mins: 90, covers: ["f2"]))
            return edit(find("ev-shot", next), next)
        case "editown":
            store.saveExtra(next, RoutineExtra(id: "ex-shot2", name: "Walk", at: "20:30", mins: 30, days: ["tue", "thu", "sat"]))
            return nav(RtExtraEdit(day: next, extra: RoutineExtra(id: "ex-shot2", name: "Walk", at: "20:30", mins: 30, days: ["tue", "thu", "sat"]), fresh: false) {})
        case "editon":
            store.start(day, id: "call", at: RTime.moment(day, add(call.at, 4)) ?? Date())
            return edit(find("call"))
        case "offwhy": return nav(RtCancel(day: next, block: find("gym", next)) {})
        case "offran": return nav(RtCancel(day: day, block: find("gym"), start: "overran") {})
        case "offelse": return nav(RtCancel(day: day, block: call, start: "else", picked: RtOther(work: "Team time", project: "Website")) {})
        case "swipecall":
            RoutineCalls.shared.pretend(Date().addingTimeInterval(-1500))
            store.start(day, id: "call", at: Date().addingTimeInterval(-1500))
            store.setCall(day, RoutineAway(left: RTime.clock(cur - 25)))
            return AnyView(RoutinePage())
        case "swipeout", "swipeoutsheet":
            if let a = store.answers(day)["gym"] { store.undo(a) }
            store.move(day, find("gym"), to: RTime.clock(cur - 50), every: false, push: false)
            store.start(day, id: "gym", at: Date().addingTimeInterval(-3100))
            store.setAway(day, RoutineAway(left: RTime.clock(cur - 52), gym: true), started: RTime.clock(cur - 52))
            return n == "swipeout" ? AnyView(RoutinePage()) : see("gym")
        case "swipeend": return AnyView(RoutinePage().defaultScrollAnchor(.bottom))
        case "swipemid": return AnyView(RoutinePage().defaultScrollAnchor(.center))
        default: return AnyView(RoutinePage())
        }
    }

    @MainActor private func pill(_ asleep: RtMini? = nil) -> AnyView {
        UserDefaults.standard.removeObject(forKey: Nudge.dayKey)
        return AnyView(VStack(spacing: 0) {
            GymHome().safeAreaPadding(.bottom, 76).overlay(alignment: .bottom) { RtMiniBar(asleep: asleep).padding(.bottom, 12) }
            MooTabBar(state: TabState.shared)
        }
        .background(Color.black.ignoresSafeArea()))
    }

    @MainActor private func night(_ store: RoutineStore, _ day: String, _ cur: Int) -> AnyView? {
        let last = RTime.add(day, -1)
        func find(_ id: String, _ d: String) -> RBlock { store.blocks(d).first { $0.id == id } ?? store.blocks(d)[0] }
        switch Shots.name {
        case "night", "nightbed", "nightin", "pillnight", "pillbed", "pillslept", "v2rootnight":
            for b in store.blocks(day) where b.id != "bed" && b.of.isEmpty {
                store.answer(day, b, Routine.choices[b.kind]?.first?.0 ?? "done", project: b.project, rating: b.rate.isEmpty ? nil : 4, at: b.at)
            }
            if Shots.name == "v2rootnight" { return V2Shots.view(Shots.name) }
            if Shots.name == "nightbed" { return AnyView(BlockSheet(day: day, block: find("bed", day), full: true)) }
            if Shots.name == "nightin" {
                let at = RTime.clock(cur)
                store.answer(day, find("bed", day), "bed", at: at)
                store.lateStart(RTime.add(day, 1), store.lateWake(day, bed: at))
            }
            if Shots.name.hasPrefix("pill") {
                guard Shots.name == "pillslept", let m = store.mini() else { return pill() }
                store.toBed(day, find("bed", day), at: RTime.clock(cur))
                return pill(m)
            }
            return AnyView(RoutinePage())
        case "early": return AnyView(RoutinePage())
        case "lastbed":
            store.answer(day, find("wake", day), "up", rating: 5, at: "09:40")
            return AnyView(BlockSheet(day: last, block: find("bed", last), full: true))
        case "slept":
            store.answer(last, find("bed", last), "bed", at: "01:20")
            store.answer(day, find("wake", day), "up", rating: 5, at: "09:40", asleep: 15)
            return AnyView(BlockSheet(day: day, block: find("wake", day), full: true))
        case "inputswake", "inputswakebed":
            if Shots.name == "inputswake" { store.answer(last, find("bed", last), "bed", at: "01:20") }
            store.move(day, find("wake", day), to: RTime.clock(cur - 50), every: false, push: false)
            store.start(day, id: "wake")
            return AnyView(RtInputsPage(state: RtInputsState(day, find("wake", day))) {})
        case "up", "upplain", "quick", "quickday":
            if Shots.name != "upplain" { store.answer(last, find("bed", last), "bed", at: "03:30") }
            if Shots.name.hasPrefix("quick") {
                store.lateStart(day, RoutineLate(wake: RTime.clock(cur - 5)))
                store.answer(day, find("wake", day), "up", rating: 1, at: RTime.clock(cur - 5))
                if Shots.name == "quickday" { return AnyView(RoutinePage()) }
                return AnyView(BlockSheet(day: day, block: find("bath", day), full: true))
            }
            return AnyView(BlockSheet(day: day, block: find("wake", day), full: true))
        default: return nil
        }
    }
}
#endif
