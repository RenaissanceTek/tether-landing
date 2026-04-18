import { NextResponse } from 'next/server';
import { promises as fs } from 'node:fs';
import path from 'node:path';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON.' }, { status: 400 });
  }
  const email = typeof (body as { email?: unknown })?.email === 'string'
    ? ((body as { email: string }).email).trim().toLowerCase()
    : '';
  if (!email || !EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ ok: false, error: 'Invalid email.' }, { status: 400 });
  }

  const dir = path.join(process.cwd(), 'data');
  const file = path.join(dir, 'waitlist.jsonl');
  try {
    await fs.mkdir(dir, { recursive: true });
    const entry = JSON.stringify({ email, ts: new Date().toISOString() }) + '\n';
    await fs.appendFile(file, entry, 'utf8');
  } catch {
    return NextResponse.json({ ok: false, error: 'Could not save.' }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
