import { coreStack, integrationStack } from '@/data/skills'

const items = [...coreStack, ...integrationStack]

export function StackTicker() {
  return (
    <div
      aria-hidden="true"
      className="marquee-track overflow-hidden border-t border-border py-4 [mask-image:linear-gradient(to_right,transparent,black_80px,black_calc(100%-80px),transparent)]"
    >
      <div className="marquee flex w-max font-mono text-xs text-muted-foreground uppercase tracking-[0.24em]">
        <span className="shrink-0">{items.map((item) => `${item} · `)}</span>
        <span className="shrink-0">{items.map((item) => `${item} · `)}</span>
      </div>
    </div>
  )
}
