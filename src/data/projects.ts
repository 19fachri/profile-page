export interface Project {
  name: string
  category: string
  description: string
  stack: string[]
  href?: string
  linkLabel?: string
  contributions?: string[]
  meta?: string
}

export const featuredProject: Project = {
  name: 'GrowReach',
  linkLabel: 'growreach.app',
  href: 'https://growreach.app/',
  category: 'LinkedIn automation SaaS — AI engagement & B2B lead generation',
  meta: 'GrowSocials.ai · Nov 2025 — Nov 2026',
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
    meta: '10xers Labs · Aug 2022 — Apr 2026',
    category: 'Marketplace',
    description:
      'Car rental marketplace connecting customers with vehicle rental providers in Saudi Arabia.',
    contributions: [
      'Built three Go (Gin) microservices — admin, customer, and vendor backends — plus a shared library with GORM domain models, a unified error framework, Postgres full-text search, and rate-limiter middleware.',
      'Shipped customer APIs for car booking with installments, Payfort/APS payments (webhook signature verification, saved cards), promo codes, and reviews.',
      'Built vendor and admin APIs: inventory management, RBAC, PDF invoicing, Excel import/export, reporting, and the WASL (Saudi vehicle registry) integration.',
      'Ran event-driven workflows on RabbitMQ, including a delayed-message exchange for scheduled booking and payment events.',
      'Added OpenTelemetry distributed tracing and set up CI/CD from scratch — Docker multi-stage builds, GitHub Actions with Infisical (OIDC), and SSH deploys to AWS EC2 (RDS PostgreSQL).',
    ],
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
    meta: '10xers Labs · Aug 2022 — Apr 2026',
    category: 'B2B Platform',
    description:
      'B2B platform facilitating international trades, offers, and logistics, serving web and mobile frontends.',
    contributions: [
      'Built the core trade lifecycle APIs — trade creation, step/status management, buyer offers with Incoterms (DDP), partial purchases, and proforma invoice & artwork approval flows.',
      'Implemented logistics: facilities and destinations, container types, multi-destination shipment tracking, and per-trade shipped-container calculation.',
      'Integrated Postmark with mustache-based templating (10+ workflows), Firebase push notifications, and document generation for Sales Contract & Proforma Invoice via PDF microservices.',
      'Built AWS S3 file storage — including bulk migration of legacy Google Drive links — plus Excel bulk import and report export with excelize.',
      'Developed user management (registration, invitation flows, roles) with cron-driven trade ticket processing and one-off importer scripts.',
    ],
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
    meta: '10xers Labs · Aug 2022 — Apr 2026',
    category: 'SaaS',
    description:
      'Multi-tenant salon management SaaS covering booking, POS, inventory, memberships, and loyalty.',
    contributions: [
      'Built a layered monolith (Gin, GORM, PostgreSQL) with store-scoped multi-tenancy and Casbin RBAC serving the admin dashboard, booking portal, and mobile apps.',
      'Implemented multi-gateway payments: Stripe Connect (onboarding, payouts, webhooks) and Paddle-powered SaaS billing with plan-based feature and quota guards.',
      'Developed the order lifecycle — service/package/membership/product/gift-card orders with cart, promotions, and loyalty — plus taxation (Billingo, PDF invoices) and Google Calendar sync.',
      'Applied Go concurrency for non-blocking flows: parallel Calendar fan-out on OAuth callbacks, fire-and-forget bulk order imports (Fresha/Treatwell), and Twilio usage billing.',
      'Ran multi-channel comms (Postmark, MSG91, Twilio, WhatsApp, FCM) with per-org templates and cron-driven reminders, expiry renewals, and marketing triggers.',
      'Wrote 60+ service-layer unit test files with Testcontainers integration tests, and designed the Docker Hub → SSH deploy pipeline with demo/staging/prod release flows.',
    ],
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
    meta: '10xers Labs · Aug 2022 — Apr 2026',
    category: 'E-commerce',
    description:
      'Grocery delivery e-commerce platform serving a customer mobile app and an admin catalog dashboard.',
    contributions: [
      'Built the backend as a layered monolith (Gin, GORM, PostgreSQL) with manual dependency injection.',
      'Shipped catalog, cart/checkout, and order APIs with customer/admin token auth, reCAPTCHA validation, and Firebase phone-OTP login via SMS.',
      'Designed a promotion engine with strategy-pattern discounts (flat, category, referral, cashback) wired into checkout with wallet top-ups.',
    ],
    stack: ['Golang', 'PostgreSQL', 'Firebase OTP', 'reCAPTCHA', 'AWS S3'],
  },
  {
    name: 'Uberdoctor',
    href: 'https://play.google.com/store/apps/details?id=com.uberdoctors.medicalstaff',
    linkLabel: 'Google Play',
    meta: '10xers Labs · Aug 2022 — Apr 2026',
    category: 'Healthcare',
    description:
      'Home-care telemedicine SaaS connecting patients with doctors and nurses for visit consultations.',
    contributions: [
      'Built a layered monolith (Gin, GORM, PostgreSQL) with three role-scoped client domains: admin dashboard, patient app, and medical staff app.',
      'Implemented the appointment lifecycle end-to-end — schedules, bookings with reschedule/cancellation rules, in-visit medical records, prescriptions, and certificate uploads.',
      'Built treatment/package-order flows with nurse assignment, treatment reports, and follow-up tracking.',
      'Integrated Stripe payments (PaymentIntent, saved cards) and notification pipelines: FCM push with deep links and 20+ Postmark templates.',
      'Added cron jobs to auto-cancel unpaid bookings and package orders, and secured AWS S3 uploads with file-type whitelisting and AES encryption.',
    ],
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
    meta: '10xers Labs · Aug 2022 — Apr 2026',
    category: 'Community',
    description:
      'Community platform for cryptocurrency enthusiasts, featuring social feeds and community interactions.',
    contributions: [
      'Integrated GetStream for chat and social feed functionality.',
      'Integrated CryptoNews content services and Postmark for email.',
      'Developed backend functionality for user profiles and feed management.',
      'Implemented reporting and blocking for users and feed content.',
    ],
    stack: ['Golang', 'GetStream', 'CryptoNews API', 'Postmark'],
  },
]
