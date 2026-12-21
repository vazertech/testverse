import Foundation

struct SharedItem: Codable, Identifiable {
    let id: String
    let type: String
    let data: Data
    static var folder: URL? {
        let bundle = Bundle.main
        var groups = bundle.object(forInfoDictionaryKey:"ALTAppGroups") as? [String] ?? []
        if let url = bundle.url(forResource:"embedded",withExtension:"mobileprovision"),
           let data = try? Data(contentsOf:url) {
            let text = String(decoding:data,as:UTF8.self)
            if let a = text.range(of:"<?xml"), let b = text.range(of:"</plist>",range:a.upperBound..<text.endIndex),
               let plist = try? PropertyListSerialization.propertyList(from:Data(text[a.lowerBound..<b.upperBound].utf8),format:nil) as? [String:Any],
               let ent = plist["Entitlements"] as? [String:Any] {
                groups += ent["com.apple.security.application-groups"] as? [String] ?? []
            }
        }
        let group = groups.first { $0.hasPrefix("group.app.moo.phone") } ?? "group.app.moo.phone"
        return FileManager.default.containerURL(forSecurityApplicationGroupIdentifier:group)?.appendingPathComponent("Inbox",isDirectory:true)
    }
    static func next() -> SharedItem? {
        guard let dir = folder, let urls = try? FileManager.default.contentsOfDirectory(at:dir,includingPropertiesForKeys:nil) else { return nil }
        for url in urls.sorted(by:{ $0.lastPathComponent < $1.lastPathComponent }) where url.pathExtension == "json" {
            if let data = try? Data(contentsOf:url), let item = try? JSONDecoder().decode(Self.self,from:data), item.id + ".json" == url.lastPathComponent { return item }
        }
        return nil
    }
    func file() throws {
        guard let dir = Self.folder, data.count <= 20_000_000 else { throw CocoaError(.fileWriteUnknown) }
        try FileManager.default.createDirectory(at:dir,withIntermediateDirectories:true)
        var protected = dir
        var values = URLResourceValues()
        values.isExcludedFromBackup = true
        try protected.setResourceValues(values)
        try JSONEncoder().encode(self).write(to:dir.appendingPathComponent(id+".json"),options:[.atomic,.completeFileProtection])
    }
    func archive(processed: Bool = false) throws {
        guard let dir = Self.folder else { throw CocoaError(.fileWriteUnknown) }
        let url = dir.appendingPathComponent(id+".json")
        if processed {
            try Data("accepted".utf8).write(to:url,options:[.atomic,.completeFileProtection])
        }
        try FileManager.default.moveItem(at:url,to:url.appendingPathExtension("reviewed"))
    }
}
