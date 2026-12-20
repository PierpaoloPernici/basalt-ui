import { useState, type ReactNode } from "react";
import { ArrowRight, KeyRound, Play, Search, Terminal, Zap } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardEyebrow,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Modal,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tooltip,
  type SelectOption,
} from "../../design-system";
import { CodeBlock } from "../components/CodeBlock";

function ComponentShowcaseBlock({
  id,
  eyebrow,
  title,
  description,
  code,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  code: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="flex flex-col gap-5 scroll-mt-20">
      <div className="flex flex-col gap-1 border-b border-[var(--line)] pb-4">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
          {eyebrow}
        </span>
        <h2 className="m-0 text-[24px] font-bold tracking-[-0.025em]">{title}</h2>
        <p className="m-0 text-[14px] text-[var(--fg-2)] max-w-[60ch]">
          {description}
        </p>
      </div>
      <div className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--bg)] p-6">
        {children}
      </div>
      <CodeBlock code={code} label={`${title}.tsx`} />
    </section>
  );
}

const modelOptions: SelectOption[] = [
  {
    value: "qwen3.6-35b-a3b",
    label: "Qwen3.6 35B A3B",
    meta: "FP4",
    description: "MoE · 24.1 GB VRAM · Vision enabled",
  },
  {
    value: "qwen3.8-27b",
    label: "Qwen3.8 27B",
    meta: "FP8",
    description: "Dense · Single Blackwell GPU",
  },
  {
    value: "deepseek-v4.1-flash",
    label: "DeepSeek V4.1 Flash",
    meta: "FP4",
    description: "MoE · Peer GPU + Host RAM offload",
  },
  {
    value: "gemma-4-12b",
    label: "Gemma 4 12B",
    meta: "FP8",
    description: "Dense · High decode throughput",
  },
  {
    value: "legacy-model",
    label: "Legacy Pack (disabled)",
    meta: "INT4",
    description: "Incompatible with CUDA 13 runtime",
    disabled: true,
  },
];

const modelRows = [
  {
    name: "Qwen3.6 35B A3B",
    arch: "MoE",
    quant: "FP4",
    gpus: "1× 5090",
    decode: "184.6",
    prefill: "6,420",
    status: "Ready" as const,
  },
  {
    name: "DeepSeek V4.1 Flash",
    arch: "MoE",
    quant: "FP4",
    gpus: "1× 5090 + RAM",
    decode: "92.4",
    prefill: "3,890",
    status: "Offloaded" as const,
  },
  {
    name: "Qwen3.8 27B",
    arch: "Dense",
    quant: "FP8",
    gpus: "1× 5090",
    decode: "68.2",
    prefill: "4,120",
    status: "Ready" as const,
  },
  {
    name: "Gemma 4 12B",
    arch: "Dense",
    quant: "FP8",
    gpus: "1× 5080",
    decode: "118.9",
    prefill: "7,250",
    status: "Loading" as const,
  },
];

export function ComponentsSection() {
  const [selectedModel, setSelectedModel] = useState("qwen3.6-35b-a3b");
  const [apiKey, setApiKey] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="flex flex-col gap-16">
      <header className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
            Core Library · 9 Components
          </span>
          <h1 className="m-0 text-[clamp(30px,4vw,42px)] font-bold tracking-[-0.035em] leading-[1.08]">
            Components
          </h1>
          <p className="m-0 text-[15px] text-[var(--fg-2)] max-w-[60ch]">
            Interactive showcase of every core primitive in{" "}
            <code className="px-1.5 py-0.5 rounded-[4px] bg-[var(--basalt-650)] border border-[var(--line-strong)] text-[12.5px] text-[var(--fg)]">
              src/design-system/components
            </code>
            .
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[12px] uppercase tracking-[0.06em]">
          {[
            "button",
            "input",
            "select",
            "badge",
            "card",
            "tabs",
            "modal",
            "tooltip",
            "table",
          ].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="text-[var(--fg-3)] hover:text-[var(--accent)] transition-colors no-underline"
            >
              {item}
            </a>
          ))}
        </nav>
      </header>

      {/* Button */}
      <ComponentShowcaseBlock
        id="button"
        eyebrow="01 · Action"
        title="Button"
        description="Five semantic variants and three heights (32px, 38px, 46px) with loading spinner and icon slots."
        code={`<Button variant="primary" rightIcon={<ArrowRight className="size-4" />}>
  Quick start
</Button>
<Button variant="secondary">GitHub</Button>
<Button variant="neutral">Inspect config</Button>
<Button variant="ghost">Cancel</Button>
<Button variant="danger">Unload model</Button>
<Button loading>Starting server</Button>`}
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" rightIcon={<ArrowRight className="size-4" />}>
              Quick start
            </Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="neutral">Neutral</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Unload model</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--line)]">
            <Button size="sm" leftIcon={<Play className="size-3.5" />}>
              Small (32px)
            </Button>
            <Button size="md" leftIcon={<Zap className="size-4" />}>
              Medium (38px)
            </Button>
            <Button size="lg">Large (46px)</Button>
            <Button variant="neutral" loading>
              Loading
            </Button>
            <Button variant="secondary" disabled>
              Disabled
            </Button>
          </div>
        </div>
      </ComponentShowcaseBlock>

      {/* Input */}
      <ComponentShowcaseBlock
        id="input"
        eyebrow="02 · Form"
        title="Input"
        description="Dark mineral input matching the Basalt lock screen and config panels, with mono mode, icon slots, hints, and garnet errors."
        code={`<Input
  label="API Key"
  mono
  placeholder="bslt_live_..."
  leftSlot={<KeyRound className="size-4" />}
  hint="Compatible with OpenAI and Anthropic clients."
/>`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Input
            label="Search models"
            placeholder="Filter packs (e.g. Qwen3.6, Gemma)"
            leftSlot={<Search className="size-4" />}
          />
          <Input
            label="API Key (mono)"
            mono
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="bslt_live_9f8a..."
            leftSlot={<KeyRound className="size-4" />}
            hint="Used to authenticate /v1/chat/completions."
          />
          <Input
            label="Host port"
            mono
            defaultValue="8080"
            leftSlot={<Terminal className="size-4" />}
          />
          <Input
            label="Max context length"
            mono
            defaultValue="999999"
            error="Exceeds available VRAM headroom on sm_120 (max 262144)."
          />
        </div>
      </ComponentShowcaseBlock>

      {/* Select */}
      <ComponentShowcaseBlock
        id="select"
        eyebrow="03 · Form"
        title="Select"
        description="Keyboard-accessible dropdown inspired by Basalt's topbar model switcher (.top .dd & .pp)."
        code={`<Select
  label="Active Model Pack"
  options={modelOptions}
  value={selectedModel}
  onChange={setSelectedModel}
/>`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Select
            label="Active Model Pack"
            options={modelOptions}
            value={selectedModel}
            onChange={setSelectedModel}
            hint={`Selected pack ID: ${selectedModel}`}
          />
          <Select
            label="Disabled Select"
            disabled
            defaultValue="qwen3.8-27b"
            options={modelOptions}
            hint="Model switching is locked while prefill runs."
          />
        </div>
      </ComponentShowcaseBlock>

      {/* Badge */}
      <ComponentShowcaseBlock
        id="badge"
        eyebrow="04 · Status"
        title="Badge"
        description="Status indicators grounded in Basalt's geological palette and Mixture-of-Experts memory tiers."
        code={`<Badge variant="ember" dot>Decoding</Badge>
<Badge variant="olivine" dot>Ready</Badge>
<Badge variant="sulfur" dot>Throttled</Badge>
<Badge variant="garnet" dot>Error</Badge>
<Badge variant="vram">VRAM</Badge>
<Badge variant="peer">Peer GPU</Badge>
<Badge variant="cpu">System RAM</Badge>`}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="neutral">Neutral</Badge>
            <Badge variant="ember" dot>
              Decoding
            </Badge>
            <Badge variant="olivine" dot>
              Ready
            </Badge>
            <Badge variant="sulfur" dot>
              Throttled
            </Badge>
            <Badge variant="garnet" dot>
              Error
            </Badge>
            <Badge variant="glass" dot>
              Prefill
            </Badge>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-[var(--line)]">
            <Badge variant="vram" dot size="sm">
              VRAM · 21.4 GB
            </Badge>
            <Badge variant="peer" dot size="sm">
              Peer GPU · 8.2 GB
            </Badge>
            <Badge variant="cpu" dot size="sm">
              System RAM · 14.0 GB
            </Badge>
          </div>
        </div>
      </ComponentShowcaseBlock>

      {/* Card */}
      <ComponentShowcaseBlock
        id="card"
        eyebrow="05 · Container"
        title="Card"
        description="Compound card container with surface, panel, and interactive hairline hover variants plus optional contour backdrop."
        code={`<Card variant="panel" contours>
  <CardHeader>
    <CardEyebrow>Throughput</CardEyebrow>
    <CardTitle>184.6 tok/s</CardTitle>
  </CardHeader>
  <CardContent>
    <CardDescription>Sustained FP4 decode on RTX 5090.</CardDescription>
  </CardContent>
</Card>`}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card variant="surface">
            <CardHeader>
              <CardEyebrow>Surface</CardEyebrow>
              <CardTitle>Console Well</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Uses <code className="font-mono text-[12px]">--surface</code> (#0C0F12) for
                recessed secondary containers.
              </CardDescription>
            </CardContent>
          </Card>

          <Card variant="panel" contours>
            <CardHeader>
              <CardEyebrow>Panel + Contours</CardEyebrow>
              <CardTitle className="font-mono tabular-nums text-[26px] text-[var(--accent)]">
                184.6 tok/s
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Sustained decode speed with optional topographical contour backdrop.
              </CardDescription>
            </CardContent>
          </Card>

          <Card variant="interactive">
            <CardHeader>
              <CardEyebrow>Interactive</CardEyebrow>
              <CardTitle>Qwen3.6 35B A3B</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Border highlights to ember hairline on pointer hover.
              </CardDescription>
            </CardContent>
            <CardFooter>
              <span className="font-mono text-[11px] text-[var(--fg-3)]">FP4 · MoE</span>
              <Badge variant="olivine" size="sm" dot>
                Online
              </Badge>
            </CardFooter>
          </Card>
        </div>
      </ComponentShowcaseBlock>

      {/* Tabs */}
      <ComponentShowcaseBlock
        id="tabs"
        eyebrow="06 · Navigation"
        title="Tabs"
        description="Underline tabs matching .mtabs on basaltllm.com, plus a compact segmented variant. Supports ArrowLeft / ArrowRight keyboard navigation."
        code={`<Tabs defaultValue="console" variant="underline">
  <TabsList>
    <TabsTrigger value="console">Console</TabsTrigger>
    <TabsTrigger value="requests" count={128}>Requests</TabsTrigger>
    <TabsTrigger value="bench">Bench</TabsTrigger>
  </TabsList>
  <TabsContent value="console">Live engine telemetry.</TabsContent>
</Tabs>`}
      >
        <div className="flex flex-col gap-8">
          <Tabs defaultValue="console" variant="underline">
            <TabsList>
              <TabsTrigger value="console">Console</TabsTrigger>
              <TabsTrigger value="requests" count={128}>
                Requests
              </TabsTrigger>
              <TabsTrigger value="bench">Bench</TabsTrigger>
            </TabsList>
            <TabsContent value="console" className="text-[14px] text-[var(--fg-2)]">
              Real-time decode and prefill throughput across active Blackwell slots.
            </TabsContent>
            <TabsContent value="requests" className="text-[14px] text-[var(--fg-2)]">
              128 completed OpenAI &amp; Anthropic API requests in the current session.
            </TabsContent>
            <TabsContent value="bench" className="text-[14px] text-[var(--fg-2)]">
              Seven-engine comparison metrics with identical prompt fixtures.
            </TabsContent>
          </Tabs>

          <div className="pt-4 border-t border-[var(--line)]">
            <Tabs defaultValue="all" variant="segmented">
              <TabsList>
                <TabsTrigger value="all">All models</TabsTrigger>
                <TabsTrigger value="moe">MoE</TabsTrigger>
                <TabsTrigger value="dense">Dense</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </ComponentShowcaseBlock>

      {/* Modal */}
      <ComponentShowcaseBlock
        id="modal"
        eyebrow="07 · Overlay"
        title="Modal"
        description="Portal dialog styled after Basalt's dialog.demo replay modal with Escape closing, backdrop blur, and hairline header/footer."
        code={`<Modal
  open={open}
  onClose={() => setOpen(false)}
  eyebrow="Benchmark"
  title="Qwen3.6 35B A3B · RTX 5090"
  footer={<Button onClick={() => setOpen(false)}>Close</Button>}
>
  ...
</Modal>`}
      >
        <div className="flex items-center gap-3">
          <Button variant="primary" onClick={() => setModalOpen(true)}>
            Open benchmark modal
          </Button>
          <span className="text-[13px] text-[var(--fg-3)]">
            Press <code className="font-mono text-[12px]">Esc</code> or click the backdrop to close.
          </span>
        </div>

        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          eyebrow="Benchmark"
          title="Qwen3.6 35B A3B · RTX 5090"
          footer={
            <>
              <Button variant="ghost" onClick={() => setModalOpen(false)}>
                Close
              </Button>
              <Button variant="primary" onClick={() => setModalOpen(false)}>
                Done
              </Button>
            </>
          }
        >
          <div className="flex flex-col gap-4">
            <p className="m-0">
              Sample replay metadata rendered inside the Basalt dialog container.
              Active weights fit in VRAM with zero host RAM spill.
            </p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Decode", value: "184.6", unit: "tok/s" },
                { label: "Prefill", value: "6,420", unit: "tok/s" },
                { label: "Draft Accept", value: "81.4", unit: "%" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] p-3.5"
                >
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--fg-3)]">
                    {stat.label}
                  </div>
                  <div className="font-mono text-[22px] font-semibold text-[var(--accent)] tabular-nums mt-1">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[11px] text-[var(--fg-3)]">
                    {stat.unit}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Modal>
      </ComponentShowcaseBlock>

      {/* Tooltip */}
      <ComponentShowcaseBlock
        id="tooltip"
        eyebrow="08 · Feedback"
        title="Tooltip"
        description="Raised mineral tooltip (#1E252B) triggered on hover and keyboard focus."
        code={`<Tooltip content="Compute capability 12.0 (CUDA 13)" placement="top">
  <Button variant="neutral">Top</Button>
</Tooltip>`}
      >
        <div className="flex flex-wrap items-center gap-4">
          <Tooltip content="Top placement tooltip" placement="top">
            <Button variant="neutral">Top</Button>
          </Tooltip>
          <Tooltip content="Bottom placement tooltip" placement="bottom">
            <Button variant="neutral">Bottom</Button>
          </Tooltip>
          <Tooltip content="Left placement tooltip" placement="left">
            <Button variant="neutral">Left</Button>
          </Tooltip>
          <Tooltip content="Right placement tooltip" placement="right">
            <Button variant="neutral">Right</Button>
          </Tooltip>
        </div>
      </ComponentShowcaseBlock>

      {/* Table */}
      <ComponentShowcaseBlock
        id="table"
        eyebrow="09 · Data"
        title="Table"
        description="Hairline-only table matching basaltllm.com: no outer box, no vertical borders, uppercase mono headers, and right-aligned tabular numbers."
        code={`<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Model</TableHead>
      <TableHead numeric accent>Decode (tok/s)</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Qwen3.6 35B A3B</TableCell>
      <TableCell numeric accent>184.6</TableCell>
    </TableRow>
  </TableBody>
</Table>`}
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Model</TableHead>
              <TableHead>Arch</TableHead>
              <TableHead>Quant</TableHead>
              <TableHead>Placement</TableHead>
              <TableHead>Status</TableHead>
              <TableHead numeric>Prefill</TableHead>
              <TableHead numeric accent>
                Decode (tok/s)
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {modelRows.map((row) => (
              <TableRow key={row.name}>
                <TableCell className="font-semibold text-[var(--fg)]">
                  {row.name}
                </TableCell>
                <TableCell>{row.arch}</TableCell>
                <TableCell className="font-mono text-[12.5px]">{row.quant}</TableCell>
                <TableCell className="font-mono text-[12.5px]">{row.gpus}</TableCell>
                <TableCell>
                  <Badge
                    size="sm"
                    dot
                    variant={
                      row.status === "Ready"
                        ? "olivine"
                        : row.status === "Offloaded"
                        ? "peer"
                        : "glass"
                    }
                  >
                    {row.status}
                  </Badge>
                </TableCell>
                <TableCell numeric>{row.prefill}</TableCell>
                <TableCell numeric accent>
                  {row.decode}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ComponentShowcaseBlock>
    </div>
  );
}
