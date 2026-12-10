import { aiPractices } from '@/data/workflow'
import { Reveal } from '@/components/shared/reveal'

export function AiDevelopmentSection() {
  return (
    <section
      aria-labelledby="ai-development-heading"
      className="border-t bg-muted/60"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:px-10 md:py-20">
        <Reveal>
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                AI-assisted development
              </p>
              <h2
                id="ai-development-heading"
                className="mt-4 max-w-md text-2xl font-[550] leading-[1.2] tracking-[-0.02em] md:text-[1.75rem]"
              >
                A faster engineer, the same standards.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground md:text-[0.95rem] md:leading-7">
                I use AI tools deliberately across the development lifecycle —
                from writing specs to reviewing code. AI accelerates the work;
                it doesn&rsquo;t replace the fundamentals. Technical decisions,
                implementation, validation, testing, and quality assurance
                remain the engineer&rsquo;s responsibility — mine.
              </p>
            </div>
            <ul className="grid gap-x-10 md:col-span-7 sm:grid-cols-2">
              {aiPractices.map((practice) => (
                <li
                  key={practice.label}
                  className="border-t border-border py-4"
                >
                  <h3 className="text-sm font-[550]">{practice.label}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {practice.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
