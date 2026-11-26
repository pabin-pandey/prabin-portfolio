/**
 * Single source of truth for identity, contact details and site-wide settings.
 * Update values here and they propagate to every page, the sitemap,
 * structured data and social metadata.
 */

export const site = {
  name: 'Prabin Pandey',
  url: 'https://www.prabinpandey.com',
  locale: 'en_US',
  /** Default <title> (homepage) and suffix used by inner pages. */
  title: 'Prabin Pandey — Financial Analysis, Investment Research & Finance Automation',
  titleSuffix: 'Prabin Pandey',
  description:
    'Prabin Pandey is a finance professional with an MS in Financial Analysis from Temple University’s Fox School of Business (GPA 3.98). He has passed CFA Level I, works in general ledger and treasury operations, and builds Python, SQL and VBA automation for financial workflows.',
  tagline: 'Financial analysis · Investment research · Finance automation',

  /** Contact & profiles — only details already published by Prabin. */
  email: 'prabin.pandey@temple.edu',
  linkedin: 'https://www.linkedin.com/in/prabin-pandey-1482362b7/',
  linkedinHandle: 'prabin-pandey-1482362b7',
  github: 'https://github.com/pabin-pandey',
  githubHandle: 'pabin-pandey',
  location: 'Philadelphia, PA',

  resume: {
    href: '/resume/Prabin_Pandey_Resume.pdf',
    /** Legacy URL kept alive so previously shared links still work. */
    legacyHref: '/resume/Prabin_Pandey_Resume_2026.pdf',
    updated: 'November 2026',
  },

  cfa: {
    /** Public credential issued by CFA Institute for passing Level I. */
    levelOneCredentialUrl:
      'https://credentials.cfainstitute.org/24088f49-c4f7-40bd-b4f4-1c2c5142d530#acc.uWxHGLBh',
    levelOnePassed: 'March 2026',
    /**
     * CFA Institute’s Standards of Practice ask candidates not to cite an
     * expected completion date for any level. The exam window is therefore
     * hidden by default; set to true if you decide to show it.
     */
    showLevelTwoExamWindow: false,
    levelTwoExamWindow: 'May 2027',
  },

  /** Optional integrations, enabled via environment variables at build time. */
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '',
    googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  },
} as const;

export const nav = [
  { href: '/about', label: 'About' },
  { href: '/experience', label: 'Experience' },
  { href: '/research', label: 'Research' },
  { href: '/projects', label: 'Projects' },
  { href: '/education', label: 'Education' },
  { href: '/contact', label: 'Contact' },
] as const;

export const footerNav = [
  { href: '/skills', label: 'Skills & Technology' },
  { href: '/blog', label: 'Writing' },
  { href: '/resume', label: 'Résumé' },
] as const;
