'use client';

import { useMemo } from 'react';
import type { Program, ProgramDay } from '@/types';
import { getSession } from '@/lib/mock-data';
import { usePlayerStore, type PlayerSession } from '@/lib/store/playerStore';
import { useProgressStore } from '@/lib/store/progressStore';
import { useUiStore } from '@/lib/store/uiStore';

function DayRow({ day, queue }: { day: ProgramDay; queue: PlayerSession[] }) {
  const session = getSession(day.session_id);
  const completed = useProgressStore((s) => (session ? s.bySession[session.id]?.completed : false));
  const play = usePlayerStore((s) => s.play);
  const openPlayer = useUiStore((s) => s.openPlayer);

  if (!session) return null;

  return (
    <button
      onClick={() => {
        play(
          { id: session.id, title: session.title, audio_url: session.audio_url, cover_url: session.cover_url, duration: session.duration },
          queue,
        );
        openPlayer();
      }}
      className="flex w-full items-center gap-3 rounded-lg border border-white/10 bg-slate-900 p-3 text-left transition hover:border-brand/60"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-xs text-slate-300">
        {day.day_number}
      </span>
      <span className="flex-1">
        <span className="block text-sm font-medium text-white">{day.title}</span>
        <span className="block text-xs text-slate-400">{session.title}</span>
      </span>
      <span className="text-lg">{completed ? '✓' : '▶︎'}</span>
    </button>
  );
}

export default function ProgramDetail({ program }: { program: Program }) {
  const queue: PlayerSession[] = useMemo(() => {
    const list: PlayerSession[] = [];
    for (const w of program.weeks) {
      for (const d of w.days) {
        const s = getSession(d.session_id);
        if (s) list.push({ id: s.id, title: s.title, audio_url: s.audio_url, cover_url: s.cover_url, duration: s.duration });
      }
    }
    return list;
  }, [program]);

  const total = queue.length;
  const done = useProgressStore((s) => queue.filter((q) => s.bySession[q.id]?.completed).length);
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="mx-auto max-w-2xl">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={program.cover_url} alt="" className="h-56 w-full rounded-2xl object-cover" />
      <h1 className="mt-5 text-3xl font-bold text-white">{program.title}</h1>
      <p className="mt-2 text-slate-300">{program.description}</p>

      <div className="mt-4">
        <div className="flex justify-between text-xs text-slate-400">
          <span>Progress</span>
          <span>{done}/{total} · {pct}%</span>
        </div>
        <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full bg-brand" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="mt-6 space-y-5">
        {program.weeks.map((week) => (
          <section key={week.id}>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
              Week {week.week_number}{week.title ? ` · ${week.title}` : ''}
            </h2>
            <div className="space-y-2">
              {week.days.map((day) => (
                <DayRow key={day.id} day={day} queue={queue} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-8 text-xs text-slate-500">For educational purposes; not medical advice.</p>
    </div>
  );
}
