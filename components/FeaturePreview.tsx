export function FeaturePreview() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight text-ink-50 sm:text-4xl">
          What you get
        </h2>
        <p className="mt-3 text-ink-300">
          Three surfaces. Nothing else to learn.
        </p>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <SessionTimerCard />
        <FriendStreamCard />
        <StreakCalendarCard />
      </div>
    </section>
  );
}

function Card({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-ink-800 bg-ink-900/60 p-6">
      <div className="text-xs uppercase tracking-widest text-accent-500">{label}</div>
      <div className="mt-1 text-lg font-semibold text-ink-50">{title}</div>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function SessionTimerCard() {
  const size = 120;
  const stroke = 8;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const progress = 0.62;
  return (
    <Card label="01" title="Session timer">
      <div className="flex items-center justify-center">
        <div className="relative" style={{ width: size, height: size }}>
          <svg width={size} height={size} className="-rotate-90">
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              stroke="#1a1a1a"
              strokeWidth={stroke}
              fill="none"
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              stroke="#10b981"
              strokeWidth={stroke}
              fill="none"
              strokeDasharray={c}
              strokeDashoffset={c * (1 - progress)}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="font-mono text-2xl text-ink-50">24:18</div>
            <div className="text-[10px] uppercase tracking-widest text-ink-400">Deep work</div>
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-ink-300">
        Pick a length. Pick the apps to block. Lock it in.
      </p>
    </Card>
  );
}

function FriendStreamCard() {
  const rows = [
    { name: 'Maya', status: 'Focus 45m', ok: true },
    { name: 'Dev', status: 'Broke session', ok: false },
    { name: 'Jules', status: 'Focus 25m', ok: true },
  ];
  return (
    <Card label="02" title="Friend stream">
      <ul className="space-y-2">
        {rows.map((r) => (
          <li
            key={r.name}
            className="flex items-center justify-between rounded-md border border-ink-800 bg-ink-950 px-3 py-2 text-sm"
          >
            <span className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink-800 text-xs text-ink-200">
                {r.name[0]}
              </span>
              <span className="text-ink-100">{r.name}</span>
            </span>
            <span
              className={
                r.ok ? 'text-xs text-accent-400' : 'text-xs text-ink-400'
              }
            >
              {r.status}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ink-300">
        A short feed of your partners&rsquo; sessions. No likes, no comments.
      </p>
    </Card>
  );
}

function StreakCalendarCard() {
  const cells = Array.from({ length: 28 }, (_, i) => {
    const level = [0, 1, 2, 3][(i * 13) % 4];
    return level;
  });
  const bg = ['bg-ink-800', 'bg-accent-600/40', 'bg-accent-500/70', 'bg-accent-400'];
  return (
    <Card label="03" title="Streak calendar">
      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((lvl, i) => (
          <div
            key={i}
            className={`h-5 rounded-sm ${bg[lvl]}`}
            aria-hidden
          />
        ))}
      </div>
      <p className="mt-4 text-sm text-ink-300">
        Four weeks at a glance. One square per day. Data, not guilt.
      </p>
    </Card>
  );
}
