/**
 * Professional experience.
 *
 * Confidentiality: descriptions are deliberately public-safe. They do not name
 * colleagues, internal account numbers, approval chains, bank procedures,
 * systems layouts or customer data. Keep it that way when editing.
 */

export type Achievement = { title: string; text: string };
export type Initiative = { name: string; status: 'Completed' | 'In testing' | 'In development' };

export type Role = {
  id: string;
  organization: string;
  organizationNote?: string;
  title: string;
  location?: string;
  start: string;
  end: string;
  current?: boolean;
  summary?: string;
  achievements?: Achievement[];
  bullets?: string[];
  initiatives?: Initiative[];
  focus?: string[];
  tools?: string[];
};

export const flagship: Role = {
  id: 'flagship',
  organization: 'Flagship Financial Group',
  organizationNote: 'Flagship Credit Acceptance',
  title: 'Staff Accountant I',
  location: 'Pennsylvania',
  start: 'September 2026',
  end: 'Present',
  current: true,
  summary:
    'General ledger, treasury and cash management for an auto-finance lender. I reconcile high-volume daily loan and cash activity, prepare journal entries and month-end reconciliations, and write automation that removes manual, error-prone steps from recurring workflows.',
  focus: ['General Ledger', 'Treasury & Cash Management', 'Reconciliations', 'Financial Reporting'],
  achievements: [
    {
      title: 'Financial process automation',
      text:
        'Built Excel VBA and scripting-based automations for recurring journal entry preparation and the matching ERP import file, daily loan originations processing, and payoff posting with built-in account and amount validation. My automation initiatives are estimated to save approximately 500 hours of manual work per year.',
    },
    {
      title: 'Treasury & reconciliation',
      text:
        'Reconcile approximately $2.8M–$4.7M in daily loan origination ACH activity across loan servicing, banking and general ledger systems; perform daily collections reconciliations, support treasury cash reporting, and investigate variances through to resolution.',
    },
    {
      title: 'Cross-functional financial operations',
      text:
        'Coordinate with Treasury, Dealer Relations, Accounts Payable and Origination teams to support funding and cash movement, resolve payment discrepancies, and trace duplicate or missing payments to their source.',
    },
    {
      title: 'Financial reporting & process improvement',
      text:
        'Prepare daily journal entries and month-end reconciliations, including fixed assets and prepaid expenses; use SQL to extract source data and build reconciliation tooling that strengthens reporting accuracy and operational controls.',
    },
  ],
  initiatives: [
    { name: 'Recurring journal entry and ERP import file automation', status: 'Completed' },
    { name: 'Daily loan originations automation', status: 'Completed' },
    { name: 'Payoff posting automation with account and amount validation', status: 'Completed' },
    { name: 'One-click general ledger account reconciliation runner', status: 'In development' },
    { name: 'Customer refund tracker', status: 'In development' },
    { name: 'Automated daily collections reconciliation workflow', status: 'In development' },
    { name: 'Prepaid expense reconciliation automation', status: 'In development' },
  ],
  tools: ['Excel VBA', 'Python', 'SQL', 'PowerShell', 'Sage (data extraction)', 'Excel automation'],
};

export const previousRoles: Role[] = [
  {
    id: 'sethi-clarity',
    organization: 'Sethi Clarity Advisers',
    title: 'Associate Financial Consultant',
    location: 'Philadelphia, PA',
    start: 'September 2025',
    end: 'December 2025',
    bullets: [
      'Built financial planning models simulating retirement income trajectories, net worth accumulation and multi-scenario contribution strategies for client portfolios.',
      'Developed analytical tools, including AI-assisted ones, to evaluate investment allocations and monitor client performance against benchmarks.',
      'Maintained client investment data in portfolio management software to support accurate performance reporting and audit-ready records.',
      'Designed and developed an internal financial planning website that brought these models into a single interface for data input and advisory analysis.',
    ],
  },
  {
    id: 'temple-ambler',
    organization: 'Temple University, Ambler Campus',
    title: 'IT Consultant',
    location: 'Ambler, PA',
    start: 'January 2025',
    // TODO(verify): end date. The previous site and résumé listed “Present”.
    end: '2026',
    bullets: [
      'Developed a Power BI dashboard analyzing visitor traffic patterns and resource utilization across campus facilities to support operational decision-making and reporting.',
    ],
  },
  {
    id: 'global-ime',
    organization: 'Global IME Bank',
    title: 'Customer Relations Intern',
    location: 'Palpa, Nepal',
    // TODO(verify): the old résumé says Mar–May 2023; the old website said Mar–May 2024.
    start: 'March 2023',
    end: 'May 2023',
    bullets: [
      'Prepared financial reports and cost summaries that informed management decisions on lending terms, product pricing and operational planning.',
      'Organized client documentation, tax records and collateral files to support audit readiness.',
      'Advised clients on banking, insurance and wealth management products.',
    ],
  },
];
