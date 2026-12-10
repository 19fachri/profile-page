import { profile } from '@/data/profile'

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-6 pb-10 pt-8 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-base font-[550] tracking-[-0.02em]">
              fachri<span className="text-brand">.</span>
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              © {new Date().getFullYear()} {profile.fullName}. Built with React,
              TypeScript, and Tailwind CSS.
            </p>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            {profile.locationShort} — UTC+8
          </p>
        </div>
      </div>
    </footer>
  )
}
