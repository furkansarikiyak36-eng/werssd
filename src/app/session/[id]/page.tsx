import { notFound } from 'next/navigation';
import { getSession, getCategoryName } from '@/lib/mock-data';
import { formatMinutes } from '@/lib/utils';
import PlayButton from '@/components/PlayButton';

export function generateStaticParams() {
  return [{ id: 's1' }, { id: 's2' }, { id: 's3' }];
}

export default function SessionPage({ params }: { params: { id: string } }) {
  const session = getSession(params.id);
  if (!session) notFound();

  return (
    <div className="mx-auto max-w-2xl">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={session.cover_url} alt="" className="h-64 w-full rounded-2xl object-cover" />
      <div className="mt-5 flex items-center gap-2 text-xs text-brand">
        <span>{getCategoryName(session.category_id)}</span>
        <span aria-hidden>·</span>
        <span>{formatMinutes(session.duration)}</span>
        {session.is_premium && <span className="text-amber-300">· Premium</span>}
      </div>
      <h1 className="mt-2 text-3xl font-bold text-white">{session.title}</h1>
      <p className="mt-3 text-slate-300">{session.description}</p>

      <div className="mt-6">
        <PlayButton session={session} label="Play session" />
      </div>

      <p className="mt-8 text-xs text-slate-500">For educational purposes; not medical advice.</p>
    </div>
  );
}
