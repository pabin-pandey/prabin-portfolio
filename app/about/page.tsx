import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { pageMeta } from '@/lib/seo';
import { site } from '@/content/site';

export const metadata: Metadata = pageMeta({
  title: 'About',
  description:
    'Prabin Pandey’s background: a BBA valedictorian from Tribhuvan University, an MS in Financial Analysis from Temple University (GPA 3.98), and finance operations and automation experience — building toward investment research and capital markets.',
  path: '/about',
  type: 'profile',
});

export default function AboutPage() {
  return (
    <>
      <PageHead
        crumbs={[{ name: 'About', path: '/about' }]}
        eyebrow="About"
        title="From the ledger to the market"
        lede="I am a finance professional with a graduate degree in financial analysis, practical experience in accounting and treasury operations, and a habit of writing code to make financial work faster and more reliable."
      />
      <section className="section">
        <div className="container split">
          <aside>
            <dl className="contact-list" style={{ margin: 0 }}>
              {[
                ['Based in', site.location],
                ['Current role', 'Staff Accountant I, Flagship Financial Group'],
                ['Graduate degree', 'MS Financial Analysis, Temple University (Fox)'],
                ['CFA Program', 'Passed Level I · Level II candidate'],
                ['Focus', 'Investment research, valuation, capital markets'],
              ].map(([k, v]) => (
                <div key={k} style={{ padding: 'var(--space-4) 0', borderBottom: '1px solid var(--rule)' }}>
                  <dt className="label">{k}</dt>
                  <dd style={{ margin: 0, fontWeight: 500 }}>{v}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="prose">
            <h2>Foundations</h2>
            <p>
              I studied business administration at Tribhuvan University in Nepal, at Tribhuvan Multiple Campus, and
              graduated in December 2023 as valedictorian with a 3.81 GPA, including top performance in the final two
              semesters of the program. An internship at Global IME Bank gave me my first close look at how lending
              decisions are actually made — the reports, cost summaries and collateral files that sit behind a credit
              decision.
            </p>

            <h2>Graduate training in financial analysis</h2>
            <p>
              I moved to Philadelphia for the Master of Science in Financial Analysis at Temple University’s Fox School
              of Business and graduated in May 2026 with a 3.98 GPA, the Dean’s Excellence Award and membership in Beta
              Gamma Sigma. The program let me go deep on the work I want to do: corporate valuation, M&amp;A and private
              equity modeling, asset pricing, derivative valuation, financial econometrics and machine learning in
              finance.
            </p>
            <p>
              Much of what I built there is on this site — an integrated private equity recapitalization and covenant
              model, a segment-level DCF of Amazon, option pricing engines validated against Black-Scholes, and portfolio
              analytics in Python and R. I competed in the CFA Institute Research Challenge on Amazon, worked as an
              associate financial consultant building planning and portfolio-analysis models, and passed Level I of the
              CFA Program in 2026.
            </p>

            <h2>Why finance operations</h2>
            <p>
              Since September 2026 I have worked as a Staff Accountant at Flagship Financial Group, an auto-finance
              lender, across general ledger, treasury and cash management. Every day I reconcile millions of dollars of
              loan funding and collections across servicing, banking and ledger systems, and work with Treasury, Dealer
              Relations, Accounts Payable and Origination to resolve what doesn’t tie.
            </p>
            <p>
              It is a deliberate foundation. Seeing how cash really moves through a lending business — and where controls
              matter — sharpens the way I read financial statements and build models. It has also shown me how much
              finance work can be automated: I have written Excel VBA, Python, SQL and PowerShell tools for journal entry
              preparation, originations processing and reconciliation, estimated to save about 500 hours a year.
            </p>

            <h2>Where I’m headed</h2>
            <p>
              My long-term goal is investment-focused work — investment banking, private equity, hedge funds and
              institutional asset management — where rigorous analysis, clear judgment and good tooling compound. I am
              preparing for Level II of the CFA Program and continuing to build research and modeling work alongside my
              role.
            </p>
            <p>
              I am also interested in how AI changes analytical work. My view, set out in{' '}
              <Link href="/blog/when-the-output-looks-right-but-isnt">When the Output Looks Right but Isn’t</Link>, is that
              AI is a strong structural tool and a weak source of judgment, and that its outputs need the same validation
              as any other model.
            </p>

            <div className="btn-row" style={{ marginTop: 'var(--space-6)' }}>
              <Link className="btn" href="/experience">
                Experience
              </Link>
              <Link className="btn btn--ghost" href="/projects">
                Projects
              </Link>
              <Link className="btn btn--ghost" href="/contact">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
