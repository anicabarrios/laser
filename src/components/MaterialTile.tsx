"use client";

import { useRouter } from "next/navigation";
import { materialFromCents, formatUSD, type Material } from "@/lib/catalog";
import { useDraft } from "@/lib/store";
import { ArrowRightIcon, MotifIcon } from "./icons";
import { Swatch } from "./ui";

/** Home page shortcut: pick a material and jump straight to the product step. */
export function MaterialTile({ material }: { material: Material }) {
  const router = useRouter();
  const setMaterial = useDraft((s) => s.setMaterial);

  return (
    <button
      type="button"
      onClick={() => {
        setMaterial(material.id);
        router.push("/order/product");
      }}
      className="group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-surface/80 text-left transition duration-300 hover:-translate-y-1 hover:border-copper/50 hover:shadow-[0_24px_50px_-24px_rgb(217_139_79/0.55)]"
    >
      <div className="relative h-28 overflow-hidden md:h-52">
        <Swatch
          material={material.id}
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {/* A sample engraving on the material. */}
        <span
          style={{ color: material.engraveColor }}
          className="absolute top-1/2 left-1/2 size-14 -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 group-hover:rotate-6 md:size-24"
        >
          <MotifIcon id={material.id === "wood" ? "waves" : "diamond"} className="engraved size-full" />
        </span>
        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-surface/90 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>
      <div className="flex flex-1 items-end justify-between gap-2 p-3 md:p-5">
        <div className="flex min-w-0 flex-col gap-0.5 md:gap-1.5">
          <span className="font-display text-[17px] leading-tight font-bold md:text-2xl">{material.name}</span>
          <span className="hidden text-sm leading-snug text-muted md:block">{material.blurb}</span>
          <span className="text-[13px] font-medium text-copper md:mt-1 md:text-sm">
            From {formatUSD(materialFromCents(material.id))}
          </span>
        </div>
        <span className="flex size-9 flex-none items-center justify-center rounded-full border border-white/10 text-copper transition duration-300 group-hover:border-copper group-hover:bg-copper group-hover:text-ground md:size-11">
          <ArrowRightIcon size={18} />
        </span>
      </div>
    </button>
  );
}
