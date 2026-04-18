'use client';

import { useState } from 'react';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function Waitlist() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    setStatus('submitting');
    setErrorMsg('');
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || 'Something went wrong.');
      }
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  return (
    <section id="waitlist" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="rounded-2xl border border-ink-800 bg-gradient-to-br from-ink-900 to-ink-950 p-8 sm:p-12">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-ink-50 sm:text-4xl">
            Join the waitlist
          </h2>
          <p className="mt-3 text-ink-300">
            We will email you once when Tether is ready. No spam, no sequences.
          </p>
        </div>
        {status === 'success' ? (
          <div className="mt-8 rounded-md border border-accent-500/40 bg-accent-500/10 p-4 text-accent-400">
            You are on the list. Thanks.
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="waitlist-email" className="sr-only">
              Email address
            </label>
            <input
              id="waitlist-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="flex-1 rounded-md border border-ink-700 bg-ink-900 px-4 py-3 text-base text-ink-50 placeholder:text-ink-500 focus:border-accent-500 focus:outline-none focus:ring-1 focus:ring-accent-500"
            />
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex items-center justify-center rounded-md bg-accent-500 px-5 py-3 text-base font-medium text-ink-950 hover:bg-accent-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'submitting' ? 'Joining...' : 'Join waitlist'}
            </button>
          </form>
        )}
        {status === 'error' && (
          <p className="mt-3 text-sm text-red-400">{errorMsg}</p>
        )}
      </div>
    </section>
  );
}
