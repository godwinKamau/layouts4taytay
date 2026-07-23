import type { ComponentType } from "react";
import { DesignOne } from "./DesignOne";
import { DesignTwo } from "./DesignTwo";
import { DesignThree } from "./DesignThree";
import { DesignFour } from "./DesignFour";
import { DesignFive } from "./DesignFive";

export type DesignMeta = {
  number: 1 | 2 | 3 | 4 | 5;
  slug: string;
  name: string;
  tagline: string;
  accent: string;
  Component: ComponentType;
};

export const designRegistry: DesignMeta[] = [
  {
    number: 1,
    slug: "ivy-editorial",
    name: "The Ivy Editorial",
    tagline:
      "Classic prep-school magazine: serif headlines, ivory canvas, thin gold rules.",
    accent: "from-ivory via-ivory-dark to-[#e8dfc8]",
    Component: DesignOne,
  },
  {
    number: 2,
    slug: "modern-institution",
    name: "The Modern Institution",
    tagline:
      "Crisp sans-serif grids, navy-dominant, dashboard-style accountability cards.",
    accent: "from-navy via-navy-light to-[#243a6e]",
    Component: DesignTwo,
  },
  {
    number: 3,
    slug: "warm-cultural",
    name: "Warm & Culturally Relevant",
    tagline:
      "Humanistic and inviting — earth tones, forest green, rounded family-first warmth.",
    accent: "from-ivory via-[#f3e6d4] to-[#e8c9b0]",
    Component: DesignThree,
  },
  {
    number: 4,
    slug: "dark-prestige",
    name: "Dark Prestige",
    tagline:
      "Cinematic dark navy, gold-foil accents, luxury high-touch coaching drama.",
    accent: "from-[#070d1a] via-navy to-navy-light",
    Component: DesignFour,
  },
  {
    number: 5,
    slug: "data-driven",
    name: "The Data-Driven Coach",
    tagline:
      "Systems-forward typography, timeline steppers, progress-tracking visuals.",
    accent: "from-navy via-[#142848] to-laurel",
    Component: DesignFive,
  },
];

export function getDesign(number: number): DesignMeta | undefined {
  return designRegistry.find((d) => d.number === number);
}
