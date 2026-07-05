'use client';

import Link from 'next/link';
import type { Session } from '@/types';
import { useProgressStore } from '@/lib/store/progressStore';
import { formatMinutes } from '@/lib/utils';

export default function SessionCard({ session }: { session: Session }) {
  const completed = useProgressStore((s) => s.bySession[session.id]?.completed);

  return (
    <Link
      href={`/session/${session.id}`}
      className="group block overflow-hidden rounded-xl border border-white/10 bg-slate-900 transition hover:border-brand/60"
    >
      <div className="relative aspect-square overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={session.cover_url}
          alt=""
          className="h-full w-full object-cover transition group-hover:scale-105"
        />
        {session.is_premium && (
          <span className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-xs text-amber-300">
            Premium
          </span>
        )}
        {completed && (
          <span className="absolute left-2 top-2 rounded-full bg-emerald-500/90 px-2 py-0.5 text-xs text-white">
            ✓ Done
          </span>
        )}
      </div>
      <div className="p-3">
        <p className="line-clamp-1 text-sm font-medium text-white">{session.title}</p>
        <p className="mt-0.5 text-xs text-slate-400">{formatMinutes(session.duration)}</p>
      </div>
    </Link>
  );
}
