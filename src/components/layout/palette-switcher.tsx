import type { Palette } from '@/hooks/use-palette'
import { PALETTES, usePalette } from '@/hooks/use-palette'
import { cn } from 'cn'

const OPTIONS: Record<Palette, { label: string; ink: string; paper: string }> =
  {
    indigo: { label: 'Indigo', ink: '#45539f', paper: '#fafaf9' },
    navy: { label: 'CV navy', ink: '#1d6a8d', paper: '#f7f9fa' },
    cyanotype: { label: 'Cyanotype', ink: '#0e7490', paper: '#f6fafa' },
    print: { label: 'Print shop', ink: '#8c3b2e', paper: '#f6f1e6' },
  }

export function PaletteSwitcher() {
  const { palette, setPalette } = usePalette()

  return (
    <div
      role="group"
      aria-label="Color palette"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-0.5 rounded-full border border-border bg-background/90 p-1 shadow-lg backdrop-blur-sm"
    >
      {PALETTES.map((id) => {
        const option = OPTIONS[id]
        const active = palette === id
        return (
          <button
            key={id}
            type="button"
            onClick={() => setPalette(id)}
            aria-pressed={active}
            title={option.label}
            className={cn(
              'flex items-center gap-2 rounded-full px-2 py-1.5 transition-colors md:px-3',
              active ? 'bg-muted' : 'hover:bg-muted/60',
            )}
          >
            <span className="relative block size-4">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 block size-4 rounded-full border border-border"
                style={{ backgroundColor: option.paper }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-y-0 right-0 block size-4 rounded-full border border-background"
                style={{ backgroundColor: option.ink }}
              />
            </span>
            <span
              className={cn(
                'hidden font-mono text-[10px] uppercase tracking-[0.12em] md:inline',
                active ? 'text-foreground' : 'text-muted-foreground',
              )}
            >
              {option.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
