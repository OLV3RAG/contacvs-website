import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EXECUTIVE_EASE, PRIMARY_CTA_CLASS, RevealBlock } from './MotionPrimitives';
import logoOscuro from '../assets/images/logo-negro.png';
import logoClaro from '../assets/images/logo.png';
// Copia optimizada (720 px) de "Logo navideño CVS.png", recortada a formato cuadrado.
import logoNavidad from '../assets/images/logo-navideno-cvs.jpg';
import { useSeasonalTheme } from '../hooks/useSeasonalTheme';

interface PresentationCarouselProps {
  onRequestAdvisory: () => void;
}

interface SlideData {
  id: string;
  counter: string;
  kicker?: string;
  title: string;
  body: string;
  bullets?: string[];
  hasMonogram?: boolean;
  hasCta?: boolean;
}

const SLIDES: SlideData[] = [
  {
    id: 'slide-1',
    counter: '01/04',
    title: 'Bienvenido a CVS',
    body: 'Servicios contables y fiscales con atención cercana y claridad para cada decisión de tu empresa.',
    hasMonogram: true,
  },
  {
    id: 'slide-2',
    counter: '02/04',
    kicker: '01 / ORDEN Y VISIBILIDAD',
    title: 'Contabilidad que acompaña tus decisiones',
    body: 'Organizamos y damos seguimiento a la información contable para que tengas una perspectiva más clara de la operación de tu negocio.',
    bullets: [
      'Registro y organización contable',
      'Información útil para planear',
    ],
  },
  {
    id: 'slide-3',
    counter: '03/04',
    kicker: '02 / CRITERIO Y CUMPLIMIENTO',
    title: 'Asesoría fiscal con visión integral',
    body: 'Te orientamos en tus obligaciones fiscales y acompañamos la preparación de declaraciones y cierres conforme a las necesidades de tu empresa.',
    bullets: [
      'Declaraciones y obligaciones ante el SAT',
      'Facturación electrónica y nómina',
    ],
  },
  {
    id: 'slide-4',
    counter: '04/04',
    kicker: '03 / SIGUIENTE PASO',
    title: 'Hablemos de lo que tu empresa necesita',
    body: 'Cuéntanos tus objetivos y los temas que deseas revisar. Un especialista podrá evaluar tu solicitud y ayudarte a definir los próximos pasos.',
    hasCta: true,
  },
];

export default function PresentationCarousel({
  onRequestAdvisory,
}: PresentationCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const shouldReduceMotion = useReducedMotion();
  const currentSlide = SLIDES[activeIndex];
  const { theme, christmasActive } = useSeasonalTheme();
  const newYear = theme === 'newyear';

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  const handleSelectDot = (idx: number) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: shouldReduceMotion ? 0 : dir * 24,
    }),
    center: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: EXECUTIVE_EASE,
      },
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: shouldReduceMotion ? 0 : dir * -24,
      transition: {
        duration: 0.3,
        ease: EXECUTIVE_EASE,
      },
    }),
  };

  return (
    <section
      id="inicio"
      aria-label="Presentación de CVS"
      className={`relative z-10 overflow-x-hidden bg-transparent pb-6 text-[#FAF9F6] sm:pb-8 ${
        newYear ? 'pt-8 sm:pt-10 lg:pt-12' : 'pt-24 sm:pt-28 lg:pt-32'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
        <RevealBlock>
          <div>
            <div className="mb-6 flex items-center justify-between gap-4">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#C5A059] tabular-nums">
                {currentSlide.counter}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Diapositiva anterior"
                  className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-1.5 rounded border border-zinc-700 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-all duration-200 hover:border-[#C5A059] hover:text-[#FAF9F6] active:scale-[0.98] motion-reduce:active:scale-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Anterior</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Siguiente diapositiva"
                  className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-1.5 rounded border border-zinc-700 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-all duration-200 hover:border-[#C5A059] hover:text-[#FAF9F6] active:scale-[0.98] motion-reduce:active:scale-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
                >
                  <span className="hidden sm:inline">Siguiente</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Slide Body */}
            <div className="flex flex-col justify-center">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentSlide.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  {currentSlide.hasMonogram ? (
                    <div className="flex flex-col items-center justify-center gap-6 py-2 text-center md:flex-row md:text-left">
                      <div className="min-w-0 max-w-xl">
                        {christmasActive && (
                          <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
                            <span
                              aria-hidden="true"
                              className="season-breathe inline-block h-1.5 w-1.5 rounded-full bg-[#C5A059]"
                            />
                            Cierre de año · 2026
                          </p>
                        )}
                        <h2 className="mb-4 text-balance font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-[#FAF9F6] sm:text-4xl lg:text-5xl">
                          {currentSlide.title}
                        </h2>
                        <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                          {currentSlide.body}
                        </p>
                      </div>
                      {christmasActive ? (
                        <div className="shrink-0 rounded-2xl border border-[#C5A059]/30 bg-[#FAF9F6] p-3">
                          <img
                            src={logoNavidad}
                            alt="CVS · Servicios contables y fiscales"
                            width={720}
                            height={720}
                            className="block max-h-40 w-auto object-contain mix-blend-multiply sm:max-h-48"
                          />
                        </div>
                      ) : newYear ? (
                        <div className="relative shrink-0">
                          <div className="newyear-logo-glow" aria-hidden="true" />
                          <div className="newyear-logo-card relative shrink-0 rounded-2xl p-3">
                            <img
                              src={logoClaro}
                              alt="CVS · Servicios contables y fiscales"
                              className="block max-h-40 w-auto object-contain sm:max-h-48"
                            />
                            <span className="newyear-year-badge text-[10px] font-semibold tracking-[0.16em]">
                              2027
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="shrink-0 overflow-hidden rounded-xl border border-[#C5A059]/30 bg-black">
                          <img
                            src={logoOscuro}
                            alt="CVS · Servicios contables y fiscales"
                            className="block h-36 w-36 object-contain sm:h-44 sm:w-44"
                          />
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="max-w-2xl">
                      {currentSlide.kicker && (
                        <p className="text-xs font-semibold tracking-[0.18em] text-[#C5A059] uppercase mb-3">
                          {currentSlide.kicker}
                        </p>
                      )}

                      <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#FAF9F6] mb-4 text-balance">
                        {currentSlide.title}
                      </h2>

                      <p className="text-base sm:text-lg text-zinc-300 leading-relaxed mb-7">
                        {currentSlide.body}
                      </p>

                      {currentSlide.bullets && (
                        <ul className="space-y-3.5">
                          {currentSlide.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-stretch gap-3.5 text-sm sm:text-base text-[#FAF9F6]"
                            >
                              <span
                                className={newYear ? 'newyear-divider shrink-0' : 'w-0.5 bg-[#C5A059] shrink-0'}
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {currentSlide.hasCta && (
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={onRequestAdvisory}
                            className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded px-6 py-3 text-sm font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] sm:w-auto ${PRIMARY_CTA_CLASS}`}
                          >
                            <span>Solicitar asesoría</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Dot Indicators */}
            <div className="mt-6 flex items-center justify-center gap-3">
              {SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => handleSelectDot(idx)}
                    aria-label={`Ir a la diapositiva ${idx + 1} de ${SLIDES.length}`}
                    aria-current={isActive ? 'true' : undefined}
                    className="p-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] rounded"
                  >
                    {newYear ? (
                      <motion.span
                        animate={{ width: isActive ? 36 : 10 }}
                        transition={{ duration: 0.3, ease: EXECUTIVE_EASE }}
                        className={isActive ? 'newyear-carousel-active' : 'newyear-carousel-dot'}
                      />
                    ) : (
                      <motion.span
                        animate={{
                          width: isActive ? 32 : 8,
                          backgroundColor: isActive ? '#C5A059' : '#52525B',
                        }}
                        transition={{ duration: 0.3, ease: EXECUTIVE_EASE }}
                        className="block h-2 rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealBlock>
        </div>
      </div>
    </section>
  );
}
