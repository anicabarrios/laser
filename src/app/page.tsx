import {
  ArrowRightIcon,
  ClockIcon,
  EyeIcon,
  LayersIcon,
  LockIcon,
  MoveIcon,
  SparkIcon,
} from "@/components/icons";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/Header";
import { MaterialTile } from "@/components/MaterialTile";
import { Container, PrimaryLink } from "@/components/ui";
import { WorkCarousel } from "@/components/WorkCarousel";
import { MATERIALS } from "@/lib/catalog";
import { site } from "@/lib/site";

// "Why Engravo" cards. Edit the wording so every line is true for your workshop.
const WHY_ME = [
  {
    icon: SparkIcon,
    title: "Made by me, start to finish",
    text: "Every piece is engraved in my own workshop. No factory and no hand-offs, and I check each one before it ships.",
  },
  {
    icon: EyeIcon,
    title: "You see it before I engrave it",
    text: "Place your design on the real product and see an exact preview. Nothing is engraved until it looks right to you.",
  },
  {
    icon: MoveIcon,
    title: "Your design, not a template",
    text: "Upload your logo or artwork, type your own text or pick a motif. I engrave what you send, exactly where you put it.",
  },
  {
    icon: LayersIcon,
    title: "Wood and metal, done properly",
    text: "I focus on two materials, so I know how each one engraves, from warm wood grain to crisp, precise metal.",
  },
] as const;

const TRUST = [
  { icon: EyeIcon, text: "Design preview before engraving" },
  { icon: LockIcon, text: "Secure card payment" },
  { icon: ClockIcon, text: `Made and shipped within ${site.shipDays} days` },
] as const;

export default function Home() {
  return (
    <>
      <HomeHeader />

      <Container wide>
        {/* 1. Hero: promote the work first. Ordering is only a quiet link here. */}
        <section className="flex flex-col gap-3.5 pt-5 pb-1 md:items-center md:gap-5 md:pt-14 md:pb-8 md:text-center">
          <p className="text-[13px] font-semibold tracking-[0.14em] text-copper uppercase md:text-sm">
            {site.name} · Laser engraving
          </p>
          <h1 className="font-display text-[34px] leading-[1.08] font-bold tracking-tight md:max-w-3xl md:text-5xl md:leading-[1.05] lg:text-6xl lg:leading-[1.04]">
            Pieces worth keeping, engraved on wood and metal.
          </h1>
          <p className="text-base leading-normal text-muted md:max-w-xl md:text-lg">
            Gifts, logos and one-of-a-kind keepsakes, laser engraved in my workshop and shipped to your door.
          </p>
          <PrimaryLink href="/order/material" className="mt-1 w-full flex-none md:mt-3 md:w-auto">
            Start your order
            <ArrowRightIcon size={20} />
          </PrimaryLink>
        </section>

        {/* 2. Recent work. */}
        <section id="work" aria-labelledby="work-title" className="scroll-mt-4">
          <h2 id="work-title" className="sr-only">
            Recent work
          </h2>
          <WorkCarousel />
        </section>

        {/* 3. Why Engravo. */}
        <section aria-labelledby="why-title" className="pt-8 md:pt-16">
          <p className="mb-1.5 text-[13px] font-semibold tracking-[0.14em] text-copper uppercase md:text-sm">
            Why {site.name}
          </p>
          <h2 id="why-title" className="font-display text-2xl leading-tight font-bold tracking-tight md:text-4xl">
            Why choose {site.name}
          </h2>
          <p className="mt-2 text-[15px] leading-snug text-muted md:max-w-2xl md:text-lg">
            Hands-on, made to order and made around your design.
          </p>
          <ul className="mt-4 grid gap-3 md:mt-8 md:grid-cols-2 md:gap-5">
            {WHY_ME.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3.5 rounded-2xl border border-line bg-surface p-4 md:gap-4 md:p-6">
                <span className="flex size-11 flex-none items-center justify-center rounded-full bg-tint text-copper">
                  <Icon size={22} />
                </span>
                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="font-display text-lg font-bold md:text-xl">{title}</h3>
                  <p className="text-[15px] leading-snug text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Materials: the first real shortcut into the order flow. */}
        <section aria-labelledby="materials-title" className="pt-9 md:pt-16">
          <h2 id="materials-title" className="font-display text-2xl leading-tight font-bold tracking-tight md:text-4xl">
            Wood or metal?
          </h2>
          <p className="mt-2 mb-4 text-[15px] leading-snug text-muted md:mb-6 md:text-lg">
            Pick a material and I&apos;ll guide you through the rest.
          </p>
          <div className="grid grid-cols-2 gap-2.5 md:gap-5">
            {MATERIALS.map((m) => (
              <MaterialTile key={m.id} material={m} />
            ))}
          </div>
        </section>

        {/* 5. Reassurance, then the final call to action. */}
        <section className="mt-8 rounded-2xl border border-line bg-surface px-4 py-1.5 md:mt-14 md:px-8 md:py-3">
          <ul className="md:grid md:grid-cols-3 md:gap-8">
            {TRUST.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 border-b border-soft py-3.5 last:border-b-0 md:border-b-0 md:py-5">
                <span className="flex size-10 flex-none items-center justify-center rounded-full bg-tint text-copper">
                  <Icon size={22} />
                </span>
                <span className="text-[15px] leading-snug font-medium">{text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-4 mb-8 flex flex-col items-center gap-3 rounded-2xl bg-tint px-5 py-8 text-center md:mt-6 md:mb-14 md:gap-4 md:py-12">
          <h2 className="font-display text-2xl leading-tight font-bold tracking-tight md:text-4xl">Have a design in mind?</h2>
          <p className="max-w-md text-[15px] leading-snug text-muted md:text-base">
            Choose a material, upload your file and preview it before I start engraving.
          </p>
          <PrimaryLink href="/order/material" className="w-full flex-none md:mt-2 md:w-auto">
            Start your order
            <ArrowRightIcon size={20} />
          </PrimaryLink>
        </section>
      </Container>

      <Footer />
    </>
  );
}