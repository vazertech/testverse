import Foundation

struct MktSheet: Codable, Equatable {
    var values: [String: Double] = [:]
    var notes: [String: String] = [:]
    var changed: Date? = nil
    var from: [String: String]? = nil
    var empty: Bool { values.isEmpty && notes.values.allSatisfy { $0.isEmpty } }
}

struct MktField: Identifiable, Equatable {
    enum Unit { case times, percent, money, share, plain, year, yes, words }
    var id: String
    var name: String
    var unit: Unit
    var part: String
    var where_: String
    var markets: [Mkt] = Mkt.allCases

    static let parts = ["Demand", "Price", "Company", "Owners and deal"]
    static let all: [MktField] = [
        MktField(id: "qib", name: "Big funds (QIB)", unit: .times, part: "Demand", where_: "BSE or NSE page of the issue, in the evening", markets: [.india]),
        MktField(id: "nii", name: "Large personal bids (NII)", unit: .times, part: "Demand", where_: "Same page", markets: [.india]),
        MktField(id: "retail", name: "Retail", unit: .times, part: "Demand", where_: "Same page", markets: [.india]),
        MktField(id: "anchor", name: "Anchor investors, total", unit: .money, part: "Demand", where_: "Exchange notice, the evening before the opening", markets: [.india]),
        MktField(id: "anchors", name: "Who the anchors are", unit: .words, part: "Demand", where_: "Same notice", markets: [.india]),
        MktField(id: "broker", name: "What brokers wrote", unit: .words, part: "Demand", where_: "Their notes. Write down who pays them, too"),
        MktField(id: "pe", name: "P/E at the top price", unit: .times, part: "Price", where_: "Prospectus: Basis for Issue Price"),
        MktField(id: "peers", name: "P/E of similar companies", unit: .times, part: "Price", where_: "Same table"),
        MktField(id: "pb", name: "Price to book value", unit: .times, part: "Price", where_: "Same table"),
        MktField(id: "eps", name: "Earnings per share", unit: .share, part: "Price", where_: "Same table"),
        MktField(id: "cap", name: "Market value at the top price", unit: .money, part: "Price", where_: "Prospectus, first pages"),
        MktField(id: "float", name: "Shares free to trade", unit: .percent, part: "Price", where_: "Prospectus: Capital Structure"),
        MktField(id: "sales", name: "Sales, last full year", unit: .money, part: "Company", where_: "Prospectus: financial summary"),
        MktField(id: "salesBefore", name: "Sales, the year before", unit: .money, part: "Company", where_: "Same table"),
        MktField(id: "profit", name: "Profit after tax, last full year", unit: .money, part: "Company", where_: "Same table. Put a minus before a loss"),
        MktField(id: "cashflow", name: "Cash from operations, last full year", unit: .money, part: "Company", where_: "Cash flow statement"),
        MktField(id: "debt", name: "Total debt", unit: .money, part: "Company", where_: "Balance sheet"),
        MktField(id: "cash", name: "Cash", unit: .money, part: "Company", where_: "Balance sheet"),
        MktField(id: "equity", name: "Owners' money (net worth)", unit: .money, part: "Company", where_: "Balance sheet"),
        MktField(id: "ronw", name: "Return on net worth", unit: .percent, part: "Company", where_: "Basis for Issue Price, or key figures"),
        MktField(id: "roce", name: "Return on capital employed", unit: .percent, part: "Company", where_: "Key figures", markets: [.india]),
        MktField(id: "founded", name: "Year it was founded", unit: .year, part: "Company", where_: "Prospectus: history"),
        MktField(id: "fresh", name: "New money, part of the issue", unit: .percent, part: "Owners and deal", where_: "The offer. The rest goes to owners who sell"),
        MktField(id: "ownBefore", name: "Main owners before", unit: .percent, part: "Owners and deal", where_: "Capital Structure", markets: [.india]),
        MktField(id: "ownAfter", name: "Main owners after", unit: .percent, part: "Owners and deal", where_: "Capital Structure", markets: [.india]),
        MktField(id: "pledge", name: "Main owners' shares pledged", unit: .percent, part: "Owners and deal", where_: "Capital Structure", markets: [.india]),
        MktField(id: "use", name: "What the money is for", unit: .words, part: "Owners and deal", where_: "Prospectus: Objects of the Offer"),
        MktField(id: "general", name: "For general purposes", unit: .percent, part: "Owners and deal", where_: "Same chapter"),
        MktField(id: "banks", name: "Lead bankers, with commas", unit: .words, part: "Owners and deal", where_: "First page of the prospectus"),
        MktField(id: "backed", name: "Venture or private equity owns a part", unit: .yes, part: "Owners and deal", where_: "Main shareholders"),
        MktField(id: "dual", name: "Two kinds of shares with different votes", unit: .yes, part: "Owners and deal", where_: "First page of the prospectus", markets: [.us]),
        MktField(id: "flags", name: "Auditor, related parties or court cases to note", unit: .yes, part: "Owners and deal", where_: "Outstanding Litigation, related party notes, auditor's report"),
        MktField(id: "flagged", name: "What it is", unit: .words, part: "Owners and deal", where_: "Same chapters"),
    ]
    static func of(_ m: Mkt) -> [MktField] { all.filter { $0.markets.contains(m) } }
    static func named(_ id: String) -> MktField? { all.first { $0.id == id } }
}

struct MktMeasure: Identifiable, Equatable {
    enum Part: String, CaseIterable { case demand = "Demand", price = "Price", company = "Company", deal = "Owners and deal" }
    enum Use: Int { case none, veryLow, low, medium, high, veryHigh
        var word: String { ["Hardly", "Very little", "A little", "Sometimes", "Often", "Almost always"][rawValue] }
    }
    enum Proof: Int { case strong, some, weak, misleading, open
        var word: String { ["Strong proof", "Some proof", "Weak proof", "Can mislead", "Not proven"][rawValue] }
    }
    enum View: String, CaseIterable, Identifiable { case day, years
        var id: String { rawValue }
        var word: String { self == .day ? "Listing day" : "1 to 3 years" }
    }
    var id: String
    var name: String
    var part: Part
    var markets: [Mkt] = Mkt.allCases
    var how: String
    var why: String
    var people: Use, pros: Use
    var proof: Proof
    var figure: String
    var views: [View]
    var sources: [MktLink] = []
    var fields: [String] = []

    static func of(_ i: MktIPO) -> [MktMeasure] {
        all.filter { m in m.markets.contains(i.market) && !(m.id == "shell" && i.kind != .shell) && !(m.id == "lock" && i.board.small) }
    }
    static func of(_ i: MktIPO, _ v: View) -> [MktMeasure] {
        of(i).enumerated().filter { $0.element.views.contains(v) }.sorted { a, b in
            a.element.proof.rawValue != b.element.proof.rawValue ? a.element.proof.rawValue < b.element.proof.rawValue
                : a.element.pros.rawValue != b.element.pros.rawValue ? a.element.pros.rawValue > b.element.pros.rawValue : a.offset < b.offset
        }.map(\.element)
    }
    static func named(_ id: String) -> MktMeasure? { all.first { $0.id == id } }

    static let judged = "How much it is used is our reading of the sources, not a count."
    static let american = "Most proof for later years comes from the US. We found no large Indian study over three years."

    private static let sebi24 = MktLink(name: "SEBI study, 2024", link: "https://www.sebi.gov.in/sebi_data/attachdocs/sep-2024/1725270963087.pdf")
    private static let sebi26 = MktLink(name: "Study by SEBI staff, 2026", link: "https://www.sebi.gov.in/sebi_data/attachdocs/aug-2026/1786626639410.pdf")
    private static let sme = MktLink(name: "Value Research on small issues, 2026", link: "https://www.valueresearchonline.com/stories/229064/sme-ipo-returns-listing-price-analysis/")
    private static let ritter = MktLink(name: "Jay Ritter, long-run returns", link: "https://site.warrington.ufl.edu/ritter/files/IPOs-long-run-returns-on-IPOs.pdf")
    private static let revised = MktLink(name: "Jay Ritter, price revisions", link: "https://site.warrington.ufl.edu/ritter/files/IPOs-price-revision.pdf")
    private static let long91 = MktLink(name: "Ritter, 1991", link: "https://ideas.repec.org/a/bla/jfinan/v46y1991i1p3-27.html")

    private static let kini = MktLink(name: "Jain and Kini, 1994", link: "https://ideas.repec.org/a/bla/jfinan/v49y1994i5p1699-1726.html")
    private static let shukla = MktLink(name: "Shukla and Shaw, India", link: "https://website.rbi.org.in/web/rbi/-/operating-performance-of-initial-public-offering-ipo-firms-after-issue-in-india-a-revisit-3619")

    static let all: [MktMeasure] = [
        MktMeasure(id: "demand", name: "Total subscription", part: .demand, markets: [.india], how: "Shares asked for ÷ shares offered.",
                   why: "Shows how crowded the issue is. High demand often lifts the first day, and lowers your chance of getting shares.", people: .veryHigh, pros: .medium, proof: .strong,
                   figure: "Median first day in India, 2021 to 2023: +82% above 100 times, +22% at 10 to 100, +10% at 5 to 10, −2% at 1 to 5. It says little about later, and almost nothing for small issues.", views: [.day], sources: [sebi24, sme]),
        MktMeasure(id: "against", name: "Price against the range", part: .demand, markets: [.us], how: "The final price against the first price range.",
                   why: "Banks lift the price when big investors want more. It is the US version of subscription.", people: .medium, pros: .veryHigh, proof: .strong,
                   figure: "Average first day in the US: 3% when priced below the range, 12% within, 50% above. Mostly for those who got shares at the offer price.", views: [.day], sources: [revised]),
        MktMeasure(id: "mood", name: "Mood of the market", part: .demand, how: "Average first day of the last 20 issues, and how many of them are below their issue price now. Counted from the list in this app.",
                   why: "Hot markets lift first days, and let weak companies list.", people: .medium, pros: .high, proof: .strong,
                   figure: "US companies that listed in busy years did worst over three years. That holds for groups; for one single issue it says little.", views: [.day, .years],
                   sources: [long91, MktLink(name: "Lowry and Schwert, 2002", link: "https://ideas.repec.org/a/bla/jfinan/v57y2002i3p1171-1200.html")]),
        MktMeasure(id: "qib", name: "Big funds (QIB)", part: .demand, markets: [.india], how: "Bids of big funds ÷ their part.",
                   why: "Big funds do research before they bid. But they sell too, some within a week.", people: .veryHigh, pros: .veryHigh, proof: .some,
                   figure: "Demand from Indian funds helps explain the first day. No proof for later.", views: [.day], sources: [MktLink(name: "Study of Indian funds in IPOs", link: "http://hdl.handle.net/10072/390358"), sebi24], fields: ["qib"]),
        MktMeasure(id: "nii", name: "Large personal bids (NII)", part: .demand, markets: [.india], how: "Bids above ₹2 lakh ÷ their part.",
                   why: "Often borrowed money that wants a quick gain. It can turn into selling on day one.", people: .high, pros: .low, proof: .weak,
                   figure: "This group sold 63% of its shares within a week, and 79% when the gain was above 20%.", views: [.day], sources: [sebi24], fields: ["nii"]),
        MktMeasure(id: "retail", name: "Retail bids", part: .demand, markets: [.india], how: "Bids up to ₹2 lakh ÷ their part.",
                   why: "Tells you mostly your chance in the draw.", people: .high, pros: .low, proof: .weak,
                   figure: "Small bidders follow the grey market and ratings more than they lead.", views: [.day], sources: [MktLink(name: "Shetty, 2023, 132 issues", link: "https://www.businessperspectives.org/images/pdf/applications/publishing/templates/article/assets/19308/IMFI_2023_04_Shetty.pdf")], fields: ["retail"]),
        MktMeasure(id: "anchor", name: "Anchor investors", part: .demand, markets: [.india], how: "What chosen big funds bought the day before the opening.",
                   why: "Known long-term funds put money in first. Look at who they are, not only at the amount.", people: .high, pros: .high, proof: .some,
                   figure: "Mixed. In 242 issues anchors sold 3% after 30 days and 17% after 90; in 167 of them, 51% within a year.", views: [.day, .years],
                   sources: [sebi26, MktLink(name: "NSE research on anchors", link: "https://archives.nseindia.com/research/content/BS4.pdf")], fields: ["anchor", "anchors"]),
        MktMeasure(id: "grey", name: "Grey market premium", part: .demand, markets: [.india], how: "Not shown. No official or allowed source exists.",
                   why: "A rumour price from a market nobody watches over. It can be faked, and it changes by the hour.", people: .veryHigh, pros: .low, proof: .misleading,
                   figure: "One seller of these figures says the direction was right in 77% of cases, but within 5 points in only 37%. SEBI calls such prices unofficial and unverified, and told the firms it regulates not to publish them.", views: [.day],
                   sources: [MktLink(name: "Grey market for Indian IPOs, study", link: "https://efmaefm.org/0EFMSYMPOSIUM/2010-China/papers/Grey%20Market%20for%20Indian%20IPOs.Full%20Paper.pdf"),
                             MktLink(name: "Cornelli and others, 2006", link: "https://ideas.repec.org/a/bla/jfinan/v61y2006i3p1187-1216.html")]),
        MktMeasure(id: "broker", name: "Broker opinions", part: .demand, how: "What you noted from brokers.",
                   why: "Easy to read, but the broker may earn from the issue. Check who pays them.", people: .high, pros: .low, proof: .misleading,
                   figure: "In the US, tips from the issue's own banks did much worse over one to two years than independent ones.", views: [.day, .years],
                   sources: [MktLink(name: "Michaely and Womack, 1999", link: "https://ideas.repec.org/a/oup/rfinst/v12y1999i4p653-86.html")], fields: ["broker"]),
        MktMeasure(id: "pe", name: "P/E against similar companies", part: .price, how: "Price ÷ yearly profit per share, next to the average of listed companies like it.",
                   why: "Tells you if you pay more than for similar companies. The company picks its own peers, so check them.", people: .veryHigh, pros: .veryHigh, proof: .some,
                   figure: "US issues priced high against peers rose more on day one and did worse later. In India it explains the offer price, not the first day.", views: [.years],
                   sources: [MktLink(name: "Purnanandam and Swaminathan, 2004", link: "https://ideas.repec.org/a/oup/rfinst/v17y2004i3p811-848.html"), MktLink(name: "Study of Indian issues, 2017", link: "https://ideas.repec.org/a/sae/vision/v21y2017i4p375-384.html")], fields: ["pe", "peers"]),
        MktMeasure(id: "ps", name: "Price to sales", part: .price, how: "Market value ÷ yearly sales.",
                   why: "Useful when there is no profit yet. Very high values need years of perfect growth.", people: .low, pros: .high, proof: .strong,
                   figure: "US companies with sales above $100M, against the market over three years: −1% when below 5 times sales, −59% above 40 times. The last group is only 46 companies.", views: [.years], sources: [ritter], fields: ["sales", "cap"]),
        MktMeasure(id: "evs", name: "Value with debt, to sales", part: .price, how: "(Market value + debt − cash) ÷ yearly sales.",
                   why: "Like price to sales, but it counts debt and cash. Better when the companies you compare owe very different amounts.", people: .low, pros: .high, proof: .weak,
                   figure: "Not tested on its own; it moves with price to sales.", views: [.years], sources: [ritter], fields: ["sales", "cap", "debt", "cash"]),
        MktMeasure(id: "pb", name: "Price to book value", part: .price, how: "Price ÷ owners' money per share.",
                   why: "Matters for banks, lenders and companies with many assets. Says little about software.", people: .low, pros: .medium, proof: .open, figure: "No study we found shows that it helps with new issues.", views: [.years], fields: ["pb"]),
        MktMeasure(id: "eps", name: "Earnings per share", part: .price, how: "Yearly profit ÷ number of shares.",
                   why: "Only an ingredient of P/E. Alone it says nothing, because a company can cut itself into any number of shares.", people: .medium, pros: .veryLow, proof: .misleading, figure: "Do not compare it between companies.", views: [.years], fields: ["eps"]),
        MktMeasure(id: "size", name: "Size of the issue", part: .price, how: "All shares offered × price.",
                   why: "Small issues swing more, and are easier to push around.", people: .medium, pros: .medium, proof: .some,
                   figure: "In India 70% of the shares in small issues were sold within a week, against 54% overall.", views: [.day], sources: [sebi24]),
        MktMeasure(id: "float", name: "Shares free to trade", part: .price, how: "Shares sold in the issue ÷ all shares.",
                   why: "Few free shares can push the price up at first. More come later and can push it down.", people: .low, pros: .high, proof: .some,
                   figure: "US average first day: 32% when at most a tenth was sold, 8% when more than 40% was. Weak for later.", views: [.day], sources: [ritter], fields: ["float"]),
        MktMeasure(id: "sales", name: "Size by sales", part: .company, how: "Sales of the last full year.",
                   why: "Companies with real sales have a longer record, and fail less often.", people: .low, pros: .high, proof: .strong,
                   figure: "US companies against the market over three years: −34% with sales below $100M, −3% above.", views: [.years], sources: [ritter], fields: ["sales"]),
        MktMeasure(id: "margin", name: "Profit margin", part: .company, how: "Yearly profit ÷ yearly sales.",
                   why: "Shows whether the business earns money today. The years before an issue can look better than normal.", people: .high, pros: .high, proof: .some,
                   figure: "US, against the market over three years: −31% for loss-makers, −13% for companies with a profit. Above $100M of sales there was little difference.", views: [.years], sources: [ritter], fields: ["profit", "sales"]),
        MktMeasure(id: "growth", name: "Sales growth", part: .company, how: "Sales of the last year against the year before.",
                   why: "Growth is what most issues sell. Ask if it came with profit, or was bought with spending.", people: .veryHigh, pros: .veryHigh, proof: .open, figure: "Alone it is not shown to help.", views: [.years], fields: ["sales", "salesBefore"]),
        MktMeasure(id: "ronw", name: "Return on net worth", part: .company, how: "Yearly profit ÷ owners' money.",
                   why: "How much profit each rupee of the owners makes. The new money lowers it at first.", people: .high, pros: .high, proof: .weak, figure: "In the US and in India, this kind of return fell after listing. A high figure before the issue often does not last.", views: [.years], sources: [kini, shukla], fields: ["ronw", "profit", "equity"]),
        MktMeasure(id: "roce", name: "Return on capital employed", part: .company, markets: [.india], how: "Profit before interest and tax ÷ (owners' money + debt).",
                   why: "Like return on net worth, but debt cannot flatter it. Good for factories and infrastructure.", people: .medium, pros: .high, proof: .open, figure: "Not tested on new issues in the sources we found.", views: [.years], fields: ["roce"]),
        MktMeasure(id: "debt", name: "Debt to equity", part: .company, how: "Total debt ÷ owners' money.",
                   why: "High debt makes a bad year dangerous. Check if the new money pays it back.", people: .high, pros: .high, proof: .open, figure: "Not shown to explain returns of new issues.", views: [.years], fields: ["debt", "equity"]),
        MktMeasure(id: "cash", name: "Profit against cash", part: .company, how: "Cash from operations ÷ profit.",
                   why: "Profit without cash can be bookkeeping.", people: .veryLow, pros: .high, proof: .some,
                   figure: "US issues with the most flattering accounts returned about 20% less over three years.", views: [.years], sources: [MktLink(name: "Teoh, Welch and Wong, 1998", link: "https://cir.nii.ac.jp/crid/1362825895127780992")], fields: ["cashflow", "profit"]),
        MktMeasure(id: "age", name: "Age of the company", part: .company, how: "Years from its founding to the issue.",
                   why: "Older companies have more years you can check.", people: .veryLow, pros: .medium, proof: .some, figure: "Older US companies did better over three years. In India the results are mixed.", views: [.years], sources: [long91], fields: ["founded"]),
        MktMeasure(id: "fresh", name: "New money or owners selling", part: .deal, how: "New shares ÷ the whole issue. The rest is an offer for sale (OFS).",
                   why: "New money goes to the company. The rest goes to people who are leaving.", people: .veryHigh, pros: .veryHigh, proof: .open,
                   figure: "A popular rule with thin proof: no study we found shows that more selling owners mean worse returns.", views: [.years], fields: ["fresh"]),
        MktMeasure(id: "owners", name: "What the main owners keep", part: .deal, markets: [.india], how: "Their share of the company before and after.",
                   why: "Owners who keep a lot lose with you if it goes wrong.", people: .high, pros: .high, proof: .some, figure: "Shown for the US. No link was found in India.", views: [.years],
                   sources: [MktLink(name: "Jain and Kini, 1994", link: "https://ideas.repec.org/a/bla/jfinan/v49y1994i5p1699-1726.html")], fields: ["ownBefore", "ownAfter"]),
        MktMeasure(id: "pledge", name: "Pledged shares", part: .deal, markets: [.india], how: "Part of the main owners' shares that secures a loan.",
                   why: "If the price falls, the lender may sell them.", people: .low, pros: .high, proof: .some, figure: "Shown for listed Indian companies, not tested on new issues.", views: [.years],
                   sources: [MktLink(name: "Study of pledged shares, 2021", link: "https://ideas.repec.org/a/bla/finmgt/v50y2021i1p261-280.html")], fields: ["pledge"]),
        MktMeasure(id: "use", name: "What the money is for", part: .deal, how: "The plan in the prospectus, and how much is for general purposes.",
                   why: "Clear plans with amounts are better than \"general purposes\".", people: .low, pros: .high, proof: .some, figure: "US issues with clear plans were less of a gamble on day one. In India the link held to about day 60.", views: [.day],
                   sources: [MktLink(name: "Leone and others, 2007", link: "https://econpapers.repec.org/RePEc:bla:joares:v:45:y:2007:i:1:p:111-153")], fields: ["use", "general"]),
        MktMeasure(id: "banks", name: "Record of the lead bankers", part: .deal, how: "Their earlier issues in this app: average first day, and how many are below the issue price.",
                   why: "Strong banks pick clients more carefully. Weak ones often bring weak companies.", people: .low, pros: .high, proof: .some,
                   figure: "US issues from the lowest-ranked banks lost 55% on average over three years. In India well-known banks drew twice the demand, but not better returns.", views: [.years], sources: [ritter], fields: ["banks"]),
        MktMeasure(id: "flags", name: "Auditor, related parties, court cases", part: .deal, how: "Yes or no, with your note.",
                   why: "Not a score. One serious item is a reason to stop and read.", people: .veryLow, pros: .veryHigh, proof: .open, figure: "Cannot be put in one number.", views: [.years], fields: ["flags", "flagged"]),
        MktMeasure(id: "backed", name: "Venture or private equity owners", part: .deal, how: "Yes or no.",
                   why: "These owners are experienced, but they also want to sell.", people: .veryLow, pros: .medium, proof: .some, figure: "US, against the market over three years: −10% with such owners, −32% without.", views: [.years], sources: [ritter], fields: ["backed"]),
        MktMeasure(id: "lock", name: "When early owners may sell", part: .deal, how: "India: 30 and 90 days after allotment for anchors. US: usually about 180 days after listing.",
                   why: "On this day more people may sell.", people: .low, pros: .high, proof: .some, figure: "US: about −1.5% over three days, with 40% more trading.", views: [.day, .years],
                   sources: [MktLink(name: "Field and Hanka, 2001", link: "https://ideas.repec.org/a/bla/jfinan/v56y2001i2p471-500.html")]),
        MktMeasure(id: "first", name: "First-day change", part: .deal, how: "First price ÷ issue price − 1.",
                   why: "What already happened. It is not a forecast.", people: .veryHigh, pros: .low, proof: .weak, figure: "US, against the market over the next three years: −32% for those that fell on day one, −9% for those that rose.", views: [.years], sources: [ritter]),
        MktMeasure(id: "shell", name: "SPAC", part: .deal, markets: [.us], how: "The papers name it as an empty shell that will buy a company later.",
                   why: "You buy a promise, not a business. Costs are high, and your part shrinks when it merges.", people: .low, pros: .high, proof: .strong,
                   figure: "552 mergers from 2012 to 2023 lost 58% on average in three years, 75 points behind the market.", views: [.day, .years], sources: [MktLink(name: "Jay Ritter, SPACs", link: "https://site.warrington.ufl.edu/ritter/files/IPOs-SPACs.pdf")]),
        MktMeasure(id: "dual", name: "Two kinds of shares", part: .deal, markets: [.us], how: "Yes or no.", why: "You own a part, but have little say.", people: .veryLow, pros: .medium, proof: .open, figure: "Not shown to hurt returns.", views: [.years],
                   sources: [MktLink(name: "Jay Ritter, IPO statistics", link: "https://site.warrington.ufl.edu/ritter/files/IPO-Statistics.pdf")], fields: ["dual"]),
    ]
}

struct MktMood: Equatable {
    var count = 0
    var gain: Double? = nil
    var under: Double? = nil
    var priced = 0
    static let enough = 5

    static func of(_ all: [MktIPO], _ m: Mkt, prices: [String: Double], now: Date, most: Int = 20, before: String? = nil, small: Bool = false) -> MktMood {
        let done = all.filter { i in i.market == m && i.kind != .shell && i.board.small == small && i.now(now) == .listed && i.dayGain != nil && (before == nil || (i.lists ?? "") < before!) }
            .sorted { ($0.lists ?? "") > ($1.lists ?? "") }.prefix(most)
        return MktMood(Array(done), prices)
    }
    init() {}
    init(_ done: [MktIPO], _ prices: [String: Double]) {
        count = done.count
        let g = done.compactMap(\.dayGain), s = done.compactMap { $0.since(prices[$0.id]) }
        if !g.isEmpty { gain = g.reduce(0, +) / Double(g.count) }
        priced = s.count
        if !s.isEmpty { under = Double(s.filter { $0 < 0 }.count) / Double(s.count) * 100 }
    }
    var text: String? {
        guard count >= MktMood.enough, let g = gain else { return nil }
        return MktSay.change(g, 0)
    }
    var note: String {
        guard count >= MktMood.enough else { return count == 0 ? "No listed issue with a first price yet" : "Only \(count) listed so far, too few to say" }
        let first = "Average first day of the last \(count)"
        return under.map { first + ". \(Int($0.rounded()))% of \(priced) are below their issue price now" } ?? first
    }
}

struct MktReading: Equatable {
    var text: String? = nil
    var note: String? = nil
    var past: String? = nil
    var typed = false
    var known: Bool { text != nil }
}

enum MktFacts {
    static let missing = "Not entered"

    static func value(_ i: MktIPO, _ s: MktSheet?) -> Double? { i.shares.flatMap { n in i.top.map { n * $0 } } ?? s?.values["cap"] }

    static func read(_ m: MktMeasure, _ i: MktIPO, _ s: MktSheet?, _ mood: MktMood, banks: MktMood = .init()) -> MktReading {
        let v = s?.values ?? [:], n = s?.notes ?? [:], k = i.market
        func typed(_ t: String?, _ note: String? = nil, _ past: String? = nil) -> MktReading { MktReading(text: t, note: note, past: past, typed: t != nil) }
        func found(_ t: String?, _ note: String? = nil, _ past: String? = nil) -> MktReading { MktReading(text: t, note: note, past: past) }
        func over(_ a: Double?, _ b: Double?) -> Double? { a.flatMap { x in b.flatMap { $0 > 0 ? x / $0 : nil } } }
        func words(_ id: String) -> String? { n[id].flatMap { $0.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty ? nil : $0 } }
        switch m.id {
        case "demand":
            guard let d = i.demand else { return found(nil, i.state == .upcoming || i.state == .filed ? "Starts with the first bids" : nil) }
            var past: String? = nil
            if !i.board.small { past = d > 100 ? "+82% was the median first day above 100 times" : d >= 10 ? "+22% was the median first day at 10 to 100 times" : d >= 5 ? "+10% was the median first day at 5 to 10 times" : d >= 1 ? "−2% was the median first day at 1 to 5 times" : nil }
            return found(MktSay.times(d), d < 1 ? "Fewer bids than shares" : "For the whole issue", past)
        case "against":
            guard let r = i.revision, let p = i.price else { return found(nil, "Known when the final price is set") }
            return found(r == 0 ? "Within" : MktSay.change(r, 0), "\(MktSay.money(p, k)) against \(MktSay.money(i.firstLow ?? i.low ?? p, k)) to \(MktSay.money(i.firstHigh ?? i.high ?? p, k))",
                         r > 0 ? "50% was the average first day above the range" : r < 0 ? "3% was the average first day below the range" : "12% was the average first day within the range")
        case "mood": return found(mood.text, mood.note)
        case "qib", "nii", "retail": return typed(v[m.id].map(MktSay.times))
        case "anchor": return typed(v["anchor"].map { MktSay.big($0, k) } ?? words("anchors").map { _ in "Noted" }, words("anchors"))
        case "grey": return MktReading(note: "Not shown on purpose")
        case "broker": return typed(words("broker").map { _ in "Noted" }, words("broker"))
        case "pe":
            guard let p = v["pe"] else { return typed(nil) }
            if p <= 0 { return typed("No profit", "P/E needs a profit") }
            return typed(MktSay.times(p), v["peers"].flatMap { $0 > 0 ? "Similar companies \(MktSay.times($0)), so \(abs(p / $0 - 1) < 0.005 ? "the same" : "\(MktSay.percent(abs(p / $0 - 1) * 100, 0)) \(p > $0 ? "more" : "less")")" : nil } ?? "Similar companies not entered")
        case "ps":
            guard let r = over(value(i, s), v["sales"]) else { return typed(nil, value(i, s) == nil && v["sales"] != nil ? "Market value is missing" : nil) }
            let big = k == .us && (v["sales"] ?? 0) >= 100e6
            return typed(MktSay.times(r), "Market value \(MktSay.big(value(i, s)!, k))", !big ? nil : r > 40 ? "−59% against the market over three years above 40 times" : r < 5 ? "−1% against the market over three years below 5 times" : nil)
        case "evs":
            guard let c = value(i, s), let d = v["debt"], let e = v["cash"], let r = over(c + d - e, v["sales"]) else { return typed(nil) }
            return typed(MktSay.times(r))
        case "pb": return typed(v["pb"].map(MktSay.times))
        case "eps": return typed(v["eps"].map { MktSay.money($0, k) })
        case "size": return found(i.size.map { MktSay.big($0, k) }, i.size.map { MktIPOFilter.Size.of($0, k).word(nil) })
        case "float":
            if k == .us, let p = over(i.offered, i.shares) {
                return found(MktSay.percent(p * 100), "Sold in the issue", p <= 0.1 ? "32% was the average first day at a tenth or less" : p > 0.4 ? "8% was the average first day above 40%" : nil)
            }
            return typed(v["float"].map { MktSay.percent($0) })
        case "sales":
            guard let x = v["sales"] else { return typed(nil) }
            return typed(MktSay.big(x, k), nil, k == .us ? (x < 100e6 ? "−34% against the market over three years below $100M" : "−3% against the market over three years above $100M") : nil)
        case "margin":
            guard let p = v["profit"] else { return typed(nil) }
            return typed(over(p, v["sales"]).map { MktSay.percent($0 * 100) } ?? (p > 0 ? "Profit" : "Loss"), MktSay.big(p, k) + (p < 0 ? " lost" : " earned"))
        case "growth": return typed(over(v["sales"], v["salesBefore"]).map { MktSay.change(($0 - 1) * 100, 0) }, "One year")
        case "ronw": return typed((v["ronw"] ?? over(v["profit"], v["equity"]).map { $0 * 100 }).map { MktSay.percent($0) })
        case "roce": return typed(v["roce"].map { MktSay.percent($0) })
        case "debt":
            if let e = v["equity"], e <= 0, v["debt"] != nil { return typed("Owes more than it owns") }
            return typed(over(v["debt"], v["equity"]).map(MktSay.times))
        case "cash":
            guard let c = v["cashflow"], let p = v["profit"] else { return typed(nil) }
            if p <= 0 { return typed(MktSay.big(c, k), "Cash from operations. There is no profit to compare") }
            return typed(MktSay.percent(c / p * 100, 0), "Of the profit came in as cash")
        case "age":
            guard let y = v["founded"], let end = (i.lists ?? i.opens ?? i.files).flatMap({ Double($0.prefix(4)) }), end >= y else { return typed(nil) }
            return typed(Int(end - y) == 1 ? "1 year" : "\(Int(end - y)) years", "Founded in \(Int(y))")
        case "fresh":
            guard let f = v["fresh"] else { return typed(nil) }
            return typed("\(MktSay.percent(f, 0)) new", f >= 100 ? "All of it goes to the company" : f <= 0 ? "All of it goes to owners who sell" : "\(MktSay.percent(100 - f, 0)) goes to owners who sell")
        case "owners":
            guard let a = v["ownAfter"] else { return typed(v["ownBefore"].map { MktSay.percent($0) }, v["ownBefore"] == nil ? nil : "Before the issue") }
            return typed(MktSay.percent(a), v["ownBefore"].map { "\(MktSay.percent($0)) before" })
        case "pledge": return typed(v["pledge"].map { MktSay.percent($0) })
        case "use": return typed(v["general"].map { "\(MktSay.percent($0, 0)) general" } ?? words("use").map { _ in "Noted" }, words("use"))
        case "banks":
            guard let b = words("banks") else { return typed(nil) }
            return MktReading(text: banks.text ?? "Noted", note: b + ". " + banks.note, typed: true)
        case "flags": return typed(v["flags"].map { $0 > 0 ? "Something to read" : "Nothing noted" }, words("flagged"))
        case "backed", "dual": return typed(v[m.id].map { $0 > 0 ? "Yes" : "No" })
        case "lock":
            let d = i.days().filter { $0.name.contains("anchor") || $0.name.contains("owners") }
            return found(d.isEmpty ? nil : d.map { MktStamp.day($0.day) }.joined(separator: ", "), d.isEmpty ? "Known when the dates are" : k == .us ? "About 180 days, check the prospectus" : "Anchor shares, worked out from allotment")
        case "first":
            guard let g = i.dayGain, let p = i.issue, let f = i.dayOne ?? i.first else { return found(nil, "After the listing") }
            return found(MktSay.change(g, 1), "\(MktSay.money(p, k)) to \(MktSay.money(f, k))" + (i.dayOne == nil ? ", first price" : ", first close"))
        case "shell": return i.kind == .shell ? found("Yes", "No business of its own yet") : found("No")
        default: return .init()
        }
    }

    static func banks(_ i: MktIPO, _ all: [MktIPO], _ sheets: [String: MktSheet], prices: [String: Double], now: Date) -> MktMood {
        func names(_ id: String) -> Set<String> {
            Set((sheets[id]?.notes["banks"] ?? "").split { $0 == "," || $0 == ";" || $0 == "\n" }.map { MktIPORead.short(String($0)) }.filter { !$0.isEmpty })
        }
        let mine = names(i.id)
        guard !mine.isEmpty else { return .init() }
        return MktMood(all.filter { $0.id != i.id && $0.market == i.market && $0.now(now) == .listed && $0.dayGain != nil && !names($0.id).isDisjoint(with: mine) }, prices)
    }
}
