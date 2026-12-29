import Foundation

struct RTip: Hashable {
    var line: String
    var why = ""
    var source = ""
    var url = ""
}

enum RoutineTips {
    static func tip(_ b: RBlock, day: String, bed: String = "00:45", eggs: Bool = true) -> RTip? {
        if b.kind == "habit" { return extra(b.title) }
        let all: [RTip] = lines[b.id] ?? lines[b.meal] ?? lines[b.work] ?? lines[b.kind] ?? []
        let list: [RTip] = eggs ? all : all.filter { !$0.line.lowercased().contains("eggs") }
        guard !list.isEmpty else { return nil }
        let n: Int = Int((RTime.date(day)?.timeIntervalSince1970 ?? 0) / 86_400)
        let own: Int = b.key.utf8.reduce(0) { $0 + Int($1) }
        var t: RTip = list[(n + own) % list.count]
        let caf: String = coffee(bed)
        t.line = t.line.replacingOccurrences(of: "{caf}", with: caf)
        t.why = t.why.replacingOccurrences(of: "{caf}", with: caf)
        return t
    }

    static func extra(_ name: String) -> RTip? {
        guard name.lowercased().contains("minoxidil") else { return nil }
        return RTip(line: "1 ml on the scalp, twice a day. The night one 2 to 4 hours before bed, so it dries before the pillow. Wash your hands after.",
                    source: "Label, DailyMed", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ce7bc1d6-fe46-4e5c-8d23-dc6b87908dc1")
    }

    static func coffee(_ bed: String) -> String {
        let m: Int = (RTime.mins(bed) ?? 45) - 525 + 1440
        return RTime.hhmm(m / 30 * 30)
    }

    private static let steady = RTip(line: "Same time every day, Sunday too.",
        why: "In about 61,000 adults, how regular sleep was predicted a longer life better than how long it was.",
        source: "Sleep, 2024", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10782501/")
    private static let residue = RTip(line: "One task until the break.",
        why: "When you switch, part of your mind stays on the last task and you work slower on the new one.",
        source: "University of Washington", url: "https://www.washington.edu/news/2018/01/16/task-interrupted-a-plan-for-returning-helps-you-move-on/")
    private static let nextStep = RTip(line: "Stopping midway? Write where you stopped and what comes next.",
        why: "That short note frees your mind for whatever you open after it.",
        source: "University of Washington", url: "https://www.washington.edu/news/2018/01/16/task-interrupted-a-plan-for-returning-helps-you-move-on/")
    private static let standUp = RTip(line: "Stand up every half hour.",
        why: "Two-minute walks through long sitting lowered blood sugar after eating. The study used one every 20 minutes.",
        source: "Diabetes Care, 2012", url: "https://pubmed.ncbi.nlm.nih.gov/22374636/")
    private static let caffeine = RTip(line: "Last tea or coffee by {caf}.",
        why: "A review of 24 studies puts the last coffee about nine hours before bed. Later ones cost sleep.",
        source: "Sleep Medicine Reviews, 2023", url: "https://pubmed.ncbi.nlm.nih.gov/36870101/")
    private static let tomorrow = RTip(line: "Write tomorrow's list, in detail.",
        why: "In a small sleep-lab study people who did this fell asleep sooner, and the more detailed the list, the sooner.",
        source: "Baylor University, 2018", url: "https://pubmed.ncbi.nlm.nih.gov/29058942/")
    private static let protein = RTip(line: "Protein first, then the rest.",
        why: "20 to 40 g at a time, spread every three to four hours, is the range that builds muscle.",
        source: "ISSN position stand", url: "https://pubmed.ncbi.nlm.nih.gov/28642676/")
    private static let walk = RTip(line: "Walk for five minutes after you eat.",
        why: "Even two to five minutes of easy walking softens the blood sugar rise from a meal.",
        source: "MDedge, on a 2022 review", url: "https://mdedge.com/breast-cancer-icymi/article/256982/diabetes/short-walks-after-meals-can-cut-diabetes-risk")
    private static let leave = RTip(line: "Leave the desk. A real break, not another screen.",
        why: "Short breaks lifted energy and cut tiredness a little. Hard work needs more than ten minutes.",
        source: "PLOS ONE, 2022", url: "https://pubmed.ncbi.nlm.nih.gov/36044424/")

    static let lines: [String: [RTip]] = [
        "wake": [
            RTip(line: "Feet on the floor, lights on, water.",
                 why: "Feeling slow right after waking is normal. It lifts by itself over the first hour or two.",
                 source: "J Sleep Res, 1999", url: "https://pubmed.ncbi.nlm.nih.gov/10188130/"),
            steady,
            RTip(line: "No big decisions in the first half hour.",
                 why: "Clear thinking comes back more slowly than feeling awake does.",
                 source: "J Sleep Res, 1999", url: "https://pubmed.ncbi.nlm.nih.gov/10188130/"),
        ],
        "bath": [
            RTip(line: "Cleanse, moisturise, sunscreen. In that order.",
                 why: "Lightest to heaviest, on a clean face. Sunscreen goes on last.",
                 source: "Cleveland Clinic", url: "https://health.clevelandclinic.org/proper-skin-care-product-order"),
            RTip(line: "Sunscreen every morning, SPF 30 or more.",
                 why: "Broad spectrum. Again every two hours outside, or after you sweat.",
                 source: "American Academy of Dermatology", url: "https://www.aad.org/skin-care-basics/skin-care-for-men"),
            RTip(line: "Moisturiser on damp skin.",
                 why: "Pat your face after washing and put it on before the skin dries.",
                 source: "American Academy of Dermatology", url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/skin-care-budget"),
            RTip(line: "Two full minutes of brushing.",
                 why: "Thirty seconds for each quarter of the mouth, with fluoride toothpaste.",
                 source: "American Dental Association", url: "https://www.ada.org/resources/ada-library/oral-health-topics/home-care"),
            RTip(line: "Warm salt water, gargle, spit.",
                 why: "It can soothe the throat. It doesn't treat a cold, so don't count on it for that.",
                 source: "University of Utah Health", url: "https://healthcare.utah.edu/the-scope/health-library/all/2025/10/does-gargling-salt-water-help-sore-throat"),
        ],
        "breakfast": [
            RTip(line: "Protein first. The eggs do it.",
                 why: "Five eggs are about 31 g, inside the 20 to 40 g that builds muscle.",
                 source: "ISSN position stand", url: "https://pubmed.ncbi.nlm.nih.gov/28642676/"),
            walk,
        ],
        "lunch": [walk, protein, caffeine],
        "snack": [
            RTip(line: "No more tea or coffee today.", why: caffeine.why, source: caffeine.source, url: caffeine.url),
            protein,
        ],
        "shake": [protein],
        "dinner": [
            RTip(line: "Enough protein, then stop counting.",
                 why: "1.4 to 2 g for each kilo you weigh, over the whole day, is enough for most people who train.",
                 source: "ISSN position stand", url: "https://pubmed.ncbi.nlm.nih.gov/28642676/"),
            walk,
        ],
        "late": [RTip(line: "Small and easy. Bed is close.")],
        "assigned": [
            RTip(line: "Close one thing fully before you open the next.", why: residue.why, source: residue.source, url: residue.url),
            RTip(line: "First, what someone else is waiting for."),
            nextStep, standUp,
        ],
        "team": [
            RTip(line: "Review, decide, hand over. Nothing stays with you."),
            RTip(line: "Every task leaves with one owner and one date."),
        ],
        "focus": [
            residue,
            RTip(line: "Name the one thing this block has to finish.", why: residue.why, source: residue.source, url: residue.url),
            nextStep, standUp,
        ],
        "mixed": [RTip(line: "List the small things, then clear them one at a time."), nextStep],
        "mx2": [tomorrow],
        "brk": [leave, standUp],
        "brk2": [caffeine, leave],
        "go": [RTip(line: "Leave on time. Nothing to solve on the way.")],
        "back": [RTip(line: "Work ends here. Leave it at the office.")],
        "game": [
            RTip(line: "Play fully. No work tabs."),
            RTip(line: "It's your hour. Stop on time and it stays guilt-free."),
        ],
        "gym": [
            RTip(line: "Just go. An average session still counts.",
                 why: "Across 137 reviews, training at all made the difference. Most programme details changed little.",
                 source: "ACSM, 2026", url: "https://pubmed.ncbi.nlm.nih.gov/41843416/"),
            RTip(line: "Rest 60 to 90 seconds between sets.",
                 why: "More than 60 seconds helped growth a little. Past 90 there was no clear gain.",
                 source: "Frontiers in Sports, 2024", url: "https://www.frontiersin.org/articles/10.3389/fspor.2024.1429789/full"),
            RTip(line: "Stop a rep or two before failure.",
                 why: "Going to failure didn't reliably add muscle. About ten sets a week for each muscle did.",
                 source: "ACSM, 2026", url: "https://pubmed.ncbi.nlm.nih.gov/41843416/"),
            RTip(line: "Start on time, finish on time.",
                 why: "Sessions that ended four hours before sleep left it alone. Hard ones closer to bed went with worse sleep.",
                 source: "Nature Communications, 2025", url: "https://www.nature.com/articles/s41467-025-58271-x"),
            RTip(line: "No pre-workout for an evening session.",
                 why: "One serving has enough caffeine to cost sleep even 13 hours before bed.",
                 source: "Sleep Medicine Reviews, 2023", url: "https://pubmed.ncbi.nlm.nih.gov/36870101/"),
        ],
        "call": [RTip(line: "Be there fully. No second screen.")],
        "wind": [
            RTip(line: "Wash your face, moisturise, phone down.",
                 why: "Twice a day and after sweating is enough washing. More than that irritates the skin.",
                 source: "American Academy of Dermatology", url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101"),
            RTip(line: "Floss, then brush for two minutes.",
                 why: "Between the teeth once a day, fluoride toothpaste twice a day.",
                 source: "American Dental Association", url: "https://www.ada.org/resources/ada-library/oral-health-topics/home-care"),
            RTip(line: "Tomorrow is already on the list. Let it go.", why: tomorrow.why, source: tomorrow.source, url: tomorrow.url),
        ],
        "bed": [
            RTip(line: "Seven hours or more. Nothing else matters tonight.",
                 why: "That is what sleep doctors advise for adults, on a regular schedule.",
                 source: "American Academy of Sleep Medicine", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/"),
            steady,
        ],
        "event": [RTip(line: "The plan can wait. Be where you are.")],
    ]
}
