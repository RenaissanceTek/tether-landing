import Link from 'next/link';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink-800/80 bg-ink-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-ink-50">
          <span
            aria-hidden
            className="inline-block h-2.5 w-2.5 rounded-full bg-accent-500"
          />
          <span className="text-lg font-semibold tracking-tight">Tether</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-ink-300 sm:flex">
          <a href="#why" className="hover:text-ink-50">Why Tether</a>
          <a href="#how" className="hover:text-ink-50">How it works</a>
          <a href="#pricing" className="hover:text-ink-50">Pricing</a>
          <a
            href="#waitlist"
            className="rounded-md bg-accent-500 px-3 py-1.5 font-medium text-ink-950 hover:bg-accent-400"
          >
            Join waitlist
          </a>
        </nav>
        <a
          href="#waitlist"
          className="rounded-md bg-accent-500 px-3 py-1.5 text-sm font-medium text-ink-950 hover:bg-accent-400 sm:hidden"
        >
          Join
        </a>
      </div>
    </header>
  );
}
