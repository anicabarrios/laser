import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { MaterialId } from "@/lib/ids";

// Copper button: a warm gradient with a soft glow, a highlight on the top edge and a shine on hover.
const primary =
  "relative isolate flex h-[52px] flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl bg-linear-to-b from-[#e7a06a] to-[#c8763d] px-6 text-base font-semibold text-ground shadow-[0_10px_30px_-10px_rgb(217_139_79/0.7),inset_0_1px_0_rgb(255_255_255/0.3)] transition duration-300 md:flex-none md:min-w-[240px]";
const primaryActive =
  "btn-shine hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgb(217_139_79/0.85),inset_0_1px_0_rgb(255_255_255/0.35)] active:translate-y-0 active:brightness-95 [&_svg]:transition-transform hover:[&_svg]:translate-x-1";

/** Centered page column. `wide` is for the home page, the default for the order wizard. */
export function Container({
  wide = false,
  className = "",
  children,
}: {
  wide?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return <div className={`mx-auto w-full ${wide ? "max-w-6xl" : "max-w-5xl"} px-5 md:px-8 ${className}`}>{children}</div>;
}
const disabledState = "cursor-not-allowed opacity-40 shadow-none";

/** Copper call-to-action that is a link. When disabled it is not focusable or clickable. */
export function PrimaryLink({
  href,
  disabled = false,
  className = "",
  children,
}: {
  href: string;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}) {
  if (disabled) {
    return (
      <span aria-disabled="true" className={`${primary} ${disabledState} ${className}`}>
        {children}
      </span>
    );
  }
  return (
    <Link href={href} className={`${primary} ${primaryActive} ${className}`}>
      {children}
    </Link>
  );
}

export function PrimaryButton({
  className = "",
  children,
  disabled,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={`${primary} ${disabled ? disabledState : `cursor-pointer ${primaryActive}`} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

/** Quiet outlined link that sits next to a primary button. */
export function SecondaryLink({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`flex h-[52px] items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 text-base font-semibold text-ink backdrop-blur transition duration-300 hover:border-copper/60 hover:bg-copper/10 ${className}`}
    >
      {children}
    </Link>
  );
}

/** Small copper label above a section title, with a short line in front of it. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.18em] text-copper uppercase md:text-[13px] ${className}`}
    >
      <span aria-hidden="true" className="h-px w-6 bg-linear-to-r from-transparent to-copper" />
      {children}
    </p>
  );
}

/** Eyebrow + title + optional intro, used by every home page section. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  center = false,
}: {
  id?: string;
  eyebrow: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  center?: boolean;
}) {
  return (
    <div data-reveal className={`flex flex-col gap-2 ${center ? "items-center text-center" : ""}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="font-display text-[28px] leading-[1.1] font-bold tracking-tight md:text-[42px]">
        {title}
      </h2>
      {intro && <p className="max-w-2xl text-[15px] leading-relaxed text-muted md:text-lg">{intro}</p>}
    </div>
  );
}

/** Material swatch used until real photos are added. */
export function Swatch({ material, className = "" }: { material: MaterialId; className?: string }) {
  return <div aria-hidden="true" className={`swatch-${material} ${className}`} />;
}

export const displayFont = "font-display";
