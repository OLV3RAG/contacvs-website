import { useId, type CSSProperties } from 'react';

const GOLD = '#C5A059';
const WARM_LIGHT = '#E5C785';
const CRIMSON = '#9E2A2B';

interface Tier {
  apex: number;
  base: number;
  half: number;
}

const AXIS_X = 100;
const NOTCH = 12;

/** Cuatro planos en punta de flecha, de arriba hacia abajo. */
const TIERS: Tier[] = [
  { apex: 48, base: 98, half: 30 },
  { apex: 78, base: 146, half: 46 },
  { apex: 120, base: 196, half: 62 },
  { apex: 166, base: 244, half: 78 },
];

function edgePoint(tier: Tier, side: 1 | -1, t: number): [number, number] {
  return [AXIS_X + side * tier.half * t, tier.apex + (tier.base - tier.apex) * t];
}

const fmt = (value: number) => value.toFixed(1);

const TREE_OUTLINE = [
  `M${AXIS_X} 44V232`,
  ...TIERS.map(
    (tier) =>
      `M${AXIS_X} ${tier.apex}L${AXIS_X - tier.half} ${tier.base}L${AXIS_X} ${tier.base - NOTCH}L${AXIS_X + tier.half} ${tier.base}Z`
  ),
  'M94 233V258H106V233',
  'M68 258H132',
].join('');

/** Ramas interiores: del eje hacia cada borde, con caída suave. */
const TREE_BRANCHES = TIERS.flatMap((tier) =>
  ([1, -1] as const).map((side) => {
    const [x, y] = edgePoint(tier, side, 0.78);
    const startY = tier.apex + (tier.base - tier.apex) * 0.46;
    return `M${AXIS_X} ${fmt(startY)}L${fmt(x)} ${fmt(y)}`;
  })
).join('');

interface Bauble {
  x: number;
  y: number;
  radius: number;
  tone: 'crimson' | 'gold';
}

/** Una esfera cuelga de cada punta; el color alterna entre lados y niveles. */
const BAUBLES: Bauble[] = TIERS.flatMap((tier, index) =>
  ([-1, 1] as const).map((side) => ({
    x: AXIS_X + side * tier.half,
    y: tier.base,
    radius: 3.2 + index * 0.45,
    tone: (index + (side === 1 ? 1 : 0)) % 2 === 0 ? ('crimson' as const) : ('gold' as const),
  }))
);

const LIGHTS: Array<[number, number]> = TIERS.flatMap((tier) =>
  ([-1, 1] as const).flatMap((side) => [edgePoint(tier, side, 0.36), edgePoint(tier, side, 0.68)])
);

interface ChristmasTreeProps {
  className?: string;
  style?: CSSProperties;
}

/**
 * Árbol editorial de línea fina: planos geométricos dorados, estrella de ocho puntas,
 * esferas carmesí y doradas, y puntos de luz cálida con pulso escalonado.
 */
export default function ChristmasTree({ className = '', style }: ChristmasTreeProps) {
  const glowId = `${useId().replace(/[^a-zA-Z0-9_-]/g, '')}-tree-glow`;

  return (
    <svg
      viewBox="0 0 200 270"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <defs>
        <radialGradient id={glowId}>
          <stop offset="0%" stopColor={WARM_LIGHT} stopOpacity="0.55" />
          <stop offset="100%" stopColor={WARM_LIGHT} stopOpacity="0" />
        </radialGradient>
      </defs>

      <path
        d={TREE_OUTLINE}
        stroke={GOLD}
        strokeWidth="1"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={TREE_BRANCHES}
        stroke={GOLD}
        strokeOpacity="0.5"
        strokeWidth="1"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />

      <circle
        cx={AXIS_X}
        cy="24"
        r="24"
        fill={`url(#${glowId})`}
        className="animate-pulse motion-reduce:animate-none"
        style={{ animationDuration: '4.2s' }}
      />
      <path
        d="M107.1 16.9 103 24 107.1 31.1 100 27 92.9 31.1 97 24 92.9 16.9 100 21Z"
        fill={WARM_LIGHT}
        fillOpacity="0.55"
      />
      <path
        d="M100 4 103.4 20.6 120 24 103.4 27.4 100 44 96.6 27.4 80 24 96.6 20.6Z"
        fill={WARM_LIGHT}
        fillOpacity="0.5"
        stroke={WARM_LIGHT}
        strokeWidth="1"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />

      {BAUBLES.map((bauble) => (
        <g key={`${bauble.x}-${bauble.y}`}>
          <path
            d={`M${bauble.x} ${bauble.y}v3`}
            stroke={GOLD}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            cx={bauble.x}
            cy={bauble.y + 3 + bauble.radius}
            r={bauble.radius}
            fill={bauble.tone === 'crimson' ? CRIMSON : GOLD}
            fillOpacity={bauble.tone === 'crimson' ? 1 : 0.85}
            stroke={WARM_LIGHT}
            strokeOpacity="0.6"
            strokeWidth="0.5"
          />
        </g>
      ))}

      {LIGHTS.map(([cx, cy], index) => (
        <g
          key={`${cx}-${cy}`}
          className="animate-pulse motion-reduce:animate-none"
          style={{
            animationDuration: '3.4s',
            animationDelay: `${(-((index * 1.27) % 3.4)).toFixed(2)}s`,
          }}
        >
          <circle cx={cx} cy={cy} r="4.6" fill={WARM_LIGHT} fillOpacity="0.2" />
          <circle cx={cx} cy={cy} r="1.7" fill={WARM_LIGHT} />
        </g>
      ))}
    </svg>
  );
}
