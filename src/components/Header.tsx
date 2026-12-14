import Link from "next/link";
import { BackIcon, CloseIcon } from "./icons";
import { CartLink } from "./CartLink";
import { Logo } from "./Logo";

const NAV = [
  { href: "/#work", label: "Work" },
  { href: "/#why", label: "Why Engravo" },
  { href: "/#how", label: "How it works" },
  { href: "/#materials", label: "Materials" },
] as const;

/** Glassy bar with a thin copper line under it. Stays on top while the page scrolls. */
export function HomeHeader() {
  return (
    <header className="sticky top-0 z-40 flex-none border-b border-white/[0.06] bg-ground/70 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-[60px] w-full max-w-6xl items-center justify-between pr-2 pl-5 md:h-[68px] md:px-8">
        <Link href="/" className="flex min-h-11 items-center">
          <Logo markSize={28} markClassName="md:size-8" className="text-xl text-ink md:text-2xl" />
        </Link>
        <nav aria-label="Sections" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:bg-white/[0.04] hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-4">
          <Link
            href="/order/material"
            className="btn-shine relative isolate hidden h-11 items-center overflow-hidden rounded-xl bg-linear-to-b from-[#e7a06a] to-[#c8763d] px-5 text-sm font-semibold text-ground shadow-[0_8px_24px_-10px_rgb(217_139_79/0.8),inset_0_1px_0_rgb(255_255_255/0.3)] transition hover:-translate-y-px md:flex"
          >
            Start your order
          </Link>
          <CartLink />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-linear-to-r from-transparent via-copper/50 to-transparent"
      />
    </header>
  );
}

/**
 * Header of the order wizard and the cart. The back arrow goes one step back;
 * the X always leaves to the home page (the draft and the cart stay saved in
 * the browser, so nothing is lost).
 */
export function WizardHeader({
  backHref,
  title = "New order",
  showCart = true,
}: {
  backHref: string;
  title?: string;
  showCart?: boolean;
}) {
  return (
    <header className="relative flex-none border-b border-white/[0.06] bg-surface/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center px-2 md:h-16 md:px-5">
        <div className="flex flex-1 items-center justify-start">
          <Link
            href={backHref}
            aria-label="Back"
            className="flex size-11 items-center justify-center rounded-full transition hover:bg-white/[0.05] hover:text-copper"
          >
            <BackIcon />
          </Link>
        </div>
        <span className="font-display text-[17px] font-bold md:text-lg">{title}</span>
        <div className="flex flex-1 items-center justify-end">
          {showCart && <CartLink />}
          <Link
            href="/"
            aria-label="Close and go to the home page"
            className="flex size-11 items-center justify-center rounded-full transition hover:bg-white/[0.05] hover:text-copper"
          >
            <CloseIcon />
          </Link>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-linear-to-r from-transparent via-copper/40 to-transparent"
      />
    </header>
  );
}
