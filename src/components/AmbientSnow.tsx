import { useEffect, useMemo, useRef, type CSSProperties } from 'react';
import { FourPointStar, SnowGlyph, type SnowGlyphKind } from './SeasonOrnaments';

const PEARL = '#FAF9F6';
const GOLD = '#C5A059';
const WARM_GOLD = '#E5C785';

interface LayerSpec {
  /** Copos en escritorio. */
  count: number;
  /** Copos visibles por debajo de 768px (≈60% del total). */
  mobileCount: number;
  size: [number, number];
  opacity: [number, number];
  /** Segundos que tarda un copo en recorrer el alto del contenedor. */
  fall: [number, number];
}

/** 70 elementos en escritorio y 42 en móvil, repartidos en tres profundidades. */
const BACK: LayerSpec = { count: 36, mobileCount: 22, size: [3, 6], opacity: [0.18, 0.32], fall: [48, 72] };
const MID: LayerSpec = { count: 24, mobileCount: 14, size: [10, 18], opacity: [0.35, 0.55], fall: [29, 43] };
const FRONT: LayerSpec = { count: 10, mobileCount: 6, size: [18, 26], opacity: [0.3, 0.48], fall: [17, 25] };

const MID_DESIGNS: Array<SnowGlyphKind | 'sparkle'> = ['hex', 'crystal', 'sparkle'];
const GOLDEN_RATIO = 0.61803398875;

interface Flake {
  left: number;
  size: number;
  opacity: number;
  fallSeconds: number;
  fallDelay: number;
  drift: number;
  swaySeconds: number;
  swayPx: number;
  spinSeconds: number;
  reverse: boolean;
}

/** Generador determinista: cada instancia conserva su composición entre renders. */
function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function createLayer(spec: LayerSpec, seed: number): Flake[] {
  const random = createRandom(seed);
  const between = (min: number, max: number) => min + random() * (max - min);
  const offset = random();

  return Array.from({ length: spec.count }, (_, index) => {
    const fallSeconds = between(spec.fall[0], spec.fall[1]);
    return {
      // La proporción áurea reparte los carriles de forma pareja para cualquier
      // cantidad inicial, así el subconjunto móvil también cubre todo el ancho.
      left: ((offset + index * GOLDEN_RATIO) % 1) * 100,
      size: between(spec.size[0], spec.size[1]),
      opacity: between(spec.opacity[0], spec.opacity[1]),
      fallSeconds,
      fallDelay: -random() * fallSeconds,
      drift: between(-28, 28),
      swaySeconds: between(6, 11),
      swayPx: between(8, 24),
      spinSeconds: between(24, 52),
      reverse: random() > 0.5,
    };
  });
}

function laneStyle(flake: Flake): CSSProperties {
  return {
    left: `${flake.left.toFixed(2)}%`,
    animationDuration: `${flake.fallSeconds.toFixed(1)}s`,
    animationDelay: `${flake.fallDelay.toFixed(1)}s`,
    '--season-drift': `${flake.drift.toFixed(0)}px`,
  } as CSSProperties;
}

function swayStyle(flake: Flake, color: string): CSSProperties {
  return {
    color,
    opacity: flake.opacity,
    animationDuration: `${flake.swaySeconds.toFixed(1)}s`,
    animationDelay: `${(flake.fallDelay / 4).toFixed(1)}s`,
    '--season-sway': `${flake.swayPx.toFixed(0)}px`,
  } as CSSProperties;
}

function glyphStyle(flake: Flake): CSSProperties {
  return {
    width: `${flake.size.toFixed(1)}px`,
    height: `${flake.size.toFixed(1)}px`,
    animationDuration: `${flake.spinSeconds.toFixed(0)}s`,
    animationDirection: flake.reverse ? 'reverse' : 'normal',
  };
}

const mobileClass = (index: number, spec: LayerSpec) =>
  index >= spec.mobileCount ? 'hidden md:block' : '';

interface AmbientSnowProps {
  active: boolean;
  /** Cambia la composición para que dos zonas no muestren la misma nevada. */
  seed?: number;
  /** Desvanece la nevada antes del borde inferior (transición hacia secciones claras). */
  fadeBottom?: boolean;
}

/**
 * Nevada en tres profundidades: micro-copos lentos al fondo, copos geométricos con giro
 * y vaivén en el plano medio, y copos grandes ligeramente desenfocados y más rápidos al frente.
 * Cada copo vive en un carril de alto completo, así la caída se anima solo con translate3d.
 */
export default function AmbientSnow({ active, seed = 2026, fadeBottom = false }: AmbientSnowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const layers = useMemo(
    () => ({
      back: createLayer(BACK, seed + 11),
      mid: createLayer(MID, seed + 23),
      front: createLayer(FRONT, seed + 37),
    }),
    [seed]
  );

  // Fuera de pantalla la nevada se pausa para no gastar composición.
  useEffect(() => {
    const container = containerRef.current;
    if (!active || !container || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      container.dataset.paused = entry.isIntersecting ? 'false' : 'true';
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [active]);

  if (!active) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`season-snow pointer-events-none absolute inset-0 z-0 overflow-hidden ${
        fadeBottom
          ? '[mask-image:linear-gradient(to_bottom,black_78%,transparent_93%)] [-webkit-mask-image:linear-gradient(to_bottom,black_78%,transparent_93%)]'
          : ''
      }`}
    >
      {layers.back.map((flake, index) => (
        <span
          key={`back-${index}`}
          className={`season-snow-lane ${mobileClass(index, BACK)}`}
          style={laneStyle(flake)}
        >
          <SnowGlyph
            kind="micro"
            className="block max-w-none"
            style={{
              width: `${flake.size.toFixed(1)}px`,
              height: `${flake.size.toFixed(1)}px`,
              color: PEARL,
              opacity: flake.opacity,
            }}
          />
        </span>
      ))}

      {layers.mid.map((flake, index) => {
        const design = MID_DESIGNS[index % MID_DESIGNS.length];
        return (
          <span
            key={`mid-${index}`}
            className={`season-snow-lane ${mobileClass(index, MID)}`}
            style={laneStyle(flake)}
          >
            <span
              className="season-snow-sway"
              style={swayStyle(flake, design === 'sparkle' ? GOLD : PEARL)}
            >
              {design === 'sparkle' ? (
                <FourPointStar className="season-snow-spin block max-w-none" style={glyphStyle(flake)} />
              ) : (
                <SnowGlyph
                  kind={design}
                  className="season-snow-spin block max-w-none"
                  style={glyphStyle(flake)}
                />
              )}
            </span>
          </span>
        );
      })}

      {layers.front.map((flake, index) => (
        <span
          key={`front-${index}`}
          className={`season-snow-lane ${mobileClass(index, FRONT)}`}
          style={laneStyle(flake)}
        >
          <span
            className="season-snow-sway"
            style={swayStyle(flake, index % 2 === 0 ? PEARL : WARM_GOLD)}
          >
            <SnowGlyph
              kind={index % 3 === 2 ? 'hex' : 'fern'}
              className="season-snow-spin block max-w-none blur-[0.6px]"
              style={glyphStyle(flake)}
            />
          </span>
        </span>
      ))}
    </div>
  );
}
