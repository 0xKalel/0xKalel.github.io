import type { SkillGroup, Tag } from './cv';

export type Section = 'experience' | 'projects' | 'skills' | 'education';

export interface RoleLink {
  label: string;
  href: string;
}

export interface Role {
  slug: string;
  /** Short name for the CV switcher. */
  label: string;
  headline: string;
  summary: string;
  /** Tags in priority order: earlier tags weigh more when ranking bullets. */
  focus: Tag[];
  /** Bullets kept per experience entry, by position (last value repeats). */
  bullets: number[];
  /** Bullets kept per project. */
  projectBullets: number;
  sections: Section[];
  skills: SkillGroup['id'][];
  /** Portfolio pages linked from this CV, in addition to the contact links. */
  links: RoleLink[];
  /** Replaces the profile's work-mode line on this CV. */
  workMode?: string;
  /** For an entry id, the bullet ids to show, in that order, instead of ranking by focus. */
  pick?: Record<string, string[]>;
}

export const roles: Role[] = [
  {
    // Was lead-fullstack until 26 Dec 2026 (Khalil: senior, not lead); astro.config redirects the old page and
    // scripts/pdf.mjs keeps the old PDF name.
    slug: 'senior-fullstack',
    label: 'Senior full-stack',
    headline: 'Senior Full-Stack Engineer, Laravel and React',
    summary:
      "I've built software since 2012, and at StoragePal I took over a live platform.",
    focus: ['lead', 'laravel', 'perf', 'frontend'],
    bullets: [5, 3, 2, 3, 3, 2],
    projectBullets: 4,
    pick: { storagepal: ['own', 'orders', 'site', 'tools', 'upgrade', 'warehouse', 'speed'] },
    sections: ['experience', 'projects', 'skills', 'education'],
    skills: ['backend', 'frontend', 'infra', 'ai', 'practice'],
    links: [
      { label: 'Case study: warehouse app', href: '/work/sps/' },
      { label: 'Case study: StoragePal platform', href: '/work/storagepal/' },
    ],
  },
  {
    slug: 'ai-engineer',
    label: 'AI engineer',
    headline: 'AI Product Engineer, Laravel and LLM applications',
    summary:
      'I build AI products with Laravel and React and spend most of my time on the parts around the model: recovering from failures and checking its output.',
    focus: ['ai', 'lead', 'founder', 'laravel'],
    bullets: [5, 3, 2, 3, 3, 2],
    projectBullets: 4,
    pick: { storagepal: ['own', 'checkout', 'assistant', 'ads', 'tools', 'upgrade', 'warehouse'] },
    sections: ['projects', 'experience', 'skills', 'education'],
    skills: ['ai', 'backend', 'frontend', 'infra', 'practice'],
    links: [
      { label: 'RavenClip (live)', href: 'https://ravenclip.com' },
      { label: 'How I work', href: '/how-i-work/' },
      { label: 'Case study: RavenClip', href: '/work/ravenclip/' },
    ],
  },
  {
    slug: 'founding-engineer',
    label: 'Founding engineer',
    headline: 'Founding Engineer, product development and launch',
    summary:
      'I co-founded a development agency in 2012 and started RavenClip in 2026. I ship small, then decide what comes next based on how people use it.',
    focus: ['founder', 'ai', 'lead', 'freelance'],
    bullets: [5, 3, 2, 3, 3, 2],
    projectBullets: 4,
    pick: { storagepal: ['own', 'orders', 'site', 'ads', 'tools', 'upgrade', 'warehouse'] },
    sections: ['projects', 'experience', 'skills', 'education'],
    skills: ['backend', 'frontend', 'ai', 'infra', 'practice'],
    links: [
      { label: 'RavenClip (live)', href: 'https://ravenclip.com' },
      { label: 'Case study: RavenClip', href: '/work/ravenclip/' },
      { label: 'Case study: StoragePal platform', href: '/work/storagepal/' },
    ],
  },
  {
    slug: 'freelance',
    label: 'Freelance',
    headline: 'Senior Full-Stack Developer, Laravel and React',
    summary:
      "I build new web apps and modernize slow, old ones. I've worked with clients worldwide since 2012.",
    focus: ['freelance', 'perf', 'laravel', 'frontend'],
    bullets: [5, 3, 2, 3, 3, 2],
    projectBullets: 4,
    pick: { storagepal: ['own', 'orders', 'site', 'tools', 'upgrade', 'warehouse', 'speed'] },
    sections: ['experience', 'projects', 'skills', 'education'],
    skills: ['backend', 'frontend', 'infra', 'ai', 'practice'],
    links: [
      { label: 'Selected work', href: '/#work' },
      { label: 'How I work', href: '/how-i-work/' },
    ],
  },
  {
    slug: 'forward-deployed',
    label: 'Forward deployed',
    headline: 'Forward Deployed Engineer, PHP, TypeScript, and SQL',
    summary:
      'Full-stack engineer who works next to the people using the software. At StoragePal I took over customer care for a month, then rewrote its emails and rebuilt its tools from what I saw.',
    // The focus tags rank the bullets of the entries without named ones (pick, below).
    focus: ['customer', 'founder', 'lead'],
    bullets: [5, 3, 2, 3, 3, 2],
    projectBullets: 4,
    pick: { storagepal: ['own', 'customers', 'tools', 'orders', 'ads', 'upgrade', 'warehouse'] },
    sections: ['experience', 'projects', 'skills', 'education'],
    skills: ['practice', 'backend', 'frontend', 'ai', 'infra'],
    links: [
      { label: 'Case study: StoragePal platform', href: '/work/storagepal/#work-next-to-the-people-who-use-it' },
      { label: 'Case study: warehouse app', href: '/work/sps/' },
      { label: 'How I work', href: '/how-i-work/' },
    ],
  },
  {
    slug: 'product-engineer',
    label: 'Product engineer',
    headline: 'Product Engineer, Laravel',
    summary:
      'I build products with Laravel and PHP and keep improving them after launch, by talking with the people who use them and measuring what changed. I work with AI coding agents every day and review what they write before it ships.',
    focus: ['customer', 'founder', 'lead', 'laravel'],
    // Older jobs get fewer bullets: the first page carries the recent work.
    bullets: [5, 4, 2, 2, 2, 1],
    projectBullets: 3,
    // StoragePal in the order a Laravel product role asks for it: scope, the Laravel app, PHP with tests and AI agents,
    // the people, then the funnel and its numbers, the tools, and the ads.
    // Black and Yellow: the pipelines line instead of the in-house frameworks one.
    pick: {
      storagepal: ['own', 'warehouse-laravel', 'upgrade-tests', 'customers', 'checkout', 'site', 'assistant', 'tools', 'ads'],
      blackyellow: ['ticketing', 'cicd'],
    },
    sections: ['experience', 'projects', 'skills', 'education'],
    skills: ['backend', 'frontend', 'ai', 'infra', 'practice'],
    links: [
      { label: 'Case study: StoragePal platform', href: '/work/storagepal/' },
      { label: 'Case study: warehouse app', href: '/work/sps/' },
      { label: 'How I work', href: '/how-i-work/' },
    ],
  },
];

export const defaultRole = roles[0];

export function getRole(slug: string): Role | undefined {
  return roles.find((r) => r.slug === slug);
}
