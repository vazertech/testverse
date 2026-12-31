import Foundation

struct MktCompany: Equatable, Identifiable {
    var market: Mkt
    var symbol: String
    var name: String
    var sector: String
    var words: [String]
    var cik: Int? = nil
    var id: String { "\(market.rawValue):\(symbol)" }
}

enum MktSector {
    static let all = ["Banks", "Finance", "Technology", "Chips", "Energy", "Cars", "Health", "Everyday goods", "Shops and web", "Metals", "Building", "Industry", "Telecom and media"]

    static let words: [(sector: String, words: [String])] = [
        ("Chips", ["chip", "chips", "chipmaker", "chipmakers", "semiconductor", "semiconductors", "foundry"]),
        ("Banks", ["bank", "banks", "lender", "lenders", "psu banks", "nbfc", "nbfcs"]),
        ("Finance", ["insurer", "insurers", "insurance", "mutual fund", "mutual funds", "asset manager", "fintech"]),
        ("Technology", ["it stocks", "software", "cloud", "artificial intelligence", "ai", "data centre", "data center", "data centres", "data centers"]),
        ("Energy", ["oil", "crude", "brent", "gas", "opec", "refiner", "refiners", "power", "solar", "electricity", "coal"]),
        ("Cars", ["auto", "autos", "automaker", "automakers", "carmaker", "carmakers", "car sales", "ev", "evs", "electric vehicle", "electric vehicles", "two-wheeler", "tyre"]),
        ("Health", ["pharma", "drugmaker", "drugmakers", "hospital", "hospitals", "usfda", "fda", "biotech", "vaccine"]),
        ("Everyday goods", ["fmcg", "consumer goods", "beverage", "beverages", "paint", "paints"]),
        ("Shops and web", ["retailer", "retailers", "e-commerce", "ecommerce", "quick commerce", "holiday sales"]),
        ("Metals", ["steel", "copper", "aluminium", "aluminum", "metal", "metals", "gold", "silver", "zinc", "mining", "miner", "miners"]),
        ("Building", ["cement", "real estate", "realty", "housing", "homebuilder", "homebuilders", "infrastructure"]),
        ("Industry", ["defence", "defense", "aerospace", "airline", "airlines", "railway", "railways", "shipping", "ports", "logistics"]),
        ("Telecom and media", ["telecom", "5g", "spectrum", "broadcaster", "streaming", "media"]),
    ]
}

enum MktCompanies {
    static let all = india + us
    static func of(_ m: Mkt) -> [MktCompany] { m == .india ? india : us }
    static func find(_ m: Mkt, _ symbol: String) -> MktCompany? { of(m).first { $0.symbol == symbol } }

    private static func i(_ s: String, _ n: String, _ sector: String, _ w: String...) -> MktCompany { MktCompany(market: .india, symbol: s, name: n, sector: sector, words: w.isEmpty ? [n] : w) }
    private static func u(_ s: String, _ n: String, _ sector: String, _ cik: Int, _ w: String...) -> MktCompany { MktCompany(market: .us, symbol: s, name: n, sector: sector, words: w.isEmpty ? [n] : w, cik: cik) }

    static let isins: [String: String] = [
        "RELIANCE": "INE002A01018", "HDFCBANK": "INE040A01034", "ICICIBANK": "INE090A01021", "SBIN": "INE062A01020", "AXISBANK": "INE238A01034",
        "KOTAKBANK": "INE237A01036", "INDUSINDBK": "INE095A01012", "BAJFINANCE": "INE296A01032", "BAJAJFINSV": "INE918I01026", "HDFCLIFE": "INE795G01014",
        "SBILIFE": "INE123W01016", "JIOFIN": "INE758E01017", "SHRIRAMFIN": "INE721A01047", "LICI": "INE0J1Y01017", "TCS": "INE467B01029",
        "INFY": "INE009A01021", "HCLTECH": "INE860A01027", "WIPRO": "INE075A01022", "TECHM": "INE669C01036", "BHARTIARTL": "INE397D01024",
        "ITC": "INE154A01025", "HINDUNILVR": "INE030A01027", "NESTLEIND": "INE239A01024", "TATACONSUM": "INE192A01025", "ASIANPAINT": "INE021A01026",
        "TITAN": "INE280A01028", "TRENT": "INE849A01020", "ETERNAL": "INE758T01015", "LT": "INE018A01030", "ULTRACEMCO": "INE481G01011",
        "GRASIM": "INE047A01021", "MARUTI": "INE585B01010", "M&M": "INE101A01026", "TMPV": "INE155A01022", "BAJAJ-AUTO": "INE917I01010",
        "EICHERMOT": "INE066A01021", "HEROMOTOCO": "INE158A01026", "SUNPHARMA": "INE044A01036", "DRREDDY": "INE089A01031", "CIPLA": "INE059A01026",
        "APOLLOHOSP": "INE437A01024", "MAXHEALTH": "INE027H01010", "NTPC": "INE733E01010", "POWERGRID": "INE752E01010", "COALINDIA": "INE522F01014",
        "ONGC": "INE213A01029", "TATASTEEL": "INE081A01020", "JSWSTEEL": "INE019A01038", "HINDALCO": "INE038A01020", "ADANIENT": "INE423A01024",
        "ADANIPORTS": "INE742F01042", "BEL": "INE263A01024", "INDIGO": "INE646L01027",
    ]

    static let india: [MktCompany] = [
        i("RELIANCE", "Reliance Industries", "Energy", "Reliance Industries", "RIL", "Reliance Jio", "Reliance Retail", "Reliance shares", "Reliance share"),
        i("HDFCBANK", "HDFC Bank", "Banks"), i("ICICIBANK", "ICICI Bank", "Banks"), i("SBIN", "State Bank of India", "Banks", "State Bank of India", "SBI"),
        i("AXISBANK", "Axis Bank", "Banks"), i("KOTAKBANK", "Kotak Mahindra Bank", "Banks", "Kotak Mahindra Bank", "Kotak Bank"), i("INDUSINDBK", "IndusInd Bank", "Banks"),
        i("BAJFINANCE", "Bajaj Finance", "Finance"), i("BAJAJFINSV", "Bajaj Finserv", "Finance"), i("HDFCLIFE", "HDFC Life", "Finance"), i("SBILIFE", "SBI Life", "Finance"),
        i("JIOFIN", "Jio Financial", "Finance", "Jio Financial", "Jio Fin"), i("SHRIRAMFIN", "Shriram Finance", "Finance"), i("LICI", "LIC of India", "Finance", "LIC", "Life Insurance Corporation"),
        i("TCS", "Tata Consultancy Services", "Technology", "TCS", "Tata Consultancy"), i("INFY", "Infosys", "Technology"), i("HCLTECH", "HCL Technologies", "Technology", "HCLTech", "HCL Tech", "HCL Technologies"),
        i("WIPRO", "Wipro", "Technology"), i("TECHM", "Tech Mahindra", "Technology"),
        i("BHARTIARTL", "Bharti Airtel", "Telecom and media", "Bharti Airtel", "Airtel"),
        i("ITC", "ITC", "Everyday goods"), i("HINDUNILVR", "Hindustan Unilever", "Everyday goods", "Hindustan Unilever", "HUL"), i("NESTLEIND", "Nestle India", "Everyday goods"),
        i("TATACONSUM", "Tata Consumer", "Everyday goods"), i("ASIANPAINT", "Asian Paints", "Everyday goods"), i("TITAN", "Titan", "Shops and web"), i("TRENT", "Trent", "Shops and web"),
        i("ETERNAL", "Eternal (Zomato)", "Shops and web", "Eternal", "Zomato", "Blinkit"),
        i("LT", "Larsen & Toubro", "Building", "Larsen & Toubro", "Larsen and Toubro", "L&T"), i("ULTRACEMCO", "UltraTech Cement", "Building", "UltraTech"), i("GRASIM", "Grasim", "Building"),
        i("MARUTI", "Maruti Suzuki", "Cars", "Maruti"), i("M&M", "Mahindra & Mahindra", "Cars", "Mahindra & Mahindra", "Mahindra and Mahindra", "M&M"), i("TMPV", "Tata Motors Passenger", "Cars", "Tata Motors"),
        i("BAJAJ-AUTO", "Bajaj Auto", "Cars"), i("EICHERMOT", "Eicher Motors", "Cars", "Eicher", "Royal Enfield"), i("HEROMOTOCO", "Hero MotoCorp", "Cars", "Hero MotoCorp", "Hero Moto"),
        i("SUNPHARMA", "Sun Pharma", "Health"), i("DRREDDY", "Dr Reddy's", "Health", "Dr Reddy", "Dr. Reddy"), i("CIPLA", "Cipla", "Health"), i("APOLLOHOSP", "Apollo Hospitals", "Health"), i("MAXHEALTH", "Max Healthcare", "Health"),
        i("NTPC", "NTPC", "Energy"), i("POWERGRID", "Power Grid", "Energy", "Power Grid", "PowerGrid"), i("COALINDIA", "Coal India", "Energy"), i("ONGC", "ONGC", "Energy"),
        i("TATASTEEL", "Tata Steel", "Metals"), i("JSWSTEEL", "JSW Steel", "Metals"), i("HINDALCO", "Hindalco", "Metals"),
        i("ADANIENT", "Adani Enterprises", "Industry"), i("ADANIPORTS", "Adani Ports", "Industry"), i("BEL", "Bharat Electronics", "Industry", "Bharat Electronics", "BEL"), i("INDIGO", "IndiGo", "Industry", "IndiGo", "InterGlobe"),
    ]

    static let us: [MktCompany] = [
        u("AAPL", "Apple", "Technology", 320193), u("MSFT", "Microsoft", "Technology", 789019), u("GOOGL", "Alphabet (Google)", "Technology", 1652044, "Alphabet", "Google"),
        u("META", "Meta", "Technology", 1326801), u("ORCL", "Oracle", "Technology", 1341439), u("CRM", "Salesforce", "Technology", 1108524), u("ADBE", "Adobe", "Technology", 796343),
        u("IBM", "IBM", "Technology", 51143), u("CSCO", "Cisco", "Technology", 858877), u("PLTR", "Palantir", "Technology", 1321655),
        u("NVDA", "Nvidia", "Chips", 1045810, "Nvidia", "NVIDIA"), u("AVGO", "Broadcom", "Chips", 1730168), u("AMD", "AMD", "Chips", 2488), u("INTC", "Intel", "Chips", 50863), u("QCOM", "Qualcomm", "Chips", 804328),
        u("AMZN", "Amazon", "Shops and web", 1018724), u("WMT", "Walmart", "Shops and web", 104169), u("COST", "Costco", "Shops and web", 909832), u("HD", "Home Depot", "Shops and web", 354950),
        u("MCD", "McDonald's", "Shops and web", 63908, "McDonald's", "McDonald’s"), u("UBER", "Uber", "Shops and web", 1543151), u("NKE", "Nike", "Everyday goods", 320187),
        u("PG", "Procter & Gamble", "Everyday goods", 80424, "Procter & Gamble", "P&G"), u("KO", "Coca-Cola", "Everyday goods", 21344), u("PEP", "PepsiCo", "Everyday goods", 77476, "PepsiCo", "Pepsi"),
        u("TSLA", "Tesla", "Cars", 1318605), u("GM", "General Motors", "Cars", 1467858, "General Motors", "GM"), u("F", "Ford", "Cars", 37996),
        u("JPM", "JPMorgan Chase", "Banks", 19617, "JPMorgan", "J.P. Morgan", "JP Morgan"), u("BAC", "Bank of America", "Banks", 70858, "Bank of America", "BofA"), u("WFC", "Wells Fargo", "Banks", 72971),
        u("C", "Citigroup", "Banks", 831001, "Citigroup"), u("GS", "Goldman Sachs", "Finance", 886982, "Goldman Sachs", "Goldman"), u("MS", "Morgan Stanley", "Finance", 895421),
        u("BRK.B", "Berkshire Hathaway", "Finance", 1067983, "Berkshire"), u("V", "Visa", "Finance", 1403161, "Visa Inc", "Visa shares", "Visa stock"), u("MA", "Mastercard", "Finance", 1141391),
        u("LLY", "Eli Lilly", "Health", 59478, "Eli Lilly", "Lilly"), u("JNJ", "Johnson & Johnson", "Health", 200406, "Johnson & Johnson", "J&J"), u("UNH", "UnitedHealth", "Health", 731766),
        u("PFE", "Pfizer", "Health", 78003), u("MRK", "Merck", "Health", 310158), u("ABBV", "AbbVie", "Health", 1551152),
        u("XOM", "Exxon Mobil", "Energy", 2115436, "Exxon"), u("CVX", "Chevron", "Energy", 93410),
        u("BA", "Boeing", "Industry", 12927), u("CAT", "Caterpillar", "Industry", 18230), u("GE", "GE Aerospace", "Industry", 40545),
        u("NFLX", "Netflix", "Telecom and media", 1065280), u("DIS", "Disney", "Telecom and media", 1744489), u("VZ", "Verizon", "Telecom and media", 732712), u("T", "AT&T", "Telecom and media", 732717),
    ]

    static let start: [MktItem] = [
        MktItem(market: .india, kind: .index, symbol: "Nifty 50", name: "Nifty 50", exchange: "NSE", key: "NSE_INDEX|Nifty 50"),
        MktItem(market: .india, kind: .index, symbol: "SENSEX", name: "Sensex", exchange: "BSE", key: "BSE_INDEX|SENSEX"),
        MktItem(market: .india, kind: .index, symbol: "Nifty Bank", name: "Nifty Bank", exchange: "NSE", key: "NSE_INDEX|Nifty Bank"),
        MktItem(market: .india, kind: .index, symbol: "India VIX", name: "India VIX", exchange: "NSE", key: "NSE_INDEX|India VIX"),
        MktItem(market: .us, kind: .fund, symbol: "SPY", name: "S&P 500 fund", exchange: "NYSE Arca", key: "SPY", tick: 0.01),
        MktItem(market: .us, kind: .fund, symbol: "QQQ", name: "Nasdaq 100 fund", exchange: "Nasdaq", key: "QQQ", tick: 0.01),
        MktItem(market: .us, kind: .fund, symbol: "DIA", name: "Dow 30 fund", exchange: "NYSE Arca", key: "DIA", tick: 0.01),
    ] + us.filter { ["AAPL", "MSFT", "NVDA", "TSLA"].contains($0.symbol) }.map(item)

    static func item(_ c: MktCompany) -> MktItem {
        let nyse: Set<String> = ["ORCL", "CRM", "IBM", "WMT", "HD", "MCD", "UBER", "NKE", "PG", "KO", "GM", "F", "JPM", "BAC", "WFC", "C", "GS", "MS", "BRK.B", "V", "MA", "LLY", "JNJ", "UNH", "PFE", "MRK", "ABBV",
                                 "XOM", "CVX", "BA", "CAT", "GE", "DIS", "VZ", "T"]
        return MktItem(market: c.market, kind: .share, symbol: c.symbol, name: c.name, exchange: c.market == .india ? "NSE" : nyse.contains(c.symbol) ? "NYSE" : "Nasdaq",
                       key: c.symbol, sector: c.sector, tick: c.market == .us ? 0.01 : nil)
    }
}
