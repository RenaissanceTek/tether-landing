export function Hero() {
  return (
    <section className="hero-gradient">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-ink-800 bg-ink-900/60 px-3 py-1 text-xs text-ink-300">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent-500" />
            Peer-accountable focus timer
          </div>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-ink-50 sm:text-6xl">
            Willpower fails. Your friends don&rsquo;t.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-300 sm:text-xl">
            Start a focus session. Your accountability partner sees if you break it.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#waitlist"
              className="inline-flex items-center justify-center rounded-md bg-accent-500 px-5 py-3 text-base font-medium text-ink-950 hover:bg-accent-400"
            >
              Join the waitlist
            </a>
            <a
              href="#how"
              className="inline-flex items-center justify-center rounded-md border border-ink-700 px-5 py-3 text-base font-medium text-ink-100 hover:border-ink-500 hover:text-ink-50"
            >
              How it works
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
