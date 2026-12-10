import { profile } from '@/data/profile'
import { Reveal } from '@/components/shared/reveal'
import { SectionHeader } from '@/components/shared/section-header'
import { ArrowUpRight } from 'lucide-react'

const contactRows: {
  label: string
  value: string
  href: string
  external?: boolean
  download?: boolean
}[] = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Phone', value: profile.phone, href: profile.phoneHref },
  {
    label: 'LinkedIn',
    value: profile.linkedinLabel,
    href: profile.linkedinHref,
    external: true,
  },
  {
    label: 'CV',
    value: 'Download CV — PDF',
    href: profile.cvHref,
    download: true,
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <SectionHeader
            index="07"
            label="Let's connect"
            title="Have a project in mind? Let's build something meaningful."
            description="I'm always interested in connecting with people, exploring interesting engineering challenges, and discussing opportunities to build impactful software."
          />
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-12 divide-y divide-border border-t border-border md:mt-16">
            {contactRows.map((row) => (
              <a
                key={row.label}
                href={row.href}
                {...(row.external
                  ? { target: '_blank', rel: 'noreferrer' }
                  : {})}
                {...(row.download ? { download: true } : {})}
                className="group -mx-4 grid gap-2 px-4 py-6 transition-colors hover:bg-muted/60 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground md:col-span-3">
                  {row.label}
                </span>
                <span className="break-all text-lg font-[550] tracking-[-0.01em] transition-colors group-hover:text-brand md:col-span-7">
                  {row.value}
                </span>
                {row.external || row.download ? (
                  <span
                    aria-hidden="true"
                    className="hidden justify-end md:col-span-2 md:flex"
                  >
                    <ArrowUpRight className="size-4 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                  </span>
                ) : null}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
