import { site } from '@/content/site';
import { degrees } from '@/content/education';
import { flagship } from '@/content/experience';

/** schema.org Person — the core entity for search engines. */
export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${site.url}/#person`,
  name: site.name,
  url: site.url,
  image: `${site.url}/og/default.png`,
  jobTitle: flagship.title,
  worksFor: { '@type': 'Organization', name: flagship.organization },
  description: site.description,
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Philadelphia', addressRegion: 'PA', addressCountry: 'US' },
  alumniOf: degrees.map((d) => ({
    '@type': 'CollegeOrUniversity',
    name: d.institution,
    ...(d.school ? { department: { '@type': 'Organization', name: d.school } } : {}),
  })),
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: 'Master of Science in Financial Analysis',
      recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Temple University' },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: 'Bachelor of Business Administration',
      recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Tribhuvan University' },
    },
  ],
  award: [
    'Dean’s Excellence Award, Fox School of Business, Temple University',
    'Beta Gamma Sigma International Business Honor Society — Member',
    'Valedictorian, Tribhuvan Multiple Campus, Tribhuvan University',
  ],
  knowsAbout: [
    'Financial analysis',
    'Financial modeling',
    'Discounted cash flow valuation',
    'Investment research',
    'Private equity',
    'Derivatives pricing',
    'Portfolio analytics',
    'Financial reconciliation',
    'Treasury operations',
    'Python',
    'SQL',
    'Excel VBA',
    'Financial automation',
  ],
  sameAs: [site.linkedin, site.github],
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: site.url,
  name: site.name,
  description: site.description,
  inLanguage: 'en-US',
  publisher: { '@id': `${site.url}/#person` },
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path === '/' ? '' : it.path}`,
    })),
  };
}
