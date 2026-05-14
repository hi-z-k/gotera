"use client";

type EthiopianMapProps = {
  className?: string;
};

/**
 * Decorative Ethiopia silhouette + callout. Wire Mapbox GL in `lib/mapbox.ts` when ready for live regions.
 */
export function EthiopianMap({ className = "" }: EthiopianMapProps) {
  return (
    <div
      className={`relative flex h-full min-h-[240px] w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--card-border)] bg-gradient-to-br from-[var(--gotera-mist)] to-[var(--gotera-cream)] ${className}`}
      role="img"
      aria-label="Stylized map of Ethiopia — Mapbox markers can be added with NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN"
    >
      <EthiopiaSilhouette className="pointer-events-none absolute -right-6 -top-8 h-[120%] w-[120%] text-[var(--gotera-earth)] opacity-[0.08]" />
      <div className="relative z-10 max-w-md space-y-3 px-6 text-center">
        <p className="font-display text-lg font-semibold text-[var(--gotera-bark)]">Highlands & supply corridors</p>
        <p className="text-sm leading-relaxed text-[var(--gotera-earth)]">
          Farm pins, delivery tracking, and regional choropleths plug in through Mapbox GL using{" "}
          <span className="font-mono text-xs">NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN</span> — constants live in{" "}
          <span className="font-mono text-xs">src/lib/mapbox.ts</span>.
        </p>
      </div>
    </div>
  );
}

function EthiopiaSilhouette({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 900 780" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <path
        fill="currentColor"
        d="M120 420 C160 300 260 220 380 200 C460 120 580 140 660 200 C760 180 820 260 780 360 C820 460 760 560 640 620 C540 700 400 720 280 660 C180 620 100 520 120 420 Z"
      />
    </svg>
  );
}
