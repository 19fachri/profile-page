import { profile } from '@/data/profile'
import { Reveal } from '@/components/shared/reveal'
import { SectionHeader } from '@/components/shared/section-header'

const facts: { label: string; value: string }[] = [
  { label: 'Location', value: profile.location },
  { label: 'Focus', value: 'Golang, system architecture, AWS infrastructure' },
  {
    label: 'Education',
    value: 'BSc Computer Science — University of Mataram (2013 – 2017)',
  },
  {
    label: 'Bootcamp',
    value: 'Fullstack JavaScript Immersive — Hacktiv8 Indonesia (2021 – 2022)',
  },
]

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <SectionHeader
            index="01"
            label="About me"
            title="Engineering with a focus on building reliable systems."
          />
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-8">
            <div className="space-y-5 text-[0.95rem] leading-[1.75] text-muted-foreground md:col-span-7">
              <p>
                I&rsquo;m Isni Fachri Rizal — most people call me Fachri.
                I&rsquo;m a backend software engineer specializing in Golang,
                with hands-on experience designing, developing, and deploying
                backend systems from the ground up: system architecture,
                database design, API development, third-party integrations,
                cloud infrastructure, and production deployment.
              </p>
              <p>
                I&rsquo;ve built backends for multi-tenant SaaS, AI/LLM-powered
                automation, marketplaces, and e-commerce, with depth in
                event-driven pipelines (RabbitMQ), Go concurrency patterns, and
                payment integrations (Stripe, Paddle, APS) — and stayed with
                them in production: AWS EC2, RDS, S3, Nginx, SSL, Docker, CI/CD,
                monitoring, and day-to-day maintenance. I care about software
                that doesn&rsquo;t just work in a demo, but holds up in
                operations.
              </p>
              <p>
                Given a problem, I like to start underneath it — what the
                business actually needs, what the data implies, and what the
                simplest reliable architecture that can carry both looks like.
                Then I build it, connect it to everything around it, and look
                after it once it&rsquo;s live.
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <dl className="divide-y divide-border border-t border-border">
                {facts.map((fact) => (
                  <div key={fact.label} className="py-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-6">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
