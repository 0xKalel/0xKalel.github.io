import { evidence } from './evidence';

// Single source of truth for every CV variant and the portfolio.
// Write a fact once, tag it, and let each role profile (roles.ts) pick and order it.
// Inline **bold** is supported in bullet text.

// 'customer': work done with the people who use the software (customers, customer care, ops).
export type Tag = 'lead' | 'ai' | 'founder' | 'freelance' | 'laravel' | 'frontend' | 'perf' | 'customer';

export interface Bullet {
  /** Lets a tailored CV name this bullet (Role.pick). */
  id?: string;
  text: string;
  tags: Tag[];
  /** How strong the bullet is. Breaks ties when picking, and orders the picked bullets. Higher = earlier. */
  weight?: number;
}

export interface Entry {
  id: string;
  title: string;
  org: string;
  url?: string;
  location: string;
  period: string;
  intro?: string;
  stack?: string;
  bullets: Bullet[];
}

export const profile = {
  name: 'Khalil Hebachi',
  location: 'Annaba, Algeria (GMT+1)',
  // Remote only (Khalil, 26 Dec 2026): no relocation line anywhere.
  workMode: 'Remote since 2012',
  email: 'hebachikhalil@gmail.com',
  site: 'https://0xkalel.github.io',
  linkedin: 'https://www.linkedin.com/in/hebachi-khalil/',
  github: 'https://github.com/0xKalel',
  languages: 'Arabic (native), French (C2), English (C1)',
};

export const experience: Entry[] = [
  {
    id: 'storagepal',
    // The title StoragePal would confirm (Khalil, 23 Dec 2026). Never "Lead Developer" as the job title.
    title: 'Software Engineer',
    org: 'StoragePal',
    url: 'https://storagepal.fr',
    location: 'Paris, remote',
    period: 'Oct 2024 - present',
    intro:
      'Storage company with collection and delivery by partner vans.',
    stack: 'PHP (Neos Flow, Laravel), React, MariaDB, Redis, Stripe, AWS, Cloudflare, Google Maps, GA4, Gemini, Docker, CI/CD',
    // Broad bullets of similar weight, each joining related work. Every CV names the ones it shows (Role.pick),
    // so no CV shows the same item twice: 'orders' already names the assistant, so it never sits beside 'assistant',
    // and 'checkout' is 'orders' without it.
    bullets: [
      {
        id: 'own',
        // No "from planning to production support": Khalil rejects lists of what he does all day (24 Dec 2026).
        text: "Own all of StoragePal's software (website and booking bar, staff admin tool, warehouse app), plus its servers, analytics, and Google Ads.",
        tags: ['lead', 'founder', 'freelance', 'laravel'], weight: 10,
      },
      {
        // Forward-deployed CV only. Timing, not cause: see evidence.storagepal.arrivalCallsDown.
        id: 'customers',
        // The customer care month: "for a month", no month named (Khalil, 26 Dec 2026).
        text: `Work with customers, customer care, the operations team, and the CEO every day. After I rewrote our emails, calls asking how to find the warehouse fell **${evidence.storagepal.arrivalCallsDown}** the next month.`,
        tags: ['customer'], weight: 9.8,
      },
      {
        // The releases and the orders share a timeline; the bullet claims the timing, not the cause.
        id: 'orders',
        text: `Launched new collection pricing, a one-page checkout, and an AI shopping assistant (Sep 2025 - Jul 2026). Orders were **${evidence.storagepal.ordersUp} higher** from Oct 2025 to Sep 2026 than the year before I joined (${evidence.storagepal.ordersUpNonLuggage} excluding luggage storage).`,
        tags: ['lead', 'founder', 'freelance'], weight: 9.5,
      },
      {
        // November 2026. Wording rules: section 7 of the platform upgrade brief (kept outside this repo)
        // ("no maintenance window", never "zero downtime"; no order counts, no euros).
        id: 'upgrade',
        text: 'Upgraded the platform from **PHP 7.2 to 8.5** and moved it to new AWS servers in November 2026, with **no maintenance window** and no lost orders. I used AI coding agents and reviewed every change.',
        tags: ['lead', 'laravel', 'perf', 'ai', 'founder', 'freelance'], weight: 9.3,
      },
      {
        id: 'warehouse',
        text: 'Built the **warehouse app** end to end (Laravel, React) for checking in, finding, and returning boxes and furniture. Staff used it on **all 120 weekdays** from April 13 to September 25, 2026.',
        tags: ['lead', 'laravel', 'founder', 'frontend', 'freelance'], weight: 9,
      },
      {
        id: 'speed',
        text: `Cut the catalog's median server response from **${evidence.storagepal.responseBefore} to ${evidence.storagepal.responseAfter}** (local benchmark). An invoice export that never finished now runs in **${evidence.storagepal.upgrade.invoiceExport}**.`,
        tags: ['perf', 'lead', 'freelance', 'laravel'], weight: 8,
      },
      {
        // 'upgrade' plus the tests, for a CV that has to show a test pipeline. The pipeline runs the unit tests on
        // every push and before the deploy to test; stage and production ship that tested commit (the platform's
        // pipeline file, read 23 Dec 2026). The counts are the upgrade's (evidence.storagepal.upgrade).
        id: 'upgrade-tests',
        text: `Upgraded the platform from **PHP 7.2 to 8.5** and moved it to new AWS servers in November 2026, with **no maintenance window** and no lost orders. I used AI coding agents and reviewed every change. Unit tests went from **${evidence.storagepal.upgrade.testsBefore} to ${evidence.storagepal.upgrade.testsAfter}**, and the pipeline runs them before every deploy.`,
        tags: [],
      },
      {
        // 'warehouse' with Laravel in bold and the tests, for a Laravel role. The test count and its date are the
        // case study's (work/sps): run by hand, outside CI, so never "a test pipeline" for this app.
        id: 'warehouse-laravel',
        text: 'Built the **warehouse app** end to end with **Laravel** and React, for checking in, finding, and returning boxes and furniture. Staff used it on **all 120 weekdays** from April 13 to September 25, 2026, and the code had 659 test methods as of September 15.',
        tags: [],
      },
      {
        text: 'Kept the **AI shopping assistant** inside business rules: the server checks its suggested cart and sets the prices.',
        tags: ['ai', 'founder', 'frontend'], weight: 5,
      },
      // The five below have no tags: a CV shows them only by naming them (Role.pick).
      {
        // 'orders' without the assistant, for a CV that gives the assistant its own bullet (no item twice).
        id: 'checkout',
        text: `Launched new collection pricing and a **one-page checkout** (Sep - Dec 2025). Orders were **${evidence.storagepal.ordersUp} higher** from Oct 2025 to Sep 2026 than the year before I joined (${evidence.storagepal.ordersUpNonLuggage} excluding luggage storage).`,
        tags: [],
      },
      {
        // The share: see evidence.storagepal.assistantOrderShare. It says who used the assistant, not what caused the order.
        id: 'assistant',
        text: `Built the **AI shopping assistant**: a customer describes or photographs what they want to store and gets a basket, and the server checks every item and sets the prices. Since August 2026, about **${evidence.storagepal.assistantOrderShare}** came from a customer who used it.`,
        tags: [],
      },
      {
        // It is a CRM, not an "inbox" (Khalil, 22 Dec 2026). Customer email runs on it since 18 Dec 2026; chat and
        // the call log are built and switched off. The MCP server is the team's read-only connector to the production database.
        id: 'tools',
        text: "Built the team's own tools: a **CRM** to replace HubSpot, live for customer email since December 2026, and an **MCP server** that lets customer care, accounting, and operations ask Claude about customers, orders, and invoices (read-only, by role, audited).",
        tags: [],
      },
      {
        // The public site moved from WordPress to the platform on 17 Nov 2026; the booking bar is on the homepage and the landing pages.
        id: 'site',
        // New site 17 Nov 2026; the booking bar live 9 Dec 2026 (never "November" for the bar).
        text: 'Moved the website off WordPress in November 2026, and built its **booking bar** in December: five booking pages in one, with no sign-in or checkout page.',
        tags: [],
      },
      {
        // No result figure yet: orders are credited to the click date and keep arriving for about three weeks, so the
        // six weeks after the fixes (4 Nov - 15 Dec 2026) can be read in early January 2027. Never write that ads
        // brought more orders: all orders rose in that window, the orders credited to ads did not.
        // The checks cover the changes Claude prepares; other logins can still change the account by hand.
        id: 'ads',
        // The MCP server is the growth engine (read-only: Ads, Search Console, GA4, the orders database; checked in its code, 23 Dec 2026).
        // Never "my first changes went too fast" as the way in (Khalil, 23 Dec 2026), and never "not on Google's estimates".
        text: "Took over **Google Ads** in October 2026 and run it from data through **my own MCP server** (Google Ads, Search Console, GA4, our orders database): made the paid order the goal, recorded each order's source on our own server, and had Claude prepare each change behind **checks in code and my approval**.",
        tags: [],
      },
    ],
  },
  {
    id: 'atlas',
    title: 'Senior Full-Stack Developer',
    org: 'Atlas Web Solutions',
    location: 'Morocco, remote',
    period: 'Jul 2023 - Aug 2024',
    bullets: [
      {
        text: 'Launched **5+ AI products**, including Autoreels.ai, serving **600+ daily active users**.',
        tags: ['ai', 'founder', 'freelance', 'laravel'],
        weight: 10,
      },
      {
        text: 'Built an FFmpeg video pipeline running **20+ concurrent jobs**, with generation time **under one minute**.',
        tags: ['ai', 'perf', 'laravel'],
        weight: 8,
      },
      {
        text: 'Integrated **8+ AI and media APIs** through Laravel queues, plus social publishing.',
        tags: ['ai', 'laravel'],
        weight: 7,
      },
      {
        text: 'Integrated Stripe, Lemon Squeezy, and PayPal subscriptions with credit and quota systems.',
        tags: ['founder', 'freelance'],
        weight: 4,
      },
    ],
  },
  {
    id: 'singularity',
    title: 'Senior Full-Stack Developer',
    org: 'Singularity Creations',
    location: 'Estonia, remote',
    period: 'Dec 2022 - May 2023',
    // A stack line on an older job only where it says what the bullets do not: Laravel in production, as Khalil
    // confirmed on 23 Dec 2026 (Singularity and Mawaki3 yes; Aviadmin and Black and Yellow no; Atlas names it in a bullet).
    // Five stack lines pushed three CVs to a third page.
    stack: 'PHP, Laravel, MySQL',
    bullets: [
      {
        text: 'Improved application performance by **60%** through MySQL query and index tuning.',
        tags: ['perf', 'lead', 'freelance', 'laravel'],
        weight: 8,
      },
      {
        text: 'Delivered **10 production features**, including dynamic PDF generation, and modernized a legacy codebase.',
        tags: ['freelance', 'laravel'],
        weight: 5,
      },
    ],
  },
  {
    id: 'aviadmin',
    title: 'Full-Stack Developer (contract)',
    org: 'Aviadmin',
    location: 'Denmark, remote',
    period: 'Jul 2020 - Jun 2022',
    bullets: [
      {
        text: 'Cut calendar load time from **34 s to 0.3 s**.',
        tags: ['perf', 'lead', 'freelance', 'frontend'],
        weight: 10,
      },
      {
        text: 'Migrated a PHP 5.4 codebase to PHP 7 and rebuilt the frontend in Vue with reusable components.',
        tags: ['freelance', 'frontend', 'lead'],
        weight: 6,
      },
      {
        text: 'Built document expiration controls and a learning content management system.',
        tags: ['freelance'],
        weight: 3,
      },
    ],
  },
  {
    id: 'blackyellow',
    title: 'Full-Stack Developer',
    org: 'Black and Yellow',
    location: 'United Kingdom, remote',
    period: 'Jan 2018 - Jun 2020',
    bullets: [
      {
        id: 'ticketing',
        text: 'Shipped a ticketing system used by **major UK retailers**.',
        tags: ['freelance', 'founder', 'lead'],
        weight: 8,
      },
      {
        text: 'Built lightweight in-house PHP and JavaScript frameworks for secure enterprise apps.',
        tags: ['lead'],
        weight: 6,
      },
      {
        id: 'cicd',
        text: 'Introduced Docker and CI/CD pipelines across environments.',
        tags: ['lead', 'freelance'],
        weight: 5,
      },
    ],
  },
  {
    id: 'mawaki3',
    title: 'Co-founder and Technical Director',
    org: 'Mawaki3 Development Agency',
    location: 'Algeria',
    period: 'Jun 2012 - Jan 2018',
    stack: 'PHP, Laravel',
    bullets: [
      {
        text: 'Grew the agency from **2 to 7 developers** and delivered **300 projects** for clients around the world through freelancer.com, plus direct client work.',
        tags: ['founder', 'lead', 'freelance'],
        weight: 10,
      },
      {
        text: 'Set coding standards and QA processes, and mentored junior developers.',
        tags: ['lead'],
        weight: 5,
      },
    ],
  },
];

export const projects: Entry[] = [
  {
    id: 'ravenclip',
    title: 'Founder',
    org: 'RavenClip',
    url: 'https://ravenclip.com',
    location: 'Own product',
    period: 'May 2026 - present',
    intro:
      'Turns news into narrated videos for TikTok and YouTube. I build and run it alongside full-time work.',
    stack: 'Laravel, React, TypeScript, Redis, MariaDB, FFmpeg, Node/Skia, Gemini, speech and media APIs',
    bullets: [
      {
        text: `Reached the first external paying customer **${evidence.ravenclip.daysToCustomer} days** after the first commit; **${evidence.ravenclip.customers} paying customers** as of September 26, 2026.`,
        tags: ['founder', 'freelance', 'ai', 'lead'],
        weight: 10,
      },
      {
        // Queues: Redis with Horizon, a systemd service on the server (config/horizon.php and scripts/deploy.sh, read 23 Dec 2026).
        text: 'Built a **video pipeline that resumes after failures** on Laravel queues (Redis, Horizon), with saved stages, locks to prevent duplicate work, parallel voice and visuals, and backup providers.',
        tags: ['ai', 'lead', 'founder'],
        weight: 9,
      },
      {
        // Outside data: news from RSS feeds and GDELT, match data from API-Football (app/News, app/Sports).
        text: 'Pulled news from RSS feeds and match data from a football API, so on-screen numbers come from data sources, not the model. Added checks on AI output structure and tracked API cost per video.',
        tags: ['ai', 'founder'],
        weight: 8,
      },
      {
        text: 'Built a Node/Skia and FFmpeg renderer, with regression tests for rendering, generation, and publishing.',
        tags: ['ai', 'perf'],
        weight: 5,
      },
      {
        text: 'Added subscriptions, passkeys, social publishing, and analytics.',
        tags: ['founder', 'freelance', 'frontend'],
        weight: 6,
      },
    ],
  },
];

export interface SkillGroup {
  id: 'ai' | 'backend' | 'frontend' | 'infra' | 'practice';
  label: string;
  items: string;
}

export const skills: SkillGroup[] = [
  {
    id: 'ai',
    label: 'AI engineering',
    items:
      'LLM workflows, output checks, failure recovery, backup providers, cost tracking, text-to-speech, speech-to-text, MCP servers, Claude Code, Codex',
  },
  {
    id: 'backend',
    label: 'Backend',
    items: 'PHP 8, Laravel 5 to 13, Neos Flow, Symfony, Node.js, REST APIs, Redis queues (Horizon), Stripe',
  },
  {
    id: 'frontend',
    label: 'Frontend',
    items: 'React 19, TypeScript, Inertia, Vue, Next.js, Astro, Tailwind, PWA',
  },
  {
    id: 'infra',
    label: 'Infrastructure',
    items: 'MySQL and MariaDB, Redis, PostgreSQL, Docker, CI/CD (Bitbucket Pipelines), AWS (EC2, RDS, S3, CloudFront), Cloudflare, Linux, Nginx, FFmpeg, GA4 and GTM',
  },
  {
    id: 'practice',
    label: 'Engineering',
    items: 'Product scoping, prioritization, architecture, caching, code review, PHPUnit and Pest, static analysis, technical leadership',
  },
];

export const education = {
  degree: 'MSc in Computer Science',
  school: 'Badji Mokhtar University, Annaba',
  year: '2012',
  focus: 'Software engineering, distributed systems',
};
