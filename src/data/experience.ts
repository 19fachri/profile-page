export interface Role {
  company: string
  title: string
  period: string
  location?: string
  points: string[]
}

export const roles: Role[] = [
  {
    company: 'GrowSocials.ai',
    title: 'Software Engineer',
    period: 'Nov 2025 — Nov 2026',
    points: [
      'Built the GrowReach backend end-to-end in Go (Gin, GORM, PostgreSQL) — a layered monolith with manual dependency injection and graceful shutdown — serving the web frontend, RPA agents, and n8n workflows.',
      'Designed an event-driven pipeline on RabbitMQ (delayed-message exchange) with 7+ queues, dead-letter queues, exponential-backoff retries, and worker pools, applying Go concurrency patterns throughout.',
      'Integrated LLM-powered automation (self-hosted Ollama with OpenRouter fallback), Stripe billing, and scheduled cron jobs for automation triggers, KPI snapshots, and quota resets.',
      'Wrote service-layer unit tests with mockery/testify, maintained Swagger API documentation, and kept GitHub Actions CI/CD green.',
      'Provisioned and managed AWS EC2 production infrastructure — Nginx reverse proxy, SSL with Certbot, and Docker Compose deployments for API, PostgreSQL, RabbitMQ, and Ollama.',
    ],
  },
  {
    company: '10xers Labs',
    title: 'Fullstack Engineer',
    period: 'Aug 2022 — Apr 2026',
    location: 'Singapore',
    points: [
      'Built and shipped backends for a portfolio of products across marketplaces, B2B trade, salon SaaS, grocery e-commerce, telemedicine, and community — from Go microservices with a shared library to layered monoliths with store-scoped multi-tenancy and Casbin RBAC.',
      'Integrated multi-gateway payments (Stripe Connect, Paddle, Payfort/APS), event-driven RabbitMQ workflows, OpenTelemetry tracing, and multi-channel notifications (Firebase FCM, Postmark, MSG91, Twilio).',
      'Automated operations with scheduled cron jobs — appointment reminders, expiry and renewal, order auto-cancellation, and marketing triggers — backed by 60+ service-layer unit test files including Testcontainers integration tests.',
      'Set up infrastructure and CI/CD from scratch: Docker multi-stage builds, GitHub Actions pipelines with Infisical (OIDC) secret management, and SSH-based deployments to AWS EC2 (RDS PostgreSQL) with isolated staging/prod.',
    ],
  },
  {
    company: 'PT Indomarco Prismatama',
    title: 'EDP Auditor — IT Support',
    period: 'Apr 2019 — May 2022',
    location: 'Praya, West Nusa Tenggara',
    points: [
      'Provided hardware and software troubleshooting and technical support for retail operations, maintaining computer equipment and network infrastructure.',
      'Prepared hardware and network installations for newly opened store outlets, and trained store employees on IT systems and operational technology.',
    ],
  },
  {
    company: 'PT Berlian Cahaya Bima',
    title: 'Admin Service',
    period: '2018 — 2019',
    location: 'West Nusa Tenggara',
    points: [
      'Processed vehicle damage claims and related administration, and coordinated mechanic training schedules and purchase requests.',
    ],
  },
  {
    company: 'Universitas Islam Al-Azhar',
    title: 'IT Support',
    period: '2017 — 2018',
    location: 'Mataram, West Nusa Tenggara',
    points: [
      'Provided computer troubleshooting and technical support, and assisted with university website maintenance and content updates.',
    ],
  },
]
