const STEPS = [
  {
    n: '1',
    title: 'Add 1\u20133 accountability partners',
    body: 'Invite people you actually respect. Roommates, lifting partners, a sibling. Partners opt-in and can leave any time.',
  },
  {
    n: '2',
    title: 'Start a focus session',
    body: 'Pick a length and the apps you want blocked. Tether locks them for the session. No override button.',
  },
  {
    n: '3',
    title: 'They see your streak \u2014 or your slip',
    body: 'Held sessions add to your streak. Broken ones show up on your partners\u2019 stream. That is it. No shaming, no push notifications at them.',
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight text-ink-50 sm:text-4xl">
          How it works
        </h2>
        <p className="mt-3 text-ink-300">
          Three steps. Setup is under two minutes.
        </p>
      </div>
      <ol className="mt-10 grid gap-4 sm:grid-cols-3">
        {STEPS.map((s) => (
          <li
            key={s.n}
            className="rounded-2xl border border-ink-800 bg-ink-900/60 p-6"
          >
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-accent-500/50 bg-accent-500/10 font-mono text-sm text-accent-400">
              {s.n}
            </div>
            <h3 className="mt-4 text-lg font-semibold text-ink-50">{s.title}</h3>
            <p className="mt-2 text-sm text-ink-300">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
