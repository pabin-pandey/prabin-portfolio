import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { FanChart } from '@/components/FanChart';
import { pageMeta } from '@/lib/seo';
import { projectBySlug } from '@/content/projects';
import { degrees } from '@/content/education';

export const metadata: Metadata = pageMeta({
  title: 'Investment Research & Financial Analysis',
  description:
    'Prabin Pandey’s investment research and financial analysis capabilities — financial modeling, DCF and equity valuation, corporate finance, portfolio and risk analysis, capital markets and quantitative finance — each linked to the work that demonstrates it.',
  path: '/research',
});

const capabilities: { title: string; text: string; evidence: string[] }[] = [
  {
    title: 'Financial modeling',
    text: 'Integrated three-statement models with debt schedules, cash sweeps and scenario toggles that stay balanced under stress.',
    evidence: ['pe-debt-covenant-model', 'lbo-sources-uses', 'pe-exit-analysis'],
  },
  {
    title: 'Discounted cash flow valuation',
    text: 'FCFF projections driven by segment economics, CAPM-based WACC, terminal value discipline and sensitivity tables.',
    evidence: ['amazon-valuation-model', 'intangible-asset-valuation'],
  },
  {
    title: 'Equity valuation & research',
    text: 'Normalizing reported earnings, bridging enterprise value to equity value, and triangulating intrinsic and market-multiple value.',
    evidence: ['benefits-management-valuation', 'family-markets-valuation', 'amazon-valuation-model'],
  },
  {
    title: 'Corporate finance',
    text: 'Capital structure, leveraged recapitalizations, cost of capital and purchase accounting for acquisitions.',
    evidence: ['pe-debt-covenant-model', 'lbo-sources-uses', 'intangible-asset-valuation'],
  },
  {
    title: 'Portfolio analysis',
    text: 'Return, volatility and correlation analysis; risk-adjusted performance ratios; factor exposures and attribution.',
    evidence: ['sp100-equity-analytics', 'portfolio-performance-factor-exposures', 'genai-finance-system'],
  },
  {
    title: 'Capital markets',
    text: 'Sponsor returns and exit timing, leveraged buyout financing, and how the options market prices volatility.',
    evidence: ['pe-exit-analysis', 'lbo-sources-uses', 'volatility-smile-analysis'],
  },
  {
    title: 'Quantitative finance',
    text: 'Black-Scholes and Greeks, binomial and Monte Carlo pricing, implied volatility calibration and term-structure modeling.',
    evidence: ['crr-binomial-tree-pricing', 'black-scholes-greeks-implied-vol', 'monte-carlo-gbm-simulation'],
  },
  {
    title: 'Risk analysis',
    text: 'Covenant headroom, leverage sensitivity, systematic versus idiosyncratic risk and volatility skew.',
    evidence: ['pe-debt-covenant-model', 'capm-beta-regression', 'volatility-smile-analysis'],
  },
  {
    title: 'Time-series & econometrics',
    text: 'Stationarity testing, ARMA identification, diagnostics and forecasting with honest confidence intervals.',
    evidence: ['time-series-ar-forecasting', 'capm-beta-regression'],
  },
];

const principles = [
  ['Start from the source', 'Filings, audited statements and raw data first; narratives and summaries second.'],
  ['Separate mechanics from judgment', 'Formula logic can be tested; growth, margins and multiples have to be argued.'],
  ['Validate against a benchmark', 'Every numerical method is checked against a closed form, a manual calculation or an independent source.'],
  ['State the limitations', 'A model is only as useful as a reader’s understanding of what it leaves out.'],
];

export default function ResearchPage() {
  const temple = degrees[0];
  return (
    <>
      <PageHead
        crumbs={[{ name: 'Research', path: '/research' }]}
        eyebrow="Investment research & financial analysis"
        title="How I analyze companies, capital and risk"
        lede="The analytical toolkit I bring to investment work, with each capability linked to a model or study you can open and inspect."
      />

      <section className="section" aria-labelledby="cap-title">
        <div className="container">
          <div className="section-head">
            <h2 id="cap-title">Capabilities and evidence</h2>
            <p>Claims here are limited to work I have done and can show.</p>
          </div>
          <div className="capabilities">
            {capabilities.map((c) => (
              <div className="capability" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <ul aria-label={`Evidence for ${c.title}`}>
                  {c.evidence.map((slug) => {
                    const p = projectBySlug(slug)!;
                    return (
                      <li key={slug}>
                        <Link href={`/projects/${slug}`}>{p.title}</Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="val-title">
        <div className="container split">
          <div>
            <p className="eyebrow">Method</p>
            <h2 id="val-title">Validation before conclusions</h2>
            <p style={{ color: 'var(--ink-2)' }}>
              The chart re-runs my Monte Carlo pricing study with the original seed and parameters. A coarse simulation
              prices the Ford call at $0.0501; refining the grid moves the estimate to $0.0586 against a Black-Scholes value
              of $0.0570, cutting the error from $0.0069 to $0.0016.
            </p>
            <p>
              <Link className="text-link" href="/projects/crr-binomial-tree-pricing">
                Read the case study <span className="arrow">→</span>
              </Link>
            </p>
          </div>
          <FanChart />
        </div>
      </section>

      <section className="section" aria-labelledby="prin-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Principles</p>
            <h2 id="prin-title">How I approach a research question</h2>
          </div>
          <div className="pillars">
            {principles.map(([t, d], i) => (
              <div className="pillar" key={t}>
                <span className="pillar__num">0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="exp-title">
        <div className="container split">
          <div>
            <p className="eyebrow">Research experience</p>
            <h2 id="exp-title">Beyond the models</h2>
          </div>
          <div>
            <article className="resume-item">
              <div className="resume-item__head">
                <h3>CFA Institute Research Challenge — Amazon</h3>
                <span className="mono">Sep – Oct 2024</span>
              </div>
              <ul>
                <li>
                  Modeled Amazon’s five-year financials using Python, Bloomberg and Capital IQ; built DCF, comparable-company
                  and real-options valuation frameworks to project free cash flow and intrinsic value.
                </li>
                <li>
                  Ran ESG, SWOT, Porter’s Five Forces, DuPont and risk-matrix analyses for an equity research report on
                  competitive strategy, risk exposure and profitability drivers.
                </li>
              </ul>
            </article>
            <article className="resume-item">
              <div className="resume-item__head">
                <h3>Graduate coursework</h3>
                <span className="mono">Temple University, Fox</span>
              </div>
              <p>{temple.coursework!.join(' · ')}</p>
            </article>
            <article className="resume-item">
              <div className="resume-item__head">
                <h3>Writing</h3>
              </div>
              <p>
                <Link href="/blog/when-the-output-looks-right-but-isnt">When the Output Looks Right but Isn’t</Link> — on
                model risk when AI tools enter financial analysis.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
