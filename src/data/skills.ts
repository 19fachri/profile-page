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
      'Node.js',
      'Express.js',
      'PHP',
      'Laravel',
      'RESTful API design',
      'System architecture',
    ],
  },
  {
    label: 'Database & Messaging',
    lead: 'PostgreSQL',
    items: [
      'MySQL',
      'MongoDB',
      'Redis',
      'RabbitMQ',
      'Database design & data modeling',
    ],
  },
  {
    label: 'Cloud & Infrastructure',
    lead: 'AWS EC2',
    items: [
      'Linux',
      'Nginx',
      'Docker',
      'GitHub Actions & CI/CD',
      'Infisical',
      'Domain & SSL configuration',
    ],
  },
  {
    label: 'Engineering Practices',
    lead: 'Production operations',
    items: [
      'AWS CloudWatch monitoring',
      'PostHog analytics',
      'Debugging & troubleshooting',
      'Third-party integrations',
      'AI-assisted development',
      'Backend engineering lifecycle',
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
  'Amazon Payment Services',
  'Firebase',
  'Postmark',
  'GetStream',
  'Twilio',
  'MSG91',
  'bot9',
  'CryptoNews',
]
