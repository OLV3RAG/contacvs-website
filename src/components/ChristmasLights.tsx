import { useEffect, useId, useRef, useState } from 'react';

const BULB_COLORS = ['#E5C785', '#FAF9F6', '#9E2A2B'] as const;
const SEGMENT_TARGET_PX = 132;
const BULBS_PER_SEGMENT = 3;
const HEIGHT = 30;
const ANCHOR_Y = 1.5;
const SAG = 10;
const PULSE_SECONDS = 3.6;

interface Bulb {
  x: number;
  y: number;
  colorIndex: number;
  delay: number;
}

function buildGarland(width: number): { wire: string; bulbs: Bulb[] } {
  const segments = Math.max(3, Math.round(width / SEGMENT_TARGET_PX));
  const segmentWidth = width / segments;
  const controlY = ANCHOR_Y + SAG * 2;
  const bulbs: Bulb[] = [];
  let wire = `M0 ${ANCHOR_Y}`;

  for (let segment = 0; segment < segments; segment += 1) {
    const startX = segment * segmentWidth;
    wire += ` Q${(startX + segmentWidth / 2).toFixed(2)} ${controlY} ${(startX + segmentWidth).toFixed(2)} ${ANCHOR_Y}`;

    for (let slot = 0; slot < BULBS_PER_SEGMENT; slot += 1) {
      const t = (slot + 0.5) / BULBS_PER_SEGMENT;
      const index = bulbs.length;
      bulbs.push({
        x: startX + t * segmentWidth,
        y: ANCHOR_Y + 4 * t * (1 - t) * SAG,
        colorIndex: index % BULB_COLORS.length,
        delay: -((index * 1.3) % PULSE_SECONDS),
      });
    }
  }

  return { wire, bulbs };
}

/** Serie de luces cálidas que cuelga justo debajo de la barra de navegación. */
export default function ChristmasLights() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const gradientId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [width, setWidth] = useState(() =>
    typeof window === 'undefined' ? 1280 : window.innerWidth
  );

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) {
      return;
    }

    const measure = () => {
      const next = Math.round(wrapper.clientWidth);
      if (next > 0) {
        setWidth(next);
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  const { wire, bulbs } = buildGarland(width);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-full overflow-hidden"
      style={{ height: HEIGHT }}
    >
      <svg
        width={width}
        height={HEIGHT}
        viewBox={`0 0 ${width} ${HEIGHT}`}
        fill="none"
        className="block"
      >
        <defs>
          {BULB_COLORS.map((color, index) => (
            <radialGradient key={color} id={`${gradientId}-glow-${index}`}>
              <stop offset="0%" stopColor={color} stopOpacity="0.5" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>

        <path d={wire} stroke="#C5A059" strokeOpacity="0.55" strokeWidth="1" />

        {bulbs.map((bulb, index) => (
          <g key={index} transform={`translate(${bulb.x.toFixed(2)} ${bulb.y.toFixed(2)})`}>
            <rect x="-1.4" y="-0.3" width="2.8" height="2.8" rx="0.6" fill="#C5A059" />
            <g
              className="animate-pulse motion-reduce:animate-none"
              style={{
                animationDelay: `${bulb.delay.toFixed(2)}s`,
                animationDuration: `${PULSE_SECONDS}s`,
              }}
            >
              <circle cy="6.2" r="8.5" fill={`url(#${gradientId}-glow-${bulb.colorIndex})`} />
              <path
                d="M-1.4 2.4C-3.4 4.4-3.2 8.4 0 9.6 3.2 8.4 3.4 4.4 1.4 2.4Z"
                fill={BULB_COLORS[bulb.colorIndex]}
                stroke="#C5A059"
                strokeOpacity="0.45"
                strokeWidth="0.4"
              />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
