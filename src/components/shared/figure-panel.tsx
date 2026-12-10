import type { ReactNode } from 'react'
import { cn } from 'cn'

interface FigurePanelProps {
  label: string
  aside?: string
  children: ReactNode
  className?: string
}

export function FigurePanel({
  label,
  aside,
  children,
  className,
}: FigurePanelProps) {
  return (
    <figure className={cn('border border-border', className)}>
      <figcaption className="flex items-center justify-between gap-4 border-b border-border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        <span>{label}</span>
        {aside ? <span aria-hidden="true">{aside}</span> : null}
      </figcaption>
      <div role="presentation">{children}</div>
    </figure>
  )
}

interface FigureRowProps {
  index?: string
  title: string
  note?: string
}

export function FigureRow({ index, title, note }: FigureRowProps) {
  return (
    <div className="flex items-baseline gap-3 border-b border-border px-4 py-3 font-mono text-xs last:border-b-0">
      {index ? <span className="w-5 shrink-0 text-brand">{index}</span> : null}
      <span className="w-16 shrink-0 font-medium text-foreground">{title}</span>
      {note ? (
        <span className="min-w-0 text-muted-foreground">{note}</span>
      ) : null}
    </div>
  )
}
