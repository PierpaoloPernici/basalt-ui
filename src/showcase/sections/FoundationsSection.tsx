import { useState } from "react";
import {
  BasaltMark,
  ContourBackdrop,
  HexGridPattern,
  Tabs,
  TabsList,
  TabsTrigger,
  elevationLayers,
  radiusScale,
  spacingScale,
} from "../../design-system";

export function FoundationsSection() {
  const [intensity, setIntensity] = useState<"subtle" | "default" | "vivid">("default");

  return (
    <div className="flex flex-col gap-14">
      <header className="flex flex-col gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
          Foundations · System & Motifs
        </span>
        <h1 className="m-0 text-[clamp(30px,4vw,42px)] font-bold tracking-[-0.035em] leading-[1.08]">
          Spacing, Radii, Elevation & Motifs
        </h1>
        <p className="m-0 text-[15px] text-[var(--fg-2)] max-w-[60ch]">
          Basalt avoids soft ambient shadows. Depth comes from stepped mineral
          surfaces and crisp 1px hairline borders, reinforced by geological SVG
          motifs.
        </p>
      </header>

      {/* Elevation Ladder */}
      <section className="flex flex-col gap-5">
        <div className="border-b border-[var(--line)] pb-4">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
            Depth
          </span>
          <h2 className="m-0 mt-1 text-[24px] font-bold tracking-[-0.025em]">
            Hairline Elevation Ladder
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {elevationLayers.map((layer) => (
            <div
              key={layer.level}
              className="rounded-[var(--radius-md)] p-4 flex flex-col justify-between gap-8"
              style={{
                backgroundColor: layer.hex,
                border:
                  layer.border === "none"
                    ? "1px dashed #28313A"
                    : `1px solid ${layer.border}`,
              }}
            >
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-[var(--accent)]">{layer.level}</span>
                <span className="text-[var(--fg-3)]">{layer.hex}</span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="text-[15px] font-semibold text-[var(--fg)]">
                  {layer.name}
                </div>
                <code className="font-mono text-[11px] text-[var(--fg-2)]">
                  {layer.token}
                </code>
                <span className="text-[12px] text-[var(--fg-3)] leading-snug pt-0.5">
                  {layer.usage}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Radii */}
      <section className="flex flex-col gap-5">
        <div className="border-b border-[var(--line)] pb-4">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
            Geometry
          </span>
          <h2 className="m-0 mt-1 text-[24px] font-bold tracking-[-0.025em]">
            Border Radii
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {radiusScale.map((rad) => (
            <div
              key={rad.name}
              className="flex flex-col gap-3 rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] p-4"
            >
              <div
                className="h-14 w-full bg-[var(--panel)] border border-[var(--accent-line)]"
                style={{ borderRadius: rad.value }}
              />
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center justify-between">
                  <span className="text-[13.5px] font-semibold">{rad.name}</span>
                  <span className="font-mono text-[12px] text-[var(--accent)]">
                    {rad.value}
                  </span>
                </div>
                <span className="text-[12px] text-[var(--fg-3)]">{rad.usage}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Spacing */}
      <section className="flex flex-col gap-5">
        <div className="border-b border-[var(--line)] pb-4">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
            Rhythm
          </span>
          <h2 className="m-0 mt-1 text-[24px] font-bold tracking-[-0.025em]">
            Spacing Scale
          </h2>
        </div>

        <div className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] divide-y divide-[var(--line)]">
          {spacingScale.map((step) => (
            <div
              key={step.token}
              className="grid grid-cols-[56px_64px_1fr] sm:grid-cols-[56px_64px_220px_1fr] items-center gap-4 px-4 py-3"
            >
              <span className="font-mono text-[12px] text-[var(--accent)]">
                {step.token}
              </span>
              <span className="font-mono text-[12px] text-[var(--fg-2)] tabular-nums">
                {step.px}px
              </span>
              <div className="flex items-center">
                <div
                  className="h-2.5 rounded-[2px] bg-[var(--accent)]"
                  style={{ width: `${step.px * 2}px`, maxWidth: "100%" }}
                />
              </div>
              <span className="hidden sm:block text-[13px] text-[var(--fg-3)]">
                {step.usage}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Motifs */}
      <section className="flex flex-col gap-6">
        <div className="border-b border-[var(--line)] pb-4">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
            Brand Assets
          </span>
          <h2 className="m-0 mt-1 text-[24px] font-bold tracking-[-0.025em]">
            Basalt Motifs
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Mark */}
          <div className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent)]">
                  BasaltMark
                </div>
                <div className="text-[16px] font-semibold mt-0.5">
                  7-Column Hexagonal Emblem
                </div>
              </div>
              <span className="font-mono text-[11px] text-[var(--fg-3)]">
                mark-bare.svg
              </span>
            </div>
            <div className="flex items-end justify-around py-6 rounded-[var(--radius-sm)] bg-[var(--bg)] border border-[var(--line)]">
              <div className="flex flex-col items-center gap-2">
                <BasaltMark size={24} />
                <span className="font-mono text-[11px] text-[var(--fg-3)]">24px</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <BasaltMark size={36} />
                <span className="font-mono text-[11px] text-[var(--fg-3)]">36px</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <BasaltMark size={56} />
                <span className="font-mono text-[11px] text-[var(--fg-3)]">56px</span>
              </div>
            </div>
          </div>

          {/* Hex Grid */}
          <div className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent)]">
                  HexGridPattern
                </div>
                <div className="text-[16px] font-semibold mt-0.5">
                  MoE Expert Routing Grid
                </div>
              </div>
              <span className="font-mono text-[11px] text-[var(--fg-3)]">
                SVG pattern
              </span>
            </div>
            <div className="p-3 rounded-[var(--radius-sm)] bg-[var(--bg)] border border-[var(--line)]">
              <HexGridPattern columns={11} rows={4} />
            </div>
            <div className="flex flex-wrap gap-4 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--fg-3)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-[2px] bg-[var(--accent)]" />
                Active Expert
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-[2px] bg-[#2C353E]" />
                VRAM
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-[2px] bg-[#44505B]" />
                Peer GPU
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-[2px] bg-[#1F262C] border border-[#28313A]" />
                System RAM
              </span>
            </div>
          </div>
        </div>

        {/* Contour backdrop interactive preview */}
        <div className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] p-6 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent)]">
                ContourBackdrop
              </div>
              <div className="text-[16px] font-semibold mt-0.5">
                Topographical Thermal Contours
              </div>
            </div>
            <Tabs
              variant="segmented"
              value={intensity}
              onValueChange={(v) => setIntensity(v as "subtle" | "default" | "vivid")}
              className="w-auto"
            >
              <TabsList>
                <TabsTrigger value="subtle">Subtle</TabsTrigger>
                <TabsTrigger value="default">Default</TabsTrigger>
                <TabsTrigger value="vivid">Vivid</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <div className="relative h-56 rounded-[var(--radius-sm)] overflow-hidden bg-[var(--bg-site)] border border-[var(--line-strong)]">
            <ContourBackdrop
              intensity={intensity}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative z-10 h-full flex items-end p-5">
              <span className="font-mono text-[12px] text-[var(--fg-2)] bg-[rgba(14,17,20,0.75)] px-2.5 py-1 rounded-[4px] border border-[var(--line)]">
                intensity=&quot;{intensity}&quot;
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
