export function SiteFooter() {
  return (
    <footer className="border-t border-ink-800 bg-ink-950">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-ink-400 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="font-semibold text-ink-100">Tether</div>
            <div className="mt-1">Social accountability for focus.</div>
          </div>
          <div className="flex gap-6">
            <a href="#why" className="hover:text-ink-100">Why</a>
            <a href="#how" className="hover:text-ink-100">How</a>
            <a href="#pricing" className="hover:text-ink-100">Pricing</a>
            <a href="#waitlist" className="hover:text-ink-100">Waitlist</a>
          </div>
        </div>
        <div className="mt-8 text-xs text-ink-500">
          &copy; {new Date().getFullYear()} Tether. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
