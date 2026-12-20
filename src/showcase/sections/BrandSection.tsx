import { useState } from "react";
import { Download, Maximize2 } from "lucide-react";
import {
  Badge,
  BasaltLogo,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardEyebrow,
  CardHeader,
  CardTitle,
  Modal,
  SaltyMascot,
  brandAssets,
  cn,
  saltyArtworks,
  type SaltyArtwork,
} from "../../design-system";
import { CodeBlock } from "../components/CodeBlock";

const logoUsageCode = `import { BasaltLogo, BasaltMark, SaltyMascot } from "./design-system";

// Full horizontal lockup (mark + wordmark + optional badge/subtitle)
<BasaltLogo size="lg" badge="ENGINE" subtitle="Blackwell Local Inference" />

// Framed app tile mark (matches serve/web/mark.svg)
<BasaltMark size={48} framed />

// Official mascot avatar & share card
<SaltyMascot variant="avatar" size={96} />
<SaltyMascot variant="overcharge" />`;

interface ReferenceExample {
  id: string;
  title: string;
  badge: string;
  src: string;
  description: string;
}

const referenceExamples: ReferenceExample[] = [
  {
    id: "benchmark-contour",
    title: "Editorial Contour Benchmark",
    badge: "Benchmark",
    src: `${import.meta.env.BASE_URL}brand/examples/benchmark-contour.jpg`,
    description:
      "Asymmetric contour terrain backdrop with a single ember ridge, borderless mono metrics, and quiet hairline footer.",
  },
  {
    id: "announcement-minimal",
    title: "Minimal Announcement Slide",
    badge: "Teaser",
    src: `${import.meta.env.BASE_URL}brand/examples/announcement-minimal.jpg`,
    description:
      "Centered sentence-case Geist Bold headline, restrained ember subtitle, and soft blurred ambient mineral ground.",
  },
  {
    id: "share-card-salty",
    title: "Salty Mascot Share Card",
    badge: "Share Card",
    src: `${import.meta.env.BASE_URL}brand/examples/share-card-salty.jpg`,
    description:
      "Split data + Salty illustration layout with icon tiles, dotted hairlines, ember divider rule, and compact top-right badge.",
  },
];

export function BrandSection() {
  const [previewCard, setPreviewCard] = useState<SaltyArtwork | null>(null);

  return (
    <div className="flex flex-col gap-16">
      <header className="flex flex-col gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
          Identity · Brand Assets
        </span>
        <h1 className="m-0 text-[clamp(30px,4vw,42px)] font-bold tracking-[-0.035em] leading-[1.08]">
          Logo, Wordmark &amp; Salty
        </h1>
        <p className="m-0 text-[15px] text-[var(--fg-2)] max-w-[62ch]">
          Official marks, title lockups, favicons, topographical contours, and
          the <strong>Salty</strong> mascot sourced directly from{" "}
          <code className="px-1.5 py-0.5 rounded-[4px] bg-[var(--basalt-650)] border border-[var(--line-strong)] text-[12.5px] text-[var(--fg)]">
            basaltllm.com
          </code>{" "}
          and{" "}
          <code className="px-1.5 py-0.5 rounded-[4px] bg-[var(--basalt-650)] border border-[var(--line-strong)] text-[12.5px] text-[var(--fg)]">
            jesdga95/basalt/serve/web
          </code>
          .
        </p>
      </header>

      {/* Logo & Title Lockups */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-1 border-b border-[var(--line)] pb-4">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
            01 · Lockups
          </span>
          <h2 className="m-0 text-[24px] font-bold tracking-[-0.025em]">
            Logo &amp; Title Combinations
          </h2>
          <p className="m-0 text-[14px] text-[var(--fg-2)]">
            Use the bare lockup inside dark navigation headers and the framed
            tile mark for app icons, launchers, and square avatars.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Primary lockup */}
          <div className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--bg-site)] p-8 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--fg-3)]">
                Primary Lockup · XL
              </span>
              <Badge variant="ember" size="sm">
                #0E1114
              </Badge>
            </div>
            <div className="py-4">
              <BasaltLogo size="xl" subtitle="Blackwell Local Inference" />
            </div>
            <span className="font-mono text-[11px] text-[var(--fg-3)]">
              variant=&quot;lockup&quot; · Geist Bold (-0.035em)
            </span>
          </div>

          {/* Framed tile lockup */}
          <div className="rounded-[var(--radius-md)] border border-[var(--line-strong)] bg-[var(--panel)] p-8 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--fg-3)]">
                Framed Mark + Badge · LG
              </span>
              <Badge variant="neutral" size="sm">
                #151A1F
              </Badge>
            </div>
            <div className="py-4">
              <BasaltLogo
                size="lg"
                framed
                badge="ENGINE"
                subtitle="serve/web/mark.svg"
              />
            </div>
            <span className="font-mono text-[11px] text-[var(--fg-3)]">
              variant=&quot;lockup&quot; · framed
            </span>
          </div>
        </div>

        {/* Size & variant ladder */}
        <div className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] p-6 flex flex-col gap-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--fg-3)]">
            Scale &amp; Variants
          </span>
          <div className="flex flex-wrap items-end justify-between gap-8 pb-6 border-b border-[var(--line)]">
            {(["sm", "md", "lg", "xl"] as const).map((sz) => (
              <div key={sz} className="flex flex-col items-start gap-2.5">
                <BasaltLogo size={sz} />
                <span className="font-mono text-[11px] text-[var(--fg-3)]">
                  size=&quot;{sz}&quot;
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-8">
            <div className="flex flex-col gap-2">
              <BasaltLogo variant="wordmark" size="lg" />
              <span className="font-mono text-[11px] text-[var(--fg-3)]">
                variant=&quot;wordmark&quot;
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <BasaltLogo variant="mark" size="lg" />
              <span className="font-mono text-[11px] text-[var(--fg-3)]">
                variant=&quot;mark&quot;
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <BasaltLogo variant="mark" size="lg" framed />
              <span className="font-mono text-[11px] text-[var(--fg-3)]">
                variant=&quot;mark&quot; framed
              </span>
            </div>
          </div>
        </div>

        <CodeBlock code={logoUsageCode} label="BrandUsage.tsx" />
      </section>

      {/* Downloadable Brand Kit */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-1 border-b border-[var(--line)] pb-4">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
            02 · Files
          </span>
          <h2 className="m-0 text-[24px] font-bold tracking-[-0.025em]">
            Official Brand Kit
          </h2>
          <p className="m-0 text-[14px] text-[var(--fg-2)]">
            Original vector and raster files bundled in{" "}
            <code className="font-mono text-[12.5px] text-[var(--accent)]">public/</code>{" "}
            and ready for direct download.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {brandAssets.map((asset) => (
            <Card key={asset.file} variant="surface" className="overflow-hidden">
              <div
                className={cn(
                  "h-36 flex items-center justify-center p-5 border-b border-[var(--line)] overflow-hidden",
                  asset.previewBg === "dark" && "bg-[#090B0D]",
                  asset.previewBg === "light" && "bg-[#E9ECEE]",
                  asset.previewBg === "checker" &&
                    "bg-[radial-gradient(#28313A_1px,transparent_1px)] [background-size:12px_12px] bg-[#0C0F12]"
                )}
              >
                <img
                  src={asset.src}
                  alt={asset.name}
                  className={cn(
                    "block",
                    asset.file === "contours.svg"
                      ? "w-full h-full object-cover rounded-[4px]"
                      : "max-h-20 w-auto object-contain"
                  )}
                />
              </div>
              <CardContent className="p-4 flex flex-col gap-3">
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-semibold text-[var(--fg)] truncate">
                      {asset.name}
                    </span>
                    <span className="font-mono text-[10.5px] text-[var(--fg-3)] shrink-0">
                      {asset.format}
                    </span>
                  </div>
                  <code className="font-mono text-[11px] text-[var(--accent)]">
                    {asset.src}
                  </code>
                  <span className="text-[12px] text-[var(--fg-3)] pt-0.5">
                    {asset.usage}
                  </span>
                </div>
                <a
                  href={asset.src}
                  download={asset.file}
                  className="inline-flex items-center justify-center gap-1.5 h-8 px-3 rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--panel)] text-[12.5px] font-medium text-[var(--fg)] no-underline hover:border-[var(--accent-line)] hover:text-[var(--accent)] transition-colors"
                >
                  <Download className="size-3.5" aria-hidden="true" />
                  Download {asset.file}
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Mascot: Salty */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-1 border-b border-[var(--line)] pb-4">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
            03 · Mascot
          </span>
          <h2 className="m-0 text-[24px] font-bold tracking-[-0.025em]">
            Salty
          </h2>
          <p className="m-0 text-[14px] text-[var(--fg-2)] max-w-[60ch]">
            Official Basalt mascot and share-card illustration set from{" "}
            <code className="font-mono text-[12.5px] text-[var(--accent)]">
              serve/web/salty*
            </code>
            . Click any card below to inspect it full-size.
          </p>
        </div>

        {/* Featured Salty avatar */}
        <Card variant="panel" contours>
          <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-center gap-6 p-6 sm:p-8">
            <div className="flex items-center justify-center rounded-[var(--radius-md)] bg-[rgba(9,11,13,0.7)] border border-[var(--line-strong)] p-6">
              <SaltyMascot
                variant="avatar"
                size={140}
                className="w-32 h-32 md:w-36 md:h-36 drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
              />
            </div>
            <div className="flex flex-col gap-4">
              <CardHeader className="p-0">
                <CardEyebrow>Official Mascot · salty.png</CardEyebrow>
                <CardTitle className="text-[26px]">Meet Salty</CardTitle>
                <CardDescription className="max-w-[50ch]">
                  Used inside the Basalt Web Console, empty states, and shareable
                  benchmark cards. Pair Salty with dark mineral surfaces
                  (#090B0D–#151A1F) and restrained ember accents.
                </CardDescription>
              </CardHeader>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`${import.meta.env.BASE_URL}brand/salty.png`}
                  download="salty.png"
                  className="inline-flex items-center justify-center gap-2 h-[38px] px-4 rounded-[var(--radius-md)] bg-[var(--accent)] text-[var(--on-accent)] border border-[var(--accent)] text-[14px] font-medium no-underline hover:brightness-110 transition-[filter]"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Download HD (2000×2000)
                </a>
                <a
                  href={`${import.meta.env.BASE_URL}brand/salty-240.png`}
                  download="salty-240.png"
                  className="inline-flex items-center justify-center gap-2 h-[38px] px-4 rounded-[var(--radius-md)] bg-[var(--panel)] text-[var(--fg)] border border-[var(--line-strong)] text-[14px] font-medium no-underline hover:border-[var(--accent-line)] hover:text-[var(--accent)] transition-colors"
                >
                  <Download className="size-4" aria-hidden="true" />
                  UI Avatar (240×240)
                </a>
                <Badge variant="ember" dot>
                  PNG · 2000×2000
                </Badge>
                <Badge variant="neutral">RGBA Transparent</Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Salty Card Artworks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {saltyArtworks.map((art) => (
            <button
              key={art.id}
              type="button"
              onClick={() => setPreviewCard(art)}
              className="group text-left rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] overflow-hidden transition-colors hover:border-[var(--accent-line)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
            >
              <div className="relative aspect-[16/10] bg-[#090B0D] overflow-hidden border-b border-[var(--line)]">
                <SaltyMascot
                  variant={art.id}
                  alt={`Salty card — ${art.name}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-2.5 right-2.5 grid place-items-center size-7 rounded-[var(--radius-sm)] bg-[rgba(9,11,13,0.78)] border border-[var(--line-strong)] text-[var(--fg)] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="size-3.5" aria-hidden="true" />
                </span>
              </div>
              <div className="p-4 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14.5px] font-semibold text-[var(--fg)]">
                    Salty · {art.name}
                  </span>
                  <span className="font-mono text-[10.5px] text-[var(--accent)]">
                    WebP
                  </span>
                </div>
                <span className="text-[12.5px] text-[var(--fg-3)] leading-snug">
                  {art.description}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Full-resolution preview modal */}
        <Modal
          open={previewCard !== null}
          onClose={() => setPreviewCard(null)}
          size="lg"
          eyebrow="Salty Card"
          title={previewCard ? `Salty · ${previewCard.name}` : undefined}
          footer={
            previewCard ? (
              <>
                <Button variant="ghost" onClick={() => setPreviewCard(null)}>
                  Close
                </Button>
                <a
                  href={previewCard.src}
                  download={previewCard.file}
                  className="inline-flex items-center justify-center gap-2 h-[38px] px-4 rounded-[var(--radius-md)] bg-[var(--accent)] text-[var(--on-accent)] border border-[var(--accent)] text-[14px] font-medium no-underline hover:brightness-110 transition-[filter]"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Download {previewCard.file}
                </a>
              </>
            ) : undefined
          }
        >
          {previewCard && (
            <div className="flex flex-col gap-4">
              <div className="overflow-hidden rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[#090B0D]">
                <SaltyMascot
                  variant={previewCard.id}
                  alt={`Salty card — ${previewCard.name}`}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="m-0 text-[13.5px] text-[var(--fg-2)]">
                  {previewCard.description}
                </p>
                <code className="font-mono text-[11.5px] text-[var(--accent)]">
                  {previewCard.src}
                </code>
              </div>
            </div>
          )}
        </Modal>
      </section>

      {/* Approved Visual Archetypes */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--fg-3)]">
            Reference Compositions
          </span>
          <h3 className="m-0 text-[22px] font-semibold tracking-[-0.025em] text-[var(--fg)]">
            Approved Visual Examples
          </h3>
          <p className="m-0 text-[14px] text-[var(--fg-2)] max-w-[68ch]">
            Canonical graphic archetypes documented in{" "}
            <code className="font-mono text-[12.5px] text-[var(--accent)]">
              llms.txt
            </code>{" "}
            to guide generated benchmark cards, slides, and share artwork.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {referenceExamples.map((ex) => (
            <Card key={ex.id} variant="panel" className="overflow-hidden flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--bg)] border-b border-[var(--line)]">
                <img
                  src={ex.src}
                  alt={ex.title}
                  className="w-full h-full object-cover block"
                />
              </div>
              <CardContent className="p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14px] font-medium text-[var(--fg)]">
                    {ex.title}
                  </span>
                  <Badge variant="neutral" size="sm">
                    {ex.badge}
                  </Badge>
                </div>
                <p className="m-0 text-[12.5px] text-[var(--fg-3)] leading-snug">
                  {ex.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
