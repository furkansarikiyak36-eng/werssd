'use client';

import { useEffect } from 'react';
import { useAudioPlayer } from '@/hooks/useAudioPlayer';
import { useMediaSession } from '@/hooks/useMediaSession';
import { useProgressStore } from '@/lib/store/progressStore';
import FooterPlayer from './FooterPlayer';
import FullPlayer from './FullPlayer';

/**
 * Mounts the single audio engine + media session for the whole app,
 * and renders the mini + full player. Include exactly once (in the root layout).
 */
export default function PlayerProvider({ children }: { children: React.ReactNode }) {
  useAudioPlayer();
  useMediaSession();

  const hydrate = useProgressStore((s) => s.hydrate);
  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <>
      {children}
      <FooterPlayer />
      <FullPlayer />
    </>
  );
}
