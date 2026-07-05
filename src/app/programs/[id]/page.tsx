import { notFound } from 'next/navigation';
import { getProgram } from '@/lib/mock-data';
import ProgramDetail from '@/components/ProgramDetail';

export function generateStaticParams() {
  return [{ id: 'p1' }];
}

export default function ProgramPage({ params }: { params: { id: string } }) {
  const program = getProgram(params.id);
  if (!program) notFound();
  return <ProgramDetail program={program} />;
}
