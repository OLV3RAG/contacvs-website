import { useEffect, useState } from 'react';
// Copia optimizada (720 px) de "Logo navideño CVS.png", recortada a formato cuadrado.
import logoNavidad from '../assets/images/logo-navideno-cvs.jpg';
import { CHRISTMAS_THEME_ENABLED, SEASON_CONFIG } from '../config/season';
import AmbientSnow from './AmbientSnow';
import ChristmasTree from './ChristmasTree';

const SPLASH_SEEN_KEY = 'contacvs_splash_seen';
const HOLD_MS = 1800;
const FADE_MS = 700;
const REDUCED_FADE_MS = 800;

type SplashPhase = 'show' | 'exit' | 'gone';

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function readInitialPhase(): SplashPhase {
  if (!CHRISTMAS_THEME_ENABLED || typeof window === 'undefined') {
    return 'gone';
  }
  if (window.sessionStorage.getItem(SPLASH_SEEN_KEY)) {
    return 'gone';
  }
  window.sessionStorage.setItem(SPLASH_SEEN_KEY, '1');
  return 'show';
}

export default function SeasonalSplash() {
  const [phase, setPhase] = useState<SplashPhase>(readInitialPhase);
  const [reducedMotion] = useState(
    () => typeof window !== 'undefined' && prefersReducedMotion()
  );

  useEffect(() => {
    if (phase !== 'show') {
      return;
    }

    const hold = reducedMotion ? REDUCED_FADE_MS : HOLD_MS;
    const exitTimer = window.setTimeout(() => setPhase('exit'), hold);
    return () => window.clearTimeout(exitTimer);
  }, [phase, reducedMotion]);

  useEffect(() => {
    if (phase !== 'exit') {
      return;
    }

    const fade = reducedMotion ? REDUCED_FADE_MS : FADE_MS;
    const doneTimer = window.setTimeout(() => setPhase('gone'), fade);
    return () => window.clearTimeout(doneTimer);
  }, [phase, reducedMotion]);

  if (!CHRISTMAS_THEME_ENABLED || phase === 'gone') {
    return null;
  }

  const exiting = phase === 'exit';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={SEASON_CONFIG.label}
      className={`season-splash fixed inset-0 z-[60] flex items-center justify-center overflow-hidden bg-[#141414] transition-opacity ${
        reducedMotion ? 'season-fade' : 'duration-700'
      } ${exiting ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.12),transparent_55%)]"
      />

      <AmbientSnow active seed={1225} />

      <ChristmasTree className="pointer-events-none absolute bottom-4 left-2 h-32 w-auto max-w-none opacity-45 sm:bottom-8 sm:left-8 sm:h-52 lg:h-64" />
      <ChristmasTree className="pointer-events-none absolute bottom-4 right-2 h-32 w-auto max-w-none opacity-45 sm:bottom-8 sm:right-8 sm:h-52 lg:h-64" />

      <div className="relative z-10 flex w-full flex-col items-center px-6 text-center">
        <div
          className={`relative w-full max-w-[260px] overflow-hidden rounded-3xl border border-[#C5A059]/40 bg-[#FAF9F6] p-4 shadow-2xl sm:max-w-[300px] sm:p-5 ${
            reducedMotion ? '' : 'season-logo-in'
          }`}
        >
          <img
            src={logoNavidad}
            alt="CVS · Servicios contables y fiscales"
            width={720}
            height={720}
            className="block h-auto w-full object-contain mix-blend-multiply"
          />
          {!reducedMotion && (
            <span aria-hidden="true" className="season-shimmer-once" />
          )}
        </div>

        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
          {SEASON_CONFIG.label}
        </p>
      </div>
    </div>
  );
}
