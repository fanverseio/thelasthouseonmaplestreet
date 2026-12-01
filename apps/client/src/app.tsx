import { useEffect, useState } from 'react';
import { endingOfFlags } from './game/ending.ts';
import { sfx } from './services/sfx.ts';
import { useGame, gameStore, settingsStore } from './store/index.ts';
import { BootCheck } from './ui/boot-check.tsx';
import { GameView } from './ui/game-view.tsx';
import { LandingBackdrop, useLandingIntro } from './ui/landing-backdrop.tsx';
import { CreditsScreen, MainMenu, NewGameScreen, SettingsScreen, WarningScreen, type MenuView } from './ui/screens.tsx';
import { useMobile, useMobileSetup, usePortrait } from './ui/use-mobile.ts';

const IN_GAME = new Set(['playing', 'paused', 'locket', 'overlay', 'sequence']);
/** Phases that show the landing video behind the screen. */
const LANDING_PHASES = new Set(['warning', 'menu', 'credits']);

/** Routes by game phase: boot -> warning -> menu -> game. `?bootcheck` shows the developer check page. */
export function App() {
  const phase = useGame((s) => s.game.phase);
  const flags = useGame((s) => s.progress.flags);
  const [view, setView] = useState<MenuView>('main');
  const developerPage = new URLSearchParams(window.location.search).has('bootcheck');
  const mobile = useMobile();
  const portrait = usePortrait();
  useMobileSetup(mobile);
  const introDone = useLandingIntro(LANDING_PHASES.has(phase));

  // A soft click for every button press (menus, settings, the pause screen).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest('button:not(:disabled)')) sfx.play('sfx_ui_click');
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  useEffect(() => {
    if (phase !== 'boot') return;
    const next = settingsStore.getState().warningAcknowledged ? 'menu' : 'warning';
    gameStore.getState().setPhase(next);
  }, [phase]);

  useEffect(() => {
    if (IN_GAME.has(phase)) setView('main'); // returning from a game lands on the main menu
  }, [phase]);

  if (developerPage) return <BootCheck />;
  const onLanding = LANDING_PHASES.has(phase);
  return (
    <>
      {onLanding && <LandingBackdrop />}
      {onLanding ? introDone && <div className="landing-screens">{route()}</div> : route()}
      {mobile && portrait && (
        <div className="rotate-overlay" role="alert" data-testid="rotate-overlay">
          <p>Rotate your phone</p>
          <small>The game plays in landscape.</small>
        </div>
      )}
    </>
  );

  function route() {
    if (IN_GAME.has(phase)) return <GameView />;
    if (phase === 'warning') return <WarningScreen />;
    // After an ending: credits with the ending's name, then the main menu (the save is finished, so no Continue).
    if (phase === 'credits') return <CreditsScreen ending={endingOfFlags(flags)} onBack={() => gameStore.getState().setPhase('menu')} />;
    if (phase === 'menu') {
      if (view === 'new_game') return <NewGameScreen onBack={() => setView('main')} />;
      if (view === 'settings') return <SettingsScreen onBack={() => setView('main')} />;
      if (view === 'credits') return <CreditsScreen onBack={() => setView('main')} />;
      return <MainMenu onView={setView} />;
    }
    return null;
  }
}
