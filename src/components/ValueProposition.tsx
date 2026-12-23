import { Sparkles } from 'lucide-react';
import {
  RevealBlock,
  SPOTLIGHT_CARD_CLASS,
  SPOTLIGHT_GLOW_OVERLAY_CLASS,
  STAGGER_STEP,
} from './MotionPrimitives';
import logoClaro from '../assets/images/logo.png';
import { useSeasonalTheme } from '../hooks/useSeasonalTheme';
import { SeasonSeal } from './SeasonOrnaments';

const REACTIVE_ITEMS = [
  'Documentos dispersos y pendientes difíciles de identificar.',
  'Dudas sobre declaraciones, comprobantes y fechas clave.',
  'Poca visibilidad para tomar decisiones financieras.',
];

const CVS_ITEMS = [
  'Información contable organizada y seguimiento oportuno.',
  'Orientación sobre obligaciones fiscales y procesos ante el SAT.',
  'Análisis para entender mejor la operación de tu empresa.',
];

const PILLARS = [
  'Contabilidad en orden',
  'Cumplimiento ante el SAT',
  'Atención personalizada',
  'Información para decidir',
  'Acompañamiento continuo',
];

export default function ValueProposition() {
  const { christmasActive } = useSeasonalTheme();

  return (
    <section className="bg-[#FAF9F6] pt-6 pb-16 text-[#18181B] sm:pt-10 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="mx-auto mb-12 max-w-3xl text-center sm:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
            Enfoque empresarial
          </p>
          <h2 className="mb-4 text-balance font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-[#18181B] sm:text-4xl lg:text-5xl xl:text-6xl">
            Una mejor forma de llevar tus finanzas
          </h2>
          <p className="text-base leading-relaxed text-zinc-600 sm:text-lg">
            Del trabajo reactivo a una gestión contable y fiscal organizada, con
            seguimiento y claridad.
          </p>
        </RevealBlock>

        {/* Comparison Cards */}
        <div className="mb-16 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6 lg:gap-8">
          {/* Card 1: Reactive */}
          <RevealBlock delay={0} className="h-full min-w-0">
            <div className={`h-full bg-white border border-zinc-200/90 rounded-md p-7 sm:p-9 ${SPOTLIGHT_CARD_CLASS}`}>
              <span aria-hidden="true" className={SPOTLIGHT_GLOW_OVERLAY_CLASS} />
              <h3 className="relative font-serif text-2xl font-semibold text-[#18181B] mb-6">
                Cuando todo se resuelve al final
              </h3>
              <ul className="relative space-y-5">
                {REACTIVE_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-stretch gap-4 text-sm sm:text-base text-zinc-700 leading-relaxed"
                  >
                    <span
                      className="w-0.5 bg-[#9E2A2B] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealBlock>

          {/* Card 2: With CVS */}
          <RevealBlock delay={STAGGER_STEP} className="h-full min-w-0">
            <div className={`h-full bg-white border border-[#C5A059] rounded-md p-7 sm:p-9 ${SPOTLIGHT_CARD_CLASS}`}>
              <span aria-hidden="true" className={SPOTLIGHT_GLOW_OVERLAY_CLASS} />
              <div className="relative flex items-center justify-between gap-4 mb-6">
                <h3 className="font-serif text-2xl font-semibold text-[#9E2A2B]">
                  Con el acompañamiento de CVS
                </h3>
                {christmasActive ? (
                  <SeasonSeal alt="CVS" className="h-14 w-14" />
                ) : (
                  <div className="rounded-lg overflow-hidden border border-[#C5A059]/30 bg-[#FAF9F6] shrink-0">
                    <img
                      src={logoClaro}
                      alt="CVS"
                      className="w-12 h-12 object-contain block"
                    />
                  </div>
                )}
              </div>
              <ul className="relative space-y-5">
                {CVS_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-stretch gap-4 text-sm sm:text-base text-zinc-800 leading-relaxed"
                  >
                    <span
                      className="w-0.5 bg-[#C5A059] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealBlock>
        </div>

        {/* 5 Pillars Block */}
        <div className="pt-8 border-t border-zinc-200/80">
          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-8">
            {PILLARS.map((pillar, idx) => (
              <RevealBlock key={pillar} delay={idx * STAGGER_STEP} className="h-full min-w-0">
                <div className={`h-full bg-white border border-zinc-200/80 rounded-md p-5 flex items-center gap-3.5 ${SPOTLIGHT_CARD_CLASS}`}>
                  <span aria-hidden="true" className={SPOTLIGHT_GLOW_OVERLAY_CLASS} />
                  <Sparkles
                    className="relative w-5 h-5 text-[#9E2A2B] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="relative text-sm font-semibold text-[#18181B] leading-snug">
                    {pillar}
                  </span>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
