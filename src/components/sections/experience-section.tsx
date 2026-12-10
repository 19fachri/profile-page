import type { Role } from '@/data/experience'
import { roles } from '@/data/experience'
import { Reveal } from '@/components/shared/reveal'
import { SectionHeader } from '@/components/shared/section-header'

function RoleRow({ role }: { role: Role }) {
  return (
    <article className="grid gap-3 py-8 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-3">
        <p className="font-mono text-xs tracking-[0.02em] text-muted-foreground">
          {role.period}
        </p>
        {role.location ? (
          <p className="mt-1.5 font-mono text-[11px] text-muted-foreground">
            {role.location}
          </p>
        ) : null}
      </div>
      <div className="md:col-span-4">
        <h3 className="text-lg font-[550] tracking-[-0.01em]">
          {role.company}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{role.title}</p>
      </div>
      <ul className="space-y-2.5 md:col-span-5">
        {role.points.map((point) => (
          <li
            key={point}
            className="flex gap-3 text-sm leading-6 text-muted-foreground"
          >
            <span
              aria-hidden="true"
              className="select-none text-muted-foreground/50"
            >
              —
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <SectionHeader
            index="02"
            label="Experience"
            title="From IT support desks to production systems."
          />
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-12 divide-y divide-border border-t border-border md:mt-16">
            {roles.map((role) => (
              <RoleRow key={role.company} role={role} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
