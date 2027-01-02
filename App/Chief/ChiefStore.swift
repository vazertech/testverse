import Foundation
import SwiftUI
import UIKit

struct ChiefSelf {
    struct Task: Identifiable, Equatable {
        let id: String
        let title: String
        let work: String
        let mins: Int
        let why: String
        let next: String
        let who: String
        let link: URL?
    }

    let name: String
    let persona: String
    let about: String
    let memory: String
    let open: [Task]
    let made: String

    init(_ j: J) {
        name = j["name"].string ?? ""
        persona = j["persona"].string ?? ""
        about = j["about"].string ?? ""
        memory = j["memory"].string ?? ""
        made = j["made"].string ?? ""
        open = j["open"].array.enumerated().compactMap { n, t in
            guard let title = t["title"].string, !title.isEmpty else { return nil }
            let work = t["work"].string ?? ""
            return Task(id: t["id"].string ?? "task\(n)", title: title, work: WorkRule.kinds.contains(work) ? work : "mixed",
                        mins: max(0, t["mins"].int ?? 0), why: t["why"].string ?? "", next: t["next"].string ?? "", who: t["who"].string ?? "",
                        link: t["link"].string.flatMap { URL(string: $0) }.flatMap { $0.scheme == "https" ? $0 : nil })
        }
    }
}

struct ChiefDraft: Codable, Equatable, Identifiable {
    enum Kind: String, Codable { case message, prompt }
    var id = UUID().uuidString
    var kind: Kind
    var to: String
    var text: String
    var off = false
}

struct ChiefPick: Codable, Equatable, Identifiable {
    var id: String
    var title: String
    var work: String
    var mins: Int
}

struct ChiefLine: Codable, Equatable, Identifiable {
    enum Who: String, Codable { case him, her, call }
    var id = UUID().uuidString
    var who: Who
    var text: String
    var at = Date().timeIntervalSince1970
    var drafts: [ChiefDraft]?
    var noted: [String]?
    var looked: [String]?
    var picks: [ChiefPick]?
    var picked: [String: String]?
    var day: String?
    var failed: Bool?

    var date: Date { Date(timeIntervalSince1970: at) }
}

struct ChiefNoteOut: Codable, Identifiable {
    var id = UUID().uuidString
    var kind: String
    var text: String
    var at: String
    var from: String
    var about: String?
    var work: String?
    var day: String?
    var session: String?

    var json: [String: Any] {
        var o: [String: Any] = ["id": id, "kind": kind, "text": String(text.prefix(4000)), "at": at, "from": from]
        if let about, !about.isEmpty { o["about"] = about }
        if let work, !work.isEmpty { o["work"] = work }
        if let day, !day.isEmpty { o["day"] = day }
        if let session, !session.isEmpty { o["session"] = session }
        return o
    }
}

enum ChiefName {
    private static let key = "chief.name"
    static var own: String? {
        get { UserDefaults.standard.string(forKey: key).flatMap { $0.isEmpty ? nil : $0 } }
        set { UserDefaults.standard.set(newValue, forKey: key) }
    }
}

private enum ChiefFiles {
    static let dir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        .appendingPathComponent("Chief", isDirectory: true)

    static func data(_ name: String) -> Data? { try? Data(contentsOf: dir.appendingPathComponent(name)) }

    static func read<T: Decodable>(_ name: String, _ t: T.Type) -> T? { data(name).flatMap { try? JSONDecoder().decode(t, from: $0) } }

    @discardableResult static func write(_ name: String, _ d: Data?) -> Bool {
        guard let d else { return false }
        let fm = FileManager.default
        if !fm.fileExists(atPath: dir.path) {
            try? fm.createDirectory(at: dir, withIntermediateDirectories: true, attributes: [.protectionKey: FileProtectionType.complete])
            var u = dir
            var v = URLResourceValues()
            v.isExcludedFromBackup = true
            try? u.setResourceValues(v)
        }
        return (try? d.write(to: dir.appendingPathComponent(name), options: [.atomic, .completeFileProtection])) != nil
    }

    static func write<T: Encodable>(_ name: String, json: T) -> Bool { write(name, try? JSONEncoder().encode(json)) }
    static func drop(_ name: String) { try? FileManager.default.removeItem(at: dir.appendingPathComponent(name)) }
}

@MainActor
final class ChiefStore: ObservableObject {
    static let shared = ChiefStore()
    static let role = "Chief of Staff"

    @Published private(set) var me: ChiefSelf?
    @Published private(set) var lines: [ChiefLine] = []
    @Published private(set) var out: [ChiefNoteOut] = []
    @Published private(set) var photo: UIImage?
    @Published private(set) var busy = ""
    @Published private(set) var readAt: Date?
    @Published private(set) var old = false
    @Published var seen: Double { didSet { keep.set(seen, forKey: "chief.seen") } }
    @Published private(set) var named: String

    private let keep = UserDefaults.standard
    private var ready = false, made = false, sending = false, unsaved = false
    private var next = Date.distantPast
    private var work: Task<Void, Never>?

    private init() {
        seen = UserDefaults.standard.double(forKey: "chief.seen")
        named = ChiefName.own ?? UserDefaults.standard.string(forKey: "chief.pcname") ?? ""
    }

    var name: String { named.isEmpty ? Self.role : named }
    var known: Bool { me != nil || !lines.isEmpty || keep.bool(forKey: "chief.known") }
    var unread: Int { lines.filter { $0.who != .him && $0.at > seen }.count }
    var memory: String { me?.memory ?? "" }
    var tasks: [ChiefSelf.Task] { me?.open ?? [] }

    func load() {
        guard !ready, !made else { return }
        if let d = ChiefFiles.data("self.json"), let o = try? JSONSerialization.jsonObject(with: d) { take(J(o)) }
        lines = ChiefFiles.read("chat.json", [ChiefLine].self) ?? []
        out = ChiefFiles.read("out.json", [ChiefNoteOut].self) ?? []
        photo = ChiefFiles.data("face.jpg").flatMap { UIImage(data: $0) }
        readAt = keep.object(forKey: "chief.read") as? Date
        ready = UIApplication.shared.isProtectedDataAvailable
    }

    private func take(_ j: J) {
        let s = ChiefSelf(j)
        me = s
        if !s.name.isEmpty {
            keep.set(s.name, forKey: "chief.pcname")
            if ChiefName.own == s.name { ChiefName.own = nil }
        }
        let n = ChiefName.own ?? s.name
        if n != named { named = n }
    }

    private func save() {
        guard !made else { return }
        if lines.count > 600 { lines.removeFirst(lines.count - 600) }
        let a = ChiefFiles.write("chat.json", json: lines), b = ChiefFiles.write("out.json", json: out)
        unsaved = !(a && b)
        pushRow()
    }

    func front() {
        load()
        if unsaved { save() }
        ChiefNight.settle()
        ChiefNight.plan()
        pushRow()
    }

    func refresh(now: Bool = false) async {
        guard !made else { return }
        load()
        guard MooLink.shared.paired else { return }
        await sendNotes()
        guard now || Date() > next else { return }
        next = Date().addingTimeInterval(300)
        let got = await MooLink.shared.relay("/api/chief/self")
        if got.code == 404 { old = true; return }
        guard got.code == 200, let json = got.json else { return }
        old = false
        ChiefFiles.write("self.json", try? JSONSerialization.data(withJSONObject: json))
        readAt = Date()
        keep.set(readAt, forKey: "chief.read")
        keep.set(true, forKey: "chief.known")
        take(J(json))
        ChiefNight.plan()
        pushRow()
    }

    func note(_ kind: String, _ text: String, from: String, about: String = "", work: String = "", day: String = "", session: String = "") {
        let t = text.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !t.isEmpty, !made else { return }
        out.append(ChiefNoteOut(kind: kind, text: t, at: Self.stamp.string(from: Date()), from: from, about: about.nilIfEmpty,
                                work: work.nilIfEmpty, day: day.nilIfEmpty, session: session.nilIfEmpty))
        save()
        Task { await sendNotes() }
    }

    private static let stamp: DateFormatter = {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd'T'HH:mm:ss"
        return f
    }()

    private func sendNotes() async {
        guard !sending, !made, !out.isEmpty, MooLink.shared.paired else { return }
        sending = true
        defer { sending = false }
        while !out.isEmpty {
            let some = Array(out.prefix(40))
            let got = await MooLink.shared.relay("/api/chief/note", ["notes": some.map(\.json)])
            guard got.code == 200 else { return }
            let kept = Set((got.json?["kept"] as? [String]) ?? some.map(\.id))
            guard !kept.isEmpty else { return }
            out.removeAll { kept.contains($0.id) }
            save()
        }
    }

    func say(_ text: String) {
        let t = text.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !t.isEmpty, busy.isEmpty else { return }
        add(ChiefLine(who: .him, text: t))
        ChiefNight.talked()
        answer()
    }

    func again() {
        guard busy.isEmpty, let l = lines.last, l.failed == true else { return }
        lines.removeLast()
        answer()
    }

    private func answer() {
        guard !made else { return }
        busy = "Thinking"
        work = Task {
            await refresh()
            let a = await ChiefMind.answer(lines) { [weak self] what in self?.busy = what }
            guard !Task.isCancelled else { return }
            busy = ""
            add(a)
        }
    }

    func stop() {
        work?.cancel()
        work = nil
        busy = ""
    }

    func add(_ l: ChiefLine) {
        lines.append(l)
        save()
    }

    func change(_ id: String, _ fn: (inout ChiefLine) -> Void) {
        guard let i = lines.firstIndex(where: { $0.id == id }) else { return }
        fn(&lines[i])
        save()
    }

    func read() {
        guard let at = lines.last?.at, at > seen else { return }
        seen = at
        pushRow()
    }

    func clear() {
        stop()
        lines = []
        save()
    }

    func rename(_ new: String) {
        let n = String(new.trimmingCharacters(in: .whitespacesAndNewlines).prefix(24))
        guard !n.isEmpty, n != name else { return }
        ChiefName.own = n
        named = n
        note("note", "Your name is now \(n). He set it in your profile in the app.", from: "chat", about: "name")
        BriefStore.shared.objectWillChange.send()
        pushRow()
    }

    func setPhoto(_ img: UIImage?) {
        photo = img.map { Self.square($0, 720) }
        guard !made else { return }
        if let d = photo?.jpegData(compressionQuality: 0.85) { ChiefFiles.write("face.jpg", d) } else { ChiefFiles.drop("face.jpg") }
        small = nil
        pushRow()
    }

    private static func square(_ img: UIImage, _ side: CGFloat) -> UIImage {
        let s = img.size, scale = side / max(1, min(s.width, s.height))
        let w = s.width * scale, h = s.height * scale
        let f = UIGraphicsImageRendererFormat()
        f.scale = 1
        return UIGraphicsImageRenderer(size: CGSize(width: side, height: side), format: f).image { _ in
            img.draw(in: CGRect(x: (side - w) / 2, y: min(0, (side - h) * 0.3), width: w, height: h))
        }
    }

    private var small: String?

    func pushRow() {
        guard !made, let web = TabState.shared.web else { return }
        if small == nil { small = photo.flatMap { Self.square($0, 132).jpegData(compressionQuality: 0.8) }.map { "data:image/jpeg;base64," + $0.base64EncodedString() } ?? "" }
        let l = lines.last
        if keep.object(forKey: "chief.since") == nil { keep.set(Date().timeIntervalSince1970, forKey: "chief.since") }
        var p: [String: Any] = ["on": true, "name": name, "pic": small ?? "", "unread": unread, "time": Int((l?.at ?? keep.double(forKey: "chief.since")) * 1000)]
        p["preview"] = l.map { ($0.who == .him ? "You: " : "") + String($0.text.replacingOccurrences(of: "\n", with: " ").prefix(120)) } ?? Self.role
        guard let d = try? JSONSerialization.data(withJSONObject: p), let s = String(data: d, encoding: .utf8) else { return }
        web.evaluateJavaScript("window.MooChief && window.MooChief.row(\(s)); void 0", completionHandler: nil)
    }

    func handle(_ d: [String: Any]) {
        guard d["act"] as? String == "ready" else { return }
        load()
        pushRow()
    }

    #if targetEnvironment(simulator)
    func pretend(_ me: J, _ lines: [ChiefLine], busy: String = "", photo: UIImage? = nil) {
        made = true
        named = ""
        take(me)
        self.lines = lines
        self.busy = busy
        self.photo = photo
    }
    #endif
}

private extension String {
    var nilIfEmpty: String? { isEmpty ? nil : self }
}

struct ChiefFace: View {
    var size: CGFloat = 40
    var dark = false
    @ObservedObject private var store = ChiefStore.shared

    var body: some View {
        ZStack {
            (dark ? Color.white.opacity(0.14) : Skin.soft2)
            if let img = store.photo {
                Image(uiImage: img).resizable().scaledToFill()
            } else {
                Text(store.name.prefix(1).uppercased()).font(.system(size: size * 0.42, weight: .semibold))
                    .foregroundStyle(dark ? Color.white : Skin.ink)
            }
        }
        .frame(width: size, height: size)
        .clipShape(Circle())
        .accessibilityHidden(true)
    }
}
