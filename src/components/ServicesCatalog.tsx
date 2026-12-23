import { ArrowRight, BookOpen, Calculator, FileCheck2, Receipt } from 'lucide-react';
import type { ServiceInterest } from '../utils/fiscalLogic';
import { RevealBlock, STAGGER_STEP } from './MotionPrimitives';
import { useSeasonalTheme } from '../hooks/useSeasonalTheme';
import { FourPointStar } from './SeasonOrnaments';

interface ServicesCatalogProps {
  onSelectService: (service: ServiceInterest) => void;
}

interface ServiceCardItem {
  tag: string;
  title: ServiceInterest;
  description: string;
  linkLabel: string;
  Icon: typeof BookOpen;
}

const SERVICES: ServiceCardItem[] = [
  {
    tag: 'Contabilidad',
    title: 'Contabilidad empresarial',
    description:
      'Registro, organización y seguimiento de la información contable de tu negocio.',
    linkLabel: 'Información clara para decidir',
    Icon: BookOpen,
  },
  {
    tag: 'Estrategia',
    title: 'Planeación financiera y fiscal',
    description:
      'Proyección y análisis preventivo para optimizar recursos y respaldar el crecimiento de tu empresa.',
    linkLabel: 'Visión estratégica',
    Icon: Calculator,
  },
  {
    tag: 'Cumplimiento',
    title: 'Declaraciones y SAT',
    description:
      'Apoyo con declaraciones, obligaciones ante el SAT y preparación del cierre fiscal.',
    linkLabel: 'Seguimiento de obligaciones',
    Icon: FileCheck2,
  },
  {
    tag: 'Operación',
    title: 'Facturación y nómina',
    description:
      'Acompañamiento en facturación electrónica y administración de nómina.',
    linkLabel: 'Procesos más ordenados',
    Icon: Receipt,
  },
];

export default function ServicesCatalog({
  onSelectService,
}: ServicesCatalogProps) {
  const { christmasActive } = useSeasonalTheme();

  return (
    <section
      id="servicios"
      className="bg-[#FAF9F6] py-14 text-[#18181B] sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="mb-10 max-w-3xl sm:mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
            Portafolio de servicios
          </p>
          <h2 className="mb-4 text-balance font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-[#18181B] sm:text-4xl lg:text-5xl xl:text-6xl">
            Servicios para cada etapa de tu empresa
          </h2>
          <p className="text-base leading-relaxed text-zinc-600 sm:text-lg">
            Soluciones contables, fiscales y administrativas conectadas con tu
            operación diaria.
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((service, idx) => {
            const Icon = service.Icon;
            const numeral = String(idx + 1).padStart(2, '0');

            return (
              <RevealBlock key={service.title} delay={idx * STAGGER_STEP} className="h-full min-w-0">
                <article className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgb(0,0,0,0.08)] motion-reduce:hover:translate-y-0 ${christmasActive ? 'hover:border-[#C5A059]/40' : ''}`}>
                  <div className="relative flex h-28 items-center justify-between overflow-hidden border-b border-[#C5A059]/20 bg-[#18181B] px-6 sm:h-32">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,160,89,0.18),transparent_65%)]"
                    />
                    {christmasActive && (
                      <FourPointStar
                        className="season-breathe pointer-events-none absolute right-3.5 top-3.5 h-3 w-3 text-[#C5A059]"
                        style={{ animationDelay: `${-idx * 0.9}s` }}
                      />
                    )}
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C5A059]/30 bg-white/[0.05] text-[#C5A059] transition-all duration-300 group-hover:scale-105 group-hover:border-[#C5A059]/60 motion-reduce:group-hover:scale-100">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="relative flex items-center gap-3">
                      <span className="rounded-full border border-[#C5A059]/25 bg-[#C5A059]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E5C785]">
                        {service.tag}
                      </span>
                      <span className="select-none font-serif text-3xl font-light text-white/[0.08]">
                        {numeral}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between bg-white p-6 sm:p-7">
                    <div>
                      <h3 className="mb-2.5 font-serif text-xl font-semibold text-zinc-900 transition-colors group-hover:text-[#9E2A2B]">
                        {service.title}
                      </h3>
                      <p className="mb-6 text-sm leading-relaxed text-zinc-600">
                        {service.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="inline-flex min-h-[48px] w-full items-center gap-1.5 text-left text-sm font-medium text-[#9E2A2B] transition-all group-hover:gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] sm:w-auto"
                    >
                      <span>{service.linkLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
