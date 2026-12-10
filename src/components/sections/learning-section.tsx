import { learningItems } from '@/data/workflow'
import { Reveal } from '@/components/shared/reveal'
import { SectionHeader } from '@/components/shared/section-header'

export function LearningSection() {
  return (
    <section id="learning" className="border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <SectionHeader
            index="06"
            label="Continuous learning"
            title="Currently on the bench, not yet on the stack."
            description="Technologies I'm exploring — kept deliberately separate from the established professional experience above."
          />
        </Reveal>
        <Reveal delay={100}>
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-3 md:mt-16">
            {learningItems.map((item) => (
              <li key={item.title} className="border-t border-border pt-6">
                <h3 className="text-base font-[550] tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
