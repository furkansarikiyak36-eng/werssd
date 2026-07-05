import ProgramCard from '@/components/ProgramCard';
import { programs } from '@/lib/mock-data';

export default function ProgramsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-white">Programs</h1>
        <p className="mt-1 text-sm text-slate-400">Guided, day-by-day paths — not just a flat library.</p>
      </header>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {programs.map((p) => (
          <ProgramCard key={p.id} program={p} />
        ))}
      </div>
    </div>
  );
}
