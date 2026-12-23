interface NewYearSparkleProps {
  className?: string;
}

/** Destello SVG muy fino para esquinas del tema de Año Nuevo. */
export default function NewYearSparkle({ className = '' }: NewYearSparkleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`newyear-sparkle pointer-events-none absolute max-w-none text-[#F5E6C4] ${className}`}
    >
      <path
        d="M12 1.2 13.15 10.85 22.8 12 13.15 13.15 12 22.8 10.85 13.15 1.2 12 10.85 10.85 Z"
        fill="currentColor"
      />
    </svg>
  );
}
