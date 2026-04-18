const CARDS = [
  {
    title: 'Solo blockers get bypassed',
    body: 'Screen Time, app limits, site blockers \u2014 every one of them has an override you will use at 11pm on a hard day. The lock has to be social, not technical.',
  },
  {
    title: 'Peer visibility changes behavior',
    body: 'When someone you chose can see whether you held the session, the cost of breaking it stops being abstract. Not shame. Just presence.',
  },
  {
    title: 'Gamified weekly streaks',
    body: 'Streaks, weekly recaps, and a shared scoreboard with your partners. Small wins compound. Missed days are data, not verdicts.',
  },
];

export function WhyTether() {
  return (
    <section id="why" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight text-ink-50 sm:text-4xl">
          Why Tether
        </h2>
        <p className="mt-3 text-ink-300">
          Focus tools built for one person break the moment that person wants to bypass them. Tether adds the one variable that actually moves the needle: someone who will see it.
        </p>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {CARDS.map((c) => (
          <div
            key={c.title}
            className="rounded-2xl border border-ink-800 bg-ink-900/60 p-6"
          >
            <h3 className="text-lg font-semibold text-ink-50">{c.title}</h3>
            <p className="mt-3 text-sm text-ink-300">{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
