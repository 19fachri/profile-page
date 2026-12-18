import { createFileRoute } from '@tanstack/react-router'

import { HeroSection } from '@/components/sections/hero-section'
import { StackTicker } from '@/components/sections/stack-ticker'
import { AboutSection } from '@/components/sections/about-section'
import { StatsBand } from '@/components/sections/stats-band'
import { ProjectsSection } from '@/components/sections/projects-section'
import { ExpertiseSection } from '@/components/sections/expertise-section'
import { ApproachSection } from '@/components/sections/approach-section'
import { AiDevelopmentSection } from '@/components/sections/ai-development-section'
import { LearningSection } from '@/components/sections/learning-section'
import { ContactSection } from '@/components/sections/contact-section'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <>
      <HeroSection />
      <StackTicker />
      <AboutSection />
      <StatsBand />
      <ProjectsSection />
      <ExpertiseSection />
      <ApproachSection />
      <AiDevelopmentSection />
      <LearningSection />
      <ContactSection />
    </>
  )
}
