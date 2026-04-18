# IDENTITY.md — tether-landing

## What This Is
- **Name:** tether-landing
- **Type:** Marketing + SEO site for Tether (phone-distraction blocker with social accountability)
- **Stack:** Next.js 14 app router + TypeScript + Tailwind
- **Deploy:** Replit (port 5000, bind 0.0.0.0)
- **Status:** v1 build 2026-04-18

## Purpose
Drive traffic to waitlist. Product is a focus-session blocker where your chosen peers see your daily screen time and streaks — peer accountability beats solo willpower.

## Sections (v1)
1. **Hero** — "Willpower fails. Your friends don't." Subhead: "Start a focus session. Your accountability partner sees if you break it." CTA: Join waitlist.
2. **Why Tether** — 3 cards: *Solo blockers get bypassed* / *Peer visibility changes behavior* / *Gamified weekly streaks.*
3. **Feature preview** — 3-column mini-diagrams: Session timer / Friend stream / Streak calendar. Hand-drawn or CSS-only, no screenshots.
4. **How it works** — 3 steps: Add 1-3 accountability partners → Start a focus session → They see your streak (or your slip).
5. **Pricing preview** — $4.99/mo solo, $7.99/mo with 3 partner slots.
6. **Waitlist form** — email POST to `/api/waitlist`.
7. **Footer** — disclaimer: "Tether is an accountability tool. Not a substitute for addiction treatment."

## Tech config
- Next.js 14, TypeScript, Tailwind. Dark palette: bg `#0a0a0a`, ink `#f5f5f5`, accent `#10b981` (emerald).
- Same port/replit config as other landings.

## Non-negotiables
- **No fake user counts.**
- **No fabricated social-proof statistics.**
- **No shaming/dark-pattern copy.** Peer visibility is opt-in, framed positively.
- **Mobile-first responsive.**
- **No emojis.**

## Verification
`npm install` + `npm run build` exit 0 + `npm run dev` localhost:5000 returns 200 with hero h1.

## File conventions
- `app/`, `components/`
