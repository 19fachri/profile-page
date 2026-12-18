export interface Project {
  name: string
  category: string
  description: string
  stack: string[]
  href?: string
  linkLabel?: string
  contributions?: string[]
}

export const featuredProject: Project = {
  name: 'GrowReach',
  linkLabel: 'growreach.app',
  href: 'https://growreach.app/',
  category: 'LinkedIn automation SaaS — AI engagement & B2B lead generation',
  description:
    'LinkedIn automation SaaS featuring AI commenting, reactions, connection invitations, lead scoring, post scheduling, and a unified inbox.',
  contributions: [
    'Built the backend in Go (Gin, GORM, PostgreSQL) — layered monolith with manual dependency injection and graceful shutdown.',
    'Designed an event-driven pipeline on RabbitMQ (delayed-message exchange) with 7+ queues, dead-letter queues, and exponential-backoff retries.',
    'Integrated LLM-powered automation with self-hosted Ollama and OpenRouter fallback — per-use-case AI agents and per-workspace credit quotas with cost tracking.',
    'Built REST APIs with JWT authentication, workspace-scoped multi-tenancy, and API-key middleware exposed to the web frontend, RPA agents, and n8n workflows.',
    'Implemented Stripe billing (subscriptions, add-ons, invoices, webhooks) plus lifetime-deal redemption and a plan-downgrade quota guard.',
    'Ran scheduled cron jobs for automation triggers, KPI snapshots, engagement polling, data cleanup, and quota resets.',
    'Kept CI/CD green — GitHub Actions tests with coverage and automated deploys — on AWS EC2 with Nginx, Certbot SSL, and Docker Compose.',
  ],
  stack: [
    'Golang',
    'PostgreSQL',
    'RabbitMQ',
    'LLM (Ollama/OpenRouter)',
    'Stripe',
    'JWT',
    'AWS EC2',
    'Nginx',
    'Docker',
    'GitHub Actions',
  ],
}

export const indexProjects: Project[] = [
  {
    name: 'Ajerly Car Rental',
    href: 'https://ajerlycarrental.com/',
    linkLabel: 'ajerlycarrental.com',
    category: 'Marketplace',
    description:
      'Car rental marketplace connecting customers with vehicle rental providers in Saudi Arabia.',
    stack: [
      'Golang',
      'PostgreSQL',
      'RabbitMQ',
      'Redis',
      'PayFort/APS',
      'OpenTelemetry',
      'AWS (EC2, RDS, S3)',
    ],
  },
  {
    name: 'Jasmine Trades',
    href: 'https://www.jasminetrades.com/',
    linkLabel: 'jasminetrades.com',
    category: 'B2B Platform',
    description:
      'B2B platform facilitating international trades, offers, and logistics, serving web and mobile frontends.',
    stack: [
      'Golang',
      'PostgreSQL',
      'AWS S3',
      'Postmark',
      'Firebase',
      'PDF Microservices',
    ],
  },
  {
    name: 'GrowEasy Salon',
    href: 'https://play.google.com/store/apps/details?id=groweasy.salon.business&hl=id',
    linkLabel: 'Google Play',
    category: 'SaaS',
    description:
      'Multi-tenant salon management SaaS covering booking, POS, inventory, memberships, and loyalty.',
    stack: [
      'Golang',
      'PostgreSQL',
      'Stripe Connect',
      'Paddle',
      'Casbin RBAC',
      'Google Calendar API',
    ],
  },
  {
    name: 'Jumlaty',
    href: 'https://play.google.com/store/apps/details?id=com.appetito.appetitopro',
    linkLabel: 'Google Play',
    category: 'E-commerce',
    description:
      'Grocery delivery e-commerce platform serving a customer mobile app and an admin catalog dashboard.',
    stack: ['Golang', 'PostgreSQL', 'Firebase OTP', 'reCAPTCHA', 'AWS S3'],
  },
  {
    name: 'Uberdoctor',
    href: 'https://play.google.com/store/apps/details?id=com.uberdoctors.medicalstaff',
    linkLabel: 'Google Play',
    category: 'Healthcare',
    description:
      'Home-care telemedicine SaaS connecting patients with doctors and nurses for visit consultations.',
    stack: [
      'Golang',
      'PostgreSQL',
      'Stripe',
      'Firebase (Auth/FCM)',
      'Postmark',
      'AWS (EC2/S3)',
    ],
  },
  {
    name: 'Khaleeji',
    href: 'https://play.google.com/store/apps/details?id=vip.khaleeji.community',
    linkLabel: 'Google Play',
    category: 'Community',
    description:
      'Community platform for cryptocurrency enthusiasts, featuring social feeds and community interactions.',
    stack: ['Golang', 'GetStream', 'CryptoNews API', 'Postmark'],
  },
]
