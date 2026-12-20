export interface ColorToken {
  name: string;
  token: string;
  hex: string;
  usage: string;
}

export const mineralColors: ColorToken[] = [
  { name: "Basalt 950", token: "--basalt-950", hex: "#090B0D", usage: "Console deep ground" },
  { name: "Basalt 900", token: "--basalt-900", hex: "#0C0F12", usage: "Console surface, inputs" },
  { name: "Basalt 850", token: "--basalt-850", hex: "#0E1114", usage: "Marketing site ground" },
  { name: "Basalt 800", token: "--basalt-800", hex: "#12161A", usage: "Popovers, dropdown menus" },
  { name: "Basalt 750", token: "--basalt-750", hex: "#151A1F", usage: "Panels, cards, modals" },
  { name: "Basalt 700", token: "--basalt-700", hex: "#1E252B", usage: "Raised controls, tooltips" },
  { name: "Basalt 650", token: "--basalt-650", hex: "#2A333C", usage: "Inline code chips" },
  { name: "Basalt 600", token: "--basalt-600", hex: "#28313A", usage: "Strong hairlines" },
  { name: "Basalt 500", token: "--basalt-500", hex: "#56616C", usage: "Muted mineral icons" },
  { name: "Basalt 400", token: "--basalt-400", hex: "#7E8993", usage: "Dimmest readable ink (5.3:1)" },
  { name: "Basalt 300", token: "--basalt-300", hex: "#9AA4AD", usage: "Secondary ink (nav, meta)" },
  { name: "Basalt 200", token: "--basalt-200", hex: "#A7B0B8", usage: "Lifted body copy" },
  { name: "Basalt 100", token: "--basalt-100", hex: "#E9ECEE", usage: "Primary foreground ink" },
];

export const emberColors: ColorToken[] = [
  { name: "Ember Glow", token: "--ember-glow", hex: "#FFC566", usage: "Contour crests & mark highlight" },
  { name: "Ember Hot", token: "--ember-hot", hex: "#FFB547", usage: "Heat gradient peak" },
  { name: "Accent", token: "--accent", hex: "#FF7A3D", usage: "Primary action, active tabs, tok/s" },
  { name: "Ember", token: "--ember", hex: "#F2662B", usage: "Brand mark mid-stop, thermal line" },
  { name: "Ember Deep", token: "--ember-deep", hex: "#B8401A", usage: "Deep thermal contour" },
];

export const semanticColors: ColorToken[] = [
  { name: "Olivine", token: "--olivine", hex: "#A3B84B", usage: "Online, ready, success" },
  { name: "Sulfur", token: "--sulfur", hex: "#E9C341", usage: "Warning, throttled, draft" },
  { name: "Garnet", token: "--garnet", hex: "#D93A5B", usage: "Error, destructive, invalid" },
  { name: "Glass", token: "--glass", hex: "#6E9CC9", usage: "Info, loading, prefill state" },
];

export const tierColors: ColorToken[] = [
  { name: "VRAM Tier", token: "--tier-vram", hex: "#C2CAD0", usage: "Primary GPU resident experts" },
  { name: "Peer GPU Tier", token: "--tier-peer", hex: "#9A86E0", usage: "Peer GPU offloaded experts" },
  { name: "System RAM Tier", token: "--tier-cpu", hex: "#5E6A75", usage: "CPU / host RAM experts" },
];

export const heatGradient =
  "linear-gradient(90deg, #2A333C 0%, #5A2A1E 30%, #B8401A 48%, #F2662B 64%, #FFB547 82%, #FFF1D6 100%)";

export interface TypeScaleToken {
  name: string;
  token: string;
  size: string;
  lineHeight: string;
  tracking: string;
  font: "Sans" | "Mono";
  weight: string;
  usage: string;
  sample: string;
}

export const typeScale: TypeScaleToken[] = [
  {
    name: "Hero Figure",
    token: "--fs-hero",
    size: "64px",
    lineHeight: "1.0",
    tracking: "-0.045em",
    font: "Mono",
    weight: "600",
    usage: "Primary throughput readouts & hero metrics",
    sample: "184.6",
  },
  {
    name: "Display Title",
    token: "h2",
    size: "36px",
    lineHeight: "1.08",
    tracking: "-0.035em",
    font: "Sans",
    weight: "700",
    usage: "Section headings",
    sample: "Sparse or dense, same engine.",
  },
  {
    name: "Secondary Figure",
    token: "--fs-fig",
    size: "24px",
    lineHeight: "1.15",
    tracking: "-0.03em",
    font: "Mono",
    weight: "600",
    usage: "Card metrics & model speed readouts",
    sample: "3,420 tok/s",
  },
  {
    name: "Body Large",
    token: "--fs-body",
    size: "16px",
    lineHeight: "1.6",
    tracking: "0",
    font: "Sans",
    weight: "400",
    usage: "Editorial prose & descriptions",
    sample: "Fast local inference optimized for NVIDIA Blackwell GPUs.",
  },
  {
    name: "UI Default",
    token: "--fs-ui",
    size: "14px",
    lineHeight: "1.5",
    tracking: "0",
    font: "Sans",
    weight: "500",
    usage: "Navigation, tabs, buttons, inputs",
    sample: "Start server · Load pack",
  },
  {
    name: "Body Compact",
    token: "--fs-body-sm",
    size: "13px",
    lineHeight: "1.5",
    tracking: "0",
    font: "Sans",
    weight: "400",
    usage: "Table cells, dense console rows",
    sample: "Qwen3.6 35B A3B · FP4",
  },
  {
    name: "Meta",
    token: "--fs-meta",
    size: "12px",
    lineHeight: "1.4",
    tracking: "0.02em",
    font: "Mono",
    weight: "400",
    usage: "Chart ticks, hints, secondary metadata",
    sample: "sm_120 · CUDA 13.0 · 24.4 GB VRAM",
  },
  {
    name: "Eyebrow / Label",
    token: "--fs-label",
    size: "11px",
    lineHeight: "1.2",
    tracking: "0.1em",
    font: "Mono",
    weight: "500",
    usage: "Uppercase section titles & table headers",
    sample: "MOE & DENSE ARCHITECTURE",
  },
];

export const spacingScale = [
  { token: "1", px: 4, usage: "Tight icon gaps, inline dot spacing" },
  { token: "2", px: 8, usage: "Compact padding, badge & button gaps" },
  { token: "3", px: 12, usage: "Input padding, toolbar spacing" },
  { token: "4", px: 16, usage: "Standard container padding" },
  { token: "5", px: 20, usage: "Header element spacing" },
  { token: "6", px: 24, usage: "Card inner padding, grid gutters" },
  { token: "8", px: 32, usage: "Sub-section rhythm" },
  { token: "10", px: 40, usage: "Console outer gutter (--gut)" },
  { token: "12", px: 48, usage: "Major section spacing" },
  { token: "16", px: 64, usage: "Hero / editorial breathing room" },
];

export const radiusScale = [
  { name: "XS", token: "--radius-xs", value: "4px", usage: "Inline focus ring, hex swatches" },
  { name: "SM", token: "--radius-sm", value: "6px", usage: "Inputs, dropdowns, tooltips, code" },
  { name: "MD", token: "--radius-md", value: "8px", usage: "Buttons, cards, terminal blocks" },
  { name: "LG", token: "--radius-lg", value: "10px", usage: "Modals, preview frames" },
  { name: "Full", token: "--radius-full", value: "9999px", usage: "Status dots, pill badges" },
];

export const elevationLayers = [
  { level: "00", name: "Ground", token: "--bg", hex: "#090B0D", border: "none", usage: "App canvas & viewport base" },
  { level: "01", name: "Surface", token: "--surface", hex: "#0C0F12", border: "#1A2026", usage: "Inputs, hairline cards, console wells" },
  { level: "02", name: "Elevated", token: "--surface-elevated", hex: "#12161A", border: "#28313A", usage: "Dropdown popovers & floating menus" },
  { level: "03", name: "Panel", token: "--panel", hex: "#151A1F", border: "#28313A", usage: "Cards, modals, benchmark dialogs" },
  { level: "04", name: "Raised", token: "--raised", hex: "#1E252B", border: "#28313A", usage: "Tooltips, active switches, scrollbars" },
];

export const tokens = {
  mineralColors,
  emberColors,
  semanticColors,
  tierColors,
  heatGradient,
  typeScale,
  spacingScale,
  radiusScale,
  elevationLayers,
} as const;
