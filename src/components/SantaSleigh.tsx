const WARM_LIGHT = '#E5C785';
const PEARL = '#FAF9F6';

const SPARKLE = 'M0-1 .22-.22 1 0 .22.22 0 1-.22.22-1 0-.22-.22Z';

/** Estela: destellos cada vez más pequeños conforme se alejan del trineo. */
const TRAIL: Array<{ x: number; y: number; size: number; delay: number }> = [
  { x: 61, y: 55, size: 3.6, delay: 0 },
  { x: 50, y: 47, size: 2.6, delay: -1.1 },
  { x: 40, y: 59, size: 2.9, delay: -2.3 },
  { x: 29, y: 51, size: 2.1, delay: -0.6 },
  { x: 18, y: 61, size: 1.8, delay: -1.8 },
  { x: 8, y: 54, size: 1.4, delay: -2.9 },
];

/** Los renos suben ligeramente hacia la derecha para reforzar la diagonal. */
const REINDEER: Array<[number, number]> = [
  [140, 24],
  [194, 15],
  [248, 6],
];

function Reindeer({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M12 21C12 16.5 18 15 25 15.5 31 16 36 15 38 18 40 21.5 37 25.5 32 25.5 27 26 20 26.5 16 25.5 13 25 12 23 12 21Z" />
      <path d="M33 17.5 40.5 7.5C41.5 6 43.5 5.6 45 6.4L50.5 9.2C51.6 9.8 51.3 11.3 50 11.3L45.5 11.4 39.5 21Z" />
      <path d="M41 7.4 38.6 4.4 42.6 6.2Z" />
      <g fill="none" stroke={PEARL} strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M42.2 6.4C40.5 3.6 41 1.6 43.2.4M41.4 4.3 38.6 2.6M41.6 2.4 39.9.3M43.6 6.1C43.2 3.8 44.6 2 46.8 1.4M43.9 3.9 46.2 4.2"
          strokeWidth="0.9"
        />
        <path
          d="M35.5 23.5 41.5 27.5 46.5 26.2M33 24.5 37.2 30.5 42 31M15 23.5 8.5 27.8 3.8 26.6M17 24.8 12.5 31 7.6 32.2M12.6 19.6 10 17.4"
          strokeWidth="1.5"
        />
      </g>
    </g>
  );
}

/**
 * Silueta de Santa en trineo con tres renos. Cruza la parte alta de la apertura
 * oscura por detrás del contenido, así que nunca tapa texto ni recibe clics.
 */
export default function SantaSleigh() {
  return (
    <div
      aria-hidden="true"
      className="season-sleigh pointer-events-none absolute left-0 top-[5.25rem] z-0 w-[clamp(11rem,20vw,19rem)] sm:top-[5.75rem]"
    >
      <svg viewBox="0 0 302 70" fill="none" className="season-sleigh-bob block h-auto w-full max-w-none opacity-30">
        <g fill={WARM_LIGHT}>
          {TRAIL.map((sparkle) => (
            <path
              key={`${sparkle.x}-${sparkle.y}`}
              d={SPARKLE}
              transform={`translate(${sparkle.x} ${sparkle.y}) scale(${sparkle.size})`}
              className="season-breathe"
              style={{ animationDelay: `${sparkle.delay}s`, animationDuration: '2.4s' }}
            />
          ))}
        </g>

        <path
          d="M107.5 46.8C124 50.5 139 48.5 152 45L206 36 260 27"
          stroke={WARM_LIGHT}
          strokeWidth="0.6"
        />

        <g transform="translate(70 26)" fill={WARM_LIGHT}>
          <ellipse cx="14.5" cy="18" rx="6.2" ry="7.6" />
          <path d="M12.4 11 10.8 7.4 16 8.4Z" />
          <ellipse cx="27.5" cy="19.5" rx="6" ry="7" />
          <circle cx="30" cy="10" r="3.2" />
          <path d="M28.4 11.4C29.4 15.2 33.4 15 33.6 11.2Z" />
          <path d="M26.8 9.2C26.4 4.4 31.6 2.6 33.4 8.3Z" />
          <path d="M29.4 4.2C26 1.6 21.8 2.8 20.6 6.8L22.6 7.6C23.6 5.2 25.8 4.8 27.6 6.4Z" />
          <circle cx="21.2" cy="8" r="1.6" />
          <g fill="none" stroke={WARM_LIGHT} strokeLinecap="round" strokeLinejoin="round">
            <path d="M26.6 9.3 33.4 8.5" strokeWidth="1.4" />
            <path d="M30 17.5 37.5 20.8" strokeWidth="2.2" />
            <path d="M3 39H46C53 39 56 34.5 53 30.5M13 39V34.5M38 39V34.5" strokeWidth="1.3" />
          </g>
          <path d="M6 34.5C3.5 28 7.5 22 3.5 14.5 2.3 11.6 5.6 10 7.4 12.6 10.5 17.5 11.5 23 16 25.5L39 25.5C44.5 25.5 47.5 21.5 48.4 16.4 49 13.4 52.4 13.6 52.8 16.6 53.8 24 51.5 31 46 34.5Z" />
        </g>

        <g fill={PEARL}>
          {REINDEER.map(([x, y]) => (
            <Reindeer key={x} x={x} y={y} />
          ))}
        </g>
      </svg>
    </div>
  );
}
