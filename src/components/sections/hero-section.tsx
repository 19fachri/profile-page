import { buttonVariants } from '@/components/ui/button'
import { FigurePanel, FigureRow } from '@/components/shared/figure-panel'
import { coreStack } from '@/data/skills'
import { profile } from '@/data/profile'
import { cn } from 'cn'
import type { CSSProperties } from 'react'

function delay(value: number): CSSProperties {
  return { '--delay': `${value}ms` } as CSSProperties
}

export function HeroSection() {
  return (
    <section id="home" aria-label="Introduction" className="relative">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[480px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <div className="grid gap-14 pt-16 md:pt-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <p
              className="rise font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground"
              style={delay(0)}
            >
              Hello, I&rsquo;m <span className="text-foreground">Fachri</span> —
              Software Engineer
            </p>
            <h1
              className="rise mt-8 text-balance text-[clamp(2.5rem,6vw,4.75rem)] font-[600] leading-[1.04] tracking-[-0.03em]"
              style={delay(100)}
            >
              Building{' '}
              <em className="font-display text-[1.08em] font-normal italic">
                Reliable
              </em>{' '}
              Software Systems,
              <span className="text-muted-foreground">
                {' '}
                From Architecture to{' '}
                <em className="font-display text-[1.08em] font-normal italic">
                  Production
                </em>
                .
              </span>
            </h1>
            <p
              className="rise mt-8 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-[1.7]"
              style={delay(200)}
            >
              I&rsquo;m a Software Engineer passionate about building scalable
              backend systems, designing robust architectures, developing
              seamless API integrations, and managing cloud infrastructure. I
              enjoy working across the entire software development lifecycle —
              from understanding business requirements and system design to
              implementation, deployment, and production operations.
            </p>
            <div
              className="rise mt-10 flex flex-wrap items-center gap-3"
              style={delay(300)}
            >
              <a
                href="#work"
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'h-11 rounded-md px-5',
                )}
              >
                Explore My Work
              </a>
              <a
                href="#contact"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'h-11 rounded-md px-5',
                )}
              >
                Get In Touch
              </a>
            </div>
            <div className="rise mt-10" style={delay(380)}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Core stack
              </p>
              <p className="mt-2.5 font-mono text-sm leading-7 text-foreground">
                {coreStack.map((tool, index) => (
                  <span key={tool}>
                    {tool}
                    {index < coreStack.length - 1 ? (
                      <span className="text-muted-foreground/40"> · </span>
                    ) : null}
                  </span>
                ))}
              </p>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rise lg:mt-2" style={delay(400)}>
              <FigurePanel label="Production topology" aside="fig. 01">
                <FigureRow
                  index="01"
                  title="nginx"
                  note="reverse proxy · ssl"
                />
                <FigureRow index="02" title="api" note="golang · gin" />
                <FigureRow index="03" title="queue" note="rabbitmq" />
                <FigureRow
                  index="04"
                  title="postgres"
                  note="primary datastore"
                />
                <FigureRow index="05" title="redis" note="cache" />
                <FigureRow
                  index="06"
                  title="aws ec2"
                  note="docker · rds · s3"
                />
                <FigureRow
                  index="07"
                  title="ci/cd"
                  note="github actions · infisical"
                />
              </FigurePanel>
            </div>
          </div>
        </div>

        <div
          className="rise mt-16 border-t border-border pb-16 md:mt-20 md:pb-24"
          style={delay(500)}
        >
          <dl className="grid gap-x-8 gap-y-6 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Location
              </dt>
              <dd className="mt-1.5 text-sm">{profile.locationShort}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Focus
              </dt>
              <dd className="mt-1.5 text-sm">{profile.positioning}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Email
              </dt>
              <dd className="mt-1.5 text-sm">
                <a
                  href={`mailto:${profile.email}`}
                  className="underline-offset-4 transition-colors hover:text-brand hover:underline"
                >
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Profile
              </dt>
              <dd className="mt-1.5 text-sm">
                <a
                  href={profile.linkedinHref}
                  target="_blank"
                  rel="noreferrer"
                  className="underline-offset-4 transition-colors hover:text-brand hover:underline"
                >
                  {profile.linkedinLabel}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
