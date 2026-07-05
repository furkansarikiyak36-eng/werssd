import SessionCard from '@/components/SessionCard';
import { sessions, sessionsByCategory } from '@/lib/mock-data';

export default function BrowsePage() {
  const grouped = sessionsByCategory();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-white">Find a moment of calm</h1>
        <p className="mt-1 text-sm text-slate-400">
          Pick a session and press play. For educational purposes; not medical advice.
        </p>
      </header>

      {Object.entries(grouped).map(([category, items]) => (
        <section key={category}>
          <h2 className="mb-3 text-lg font-semibold text-white">{category}</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {items.map((s) => (
              <SessionCard key={s.id} session={s} />
            ))}
          </div>
        </section>
      ))}

      {sessions.length === 0 && <p className="text-slate-400">No sessions yet.</p>}
    </div>
  );
}
