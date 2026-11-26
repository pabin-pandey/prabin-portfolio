/** Education, academic honors and the CFA Program. */

export type Degree = {
  id: string;
  institution: string;
  school?: string;
  degree: string;
  location: string;
  completed: string;
  gpa: string;
  honors: { title: string; detail?: string }[];
  coursework?: string[];
};

export const degrees: Degree[] = [
  {
    id: 'temple',
    institution: 'Temple University',
    school: 'Fox School of Business',
    degree: 'Master of Science in Financial Analysis',
    location: 'Philadelphia, PA',
    completed: 'May 2026',
    gpa: '3.98 / 4.00',
    honors: [
      { title: 'Dean’s Excellence Award', detail: 'Fox School of Business' },
      { title: 'Beta Gamma Sigma', detail: 'International Business Honor Society — Member' },
    ],
    coursework: [
      'Corporate Value Management',
      'Asset Pricing',
      'Derivative Valuation',
      'M&A Modeling',
      'Private Equity and Credit',
      'Investment Management',
      'Financial Econometrics',
      'Financial Time Series',
      'Machine Learning in Finance',
      'Data Science in Finance',
      'AI in Portfolio Management',
      'Generative AI in Finance',
    ],
  },
  {
    id: 'tribhuvan',
    institution: 'Tribhuvan University',
    school: 'Tribhuvan Multiple Campus',
    degree: 'Bachelor of Business Administration',
    location: 'Palpa, Nepal',
    completed: 'December 2023',
    gpa: '3.81 / 4.00',
    honors: [
      { title: 'Valedictorian', detail: 'Tribhuvan Multiple Campus' },
      { title: 'Top performance', detail: '7th and 8th semesters of the BBA program' },
    ],
  },
];

export const cfaStatus = {
  levelOne: 'Passed Level I of the CFA Program',
  levelTwo: 'Level II Candidate in the CFA Program',
  disclaimer:
    'CFA® and Chartered Financial Analyst® are registered trademarks owned by CFA Institute. Prabin Pandey is not a CFA charterholder.',
};

export const testimonial = {
  quote:
    'Prabin ranks among the very top graduates of our MS in Financial Analysis program, with a rare breadth spanning investment banking, investment management, and advanced AI applications in finance. He has the acclaimed talent, drive, and creativity to thrive in today’s demanding financial landscape.',
  name: 'Dr. John Soss',
  role: 'Faculty, Fox School of Business, Temple University',
};
