import Foundation

struct MktFundFacts: Equatable {
    var symbol: String, market: Mkt
    var name: String, follows: String
    var cost: Double?
    var size: Double?
    var holdings: Int?
    var top10: Double?
    var since: Int?
    var gap: Double?
    var asof: String { MktFundFacts.day }

    static let day = "2026-12-31"
    static let all: [MktFundFacts] = table.split(separator: "\n").compactMap { row in
        let p = row.split(separator: "|", omittingEmptySubsequences: false).map(String.init)
        guard p.count == 10, let m = Mkt(rawValue: p[0]) else { return nil }
        return MktFundFacts(symbol: p[1], market: m, name: p[2], follows: p[3], cost: Double(p[4]), size: Double(p[5]).map { $0 * 1e6 },
                            holdings: Int(p[6]), top10: Double(p[7]), since: Int(p[8]), gap: Double(p[9]))
    }
    private static let named = Dictionary(all.map { ("\($0.market.rawValue).\($0.symbol)", $0) }, uniquingKeysWith: { a, _ in a })
    static func of(_ i: MktItem) -> MktFundFacts? { i.kind == .fund ? named["\(i.market.rawValue).\(i.symbol.uppercased())"] : nil }

    private static let table = """
us|SPY|State Street SPDR S&P 500 ETF|S&P 500|0.09|790570|503|36.42|1993|
us|VOO|Vanguard S&P 500 ETF|S&P 500|0.03|1070000|511|36.88|2010|
us|IVV|iShares Core S&P 500 ETF|S&P 500|0.03|875120|507|36.38|2000|
us|VTI|Vanguard Morningstar Total Stock Market ETF|Morningstar US Total Market TR USD|0.03|688970|3461|32.78|2001|
us|QQQ|Invesco QQQ Trust Series I|NASDAQ 100 Index|0.18|475910|101|43.95|1999|
us|QQQM|Invesco NASDAQ 100 ETF|NASDAQ 100 Index|0.15|114420|102|43.92|2020|
us|DIA|State Street SPDR Dow Jones Industrial Average ETF Trust|Dow Jones Industrial Average|0.16|45490|30|53.49|1998|
us|IWM|iShares Russell 2000 ETF|Russell 2000|0.19|72760|1970|3.32|2000|
us|RSP|Invesco S&P 500 Equal Weight ETF|S&P 500 Equal Weighted|0.2|110030|504|2.42|2003|
us|SCHD|Schwab US Dividend Equity ETF|Dow Jones U.S. Dividend 100|0.06|126040|99|40.79|2011|
us|VT|Vanguard Total World Stock ETF|FTSE Global All Cap|0.06|84310|10206|21.13|2008|
us|EFA|iShares MSCI EAFE ETF|MSCI EAFE|0.32|76550|644|13.74|2001|
us|VEA|Vanguard FTSE Developed Markets ETF|FTSE Developed ex US All Cap Net Tax (US RIC) Index|0.03|224670|3906|12.44|2007|
us|EEM|iShares MSCI Emerging Markets ETF|MSCI Emerging Markets|0.72|26530|1201|35.37|2003|
us|VWO|Vanguard FTSE Emerging Markets ETF|FTSE Custom Emerging Markets All Cap China A Inclusion Net Tax (US RIC) Index|0.06|113110|5057|28.59|2005|
us|INDA|iShares MSCI India ETF|MSCI India|0.61|7680|171|35.18|2012|
us|XLE|State Street Energy Select Sector SPDR ETF|S&P Energy Select Sector|0.08|38960|23|76.67|1998|
us|XLF|State Street Financial Select Sector SPDR ETF|S&P Financial Select Sector|0.08|49480|78|58.01|1998|
us|XLK|State Street Technology Select Sector SPDR ETF|S&P Technology Select Sector|0.08|115090|77|64.98|1998|
us|XLV|State Street Health Care Select Sector SPDR ETF|S&P Health Care Select Sector|0.08|47130|61|59.89|1998|
us|XLI|State Street Industrial Select Sector SPDR ETF|S&P Industrial Select Sector|0.08|30380|83|36.81|1998|
us|XLP|State Street Consumer Staples Select Sector SPDR ETF|S&P Consumer Staples Select Sector|0.08|15530|34|63.55|1998|
us|XLU|State Street Utilities Select Sector SPDR ETF|S&P Utilities Select Sector|0.08|23240|31|58.65|1998|
us|XLY|State Street Consumer Discretionary Select Sector SPDR ETF|S&P Consumer Discretionary Select Sector|0.08|23230|49|68.87|1998|
us|SMH|VanEck Semiconductor ETF|MVIS US Listed Semiconductor 25|0.35|58640|25|64.91|2011|
us|SOXX|iShares Semiconductor ETF|NYSE Semiconductor Index|0.33|36081|30||2001|
us|VNQ|Vanguard Real Estate ETF|MSCI US IMI/Real Estate 25-50|0.13|38850|153|55.71|2004|
us|IBB|iShares Biotechnology ETF|NYSE Biotechnology|0.44|11950|245|49.85|2001|
us|GLD|SPDR Gold Shares|LBMA Gold Price|0.4|121260|2||2004|
us|IAU|iShares Gold Trust|LBMA Gold Price|0.25|53650|1||2005|
us|GLDM|SPDR Gold Minishares Trust of beneficial interest|LBMA Gold Price|0.1|28160|2||2018|
us|SLV|iShares Silver Trust|LBMA Silver Price|0.5|21440|1||2006|
us|TLT|iShares 20+ Year Treasury Bond ETF|ICE BofA US Treasury Bond (20+ Y)|0.15|52400|43||2002|
us|IEF|iShares 7-10 Year Treasury Bond ETF|ICE BofA US Treasury (7-10 Y)|0.15|44770|16||2002|
us|AGG|iShares Core U.S. Aggregate Bond ETF|Bloomberg US Aggregate|0.03|139470|13506||2003|
us|BND|Vanguard Total Bond Market ETF|Bloomberg US Aggregate - Float Adjusted|0.03|168520|||2007|
us|LQD|iShares iBoxx $ Investment Grade Corporate Bond ETF|iBoxx USD Liquid Investment Grade Index|0.14|35390|3216||2002|
us|HYG|iShares iBoxx $ High Yield Corporate Bond ETF|iBoxx USD Liquid High Yield Index|0.49|19450|1333||2007|
us|SHY|iShares 1-3 Year Treasury Bond ETF|ICE BofA US Treasury Bond (1-3 Y)|0.15|26250|90||2002|
us|BIL|State Street SPDR Bloomberg 1-3 Month T-Bill ETF|Bloomberg US Treasury - Bills (1-3 M)|0.14|52440|28||2007|
us|SGOV|iShares 0-3 Month Treasury Bond ETF|ICE 0-3 Month US Treasury Securities Index|0.09|127370|24||2020|
us|TQQQ|ProShares UltraPro QQQ|3x the daily move of the Nasdaq-100|0.78|32951|127||2010|
us|SQQQ|ProShares UltraPro Short QQQ|-3x the daily move of the Nasdaq-100|0.94|1513|21||2010|
us|SOXL|Direxion Daily Semiconductor Bull 3X ETF|3x the daily move of the NYSE Semiconductor Index|0.75|16150|43||2010|
us|SOXS|Direxion Daily Semiconductor Bear 3X ETF|-3x the daily move of the NYSE Semiconductor Index|1|1340|12||2010|
us|SPXL|Direxion Daily S&P 500 Bull 3X ETF|3x the daily move of the S&P 500|0.84|6740|515||2008|
us|UPRO|ProShares UltraPro S&P500|3x the daily move of the S&P 500|0.88|4942|526||2009|
us|SPXS|Direxion Daily S&P 500 Bear 3X ETF|-3x the daily move of the S&P 500|1.04|243.25|11||2008|
us|TSLL|Direxion Daily TSLA Bull 2X ETF|2x the daily move of Tesla (TSLA)|0.83|2880|13||2022|
us|NVDL|GraniteShares 2x Long NVDA Daily ETF|2x the daily move of NVIDIA (NVDA)|1.64|2180|35||2022|
us|ARKK|ARK Innovation ETF|No index (actively managed)|0.75|5590|43|51.57|2014|
us|VUG|Vanguard Morningstar Growth ETF|Morningstar US Large Cap Growth TR USD|0.03|221780|136|63.64|2004|
us|VTV|Vanguard Morningstar Value ETF|Morningstar US Large Cap Value TR USD|0.03|194170|303|22.46|2004|
us|VIG|Vanguard Dividend Appreciation ETF|S&P U.S. Dividend Growers Index|0.04|116880|338|34.64|2006|
us|VXUS|Vanguard Total International Stock ETF|FTSE Global All Cap x US|0.05|159120|8944|13.29|2011|
india|NIFTYBEES|Nippon India ETF Nifty 50 BeES|Nifty 50|0.04|680294|51|54.66|2001|
india|JUNIORBEES|Nippon India ETF Nifty Next 50 Junior BeES|NIFTY Next 50 Index||83893|51|34.53|2003|
india|SETFNIF50|SBI Nifty 50 ETF|Nifty 50 Index|0.05|2344527|51|54.67|2015|
india|SBINIFTY50|SBI Nifty 50 ETF|Nifty 50 Index|0.05|2344527|51|54.67|2015|
india|MID150BEES|Nippon India ETF Nifty Midcap 150|NIFTY MidCap 150 Index|0.29|42213|152|18.87|2019|
india|SENSEXBEES|Nippon India ETF BSE Sensex|BSE Sensex|0.04|340798|||2014|
india|BANKBEES|Nippon India ETF Nifty Bank BeES|Nifty Bank Index|0.2|91230|15|87.97|2004|
india|ITBEES|Nippon India ETF Nifty IT|Nifty IT Index|0.27|37820|||2020|
india|PHARMABEES|Nippon India Nifty Pharma ETF|Nifty Pharma Index|0.23|18734|||2021|
india|AUTOBEES|Nippon India Nifty Auto ETF|Nifty Auto Index|0.24|4890|||2022|
india|PSUBNKBEES|Nippon India ETF Nifty PSU Bank BeES|NIFTY PSU Bank Index|0.51|39454|13|99.08|2007|
india|INFRABEES|Nippon India ETF Nifty Infrastructure BeES|NIFTY Infrastructure Index||1958|31|71.43|2010|
india|CPSEETF|CPSE ETF|NIFTY CPSE Index|0.08|190404|12|99.34|2014|
india|GOLDBEES|Nippon India ETF Gold BeES|MCX Gold (INR/10g)|0.81|550528|5||2007|
india|SETFGOLD|SBI Gold ETF|Price of gold|0.65|232074|3||2009|
india|SBIGOLD|SBI Gold ETF|Price of gold|0.65|232074|3||2009|
india|GOLDIETF|ICICI Prudential Gold ETF|MCX Gold (INR/10g)|0.49|258969|3||2010|
india|HDFCGOLD|HDFC Gold ETF|MCX Gold (INR/10g)|0.59|206672|3||2010|
india|SILVERBEES|Nippon India Silver ETF|MCX Silver (INR/kg)||273498|||2022|
india|SILVERIETF|ICICI Prudential Silver ETF|Domestic price of silver|0.4|119322|||2022|0.88
india|LIQUIDBEES|Nippon India ETF Nifty 1D Rate Liquid BeES|Nifty 1D Rate index|0.71|105766|4||2003|
india|LIQUIDCASE|Zerodha CASE Nifty 1D Rate Liquid ETF|Nifty 1D Rate index|0.23|119813|4||2024|
india|MON100|Motilal Oswal NASDAQ 100 ETF|NASDAQ-100 Index|0.6|123032|101|45.82|2011|
india|MAFANG|Mirae Asset NYSE FANG+ ETF|NYSE FANG+ Index|0.66|37572|11|100|2021|
india|MASPTOP50|Mirae Asset S&P 500 Top 50 ETF|S&P 500 Top 50 Index|0.65|10292|52|59.71|2021|
india|ICICIB22|Bharat 22 ETF|S&P BSE Bharat 22 Index|0.07|103305|23|84.64|2017|
india|MOM100|Motilal Oswal Nifty Midcap 100 ETF|Nifty Midcap 100 Index|0.34|8988|100|23.2|2011|
india|MOMID100|Motilal Oswal Nifty Midcap 100 ETF|Nifty Midcap 100 Index|0.34|8988|100|23.2|2011|
india|NIFTYIETF|ICICI Prudential Nifty 50 ETF|Nifty 50 Index|0.04|510087|51|54.66|2013|
india|HDFCNIFTY|HDFC Nifty 50 ETF|Nifty 50 Index|0.05|56652|51|54.67|2015|
"""
}
