"""Regenerates content/data/gbm-fan.json from the Monte Carlo model in
/public/notebooks/project-3.ipynb (Ford: S0=$5, sigma=10%, r=1%, 250 steps,
1,000 trials, seed 5615). Run: python3 scripts/build_gbm_fan.py"""
import json, random, math, statistics, pathlib
random.seed(5615)
S0, sigma, r, steps, trials = 5.0, 0.10, 0.01, 250, 1000
u = math.exp(sigma * math.sqrt(1.0 / steps)); d = 1.0 / u
p = (math.exp(r / steps) - d) / (u - d)
sims = []
for _ in range(trials):
    path = [S0]
    for _ in range(steps):
        path.append(path[-1] * (u if random.random() < p else d))
    sims.append(path)
def pct(xs, q):
    xs = sorted(xs); k = (len(xs) - 1) * q; f = math.floor(k); c = min(f + 1, len(xs) - 1)
    return xs[f] + (xs[c] - xs[f]) * (k - f)
days = list(range(0, steps + 1, 5)) + ([steps] if steps % 5 else [])
rows = []
for t in days:
    col = [s[t] for s in sims]
    rows.append({"day": t, "p05": round(pct(col, .05), 4), "p25": round(pct(col, .25), 4), "p50": round(pct(col, .5), 4),
                 "p75": round(pct(col, .75), 4), "p95": round(pct(col, .95), 4), "mean": round(statistics.fmean(col), 4)})
samples = [[round(s[t], 4) for t in days] for s in sims[:6]]
terminal = [s[-1] for s in sims]
call = statistics.fmean(max(x - 5.5, 0) for x in terminal) / (1 + r)
out = {"params": {"S0": S0, "sigma": sigma, "r": r, "steps": steps, "trials": trials, "seed": 5615},
       "rows": rows, "samples": samples,
       "summary": {"terminalMean": round(statistics.fmean(terminal), 4), "terminalP05": round(pct(terminal, .05), 4),
                   "terminalP95": round(pct(terminal, .95), 4), "avgReturnPct": round((statistics.fmean(terminal) / S0 - 1) * 100, 2),
                   "callK550": round(call, 4)}}
pathlib.Path(__file__).resolve().parents[1].joinpath("content/data/gbm-fan.json").write_text(json.dumps(out))
print(out["summary"])
