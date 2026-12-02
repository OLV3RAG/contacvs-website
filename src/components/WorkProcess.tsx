import { motion, useReducedMotion } from 'motion/react';
import {
  EXECUTIVE_EASE,
  RevealBlock,
  STAGGER_STEP,
} from './MotionPrimitives';

const PROCESS_STEPS = [
  { number: 1, label: 'Primer contacto' },
  { number: 2, label: 'Escuchamos tus necesidades' },
  { number: 3, label: 'Revisamos tu situación' },
  { number: 4, label: 'Definimos el alcance' },
  { number: 5, label: 'Organizamos la información' },
  { number: 6, label: 'Damos seguimiento' },
  { number: 7, label: 'Acompañamos tus decisiones' },
];

const BOUNCE_EASE: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

export default function WorkProcess() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="proceso"
      className="bg-[#FAF9F6] py-14 text-[#18181B] sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
            Metodología de atención
          </p>
          <h2 className="text-balance font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-[#18181B] sm:text-4xl lg:text-5xl xl:text-6xl">
            Así trabajamos contigo
          </h2>
        </RevealBlock>

        <div className="relative">
          {/* Animated horizontal connector line on desktop */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.9,
              ease: EXECUTIVE_EASE,
            }}
            className="hidden lg:block origin-left absolute top-8 left-[7%] right-[7%] h-px bg-gradient-to-r from-[#C5A059]/35 via-[#C5A059]/70 to-[#C5A059]/35"
          />

          <ol className="relative grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-7 lg:gap-3">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.li
                key={item.number}
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 24,
                  filter: shouldReduceMotion ? 'blur(0px)' : 'blur(4px)',
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: shouldReduceMotion ? 0 : idx * STAGGER_STEP,
                  ease: EXECUTIVE_EASE,
                }}
                className="relative flex min-w-0 items-center gap-4 rounded border border-zinc-200/80 bg-white p-4 lg:flex-col lg:border-0 lg:bg-transparent lg:p-2 lg:text-center"
              >
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: shouldReduceMotion ? 1 : 0.9,
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                  }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: shouldReduceMotion ? 0 : idx * STAGGER_STEP + 0.05,
                    ease: BOUNCE_EASE,
                  }}
                  className="w-12 h-12 rounded-full bg-[#18181B] text-[#C5A059] flex items-center justify-center font-semibold text-base tabular-nums shrink-0 border-2 border-[#C5A059]/70 shadow-xs"
                >
                  {item.number}
                </motion.div>
                <p className="text-balance text-sm font-semibold leading-snug text-[#18181B]">
                  {item.label}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
