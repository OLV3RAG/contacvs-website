const ORBS = [
  { className: 'left-[8%] top-[18%] h-24 w-24 opacity-40', delay: '0s' },
  { className: 'left-[28%] top-[62%] h-16 w-16 opacity-30', delay: '-2.4s' },
  { className: 'right-[18%] top-[22%] h-32 w-32 opacity-35', delay: '-4.1s' },
  { className: 'right-[8%] bottom-[18%] h-20 w-20 opacity-25', delay: '-1.2s' },
  { className: 'left-[52%] top-[12%] h-12 w-12 opacity-30', delay: '-3.3s' },
  { className: 'left-[14%] bottom-[28%] h-10 w-10 opacity-25', delay: '-5s' },
];

/** Destellos dorados muy tenues para el Hero de Año Nuevo. */
export default function NewYearBokeh() {
  return (
    <div aria-hidden="true" className="newyear-bokeh pointer-events-none absolute inset-0 overflow-hidden">
      {ORBS.map((orb) => (
        <span
          key={orb.className}
          className={`newyear-bokeh-orb absolute rounded-full ${orb.className}`}
          style={{ animationDelay: orb.delay }}
        />
      ))}
    </div>
  );
}
