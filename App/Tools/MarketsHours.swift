import Foundation

struct MktHoursBook {
    struct Special { var open: Int; var close: Int; var note: String }
    var hours: [MktBoard: (Int, Int)]
    var changed: (day: String, was: [MktBoard: (Int, Int)])? = nil
    var auction: [MktBoard: Int] = [:]
    var holidays: [String: String]
    var also: [MktBoard: [String: String]] = [:]
    var early: [String: Int] = [:]
    var special: [String: Special] = [:]
    var through: Int

    static func of(_ m: Mkt) -> MktHoursBook { m == .india ? india : us }

    static let india = MktHoursBook(
        hours: [.shares: (555, 930), .derivatives: (555, 945), .currency: (540, 1020)],
        changed: ("2026-12-07", [.derivatives: (555, 930)]),
        auction: [.shares: 945],
        holidays: ["2026-01-15": "Maharashtra elections", "2026-01-26": "Republic Day", "2026-03-03": "Holi", "2026-03-26": "Ram Navami",
                   "2026-03-31": "Mahavir Jayanti", "2026-04-03": "Good Friday", "2026-04-14": "Ambedkar Jayanti", "2026-05-01": "Maharashtra Day",
                   "2026-05-28": "Bakri Id", "2026-06-26": "Muharram", "2026-09-14": "Ganesh Chaturthi", "2026-10-02": "Gandhi Jayanti",
                   "2026-10-20": "Dussehra", "2026-11-10": "Diwali Balipratipada", "2026-11-24": "Guru Nanak Jayanti", "2026-12-25": "Christmas",
                   "2027-01-26": "Republic Day", "2027-03-10": "Id-ul-Fitr", "2027-03-22": "Holi", "2027-03-26": "Good Friday",
                   "2027-04-14": "Ambedkar Jayanti", "2027-04-15": "Ram Navami", "2027-04-19": "Mahavir Jayanti", "2027-05-17": "Bakri Id",
                   "2027-06-16": "Muharram", "2027-10-29": "Diwali"],
        also: [.currency: ["2026-02-19": "Currency holiday", "2026-03-19": "Currency holiday", "2026-04-01": "Currency holiday", "2026-08-26": "Currency holiday"]],
        special: ["2026-11-08": Special(open: 860, close: 940, note: "Muhurat trading")],
        through: 2027)

    static let us = MktHoursBook(
        hours: [.shares: (570, 960), .derivatives: (570, 960), .currency: (570, 960)],
        holidays: ["2026-01-01": "New Year's Day", "2026-01-19": "Martin Luther King Jr. Day", "2026-02-16": "Presidents' Day",
                   "2026-04-03": "Good Friday", "2026-05-25": "Memorial Day", "2026-06-19": "Juneteenth", "2026-07-03": "Independence Day",
                   "2026-09-07": "Labor Day", "2026-11-26": "Thanksgiving", "2026-12-25": "Christmas",
                   "2027-01-01": "New Year's Day", "2027-01-18": "Martin Luther King Jr. Day", "2027-02-15": "Presidents' Day",
                   "2027-03-26": "Good Friday", "2027-05-31": "Memorial Day", "2027-06-18": "Juneteenth", "2027-07-05": "Independence Day",
                   "2027-09-06": "Labor Day", "2027-11-25": "Thanksgiving", "2027-12-24": "Christmas"],
        early: ["2026-11-27": 780, "2026-12-24": 780, "2027-11-26": 780],
        through: 2027)
}
