import type { ReactNode } from 'react'
import { cn } from 'cn'

interface SectionHeaderProps {
  index: string
  label: string
  title: ReactNode
  description?: string
  className?: string
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('relative', className)}>
      <span
        aria-hidden="true"
        className="numeral-outline pointer-events-none absolute -top-8 right-0 select-none font-mono text-[4.5rem] leading-none font-[650] tracking-tight sm:block md:-top-14 md:text-[9rem]"
      >
        {index}
      </span>
      <div className="relative grid gap-6 md:grid-cols-12">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground md:col-span-3">
          <span className="text-brand">{index}</span>
          <span className="mx-2.5">—</span>
          <span>{label}</span>
        </p>
        <div className="md:col-span-9">
          <h2 className="max-w-2xl text-balance text-3xl font-[550] leading-[1.15] tracking-[-0.02em] md:text-4xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}
