import { integrationStack, skillGroups } from '@/data/skills'
import { Reveal } from '@/components/shared/reveal'
import { SectionHeader } from '@/components/shared/section-header'

export function ExpertiseSection() {
  return (
    <section id="expertise" className="border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <SectionHeader
            index="03"
            label="Expertise"
            title="The stack I build and operate with."
            description="Organized around what I design, build, and look after in production — each group anchored by the technology I work with daily."
          />
        </Reveal>
        <Reveal delay={100}>
          <ul className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <li
                key={group.label}
                className="border-t-2 border-foreground pt-5"
              >
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {group.label}
                </h3>
                <p className="mt-4 text-2xl font-[550] tracking-[-0.02em]">
                  {group.lead}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm leading-6 text-muted-foreground">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="mt-14 border-t border-border pt-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              Integration experience
            </h3>
            <p className="mt-2.5 font-mono text-[0.8rem] leading-6 text-foreground">
              {integrationStack.join(', ')}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
