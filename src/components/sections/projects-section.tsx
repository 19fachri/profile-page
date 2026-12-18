import { featuredProject, indexProjects } from '@/data/projects'
import type { Project } from '@/data/projects'
import { Reveal } from '@/components/shared/reveal'
import { SectionHeader } from '@/components/shared/section-header'
import { ArrowUpRight } from 'lucide-react'
import type { KeyboardEvent } from 'react'
import { useState } from 'react'
import { cn } from 'cn'

const projects: Project[] = [featuredProject, ...indexProjects]

function formatIndex(value: number) {
  return String(value + 1).padStart(2, '0')
}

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

function ProjectDetail({ project }: { project: Project }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h3 className="text-2xl font-[550] tracking-[-0.02em] md:text-3xl">
          {project.name}
        </h3>
        {project.href ? (
          <ProjectLink href={project.href} label={project.linkLabel} />
        ) : null}
      </div>
      <p className="mt-2 font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
        {project.category}
      </p>
      {project.meta ? (
        <p className="mt-3 font-mono text-xs tracking-[0.02em] text-muted-foreground">
          {project.meta}
        </p>
      ) : null}
      <p className="mt-5 max-w-xl text-sm leading-6 text-muted-foreground md:text-[0.95rem] md:leading-7">
        {project.description}
      </p>
      {project.contributions ? (
        <ul className="mt-6 space-y-2.5">
          {project.contributions.map((contribution) => (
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
      ) : null}
      <p className="mt-7 border-t border-border pt-5 font-mono text-xs leading-6 text-muted-foreground">
        {project.stack.join(', ')}
      </p>
    </div>
  )
}

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = projects[activeIndex]

  const handleListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    const direction = event.key === 'ArrowDown' ? 1 : -1
    const next = (activeIndex + direction + projects.length) % projects.length
    setActiveIndex(next)
    document.getElementById(`project-tab-${next}`)?.focus()
  }

  return (
    <section id="work" className="border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <SectionHeader
            index="02"
            label="Selected work"
            title="Backends designed, built, and shipped to production."
          />
        </Reveal>

        <Reveal delay={100}>
          {/* Mobile: horizontal chip selector */}
          <div
            role="tablist"
            aria-label="Projects"
            className="-mx-6 mt-10 flex snap-x gap-2 overflow-x-auto px-6 pb-2 lg:hidden"
          >
            {projects.map((project, index) => (
              <button
                key={project.name}
                type="button"
                role="tab"
                id={`project-tab-${index}`}
                aria-selected={index === activeIndex}
                aria-controls="work-panel"
                onClick={() => setActiveIndex(index)}
                className={cn(
                  'shrink-0 snap-start rounded-full border px-3.5 py-1.5 text-sm transition-colors',
                  index === activeIndex
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border text-muted-foreground hover:text-foreground',
                )}
              >
                {project.name}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-10 border-t border-border pt-8 lg:mt-16 lg:grid-cols-12 lg:gap-8 lg:border-t-0 lg:pt-0">
            {/* Desktop: sticky project list */}
            <div className="hidden lg:col-span-4 lg:block">
              <div
                role="tablist"
                aria-orientation="vertical"
                aria-label="Projects"
                onKeyDown={handleListKeyDown}
                className="sticky top-24 border-y border-border"
              >
                {projects.map((project, index) => (
                  <button
                    key={project.name}
                    type="button"
                    role="tab"
                    id={`project-tab-${index}`}
                    aria-selected={index === activeIndex}
                    aria-controls="work-panel"
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      'flex w-full items-baseline justify-between gap-4 border-b border-border px-1 py-4 text-left transition-colors last:border-b-0',
                      index === activeIndex
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <span className="text-base font-[550] tracking-[-0.01em]">
                      {project.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'font-mono text-xs transition-colors',
                        index === activeIndex
                          ? 'text-brand'
                          : 'text-muted-foreground/50',
                      )}
                    >
                      {formatIndex(index)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Detail panel */}
            <div className="lg:col-span-8">
              <div
                key={active.name}
                id="work-panel"
                role="tabpanel"
                aria-labelledby={`project-tab-${activeIndex}`}
                className="animate-in fade-in slide-in-from-bottom-1 duration-300"
              >
                <ProjectDetail project={active} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
