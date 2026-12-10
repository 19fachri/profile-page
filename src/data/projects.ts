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
  category: 'AI-powered LinkedIn engagement & B2B lead generation platform',
  description:
    'GrowReach is an AI-powered platform for B2B lead generation and LinkedIn automation — AI commenting, lead sequencing, post scheduling, and a unified inbox.',
  contributions: [
    'Designed the backend architecture and built the platform from the ground up in Golang.',
    'Developed backend services for AI-powered commenting, lead sequencing, post scheduling, and the unified inbox.',
    'Designed database schemas, data models, and RESTful APIs around the platform’s business requirements.',
    'Integrated Stripe, bot9, and Postmark for subscription payments, support chat, and transactional email.',
    'Set up GitHub Actions CI/CD for Docker-based deployment, with secrets managed through Infisical.',
    'Provisioned AWS EC2, configured Nginx, domain, and SSL — and managed the backend lifecycle from release through maintenance.',
  ],
  stack: [
    'Golang',
    'PostgreSQL',
    'Stripe',
    'bot9',
    'Postmark',
    'AWS EC2',
    'Nginx',
    'Docker',
    'GitHub Actions',
    'Infisical',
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
      'Amazon Payment Services (PayFort)',
      'MSG91',
      'Postmark',
      'AWS EC2',
      'Nginx',
    ],
  },
  {
    name: 'Jasmine Trades',
    href: 'https://www.jasminetrades.com/',
    linkLabel: 'jasminetrades.com',
    category: 'Marketplace',
    description:
      'Digital commodities marketplace modernizing global agricultural trade, bilingual in English and Arabic.',
    stack: ['Golang', 'PostgreSQL', 'MSG91', 'Postmark', 'AWS EC2', 'Nginx'],
  },
  {
    name: 'GrowEasy Salon',
    href: 'https://play.google.com/store/apps/details?id=groweasy.salon.business&hl=id',
    linkLabel: 'Google Play',
    category: 'SaaS',
    description:
      'Salon and beauty business management platform for appointment booking, staff scheduling, and client management.',
    stack: ['Golang', 'Paddle', 'Twilio', 'bot9', 'Postmark'],
  },
  {
    name: 'Jumlaty',
    href: 'https://play.google.com/store/apps/details?id=com.appetito.appetitopro',
    linkLabel: 'Google Play',
    category: 'Marketplace',
    description:
      'Procurement platform connecting professionals, restaurants, cafes, and grocery stores with suppliers.',
    stack: ['Golang', 'Postmark', 'reCAPTCHA'],
  },
  {
    name: 'UberDoctors',
    href: 'https://play.google.com/store/apps/details?id=com.uberdoctors.medicalstaff',
    linkLabel: 'Google Play',
    category: 'Healthcare',
    description:
      'Healthcare platform connecting patients with doctors, home nurses, and other healthcare professionals.',
    stack: ['Golang', 'Stripe', 'Firebase', 'Postmark'],
  },
  {
    name: 'Khaleeji',
    href: 'https://play.google.com/store/apps/details?id=vip.khaleeji.community',
    linkLabel: 'Google Play',
    category: 'Community',
    description:
      'Community platform for cryptocurrency enthusiasts, featuring social feeds and community interactions.',
    stack: ['Golang', 'GetStream', 'CryptoNews', 'Postmark'],
  },
]
