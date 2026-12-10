export type CaseStudySection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  items?: { title: string; text: string }[]
}

export type Project = {
  id: number
  title: string
  subtitle?: string
  kind: 'professional' | 'personal'
  company: string
  client?: string
  category: string
  description: string
  metrics: string
  features: string[]
  technologies: string[]
  period?: string
  status?: string
  location?: string
  stats?: { value: string; label: string }[]
  caseStudy?: CaseStudySection[]
}

export const projectsData: Project[] = [
  {
    id: 3,
    kind: 'personal',
    title: 'Jijau',
    subtitle: 'Dairy Farm Management SaaS',
    company: 'Personal Project',
    category: 'Multi-tenant SaaS · Mobile + Web + API',
    description:
      'An offline-first, Marathi + English SaaS that helps Indian dairy farmers with 20–100 cattle run their farm from an Android phone. It syncs reliably over weak rural internet and keeps every farm’s data strictly isolated.',
    metrics: 'Product Owner & Full-Stack Developer',
    stats: [
      { value: '~90', label: 'API endpoints' },
      { value: '7', label: 'Farm modules' },
      { value: '100+', label: 'Automated tests' },
      { value: '2', label: 'Languages' },
    ],
    features: [
      'Offline-first farmer app: on-device SQLite with an outbox queue, idempotent push/pull sync and automatic merge of duplicate milk entries from two phones.',
      'Strict multi-tenant isolation via JWT farm claim + EF Core global query filters, proven by integration tests across every endpoint.',
      'Subscriptions with cattle limits, a 7-day grace period, then read-only mode, so data is never deleted.',
      'Monthly profit report, PDF/WhatsApp customer statements, Excel export and local reminders.',
      'Hardened security: lockout, login rate limiting, refresh-token rotation with reuse detection, and TOTP 2-step login for platform admins.',
    ],
    technologies: [
      'React Native / Expo',
      'React 19',
      'TypeScript',
      'ASP.NET Core (.NET 10)',
      'EF Core',
      'PostgreSQL',
      'SQLite',
      'xUnit',
      'Docker',
      'GitHub Actions',
      'Azure Container Apps',
      'Azure Static Web Apps',
      'EAS Build',
    ],
    caseStudy: [
      {
        heading: 'Problem',
        paragraphs: [
          'Small and mid-size Indian dairy farmers (20–100 cattle) track milk, feed, health and money in notebooks or not at all. Most use Android phones, many prefer Marathi, and internet in rural areas is weak or patchy. Generic farm software assumes good connectivity, English literacy and a desktop.',
        ],
      },
      {
        heading: 'Solution',
        paragraphs: [
          'Jijau is a multi-tenant SaaS built around three apps: an offline-first React Native/Expo farmer app, a React 19 admin web panel, and an ASP.NET Core (.NET 10) API on PostgreSQL. Farmers record everything on the phone without a connection; the app syncs when the network returns. The platform team manages farms, subscriptions and shared dropdown lists from the admin panel.',
        ],
      },
      {
        heading: 'Key Features',
        bullets: [
          '7 farm modules in the farmer app, available fully offline, in Marathi and English.',
          'Roles: Owner, Manager and Worker per farm, plus a Platform Admin role.',
          'Subscriptions with cattle limits; 7-day grace period, then read-only (data is never deleted).',
          'Admin-recorded payments with bilingual PDF receipts.',
          '9 admin-managed dropdown lists (breeds, categories, etc.) that the app caches for offline use.',
          'Monthly profit report, PDF/WhatsApp customer statements, Excel export and local reminders.',
          'Owner-requested account deletion with admin confirmation and a 30-day delay, plus backup/restore scripts.',
        ],
      },
      {
        heading: 'Architecture',
        items: [
          { title: 'Farmer app', text: 'React Native/Expo, Android-first. On-device SQLite plus an outbox queue; idempotent push/pull sync with last-write-wins conflict handling.' },
          { title: 'Admin web panel', text: 'React 19 + TypeScript, using OpenAPI-generated TypeScript clients so the UI stays in step with the API contract.' },
          { title: 'API', text: 'ASP.NET Core .NET 10 with Clean Architecture and EF Core on PostgreSQL, with about 90 endpoints. Tenant isolation through a JWT farm claim and EF Core global query filters.' },
          { title: 'Delivery', text: 'Docker images, GitHub Actions CI/CD, Azure Container Apps (scale-to-zero) for the API, Azure Static Web Apps for the admin panel, and EAS Build for the Android app.' },
        ],
      },
      {
        heading: 'Challenges & How I Solved Them',
        items: [
          { title: 'Reliable sync on weak rural internet', text: 'Every change is written to local SQLite and queued in an outbox. Push and pull are idempotent, so retries after a dropped connection are safe. Conflicts resolve last-write-wins, and duplicate milk entries recorded on two phones are merged automatically.' },
          { title: 'Strict multi-tenant data isolation', text: 'The farm ID comes from a JWT claim, never from the request body, and EF Core global query filters apply it to every query. Integration tests prove farm A can never read or change farm B’s data through any endpoint.' },
          { title: 'Marathi-first UX for low-literacy users', text: 'Marathi and English throughout, including PDF receipts and statements. Admin-managed dropdown lists mean users pick from options instead of typing, and those lists work offline.' },
          { title: 'Keeping costs near zero', text: 'The API runs on Azure Container Apps with scale-to-zero and the admin panel on Azure Static Web Apps, so hosting cost tracks real usage.' },
        ],
      },
      {
        heading: 'Results',
        bullets: [
          'About 90 API endpoints, 7 farm modules, 9 admin-managed lists, 2 languages.',
          '100+ xUnit unit and integration tests, including cross-tenant isolation tests.',
          'Automated CI/CD pipeline with Docker and GitHub Actions.',
        ],
      },
      {
        heading: 'My Role',
        paragraphs: [
          'Product owner and full-stack developer. I defined the product rules, architecture and design, and built the system using AI-assisted development (Claude Code), reviewing and testing the work at every step.',
        ],
      },
    ],
  },
  {
    id: 1,
    kind: 'professional',
    title: 'SLNG – Singapore Liquefied Natural Gas',
    company: 'LogicalHunt Technology LLP',
    client: 'KPMG',
    category: 'Enterprise LNG Management System',
    description: 'A web-based enterprise application supporting operational, administrative, and business processes for Singapore LNG.',
    metrics: 'User Management & REST API Backend',
    features: [
      'Built a complete User Management module with automated SMTP-based credential delivery, eliminating manual account setup.',
      'Built and enhanced responsive UIs using React, integrated with ASP.NET Core REST APIs.',
      'Developed RESTful APIs and business logic using ASP.NET Core and C#, supporting seamless backend integration and data processing.',
      'Built and optimized SQL Server tables, stored procedures, views, and queries for efficient data management.',
      'Performed issue analysis and bug fixes, improving system performance and user experience.'
    ],
    technologies: ['React.js', 'TypeScript', 'C#', 'ASP.NET Core', 'REST API', 'SQL Server'],
    period: '09/2025 - Present',
    location: 'Pune, India'
  },
  {
    id: 2,
    kind: 'professional',
    title: 'ALCBT – Asia Low Carbon Buildings Transition',
    company: 'LogicalHunt Technology LLP',
    client: 'KPMG',
    category: 'Sustainability & Analytics Platform',
    description: 'A web-based sustainability platform supporting low-carbon building initiatives through energy management, performance assessment, and stakeholder collaboration across ASEAN countries.',
    metrics: 'Calculation Modules & Service Layer',
    features: [
      'Built benchmark forms with full frontend and backend CRUD operations and database integration.',
      'Designed and developed RESTful APIs and backend services using ASP.NET Core and C#.',
      'Engineered complex calculation modules for energy savings, carbon emission reduction, ROI, payback period, and Net Present Value (NPV) across HVAC, lighting, hot water, and renewable energy systems.',
      'Built and optimized MySQL database tables, stored procedures, and SQL queries to support calculation-heavy workflows.'
    ],
    technologies: ['React.js', 'TypeScript', 'C#', 'ASP.NET Core', 'REST API', 'MySQL'],
    period: '01/2025 - 08/2025',
    location: 'Pune, India'
  }
]
