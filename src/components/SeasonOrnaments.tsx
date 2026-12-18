import type { CSSProperties } from 'react';
// Copia optimizada (320 px) de "Icono navideño gorrito.png", recortada al aro dorado.
import iconoNavidad from '../assets/images/icono-navideno-gorrito.jpg';

interface OrnamentProps {
  className?: string;
  style?: CSSProperties;
}

const GOLD = '#C5A059';
const WARM_LIGHT = '#E5C785';
const CRIMSON = '#9E2A2B';
const PEARL = '#FAF9F6';

export const CANDY_STRIPE_BACKGROUND =
  'repeating-linear-gradient(-45deg, #9E2A2B 0px, #9E2A2B 4px, #FAF9F6 4px, #FAF9F6 8px)';

/** Franja fina de bastón de dulce. El alto y el ancho se definen con className. */
export function CandyStripe({ className = '', style }: OrnamentProps) {
  return (
    <span
      aria-hidden="true"
      className={`block ${className}`}
      style={{ backgroundImage: CANDY_STRIPE_BACKGROUND, ...style }}
    />
  );
}

const CANDY_CANE_PATH = 'M8.5 21.4V8.3a4.7 4.7 0 0 1 9.4 0v2.2';

export function CandyCaneIcon({ className = '', style }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path d={CANDY_CANE_PATH} stroke={CRIMSON} strokeWidth="4.8" strokeLinecap="round" />
      <path d={CANDY_CANE_PATH} stroke={PEARL} strokeWidth="3.4" strokeLinecap="round" />
      <path
        d={CANDY_CANE_PATH}
        stroke={CRIMSON}
        strokeWidth="3.4"
        strokeDasharray="2.5 2.7"
        strokeDashoffset="1.2"
      />
    </svg>
  );
}

const FOUR_POINT_STAR_PATH =
  'M12 1.5 13.8 10.2 22.5 12 13.8 13.8 12 22.5 10.2 13.8 1.5 12 10.2 10.2Z';

export function FourPointStar({ className = '', style }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path
        d={FOUR_POINT_STAR_PATH}
        fill="currentColor"
        fillOpacity="0.3"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type Point = [number, number];

/**
 * Repite los trazos de un brazo (definido hacia arriba, con origen en el centro)
 * alrededor de un lienzo de 24x24 y devuelve un único atributo `d`.
 */
function radialPath(arm: Point[][], arms = 6): string {
  const parts: string[] = [];
  for (let index = 0; index < arms; index += 1) {
    const angle = (index * 2 * Math.PI) / arms;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    for (const line of arm) {
      parts.push(
        line
          .map(([x, y], step) => {
            const px = (12 + x * cos - y * sin).toFixed(2);
            const py = (12 + x * sin + y * cos).toFixed(2);
            return `${step === 0 ? 'M' : 'L'}${px} ${py}`;
          })
          .join('')
      );
    }
  }
  return parts.join('');
}

export type SnowGlyphKind = 'hex' | 'crystal' | 'fern' | 'micro';

const SNOW_GLYPHS: Record<SnowGlyphKind, { d: string; strokeWidth: number }> = {
  // Hexagonal clásico: seis brazos con ramas en V y un anillo hexagonal interior.
  hex: {
    d: radialPath([
      [[0, 0], [0, -10.2]],
      [[0, -7], [-2.5, -9.4]],
      [[0, -7], [2.5, -9.4]],
      [[0, -3.9], [3.38, -1.95]],
    ]),
    strokeWidth: 1.5,
  },
  // Estrella cristalina de seis puntas con facetas hacia el centro.
  crystal: {
    d: radialPath([
      [[-2.3, -3.98], [0, -10.4], [2.3, -3.98]],
      [[0, -1.4], [0, -6.4]],
    ]),
    strokeWidth: 1.4,
  },
  // Copo detallado para el primer plano.
  fern: {
    d: radialPath([
      [[0, 0], [0, -10.6]],
      [[0, -8.1], [-2.2, -10.2]],
      [[0, -8.1], [2.2, -10.2]],
      [[0, -5.5], [-2.7, -8]],
      [[0, -5.5], [2.7, -8]],
      [[0, -2.9], [-1.7, -4.5]],
      [[0, -2.9], [1.7, -4.5]],
    ]),
    strokeWidth: 1.15,
  },
  // Micro-copo del fondo: tres trazos cruzados que siguen leyéndose a 3 px.
  micro: {
    d: radialPath([[[0, 0], [0, -9.5]]]),
    strokeWidth: 3.2,
  },
};

interface SnowGlyphProps extends OrnamentProps {
  kind: SnowGlyphKind;
}

export function SnowGlyph({ kind, className = '', style }: SnowGlyphProps) {
  const glyph = SNOW_GLYPHS[kind];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={glyph.strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path d={glyph.d} />
    </svg>
  );
}

interface HangingBall {
  /** Largo del hilo en px. */
  thread: number;
  radius: number;
  tone: 'crimson' | 'gold' | 'pearl';
  offset: number;
  swaySeconds: number;
  swayDelay: number;
}

const HANGING_BALLS: HangingBall[] = [
  { thread: 84, radius: 10, tone: 'crimson', offset: 0, swaySeconds: 6.4, swayDelay: -1.2 },
  { thread: 50, radius: 7.5, tone: 'gold', offset: 30, swaySeconds: 5.2, swayDelay: -3.1 },
  { thread: 30, radius: 6, tone: 'pearl', offset: 56, swaySeconds: 4.6, swayDelay: -0.4 },
];

function HangingBallSvg({ ball, side }: { ball: HangingBall; side: 'left' | 'right' }) {
  const width = 26;
  const center = width / 2;
  const capTop = ball.thread;
  const cy = capTop + 3.4 + ball.radius;
  const height = cy + ball.radius + 2;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      className="season-hang absolute top-0 max-w-none"
      style={{
        ...(side === 'left' ? { left: ball.offset } : { right: ball.offset }),
        animationDuration: `${ball.swaySeconds}s`,
        animationDelay: `${ball.swayDelay}s`,
      }}
    >
      <path d={`M${center} 0V${capTop}`} stroke={GOLD} strokeOpacity="0.7" strokeWidth="0.6" />
      <rect
        x={center - 2.1}
        y={capTop}
        width="4.2"
        height="3.4"
        rx="0.8"
        fill={GOLD}
      />
      {ball.tone === 'crimson' && (
        <>
          <circle cx={center} cy={cy} r={ball.radius} fill={CRIMSON} stroke={GOLD} strokeOpacity="0.75" strokeWidth="0.7" />
          <path
            d={`M${center - ball.radius * 0.62} ${cy - ball.radius * 0.18}A${ball.radius * 0.66} ${ball.radius * 0.66} 0 0 1 ${center - ball.radius * 0.12} ${cy - ball.radius * 0.64}`}
            stroke={PEARL}
            strokeOpacity="0.5"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
        </>
      )}
      {ball.tone === 'gold' && (
        <>
          <circle cx={center} cy={cy} r={ball.radius} fill={GOLD} fillOpacity="0.22" stroke={WARM_LIGHT} strokeWidth="0.9" />
          <path
            d={`M${center - ball.radius} ${cy}Q${center} ${cy + ball.radius * 0.5} ${center + ball.radius} ${cy}`}
            stroke={WARM_LIGHT}
            strokeOpacity="0.8"
            strokeWidth="0.7"
          />
        </>
      )}
      {ball.tone === 'pearl' && (
        <>
          <circle cx={center} cy={cy} r={ball.radius} fill={PEARL} fillOpacity="0.08" stroke={PEARL} strokeOpacity="0.75" strokeWidth="0.8" />
          <path
            d={FOUR_POINT_STAR_PATH}
            transform={`translate(${center - ball.radius * 0.55} ${cy - ball.radius * 0.55}) scale(${(ball.radius * 1.1) / 24})`}
            fill={WARM_LIGHT}
          />
        </>
      )}
    </svg>
  );
}

/** Esferas colgando de hilos dorados, con balanceo desde el punto de amarre. */
export function HangingOrnaments({
  side,
  className = '',
}: {
  side: 'left' | 'right';
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 h-32 w-24 ${
        side === 'left' ? 'origin-top-left' : 'origin-top-right'
      } ${className}`}
    >
      {HANGING_BALLS.map((ball) => (
        <HangingBallSvg key={ball.tone} ball={ball} side={side} />
      ))}
    </div>
  );
}

const WREATH_LEAF = 'M0 0C2.6-2.3 6.4-2.3 9 0 6.4 2.3 2.6 2.3 0 0Z';
const WREATH_RADIUS = 25;
const WREATH_STEPS = 9;

const WREATH_LEAVES: string[] = (() => {
  const transforms: string[] = [];
  for (const side of [1, -1]) {
    for (let step = 0; step < WREATH_STEPS; step += 1) {
      // phi se mide desde la base de la corona y sube por cada lado hasta la cima.
      const phi = 16 + (step * (164 - 16)) / (WREATH_STEPS - 1);
      const radians = (phi * Math.PI) / 180;
      const x = 36 + side * WREATH_RADIUS * Math.sin(radians);
      const y = 36 + WREATH_RADIUS * Math.cos(radians);
      const heading = side === 1 ? -phi : phi - 180;
      for (const tilt of [-34, 30]) {
        transforms.push(
          `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(heading + tilt * side).toFixed(1)})`
        );
      }
    }
  }
  return transforms;
})();

const WREATH_BERRIES: Point[] = [
  [13.6, 26.4],
  [58.2, 24.8],
  [20.4, 53.6],
  [52.6, 52.2],
];

/** Corona minimalista de hojas con lazo carmesí en la base. */
export function SeasonWreath({ className = '', style }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 72 76"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <circle cx="36" cy="36" r={WREATH_RADIUS} stroke={GOLD} strokeOpacity="0.35" strokeWidth="0.6" />
      {WREATH_LEAVES.map((transform) => (
        <path
          key={transform}
          d={WREATH_LEAF}
          transform={transform}
          fill={GOLD}
          fillOpacity="0.16"
          stroke={GOLD}
          strokeWidth="0.7"
          strokeLinejoin="round"
        />
      ))}
      {WREATH_BERRIES.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.35" fill={CRIMSON} />
      ))}
      <g fill={CRIMSON} stroke={CRIMSON} strokeLinejoin="round" strokeLinecap="round">
        <path d="M36 62.4C31.4 56.8 26.4 58.6 27.2 62.2 27.9 65.4 32.8 65 36 62.4Z" strokeWidth="0.6" />
        <path d="M36 62.4C40.6 56.8 45.6 58.6 44.8 62.2 44.1 65.4 39.2 65 36 62.4Z" strokeWidth="0.6" />
        <path d="M36 62.4 32.6 71M36 62.4 39.4 71" strokeWidth="1.5" fill="none" />
        <circle cx="36" cy="62.4" r="1.7" strokeWidth="0" />
      </g>
    </svg>
  );
}

interface SeasonSealProps {
  alt: string;
  className?: string;
}

/**
 * Sello circular con gorrito. Usa la copia optimizada del icono, ya recortada
 * al aro dorado, para que rounded-full elimine el fondo blanco exterior.
 */
export function SeasonSeal({ alt, className = '' }: SeasonSealProps) {
  return (
    <img
      src={iconoNavidad}
      alt={alt}
      width={320}
      height={320}
      className={`block shrink-0 rounded-full object-cover ${className}`}
    />
  );
}
