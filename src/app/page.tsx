import type { CSSProperties } from "react";
import {
  ArrowRightIcon,
  ClockIcon,
  EyeIcon,
  LayersIcon,
  LockIcon,
  MoveIcon,
  SparkIcon,
  UploadIcon,
} from "@/components/icons";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/Header";
import { LaserHero } from "@/components/LaserHero";
import { MaterialTile } from "@/components/MaterialTile";
import { Container, Eyebrow, PrimaryLink, SecondaryLink, SectionHeading } from "@/components/ui";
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

// The order flow in three steps (matches the wizard: material, design and placement, then checkout).
const STEPS = [
  {
    icon: LayersIcon,
    title: "Pick wood or metal",
    text: "Choose the material, then the product and its size.",
  },
  {
    icon: UploadIcon,
    title: "Add your design",
    text: "Upload a file, type your text or pick a motif, and place it exactly where you want it.",
  },
  {
    icon: SparkIcon,
    title: "I engrave and ship it",
    text: `Pay securely online. Your piece is made and shipped within ${site.shipDays} days.`,
  },
] as const;

const TRUST = [
  { icon: EyeIcon, text: "Preview before engraving" },
  { icon: LockIcon, text: "Secure card payment" },
  { icon: ClockIcon, text: `Ships in ${site.shipDays} days` },
] as const;

// Words in the moving strip under the hero.
const TICKER = ["Cutting boards", "Coasters", "Keychains", "Christmas ornaments", "Metal tags", "Wooden boxes", "Logos", "Gifts"];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function Home() {
  return (
    <>
      <HomeHeader />

      <main className="overflow-x-clip">
        {/* 1. Hero: promote the work first. */}
        <Container wide>
          <section className="grid items-center gap-8 pt-8 pb-6 md:gap-10 md:pt-16 md:pb-12 lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:pt-20">
            <div className="flex flex-col gap-4 md:items-center md:gap-5 md:text-center lg:items-start lg:text-left">
              <div className="rise" style={delay(0)}>
                <Eyebrow>{site.name} · Laser engraving</Eyebrow>
              </div>
              <h1
                className="rise font-display text-[40px] leading-[1.02] font-bold tracking-tight md:max-w-3xl md:text-6xl lg:text-[68px]"
                style={delay(90)}
              >
                Pieces worth keeping, <span className="text-copper-gradient">engraved</span> on wood and metal.
              </h1>
              <p className="rise text-base leading-relaxed text-muted md:max-w-xl md:text-lg" style={delay(180)}>
                Gifts, logos and one-of-a-kind keepsakes, laser engraved in my workshop and shipped to your door.
              </p>
              <div className="rise mt-1 flex flex-col gap-2.5 sm:flex-row md:mt-3" style={delay(270)}>
                <PrimaryLink href="/order/material" className="flex-none">
                  Start your order
                  <ArrowRightIcon size={20} />
                </PrimaryLink>
                <SecondaryLink href="#work">See my work</SecondaryLink>
              </div>
              <ul className="rise mt-2 flex flex-wrap gap-x-5 gap-y-2 md:justify-center lg:justify-start" style={delay(360)}>
                {TRUST.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-1.5 text-[13px] font-medium text-muted md:text-sm">
                    <Icon size={16} className="text-copper" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rise" style={delay(200)}>
              <LaserHero />
            </div>
          </section>
        </Container>

        {/* 2. Moving strip of what I engrave. */}
        <div className="marquee border-y border-white/[0.06] bg-surface/40 py-4 md:py-5" aria-label="Things I engrave">
          <div className="marquee-track flex w-max">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex flex-none items-center">
                {TICKER.map((word) => (
                  <li
                    key={word}
                    className="flex items-center gap-6 pr-6 font-display text-lg font-bold whitespace-nowrap text-ink/80 md:gap-8 md:pr-8 md:text-2xl"
                  >
                    {word}
                    <SparkIcon size={16} className="text-copper" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <Container wide>
          {/* 3. Recent work. */}
          <section id="work" aria-labelledby="work-title" className="scroll-mt-20 pt-12 md:pt-20">
            <div className="mb-5 md:mb-8">
              <SectionHeading id="work-title" eyebrow="Recent work" title="Fresh from the workshop" />
            </div>
            <div data-reveal>
              <WorkCarousel />
            </div>
          </section>

          {/* 4. Why Engravo. */}
          <section id="why" aria-labelledby="why-title" className="scroll-mt-20 pt-12 md:pt-20">
            <SectionHeading
              id="why-title"
              eyebrow={`Why ${site.name}`}
              title={`Why choose ${site.name}`}
              intro="Hands-on, made to order and made around your design."
            />
            <ul className="mt-6 grid gap-3 md:mt-10 md:grid-cols-2 md:gap-5">
              {WHY_ME.map(({ icon: Icon, title, text }, i) => (
                <li
                  key={title}
                  data-reveal
                  style={delay(i * 90)}
                  className="group relative flex gap-4 overflow-hidden rounded-2xl border border-white/[0.07] bg-surface/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-copper/40 md:gap-5 md:p-7"
                >
                  {/* Copper light that appears in the corner on hover. */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -left-20 size-56 rounded-full bg-copper/15 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100"
                  />
                  <span className="relative flex size-12 flex-none items-center justify-center rounded-xl bg-linear-to-br from-copper/30 to-tint text-copper-light ring-1 ring-copper/30 transition duration-300 group-hover:scale-110 group-hover:rotate-[-6deg]">
                    <Icon size={22} />
                  </span>
                  <div className="relative flex min-w-0 flex-col gap-1.5 md:pr-6">
                    <h3 className="font-display text-lg leading-snug font-bold md:text-xl">{title}</h3>
                    <p className="text-[15px] leading-relaxed text-muted">{text}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-5 hidden font-display text-sm font-bold text-white/10 transition group-hover:text-copper/50 md:block"
                  >
                    0{i + 1}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* 5. How it works. */}
          <section id="how" aria-labelledby="how-title" className="scroll-mt-20 pt-12 md:pt-20">
            <SectionHeading id="how-title" eyebrow="How it works" title="From your idea to your door" center />
            <ol className="relative mt-8 grid gap-6 md:mt-12 md:grid-cols-3 md:gap-6">
              {/* The line that joins the steps (down on phones, across on larger screens). */}
              <div
                aria-hidden="true"
                className="absolute top-7 bottom-7 left-7 w-px bg-linear-to-b from-copper/60 via-copper/30 to-transparent md:top-7 md:right-[16%] md:bottom-auto md:left-[16%] md:h-px md:w-auto md:bg-linear-to-r"
              />
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <li
                  key={title}
                  data-reveal
                  style={delay(i * 120)}
                  className="relative flex gap-4 md:flex-col md:items-center md:gap-4 md:text-center"
                >
                  <span className="relative flex size-14 flex-none items-center justify-center rounded-full border border-copper/40 bg-ground text-copper shadow-[0_0_0_6px_var(--color-ground),0_0_30px_-4px_rgb(217_139_79/0.5)]">
                    <Icon size={24} />
                    <span className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-copper font-display text-xs font-bold text-ground">
                      {i + 1}
                    </span>
                  </span>
                  <div className="flex flex-col gap-1 pt-1.5 md:max-w-xs">
                    <h3 className="font-display text-lg font-bold md:text-xl">{title}</h3>
                    <p className="text-[15px] leading-relaxed text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* 6. Materials: the first real shortcut into the order flow. */}
          <section id="materials" aria-labelledby="materials-title" className="scroll-mt-20 pt-12 md:pt-20">
            <SectionHeading
              id="materials-title"
              eyebrow="Materials"
              title="Wood or metal?"
              intro="Pick a material and I'll guide you through the rest."
            />
            <div className="mt-6 grid grid-cols-2 gap-3 md:mt-10 md:gap-5">
              {MATERIALS.map((m, i) => (
                <div key={m.id} data-reveal style={delay(i * 120)} className="flex">
                  <MaterialTile material={m} />
                </div>
              ))}
            </div>
          </section>

          {/* 7. Final call to action. */}
          <section
            data-reveal
            className="relative isolate mt-12 mb-12 overflow-hidden rounded-3xl border border-copper/25 bg-linear-to-br from-tint via-surface to-[#2a1d14] px-5 py-12 text-center md:mt-20 md:mb-20 md:px-10 md:py-20"
          >
            <div aria-hidden="true" className="bg-laser-grid absolute inset-0 -z-10" />
            <div
              aria-hidden="true"
              className="absolute -top-32 left-1/2 -z-10 size-80 -translate-x-1/2 rounded-full bg-copper/25 blur-3xl"
            />
            {/* A slow laser line passing over the panel. */}
            <div aria-hidden="true" className="laser-sweep absolute inset-x-0 -z-10 h-px">
              <div className="h-px bg-linear-to-r from-transparent via-copper-light/70 to-transparent shadow-[0_0_14px_2px_rgb(217_139_79/0.5)]" />
            </div>

            <div className="flex flex-col items-center gap-3 md:gap-4">
              <Eyebrow>Your turn</Eyebrow>
              <h2 className="font-display text-[30px] leading-[1.08] font-bold tracking-tight md:text-5xl">
                Have a design in mind?
              </h2>
              <p className="max-w-md text-[15px] leading-relaxed text-muted md:text-lg">
                Choose a material, upload your file and preview it before I start engraving.
              </p>
              <PrimaryLink href="/order/material" className="mt-2 w-full flex-none md:mt-4 md:w-auto">
                Start your order
                <ArrowRightIcon size={20} />
              </PrimaryLink>
            </div>
          </section>
        </Container>
      </main>

      <Footer />
    </>
  );
}
