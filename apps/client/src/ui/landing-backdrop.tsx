import { useEffect, useRef, useState } from 'react';
import { useSettings } from '../store/index.ts';

/**
 * The landing backdrop behind the warning, menu and credits screens: a muted looping video, the title in the
 * top-left corner (fades in over 3 s), and on the first click or key press, music 3 at 20% plus a quiet
 * suspense bed that restarts with every loop of the video. Plain media elements, so it needs no AudioContext.
 */

const BASE = '/assets/landing';
export const LANDING_VIDEO = `${BASE}/landing_loop.mp4`;
export const LANDING_POSTER = `${BASE}/landing_poster.jpg`;
export const LANDING_TITLE = `${BASE}/landing_title.png`;
export const LANDING_SFX = `${BASE}/landing_sfx.mp3`;
export const LANDING_MUSIC = '/assets/audio/mus/mus_explore_03.mp3';

/** Music level on the landing page, before the master volume. */
export const LANDING_MUSIC_GAIN = 0.2;
/** The suspense bed is already mixed quiet; this is its level before the master volume. */
export const LANDING_SFX_GAIN = 1;
/** The first screen waits this long on the first visit of a page load, so the backdrop can breathe. */
export const LANDING_INTRO_MS = 5000;

let introShown = false;

/** True once the first menu screen may show. Automated browsers (navigator.webdriver) skip the wait. */
export function useLandingIntro(active: boolean): boolean {
  const skip = introShown || (typeof navigator !== 'undefined' && navigator.webdriver === true);
  const [done, setDone] = useState(skip);
  useEffect(() => {
    if (done || !active) return;
    const t = window.setTimeout(() => {
      introShown = true;
      setDone(true);
    }, LANDING_INTRO_MS);
    return () => window.clearTimeout(t);
  }, [done, active]);
  if (done) introShown = true;
  return done;
}

const clamp01 = (v: number) => (Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0);

export function LandingBackdrop() {
  const video = useRef<HTMLVideoElement>(null);
  const music = useRef<HTMLAudioElement>(null);
  const bed = useRef<HTMLAudioElement>(null);
  const master = useSettings((s) => s.volume.master);
  const [reduceMotion] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

  // Volumes follow the master slider.
  useEffect(() => {
    if (music.current) music.current.volume = clamp01(LANDING_MUSIC_GAIN * master);
    if (bed.current) bed.current.volume = clamp01(LANDING_SFX_GAIN * master);
  }, [master]);

  // Sound starts on the first click or key press (browsers block autoplay with sound).
  useEffect(() => {
    const start = () => {
      const v = video.current;
      const b = bed.current;
      if (b && v && Number.isFinite(b.duration) && b.duration > 0) b.currentTime = v.currentTime % b.duration;
      void music.current?.play().catch(() => undefined);
      void b?.play().catch(() => undefined);
      remove();
    };
    const remove = () => {
      document.removeEventListener('pointerdown', start, true);
      document.removeEventListener('keydown', start, true);
    };
    document.addEventListener('pointerdown', start, true);
    document.addEventListener('keydown', start, true);
    return remove;
  }, []);

  // Keep the suspense bed on the video's loop: when the video wraps, the bed starts again from the top.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    let last = 0;
    const onTime = () => {
      const b = bed.current;
      if (b && !b.paused && v.currentTime + 0.5 < last) b.currentTime = v.currentTime;
      last = v.currentTime;
    };
    v.addEventListener('timeupdate', onTime);
    return () => v.removeEventListener('timeupdate', onTime);
  }, []);

  // Leaving the landing (starting the game) stops everything.
  useEffect(() => {
    const m = music.current;
    const b = bed.current;
    return () => {
      m?.pause();
      b?.pause();
    };
  }, []);

  return (
    <div className="landing" aria-hidden="true" data-testid="landing-backdrop">
      <video
        ref={video}
        className="landing__video"
        src={LANDING_VIDEO}
        poster={LANDING_POSTER}
        autoPlay={!reduceMotion}
        muted
        loop
        playsInline
        preload="auto"
      />
      <img className="landing__title" src={LANDING_TITLE} alt="" />
      <audio ref={music} src={LANDING_MUSIC} loop preload="auto" />
      <audio ref={bed} src={LANDING_SFX} loop preload="auto" />
    </div>
  );
}
