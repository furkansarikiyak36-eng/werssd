import Link from 'next/link';
import type { Program } from '@/types';

export default function ProgramCard({ program }: { program: Program }) {
  const dayCount = program.weeks.reduce((n, w) => n + w.days.length, 0);
  return (
    <Link
      href={`/programs/${program.id}`}
      className="group block overflow-hidden rounded-xl border border-white/10 bg-slate-900 transition hover:border-brand/60"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={program.cover_url} alt="" className="h-full w-full object-cover transition group-hover:scale-105" />
      </div>
      <div className="p-4">
        <p className="font-semibold text-white">{program.title}</p>
        <p className="mt-1 line-clamp-2 text-sm text-slate-400">{program.description}</p>
        <p className="mt-2 text-xs text-brand">{program.weeks.length} week · {dayCount} sessions</p>
      </div>
    </Link>
  );
}
