# SerenityKit — Meditation / Wellness App Starter Kit (Working Skeleton)

Launch your own branded meditation app. This is the **working skeleton**: it runs with zero backend on built-in mock data, so you can see the core flow — a single-instance audio player, program/course flow, and visible progress — in under 5 minutes.

> For educational purposes; not medical advice.

## Quick start (≤ 5 min, no backend needed)

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you'll land on **Browse** with 3 sample sessions and a demo program. Play one, and use the mini-player at the bottom or the full player.

That's it. No Supabase, no keys required for the skeleton.

## What works in this skeleton

- **Single-instance audio player** (Howler + Zustand) — one audio object app-wide, mounted once in `PlayerProvider`, so you never get double audio.
- **Background playback + lock-screen controls** via the Media Session API (`useMediaSession`) — metadata, play/pause, ±10s, prev/next. Test on an installed PWA on a real phone; see `docs` notes.
- **Program / course flow** — programs → weeks → days → sessions (guided, not a flat list).
- **Visible progress** — per-session completion + a progress bar, persisted in `localStorage`.
- **Mini + full player**, browse by category, session detail.

## Project structure

```
src/
├── app/                 # routes: /, /browse, /programs, /programs/[id], /session/[id]
├── components/          # Navbar, FooterPlayer, FullPlayer, SessionCard, ProgramCard, ui/
├── hooks/               # useAudioPlayer (Howler), useMediaSession
├── lib/
│   ├── store/           # playerStore, progressStore (Zustand)
│   ├── mock-data.ts     # sessions, categories, programs (the skeleton's data source)
│   └── utils.ts
└── types/               # shared types
public/sample-content/   # 3 placeholder audio files (replace with your own)
```

## Replace the sample audio

`public/sample-content/` ships **placeholder** audio so the player works offline. Swap in your own royalty-free sessions (keep the same filenames or update `src/lib/mock-data.ts`).

## Going beyond the skeleton (optional)

1. Set `NEXT_PUBLIC_DATA_SOURCE=supabase` in `.env.local` and add your Supabase keys.
2. Replace the mock data layer with Supabase queries (the data shapes in `src/types` already match a typical schema).
3. Wire the subscription stub to a real provider (Lemon Squeezy / Stripe / RevenueCat).

## White-label

Change the app name in `.env.local` (`NEXT_PUBLIC_APP_NAME`) and the brand color in `src/app/globals.css` (`--brand`). One place each.

## License

See `LICENSE.md`. Full white-label rights to ship to your own users; reselling the kit itself as a competing boilerplate is not permitted.
