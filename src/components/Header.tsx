import Link from "next/link";
import { BackIcon, CloseIcon } from "./icons";
import { CartLink } from "./CartLink";
import { Logo } from "./Logo";

export function HomeHeader() {
  return (
    <header className="flex-none border-b border-line bg-surface">
      <div className="mx-auto flex h-[60px] w-full max-w-6xl items-center justify-between pr-2 pl-5 md:h-[68px] md:px-8">
        <Link href="/" className="flex min-h-11 items-center">
          <Logo markSize={28} markClassName="md:size-8" className="text-xl text-ink md:text-2xl" />
        </Link>
        <div className="flex items-center gap-2 md:gap-4">
          <Link
            href="/order/material"
            className="hidden h-11 items-center rounded-xl bg-copper px-5 text-sm font-semibold text-ground transition hover:brightness-105 md:flex"
          >
            Start your order
          </Link>
          <CartLink />
        </div>
      </div>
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
    <header className="flex-none border-b border-line bg-surface">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center px-2 md:h-16 md:px-5">
        <div className="flex flex-1 items-center justify-start">
          <Link href={backHref} aria-label="Back" className="flex size-11 items-center justify-center">
            <BackIcon />
          </Link>
        </div>
        <span className="font-display text-[17px] font-bold md:text-lg">{title}</span>
        <div className="flex flex-1 items-center justify-end">
          {showCart && <CartLink />}
          <Link href="/" aria-label="Close and go to the home page" className="flex size-11 items-center justify-center">
            <CloseIcon />
          </Link>
        </div>
      </div>
    </header>
  );
}