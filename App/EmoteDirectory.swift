import Foundation

struct EmoteDirectory {
    struct Clip: Decodable, Identifiable {
        let id, name, revision, kind, posture: String
        let seconds: Double
        var file: String { "em-" + id + "-" + revision + ".json" }
    }
    struct Collection: Decodable {
        let name: String
        let items: [Clip]
    }
    struct Library: Decodable {
        let name: String
        let collections: [Collection]
    }
    private struct Document: Decodable {
        let format: Int
        let libraries: [Library]
    }
    struct Move: Identifiable {
        let clip: Clip
        let words: String
        var id: String { clip.id }
    }
    struct Section: Identifiable {
        let library, collection: String
        let rows: [Move]
        var id: String { library + "\u{1f}" + collection }
        var title: String { collection.isEmpty ? library : library + "  /  " + collection }
    }
    struct Group: Identifiable {
        let name: String
        let count: Int
        let sections: Int
        var id: String { name }
    }
    let groups: [Group]
    let sections: [Section]
    let count: Int

    private static func fold(_ text: String) -> String {
        text.folding(options: [.caseInsensitive, .diacriticInsensitive, .widthInsensitive], locale: Locale(identifier: "en_US_POSIX"))
            .components(separatedBy: CharacterSet.alphanumerics.inverted).filter { !$0.isEmpty }.joined(separator: " ")
    }

    init?(_ data: Data) {
        guard data.count <= 3_000_000, let doc = try? JSONDecoder().decode(Document.self, from: data),
              doc.format == 2, !doc.libraries.isEmpty else { return nil }
        var list = [Group](), parts = [Section](), keys = Set<String>(), unique = Set<String>()
        let hex = Set("0123456789abcdef".utf8)
        func valid(_ token: String) -> Bool { token.utf8.count == 16 && token.utf8.allSatisfy { hex.contains($0) } }
        for library in doc.libraries {
            let name = library.name
            guard !name.isEmpty, !name.contains("\u{1f}"), !library.collections.isEmpty, !list.contains(where: { $0.name == name }) else { return nil }
            var total = 0
            for section in library.collections {
                let prefix = Self.fold(name + " " + section.name)
                var rows = [Move]()
                for item in section.items {
                    guard item.kind.hasPrefix("Full body"), ["standing", "sitting", "lying"].contains(item.posture),
                          valid(item.id), valid(item.revision), keys.insert(item.id).inserted, !item.name.isEmpty,
                          (1...15).contains(item.seconds) else { return nil }
                    let words = prefix + " " + Self.fold(item.name + " " + item.kind + " " + item.posture)
                    rows.append(Move(clip: item, words: words))
                }
                let part = Section(library: name, collection: section.name, rows: rows)
                guard !rows.isEmpty, unique.insert(part.id).inserted else { return nil }
                parts.append(part)
                total += rows.count
            }
            list.append(Group(name: name, count: total, sections: library.collections.count))
        }
        groups = list
        sections = parts
        count = keys.count
    }

    func matches(_ query: String, posture: String) -> [Section] {
        let words = Self.fold(query).split(separator: " ").map(String.init)
        return sections.compactMap { section in
            if words.isEmpty && posture.isEmpty { return section }
            let hits = section.rows.filter { move in
                (posture.isEmpty || move.clip.posture == posture) && words.allSatisfy { move.words.contains($0) }
            }
            if hits.isEmpty { return nil }
            return Section(library: section.library, collection: section.collection, rows: hits)
        }
    }
}
