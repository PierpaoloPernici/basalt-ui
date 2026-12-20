import {
  Card,
  CardContent,
  CardEyebrow,
  CardHeader,
  CardTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  typeScale,
} from "../../design-system";

export function TypographySection() {
  return (
    <div className="flex flex-col gap-14">
      <header className="flex flex-col gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
          Foundations · Typography
        </span>
        <h1 className="m-0 text-[clamp(30px,4vw,42px)] font-bold tracking-[-0.035em] leading-[1.08]">
          Geist Sans & Geist Mono
        </h1>
        <p className="m-0 text-[15px] text-[var(--fg-2)] max-w-[60ch]">
          Words sit in Geist Sans with tight display tracking; figures, section
          eyebrows, table headers, and code lock into Geist Mono with{" "}
          <code className="px-1.5 py-0.5 rounded-[4px] bg-[var(--basalt-650)] border border-[var(--line-strong)] text-[12.5px] text-[var(--fg)]">
            tabular-nums
          </code>
          .
        </p>
      </header>

      {/* Specimens */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card variant="panel">
          <CardHeader>
            <CardEyebrow>Primary Typeface</CardEyebrow>
            <CardTitle>Geist Variable</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="text-[48px] font-bold tracking-[-0.045em] leading-none text-[var(--fg)]">
              Aa Bb Gg 09
            </div>
            <p className="m-0 text-[14px] text-[var(--fg-2)] leading-relaxed">
              Used for headings, prose, navigation tabs, buttons, and UI labels.
              Tight negative tracking on titles (-0.03em to -0.045em).
            </p>
            <div className="font-mono text-[11px] text-[var(--fg-3)] border-t border-[var(--line)] pt-3">
              --font-sans · weights 100–900 · self-hosted variable woff2
            </div>
          </CardContent>
        </Card>

        <Card variant="panel">
          <CardHeader>
            <CardEyebrow>Telemetry & Code</CardEyebrow>
            <CardTitle>Geist Mono Variable</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="font-mono text-[44px] font-semibold tracking-[-0.04em] leading-none text-[var(--accent)] tabular-nums">
              184.6 tok/s
            </div>
            <p className="m-0 text-[14px] text-[var(--fg-2)] leading-relaxed">
              Used for throughput readouts, table headers, eyebrows, quant
              strings, and config keys. Capitals are reserved for section labels.
            </p>
            <div className="font-mono text-[11px] text-[var(--fg-3)] border-t border-[var(--line)] pt-3">
              --font-mono · tabular-nums · weights 100–900
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Tabular numerals comparison */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 border-b border-[var(--line)] pb-4">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
            Live Readout Discipline
          </span>
          <h2 className="m-0 text-[24px] font-bold tracking-[-0.025em]">
            Tabular Numerals
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] p-5">
            <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--fg-3)] mb-3">
              Proportional (avoid in metrics)
            </span>
            <div className="flex flex-col gap-1 text-[22px] font-medium text-[var(--fg-2)]">
              <span>111.1 tok/s</span>
              <span>488.9 tok/s</span>
              <span>200.4 tok/s</span>
            </div>
          </div>
          <div className="rounded-[var(--radius-md)] border border-[var(--accent-line)] bg-[var(--accent-bg)] p-5">
            <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent)] mb-3">
              Tabular Mono (Basalt standard)
            </span>
            <div className="flex flex-col gap-1 font-mono tabular-nums text-[22px] font-medium text-[var(--fg)]">
              <span>111.1 tok/s</span>
              <span>488.9 tok/s</span>
              <span>200.4 tok/s</span>
            </div>
          </div>
        </div>
      </section>

      {/* Scale Table */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 border-b border-[var(--line)] pb-4">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
            Scale
          </span>
          <h2 className="m-0 text-[24px] font-bold tracking-[-0.025em]">
            Type Hierarchy
          </h2>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Role</TableHead>
              <TableHead>Spec</TableHead>
              <TableHead>Specimen</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {typeScale.map((row) => (
              <TableRow key={row.name}>
                <TableCell className="whitespace-nowrap">
                  <div className="font-medium text-[var(--fg)]">{row.name}</div>
                  <div className="font-mono text-[11px] text-[var(--accent)]">
                    {row.token}
                  </div>
                </TableCell>
                <TableCell className="font-mono text-[12px] text-[var(--fg-3)] whitespace-nowrap">
                  {row.font} · {row.weight} · {row.size} / {row.lineHeight}
                </TableCell>
                <TableCell>
                  <div
                    className={
                      row.font === "Mono"
                        ? "font-mono tabular-nums text-[var(--fg)]"
                        : "font-sans text-[var(--fg)]"
                    }
                    style={{
                      fontSize:
                        row.name === "Hero Figure" ? "40px" : row.size,
                      lineHeight: row.lineHeight,
                      letterSpacing: row.tracking,
                      fontWeight: Number(row.weight),
                      textTransform:
                        row.name === "Eyebrow / Label" ? "uppercase" : undefined,
                      color:
                        row.name === "Hero Figure" || row.name === "Eyebrow / Label"
                          ? "var(--accent)"
                          : undefined,
                    }}
                  >
                    {row.sample}
                  </div>
                  <div className="text-[12px] text-[var(--fg-3)] mt-1">
                    {row.usage}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>
    </div>
  );
}
