import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import heroStudio from '../assets/images/hero_accounting_studio_1794782016170.jpg';
import {
  DEFAULT_WHATSAPP_MESSAGE,
  buildWhatsAppUrl,
} from '../utils/fiscalLogic';
import { EXECUTIVE_EASE, PRIMARY_CTA_CLASS } from './MotionPrimitives';
import { useSeasonalTheme } from '../hooks/useSeasonalTheme';
import ChristmasTree from './ChristmasTree';
import NewYearCountdown from './NewYearCountdown';
import NewYearSparkle from './NewYearSparkle';

interface HeroSectionProps {
  onScheduleClick: () => void;
}

const STRATEGIC_FOCUS = [
  'Contabilidad ordenada para decidir con respaldo.',
  'Criterio fiscal antes de que el calendario apriete.',
  'Acompañamiento cercano en cada cierre.',
];

export default function HeroSection({ onScheduleClick }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const specialistWhatsappUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);
  const { theme, christmasActive, showCountdown, countdown } = useSeasonalTheme();
  const newYear = theme === 'newyear';

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 16,
    },
    visible: (step: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        delay: shouldReduceMotion ? 0 : step * 0.1,
        ease: EXECUTIVE_EASE,
      },
    }),
  };

  return (
    <section className="relative bg-transparent pt-2 text-[#FAF9F6] sm:pt-4">
      {newYear && (
        <>
          <NewYearSparkle className="left-4 top-1 z-20 sm:left-8" />
          <NewYearSparkle className="newyear-sparkle-delay right-5 top-6 z-20 sm:right-10" />
        </>
      )}
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)]"
        aria-hidden="true"
      >
        {!imgError && (
          <img
            src={heroStudio}
            alt=""
            onError={() => setImgError(true)}
            className="h-full w-full max-w-none object-cover opacity-30"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#18181B] via-[#18181B]/75 to-[#18181B]" />
        {newYear && <div className="newyear-hero-glow" aria-hidden="true" />}

        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, 32, -16, 0],
                  y: [0, -24, 18, 0],
                  scale: [1, 1.08, 0.96, 1],
                  opacity: [0.8, 1, 0.75, 0.8],
                }
          }
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-24 -left-16 h-[26rem] w-[26rem] rounded-full bg-[#C5A059]/15 blur-3xl"
        />
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, -28, 20, 0],
                  y: [0, 22, -16, 0],
                  scale: [1, 0.95, 1.09, 1],
                  opacity: [0.75, 0.95, 0.7, 0.75],
                }
          }
          transition={{
            duration: 10,
            delay: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -bottom-24 right-[8%] h-[24rem] w-[24rem] rounded-full bg-[#9E2A2B]/15 blur-3xl"
        />
      </div>

      {/* La posición y el tamaño por ancho de pantalla viven en .season-hero-tree (index.css). */}
      {christmasActive && <ChristmasTree className="season-hero-tree" />}

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:gap-12 sm:px-6 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <div className="min-w-0 max-w-3xl">
          {showCountdown && <NewYearCountdown countdown={countdown} />}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="mb-6 flex items-center gap-3"
          >
            <span className={newYear ? 'newyear-hairline' : 'h-px w-8 bg-[#C5A059]'} aria-hidden="true" />
            <p className={`text-xs font-semibold uppercase tracking-[0.24em] sm:text-sm ${newYear ? 'newyear-metal-text' : 'text-[#C5A059]'}`}>
              {newYear ? '• CIERRE FISCAL 2026 · INICIO 2027 •' : 'CVS · Servicios contables y fiscales'}
            </p>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="mb-6 text-balance font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-[#FAF9F6] sm:text-4xl lg:text-5xl xl:text-6xl"
          >
            Tu empresa merece cuentas claras y decisiones seguras.
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="mb-8 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg"
          >
            {newYear
              ? 'Servicios contables y fiscales con atención cercana y claridad para arrancar el ejercicio 2027 en orden.'
              : 'Contabilidad empresarial y asesoría fiscal con atención cercana, criterio profesional y una visión integral de tu negocio.'}
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
              Enfoque estratégico
            </p>
            <ul className="space-y-3">
              {STRATEGIC_FOCUS.map((item) => (
                <li key={item} className="flex items-stretch gap-3.5 text-sm leading-relaxed text-[#FAF9F6] sm:text-base">
                  <span className="w-0.5 shrink-0 bg-[#C5A059]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.aside
          custom={4}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          className={`relative min-w-0 rounded-3xl border border-[#C5A059]/25 bg-white/[0.04] p-6 backdrop-blur-md sm:p-8 ${
            newYear ? 'newyear-glass' : ''
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
            Contacto y diagnóstico
          </p>
          <h2 className="mt-3 font-serif text-2xl font-semibold leading-snug text-[#FAF9F6] sm:text-3xl">
            Elige cómo quieres empezar.
          </h2>
          <p className="mt-3 mb-6 text-base leading-relaxed text-zinc-300">
            Agenda una asesoría, habla con un especialista o recorre un diagnóstico
            fiscal preliminar.
          </p>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={onScheduleClick}
              className={`relative inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 overflow-hidden rounded px-7 py-3.5 text-sm font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] ${
                newYear ? 'newyear-cta' : PRIMARY_CTA_CLASS
              }`}
            >
              <span className="relative z-[1]">{newYear ? 'Planear mi 2027' : 'Agenda una asesoría fiscal'}</span>
              <ArrowRight className="relative z-[1] h-4 w-4" aria-hidden="true" />
              {christmasActive && (
                <span aria-hidden="true" className="season-cta-shimmer" />
              )}
            </button>
            <a
              href={specialistWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded border border-white/75 px-7 py-3.5 text-sm font-semibold text-[#FAF9F6] transition-all duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-white hover:text-[#18181B] active:scale-[0.98] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
            >
              Habla con un especialista
            </a>
            <a
              href="#diagnostico"
              className={`inline-flex min-h-[48px] w-full items-center justify-center rounded border border-[#C5A059]/40 px-7 py-3.5 text-sm font-semibold text-[#C5A059] transition-colors duration-200 hover:border-[#C5A059] hover:text-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] ${newYear ? 'newyear-secondary' : ''}`}
            >
              Iniciar diagnóstico fiscal
            </a>
          </div>
        </motion.aside>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none h-32 w-full bg-[linear-gradient(180deg,#18181B_0%,#232220_22%,#4A4742_48%,#A6A198_72%,#E7E4DD_88%,#FAF9F6_100%)] sm:h-44 lg:h-52"
      />
    </section>
  );
}
