import Foundation

enum MktSpan: String, CaseIterable, Identifiable {
    case day = "1D", week = "1W", month = "1M", year = "1Y", five = "5Y", all = "All"
    var id: String { rawValue }
    static let free: [MktSpan] = [.week, .month, .year, .all]
    var daily: Bool { self == .year || self == .five || self == .all }
    var says: String { switch self { case .day: "today"; case .week: "in a week"; case .month: "in a month"; case .year: "in a year"; case .five: "in five years"; case .all: "since the first price here" } }
}
