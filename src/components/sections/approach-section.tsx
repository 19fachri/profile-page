import { approachSteps } from '@/data/workflow'
import { Reveal } from '@/components/shared/reveal'
import { SectionHeader } from '@/components/shared/section-header'

export function ApproachSection() {
  return (
    <section id="approach" className="border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <SectionHeader
            index="05"
            label="Engineering approach"
            title="From understanding the problem to maintaining production systems."
          />
        </Reveal>
        <Reveal delay={100}>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
            {approachSteps.map((step) => (
              <li key={step.index} className="border-t border-border pt-6">
                <p className="font-mono text-xs text-brand">{step.index}</p>
                <h3 className="mt-3 text-base font-[550] tracking-[-0.01em]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
