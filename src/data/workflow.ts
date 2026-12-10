export interface ApproachStep {
  index: string
  title: string
  description: string
}

export const approachSteps: ApproachStep[] = [
  {
    index: '01',
    title: 'Understand',
    description:
      'Understand business requirements, identify the actual problem, and define expected outcomes.',
  },
  {
    index: '02',
    title: 'Design',
    description:
      'Define system architecture, database structures, API contracts, and technical solutions.',
  },
  {
    index: '03',
    title: 'Build',
    description:
      'Develop maintainable, reliable, and well-structured software.',
  },
  {
    index: '04',
    title: 'Integrate',
    description:
      'Connect services and third-party systems through well-designed APIs.',
  },
  {
    index: '05',
    title: 'Deploy',
    description:
      'Manage cloud infrastructure, deployments, and release processes.',
  },
  {
    index: '06',
    title: 'Maintain',
    description:
      'Monitor production systems, troubleshoot issues, and continuously improve reliability.',
  },
]

export interface AiPractice {
  label: string
  description: string
}

export const aiPractices: AiPractice[] = [
  {
    label: 'Spec-driven development',
    description:
      'Writing clear specifications first, then implementing against them with AI support.',
  },
  {
    label: 'Codebase understanding',
    description:
      'Using AI to explore unfamiliar code and map dependencies quickly.',
  },
  {
    label: 'Feature implementation',
    description:
      'Accelerating delivery with AI-assisted scaffolding and iteration.',
  },
  {
    label: 'Debugging & code analysis',
    description:
      'Tracing issues and reviewing edge cases with AI as a second pair of eyes.',
  },
  {
    label: 'Testing assistance',
    description:
      'Drafting tests and scenarios that are still verified by hand.',
  },
  {
    label: 'AI-assisted code review',
    description: 'AI surfaces concerns, human judgement decides every merge.',
  },
]

export interface LearningItem {
  title: string
  description: string
}

export const learningItems: LearningItem[] = [
  {
    title: 'C# & .NET',
    description: 'Exploring the ecosystem to broaden beyond the current stack.',
  },
  {
    title: 'Modern engineering practices',
    description:
      'Studying how strong teams run architecture, review, and delivery.',
  },
  {
    title: 'AI-powered workflows',
    description:
      'Refining where AI genuinely accelerates everyday engineering.',
  },
]
