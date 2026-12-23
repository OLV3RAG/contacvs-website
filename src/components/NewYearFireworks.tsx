import { useEffect, useRef } from 'react';

const CHAMPAGNE = '#F5E6C4';
const GOLD = '#D4AF37';
const WARM_WHITE = '#FFF8EC';
const PALETTE = [CHAMPAGNE, GOLD, WARM_WHITE];

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  trail: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
}

function pickColor(): string {
  return PALETTE[Math.floor(Math.random() * PALETTE.length)];
}

function isMobile(): boolean {
  return window.innerWidth < 768;
}

/** Fuegos artificiales y partículas doradas de bajo consumo para el Hero de Año Nuevo. */
export default function NewYearFireworks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext('2d', { alpha: true });
    if (!context) {
      return;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sparks: Spark[] = [];
    const rockets: Rocket[] = [];
    let width = 0;
    let height = 0;
    let frameId = 0;
    let running = true;
    let lastBurst = 0;
    let nextBurstIn = 700;

    const resize = () => {
      const parent = canvas.parentElement;
      const nextWidth = parent?.clientWidth || window.innerWidth;
      const nextHeight = parent?.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.max(1, Math.floor(nextWidth * dpr));
      canvas.height = Math.max(1, Math.floor(nextHeight * dpr));
      canvas.style.width = `${nextWidth}px`;
      canvas.style.height = `${nextHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnAmbient = () => {
      const count = isMobile() ? 16 : 28;
      sparks.length = 0;
      for (let i = 0; i < count; i += 1) {
        sparks.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.18,
          vy: -0.08 - Math.random() * 0.16,
          life: 80 + Math.random() * 140,
          maxLife: 220,
          size: 1.15 + Math.random() * 1.5,
          color: pickColor(),
          trail: 0,
        });
      }
    };

    const burst = (x: number, y: number, color: string) => {
      const pieces = isMobile() ? 14 : 22;
      for (let i = 0; i < pieces; i += 1) {
        const angle = (Math.PI * 2 * i) / pieces + Math.random() * 0.18;
        const speed = 0.85 + Math.random() * 1.55;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 52 + Math.random() * 30,
          maxLife: 82,
          size: 1.3 + Math.random() * 1.4,
          color: Math.random() > 0.45 ? color : pickColor(),
          trail: 1,
        });
      }
    };

    const launchRocket = () => {
      rockets.push({
        x: width * (0.18 + Math.random() * 0.64),
        y: height * 0.92,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(2.4 + Math.random() * 1.1),
        targetY: height * (0.16 + Math.random() * 0.28),
        color: pickColor(),
      });
    };

    const drawStatic = () => {
      context.clearRect(0, 0, width, height);
      const count = isMobile() ? 12 : 20;
      for (let i = 0; i < count; i += 1) {
        context.globalAlpha = 0.28 + (i % 3) * 0.08;
        context.fillStyle = PALETTE[i % PALETTE.length];
        context.beginPath();
        context.arc(
          ((i * 97) % 100) * 0.01 * width,
          ((i * 53) % 100) * 0.01 * height,
          1.1,
          0,
          Math.PI * 2
        );
        context.fill();
      }
      context.globalAlpha = 1;
    };

    const tick = (now: number) => {
      if (!running) {
        return;
      }

      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'lighter';

      if (now - lastBurst > nextBurstIn && rockets.length < (isMobile() ? 1 : 2)) {
        launchRocket();
        lastBurst = now;
        nextBurstIn = 1800 + Math.random() * 1400;
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const rocket = rockets[i];
        rocket.x += rocket.vx;
        rocket.y += rocket.vy;
        rocket.vy += 0.012;

        context.globalAlpha = 0.9;
        context.strokeStyle = rocket.color;
        context.lineWidth = 1.4;
        context.beginPath();
        context.moveTo(rocket.x, rocket.y);
        context.lineTo(rocket.x - rocket.vx * 6, rocket.y - rocket.vy * 6);
        context.stroke();

        if (rocket.y <= rocket.targetY || rocket.vy >= -0.4) {
          burst(rocket.x, rocket.y, rocket.color);
          rockets.splice(i, 1);
        }
      }

      const ambientCap = isMobile() ? 16 : 28;
      let ambientCount = 0;

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const spark = sparks[i];
        spark.x += spark.vx;
        spark.y += spark.vy;
        if (spark.trail) {
          spark.vy += 0.018;
          spark.vx *= 0.986;
        }
        spark.life -= 1;

        if (spark.life <= 0 || spark.y < -12 || spark.y > height + 12) {
          sparks.splice(i, 1);
          continue;
        }

        if (!spark.trail) {
          ambientCount += 1;
        }

        const fade = Math.max(0, spark.life / spark.maxLife);
        context.globalAlpha = spark.trail ? fade * 0.95 : 0.32 + fade * 0.38;
        context.fillStyle = spark.color;
        context.beginPath();
        context.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
        context.fill();

        if (spark.trail) {
          context.globalAlpha = fade * 0.22;
          context.beginPath();
          context.arc(spark.x, spark.y, spark.size * 2.4, 0, Math.PI * 2);
          context.fill();
          context.globalAlpha = fade * 0.4;
          context.beginPath();
          context.arc(spark.x - spark.vx * 4, spark.y - spark.vy * 4, spark.size * 0.75, 0, Math.PI * 2);
          context.fill();
        }
      }

      while (ambientCount < ambientCap) {
        sparks.push({
          x: Math.random() * width,
          y: height + 4,
          vx: (Math.random() - 0.5) * 0.18,
          vy: -0.08 - Math.random() * 0.16,
          life: 160 + Math.random() * 80,
          maxLife: 240,
          size: 1.15 + Math.random() * 1.5,
          color: pickColor(),
          trail: 0,
        });
        ambientCount += 1;
      }

      context.globalAlpha = 1;
      context.globalCompositeOperation = 'source-over';
      frameId = window.requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        window.cancelAnimationFrame(frameId);
        return;
      }
      if (!reduceMotion && !running) {
        running = true;
        frameId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    spawnAmbient();

    if (reduceMotion) {
      drawStatic();
    } else {
      frameId = window.requestAnimationFrame(tick);
    }

    const observer = new ResizeObserver(() => {
      resize();
      if (reduceMotion) {
        drawStatic();
      }
    });
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="newyear-fireworks pointer-events-none absolute inset-0 z-[1] h-full w-full max-w-none"
    />
  );
}
