"""
Cross-check: the browser engine (static/engine.js) must give the same results
as the Python engine on thousands of random charge calculations.

Run:  python tests/cross_check.py        (needs Node.js installed)
"""
import json
import os
import random
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)

from engine import calculate, suggest, InputError            # noqa: E402
from engine.library import ALL_ADDITIONS, BASE_METALS, PRESETS  # noqa: E402

rng = random.Random(2026)


def py_handle(path, body):
    try:
        if path == "/api/calculate":
            return calculate(body)
        base = body.get("base") or {}
        return suggest(base.get("element"), body.get("target") or {}, ALL_ADDITIONS,
                       base_payload=base, extra={"recovery": body.get("recovery") or {}})
    except InputError as exc:
        return {"ok": False, "error_type": "input", "message": str(exc)}


def rnd_pct(lo, hi):
    return round(rng.uniform(lo, hi), rng.choice([1, 2, 3, 4]))


def make_case():
    bm = rng.choice(BASE_METALS)
    base_el = bm["element"]
    base = {"element": base_el, "purity": rng.choice(bm["purities"] + [rnd_pct(99, 100)])}
    if rng.random() < 0.3:
        room = 100 - base["purity"]
        base["impurities"] = {rng.choice(["Fe", "Si", "Cu", "Pb", "Ni"]): round(rng.uniform(0, room * 0.9), 4)}
        base["impurities"].pop(base_el, None)
    pool = [a for a in ALL_ADDITIONS if a["balance"] != base_el or a["composition"]]
    supplied = sorted({e for a in pool for e in list(a["composition"]) + [a["balance"]]} - {base_el, "Others"})
    if rng.random() < 0.2:
        p = rng.choice(PRESETS)
        base["element"] = p["base"]
        base_el = p["base"]
        target = dict(p["target"])
    else:
        target = {e: rnd_pct(0.01, 12) for e in rng.sample(supplied, rng.randint(1, 4))}
        target.pop(base_el, None)
        if not target:
            target = {"Si": 7.0}
    if rng.random() < 0.35:
        return "/api/suggest", {"base": base, "target": target,
                                "recovery": {e: rnd_pct(80, 100) for e in target if rng.random() < 0.3}}
    adds = []
    for e in target:
        opts = [a for a in pool if (e in a["composition"] or a["balance"] == e)]
        if opts and rng.random() < 0.95:
            adds.append(rng.choice(opts))
    for _ in range(rng.randint(0, 2)):
        adds.append(rng.choice(pool))
    seen, uniq = set(), []
    for a in adds:
        if a["id"] not in seen:
            seen.add(a["id"])
            a = json.loads(json.dumps(a))
            if rng.random() < 0.15:
                a["mode"], a["fixed_pct"] = "fixed", rnd_pct(0.01, 3)
            if rng.random() < 0.1 and a["composition"]:
                k = next(iter(a["composition"]))
                a["composition"][k] = round(a["composition"][k] * rng.uniform(0.9, 1.05), 3)
            uniq.append(a)
    body = {"base": base, "target": target, "additions": uniq,
            "casting_weight_g": rng.choice([1000, 500, 2500, 3000, 1234.5, rnd_pct(10, 50000)]),
            "allowance_pct": rng.choice([0, 0, 5, 10, 12.5]),
            "precision": rng.choice([1, 0.1, 0.01, 0.01, 0.001])}
    if rng.random() < 0.3:
        body["recovery"] = {e: rnd_pct(70, 100) for e in target if rng.random() < 0.6}
    if rng.random() < 0.04:   # invalid inputs on purpose
        bad = rng.choice(["purity", "target", "weight", "prec"])
        if bad == "purity":
            body["base"]["purity"] = rng.choice([101, 0, -5, "abc", None])
        elif bad == "target":
            body["target"] = {"Si": 60, "Cu": 45}
        elif bad == "weight":
            body["casting_weight_g"] = rng.choice([0, -1, None])
        else:
            body["precision"] = 0.05
    return "/api/calculate", body


FIXED = [  # hand-made edge cases
    ("/api/calculate", {"base": {"element": "Al", "purity": 99.7}, "target": {"Mn": 15},
                        "additions": [next(a for a in ALL_ADDITIONS if a["id"] == "al-10mn")]}),
    ("/api/calculate", {"base": {"element": "Al", "purity": 99.7}, "target": {"Si": 7, "Mg": 0.35},
                        "additions": [next(a for a in ALL_ADDITIONS if a["id"] == "al-50si")]}),
    ("/api/calculate", {"base": {"element": "Al", "purity": 99.5, "impurities": {"Fe": 0.3}}, "target": {"Fe": 0.1},
                        "additions": [next(a for a in ALL_ADDITIONS if a["id"] == "al-10fe")]}),
    ("/api/calculate", {"base": {"element": "Al", "purity": 99.99}, "target": {"Ti": 0.15},
                        "additions": [next(a for a in ALL_ADDITIONS if a["id"] == "al-10ti"),
                                      next(a for a in ALL_ADDITIONS if a["id"] == "al-5ti")]}),
    ("/api/calculate", {"base": {"element": "Al", "purity": "99.7"}, "target": {"cu": "4.4"},
                        "additions": [next(a for a in ALL_ADDITIONS if a["id"] == "al-50cu")], "precision": 1}),
]


def compare(a, b, path="$"):
    if isinstance(a, bool) or isinstance(b, bool):
        return [] if a == b else [f"{path}: {a!r} != {b!r}"]
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        if a == b or abs(a - b) <= 1e-9 * max(1.0, abs(a), abs(b)):
            return []
        return [f"{path}: {a!r} != {b!r}"]
    if isinstance(a, dict) and isinstance(b, dict):
        if list(a) != list(b):
            return [f"{path}: keys {list(a)} != {list(b)}"]
        out = []
        for k in a:
            out += compare(a[k], b[k], f"{path}.{k}")
        return out
    if isinstance(a, list) and isinstance(b, list):
        if len(a) != len(b):
            return [f"{path}: length {len(a)} != {len(b)}"]
        out = []
        for i, (x, y) in enumerate(zip(a, b)):
            out += compare(x, y, f"{path}[{i}]")
        return out
    return [] if a == b else [f"{path}: {a!r} != {b!r}"]


def main(n=3000):
    cases = FIXED + [make_case() for _ in range(n)]
    expected = [py_handle(p, json.loads(json.dumps(b))) for p, b in cases]
    with tempfile.TemporaryDirectory() as d:
        inp = os.path.join(d, "cases.json")
        with open(inp, "w") as f:
            json.dump([{"path": p, "body": b} for p, b in cases], f)
        js = ("global.localStorage={getItem(){return null},setItem(){}};"
              f"require({json.dumps(os.path.join(ROOT, 'static', 'engine.js'))});"
              f"const cases=require({json.dumps(inp)});"
              "process.stdout.write(JSON.stringify(cases.map(c=>globalThis.CastEngine.handle(c.path,c.body))));")
        out = subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True).stdout
    got = json.loads(out)
    fails, kinds = 0, {"ok": 0, "error": 0, "suggest": 0}
    for (p, b), e, g in zip(cases, expected, got):
        kinds["suggest" if p == "/api/suggest" else ("ok" if e.get("ok") else "error")] += 1
        diff = compare(json.loads(json.dumps(e)), g)
        if diff:
            fails += 1
            if fails <= 5:
                print("MISMATCH", p, json.dumps(b)[:300], diff[:5], sep="\n  ")
    print(f"{len(cases)} cases ({kinds['ok']} charges, {kinds['error']} error cases, {kinds['suggest']} suggestions): "
          f"{len(cases) - fails} identical, {fails} different")
    return fails


if __name__ == "__main__":
    sys.exit(1 if main() else 0)
