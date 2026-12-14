import Link from "next/link";
import { site } from "@/lib/site";
import { Container } from "./ui";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative mt-auto flex-none overflow-hidden bg-footer text-[#e9e4dd]">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-copper/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 h-48 w-[70%] -translate-x-1/2 rounded-full bg-copper/10 blur-3xl"
      />

      <Container wide className="relative flex flex-col gap-5 pt-10 pb-6 md:flex-row md:items-start md:justify-between md:gap-8 md:pt-14">
        <div className="flex flex-col gap-2">
          <Logo markSize={30} className="text-xl text-ink" />
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            Custom laser engraving on wood and metal, made to order and shipped within {site.shipDays} days.
          </p>
        </div>
        <nav aria-label="Footer" className="flex gap-6 text-sm">
          <Link href="/order/material" className="flex min-h-11 items-center transition hover:text-copper">
            Start an order
          </Link>
          <Link href="/terms" className="flex min-h-11 items-center transition hover:text-copper">
            Terms &amp; returns
          </Link>
          <a href={`mailto:${site.contactEmail}`} className="flex min-h-11 items-center transition hover:text-copper">
            Contact
          </a>
        </nav>
      </Container>

      {/* Big outlined wordmark, cut off at the baseline like it was engraved into the bottom of the page. */}
      <div
        aria-hidden="true"
        className="relative h-[0.8em] overflow-hidden font-display text-[22vw] font-bold select-none md:text-[17vw] xl:text-[200px]"
      >
        <p className="text-center leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgb(217_139_79/0.3)]">
          {site.name}
        </p>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-footer to-transparent" />
      </div>

      <Container wide className="relative border-t border-white/[0.06] py-5">
        <span className="text-xs text-muted">
          © {site.year} {site.name}
        </span>
      </Container>
    </footer>
  );
}
