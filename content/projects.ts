/**
 * Project catalog and case studies.
 *
 * Content was carried over from the previous version of prabinpandey.com and
 * checked against the original notebooks where they exist. Figures marked in
 * comments as “verified” were confirmed in /public/notebooks; others are as
 * published on the previous site and should be re-checked against the source
 * model before being changed.
 */

export type CategoryId = 'valuation' | 'private-equity' | 'derivatives' | 'portfolio' | 'data';

export const categories: { id: CategoryId; label: string; blurb: string }[] = [
  {
    id: 'valuation',
    label: 'Valuation & Corporate Finance',
    blurb: 'Intrinsic and relative valuation, financial statement analysis and M&A accounting.',
  },
  {
    id: 'private-equity',
    label: 'Private Equity & Leveraged Finance',
    blurb: 'Transaction structuring, covenant analysis and sponsor return modeling.',
  },
  {
    id: 'derivatives',
    label: 'Derivatives & Quantitative Finance',
    blurb: 'Option pricing, simulation, calibration and numerical methods.',
  },
  {
    id: 'portfolio',
    label: 'Portfolio & Risk Analytics',
    blurb: 'Return, correlation, factor and time-series analysis across equity universes.',
  },
  {
    id: 'data',
    label: 'Data, BI & Research Systems',
    blurb: 'Dashboards and analytics systems that make financial data usable.',
  },
];

export type ProjectLink = { label: string; href: string; kind: 'model' | 'code' | 'notebook' | 'dashboard' | 'app' };

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: CategoryId;
  /** Where the work was done, stated honestly. */
  context?: string;
  year?: string;
  featured?: boolean;
  summary: string;
  tools: string[];
  metrics: { label: string; value: string }[];
  objective: string;
  problem: string;
  methodology: string;
  data: string;
  analysis: string;
  results: string;
  limitations: string;
  findings: string;
  links: ProjectLink[];
  code?: { language: string; caption: string; source: string };
  image?: { src: string; alt: string; width: number; height: number };
  embed?: { src: string; title: string };
  /** Old URLs that should permanently redirect here. */
  legacyPaths?: string[];
};

const GH = 'https://github.com/pabin-pandey';
const COURSEWORK = 'Graduate coursework · MS Financial Analysis, Temple University';
const FIN5637 = 'Graduate coursework (FIN 5637) · MS Financial Analysis, Temple University';

export const projects: Project[] = [
  // ───────────────────────────── Private equity ─────────────────────────────
  {
    slug: 'pe-debt-covenant-model',
    title: 'Private Equity Transaction & Debt Covenant Model',
    subtitle: 'Pharma Brands Inc. — leveraged recapitalization funding a $1B special dividend',
    category: 'private-equity',
    year: '2025',
    featured: true,
    summary:
      'An integrated three-statement model testing whether a pharmaceutical brands company can fund a $1B special dividend with new term loan and revolver debt while staying inside tightening leverage and coverage covenants for five years.',
    tools: ['Excel', 'Three-statement modeling', 'Debt schedules', 'Sensitivity analysis'],
    metrics: [
      { label: 'Special dividend', value: '$1B' },
      { label: 'Revenue base', value: '$3.25B' },
      { label: 'Covenant tests passed', value: '5 of 5 years' },
      { label: 'Revolver balance', value: '$763M → $0' },
    ],
    objective:
      'Determine whether a leveraged recapitalization is financeable within the lenders’ covenant package, and how much cushion the company retains each year.',
    problem:
      'Pharma Brands Inc. is evaluating a $1B special dividend funded with a term loan and revolver. The board needs to know whether projected cash flow can service the new debt while complying with covenants that tighten over a five-year horizon.',
    methodology:
      'Built a fully linked six-sheet model — transaction summary, income statement, balance sheet, cash flow statement, debt schedule (term loan and revolver with an automatic cash sweep), and retained earnings / fixed-asset schedules. Revenue and margin assumptions flow through every statement, and excess cash flow drives debt paydown.',
    data:
      'Case-based operating assumptions: revenue growth stepping from 5% to 4%, EBITDA margin improving from 11.0% to 13.0%, and simplified DSO / DIO / DPO working-capital ratios. Covenants: Total Debt / EBITDA maximum stepping from 3.0x to 1.5x; EBIT / Interest minimum stepping from 6.0x to 12.0x.',
    analysis:
      'Both covenants were tested in every projected year. Sensitivity tables flexed revenue growth and margin assumptions against the covenant thresholds to show how much the operating plan could miss before a breach.',
    results:
      'All covenant tests pass across the projection period. The revolver is fully repaid ($763M to zero) by the end of the forecast, net income grows from $200M to $331M, and the cash balance rebuilds to $133M.',
    limitations:
      'Growth and margin inputs are scenario assumptions, not audited projections. The model does not capture macro shocks, execution risk or refinancing risk at maturity, and working capital uses simplified turnover ratios.',
    findings:
      'Covenant headroom is driven more by the pace of cash-sweep deleveraging than by margin expansion. Natural extensions are probability-weighted (Monte Carlo) stress tests on revenue and margin, and a refinancing module for the year-three maturity.',
    links: [],
    legacyPaths: [],
  },
  {
    slug: 'lbo-sources-uses',
    title: 'LBO Transaction Structuring — Sources & Uses and Purchase Accounting',
    subtitle: 'American Tool Corp. · $500M private equity acquisition',
    category: 'private-equity',
    context: FIN5637,
    summary:
      'Structures a $500M private equity acquisition of American Tool Corp. — sources and uses of funds, the purchase-accounting journal entries that allocate the $360M premium over book value, and the resulting opening balance sheet.',
    tools: ['Excel', 'LBO structuring', 'Purchase accounting'],
    // verified against /excel-models/lbo-sources-uses.xlsx
    metrics: [
      { label: 'Purchase price (equity)', value: '$500M' },
      { label: 'Total sources = uses', value: '$575M' },
      { label: 'Funding', value: '$315M equity · $260M term debt' },
      { label: 'Goodwill created', value: '$215M' },
    ],
    objective: 'Build the closing-date capital structure for a buyout and show how the transaction reshapes the balance sheet.',
    problem:
      'A sponsor acquiring American Tool Corp. must fund the equity purchase price, refinance existing debt and pay transaction costs — and the price paid above book value has to be allocated to identifiable assets and goodwill.',
    methodology:
      'Built a balanced sources-and-uses schedule, recorded the acquisition journal entries (step-ups to fixed assets and identified intangibles, goodwill, retirement of old equity and debt, new term loan and sponsor equity), and pushed them through to an adjusted opening balance sheet.',
    data:
      'Case data in $ millions: equity purchase price $500M against $140M book value of equity; existing debt of $60M repaid; $15M of transaction expenses; new funding of $315M sponsor equity and a $260M term loan.',
    analysis:
      'Excess purchase price of $360M allocated as +$60M fixed assets, +$85M identified intangibles and $215M goodwill. Debit/credit totals and the balance sheet both tie ($575M journal; $720M adjusted total assets versus $345M before the deal). Transaction fees are noted as expensed in the year of the transaction.',
    results:
      'A fully balanced transaction: total sources and uses of $575M, total assets growing from $345M to $720M, a new $260M term loan replacing $60M of legacy debt, and equity reset to the sponsor’s $315M contribution.',
    limitations:
      'A closing-date view only: it does not project operating performance, debt paydown or sponsor returns, and the allocation of the purchase premium uses case-provided fair-value step-ups rather than an appraisal.',
    findings:
      'Purchase accounting is where deal pricing meets the balance sheet — more than half of the $360M premium lands in goodwill, which is untested by cash flows until later impairment reviews.',
    links: [
      { label: 'Download workbook (.xlsx)', href: '/excel-models/lbo-sources-uses.xlsx', kind: 'model' },
      {
        label: 'Open interactive model (OneDrive)',
        href: 'https://1drv.ms/x/c/c0e2a8c7fee10a46/IQT8b7d-fNJQQZyqWyICY_9XAVfDN3NMloIlsDkhye0Zi4s?em=2&wdHideGridlines=True&wdHideHeaders=True&wdInConfigurator=True&wdInConfigurator=True',
        kind: 'model',
      },
    ],
    legacyPaths: ['/excel-projects/lbo-sources-uses'],
  },
  {
    slug: 'pe-exit-analysis',
    title: 'Private Equity Exit Analysis — IRR, Hurdle and Management Promote',
    subtitle: 'RPG Corp. · exits in years 4–6 at 8x–11x EBITDA',
    category: 'private-equity',
    context: FIN5637,
    summary:
      'Tests when and at what multiple a sponsor should exit RPG Corp., computing equity value, gross IRR against a 25% hurdle, and the sponsor’s net IRR after a 5% management promote that vests only if the hurdle is met.',
    tools: ['Excel', 'PE returns', 'Sensitivity tables'],
    // verified against /excel-models/pe-exit-analysis.xlsx
    metrics: [
      { label: 'Entry', value: '$5.0B at 8.0x · $1,775M equity' },
      { label: 'Exit grid', value: 'Years 4–6 × 8x–11x' },
      { label: 'Gross IRR range', value: '18.2% – 35.8%' },
      { label: 'Hurdle rate', value: '25%' },
    ],
    objective: 'Find the exit timing and multiple that maximize sponsor returns, and see how a management incentive changes them.',
    problem:
      'After a $5.0B buyout funded with $1,775M of equity, the sponsor must choose between exiting earlier at a lower EBITDA or holding longer as debt is paid down — while management earns 5% of the equity only if returns clear a 25% hurdle.',
    methodology:
      'Projected EBITDA at exit ($771M, $821M, $861M in years 4, 5 and 6), applied exit multiples of 8x–11x to get enterprise value, deducted remaining debt ($2,450M, $2,250M, $2,050M) to get equity value, and solved gross IRR. A hurdle test then set the sponsor’s ownership at 95% or 100% to produce net IRR.',
    data: 'Case data in $ millions: $5,000M purchase price at 8.0x EBITDA, $1,775M initial equity, scheduled debt paydown, 25% target return and 5% management interest if the hurdle is met. No cash add-back at exit.',
    analysis:
      'Two-way grids of exit multiple × exit year for enterprise value, equity value, gross IRR, hurdle achievement, sponsor ownership, sponsor equity value and net IRR.',
    results:
      'Gross IRR ranges from 18.2% (year 6 at 8x) to 35.8% (year 4 at 11x). At the 8x entry multiple the hurdle is never met; at 9x only a year-4 exit clears it; at 11x every exit year does. After the management promote, the best case falls from 35.8% to 34.0% net IRR.',
    limitations:
      'EBITDA and debt paths are case assumptions; there is no interim dividend, fee load or cash at exit, and exit multiples are treated as given rather than linked to market conditions.',
    findings:
      'Earlier exits win in this case: IRR falls with each extra year at every multiple because EBITDA growth and deleveraging do not offset the time cost of capital — and multiple expansion, not operations, drives whether the hurdle is cleared.',
    links: [
      { label: 'Download workbook (.xlsx)', href: '/excel-models/pe-exit-analysis.xlsx', kind: 'model' },
      {
        label: 'Open interactive model (OneDrive)',
        href: 'https://1drv.ms/x/c/67DAFBAC3E47D822/IQQot9O8yHhGQ6mKy6mXwraOAYlmDDKdJYRg9VssTe9HnLo?em=2&wdHideGridlines=True&wdHideHeaders=True&wdInConfigurator=True&wdInConfigurator=True',
        kind: 'model',
      },
    ],
    legacyPaths: ['/excel-projects/pe-exit-analysis'],
  },

  // ───────────────────────────── Valuation ─────────────────────────────
  {
    slug: 'amazon-valuation-model',
    title: 'Amazon.com — Segment DCF Valuation',
    subtitle: 'Segment-level free cash flow · CAPM-based WACC · sensitivity analysis',
    category: 'valuation',
    featured: true,
    summary:
      'A discounted cash flow model of Amazon that projects its businesses separately rather than as one blended company, derives WACC from CAPM, and produces an implied value per share with sensitivity to the key assumptions.',
    tools: ['Excel', 'DCF', 'CAPM / WACC', 'Sensitivity analysis'],
    metrics: [
      { label: 'Company', value: 'Amazon.com (AMZN)' },
      { label: 'Method', value: 'Segment DCF + WACC' },
      { label: 'Source data', value: '10-K segment disclosures' },
      { label: 'Output', value: 'Implied value per share' },
    ],
    objective: 'Estimate Amazon’s intrinsic value by modeling each business on its own economics.',
    problem:
      'Amazon combines a high-growth cloud platform, an advertising business and a lower-margin retail and logistics operation. A single consolidated DCF blurs these different value drivers.',
    methodology:
      'Projected revenue and operating margin by segment from public disclosures, aggregated to consolidated free cash flow to the firm, and discounted at a CAPM-based WACC with a Gordon Growth terminal value.',
    data:
      'Amazon 10-K segment disclosures, market data for beta and the risk-free rate, an equity risk premium assumption, and Amazon’s cost of debt and effective tax rate.',
    analysis:
      'FCFF = EBIT(1 − t) + D&A − ΔNWC − capex; equity value = enterprise value − net debt; sensitivity of implied value per share to WACC and terminal growth.',
    results:
      'An implied value per share and a WACC × terminal-growth sensitivity table showing how much of the valuation rests on long-run cloud margins and the terminal value.',
    limitations:
      'Segment profitability depends on management’s reporting choices — advertising has no separately reported operating income — and the terminal value is a large share of the total, so results are sensitive to long-run assumptions.',
    findings:
      'Valuing segments separately makes the key judgment calls explicit instead of hiding them in a blended growth rate. This work builds on my CFA Institute Research Challenge analysis of Amazon.',
    links: [
      {
        label: 'Open interactive model (OneDrive)',
        href: 'https://1drv.ms/x/c/c0e2a8c7fee10a46/IQRFGMQwX84nSKp_hYrSx0_PAQkx65u_FGrqyi5SSbltLJw?em=2&wdHideGridlines=True&wdInConfigurator=True&wdInConfigurator=True',
        kind: 'model',
      },
    ],
    legacyPaths: ['/excel-projects/amazon-valuation-model'],
  },
  {
    slug: 'family-markets-valuation',
    title: 'Family Markets, Inc. — Market-Approach Valuation',
    subtitle: 'Grocery retailer · EBITDA and revenue multiples · lease-accounting considerations',
    category: 'valuation',
    context: FIN5637,
    summary:
      'Values a grocery retailer with three years of history and a one-year forecast using EBITDA and revenue multiples, bridging enterprise value to equity value per share and comparing the two approaches.',
    tools: ['Excel', 'Comparable multiples', 'Financial statement analysis'],
    // verified against /excel-models/ipo-valuation-analysis.xlsx
    metrics: [
      { label: 'Revenue (most recent)', value: '$6.0B' },
      { label: 'Adjusted EBITDA', value: '$437M → $467M (fcst.)' },
      { label: 'EBITDA approach', value: '$37.02 / share' },
      { label: 'Revenue approach', value: '$44.78 / share' },
    ],
    objective: 'Estimate equity value per share for a mature, thin-margin retailer using market multiples.',
    problem:
      'Family Markets earns about a 4% net margin on $6B of revenue. A buyer or investor needs a defensible value, and the choice of metric — EBITDA or revenue — materially changes the answer.',
    methodology:
      'Analyzed income statements for 2021–2023 plus a 2024 forecast and the balance sheet, adjusted EBITDA for one-time charges, applied selected multiples to recent-year and next-year figures, and bridged enterprise value to equity value per share.',
    data:
      'Case financials in $ millions: revenue $5,345M (2021) to $6,023M (2023) and $6,425M forecast; operating margin about 5.7–5.8%; $790M of debt, $40M of cash and 50.5M shares outstanding. The case flags ASC 842 lease accounting as a consideration when calculating multiples.',
    analysis:
      'EBITDA approach: 6.0x recent ($436.6M adjusted EBITDA) and 5.5x next-year ($466.9M). Revenue approach: 0.50x recent and 0.45x next-year revenue. Enterprise value + cash − debt = equity value; divided by 50.5M shares.',
    results:
      'Value per share of $37.02 (recent) and $35.99 (next-year) under the EBITDA approach, against $44.78 and $42.40 under the revenue approach — a range of roughly $36–$45 per share.',
    limitations:
      'Multiples are selected rather than derived from a documented peer set; there is no DCF cross-check; and the treatment of operating leases changes both EBITDA and debt, so it must be applied consistently.',
    findings:
      'For a low-margin retailer, revenue multiples can overstate value relative to EBITDA because they ignore profitability; EBITDA-based value is the more defensible anchor.',
    links: [{ label: 'Download workbook (.xlsx)', href: '/excel-models/ipo-valuation-analysis.xlsx', kind: 'model' }],
    legacyPaths: ['/excel-projects/ipo-valuation-analysis', '/projects/ipo-valuation-analysis'],
  },
  {
    slug: 'benefits-management-valuation',
    title: 'Benefits Management Company — Adjusted EBITDA & Market Valuation',
    subtitle: 'Normalizing earnings · enterprise-to-equity bridge · highly leveraged capital structure',
    category: 'valuation',
    context: FIN5637,
    summary:
      'Normalizes three years of results for a benefits-administration company — removing restructuring, transformation and other non-recurring items — and values it on EBITDA and revenue multiples, showing how leverage compresses value per share.',
    tools: ['Excel', 'Adjusted EBITDA', 'Market multiples'],
    // verified against /excel-models/bmc-financial-analysis.xlsx
    metrics: [
      { label: 'Revenue (recent year)', value: '$2,728M' },
      { label: 'EBITDA → Adjusted', value: '$431M → $564M' },
      { label: 'Interest-bearing debt', value: '$4,078M' },
      { label: 'Value per share (9x EBITDA)', value: '$7.52' },
    ],
    objective: 'Arrive at a normalized earnings base and a supportable value per share for a leveraged services company.',
    problem:
      'Reported results include restructuring, spin-off, transformation and other non-recurring costs, and the company carries about $4.1B of debt — so both the earnings base and the equity bridge need care.',
    methodology:
      'Reconciled net income to EBITDA, then to adjusted EBITDA by adding back share-based compensation, spin-off expenses, non-recurring professional fees, transformation initiatives, restructuring and other non-recurring items. Valued the business on adjusted EBITDA and on revenue for the recent and prior year.',
    data:
      'Case financial statements ($ millions) for three fiscal years, including fiduciary assets and liabilities that offset on the balance sheet, $506M of cash and 200M shares outstanding.',
    analysis:
      'Adjusted EBITDA of $564M / $596M at 9x / 10x gives enterprise values of $5,076M / $5,960M; adding cash and subtracting debt yields equity of $1,504M / $2,378M. Revenue at 1.5x / 1.7x gives $4,092M / $4,338M of enterprise value.',
    results:
      'Value per share of $7.52 (recent year) and $11.89 (prior year) on EBITDA, versus $2.60 and $3.78 on revenue. Adjusted EBITDA margin declined from 24.2% to 20.7% over the period, which drives the lower recent-year value.',
    limitations:
      'Add-backs accept management’s classification of “non-recurring” items, several of which recur every year; multiples are selected rather than peer-derived.',
    findings:
      'With debt close to 7x adjusted EBITDA, a one-turn change in the multiple moves equity value per share by roughly 40% — leverage magnifies valuation judgment. Recurring “non-recurring” add-backs deserve scepticism.',
    links: [{ label: 'Download workbook (.xlsx)', href: '/excel-models/bmc-financial-analysis.xlsx', kind: 'model' }],
    legacyPaths: ['/excel-projects/bmc-financial-analysis', '/projects/bmc-financial-analysis'],
  },
  {
    slug: 'intangible-asset-valuation',
    title: 'Trade Name Valuation — Relief-from-Royalty Method',
    subtitle: 'Intangible asset fair value · WACC build · tax amortization benefit',
    category: 'valuation',
    context: FIN5637,
    summary:
      'Values an acquired trade name as the after-tax royalties its owner avoids paying, discounted at WACC plus an intangible-asset premium, with a terminal value and the tax amortization benefit used in purchase price allocation.',
    tools: ['Excel', 'Relief-from-royalty', 'WACC', 'Purchase price allocation'],
    // verified against /excel-models/intangible-asset-valuation.xlsx
    metrics: [
      { label: 'Sales (Years 1–5)', value: '$125M → $165M' },
      { label: 'Royalty rate', value: '2.5%' },
      { label: 'Discount rate', value: '9.35%' },
      { label: 'Fair value of trade name', value: '$51.0M' },
    ],
    objective: 'Measure the fair value of a trade name for an acquisition’s purchase price allocation.',
    problem:
      'Trade names rarely produce separately identifiable cash flows. Relief-from-royalty values them by what the owner would otherwise pay to license the name.',
    methodology:
      'Projected five years of sales, applied a 2.5% royalty rate, taxed the savings at 25%, added a terminal value at 3.5% long-term growth, discounted at WACC plus a 0.5% intangible-asset premium, and grossed up for the tax amortization benefit (15-year amortization).',
    data:
      'Sales of $125M growing to $165M with 35% gross and 24% EBIT margins. WACC of 8.85% from a 2.5% risk-free rate, 1.3 levered beta, 6% equity risk premium (10.3% cost of equity), 4.5% after-tax cost of debt and a 25/75 debt-equity mix.',
    analysis:
      'After-tax royalty savings of $2.3M–$3.1M a year; terminal value of $54.7M; present value of $44.3M; tax amortization benefit factor of 1.152 = 1 / [1 − t × (annuity factor at 9.35% over 15 years) / 15].',
    results: 'A fair value for the trade name of about $51.0M (present value of $44.3M × the 1.152 tax amortization benefit factor).',
    limitations:
      'The result is highly sensitive to the royalty rate and to the terminal value, which is most of the present value; the royalty rate is assumed rather than benchmarked to licensing comparables.',
    findings:
      'The tax amortization benefit adds about 15% to value — a reminder that tax attributes, not just operating cash flows, matter in acquisition accounting.',
    links: [
      { label: 'Download workbook (.xlsx)', href: '/excel-models/intangible-asset-valuation.xlsx', kind: 'model' },
      {
        label: 'Open interactive model (OneDrive)',
        href: 'https://1drv.ms/x/c/67DAFBAC3E47D822/IQQf1bBjP-0CQ4RCqwkJPmW2AR9pfrJBxmQZVV_FLzs1WCI?em=2&wdHideGridlines=True&wdHideHeaders=True&wdInConfigurator=True&wdInConfigurator=True',
        kind: 'model',
      },
    ],
    legacyPaths: ['/excel-projects/intangible-asset-valuation'],
  },

  // ───────────────────────────── Derivatives & quant ─────────────────────────────
  {
    slug: 'crr-binomial-tree-pricing',
    title: 'Binomial (CRR) Option Pricing & Convergence to Black-Scholes',
    subtitle: 'Monte Carlo on a Cox-Ross-Rubinstein lattice · Ford and Tesla',
    category: 'derivatives',
    context: COURSEWORK,
    featured: true,
    summary:
      'Prices European options by simulating risk-neutral paths on a Cox-Ross-Rubinstein lattice, and shows the estimate converging toward the Black-Scholes value as the grid is refined — then stress-tests the method on a 70%-volatility Tesla put.',
    tools: ['Python', 'NumPy', 'Matplotlib'],
    // verified against /notebooks/project-3.ipynb
    metrics: [
      { label: 'Ford call, coarse grid', value: '$0.0501 vs BS $0.0570' },
      { label: 'Ford call, fine grid', value: '$0.0586 vs BS $0.0570' },
      { label: 'Absolute error', value: '$0.0069 → $0.0016' },
      { label: 'Tesla 6-month put', value: '$165.73 vs BS $163.23' },
    ],
    objective: 'Price options numerically and prove the method is trustworthy by benchmarking it to a closed-form price.',
    problem:
      'Closed-form formulas exist only for simple payoffs. Simulation methods extend to path-dependent and exotic products, but they must be shown to converge to known prices before anyone relies on them.',
    methodology:
      'Used CRR up/down factors u = e^(σ√Δt), d = 1/u and risk-neutral probability p = (e^(rΔt) − d)/(u − d) to simulate price paths, averaged terminal payoffs and discounted them. Repeated at 1,000 trials × 250 steps and 5,000 trials × 1,000 steps, then applied the method to a high-volatility Tesla put.',
    data:
      'Ford (F): S₀ = $5, σ = 10%, r = 1%, K = $5.50, T = 1 year. Tesla (TSLA): S₀ = $1,400, σ = 70%, r = 1%, K = $1,200 put, T = 6 months. Fixed random seed for reproducibility.',
    analysis:
      'Compared each simulated price with the Black-Scholes benchmark and plotted average simulated paths for both underlyings.',
    results:
      'Refining the simulation from 1,000 × 250 to 5,000 × 1,000 cut the Ford pricing error from $0.0069 to $0.0016 (about 77%). Under 70% volatility the Tesla put priced at $165.73 against a Black-Scholes value of $163.23.',
    limitations:
      'Monte Carlo error falls only with the square root of trials, so precision is expensive; results depend on the random seed, and the exercise covers European payoffs only.',
    findings:
      'Simulation-based pricing converges toward the analytical answer as step size shrinks and trials grow — the property that makes Monte Carlo engines usable for products with no closed form.',
    links: [
      { label: 'View notebook (.ipynb)', href: '/notebooks/project-3.ipynb', kind: 'notebook' },
      { label: 'Python quant finance on GitHub', href: `${GH}/python-quant-finance`, kind: 'code' },
    ],
    code: {
      language: 'python',
      caption: 'Simulation core (from the original notebook)',
      source: `random.seed(5615)
starting_value, sigma, risk_free = 5.0, 0.10, 0.01
steps, trials = 1000, 5000

u = np.exp(sigma * np.sqrt(1.0 / steps))
d = 1.0 / u
p = (np.exp(risk_free / steps) - d) / (u - d)   # risk-neutral probability

sims = []
for trial in range(trials):
    path = [starting_value]
    for step in range(steps):
        path.append(path[-1] * (u if random.random() < p else d))
    sims.append(path)`,
    },
    legacyPaths: [],
  },
  {
    slug: 'black-scholes-options-pricing',
    title: 'Black-Scholes Options Pricing Engine',
    subtitle: 'European calls and puts · payoff curves · dividend sensitivity',
    category: 'derivatives',
    context: COURSEWORK,
    summary:
      'Implements Black-Scholes from first principles for calls and puts, validates it against a benchmark, sweeps 101 spot-price scenarios, and quantifies how a continuous dividend yield lowers call value.',
    tools: ['Python', 'NumPy', 'SciPy', 'Matplotlib'],
    // verified against /notebooks/project-1.ipynb and project-4.ipynb
    metrics: [
      { label: 'Benchmark call price', value: '$0.3423 (matched)' },
      { label: 'Scenarios priced', value: '101 spot prices' },
      { label: 'Option types', value: 'Call & put' },
      { label: 'Extension', value: '2.5% dividend yield' },
    ],
    objective: 'Build a parameterized, validated option pricer and use it to study moneyness, time value and dividends.',
    problem:
      'A pricing function is only useful if it is verified, handles both option types and extends to dividend-paying underlyings without external pricing libraries.',
    methodology:
      'Coded d₁ and d₂ directly with scipy.stats.norm, priced calls and puts, confirmed the benchmark, then generated price-versus-payoff curves and added a continuous dividend yield (S₀ replaced by S₀e^(−qT)).',
    data: 'Strike $35, 6-month term, σ = 20%, r = 1%; benchmark at S₀ = $30; spot sweep from $10 to $60 in $0.50 steps; dividend case at q = 2.5%.',
    analysis:
      'Overlaid option value against intrinsic payoff across the sweep to show time value, and compared call prices with and without the dividend yield.',
    results:
      'The function reproduced the $0.3423 benchmark call price. The out-of-the-money call (S = $30, K = $35) priced well below the put, consistent with put-call parity, and a 2.5% dividend yield reduced the call’s value as theory predicts.',
    limitations:
      'Assumes constant volatility and rates, lognormal prices and European exercise — assumptions the volatility smile shows markets do not hold.',
    findings:
      'Time value is largest near the money and dividends transfer value from calls to puts; both effects are visible directly in the scenario curves.',
    links: [
      { label: 'View notebook (pricing)', href: '/notebooks/project-1.ipynb', kind: 'notebook' },
      { label: 'View notebook (payoffs & dividends)', href: '/notebooks/project-4.ipynb', kind: 'notebook' },
      { label: 'Python quant finance on GitHub', href: `${GH}/python-quant-finance`, kind: 'code' },
    ],
    code: {
      language: 'python',
      caption: 'Dividend-adjusted pricer (from the original notebook)',
      source: `def black_scholes(S, K, T, r, sigma, q, option):
    d1 = (np.log(S / K) + (r - q + 0.5 * sigma**2) * T) / (sigma * np.sqrt(T))
    d2 = d1 - sigma * np.sqrt(T)
    if option == "Call":
        return S*np.exp(-q*T)*norm.cdf(d1) - K*np.exp(-r*T)*norm.cdf(d2)
    if option == "Put":
        return K*np.exp(-r*T)*norm.cdf(-d2) - S*np.exp(-q*T)*norm.cdf(-d1)

black_scholes(S=30, K=35, T=0.5, r=0.01, sigma=0.2, q=0, option="Call")  # $0.3423`,
    },
    legacyPaths: ['/projects/black-scholes-dividend-extension'],
  },
  {
    slug: 'black-scholes-greeks-implied-vol',
    title: 'Option Greeks, Nelson-Siegel Term Structure & Implied Volatility',
    subtitle: 'All five Greeks · yield-curve rates · AAPL implied volatility by bisection',
    category: 'derivatives',
    context: COURSEWORK,
    summary:
      'Extends Black-Scholes with analytical Greeks, replaces the flat risk-free rate with a Nelson-Siegel spot curve, and backs out Apple’s implied volatility from a market option price with a bisection solver.',
    tools: ['Python', 'NumPy', 'SciPy'],
    // verified against /notebooks/project-5.ipynb
    metrics: [
      { label: 'Greeks', value: 'Δ · Γ · Θ · ν · ρ' },
      { label: 'Spot curve', value: '1 quarter → 30 years' },
      { label: 'AAPL implied volatility', value: '32.3%' },
      { label: 'Solver tolerance', value: '< $0.001' },
    ],
    objective: 'Move from pricing to risk management and calibration — the inputs a trading desk actually uses.',
    problem:
      'Hedging requires sensitivities, real rates follow a term structure rather than a constant, and options are quoted in implied rather than historical volatility.',
    methodology:
      'Wrote analytical formulas for delta, gamma, theta, vega and rho (with dividend adjustment); fitted a Nelson-Siegel spot-rate function to supply maturity-specific rates; and solved BS(σ) = market price by bisection.',
    data:
      'Nelson-Siegel parameters across terms from one quarter to 30 years. AAPL on June 30, 2020: S₀ = $364.14, K = $380, call price $26, 6-month term, 0.9% dividend yield.',
    analysis:
      'Checked Greeks against benchmark values, plotted the fitted spot curve, and iterated the bisection interval until the pricing difference fell below $0.001.',
    results:
      'Greeks matched benchmark values, the fitted curve sloped upward, and the solver converged to an implied volatility of about 32.3% for the AAPL call.',
    limitations:
      'A single option gives a single implied volatility; the Nelson-Siegel parameters were supplied rather than estimated from live Treasury data.',
    findings:
      'Bisection is slower than Newton-Raphson but cannot diverge, which makes it a dependable default for calibration.',
    links: [
      { label: 'View notebook (.ipynb)', href: '/notebooks/project-5.ipynb', kind: 'notebook' },
      { label: 'Python quant finance on GitHub', href: `${GH}/python-quant-finance`, kind: 'code' },
    ],
    legacyPaths: [],
  },
  {
    slug: 'monte-carlo-gbm-simulation',
    title: 'Monte Carlo Stock Price Simulation',
    subtitle: 'Building geometric Brownian motion step by step · Ford (F)',
    category: 'derivatives',
    context: COURSEWORK,
    summary:
      'Builds a stock price simulator in five iterations — from a naive random walk to a volatility-scaled, risk-neutral multiplicative model — and analyzes 1,000 simulated one-year paths.',
    tools: ['Python', 'NumPy', 'Matplotlib'],
    // verified against /notebooks/project-2.ipynb
    metrics: [
      { label: 'Trials', value: '1,000 paths' },
      { label: 'Horizon', value: '250 trading days' },
      { label: 'Iterations', value: '5 model versions' },
      { label: 'Avg. simulated return', value: '0.64% (r = 1%)' },
    ],
    objective: 'Understand why the standard stock price model looks the way it does by fixing a naive model one flaw at a time.',
    problem:
      'An additive random walk can produce negative prices and ignores how volatility scales with time; a usable model must be multiplicative, time-scaled and drift-adjusted.',
    methodology:
      'Five versions: (1) ±$1 random walk; (2) multiplicative steps to keep prices positive; (3) volatility scaled by √Δt; (4) asset-specific annual volatility; (5) risk-neutral drift using the risk-free rate.',
    data: 'Ford (F): starting price $5.00, σ = 10%, r = 1%, 250 steps, 1,000 trials, fixed seed.',
    analysis: 'Terminal price histograms, average and 100-path ensemble plots, and simulated annual return for each version.',
    results:
      'The final model produced positive, right-skewed terminal prices and an average simulated annual return of 0.64%, close to the 1% risk-free drift given simulation noise.',
    limitations: 'Constant volatility and no jumps; a binary up/down step approximates rather than samples the lognormal distribution.',
    findings:
      'The √T scaling of volatility and the risk-neutral drift are the two ideas that connect a simple simulation to Black-Scholes and binomial pricing.',
    links: [
      { label: 'View notebook (.ipynb)', href: '/notebooks/project-2.ipynb', kind: 'notebook' },
      { label: 'Python quant finance on GitHub', href: `${GH}/python-quant-finance`, kind: 'code' },
    ],
    legacyPaths: [],
  },
  {
    slug: 'volatility-smile-analysis',
    title: 'SPY Implied Volatility Skew & Term Structure',
    subtitle: '213 SPY options · October 29, 2021 expiry · Black-Scholes inversion',
    category: 'derivatives',
    context: COURSEWORK,
    summary:
      'Backs out implied volatility from 100 SPY call and 113 put prices by inverting Black-Scholes, maps the volatility skew across strikes, and tracks how implied volatility changes with maturity at five strikes near the money.',
    tools: ['Excel', 'Black-Scholes', 'Solver'],
    // verified against /excel-models/volatility-smile-analysis.xlsx
    metrics: [
      { label: 'Underlying', value: 'SPY at $433.60' },
      { label: 'Contracts', value: '100 calls · 113 puts' },
      { label: 'At-the-money IV', value: '≈19.4%' },
      { label: 'IV at $240 put strike', value: '69.1%' },
    ],
    objective: 'Show how the options market prices volatility differently across strikes and maturities.',
    problem: 'Black-Scholes assumes a single volatility for every strike and expiry; market prices do not, and the pattern reveals how investors price downside risk.',
    methodology:
      'For each contract, computed d₁ and d₂ and solved for the volatility at which the Black-Scholes price matches the last traded price (pricing error driven to effectively zero). Organized the results by strike for the October 29, 2021 expiry, and by expiry for strikes of $426–$442.',
    data:
      'SPY option chains captured around September 20–21, 2021: calls with strikes $375–$540 and puts with strikes $240–$500 expiring October 29, 2021 (T ≈ 0.104 years, r = 0.04%, dividend yield 1%), plus call chains from September 2021 out to 2022–2024 expiries.',
    analysis: 'Implied volatility plotted against strike and moneyness for calls and puts, and against expiry for each of the five near-the-money strikes.',
    results:
      'A pronounced skew: implied volatility is about 19.4% at the money, 27% at the $400 put strike, 39% at $350 and 69% at $240. Call volatility falls to about 12.5% at $460 before rising again in the far wings, where prices are thin.',
    limitations:
      'Last-trade prices (some several days stale and thinly traded) rather than bid-ask midpoints add noise, especially in the wings; one observation date only.',
    findings:
      'Deep out-of-the-money puts carry three to four times at-the-money volatility — the market’s price for crash protection, and the clearest evidence against a single-volatility model.',
    links: [
      { label: 'Download workbook (.xlsx)', href: '/excel-models/volatility-smile-analysis.xlsx', kind: 'model' },
      {
        label: 'Open interactive model (OneDrive)',
        href: 'https://1drv.ms/x/c/c0e2a8c7fee10a46/IQRkRQteZi7cTaVZtg8RUn2_ARLoybyDhIN-S1pIiQ6KsxI?em=2&wdHideGridlines=True&wdHideHeaders=True&wdInConfigurator=True&wdInConfigurator=True',
        kind: 'model',
      },
    ],
    legacyPaths: ['/excel-projects/volatility-smile-analysis'],
  },

  // ───────────────────────────── Portfolio & risk ─────────────────────────────
  {
    slug: 'sp100-equity-analytics',
    title: 'S&P 100 Return & Correlation Study',
    subtitle: '99 stocks · five years of daily data · 99 × 99 correlation matrix',
    category: 'portfolio',
    context: COURSEWORK,
    summary:
      'Processes five years of daily prices for 99 S&P 100 constituents into a returns panel, ranks return and volatility, and builds a full correlation matrix to surface sector clustering.',
    tools: ['Python', 'pandas', 'NumPy', 'Matplotlib'],
    // verified against /notebooks/project-6.ipynb
    metrics: [
      { label: 'Universe', value: '99 S&P 100 stocks' },
      { label: 'Period', value: 'Jul 2015 – Jun 2020' },
      { label: 'Correlation matrix', value: '99 × 99' },
      { label: 'Most correlated pair', value: 'BAC & JPM' },
    ],
    objective: 'Understand which large-cap stocks move together and how return relates to risk across the universe.',
    problem:
      'Diversification depends on correlation, not just on the number of holdings. Portfolio construction needs a clear view of cross-sectional co-movement.',
    methodology:
      'Loaded one file per constituent, aligned dates into a single adjusted-close panel, computed daily log returns, and derived per-stock means, volatilities and the correlation matrix.',
    data: 'Adjusted close prices from July 6, 2015 to June 30, 2020 — a window that includes the 2018 correction and the COVID-19 sell-off. 99 stocks remained after alignment.',
    analysis: 'Sorted return and volatility rankings, a risk-return scatter, and a correlation heatmap.',
    results:
      'Bank of America and JPMorgan were the most correlated pair, reflecting shared rate and credit exposure; Duke Energy and Netflix were among the least correlated; Occidental Petroleum was the most volatile, consistent with oil-price sensitivity.',
    limitations: 'Sample correlations are unstable and rise in crises; survivorship bias from using current constituents; no factor adjustment.',
    findings: 'Correlation clusters line up with sector economics, so sector concentration is the first diversification risk to check.',
    links: [
      { label: 'View notebook (.ipynb)', href: '/notebooks/project-6.ipynb', kind: 'notebook' },
      { label: 'Python quant finance on GitHub', href: `${GH}/python-quant-finance`, kind: 'code' },
    ],
    code: {
      language: 'python',
      caption: 'Returns and correlation (from the original notebook)',
      source: `stock_returns = np.log(stock_prices / stock_prices.shift(1)) * 100
stock_returns = stock_returns.dropna()        # (1256, 99)

corr_matrix = stock_returns.corr()             # (99, 99)
corr_returns = pd.DataFrame(corr_matrix,
                            index=stock_returns.columns,
                            columns=stock_returns.columns)`,
    },
    legacyPaths: [],
  },
  {
    slug: 'portfolio-performance-factor-exposures',
    title: 'Portfolio Performance Measurement & Factor Exposure Scoring',
    subtitle: 'Risk-adjusted return ratios · cross-sectional z-scores for ten large-cap stocks',
    category: 'portfolio',
    context: COURSEWORK,
    summary:
      'Computes the standard risk-adjusted performance ratios for a portfolio against its benchmark, then scores ten large-cap stocks on value, leverage, size and momentum using cross-sectional z-scores and groups them into factor composites.',
    tools: ['Excel', 'Performance attribution', 'Factor analysis'],
    // verified against /excel-models/equity-portfolio-z-scores.xlsx
    metrics: [
      { label: 'Portfolio Sharpe', value: '0.53 vs 0.33 benchmark' },
      { label: 'Ratios computed', value: '9 (Sharpe → Sortino)' },
      { label: 'Stocks scored', value: '10 large caps' },
      { label: 'Top aggregate z-score', value: 'XOM (+0.53)' },
    ],
    objective: 'Evaluate risk-adjusted performance and describe a portfolio’s factor tilts in a consistent, comparable way.',
    problem: 'Raw returns ignore risk, and raw factor metrics (P/E in the 20s, log size near 12) cannot be combined without putting them on a common scale.',
    methodology:
      'Calculated Sharpe, Treynor, Jensen’s alpha, M², information ratio, tracking error, appraisal ratio and Sortino ratio. Standardized P/E, P/B, debt/equity, size and 12-month momentum across ten stocks (negative z-scores for valuation and leverage meaning cheaper or safer) and averaged them; grouped metrics into value, profitability, financial-soundness and technical composites.',
    data:
      'Portfolio: 10% return, 15% volatility, beta 1.2. Benchmark: 7% return, 15% volatility. Risk-free rate 2%; correlation 0.5. Stocks: AIG, CSCO, C, XOM, GE, INTC, IBM, MSFT, PFE and WMT with valuation, leverage, size, momentum, margin and coverage metrics; S&P 500 shown for reference.',
    analysis: 'Cross-sectional z-score = (value − mean) / standard deviation for each factor; aggregate score = mean of factor z-scores.',
    results:
      'The portfolio’s Sharpe ratio of 0.53 beats the benchmark’s 0.33, with a 2% Jensen’s alpha and an information ratio of 0.20. Exxon Mobil scored highest on the aggregate factor score (+0.53) and Pfizer lowest (−0.68), driven by Pfizer’s high P/E and P/B.',
    limitations:
      'Inputs are illustrative and a single period; equal factor weights and a ten-stock universe make z-scores sensitive to any one outlier.',
    findings: 'Different risk-adjusted ratios answer different questions — Treynor and Jensen’s alpha assume diversification, Sharpe and Sortino do not — so the right measure depends on how the portfolio is held.',
    links: [{ label: 'Download workbook (.xlsx)', href: '/excel-models/equity-portfolio-z-scores.xlsx', kind: 'model' }],
    legacyPaths: ['/excel-projects/equity-portfolio-z-scores', '/projects/equity-portfolio-z-scores'],
  },
  {
    slug: 'capm-beta-regression',
    title: 'CAPM Beta Estimation & Systematic Risk',
    subtitle: 'OLS market model in R · Jensen’s alpha · regression diagnostics',
    category: 'portfolio',
    context: COURSEWORK,
    summary:
      'Estimates a stock’s market beta and Jensen’s alpha by regressing its excess returns on S&P 500 excess returns, and separates systematic from idiosyncratic risk.',
    tools: ['R', 'OLS regression', 'ggplot2'],
    metrics: [
      { label: 'Market beta (β)', value: '0.6487' },
      { label: 'Jensen’s alpha (α)', value: '0.0055 / month' },
      { label: 'R²', value: '19.16%' },
      { label: 'Classification', value: 'Defensive (β < 1)' },
    ],
    objective: 'Quantify how much of a stock’s risk is market-driven and whether it earned abnormal returns.',
    problem: 'Portfolio risk budgeting needs a measure of systematic exposure, while performance evaluation needs a market-adjusted return.',
    methodology: 'OLS: (R_stock − R_f) = α + β(R_S&P500 − R_f) + ε, with robust standard errors and full residual diagnostics.',
    data: 'Monthly excess returns for the stock and the S&P 500 over a common sample period.',
    analysis: 'Q-Q plot, residuals versus fitted, scale-location and Cook’s distance to check OLS assumptions.',
    results:
      'Beta of 0.65 classifies the stock as defensive; alpha of about 0.55% per month suggests modest outperformance; an R² of 19% means most variance is stock-specific.',
    limitations: 'Alpha significance depends on sample length; a single-factor model omits size, value and momentum effects.',
    findings: 'Low beta does not mean low risk: with idiosyncratic variance dominating, the stock only behaves defensively inside a diversified portfolio.',
    links: [{ label: 'R financial analytics on GitHub', href: `${GH}/r-financial-analytics`, kind: 'code' }],
    legacyPaths: ['/r-projects/capm-beta-regression'],
  },
  {
    slug: 'time-series-ar-forecasting',
    title: 'AR(1) Time-Series Model & Commodity Price Forecast',
    subtitle: 'Box-Jenkins · ADF test · Ljung-Box · 8-month forecast',
    category: 'portfolio',
    context: COURSEWORK,
    summary:
      'Applies the Box-Jenkins workflow to 98 months of commodity prices — stationarity testing, identification, estimation and diagnostics — and produces an 8-month forecast with confidence bands.',
    tools: ['R', 'forecast', 'urca'],
    metrics: [
      { label: 'AR(1) coefficient φ₁', value: '0.6588' },
      { label: 'Long-run mean μ', value: '19.68' },
      { label: 'Ljung-Box p-value', value: '0.9668' },
      { label: 'Horizon', value: '8 months' },
    ],
    objective: 'Build a statistically validated forecast with honest uncertainty bands.',
    problem: 'Forecasts are only credible if the series is stationary and the model leaves no structure in its residuals.',
    methodology:
      'ADF unit-root test with BIC lag selection; ACF/PACF identification; AR(1) estimation by conditional maximum likelihood; residual ACF and Ljung-Box adequacy tests.',
    data: '98 monthly observations, January 2015 to February 2023.',
    analysis: 'ADF τ = −3.804 against a 5% critical value of −2.89 (stationary). PACF cut-off at lag 1 selected AR(1). Recovered the intercept as μ(1 − φ₁) = 6.7165.',
    results:
      'Fitted model zₜ = 6.7165 + 0.6588 zₜ₋₁ + uₜ. Ljung-Box χ²(10) = 3.51, p = 0.97, so residuals are consistent with white noise. Forecasts revert from 20.20 toward the long-run mean (19.71 by October 2023) with widening intervals.',
    limitations: 'A univariate model ignores fundamentals and structural breaks; interval forecasts assume normally distributed errors.',
    findings: 'Mean reversion in AR(1) forecasts is geometric at rate φ₁, and distinguishing R’s reported mean from the true intercept matters for interpretation.',
    links: [{ label: 'R financial analytics on GitHub', href: `${GH}/r-financial-analytics`, kind: 'code' }],
    legacyPaths: ['/r-projects/time-series-ar-forecasting'],
  },

  // ───────────────────────────── Data, BI & systems ─────────────────────────────
  {
    slug: 'genai-finance-system',
    title: 'Portfolio & SEC Analytics System with AI Model-Risk Controls',
    subtitle: 'Python analytics · Streamlit dashboards · LLM calibration study',
    category: 'data',
    context: 'Graduate coursework · Generative AI in Finance, Temple University',
    year: '2025',
    featured: true,
    summary:
      'Five Python analytics tools — WACC, CAPM and factor models, moving-average signals, SEC 10-K text extraction and a 35-year fund analytics engine — with Streamlit dashboards and a documented human-validation step for every AI-assisted output.',
    tools: ['Python', 'pandas', 'Streamlit', 'Plotly', 'yfinance', 'BeautifulSoup'],
    metrics: [
      { label: 'Python systems', value: '5' },
      { label: 'Dashboard versions', value: '3 (Streamlit)' },
      { label: 'Fund history analyzed', value: '35 years' },
      { label: 'LLMs benchmarked', value: '9' },
    ],
    objective: 'Use generative AI to speed up financial analysis without letting unverified output reach a deliverable.',
    problem:
      'AI tools raise throughput but introduce model risk — fabricated facts, overconfidence and silent assumption errors. The question is how to use them while keeping outputs auditable.',
    methodology:
      'Built the analytics in Python with AI assistance at the scaffolding, modeling and research-synthesis stages. Every AI-assisted step had a documented check: parallel analyst-built and AI-assisted worksheets, source-citation testing and distractor prompts.',
    data:
      'Market data via yfinance (NVDA, MSFT, SPY and the risk-free rate), SEC 10-K filings in HTML (GOOGL, META, NFLX), 35 years of mutual fund returns, and Bloomberg cost-of-capital benchmarks for validation.',
    analysis:
      'Sharpe ratio, maximum drawdown, alpha, beta, skewness and Carhart four-factor attribution; beta compared across yfinance, CAPM regression and Fama-French three-factor estimates; MD&A extraction checked against source filings; expected calibration error computed for nine LLMs.',
    results:
      'Delivered the five tools and three iterations of a Streamlit dashboard with rolling factor analytics and CSV export. In the calibration study across nine LLMs, 84% of test scenarios showed systematic overconfidence, and nominal 99% confidence intervals contained only 65% of actual outcomes.',
    limitations:
      'LLM results reflect the model versions available at the time and will change. yfinance data requires care to avoid look-ahead bias, and the SEC parser is tuned to 10-K HTML structure.',
    findings:
      'AI is most reliable as a structural tool — writing code, building scaffolding — and least reliable where judgment sets the assumptions. Stated confidence from a model is not evidence.',
    links: [
      { label: 'Dashboard source on GitHub', href: `${GH}/portfolio-analytics-dashboard`, kind: 'code' },
      { label: 'Live dashboard (Streamlit)', href: 'https://prabin-portfolio-analytics.streamlit.app', kind: 'app' },
    ],
    legacyPaths: [],
  },
  {
    slug: 'global-macro-dashboard',
    title: 'Global Macroeconomic Dashboard',
    subtitle: 'China, India, Russia and the US · five indicators · 34 years of World Bank data',
    category: 'data',
    year: '2025',
    summary:
      'A parameter-driven Tableau workbook comparing four major economies across five macroeconomic indicators, with level-of-detail volatility measures and cross-filtering.',
    tools: ['Tableau', 'LOD expressions', 'Table calculations', 'Excel'],
    metrics: [
      { label: 'Economies', value: '4' },
      { label: 'Indicators', value: '5' },
      { label: 'Years of data', value: '34' },
      { label: 'Worksheets', value: '9' },
    ],
    objective: 'Give an analyst one place to compare how major economies diverge over time and through shocks.',
    problem: 'Country risk and asset allocation work needs a consistent cross-country view that static spreadsheets cannot provide.',
    methodology:
      'Built KPI snapshot sheets feeding a coordinated dashboard, a single indicator-selector parameter driving every trend chart, and FIXED LOD expressions so country-level calculations stay correct under filters.',
    data: 'World Bank macroeconomic indicators for China, India, Russia and the United States over 34 years.',
    analysis:
      'LOD-based volatility (standard deviation over the full period) and LOOKUP-based year-over-year growth, cross-checked against Excel calculations for a sample of country-years; LODs tested with and without filters.',
    results:
      'Nine interactive worksheets and one coordinated dashboard that let a user compare the 2008 financial crisis, the COVID-19 shock and 2022 geopolitical events across all indicators.',
    limitations: 'World Bank data lags one to two years; four economies only; FDI and interest-rate series have more gaps than GDP or CPI.',
    findings: 'Parameter-driven design keeps the workbook small while letting one layout answer many questions.',
    links: [
      {
        label: 'Open dashboard (Tableau Public)',
        href: 'https://public.tableau.com/views/TableauFinalProject_17716017323360/GLOBALMACRODASHBOARD',
        kind: 'dashboard',
      },
    ],
    embed: {
      src: 'https://public.tableau.com/views/TableauFinalProject_17716017323360/GLOBALMACRODASHBOARD?:embed=yes&:showVizHome=no&:toolbar=no',
      title: 'Global Macroeconomic Dashboard — Tableau Public',
    },
    legacyPaths: [],
  },
  {
    slug: 'campus-operations-analytics',
    title: 'Campus Operations Analytics Dashboard',
    subtitle: 'Temple University, Ambler Campus · Power BI',
    category: 'data',
    context: 'Built in my role as IT Consultant, Temple University Ambler Campus',
    year: '2025',
    summary:
      'A Power BI dashboard analyzing visitor traffic, seasonal patterns and resource utilization to support budget and staffing decisions, replacing manual spreadsheet reporting.',
    tools: ['Power BI', 'DAX', 'Power Query', 'Excel'],
    metrics: [
      { label: 'Dashboard pages', value: '3' },
      { label: 'Semesters analyzed', value: '4+' },
      { label: 'Model', value: 'Star schema' },
      { label: 'Tool', value: 'Power BI' },
    ],
    objective: 'Give campus leadership timely, reliable visibility into facility usage.',
    problem: 'Reporting relied on manual spreadsheets that were slow to update and hard to analyze across periods.',
    methodology:
      'Defined KPIs with stakeholders, built a star-schema model in Power Query, wrote DAX measures for growth rates, rolling averages and variance, and designed drill-down pages from summary to detail.',
    data: 'Historical campus visitor and scheduling data across four or more semesters.',
    analysis: 'Year-over-year and rolling measures validated against manually computed values; outputs reconciled to source spreadsheets and reviewed by operations staff before handoff.',
    results: 'A self-service dashboard that replaced manual reporting and highlights under-used time slots for resource reallocation.',
    limitations: 'Descriptive only — no forecasting layer; data quality depends on upstream scheduling inputs. The live report requires Temple organizational access.',
    findings: 'The same discipline used in FP&A — clear KPIs, a clean data model and reconciled measures — is what makes an operational dashboard trusted.',
    links: [],
    image: {
      src: '/images/powerbi-ambler-dashboard.png',
      alt: 'Power BI dashboard showing Temple University Ambler campus visitor traffic by month and facility utilization charts',
      width: 820,
      height: 501,
    },
    legacyPaths: [],
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = projects.filter((p) => p.featured);
export const categoryLabel = (id: CategoryId) => categories.find((c) => c.id === id)!.label;

/** Old URLs that no longer have their own page. */
export const retiredPaths: { from: string; to: string }[] = [
  { from: '/excel-projects', to: '/projects' },
  { from: '/r-projects', to: '/projects' },
  { from: '/r-projects/hypothesis-testing-financial', to: '/projects' },
  { from: '/genai-projects/:slug', to: '/projects/genai-finance-system' },
  { from: '/resume/Prabin_Pandey_Resume_2026.docx', to: '/resume/Prabin_Pandey_Resume.pdf' },
];
