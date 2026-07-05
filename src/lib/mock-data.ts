import type { Category, Session, Program } from '@/types';

// The skeleton's data source. Replace with Supabase queries when you go live.
// Audio points to bundled placeholder files in /public/sample-content.

export const categories: Category[] = [
  { id: 'c1', name: 'Morning', slug: 'morning' },
  { id: 'c2', name: 'Stress', slug: 'stress' },
  { id: 'c3', name: 'Sleep', slug: 'sleep' },
];

export const sessions: Session[] = [
  {
    id: 's1',
    title: 'Morning Calm',
    description: 'A gentle wake-up breathing practice to start the day with a clear, steady mind.',
    cover_url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80',
    audio_url: '/sample-content/morning-calm.mp3',
    duration: 20,
    category_id: 'c1',
    is_premium: false,
  },
  {
    id: 's2',
    title: 'Stress Reset',
    description: 'A midday down-regulation practice to release tension from the shoulders and jaw.',
    cover_url: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=600&q=80',
    audio_url: '/sample-content/stress-reset.mp3',
    duration: 20,
    category_id: 'c2',
    is_premium: false,
  },
  {
    id: 's3',
    title: 'Sleep Wind-Down',
    description: 'An evening body scan that supports the transition into restful sleep.',
    cover_url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&q=80',
    audio_url: '/sample-content/sleep-wind-down.mp3',
    duration: 20,
    category_id: 'c3',
    is_premium: true,
  },
];

export const programs: Program[] = [
  {
    id: 'p1',
    title: 'Grounding: 7 Days',
    description: 'A one-week guided path that builds a simple, repeatable daily practice.',
    cover_url: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=600&q=80',
    weeks: [
      {
        id: 'w1',
        week_number: 1,
        title: 'Foundations',
        days: [
          { id: 'd1', day_number: 1, title: 'Arrive', session_id: 's1' },
          { id: 'd2', day_number: 2, title: 'Soften', session_id: 's2' },
          { id: 'd3', day_number: 3, title: 'Rest', session_id: 's3' },
          { id: 'd4', day_number: 4, title: 'Return', session_id: 's1' },
        ],
      },
    ],
  },
];

export function getSession(id: string): Session | undefined {
  return sessions.find((s) => s.id === id);
}

export function getProgram(id: string): Program | undefined {
  return programs.find((p) => p.id === id);
}

export function getCategoryName(id: string): string {
  return categories.find((c) => c.id === id)?.name ?? 'Other';
}

export function sessionsByCategory(): Record<string, Session[]> {
  const map: Record<string, Session[]> = {};
  for (const s of sessions) {
    const cat = getCategoryName(s.category_id);
    (map[cat] ??= []).push(s);
  }
  return map;
}
