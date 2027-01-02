import SwiftUI
import UIKit

enum Faces {
    private static let list = "/api/avatars"
    private static let photos = "/api/avatars/file/"
    private static func slot(_ who: String) -> String { "face." + who }
    @MainActor private static var next = Date.distantPast
    @MainActor private static var asked: [String: Date] = [:]

    static func kept(_ who: String) -> UIImage? {
        if let k = UserDefaults.standard.string(forKey: slot(who)), let img = image(k) { return img }
        guard let d = ApiCache.get(list)?.0, let all = (try? JSONSerialization.jsonObject(with: d)) as? [String: Any],
              let k = key(spec(all, who)) else { return nil }
        return image(k)
    }

    static func at(_ path: String) -> UIImage? { PicStore.objectKey(path: path, query: nil).flatMap(image) }

    private static func image(_ key: String) -> UIImage? { PicStore.stored(key).flatMap { UIImage(data: $0.data) } }

    private static func spec(_ all: [String: Any], _ who: String) -> [String: Any]? {
        (all[who] ?? (all["chats"] as? [String: Any])?[who]) as? [String: Any]
    }

    private static func key(_ spec: [String: Any]?) -> String? {
        guard let spec else { return nil }
        let path = spec["url"] as? String ?? (spec["file"] as? String).map { photos + $0 }
        return path.flatMap { PicStore.objectKey(path: $0, query: nil) }
    }

    @MainActor static func sync() async {
        guard Date() > next else { return }
        next = Date().addingTimeInterval(600)
        guard let all = await MooLink.shared.getJSON(list) else { return }
        if let d = try? JSONSerialization.data(withJSONObject: all) { ApiCache.put(list, d) }
        let chats = (all["chats"] as? [String: Any]) ?? [:]
        for who in ["moo"] + chats.keys.sorted().prefix(30) {
            guard let k = key(spec(all, who)) else { UserDefaults.standard.removeObject(forKey: slot(who)); continue }
            if await fetch(k) { UserDefaults.standard.set(k, forKey: slot(who)) }
        }
    }

    @MainActor static func get(_ path: String) async -> UIImage? {
        if let img = at(path) { return img }
        guard let k = PicStore.objectKey(path: path, query: nil), Date().timeIntervalSince(asked[k] ?? .distantPast) > 60 else { return nil }
        asked[k] = Date()
        return await fetch(k) ? at(path) : nil
    }

    @MainActor private static func fetch(_ k: String) async -> Bool {
        if PicStore.has(k) { return true }
        guard k.hasPrefix("av/") else { return false }
        if let got = await MooLink.shared.picture(photos + k.dropFirst(3)) {
            PicStore.keep(k, got.mime, got.data)
            return PicStore.has(k)
        }
        guard let pic = await Pics.shared.fromRelay(k) else { return false }
        PicStore.keep(k, pic.mime, pic.data)
        return PicStore.has(k)
    }
}

struct FaceCircle: View {
    var who = ""
    var path = ""
    let name: String
    var size: CGFloat = 40
    var dark = false
    @State private var img: UIImage?

    var body: some View {
        ZStack {
            (dark ? Color.white.opacity(0.14) : Skin.soft2)
            if let img {
                Image(uiImage: img).resizable().scaledToFill()
            } else {
                Text(name.prefix(1).uppercased()).font(.system(size: size * 0.42, weight: .semibold))
                    .foregroundStyle(dark ? Color.white : Skin.ink)
            }
        }
        .frame(width: size, height: size)
        .clipShape(Circle())
        .task(id: who + path) {
            img = who.isEmpty ? nil : Faces.kept(who)
            if img == nil, !path.isEmpty { img = await Faces.get(path) }
        }
        .accessibilityHidden(true)
    }
}
