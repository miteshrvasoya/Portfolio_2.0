export const profile = {
  name: 'Mitesh Vasoya',
  handle: 'mitesh',
  role: 'Software Engineer',
  location: 'Ahmedabad, India',
  email: 'mrvasoya2001@gmail.com',
  phone: '+91 7096141814',
  github: 'https://github.com/miteshrvasoya',
  linkedin: 'https://linkedin.com/in/mitesh-vasoya',
  resume: '/Mitesh_Vasoya_Software_Engineer_Resume.pdf',
  summary:
    'Software engineer with 2.7 years building fault-tolerant backend systems — payment gateways, idempotent APIs and queue-based payout infrastructure moving real money — and shipping AI products on the side.',
};

export const roles = [
  'backend systems',
  'payment infrastructure',
  'distributed queues',
  'AI-powered products',
];

export const stats = [
  { value: '₹4Cr+', label: 'disbursed via systems I built' },
  { value: '2.7y', label: 'shipping production code' },
  { value: '4', label: 'payment gateways integrated' },
  { value: '0', label: 'duplicate payouts' },
];

export const traits = [
  'idempotent-apis',
  'fintech',
  'postgresql',
  'bullmq',
  'multi-tenant',
  'fault-tolerance',
  'real-time',
  'system-design',
];

export const techStack = [
  { file: 'languages', items: ['TypeScript', 'JavaScript', 'SQL', 'Python'] },
  { file: 'backend', items: ['Node.js', 'Express.js', 'FastAPI', 'REST API Design', 'Microservices'] },
  { file: 'databases', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Query Optimization', 'Perf Tuning'] },
  { file: 'infra', items: ['Redis', 'BullMQ', 'Distributed Systems', 'Async Processing', 'Caching'] },
  { file: 'payments', items: ['Cashfree', 'Paytm', 'Easebuzz', 'PhonePe', 'Webhooks', 'Reconciliation'] },
  { file: 'observability', items: ['Sentry', 'Structured Logging', 'Monitoring', 'Error Tracking'] },
  { file: 'ai', items: ['Autonomous Agents', 'LLM Pipelines', 'Voice / STT', 'Knowledge Ingestion', 'MCP'] },
  { file: 'frontend', items: ['React', 'Next.js', 'Expo / React Native', 'Three.js', 'Tailwind'] },
] as const;

export interface Commit {
  hash: string;
  title: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  changes: string[];
}

export const experience: Commit[] = [
  {
    hash: 'a4c91e2',
    title: 'Backend Engineer (SDE-II)',
    company: 'eVitalRx',
    location: 'Ahmedabad, India',
    period: 'Feb 2025 — Present',
    current: true,
    changes: [
      'Leading architecture of payment infrastructure handling ₹4Cr+ total disbursements and ₹8Mn/month partner settlements.',
      'Designed queue-based payout execution on Redis / BullMQ for retryable, fault-tolerant payment processing.',
      'Mentoring junior engineers on system design, idempotency patterns and API reliability.',
    ],
  },
  {
    hash: '7f03bd9',
    title: 'Backend Engineer (SDE-I)',
    company: 'eVitalRx',
    location: 'Ahmedabad, India',
    period: 'Aug 2023 — Jan 2025',
    changes: [
      'Integrated Cashfree, Paytm, Easebuzz and PhonePe for payment collection and vendor payouts.',
      'Built idempotent APIs and webhook handlers that eliminated duplicate transaction processing.',
      'Designed validation & reconciliation flows keeping transactions, payouts and ledger records consistent.',
      'Cut PostgreSQL query time by 40% through indexing and query optimisation.',
      'Set up Sentry-based proactive monitoring and error tracking.',
    ],
  },
  {
    hash: '1e5d0a7',
    title: 'Junior Web Developer (MERN)',
    company: 'DUIUX Infotech',
    location: 'Surat, India',
    period: 'Dec 2022 — Aug 2023',
    changes: [
      'Built REST APIs and business workflows for e-commerce and booking platforms.',
      'Shipped real-time, bidirectional features with Socket.IO.',
      'Implemented secure authentication and role-based access control.',
    ],
  },
];

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  live?: string;
  github?: string;
  status: 'live' | 'building' | 'shipped' | 'archived';
  kind: 'personal' | 'open-source' | 'client';
  category: 'ai' | 'fintech' | 'tools';
  featured?: boolean;
  pipeline?: string[];
}

export const projects: Project[] = [
  {
    slug: 'tryk',
    name: 'Tryk',
    tagline: 'AI-powered customer support platform',
    description:
      'My personal product: a plug-and-play AI support platform that lets businesses and Shopify merchants deploy conversational assistants trained on their own knowledge base — embedded with a single script tag.',
    highlights: [
      'Multi-tenant backend architecture with per-workspace isolation and widget keys.',
      'Knowledge ingestion pipelines that turn docs & store data into a queryable knowledge base.',
      'Scalable query routing and response generation behind an embeddable chat widget.',
      'Explored payment routing that picks the optimal gateway by latency and success rate.',
    ],
    tech: ['Node.js', 'TypeScript', 'PostgreSQL', 'LLMs', 'Shopify'],
    live: 'https://tryk.in',
    github: 'https://github.com/tryk-ai/tryk',
    status: 'live',
    kind: 'personal',
    category: 'ai',
    featured: true,
    pipeline: ['widget.js', 'api gateway', 'tenant router', 'knowledge base', 'llm'],
  },
  {
    slug: 'airhail',
    name: 'AirHail',
    tagline: 'Voice control for any web app',
    description:
      'An SDK plus voice server that lets users say "open unpaid invoices from Apex last month" instead of clicking through menus. Drop in a script tag, register your screens, and it works with ERP, billing, CRM or school software.',
    highlights: [
      'Only calls functions the app registers, as the logged-in user, with that user\'s permissions.',
      'Instant commands without a model; harder ones fall back to an LLM. Hinglish and Hindi supported.',
      'Confirmation step before any write, background jobs for long reports, Ctrl+K typed mode.',
      'Customer portal with success-rate and latency metrics, plus a browser extension for apps you can\'t change.',
    ],
    tech: ['Python', 'PostgreSQL', 'Gemini', 'JavaScript SDK', 'Next.js'],
    github: 'https://github.com/miteshrvasoya/ParaGlide',
    status: 'building',
    kind: 'personal',
    category: 'ai',
  },
  {
    slug: 'evolvr',
    name: 'Evolvr',
    tagline: 'Autonomous AI social-media agent',
    description:
      'A closed-loop agent that runs an Instagram account like a full-time strategist: it sets a measurable strategy, creates content grounded in evidence, publishes through official APIs, measures results and revises the plan.',
    highlights: [
      'Decision loop: goal → strategy → create → publish → measure → learn → revise.',
      'Autonomy policy separating auto-approved actions from ones that need the owner.',
      'Simulation mode with a fake Instagram adapter to test the full loop safely.',
    ],
    tech: ['TypeScript', 'Fastify', 'Next.js', 'BullMQ', 'PostgreSQL', 'Claude API'],
    status: 'building',
    kind: 'personal',
    category: 'ai',
  },
  {
    slug: 'mailos',
    name: 'MailOS',
    tagline: 'AI email processing system',
    description:
      'An AI-driven inbox that classifies, prioritises and digests 100–300 emails per user per day, extracting tasks into a structured daily summary. Connects to Gmail and Outlook.',
    highlights: [
      'Reduced inbox noise by ~80% with intent classification & prioritisation.',
      'Email-intelligence pipelines with <3s processing latency.',
      'Gmail API and Outlook OAuth connect flows.',
    ],
    tech: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL', 'OpenAI'],
    live: 'https://mailos.in',
    github: 'https://github.com/miteshrvasoya/MailOS',
    status: 'live',
    kind: 'personal',
    category: 'ai',
  },
  {
    slug: 'interrogation-room',
    name: 'Interrogation Room',
    tagline: 'AI agents solve crimes in 3D',
    description:
      'Autonomous AI agents investigate, interrogate and try fictional crimes in a cinematic 3D world. Watch recorded cases, predict the outcome with virtual points, or seat your own agents.',
    highlights: [
      'No backend: the simulation engine runs in the browser; cases and agents are JSON.',
      'Agents use a built-in reasoner or your own Anthropic / OpenAI-compatible key.',
      'Shareable links to exact moments, resumable runs, end-to-end invariant tests.',
    ],
    tech: ['TypeScript', 'Three.js', 'Vite', 'Claude API'],
    github: 'https://github.com/miteshrvasoya/IR-2',
    status: 'shipped',
    kind: 'open-source',
    category: 'ai',
  },
  {
    slug: 'hisaab',
    name: 'Hisaab',
    tagline: 'Amazon India seller reconciliation',
    description:
      'Ingests Seller Central reports, builds an order-level money ledger and reconciles every settlement to the paisa — then finds recoverable money and shows true profit.',
    highlights: [
      'Audits fees against versioned rate tables.',
      'Flags refunds without returns, lost inventory, wrong fees and duplicate charges.',
      'Read-only by design: claim drafts are text the seller copies.',
    ],
    tech: ['TypeScript', 'Express', 'Next.js', 'MongoDB'],
    status: 'live',
    kind: 'personal',
    category: 'fintech',
  },
  {
    slug: 'pfinanc',
    name: 'PFinanc',
    tagline: 'Self-hosted family finance manager',
    description:
      'Ledger-correct accounts, multi-asset portfolio tracking, statement import and an optional AI advisor — on web and mobile, with data in your own PostgreSQL.',
    highlights: [
      'Balances derived from confirmed credits and debits, with first-class transfers.',
      'Stocks, mutual funds, FDs, EPF/PPF/NPS with XIRR and FIFO cost basis.',
      'Android SMS transaction detection and a read-only MCP server for AI assistants.',
    ],
    tech: ['TypeScript', 'Express', 'PostgreSQL', 'Next.js', 'Expo'],
    github: 'https://github.com/miteshrvasoya/PFinanc',
    status: 'building',
    kind: 'open-source',
    category: 'fintech',
  },
  {
    slug: 'quantlens',
    name: 'QuantLens',
    tagline: 'Stock analysis platform for NSE/BSE',
    description:
      'An educational stock-analysis platform: portfolio check-ups, stock screening, news-impact mapping, IPO tracking and back-tested swing calls, with a Simple / Advanced mode.',
    highlights: [
      'Read-only Angel One holdings import, including family portfolios.',
      'Headlines mapped to companies they may help or hurt via an editable rule file.',
      'Chrome extension captures stock calls from X and tests what the price did next.',
    ],
    tech: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL', 'Chrome Extension'],
    github: 'https://github.com/miteshrvasoya/Sentineal',
    status: 'building',
    kind: 'open-source',
    category: 'fintech',
  },
  {
    slug: 'trendbridge',
    name: 'TrendBridge',
    tagline: 'Catch global trends before India',
    description:
      'Finds products trending abroad before they peak in India, scores India-readiness and compares import vs local-manufacture economics — using only free data sources.',
    highlights: [
      'Queue-driven connectors (Google Trends, news, trade press) with circuit breakers.',
      'Python analytics service for scoring, with measured back-test lags.',
      'Festival gift finder filtering out trends already saturated in India.',
    ],
    tech: ['TypeScript', 'Fastify', 'BullMQ', 'PostgreSQL', 'Python'],
    github: 'https://github.com/miteshrvasoya/TrendSort',
    status: 'building',
    kind: 'open-source',
    category: 'tools',
  },
  {
    slug: 'archfolio',
    name: 'ArchFolio',
    tagline: 'Architect portfolio + Plan-to-3D',
    description:
      'Portfolio and practice dashboard for an architecture studio, with an in-browser tool that turns a floor plan into a furnished, walkable 3D model.',
    highlights: [
      'Procedural furniture and site models built from three.js primitives — no downloaded assets.',
      'Rule-based interior designer and eye-level walkthrough.',
      'Private dashboard for clients, projects, agreements and payments.',
    ],
    tech: ['Next.js', 'Three.js', 'TypeScript'],
    github: 'https://github.com/miteshrvasoya/ArchFolio',
    status: 'building',
    kind: 'client',
    category: 'tools',
  },
  {
    slug: 'tracscore',
    name: 'TracScore',
    tagline: 'Real-time cricket analytics',
    description:
      'A real-time cricket platform with live score updates and full tournament management.',
    highlights: [
      'Redis caching cut database load by ~60% on read-heavy endpoints.',
      'Complete match orchestration and player performance analytics.',
    ],
    tech: ['Node.js', 'PostgreSQL', 'Redis', 'Real-Time'],
    github: 'https://github.com/miteshrvasoya/tracscore_backend',
    status: 'archived',
    kind: 'open-source',
    category: 'tools',
  },
];

export const education = {
  degree: 'B.E. Computer Engineering',
  institution: 'Gujarat Technological University',
  period: '2019 — 2023',
  location: 'Surat, India',
  grade: '8.38 / 10 CGPA',
  coursework: ['Core CS Fundamentals', 'DBMS & Networks', 'Data Structures & Algorithms'],
};

export const posts = [
  {
    title: 'From a For-Loop to a Fault-Tolerant Payout System (₹70L/month, 0 Duplicate Payments)',
    description:
      'How we moved from a fragile loop-based payout system to a reliable, idempotent and traceable architecture — processing ₹70L/month with zero duplicate payments.',
    url: 'https://dev.to/miteshvasoya/from-a-for-loop-to-a-fault-tolerant-payout-system-70lmonth-0-duplicate-payments-4cfp',
    tags: ['fintech', 'system-design', 'architecture', 'backend'],
    date: 'May 2026',
    readTime: '8 min',
    platform: 'DEV.to',
  },
];
