import { ArrowRight, Cpu, Layers, Sparkles } from "lucide-react";
import {
  Badge,
  BasaltMark,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardEyebrow,
  CardHeader,
  CardTitle,
  ContourBackdrop,
  HexGridPattern,
  SaltyMascot,
} from "../../design-system";
import type { ShowcaseTab } from "../ShowcaseLayout";
import { CodeBlock } from "../components/CodeBlock";

export interface OverviewSectionProps {
  onNavigate: (tab: ShowcaseTab) => void;
}

const quickStartCode = `import { Button, Card, Badge, Table, BasaltMark } from "./design-system";

export function StatusCard() {
  return (
    <Card variant="panel" contours>
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BasaltMark size={28} />
          <span className="font-mono text-sm">sm_120 · CUDA 13</span>
        </div>
        <Badge variant="olivine" dot>Ready</Badge>
      </div>
    </Card>
  );
}`;

const principles = [
  {
    icon: Layers,
    eyebrow: "Surfaces",
    title: "Mineral hierarchy, zero clutter",
    description:
      "Five stepped dark slate grounds (#090B0D → #1E252B) separated by crisp 1px hairlines instead of heavy drop shadows.",
  },
  {
    icon: Sparkles,
    eyebrow: "Accent",
    title: "Ember precision",
    description:
      "High-contrast #FF7A3D ember is strictly reserved for primary actions, active states, contour crests, and live tok/s telemetry.",
  },
  {
    icon: Cpu,
    eyebrow: "Typography",
    title: "Geist Sans + Mono discipline",
    description:
      "Words sit in Geist Sans; figures, labels, quantizations, and tables lock into Geist Mono with tabular numerals.",
  },
];

export function OverviewSection({ onNavigate }: OverviewSectionProps) {
  return (
    <div className="flex flex-col gap-14">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line-strong)] bg-[var(--bg-site)] px-6 py-12 sm:px-10 sm:py-16">
        <ContourBackdrop className="absolute inset-0 w-full h-full object-cover" />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,#0e1114_0%,rgba(14,17,20,0.9)_45%,rgba(14,17,20,0.18)_100%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[660px] flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <BasaltMark size={40} />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
              Basalt Design System · v0.1
            </span>
          </div>

          <h1 className="m-0 font-bold text-[clamp(36px,5.6vw,64px)] leading-[1.02] tracking-[-0.045em] text-[var(--fg)]">
            Mineral surfaces,{" "}
            <em className="not-italic text-[var(--accent)]">ember</em>{" "}
            precision.
          </h1>

          <p className="m-0 text-[16px] sm:text-[18px] leading-[1.6] text-[var(--fg-2)] max-w-[34em]">
            The foundational React, TypeScript, and Tailwind CSS v4 component
            library for Basalt — faithfully extracted from{" "}
            <code className="px-1.5 py-0.5 rounded-[4px] bg-[var(--basalt-650)] border border-[var(--line-strong)] text-[13px] text-[var(--fg)]">
              basaltllm.com
            </code>{" "}
            and the live Web Console in{" "}
            <code className="px-1.5 py-0.5 rounded-[4px] bg-[var(--basalt-650)] border border-[var(--line-strong)] text-[13px] text-[var(--fg)]">
              jesdga95/basalt
            </code>
            .
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="size-4" />}
              onClick={() => onNavigate("components")}
            >
              Explore components
            </Button>
            <Button
              variant="neutral"
              size="lg"
              onClick={() => onNavigate("brand")}
            >
              Brand &amp; Salty
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => onNavigate("colors")}
            >
              View color tokens
            </Button>
          </div>
        </div>
      </section>

      {/* Design principles */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
            Design Language
          </span>
          <h2 className="m-0 text-[28px] sm:text-[32px] font-bold tracking-[-0.03em] leading-[1.1]">
            Built for high-density local inference UIs.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {principles.map(({ icon: Icon, eyebrow, title, description }) => (
            <Card key={title} variant="interactive">
              <CardHeader>
                <div className="flex items-center justify-between mb-1">
                  <CardEyebrow>{eyebrow}</CardEyebrow>
                  <Icon className="size-4 text-[var(--fg-3)]" aria-hidden="true" />
                </div>
                <CardTitle>{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Salty & Brand Kit teaser */}
      <section>
        <Card variant="panel" contours>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-6 sm:p-8">
            <div className="flex items-center gap-5">
              <div className="shrink-0 size-16 sm:size-20 rounded-[var(--radius-md)] bg-[rgba(9,11,13,0.75)] border border-[var(--line-strong)] grid place-items-center p-2">
                <SaltyMascot variant="avatar" size={64} className="w-full h-full" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
                  Brand Kit &amp; Mascot
                </span>
                <h2 className="m-0 text-[20px] sm:text-[22px] font-bold tracking-[-0.025em]">
                  Logo lockups, contours &amp; Salty
                </h2>
                <p className="m-0 text-[13.5px] text-[var(--fg-2)] max-w-[46ch]">
                  Download the official SVGs, favicons, transparent Salty avatar,
                  and all 6 share-card artworks.
                </p>
              </div>
            </div>
            <Button
              variant="neutral"
              rightIcon={<ArrowRight className="size-4" />}
              onClick={() => onNavigate("brand")}
            >
              Open Brand Kit
            </Button>
          </div>
        </Card>
      </section>

      {/* Live identity preview + code */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <Card variant="surface" className="h-full">
          <CardHeader>
            <CardEyebrow>Identity Preview</CardEyebrow>
            <CardTitle>MoE Column Routing & Telemetry</CardTitle>
            <CardDescription>
              Signature hexagonal grid paired with VRAM, Peer GPU, and System
              RAM semantic tiers.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="rounded-[var(--radius-sm)] bg-[var(--panel)] border border-[var(--line)] p-3">
              <HexGridPattern columns={11} rows={4} />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="ember" dot>
                Active
              </Badge>
              <Badge variant="vram" dot>
                VRAM
              </Badge>
              <Badge variant="peer" dot>
                Peer GPU
              </Badge>
              <Badge variant="cpu" dot>
                System RAM
              </Badge>
              <Badge variant="olivine" dot>
                Ready
              </Badge>
            </div>
          </CardContent>
        </Card>

        <CodeBlock code={quickStartCode} label="src/App.tsx" />
      </section>
    </div>
  );
}
