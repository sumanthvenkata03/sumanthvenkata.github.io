// All site copy — single source of truth, ported verbatim from legacy index.html.
// Strings containing inline <b> markup are rendered via a small RichText helper
// (trusted static content) so the original emphasis is preserved exactly.

export interface StatItem {
  target: number;
  decimals: number;
  suffix: string;
  label: string;
}

export const HERO = {
  bgImage: '/laptopBackground.jpg',
  photo: '/mypic.jpg',
  greetingPre: 'Hello, I’m ',
  accent: 'Sumanth',
  rest: 'Venkata',
  role: 'Senior Software Engineer · Web Applications · Micro-Frontends · APIs · Microsoft 365 / Power Automate · Federal (CMS)',
  stats: [
    { target: 8, decimals: 0, suffix: '+', label: 'Years experience' },
    { target: 1.3, decimals: 1, suffix: 'M+', label: 'Annual sessions' },
    { target: 10, decimals: 0, suffix: '×', label: 'Faster builds' },
  ] as StatItem[],
  aboutHeading: 'Few lines about me',
  aboutParagraphs: [
    'I’m a <b>software engineer</b> with 8 years of professional IT experience delivering enterprise and federal web applications end to end — from UI and APIs through CI/CD, security, and accessibility. Since 2019 I’ve worked on <b>CMS’s QualityNet Platform</b> (with Cadmus Group), a federal healthcare system whose data drives Medicare value-based purchasing and reimbursement decisions worth billions.',
    'On QualityNet I architected the <b>Module Federation micro-frontend platform</b> (Vite), built the shared component library, authored the Jenkins / Docker pipeline functions, own <b>Section 508 / WCAG</b> compliance, and lead and mentor developers across <b>React and Angular</b> codebases.',
    'Earlier, I delivered <b>SharePoint Online and Microsoft Flow (now Power Automate)</b> solutions for UnitedHealth Group / Optum — intake forms, tiered approval workflows, configuration-driven routing, template-based document generation, and records retention. I’m also building <b>AI into real products</b> with the Anthropic Claude API, prompt engineering, and schema-validated structured outputs. Open to senior, lead, and principal front-end and full-stack roles, remote or in the DC metro area.',
  ],
};

export const SECTION = {
  about: {
    bgImage: '/aboutMeBackgroundImage.jpg',
    title: 'About Me',
    role: 'Software engineer with 8 years of experience delivering enterprise and federal web applications.',
    skillsHeading: 'Technical Skills',
    educationHeading: 'Education',
  },
  work: {
    bgImage: '/workTieImage.jpg',
    title: 'Experience',
    role: 'Overview of my recent work',
  },
  projects: {
    bgImage: '/laptopBackground.jpg',
    title: 'Projects',
    role: 'A few things I’ve built end-to-end',
  },
  contact: {
    bgImage: '/connectMe.jpg',
    title: 'Contact Me',
    role: 'I’m open to senior / lead / principal front-end and full-stack roles — remote or DC-metro. Let’s talk.',
  },
};

export interface ExperienceItem {
  title: string;
  company: string;
  companySuffix?: string;
  period: string;
  context: string;
  bullets: string[];
  side: 'left' | 'right';
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    title: 'Senior UI / Front-End Engineer',
    company: 'Cadmus Group — CMS',
    period: 'Mar 2019 – Present • Reston, VA (Remote)',
    context:
      'QualityNet Platform (QNP) — CMS’s secure federal healthcare-quality-reporting platform across six mandated programs; ~1.3M+ sessions and 3.8M+ pageviews/year; built to HIPAA, Section 508, and FedRAMP / FISMA standards.',
    bullets: [
      'Architected a <b>Module Federation</b> micro-frontend platform (Vite) hosting multiple independently deployable React and Angular apps behind a shared authentication shell and a private design-system / component library (Storybook).',
      'Lead <b>React</b> development (React 18, Hooks, Context API, Redux, TypeScript) — translating Figma designs into reusable components and data dashboards that consume RESTful APIs.',
      'Built the React + TypeScript (Vite) front end for an internal <b>AI-powered semantic document-search</b> tool over CMS policy and measure PDFs — ranked results with source metadata, consuming a vector-search API (sentence-transformer embeddings + ChromaDB); tested with Vitest and Testing Library.',
      'Deliver and oversee <b>Angular</b> (through v20) reporting/admin apps using RxJS and NgRx.',
      'Cut production build times <b>~5–10×</b> by migrating to esbuild-based tooling; tuned bundling and load performance.',
      'Set front-end standards, run code reviews, and mentor developers; partner closely with UX in Figma.',
      'Front-end CI/CD: reusable Jenkins shared-library functions (Groovy), Docker / AWS ECS, SonarQube, and Section 508 quality gates.',
      'Deliver full <b>Section 508 / WCAG</b> accessibility (JAWS, NVDA, Axe).',
      'Client-side analytics and real-user monitoring across React and Angular apps — <b>Matomo, Datadog RUM, and New Relic Browser</b> — with router-driven page-view and custom event tracking.',
      'Engineer RESTful services with <b>Node.js and Express.js</b>; secured access with JWT and handled <b>OAuth 2.0 single sign-on</b> (token storage, refresh, and session expiration) in the shell application.',
    ],
    side: 'left',
  },
  {
    title: 'SharePoint / Microsoft Flow (Power Automate) Developer',
    company: 'UnitedHealth Group / Optum',
    companySuffix: ' (contract via Pioneer Consulting Services)',
    period: 'Jul 2018 – Feb 2019 • Hartford, CT',
    context:
      'Delivered the SharePoint Online, Microsoft Flow, and document layer behind BEACH (Benefit Eligibility and Coverage Hub) — the internal application through which employees raise and track eligibility and coverage requests against health-plan data covering copays, deductibles, and coinsurance.',
    bullets: [
      'Built the intake-to-determination workflow: <b>PowerApps and InfoPath</b> forms feeding <b>Microsoft Flow</b>, with tiered approval routing, status write-back to the case list, and automated Teams / Outlook notifications.',
      'Externalized the approver matrix into a <b>SharePoint configuration list</b> keyed by cost center, benefit class, and dollar threshold, so HR could re-route approvals and change thresholds without a developer.',
      'Replaced legacy <b>SharePoint 2010 and 2013 Designer workflows</b> with Flow equivalents built against the configuration lists rather than hard-coded conditions.',
      'Generated coverage-summary and eligibility letters from a <b>Word template</b> with Quick Parts bound to library columns; Flow created and filed each document by benefit year and employee group.',
      'Built a document-set and records-library pattern with <b>retention and versioning</b>, and kept every list under the 5,000-item list view threshold with indexed columns, filtered views, and narrow CAML / REST queries.',
      'Segregated HR and coverage PII through <b>SharePoint group permissions</b> mirroring the Azure AD group structure; produced enrollment and turnaround reporting in Excel Online and SharePoint list views.',
      'Configured all flows under a dedicated service account, wrote a runbook per flow, and trained two client administrators to take over maintenance.',
    ],
    side: 'right',
  },
];

export interface EducationItem {
  degree: string;
  school: string;
  schoolUrl: string;
  location: string;
  period: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Science, Computer Science',
    school: 'University of Central Missouri',
    schoolUrl: 'https://www.ucmo.edu',
    location: 'USA.',
    period: 'Aug 2016 – Dec 2017',
  },
  {
    degree: 'Bachelor of Science, Computer Science',
    school: 'Anna University',
    schoolUrl: 'https://www.annauniv.edu',
    location: 'India.',
    period: '2012 – 2016',
  },
];

export const CONTACT_DETAILS = {
  email: 'sumanth.techie9@gmail.com',
  phoneDisplay: '+1 815-496-0803',
  phoneHref: 'tel:+18154960803',
  location: 'Leesburg, VA',
};

export const RESUME_HREF = '/assets/resume/sumanth_venkata_resume.pdf';

export const SOCIAL = {
  github: 'https://github.com/sumanthvenkata03',
  linkedin: 'https://www.linkedin.com/in/sumanth-venkata-156690159/',
  email: 'sumanth.techie9@gmail.com',
};

const BASE_DESC =
  'Senior software engineer: React, Angular, TypeScript, micro-frontends, APIs, Microsoft 365 / Power Automate, accessibility, and AI-powered web apps.';

export interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
}

export const SEO: Record<string, RouteMeta> = {
  '/': {
    title: 'Sumanth Venkata • Senior Software Engineer',
    description: `Sumanth Venkata — ${BASE_DESC}`,
    canonical: 'https://sumanthvenkata.com/',
  },
  '/about': {
    title: 'About • Sumanth Venkata',
    description: `About Sumanth Venkata — ${BASE_DESC}`,
    canonical: 'https://sumanthvenkata.com/about/',
  },
  '/work': {
    title: 'Work • Sumanth Venkata',
    description: `Work experience of Sumanth Venkata — ${BASE_DESC}`,
    canonical: 'https://sumanthvenkata.com/work/',
  },
  '/projects': {
    title: 'Projects • Sumanth Venkata',
    description: `Projects by Sumanth Venkata — ${BASE_DESC}`,
    canonical: 'https://sumanthvenkata.com/projects/',
  },
  '/contact': {
    title: 'Contact • Sumanth Venkata',
    description: `Contact Sumanth Venkata — ${BASE_DESC}`,
    canonical: 'https://sumanthvenkata.com/contact/',
  },
};
