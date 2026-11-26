'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import data from '@/content/data/gbm-fan.json';

type Row = { day: number; p05: number; p25: number; p50: number; p75: number; p95: number; mean: number };

const W = 640;
const H = 300;
const M = { t: 12, r: 12, b: 30, l: 44 };
const STRIKE = 5.5;

/**
 * Percentile fan of 1,000 simulated price paths (Ford, σ = 10%, r = 1%),
 * regenerated from the original notebook with the same seed.
 */
export function FanChart({ compact = false }: { compact?: boolean }) {
  const rows = data.rows as Row[];
  const samples = data.samples as number[][];
  const [hover, setHover] = useState<number | null>(null);
  const plotRef = useRef<HTMLDivElement>(null);

  const { x, y, yTicks, xTicks } = useMemo(() => {
    const all = rows.flatMap((r) => [r.p05, r.p95]).concat(samples.flat(), [STRIKE]);
    const lo = Math.floor(Math.min(...all) * 2) / 2;
    const hi = Math.ceil(Math.max(...all) * 2) / 2;
    const maxDay = rows[rows.length - 1].day;
    const x = (d: number) => M.l + (d / maxDay) * (W - M.l - M.r);
    const y = (v: number) => M.t + (1 - (v - lo) / (hi - lo)) * (H - M.t - M.b);
    const yTicks: number[] = [];
    for (let v = lo; v <= hi + 1e-9; v += 0.5) yTicks.push(+v.toFixed(2));
    return { x, y, yTicks, xTicks: [0, 50, 100, 150, 200, 250] };
  }, [rows, samples]);

  const area = (lo: keyof Row, hi: keyof Row) =>
    rows.map((r, i) => `${i ? 'L' : 'M'}${x(r.day).toFixed(1)},${y(r[hi]).toFixed(1)}`).join('') +
    rows
      .slice()
      .reverse()
      .map((r) => `L${x(r.day).toFixed(1)},${y(r[lo]).toFixed(1)}`)
      .join('') +
    'Z';
  const line = (vals: number[]) => vals.map((v, i) => `${i ? 'L' : 'M'}${x(rows[i].day).toFixed(1)},${y(v).toFixed(1)}`).join('');

  const onMove = useCallback(
    (clientX: number) => {
      const el = plotRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = ((clientX - rect.left) / rect.width) * W;
      let best = 0;
      let dist = Infinity;
      rows.forEach((r, i) => {
        const d = Math.abs(x(r.day) - px);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      setHover(best);
    },
    [rows, x],
  );

  const h = hover !== null ? rows[hover] : null;
  const s = data.summary;

  return (
    <figure className="chart" aria-labelledby="fan-title" aria-describedby="fan-desc">
      <div className="chart__head">
        <div>
          <p className="chart__title" id="fan-title">
            1,000 simulated one-year price paths
          </p>
          <p className="chart__sub">Ford (F) · S₀ $5.00 · σ 10% · r 1% · 250 trading days · binomial (CRR) steps</p>
        </div>
        <ul className="chart__legend" aria-label="Legend">
          <li>
            <span className="swatch" style={{ background: 'var(--chart-band-outer)' }} aria-hidden="true" />
            5th–95th pct.
          </li>
          <li>
            <span className="swatch" style={{ background: 'var(--chart-band-inner)' }} aria-hidden="true" />
            25th–75th pct.
          </li>
          <li>
            <span className="swatch swatch--line" style={{ background: 'var(--chart-1)' }} aria-hidden="true" />
            Median
          </li>
          {!compact && (
            <li>
              <span className="swatch swatch--line" style={{ background: 'var(--chart-sample)' }} aria-hidden="true" />
              Sample paths
            </li>
          )}
        </ul>
      </div>

      <div
        className="chart__plot"
        ref={plotRef}
        onPointerMove={(e) => onMove(e.clientX)}
        onPointerDown={(e) => onMove(e.clientX)}
        onPointerLeave={() => setHover(null)}
      >
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Fan chart of simulated stock price percentiles over 250 trading days">
          <g className="grid">
            {yTicks.map((t) => (
              <line key={t} x1={M.l} x2={W - M.r} y1={y(t)} y2={y(t)} />
            ))}
          </g>
          <path d={area('p05', 'p95')} fill="var(--chart-band-outer)" />
          <path d={area('p25', 'p75')} fill="var(--chart-band-inner)" />
          {!compact &&
            samples.map((p, i) => (
              <path key={i} d={line(p)} fill="none" stroke="var(--chart-sample)" strokeWidth={1} strokeOpacity={0.75} />
            ))}
          <path d={line(rows.map((r) => r.p50))} fill="none" stroke="var(--chart-1)" strokeWidth={2} strokeLinejoin="round" />
          <line
            x1={M.l}
            x2={W - M.r}
            y1={y(STRIKE)}
            y2={y(STRIKE)}
            stroke="var(--ink-2)"
            strokeWidth={1}
            strokeDasharray="4 4"
          />
          <text x={W - M.r - 4} y={y(STRIKE) - 6} textAnchor="end" fontSize="11" fill="var(--ink-2)" fontFamily="var(--font-mono)">
            Call strike $5.50
          </text>
          <g className="axis">
            {yTicks.map((t) => (
              <text key={t} x={M.l - 8} y={y(t) + 4} textAnchor="end">
                ${t.toFixed(2)}
              </text>
            ))}
            {xTicks.map((t) => (
              <text key={t} x={x(t)} y={H - 8} textAnchor="middle">
                {t === 0 ? 'Day 0' : t}
              </text>
            ))}
          </g>
          <line className="baseline" x1={M.l} x2={W - M.r} y1={H - M.b} y2={H - M.b} />
          {h && (
            <g aria-hidden="true">
              <line x1={x(h.day)} x2={x(h.day)} y1={M.t} y2={H - M.b} stroke="var(--ink)" strokeWidth={1} />
              <circle cx={x(h.day)} cy={y(h.p50)} r={4} fill="var(--chart-1)" stroke="var(--surface)" strokeWidth={2} />
            </g>
          )}
        </svg>
        {h && (
          <div
            className="chart__tooltip"
            style={{ left: `${Math.min(Math.max((x(h.day) / W) * 100, 18), 82)}%` }}
            role="status"
          >
            Day {h.day} · median ${h.p50.toFixed(2)}
            <br />
            90% range ${h.p05.toFixed(2)}–${h.p95.toFixed(2)}
          </div>
        )}
      </div>

      <p className="chart__foot" id="fan-desc">
        After one year the median path ends near the start, while 90% of outcomes fall between ${s.terminalP05.toFixed(2)} and $
        {s.terminalP95.toFixed(2)}. Averaging the call payoff above the $5.50 strike and discounting gives ${s.callK550.toFixed(4)}{' '}
        — the coarse-grid estimate later refined toward the $0.0570 Black-Scholes value.
      </p>
      {!compact && (
        <details>
          <summary>Show data table</summary>
          <div className="table-scroll">
            <table className="data-table num" style={{ marginTop: '0.75rem' }}>
              <caption>Simulated price percentiles by trading day (every 25 days)</caption>
              <thead>
                <tr>
                  <th scope="col">Day</th>
                  <th scope="col">5th</th>
                  <th scope="col">25th</th>
                  <th scope="col">Median</th>
                  <th scope="col">75th</th>
                  <th scope="col">95th</th>
                </tr>
              </thead>
              <tbody>
                {rows
                  .filter((r) => r.day % 25 === 0)
                  .map((r) => (
                    <tr key={r.day}>
                      <th scope="row">{r.day}</th>
                      <td>${r.p05.toFixed(2)}</td>
                      <td>${r.p25.toFixed(2)}</td>
                      <td>${r.p50.toFixed(2)}</td>
                      <td>${r.p75.toFixed(2)}</td>
                      <td>${r.p95.toFixed(2)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </figure>
  );
}
