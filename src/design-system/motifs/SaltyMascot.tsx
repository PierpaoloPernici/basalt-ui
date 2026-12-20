import { cn } from "../utils/cn";

export type SaltyVariant =
  | "avatar"
  | "focus"
  | "hex"
  | "orbs"
  | "overcharge"
  | "rune"
  | "wave";

export interface SaltyArtwork {
  id: Exclude<SaltyVariant, "avatar">;
  name: string;
  src: string;
  file: string;
  description: string;
}

const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const saltyArtworks: SaltyArtwork[] = [
  {
    id: "focus",
    name: "Focus",
    src: asset("brand/salty-card-focus.webp"),
    file: "salty-card-focus.webp",
    description: "Concentrated volcanic precision theme for share & benchmark cards.",
  },
  {
    id: "hex",
    name: "Hex",
    src: asset("brand/salty-card-hex.webp"),
    file: "salty-card-hex.webp",
    description: "Hexagonal basalt column geometry echoing MoE expert routing.",
  },
  {
    id: "orbs",
    name: "Orbs",
    src: asset("brand/salty-card-orbs.webp"),
    file: "salty-card-orbs.webp",
    description: "Floating ember orbs framing Salty against dark slate.",
  },
  {
    id: "overcharge",
    name: "Overcharge",
    src: asset("brand/salty-card-overcharge.webp"),
    file: "salty-card-overcharge.webp",
    description: "Peak throughput visual treatment for high tok/s results.",
  },
  {
    id: "rune",
    name: "Rune",
    src: asset("brand/salty-card-rune.webp"),
    file: "salty-card-rune.webp",
    description: "Minimal engraved ember rune backdrop for quiet status cards.",
  },
  {
    id: "wave",
    name: "Wave",
    src: asset("brand/salty-card-wave.webp"),
    file: "salty-card-wave.webp",
    description: "Topographical wave contours echoing the hero terrain.",
  },
];

export interface BrandAssetItem {
  name: string;
  file: string;
  src: string;
  format: string;
  usage: string;
  previewBg: "dark" | "light" | "checker";
}

export const brandAssets: BrandAssetItem[] = [
  {
    name: "App Mark (Framed)",
    file: "mark.svg",
    src: asset("brand/mark.svg"),
    format: "SVG · 64×64",
    usage: "Console icon, rounded #0E1114 tile",
    previewBg: "checker",
  },
  {
    name: "Brand Mark (Bare)",
    file: "mark-bare.svg",
    src: asset("brand/mark-bare.svg"),
    format: "SVG · 64×64",
    usage: "Transparent lockups, nav headers",
    previewBg: "dark",
  },
  {
    name: "Adaptive Favicon",
    file: "favicon.svg",
    src: asset("favicon.svg"),
    format: "SVG · 64×64",
    usage: "Browser tab (light/dark aware)",
    previewBg: "light",
  },
  {
    name: "Apple Touch Icon",
    file: "apple-touch-icon.png",
    src: asset("apple-touch-icon.png"),
    format: "PNG · 180×180",
    usage: "iOS / macOS home screen bookmark",
    previewBg: "checker",
  },
  {
    name: "Contour Terrain",
    file: "contours.svg",
    src: asset("brand/contours.svg"),
    format: "SVG · 1600×900",
    usage: "Hero topographical contour artwork",
    previewBg: "dark",
  },
];

export interface SaltyMascotProps {
  variant?: SaltyVariant;
  size?: number;
  className?: string;
  alt?: string;
}

const variantSrc: Record<SaltyVariant, string> = {
  avatar: asset("brand/salty.png"),
  focus: asset("brand/salty-card-focus.webp"),
  hex: asset("brand/salty-card-hex.webp"),
  orbs: asset("brand/salty-card-orbs.webp"),
  overcharge: asset("brand/salty-card-overcharge.webp"),
  rune: asset("brand/salty-card-rune.webp"),
  wave: asset("brand/salty-card-wave.webp"),
};

/**
 * Official Salty mascot avatar and share card artwork from jesdga95/basalt.
 */
export function SaltyMascot({
  variant = "avatar",
  size,
  className,
  alt = "Salty, the Basalt mascot",
}: SaltyMascotProps) {
  const isAvatar = variant === "avatar";

  return (
    <img
      src={variantSrc[variant]}
      alt={alt}
      width={isAvatar ? size : undefined}
      height={isAvatar ? size : undefined}
      className={cn(
        "block select-none",
        isAvatar ? "object-contain" : "w-full h-auto object-cover",
        className
      )}
    />
  );
}
