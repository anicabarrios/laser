import { site } from "@/lib/site";

/**
 * Hero illustration: a wooden disc being engraved by a laser, line by line, plus a small metal tag.
 * Pure CSS + SVG (no JS). With "reduce motion" turned on it shows the finished engraving instead.
 */
export function LaserHero() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[320px] md:max-w-[440px]">
      {/* Glow on the "workbench" behind the disc. */}
      <div className="absolute inset-[8%] rounded-full bg-copper/25 blur-3xl" />
      <div className="bg-laser-grid absolute -inset-[12%]" />

      {/* The wooden disc. */}
      <div className="absolute inset-[6%] rotate-[-8deg] overflow-hidden rounded-full shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8),inset_0_0_0_6px_rgb(90_50_20/0.55),inset_0_0_40px_rgb(60_30_10/0.6)]">
        <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_42%_46%,#c69a6b_0_6px,#b98a5b_6px_11px,#ae8054_11px_15px)]" />
        <div className="swatch-wood absolute inset-0 opacity-40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgb(255_230_190/0.35),transparent_55%)]" />

        {/* The engraving, revealed from top to bottom while the beam passes over it. */}
        <div className="laser-art absolute inset-0">
          <EngravingArt />
        </div>

        {/* The beam: a bright line with a wide glow and a hot spot that runs along it. */}
        <div className="laser-beam absolute inset-x-0 h-0">
          <div className="absolute inset-x-0 -top-6 h-12 bg-[radial-gradient(ellipse_at_center,rgb(255_170_90/0.45),transparent_70%)]" />
          <div className="absolute inset-x-[4%] -top-px h-[2px] bg-linear-to-r from-transparent via-[#ffcf9e] to-transparent shadow-[0_0_12px_2px_rgb(255_150_70/0.9)]" />
          <div className="laser-head absolute -top-[7px] size-3.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_10px_4px_rgb(255_190_120),0_0_28px_10px_rgb(255_120_40/0.7)]" />
        </div>
      </div>

      {/* A small engraved metal tag leaning on the disc. */}
      <div className="float absolute right-[0%] bottom-[4%] w-[34%] rotate-[12deg]" style={{ ["--d" as string]: "800ms" }}>
        <div className="swatch-metal relative flex aspect-[1.6] items-center justify-center rounded-xl shadow-[0_18px_30px_-12px_rgb(0_0_0/0.8),inset_0_1px_0_rgb(255_255_255/0.6)]">
          <span className="absolute top-1/2 left-[9%] size-[11%] -translate-y-1/2 rounded-full bg-ground/80 shadow-[inset_0_1px_2px_rgb(0_0_0/0.8)]" />
          <span className="engraved pl-[14%] font-display text-[11px] font-bold tracking-[0.2em] text-[#3a4047] md:text-sm">
            {site.name.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Floating labels. */}
      <span
        className="float absolute top-[6%] -left-[2%] flex items-center gap-2 rounded-full border border-white/10 bg-ground/70 px-3 py-1.5 text-xs font-semibold text-ink shadow-lg backdrop-blur md:text-sm"
        style={{ ["--d" as string]: "0ms" }}
      >
        <span className="pulse-dot size-2 rounded-full bg-copper text-copper" />
        Engraving now
      </span>
      <span
        className="float absolute top-[44%] -right-[4%] rounded-full border border-white/10 bg-ground/70 px-3 py-1.5 text-xs font-semibold text-ink shadow-lg backdrop-blur md:text-sm"
        style={{ ["--d" as string]: "1600ms" }}
      >
        Wood <span className="text-copper">·</span> Metal
      </span>
    </div>
  );
}

/** Sample design burned into the disc: a badge with mountains, a sun and lettering around the edge. */
function EngravingArt() {
  const c = "#3b2412";
  return (
    <svg viewBox="0 0 200 200" className="engraved size-full" fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <path id="arc-top" d="M38 100a62 62 0 0 1 124 0" />
        <path id="arc-bottom" d="M34 100a66 66 0 0 0 132 0" />
      </defs>
      <circle cx="100" cy="100" r="82" strokeWidth="2.4" />
      <circle cx="100" cy="100" r="76" strokeWidth="1" strokeDasharray="2 4" />
      <circle cx="100" cy="100" r="48" strokeWidth="2" />

      <text fill={c} stroke="none" fontSize="12" fontWeight="700" letterSpacing="4" fontFamily="var(--font-display)">
        <textPath href="#arc-top" startOffset="50%" textAnchor="middle">
          MADE TO KEEP
        </textPath>
      </text>
      <text fill={c} stroke="none" fontSize="10" fontWeight="600" letterSpacing="3.5" fontFamily="var(--font-display)">
        <textPath href="#arc-bottom" startOffset="50%" textAnchor="middle" dominantBaseline="hanging">
          · LASER ENGRAVED ·
        </textPath>
      </text>
      <path d="M30 100h4M166 100h4" strokeWidth="2" />

      {/* Inside the badge: sun, rays and two peaks. */}
      <clipPath id="badge">
        <circle cx="100" cy="100" r="47" />
      </clipPath>
      <g clipPath="url(#badge)">
        <circle cx="112" cy="88" r="10" fill={c} stroke="none" opacity="0.85" />
        <path d="M112 70v-6M126 76l4-4M98 76l-4-4M130 88h6M88 88h-6" strokeWidth="1.6" />
        <path d="M52 132l26-38 14 18 16-26 40 46" strokeWidth="2.4" fill={c} fillOpacity="0.18" />
        <path d="M78 94l6 10M108 86l-5 9" strokeWidth="1.4" />
        <path d="M54 124h92M58 132h84M64 140h72" strokeWidth="1" opacity="0.7" />
      </g>
    </svg>
  );
}
