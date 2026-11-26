/**
 * Capabilities, grouped. No self-rated proficiency levels — each group lists
 * where the skill is evidenced (role or project) instead.
 */

export type SkillGroup = {
  id: string;
  title: string;
  description: string;
  skills: string[];
  evidence: { label: string; href: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'financial-analysis',
    title: 'Financial analysis',
    description:
      'Building and auditing models that tie operating assumptions to cash flow, capital structure and value — and reconciling the numbers that feed them.',
    skills: [
      'Financial modeling',
      'Valuation (DCF, trading comps)',
      'Corporate finance',
      'LBO & leveraged finance',
      'Financial reporting',
      'Financial reconciliation',
      'Variance analysis',
      'Investment analysis',
    ],
    evidence: [
      { label: 'PE transaction & covenant model', href: '/projects/pe-debt-covenant-model' },
      { label: 'Amazon segment DCF', href: '/projects/amazon-valuation-model' },
      { label: 'Flagship: GL & treasury', href: '/experience#flagship' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming & automation',
    description:
      'Writing code that removes manual steps from financial workflows and makes quantitative work reproducible.',
    skills: ['Python (pandas, NumPy, SciPy)', 'Excel VBA', 'SQL', 'PowerShell', 'Excel automation', 'R', 'Streamlit'],
    evidence: [
      { label: 'Flagship automation portfolio', href: '/experience#automation' },
      { label: 'CRR binomial pricing', href: '/projects/crr-binomial-tree-pricing' },
      { label: 'Portfolio analytics system', href: '/projects/genai-finance-system' },
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics & quantitative methods',
    description:
      'Turning data into evidence: statistical testing, time-series and factor models, simulation, and clear dashboards.',
    skills: [
      'Power BI (DAX, Power Query)',
      'Tableau',
      'Excel',
      'Data analysis',
      'Statistical analysis',
      'Quantitative methods',
      'Monte Carlo simulation',
      'Time-series econometrics',
    ],
    evidence: [
      { label: 'Global macro dashboard', href: '/projects/global-macro-dashboard' },
      { label: 'CAPM beta regression', href: '/projects/capm-beta-regression' },
      { label: 'AR(1) forecasting', href: '/projects/time-series-ar-forecasting' },
    ],
  },
  {
    id: 'market-data',
    title: 'Market data & research platforms',
    description: 'Platforms used in graduate coursework and research projects.',
    skills: ['Bloomberg Terminal', 'FactSet', 'Capital IQ', 'SEC EDGAR filings', 'yfinance'],
    evidence: [{ label: 'CFA Research Challenge (Amazon)', href: '/projects/amazon-valuation-model' }],
  },
];
