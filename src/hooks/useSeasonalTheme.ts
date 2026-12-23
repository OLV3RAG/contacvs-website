import {
  createContext,
  createElement,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { CHRISTMAS_THEME_ENABLED } from '../config/season';

export type SeasonalTheme = 'christmas' | 'newyear' | 'default';

/** 31 de diciembre de 2026, 23:59:59, hora del centro de México (UTC-6). */
export const NEW_YEAR_START = new Date('2026-12-31T23:59:59-06:00').getTime();
/** 6 de enero de 2027, 00:00:00, hora del centro de México (UTC-6). */
export const NEW_YEAR_END = new Date('2027-01-06T00:00:00-06:00').getTime();

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
}

export interface SeasonalThemeState {
  theme: SeasonalTheme;
  christmasActive: boolean;
  showCountdown: boolean;
  countdown: CountdownParts;
  copyrightYear: number;
}

const SeasonalThemeContext = createContext<SeasonalThemeState | null>(null);

function readPreview(): 'newyear' | 'default' | 'countdown' | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const preview = new URLSearchParams(window.location.search).get('preview');
  if (preview === 'newyear' || preview === 'default' || preview === 'countdown') {
    return preview;
  }
  return null;
}

function resolveTheme(now: number, preview: ReturnType<typeof readPreview>): SeasonalTheme {
  if (preview === 'newyear') {
    return 'newyear';
  }
  if (preview === 'default') {
    return 'default';
  }
  if (preview === 'countdown') {
    return 'christmas';
  }
  if (now < NEW_YEAR_START) {
    return 'christmas';
  }
  if (now < NEW_YEAR_END) {
    return 'newyear';
  }
  return 'default';
}

export function splitCountdown(remainingMs: number): CountdownParts {
  const totalMs = Math.max(0, remainingMs);
  const totalSeconds = Math.floor(totalMs / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    totalMs,
  };
}

function mexicoYear(now: number): number {
  return new Date(now - 6 * 60 * 60 * 1000).getUTCFullYear();
}

function copyrightYearFor(theme: SeasonalTheme, now: number): number {
  if (theme === 'newyear' || now >= Date.parse('2027-01-01T00:00:00-06:00')) {
    return Math.max(2027, mexicoYear(now));
  }
  return 2026;
}

function useSeasonalThemeController(): SeasonalThemeState {
  const [now, setNow] = useState(() => Date.now());
  const preview = readPreview();
  const theme = resolveTheme(now, preview);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const previewMode = readPreview();
    const tick = () => {
      const current = Date.now();
      setNow(current);

      // Con la vista previa el reloj no debe sacar a la página del tema forzado.
      if (previewMode) {
        return false;
      }

      // Al llegar el inicio de Año Nuevo se detiene el intervalo de un segundo.
      // Un temporizador aparte cubre el regreso al diseño base el 6 de enero.
      return current >= NEW_YEAR_START;
    };

    if (tick()) {
      if (Date.now() >= NEW_YEAR_END) {
        return;
      }
      const untilEnd = window.setTimeout(() => setNow(Date.now()), Math.max(0, NEW_YEAR_END - Date.now()));
      return () => window.clearTimeout(untilEnd);
    }

    const intervalId = window.setInterval(() => {
      if (tick()) {
        window.clearInterval(intervalId);
      }
    }, 1000);

    const untilEnd =
      Date.now() < NEW_YEAR_END
        ? window.setTimeout(() => setNow(Date.now()), Math.max(0, NEW_YEAR_END - Date.now()))
        : 0;

    return () => {
      window.clearInterval(intervalId);
      if (untilEnd) {
        window.clearTimeout(untilEnd);
      }
    };
  }, []);

  return useMemo(() => {
    const countdown = splitCountdown(NEW_YEAR_START - now);
    const countdownForced = preview === 'countdown';
    return {
      theme,
      christmasActive: CHRISTMAS_THEME_ENABLED && theme === 'christmas',
      showCountdown:
        countdownForced || (theme === 'christmas' && countdown.totalMs > 0 && preview === null),
      countdown,
      copyrightYear: copyrightYearFor(theme, now),
    };
  }, [theme, now, preview]);
}

export function SeasonalThemeProvider({ children }: { children: ReactNode }) {
  const value = useSeasonalThemeController();
  return createElement(SeasonalThemeContext.Provider, { value }, children);
}

export function useSeasonalTheme(): SeasonalThemeState {
  const context = useContext(SeasonalThemeContext);
  if (!context) {
    throw new Error('useSeasonalTheme debe usarse dentro de SeasonalThemeProvider');
  }
  return context;
}
