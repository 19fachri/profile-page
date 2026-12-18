const STATS = [
  { value: '07', label: 'Production backends shipped' },
  { value: '03', label: 'Payment gateway integrations' },
  { value: '60+', label: 'Service-layer test files' },
  { value: '03+', label: 'Years building with Go' },
]

export function StatsBand() {
  return (
    <section
      aria-label="Career highlights"
      className="bg-brand text-background"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-12 md:px-10 md:py-14">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-2">
              <dt className="font-mono text-[11px] tracking-[0.14em] text-background/70 uppercase">
                {stat.label}
              </dt>
              <dd className="font-mono text-4xl font-[600] tracking-[-0.02em] md:text-5xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
