import Link from "next/link";
import { site } from "@/lib/site";
import { ArrowRightIcon } from "./icons";
import { Container } from "./ui";
import { Logo } from "./Logo";

const LINKS = [
  {
    title: "Shop",
    items: [
      { label: "Recent work", href: "/#work" },
      { label: "Materials", href: "/#materials" },
      { label: "Cart", href: "/cart" },
    ],
  },
  {
    title: "Info",
    items: [
      { label: "Terms & returns", href: "/terms" },
      { label: "Contact", href: `mailto:${site.contactEmail}` },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="relative mt-auto flex-none overflow-hidden bg-footer text-[#e9e4dd]">
      {/* Copper hairline and a soft glow along the top edge. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-copper/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 h-48 w-[70%] -translate-x-1/2 rounded-full bg-copper/10 blur-3xl"
      />

      <Container wide className="relative grid grid-cols-2 gap-x-6 gap-y-8 pt-12 pb-4 md:grid-cols-[1.4fr_1fr_1fr] md:gap-10 md:pt-16">
        <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
          <Logo markSize={32} className="text-2xl text-ink" />
          <p className="max-w-sm text-[15px] leading-relaxed text-muted">
            Custom laser engraving on wood and metal, made to order and shipped within {site.shipDays} days.
          </p>
          <Link
            href="/order/material"
            className="group mt-1 inline-flex w-fit items-center gap-2 rounded-full border border-copper/40 bg-copper/10 px-4 py-2.5 text-sm font-semibold text-copper-light transition hover:border-copper hover:bg-copper hover:text-ground"
          >
            Start your order
            <ArrowRightIcon size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {LINKS.map((group) => (
          <nav key={group.title} aria-label={group.title} className="flex flex-col">
            <p className="mb-1 text-xs font-semibold tracking-[0.18em] text-copper uppercase">{group.title}</p>
            {group.items.map((item) =>
              item.href.startsWith("mailto:") ? (
                <a key={item.label} href={item.href} className="flex min-h-11 w-fit items-center text-[15px] transition hover:text-copper">
                  {item.label}
                </a>
              ) : (
                <Link key={item.label} href={item.href} className="flex min-h-11 w-fit items-center text-[15px] transition hover:text-copper">
                  {item.label}
                </Link>
              ),
            )}
          </nav>
        ))}
      </Container>

      {/* Large, faint outlined wordmark, like a light engraving at the bottom of the page. */}
      <div aria-hidden="true" className="relative select-none">
        <p className="pt-4 pb-[0.14em] text-center font-display text-[17vw] leading-none font-bold tracking-tighter text-transparent [-webkit-text-stroke:1px_rgb(217_139_79/0.25)] md:text-[12vw] xl:text-[150px]">
          {site.name}
        </p>
      </div>

      <Container
        wide
        className="relative flex items-center justify-between gap-4 border-t border-white/[0.06] py-5 text-xs text-muted"
      >
        <span>
          © {site.year} {site.name}. All rights reserved.
        </span>
        <a href="#top" className="flex min-h-11 items-center gap-1.5 transition hover:text-copper">
          Back to top
          <ArrowRightIcon size={14} className="-rotate-90" />
        </a>
      </Container>
    </footer>
  );
}