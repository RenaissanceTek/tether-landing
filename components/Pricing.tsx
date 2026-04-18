const TIERS = [
  {
    name: 'Solo',
    price: '$4.99',
    cadence: '/ month',
    tagline: 'Just the timer and the blocker. No social features.',
    features: [
      'Unlimited focus sessions',
      'App and site blocking',
      'Streak calendar',
    ],
    accent: false,
  },
  {
    name: 'Tethered',
    price: '$7.99',
    cadence: '/ month',
    tagline: 'The whole point. Up to 3 accountability partner slots.',
    features: [
      'Everything in Solo',
      'Up to 3 accountability partners',
      'Friend stream + shared streaks',
    ],
    accent: true,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight text-ink-50 sm:text-4xl">
          Pricing preview
        </h2>
        <p className="mt-3 text-ink-300">
          Not live yet. Waitlist members get the first month free at launch.
        </p>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {TIERS.map((t) => (
          <div
            key={t.name}
            className={
              'rounded-2xl border p-6 ' +
              (t.accent
                ? 'border-accent-500/40 bg-accent-500/5'
                : 'border-ink-800 bg-ink-900/60')
            }
          >
            <div className="flex items-baseline justify-between">
              <h3 className="text-lg font-semibold text-ink-50">{t.name}</h3>
              <div className="text-right">
                <span className="text-2xl font-semibold text-ink-50">{t.price}</span>
                <span className="ml-1 text-sm text-ink-400">{t.cadence}</span>
              </div>
            </div>
            <p className="mt-2 text-sm text-ink-300">{t.tagline}</p>
            <ul className="mt-5 space-y-2 text-sm text-ink-200">
              {t.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span
                    className={
                      'mt-2 inline-block h-1.5 w-1.5 flex-none rounded-full ' +
                      (t.accent ? 'bg-accent-400' : 'bg-ink-500')
                    }
                  />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
