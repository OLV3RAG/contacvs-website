import type { CountdownParts } from '../hooks/useSeasonalTheme';

interface NewYearCountdownProps {
  countdown: CountdownParts;
}

const UNITS: Array<{ key: keyof Omit<CountdownParts, 'totalMs'>; suffix: string; label: string }> = [
  { key: 'days', suffix: 'd', label: 'DÍAS' },
  { key: 'hours', suffix: 'h', label: 'HORAS' },
  { key: 'minutes', suffix: 'm', label: 'MINUTOS' },
  { key: 'seconds', suffix: 's', label: 'SEGUNDOS' },
];

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

/** Cuenta regresiva sobria hacia el cierre del ejercicio, visible solo antes de Año Nuevo. */
export default function NewYearCountdown({ countdown }: NewYearCountdownProps) {
  return (
    <div
      className="mb-6 w-full max-w-xl rounded-2xl border border-[#D4AF37]/30 bg-[#141414]/70 px-3 py-3 backdrop-blur-sm sm:px-4"
      role="timer"
      aria-live="off"
      aria-label={`Cierre del ejercicio fiscal 2026 en ${countdown.days} días, ${countdown.hours} horas, ${countdown.minutes} minutos y ${countdown.seconds} segundos`}
    >
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400 sm:text-xs">
        CIERRE DEL EJERCICIO FISCAL 2026 EN:
      </p>
      <div className="flex items-end gap-1 sm:gap-2">
        {UNITS.map((unit, index) => (
          <div key={unit.key} className="flex items-end gap-1 sm:gap-2">
            {index > 0 && (
              <span className="pb-4 text-sm text-[#D4AF37]/70 tabular-nums sm:pb-5 sm:text-base" aria-hidden="true">
                :
              </span>
            )}
            <div className="min-w-[3.1rem] text-center sm:min-w-[3.6rem]">
              <p className="font-serif text-xl leading-none text-[#F3E6C4] tabular-nums sm:text-2xl">
                {pad(countdown[unit.key])}
                <span className="ml-0.5 text-[10px] text-[#D4AF37] sm:text-xs">{unit.suffix}</span>
              </p>
              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-500 sm:text-[10px]">
                {unit.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
