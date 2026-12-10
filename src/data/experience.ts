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
      'Contributed to the development and maintenance of an AI-powered LinkedIn engagement and B2B lead generation platform.',
      'Developed backend functionality supporting LinkedIn engagement workflows and lead generation features.',
      'Worked on backend implementation and product improvements based on business and technical requirements.',
    ],
  },
  {
    company: '10Xers Labs',
    title: 'Full Stack Engineer',
    period: 'Aug 2022 — Apr 2026',
    location: 'Singapore',
    points: [
      'Contributed to software architecture planning and technical implementation for new project requirements.',
      'Developed and maintained backend and frontend application components based on product requirements.',
      'Collaborated with project managers to translate business requirements into functional software features.',
      'Maintained existing applications, troubleshot issues, and delivered feature improvements across projects.',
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
