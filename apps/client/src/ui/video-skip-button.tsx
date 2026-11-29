import { useEffect, useRef, useState } from 'react';
import { TOUCH_SKIP_SECONDS } from './video-playback.ts';

/**
 * Touch skip for a cinematic clip: always visible, hold about 1 s to skip (a tap alone does nothing, so no
 * accidental skips). The ring fills while held. The skip is the same as hold E (flags still set).
 */
export function VideoSkipButton({ onSkip }: { onSkip: () => void }) {
  const [held, setHeld] = useState(false);
  const timer = useRef<number | null>(null);
  const stop = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    setHeld(false);
  };
  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );
  return (
    <button
      type="button"
      className={`video-skip${held ? ' held' : ''}`}
      data-testid="video-skip"
      data-held={held ? 'true' : 'false'}
      aria-label="Hold to skip"
      style={{ ['--skip-s' as string]: `${TOUCH_SKIP_SECONDS}s` }}
      onPointerDown={(e) => {
        e.stopPropagation(); // the clip surface has its own hold timer; this button is the one in charge
        stop();
        setHeld(true);
        timer.current = window.setTimeout(() => {
          timer.current = null;
          setHeld(false);
          onSkip();
        }, TOUCH_SKIP_SECONDS * 1000);
      }}
      onPointerUp={stop}
      onPointerCancel={stop}
      onPointerLeave={stop}
      onContextMenu={(e) => e.preventDefault()}
    >
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="3" />
        <circle className="ring" cx="20" cy="20" r="18" fill="none" stroke="#fff" strokeWidth="3" transform="rotate(-90 20 20)" />
        <text x="20" y="24.5" textAnchor="middle" fontSize="13" fill="#fff" fontFamily="inherit">E</text>
      </svg>
      <span>Hold to skip</span>
    </button>
  );
}
