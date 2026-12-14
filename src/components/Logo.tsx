import { site } from "@/lib/site";

/**
 * The Engravo mark: a copper badge with an "E" drawn as three engraved lines. The middle line is
 * shorter, and the bright dot ahead of it is the laser point that is still drawing it.
 *
 * Colours come from the theme (`copper`, `ground`, `ink` in globals.css), so the mark follows the palette.
 * Size defaults to 28px. Override it with Tailwind, for example `className="md:size-8"`.
 */
export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <rect x="1" y="1" width="46" height="46" rx="11" className="fill-copper" />
      <path
        d="M33.5 14.5H14.5V33.5H33.5M14.5 24H25"
        fill="none"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-ground"
      />
      <circle cx="32.5" cy="24" r="2.6" className="fill-ink" />
    </svg>
  );
}

/**
 * Mark + wordmark. The wordmark is live text in the display font (Space Grotesk, bold), so its size
 * comes from the parent: pass `className="text-xl md:text-2xl"`. The mark is sized with `markSize`
 * (px) or `markClassName`.
 */
export function Logo({
  markSize = 28,
  markClassName,
  className = "",
}: {
  markSize?: number;
  markClassName?: string;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-display font-bold tracking-tight ${className}`}>
      <LogoMark size={markSize} className={`flex-none ${markClassName ?? ""}`} />
      <span>{site.name}</span>
    </span>
  );
}
