import { useState } from "react";
import { Check, Copy } from "lucide-react";
import {
  emberColors,
  heatGradient,
  mineralColors,
  semanticColors,
  tierColors,
  type ColorToken,
} from "../../design-system";

function SwatchGrid({
  title,
  eyebrow,
  description,
  colors,
}: {
  title: string;
  eyebrow: string;
  description: string;
  colors: ColorToken[];
}) {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const copyHex = async (color: ColorToken) => {
    try {
      await navigator.clipboard.writeText(color.hex);
      setCopiedToken(color.token);
      window.setTimeout(() => setCopiedToken(null), 1400);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5 border-b border-[var(--line)] pb-4">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
          {eyebrow}
        </span>
        <h2 className="m-0 text-[24px] font-bold tracking-[-0.025em]">{title}</h2>
        <p className="m-0 text-[14px] text-[var(--fg-2)] max-w-[58ch]">
          {description}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {colors.map((color) => {
          const isCopied = copiedToken === color.token;
          return (
            <button
              key={color.token}
              type="button"
              onClick={() => copyHex(color)}
              className="group text-left rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] overflow-hidden transition-colors hover:border-[var(--accent-line)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
            >
              <div
                className="h-20 w-full border-b border-[var(--line)] relative"
                style={{ backgroundColor: color.hex }}
              >
                <span className="absolute top-2 right-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[4px] bg-[rgba(9,11,13,0.72)] font-mono text-[10px] text-[var(--fg)] opacity-0 group-hover:opacity-100 transition-opacity">
                  {isCopied ? (
                    <>
                      <Check className="size-3 text-[var(--olivine)]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-3" />
                      Hex
                    </>
                  )}
                </span>
              </div>
              <div className="p-3.5 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13.5px] font-semibold text-[var(--fg)] truncate">
                    {color.name}
                  </span>
                  <span className="font-mono text-[12px] text-[var(--fg-2)] tabular-nums shrink-0">
                    {color.hex}
                  </span>
                </div>
                <code className="font-mono text-[11px] text-[var(--accent)]">
                  {color.token}
                </code>
                <span className="text-[12px] text-[var(--fg-3)] leading-snug pt-0.5">
                  {color.usage}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function ColorsSection() {
  return (
    <div className="flex flex-col gap-14">
      <header className="flex flex-col gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
          Foundations · Colors
        </span>
        <h1 className="m-0 text-[clamp(30px,4vw,42px)] font-bold tracking-[-0.035em] leading-[1.08]">
          Mineral Palette & Thermal Accents
        </h1>
        <p className="m-0 text-[15px] text-[var(--fg-2)] max-w-[60ch]">
          Click any swatch to copy its hex value. All tokens are defined in{" "}
          <code className="px-1.5 py-0.5 rounded-[4px] bg-[var(--basalt-650)] border border-[var(--line-strong)] text-[12.5px] text-[var(--fg)]">
            src/design-system/tokens/tokens.css
          </code>{" "}
          and mapped directly into Tailwind v4.
        </p>
      </header>

      <SwatchGrid
        eyebrow="Neutrals"
        title="Basalt Mineral Scale"
        description="Cool volcanic slate grounds and crisp neutral inks calibrated for high readability in dark environments."
        colors={mineralColors}
      />

      <SwatchGrid
        eyebrow="Brand Accent"
        title="Ember & Volcanic Glow"
        description="Primary interactive accent and thermal contour highlights drawn from the glowing core of the Basalt mark."
        colors={emberColors}
      />

      <SwatchGrid
        eyebrow="Status"
        title="Mineral Semantics"
        description="Muted, geological status colors for server readiness, throttling, validation errors, and prefill states."
        colors={semanticColors}
      />

      <SwatchGrid
        eyebrow="Telemetry"
        title="Expert / Memory Tiers"
        description="Distinct palette for Mixture-of-Experts residency across VRAM, Peer GPU, and host System RAM."
        colors={tierColors}
      />

      {/* Heat gradient */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5 border-b border-[var(--line)] pb-4">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
            Gradient
          </span>
          <h2 className="m-0 text-[24px] font-bold tracking-[-0.025em]">
            Thermal Heat Ramp
          </h2>
          <p className="m-0 text-[14px] text-[var(--fg-2)]">
            Defined as <code className="font-mono text-[12.5px] text-[var(--accent)]">--heat</code>{" "}
            in <code>serve/web/app.css</code> for throughput heatmaps and contour intensity scales.
          </p>
        </div>

        <div className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] p-5 flex flex-col gap-3">
          <div
            className="h-12 w-full rounded-[var(--radius-sm)] border border-[var(--line-strong)]"
            style={{ background: heatGradient }}
          />
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--fg-3)] tabular-nums">
            <span>0% #2A333C</span>
            <span>30% #5A2A1E</span>
            <span>48% #B8401A</span>
            <span>64% #F2662B</span>
            <span>82% #FFB547</span>
            <span>100% #FFF1D6</span>
          </div>
        </div>
      </section>
    </div>
  );
}
