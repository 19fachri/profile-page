import { featuredProject, indexProjects } from '@/data/projects'
import type { Project } from '@/data/projects'
import { FigurePanel, FigureRow } from '@/components/shared/figure-panel'
import { Reveal } from '@/components/shared/reveal'
import { SectionHeader } from '@/components/shared/section-header'
import { ArrowUpRight } from 'lucide-react'

function ProjectLink({ href, label }: { href: string; label?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group/link inline-flex items-baseline gap-1.5 font-mono text-xs text-brand"
    >
      <span className="underline-offset-4 group-hover/link:underline">
        {label}
      </span>
      <ArrowUpRight className="size-3.5 shrink-0 self-center transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
    </a>
  )
}

function ProjectRow({ project }: { project: Project }) {
  const name = (
    <span className="flex items-center gap-2 text-base font-[550] tracking-[-0.01em]">
      {project.name}
      {project.href ? (
        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand" />
      ) : null}
    </span>
  )

  return (
    <div className="grid gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-8">
      <div className="md:col-span-4">
        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="group -mx-4 inline-flex items-center gap-2 px-4 py-1.5 transition-colors hover:bg-muted/60"
            aria-label={`${project.name}${project.linkLabel ? ` — ${project.linkLabel}` : ''}`}
          >
            {name}
          </a>
        ) : (
          name
        )}
      </div>
      <p className="text-sm leading-6 text-muted-foreground md:col-span-5">
        {project.description}
      </p>
      <p className="font-mono text-xs leading-5 text-muted-foreground md:col-span-3">
        {project.stack.join(', ')}
      </p>
    </div>
  )
}

export function ProjectsSection() {
  return (
    <section id="work" className="border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <SectionHeader
            index="04"
            label="Selected work"
            title="Backends designed, built, and shipped to production."
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 grid gap-12 border-t border-border pt-10 md:mt-16 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h3 className="text-2xl font-[550] tracking-[-0.02em] md:text-3xl">
                  {featuredProject.name}
                </h3>
                {featuredProject.href ? (
                  <ProjectLink
                    href={featuredProject.href}
                    label={featuredProject.linkLabel}
                  />
                ) : null}
              </div>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
                {featuredProject.category}
              </p>
              <p className="mt-5 max-w-xl text-sm leading-6 text-muted-foreground md:text-[0.95rem] md:leading-7">
                {featuredProject.description}
              </p>
              <ul className="mt-6 space-y-2.5">
                {featuredProject.contributions?.map((contribution) => (
                  <li
                    key={contribution}
                    className="flex gap-3 text-sm leading-6 text-muted-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="select-none text-muted-foreground/50"
                    >
                      —
                    </span>
                    <span>{contribution}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 border-t border-border pt-5 font-mono text-xs leading-6 text-muted-foreground">
                {featuredProject.stack.join(', ')}
              </p>
            </div>
            <div className="md:col-span-5">
              <FigurePanel label="Deployment pipeline" aside="fig. 02">
                <FigureRow
                  index="01"
                  title="build"
                  note="docker image · github actions"
                />
                <FigureRow index="02" title="secrets" note="infisical" />
                <FigureRow index="03" title="release" note="aws ec2" />
                <FigureRow index="04" title="serve" note="nginx · ssl" />
                <FigureRow
                  index="05"
                  title="monitor"
                  note="cloudwatch · posthog"
                />
              </FigurePanel>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-16 divide-y divide-border border-t border-border">
            {indexProjects.map((project) => (
              <ProjectRow key={project.name} project={project} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
