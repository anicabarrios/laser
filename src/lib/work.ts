// Examples shown in the home page carousel.
// To use real photos: put the files in /public/work and set `image`, e.g. "/work/board.webp".

import type { MaterialId } from "./ids";

export interface WorkExample {
  id: string;
  title: string;
  material: MaterialId;
  image?: string;
}

export const WORK: readonly WorkExample[] = [
  { id: "board", title: "Board · Wood", material: "wood" },
  { id: "keychain", title: "Keychain · Metal", material: "metal" },
  { id: "ornament", title: "Christmas ornament · Wood", material: "wood" },
  { id: "tag", title: "Tag · Metal", material: "metal" },
  { id: "coaster", title: "Coaster · Wood", material: "wood" },
];
