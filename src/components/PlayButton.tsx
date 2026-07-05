'use client';

import type { Session } from '@/types';
import { usePlayerStore, type PlayerSession } from '@/lib/store/playerStore';
import { useUiStore } from '@/lib/store/uiStore';
import { Button } from '@/components/ui/Button';

function toPlayerSession(s: Session): PlayerSession {
  return {
    id: s.id,
    title: s.title,
    audio_url: s.audio_url,
    cover_url: s.cover_url,
    duration: s.duration,
  };
}

export default function PlayButton({
  session,
  queue,
  label = 'Play',
}: {
  session: Session;
  queue?: Session[];
  label?: string;
}) {
  const play = usePlayerStore((s) => s.play);
  const openPlayer = useUiStore((s) => s.openPlayer);

  return (
    <Button
      size="lg"
      onClick={() => {
        play(toPlayerSession(session), queue?.map(toPlayerSession));
        openPlayer();
      }}
    >
      ▶︎ {label}
    </Button>
  );
}
