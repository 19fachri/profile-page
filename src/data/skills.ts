export interface SkillGroup {
  label: string
  lead: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Backend Development',
    lead: 'Golang',
    items: [
      'Gin',
      'GORM',
      'REST API design',
      'Swagger/OpenAPI',
      'JWT & Casbin RBAC',
      'Testing (Testcontainers · Mockery · Testify)',
      'PHP (Laravel) · Python · Node.js (Express)',
    ],
  },
  {
    label: 'Database & Messaging',
    lead: 'PostgreSQL',
    items: [
      'Redis',
      'RabbitMQ (delayed exchange · DLQs · retries)',
      'Go concurrency patterns',
      'robfig/cron scheduling',
      'Database design & data modeling',
    ],
  },
  {
    label: 'AI & Integrations',
    lead: 'Ollama · OpenRouter',
    items: [
      'Firebase (Auth/FCM)',
      'Twilio · MSG91 · Postmark',
      'Google Calendar API',
      'Excelize & PDF microservices',
    ],
  },
  {
    label: 'Cloud & Infrastructure',
    lead: 'AWS EC2',
    items: [
      'AWS RDS & S3',
      'Docker',
      'Nginx',
      'Certbot/SSL',
      'GitHub Actions & CI/CD',
      'Infisical',
      'OpenTelemetry',
    ],
  },
]

export const coreStack: string[] = [
  'Golang',
  'PostgreSQL',
  'Redis',
  'RabbitMQ',
  'AWS EC2',
  'Docker',
  'Nginx',
  'CI/CD',
]

export const integrationStack: string[] = [
  'Stripe',
  'Paddle',
  'Payfort/Amazon Payment Services',
  'Firebase',
  'Twilio',
  'MSG91',
  'Postmark',
  'Google Calendar API',
  'Ollama',
  'OpenRouter',
  'GetStream',
  'CryptoNews',
]
