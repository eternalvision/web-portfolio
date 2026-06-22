export const LOCALES = ['en', 'cs', 'ru', 'uk'] as const
export type Locale = (typeof LOCALES)[number]

export const LOCALE_NAMES: Record<string, string> = {
  en: 'en_US',
  cs: 'cs_CZ',
  ru: 'ru_RU',
  uk: 'uk_UA',
}

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'EN',
  cs: 'CS',
  ru: 'RU',
  uk: 'UA',
}

export const SECTION_IDS = [
  'work',
  'experience',
  'case-studies',
  'skills',
  'approach',
  'contact',
] as const

export type RoleTier = 'flagship' | 'featured' | 'standard'

export interface RoleMeta {
  company: string
  location: string
  start: string
  end: string
  tier: RoleTier
  stack: string[]
}

export const ROLES: RoleMeta[] = [
  {
    company: 'TAF projects',
    location: 'Dubai / Remote',
    start: 'Mar 2026',
    end: 'Present',
    tier: 'featured',
    stack: ['React 19', 'Vite 8', 'pnpm', 'Monorepo', 'Team lead', 'Private npm'],
  },
  {
    company: 'Simplecoin',
    location: 'Prague',
    start: 'Nov 2024',
    end: 'May 2026',
    tier: 'flagship',
    stack: ['React 19', 'TypeScript', 'Turborepo', 'Web3', 'Trading UX', 'Architecture'],
  },
  {
    company: 'Simplecoin',
    location: 'Prague',
    start: 'Jun 2025',
    end: 'May 2026',
    tier: 'featured',
    stack: ['Docker', 'Traefik', 'Nginx', 'Release eng', 'Tailscale', 'Teleport'],
  },
  {
    company: 'Simplecoin',
    location: 'Prague',
    start: 'Sep 2025',
    end: 'Jan 2026',
    tier: 'featured',
    stack: ['Kotlin', 'Jetpack Compose', 'Keystore', 'ECDSA', 'Biometrics', 'WorkManager'],
  },
  {
    company: 'Odin Pay',
    location: 'Kyiv / Remote',
    start: 'Jun 2025',
    end: 'Dec 2025',
    tier: 'featured',
    stack: ['Acting CTO', 'Linux', 'PostgreSQL', 'Keycloak', 'SIEM / Wazuh', 'DR'],
  },
  {
    company: 'STEP IT Academy Praha',
    location: 'Prague',
    start: 'Jan 2023',
    end: 'Oct 2025',
    tier: 'standard',
    stack: ['Mentoring', 'React', 'JavaScript', 'Architecture'],
  },
  {
    company: 'LV účetnictví s.r.o.',
    location: 'Prague',
    start: 'Aug 2025',
    end: 'Aug 2025',
    tier: 'standard',
    stack: ['Next.js', 'SEO', 'Responsive'],
  },
  {
    company: 'Create | Business club',
    location: 'Ukraine',
    start: 'Nov 2024',
    end: 'Jan 2025',
    tier: 'standard',
    stack: ['Webflow', 'Marketing', 'Layout'],
  },
  {
    company: 'LV účetnictví s.r.o.',
    location: 'Prague',
    start: 'Mar 2024',
    end: 'Aug 2024',
    tier: 'standard',
    stack: ['React', 'Node', 'Real-time', 'i18n', 'Payments'],
  },
  {
    company: 'STEP IT Academy',
    location: 'Kyiv',
    start: 'Jan 2024',
    end: 'Jul 2024',
    tier: 'standard',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Teaching'],
  },
  {
    company: 'ART VIKO s.r.o.',
    location: 'Prague',
    start: 'Oct 2022',
    end: 'Mar 2023',
    tier: 'standard',
    stack: ['React', 'Node', 'MongoDB', 'JWT', 'i18n'],
  },
]

export const VALUE_PROPS = [
  { icon: 'Layers', tags: ['Monorepo', 'Design systems', 'State', 'Migrations'] },
  { icon: 'Wallet', tags: ['Exchange', 'Wallet', 'Payments', 'Trading flows'] },
  { icon: 'ServerCog', tags: ['CI/CD', 'Docker', 'Traefik', 'Monitoring'] },
  { icon: 'Users', tags: ['Architecture', 'Code review', 'Mentoring', 'Delivery'] },
] as const

export const CASE_STUDIES = [
  { icon: 'GitBranch', stack: ['React 19', 'TypeScript', 'Turborepo', 'pnpm', 'Web3', 'Design system'] },
  { icon: 'ServerCog', stack: ['Docker', 'Traefik', 'Nginx', 'Tailscale', 'Teleport', 'Keycloak'] },
  { icon: 'ShieldCheck', stack: ['Kotlin', 'Jetpack Compose', 'Keystore', 'ECDSA', 'WorkManager', 'Biometrics'] },
] as const

export const PRINCIPLES_CODES = ['P-01', 'P-02', 'P-03', 'P-04', 'P-05'] as const

export interface SkillCluster {
  code: string
  items: string[]
}

export const SKILL_CLUSTERS: SkillCluster[] = [
  { code: 'SYS·01', items: ['React 19', 'TypeScript', 'JavaScript', 'Next.js', 'Vite', 'React Compiler', 'Preact', 'Vue'] },
  { code: 'SYS·02', items: ['Redux Toolkit', 'Zustand', 'TanStack Query', 'SWR', 'Redux Saga'] },
  { code: 'SYS·03', items: ['Turborepo', 'pnpm Workspaces', 'Webpack', 'Babel', 'Vite', 'Monorepo architecture', 'Private npm'] },
  { code: 'SYS·04', items: ['shadcn/ui', 'Tailwind CSS', 'Mantine', 'Radix UI', 'Material UI', 'Framer Motion', 'SASS / SCSS', 'CSS Modules', 'Styled Components', 'Emotion'] },
  { code: 'SYS·05', items: ['React Hook Form', 'Zod', 'Formik', 'Yup'] },
  { code: 'SYS·06', items: ['wagmi', 'viem', 'SIWE', 'RainbowKit', 'Ethereum', 'Polygon', 'Solidity', 'Foundry'] },
  { code: 'SYS·07', items: ['Node.js', 'Express.js', 'NestJS', 'Fastify', 'Hono', 'REST API', 'OpenAPI', 'WebSocket', 'Socket.io'] },
  { code: 'SYS·08', items: ['PostgreSQL', 'MongoDB', 'Redis', 'SurrealDB', 'Firebase', 'BullMQ'] },
  { code: 'SYS·09', items: ['Docker', 'Traefik', 'Nginx', 'Linux', 'CI/CD', 'GitHub Actions', 'GitLab CI', 'AWS', 'AWS EC2', 'Coolify', 'Proxmox', 'Teleport', 'Warpgate'] },
  { code: 'SYS·10', items: ['Keycloak', 'SIEM', 'Wazuh', 'OpenTelemetry', 'Sentry', 'SigNoz', 'Graylog', 'OAuth 2.0', 'JWT', 'TOTP'] },
  { code: 'SYS·11', items: ['Vitest', 'Testing Library', 'Cypress', 'Storybook', 'Postman'] },
  { code: 'SYS·12', items: ['Stripe', 'Billing', 'RBAC', 'Onboarding', 'Dunning'] },
  { code: 'SYS·13', items: ['Kotlin', 'Jetpack Compose', 'Android Keystore', 'ECDSA', 'Room', 'WorkManager'] },
  { code: 'SYS·14', items: ['i18n', 'react-i18next', 'next-i18next', 'Google Tag Manager'] },
  { code: 'SYS·15', items: ['Figma', 'Photoshop', 'Spline', 'Webflow'] },
]

export const EDUCATION = [
  { school: 'Donbass State Engineering Academy', start: 'Sept 2022', end: 'Dec 2023' },
  { school: 'Donbass State Engineering Academy', start: 'Sept 2018', end: 'Jun 2022' },
] as const

export const CERTIFICATIONS = [
  { issuer: 'GoIT, Kyiv', date: 'Feb 2022', detail: 'Certificate ID: FS_8075' },
  { issuer: 'Computer Academy STEP, Kramatorsk', date: 'Sept 2021', detail: 'Diploma KMY-007394' },
  { issuer: 'Computer Academy STEP', date: '', detail: '' },
] as const

export const LANGUAGE_NAMES = ['Russian', 'Ukrainian', 'English', 'Czech'] as const

export const LANGUAGE_FRACTIONS = [1, 1, 0.72, 0.42] as const

export const STAT_VALUES = ['7+', '15 → 19', '18+', '100%'] as const
