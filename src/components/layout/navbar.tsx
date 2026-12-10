import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/hooks/use-theme'
import { useActiveSection } from '@/hooks/use-active-section'
import { profile } from '@/data/profile'
import { cn } from 'cn'

const NAV_LINKS = [
  { id: 'about', href: '#about', label: 'About' },
  { id: 'experience', href: '#experience', label: 'Experience' },
  { id: 'expertise', href: '#expertise', label: 'Expertise' },
  { id: 'work', href: '#work', label: 'Work' },
  { id: 'approach', href: '#approach', label: 'Approach' },
  { id: 'contact', href: '#contact', label: 'Contact' },
] as const

const NAV_IDS = NAV_LINKS.map((link) => link.id)

export function Navbar() {
  const { theme, toggle } = useTheme()
  const active = useActiveSection(NAV_IDS)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 md:px-10">
        <a
          href="#home"
          className="text-lg font-[550] tracking-[-0.02em] transition-colors hover:text-brand"
        >
          fachri<span className="text-brand">.</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              aria-current={active === link.id ? 'true' : undefined}
              className={cn(
                'text-sm underline-offset-8 decoration-2 transition-colors hover:text-foreground',
                active === link.id
                  ? 'text-foreground underline decoration-brand'
                  : 'text-muted-foreground',
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={
              theme === 'dark'
                ? 'Switch to light theme'
                : 'Switch to dark theme'
            }
            onClick={toggle}
          >
            {theme === 'dark' ? <Sun /> : <Moon />}
          </Button>
          <a
            href={profile.cvHref}
            download
            className="hidden text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline sm:block"
          >
            Download CV
          </a>
          <Button
            variant="ghost"
            size="icon-sm"
            className="lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="animate-in fade-in slide-in-from-top-2 border-t border-border duration-200 lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex w-full max-w-6xl flex-col px-6 py-3 md:px-10"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-border py-3.5 text-base text-foreground last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.cvHref}
              download
              onClick={() => setOpen(false)}
              className="py-3.5 text-sm text-muted-foreground"
            >
              Download CV
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
