import Foundation

enum GymLoad {
    struct S: Equatable { var kg: Double; var reps: Int; var at: Double? = nil }
    struct Log { var day: Int; var sets: [S] }
    struct Book { var logs: [String: [Log]] = [:]; var read: [String: String] = [:] }
    struct Aim { var how: String; var up = 0.0; var why = ""; var sets: [S] }

    static let shares = """
    0042 flat 1;0055 flat .39;0078 flat 1;0066 flat 1;k08 flat 1;0051 flat 1.05;0052 flat .4;0085 flat 1;0082 flat .95
    0083 flat 1;0068 flat .36;0070 flat .35;0049 flat .9;0190 flat .85;0195 flat .95;0171 flat 1
    0043 incline .82;0080 incline .37;0061 incline .37;0059 incline .37;0081 incline .85;0067 incline .7
    0004 over .66;k03 over .64;k01 over .31;k02 over .28;k04 over .8;0038 over .3;0031 over .33
    0056 fly .22;0053 fly .23;0062 fly .21;0063 fly .2;0071 fly .2;0048 fly .3;0057 fly .25;0060 fly .25;k07 fly .95
    0045 fly .45;0046 fly .35;0079 fly .35;0064 fly .45;0058 fly .3;0098 fly .3
    0018 raise .12;0033 raise .14;0008 raise .2;0017 raise .1;0035 raise .1;0023 raise .14;0032 raise .15;0037 raise .1
    k06 raise .65;k05 raise .5;0034 raise .2
    0013 upright .8;0014 upright .6;0015 upright .6;0016 upright .24;0039 upright .25;0022 upright .6;0024 upright .25
    0028 upright .6
    0041 shrug 1.3;0030 shrug 1.5;0005 shrug .5;0009 shrug 1
    0205 tri .56;0206 tri .45;0207 tri .55;0163 tri .5;0164 tri .4;0165 tri .4;0166 tri .2;0176 tri .2;0177 tri .4
    0178 tri .4;0189 tri .4;0199 tri .2;0168 tri .45;0170 tri .44;0174 tri .42;0175 tri .6;0179 tri .44;0180 tri .5
    0183 tri .45;0185 tri .4;0193 tri .42;0201 tri .42;0169 tri .16;0173 tri .16;0181 tri .17;0182 tri .15;0184 tri .17
    0186 tri .13;0187 tri .13;0191 tri .16;0192 tri .35;0198 tri .35;0194 tri .35;0196 tri .11;0197 tri .11;0203 tri .17
    0204 tri .11;0209 tri .16;0210 tri .5;0260 tri .16
    0025 row .92;0026 row .8;0029 row .95;k10 row .5;k09 down .9;0096 down .9;0093 down .85;0095 down .85;0092 down .4
    0211 curl .49;0226 curl .5;0224 curl .23;0223 curl .23;0243 curl .22;0212 curl .48;0214 curl .19;0215 curl .4
    0217 curl .42;0218 curl .48;0219 curl .46;0220 curl .19;0222 curl .42;0225 curl .18;0228 curl .18;0229 curl .2
    0231 curl .18;0232 curl .42;0233 curl .42;0234 curl .38;0235 curl .18;0236 curl .48;0237 curl .19;0238 curl .4
    0239 curl .46;0242 curl .4;0245 curl .4;0246 curl .2;0247 curl .22;0248 curl .19;0249 curl .19;0250 curl .48
    0251 curl .16;0252 curl .15;0253 curl .48;0254 curl .22;0255 curl .2;0256 curl .2;0257 curl .15;0258 curl .18
    0259 curl .45;0263 curl .18;0265 curl .18;0266 curl .18;0268 curl .18;0269 curl .18
    0227 hammer .24;0213 hammer .24;0221 hammer .23;0216 hammer .45;0240 hammer .2
    0122 knee 1.33;0123 knee 1.5;0124 knee 1.35;0125 knee 1.1;0126 knee 1.3;0127 knee 2.3;0143 knee 2.2;0128 knee .75
    0129 knee .28;0130 knee .42;0131 knee .7;0132 knee .6;0133 knee 1.3;0134 knee .6;0136 knee .42;0137 knee .26
    0138 knee 1.1;0139 knee 1.05;0144 knee 1.3;0145 knee 1.4;0146 knee 1.25;0147 knee .6;0151 knee .6;0152 knee .5
    0154 knee .9;0160 knee 1.35;0161 knee 1;k12 knee .5;k14 knee .28;0114 knee .8;0115 knee .28;0121 knee .26
    0141 knee 1.1;0264 knee .15;0142 ext 1.05;0156 ext .9;0157 ext .9;0135 ext .3
    0118 hinge 1.2;0099 hinge 1.64;0100 hinge 1.55;0107 hinge .6;0101 hinge .7;0102 hinge .75;k13 hinge 1.55;0112 ext .25
    0150 hinge .7;0117 ham .75;0119 ham .85;0120 ham .35
    0282 calf 1.6;0273 calf 2.2;0279 calf 1.1;0272 calf 1;0281 calf 1.2;0280 calf 1;0278 calf 1;0276 calf .35
    0288 abs .8;0294 abs .35
    """
    static let table: [String: (kind: String, share: Double)] = {
        var out: [String: (kind: String, share: Double)] = [:]
        for p in shares.split(whereSeparator: { $0 == ";" || $0 == "\n" }) {
            let w = p.split(separator: " ")
            if w.count == 3, let x = Double(w[2]) { out[String(w[0])] = (String(w[1]), x) }
        }
        return out
    }()
    static let group = ["flat": "press", "incline": "press", "over": "press", "fly": "fly", "raise": "side", "upright": "side",
                        "shrug": "shrug", "tri": "tri", "row": "pull", "down": "pull", "curl": "arm", "hammer": "arm", "knee": "leg",
                        "ext": "leg", "hinge": "back", "ham": "back", "calf": "calf", "abs": "abs"]
    static let chain = ["press": "push", "fly": "push", "side": "push", "tri": "push", "pull": "pull", "arm": "pull", "shrug": "pull",
                        "leg": "legs", "back": "legs", "calf": "legs", "abs": "core"]
    static let trust = [0.95, 0.9, 0.7, 0.6]
    static let base = 0.55
    static let bar = 20.0
    static let loaded: Set<String> = ["barbell", "dumbbell", "cable", "machine"]
    static let help: Set<String> = ["k11"]
    static let last = "Last set: as many good reps as you can. Then set the number you did."
    static let fresh = 120

    static func e1(_ kg: Double, _ reps: Int) -> Double { kg * (1 + Double(min(reps, 30)) / 30) }

    static func step(_ kg: Double, _ equip: String) -> Double { (equip == "barbell" || equip == "machine") && kg >= 40 ? 5 : 2.5 }

    private static func floor(_ x: Double) -> Double { x.rounded(.down) }

    static func upFrom(_ kg: Double, _ equip: String) -> Double {
        let s = step(kg, equip)
        return (floor(kg / s + 1e-6) + 1) * s
    }

    static func downTo(_ kg: Double, _ equip: String) -> Double {
        let s = step(kg * 1.01, equip)
        return max(kg < s ? s : 2.5, floor(kg * 1.01 / s) * s)
    }

    static func best(_ sets: [S]) -> S {
        sets.dropFirst().reduce(sets[0]) { a, b in
            (e1(b.kg, b.reps), b.kg, b.reps) > (e1(a.kg, a.reps), a.kg, a.reps) ? b : a
        }
    }

    static func level(_ sets: [S]) -> Double {
        let b = best(sets)
        return e1(b.kg, b.reps)
    }

    private static func median(_ xs: [Double]) -> Double {
        let s = xs.sorted(), n = s.count
        return n % 2 == 1 ? s[n / 2] : (s[n / 2 - 1] + s[n / 2]) / 2
    }

    private static func through(_ sets: [S]) -> Bool {
        let at = sets.compactMap(\.at).sorted()
        guard sets.count >= 3, at.count == sets.count, sets.allSatisfy({ $0.kg == sets[0].kg && $0.reps == sets[0].reps }) else { return false }
        return at[at.count - 1] - at[0] <= 5 * Double(sets.count - 1)
    }

    private typealias Got = (f: Double, lib: String, best: S?)

    private static func tiers(_ lib: String, _ got: [Got]) -> [[Got]] {
        let kind = table[lib]!.kind
        var rows: [[Got]] = [[], [], [], []]
        for g in got {
            let k = table[g.lib]!.kind
            rows[k == kind ? 0 : group[k] == group[kind] ? 1 : chain[group[k]!] == chain[group[kind]!] ? 2 : 3].append(g)
        }
        return rows
    }

    static func clean(_ logs: [(day: Int, lib: String, sets: [S])], _ lifts: (String) -> String) -> Book {
        var by: [String: [Log]] = [:]
        for x in logs.enumerated().sorted(by: { $0.element.day != $1.element.day ? $0.element.day > $1.element.day : $0.offset < $1.offset }).map(\.element)
        where !x.sets.isEmpty && (level(x.sets) > 0 || table[x.lib] == nil || !loaded.contains(lifts(x.lib))) {
            by[x.lib, default: []].append(Log(day: x.day, sets: x.sets))
        }
        var raw: [Got] = []
        for (lib, ses) in by {
            guard let t = table[lib], let top = ses.prefix(3).map({ level($0.sets) }).max(), top > 0 else { continue }
            raw.append((top / t.share, lib, nil))
        }
        var out = Book()
        for (lib, ses) in by {
            let others = raw.filter { $0.lib != lib }
            guard let t = table[lib], others.count >= 3, others.count != raw.count else {
                out.logs[lib] = ses
                continue
            }
            let cap = 1.35 * median(others.map(\.f))
            let near = tiers(lib, others).first { !$0.isEmpty }!
            let due = min(cap, near.map(\.f).max()!) * t.share
            var keep: [Log] = []
            for s in ses {
                var how = "", sets = s.sets
                let l = level(sets)
                if l > 0 && l < 0.55 * due {
                    if through(sets) { continue }
                    if lifts(lib) == "barbell" {
                        let ways: [(String, [S])] = [("", sets), ("plates", sets.map { S(kg: $0.kg + bar, reps: $0.reps, at: $0.at) }),
                                                     ("side", sets.map { S(kg: 2 * $0.kg + bar, reps: $0.reps, at: $0.at) })]
                        let off = { (w: (String, [S])) -> Double in abs(log(level(w.1) / due)) }
                        let w = ways.dropFirst().reduce(ways[0]) { off($1) < off($0) ? $1 : $0 }
                        how = w.0
                        sets = w.1
                    }
                }
                if !how.isEmpty && keep.isEmpty { out.read[lib] = how }
                keep.append(Log(day: s.day, sets: sets))
            }
            if !keep.isEmpty { out.logs[lib] = keep }
        }
        return out
    }

    static func guess(_ lib: String, _ logs: [String: [Log]], today: Int, body: Double?) -> (level: Double, from: (lib: String, best: S)?) {
        guard let share = table[lib]?.share else { return (0, nil) }
        var got: [Got] = []
        for (k, ses) in logs {
            let near = ses.prefix(3).filter { today - $0.day <= fresh }.map(\.sets)
            guard k != lib, let t = table[k], let m = near.map({ level($0) }).max(), m > 0 else { continue }
            let b = best(near.map { best($0) })
            got.append((e1(b.kg, b.reps) / t.share, k, b))
        }
        if got.isEmpty { return (body.map { base * $0 * share } ?? 0, nil) }
        let cap = 1.35 * median(got.map(\.f))
        let rows = tiers(lib, got.map { (min($0.f, cap), $0.lib, $0.best) })
        let t = rows.firstIndex { !$0.isEmpty }!
        let row = rows[t].sorted { $0.f != $1.f ? $0.f > $1.f : $0.lib < $1.lib }
        let f = t < 2 ? row.prefix(2).map(\.f).reduce(0, +) / Double(min(2, row.count)) : median(row.map(\.f))
        let src = t < 2 ? row[0] : row.min { a, b in abs(a.f - f) != abs(b.f - f) ? abs(a.f - f) < abs(b.f - f) : a.lib < b.lib }!
        return (f * share * trust[t], (src.lib, src.best!))
    }

    static func growth(_ lib: String, _ logs: [String: [Log]], today: Int) -> Double {
        func one(_ ses: [Log]) -> Double? {
            let near = ses.filter { today - $0.day <= 70 && level($0.sets) > 0 }
            guard let a = near.first, let b = near.last, near.count >= 2, a.day - b.day >= 6 else { return nil }
            return pow(level(a.sets) / level(b.sets), 7.0 / Double(a.day - b.day)) - 1
        }
        let rest = logs.filter { table[$0.key] != nil }.compactMap { one($0.value) }
        return max(0.015, min(0.06, one(logs[lib] ?? []) ?? (rest.isEmpty ? 0.03 : median(rest))))
    }

    static func fit(_ target: Double, _ lo: Int, _ hi: Int, _ equip: String) -> (kg: Double, reps: Int) {
        let kg = downTo(target / (1 + Double(lo) / 30), equip)
        return (kg, max(lo, min(hi, Int(floor(30 * (target / kg - 1) + 0.01)) - 1)))
    }

    static func ladder(_ kg: Double, _ n: Int, _ equip: String) -> [Double] {
        let s = max(step(kg, equip), floor(kg * 0.1 / 5) * 5), lead = n < 3 ? 0 : n == 3 ? 1 : 2
        return (0..<n).map { i in
            let k = kg - Double(max(0, lead - i)) * s
            return k >= 0.7 * kg ? k : kg - s >= 0.7 * kg && i < lead ? kg - s : kg
        }
    }

    static func num(_ x: Double) -> String {
        let r = (x * 100).rounded() / 100
        return r == r.rounded() ? String(Int(r)) : String(r)
    }

    static func said(_ kg: Double, _ reps: Int, _ how: String = "") -> String {
        if kg <= 0 { return "\(reps) reps" }
        let note = how == "side" ? " (\(num((kg - bar) / 2)) a side)" : how == "plates" ? " (\(num(kg - bar)) and the bar)" : ""
        return "\(num(kg)) kg × \(reps)" + note
    }

    static func aim(_ lib: String, sets n: Int, lo: Int, hi: Int, book: Book, equip: String, today: Int, body: Double?,
                    name: (String) -> String) -> Aim {
        let logs = book.logs, ses = logs[lib] ?? []
        func give(_ how: String, _ kg: Double, _ reps: Int, _ why: String, _ up: Double = 0) -> Aim {
            Aim(how: how, up: up, why: why, sets: ladder(kg, n, equip).map { S(kg: $0, reps: $0 == kg ? reps : min(max(hi, reps), reps + 2)) })
        }
        guard let now0 = ses.first else {
            let g = guess(lib, logs, today: today, body: body)
            guard g.level > 0 else { return Aim(how: "none", sets: Array(repeating: S(kg: 0, reps: lo), count: n)) }
            let f = fit(g.level, lo, hi, equip)
            guard let from = g.from else { return give("start", f.kg, f.reps, "New: a careful start from your body weight.") }
            return give("new", f.kg, f.reps, "New: from your \(name(from.lib)), \(said(from.best.kg, from.best.reps, book.read[from.lib] ?? "")).")
        }
        if table[lib] == nil || level(now0.sets) <= 0 { return plain(lib, n, lo, hi, now0.sets) }
        let how = book.read[lib] ?? "", sets = now0.sets, b = best(sets), kg = b.kg, reps = b.reps, now = e1(kg, reps)
        let gap = today - now0.day
        if gap > 21 {
            let f = fit(now * (gap <= 42 ? 0.95 : gap <= 84 ? 0.9 : 0.85), lo, hi, equip)
            return give("back", min(f.kg, kg), f.reps, "\(gap / 7) weeks since the last time: a little lighter to start.")
        }
        if ses.count > 1, now0.day - ses[1].day <= 35 {
            let p = best(ses[1].sets), was = e1(p.kg, p.reps)
            if kg < 0.95 * p.kg && now < 0.99 * was && p.reps >= lo {
                return give("again", p.kg, max(lo, min(hi, p.reps)), "Back to \(said(p.kg, p.reps)) after a lighter one.")
            }
            if kg >= 0.95 * p.kg && now < 0.92 * was {
                let f = p.reps >= lo ? (kg: p.kg, reps: max(lo, min(hi, p.reps))) : fit(was, lo, hi, equip)
                return give("off", f.kg, f.reps, "Last time was an off day. Back to \(said(f.kg, f.reps)).")
            }
        }
        if reps < lo {
            let f = fit(now, lo, hi, equip)
            if reps >= max(5, lo - 2) && f.kg < 0.88 * kg {
                return give("rep", kg, reps + 1, "Last time \(said(kg, reps, how)). Aim for \(reps + 1).")
            }
            let k = min(f.kg, kg)
            return give("fit", k, f.reps, "\(said(kg, reps, how)) last time: \(num(k)) kg fits \(lo) to \(hi) reps.")
        }
        if reps <= hi, ses.count > 2, now0.day - ses[2].day <= 42, kg >= 0.95 * best(ses[1].sets).kg,
           best(ses[1].sets).kg >= 0.95 * best(ses[2].sets).kg, max(now, level(ses[1].sets)) <= 1.005 * level(ses[2].sets) {
            return give("stall", downTo(kg * 0.92, equip), hi, "No gain in three workouts: a lighter one, then past it.")
        }
        let top = sets.filter { $0.kg == kg }.map(\.reps), low = top.min() ?? reps
        if low < hi && reps < hi + 3 {
            let r = max(lo, low + 1)
            return give("rep", kg, r, "Last time \(said(kg, low, how)). Aim for \(r).")
        }
        var ready = max(0.025, min(0.07, growth(lib, logs, today: today) * max(0.5, min(2, Double(gap) / 7))))
        if top.count > 1 { ready = 0.07 }
        let goal = now * (1 + ready), one = upFrom(kg, equip)
        let k = max(one, min(downTo(goal / (1 + Double(lo) / 30), equip), downTo(kg * (reps < hi + 3 ? 1.14 : 1.3), equip)))
        let r = Int(floor(30 * (goal / k - 1) + 0.01))
        let up = "Up \(num(k - kg)) kg: you did \(said(kg, reps, how)) last time."
        if r >= max(6, lo - 2) { return give("up", k, min(hi, r <= lo ? r : max(lo, r - 1)), up, k - kg) }
        if reps >= hi + 5 { return give("up", k, lo, up, k - kg) }
        return give("wait", kg, low + 1, "\(num(one)) kg is a big step from here: first \(low + 1) reps.")
    }

    private static func plain(_ lib: String, _ n: Int, _ lo: Int, _ hi: Int, _ sets: [S]) -> Aim {
        let out = (0..<n).map { sets[min($0, sets.count - 1)] }
        let low = out.map(\.reps).min() ?? lo, kg = out.map(\.kg).max() ?? 0, was = "Last time \(said(kg, low))."
        if kg > 0 && low >= hi {
            let less = help.contains(lib), k = less ? max(0, kg - 5) : kg + 2.5
            return Aim(how: "up", up: less ? 0 : 2.5, why: was + (less ? " \(num(kg - k)) kg less help now." : " Up 2.5 kg."),
                       sets: Array(repeating: S(kg: k, reps: lo), count: n))
        }
        return Aim(how: "body", why: was + " One more rep on each set.",
                   sets: out.map { S(kg: $0.kg, reps: kg <= 0 ? $0.reps + 1 : min(hi, $0.reps + 1)) })
    }

    static func after(_ did: S, meant: Int, _ left: [S], lo: Int, _ equip: String) -> [S] {
        guard did.kg > 0 else { return left }
        let now = e1(did.kg, did.reps)
        return left.map { x in
            var k = x.kg, r = x.reps
            if k > 0 && did.reps <= meant - 2 && e1(k, r) > now * 1.02 {
                k = min(k, downTo(now * 1.02 / (1 + Double(min(r, lo)) / 30), equip))
                r = max(min(r, lo), min(r, Int(floor(30 * (now * 1.02 / k - 1) + 0.01))))
            } else if k > 0 && did.reps >= meant + 3 && e1(upFrom(k, equip), r) <= now {
                k = upFrom(k, equip)
            }
            return S(kg: k, reps: r)
        }
    }

    static func climb(_ kg: Double, _ n: Int, reps: Int, _ equip: String, top: Double) -> [Double] {
        var k = kg
        return (0..<max(0, n)).map { _ in
            let up = upFrom(k, equip)
            if kg > 0 && (top <= 0 || e1(up, reps) <= top * 1.07) { k = up }
            return k
        }
    }

    static func warm(_ kg: Double, _ equip: String) -> [S] {
        guard kg >= 30 else { return [] }
        let half = downTo(kg * 0.5, equip)
        return [S(kg: equip == "barbell" ? max(bar, half) : half, reps: 8), S(kg: downTo(kg * 0.75, equip), reps: 4)]
    }
}
