"""Makes gym_cases.json: made-up gym logs and what Moo's gymload.py answers to each (0.96). Run it when the rule changes:
  python tools/parity/gym_cases.py C:\\AI\\assistant-routine"""
import json
import random
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, sys.argv[1])
import gymload as G  # noqa: E402

rnd = random.Random(94)
rows = json.loads((HERE.parent.parent / "App/web/ios/gym_library.json").read_text(encoding="utf-8"))
EQ = {r["id"]: r.get("equip") or "" for r in rows}
PLAN = ["0122", "0042", "0025", "k01", "0211", "0198", "0118", "k09", "0080", "0127", "0018", "0227", "k03", "0055", "0099", "k05"]
OWN = ["0087", "0054", "0077", "k11", "0158"]
num = lambda x: "{:g}".format(round(x, 2))
show = lambda sets: " ".join("{}x{}".format(num(k), r) for k, r in sets)


def log(true, lib, day, t):
    """A workout of a lifter whose bench press would be `true` for one rep: often a climb, sometimes a bad day."""
    n = rnd.choice((1, 2, 3, 3, 4))
    if lib not in G.TABLE:
        kg = 30 if lib == "k11" else rnd.choice((0, 0, 10))
        return [(kg, rnd.randint(5, 14), t + i * 100) for i in range(n)]
    m = true * G.TABLE[lib][1] * rnd.choice((1, 1, 1, 1, 0.9, 1.1, 0.8))
    top = G.down_to(m / (1 + rnd.randint(4, 12) / 30), EQ[lib])
    way = rnd.random()
    if way < 0.08 and EQ[lib] == "barbell":
        top = max(2.5, (top - 20) / 2)                            # one side of the bar
    elif way < 0.14:
        return [(2.5, 12, t + i) for i in range(3)]               # ticked through
    elif way < 0.17:
        return [(0, 10, t + i * 90) for i in range(n)]            # no weight put in
    out = []
    for i in range(n):
        kg = max(2.5, top - (n - 1 - i) * G.step(top, EQ[lib])) if rnd.random() < 0.8 else top
        out.append((kg, max(1, min(25, int(30 * (m / kg - 1)) - rnd.randint(0, 2))) if kg < m else rnd.randint(1, 3), t + i * 120 if way < 0.9 else -1))
    return out


aims = []
for k in range(160):
    true = rnd.uniform(45, 130)
    libs = rnd.sample(PLAN, rnd.randint(0, 10)) + rnd.sample(OWN, rnd.randint(0, 2))
    logs = []
    for lib in libs:
        day = 1000 - rnd.choice((2, 3, 5, 7, 7, 12, 30, 60, 100))
        for _ in range(rnd.randint(1, 4)):
            logs.append([day, libs.index(lib)] + [x for s in log(true, lib, day, day * 86400) for x in s])
            day -= rnd.choice((4, 7, 7, 8, 14, 30))
            true *= 0.985
    raw = [(r[0], libs[r[1]], [(r[i], r[i + 1], None if r[i + 2] < 0 else r[i + 2]) for i in range(2, len(r), 3)]) for r in logs]
    book, read = G.clean(raw, EQ)
    ask = []
    for lib in rnd.sample(PLAN, 5) + libs[:4] + rnd.sample(OWN, 1) + [rnd.choice(list(G.TABLE))]:
        n, (lo, hi), body = rnd.choice((1, 2, 3, 3, 4, 5)), rnd.choice(((8, 10), (8, 12), (10, 12), (12, 15), (4, 5), (12, 12))), rnd.choice((None, 70.0))
        a = G.aim(lib, n, lo, hi, book, EQ, 1000, body, {}, read)
        ask.append({"lib": lib, "n": n, "lo": lo, "hi": hi, "body": body,
                    "want": "{} {} {} | {}".format(a["how"], num(a["up"]), show(a["sets"]), a["why"])})
    aims.append({"name": "log {}".format(k), "logs": logs, "libs": libs, "equip": {x: EQ[x] for x in set(libs) | {q["lib"] for q in ask}}, "ask": ask})
small = []
for _ in range(200):
    e, kg, r, lo = rnd.choice(("barbell", "dumbbell", "cable")), rnd.randint(1, 40) * 2.5, rnd.randint(3, 18), rnd.choice((8, 10, 12))
    left = [(kg + rnd.choice((0, 0, 2.5, 5)), lo + rnd.randint(0, 3)) for _ in range(rnd.randint(0, 3))]
    meant = lo + rnd.randint(0, 2)
    small.append({"what": "after", "a": [kg, r, meant, lo] + [x for s in left for x in s], "equip": e, "want": show(G.after((kg, r, meant), left, lo, e))})
    n, top = rnd.randint(0, 4), rnd.choice((0, G.e1(kg + 2.5, r), G.e1(kg, r)))
    small.append({"what": "climb", "a": [kg, n, r, top], "equip": e, "want": " ".join(num(x) for x in G.climb(kg, n, r, e, top))})
    small.append({"what": "warm", "a": [kg], "equip": e, "want": show(G.warm(kg, e))})
(HERE / "gym_cases.json").write_text(json.dumps({"aims": aims, "small": small}, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8", newline="\n")
hows = {}
for c in aims:
    for q in c["ask"]:
        hows[q["want"].split()[0]] = hows.get(q["want"].split()[0], 0) + 1
print(sum(hows.values()) + len(small), "cases", hows)
