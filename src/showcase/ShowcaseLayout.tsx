import type { ReactNode } from "react";
import { ExternalLink, Github } from "lucide-react";
import { BasaltLogo, BasaltMark, cn } from "../design-system";

export type ShowcaseTab =
  | "overview"
  | "brand"
  | "colors"
  | "typography"
  | "foundations"
  | "components";

export interface ShowcaseLayoutProps {
  activeTab: ShowcaseTab;
  onTabChange: (tab: ShowcaseTab) => void;
  children: ReactNode;
}

const navItems: Array<{ id: ShowcaseTab; label: string; count?: string }> = [
  { id: "overview", label: "Overview" },
  { id: "brand", label: "Brand" },
  { id: "colors", label: "Colors", count: "25" },
  { id: "typography", label: "Typography" },
  { id: "foundations", label: "Foundations" },
  { id: "components", label: "Components", count: "9" },
];

export function ShowcaseLayout({
  activeTab,
  onTabChange,
  children,
}: ShowcaseLayoutProps) {
  return (
    <div className="min-h-dvh flex flex-col bg-[var(--bg)] text-[var(--fg)]">
      <header className="sticky top-0 z-30 h-[60px] bg-[rgba(9,11,13,0.92)] backdrop-blur-[10px] border-b border-[var(--line-soft)]">
        <div className="w-full max-w-[1160px] h-full mx-auto px-[var(--gutter)] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onTabChange("overview")}
            className="inline-flex items-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2 rounded-[4px]"
          >
            <BasaltLogo size="md" badge="UI" />
          </button>

          <nav
            aria-label="Design system sections"
            className="hidden md:flex items-center gap-6 h-full"
          >
            {navItems.map((item) => {
              const isCurrent = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(
                    "relative h-full inline-flex items-center gap-1.5 text-[14px] font-medium cursor-pointer transition-colors whitespace-nowrap",
                    isCurrent
                      ? "text-[var(--fg)] after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[var(--accent)]"
                      : "text-[var(--fg-3)] hover:text-[var(--fg)]"
                  )}
                >
                  <span>{item.label}</span>
                  {item.count && (
                    <span
                      className={cn(
                        "font-mono text-[11px] tabular-nums",
                        isCurrent ? "text-[var(--accent)]" : "text-[var(--fg-3)]"
                      )}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 pl-4 border-l border-[var(--line)] shrink-0">
            <a
              href="https://basaltllm.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-[var(--radius-sm)] text-[13px] font-mono text-[var(--fg-3)] hover:text-[var(--accent)] hover:bg-[var(--panel)] transition-colors"
              title="basaltllm.com"
            >
              <span className="hidden sm:inline">basaltllm.com</span>
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://github.com/jesdga95/basalt"
              target="_blank"
              rel="noreferrer"
              aria-label="Basalt on GitHub"
              title="GitHub"
              className="grid place-items-center size-8 rounded-[var(--radius-sm)] text-[var(--fg-3)] hover:text-[var(--accent)] hover:bg-[var(--panel)] transition-colors"
            >
              <Github className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      {/* Mobile navigation strip */}
      <nav
        aria-label="Design system sections mobile"
        className="md:hidden border-b border-[var(--line)] bg-[var(--surface)] overflow-x-auto"
      >
        <div className="flex items-center gap-5 px-[var(--gutter)] min-w-max">
          {navItems.map((item) => {
            const isCurrent = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "py-3 text-[13.5px] font-medium border-b-2 -mb-px transition-colors cursor-pointer",
                  isCurrent
                    ? "text-[var(--fg)] border-[var(--accent)]"
                    : "text-[var(--fg-3)] border-transparent"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

      <main className="flex-1 w-full max-w-[1160px] mx-auto px-[var(--gutter)] py-10 md:py-14">
        {children}
      </main>

      <footer className="border-t border-[var(--line-soft)] bg-[#0a0c0f]">
        <div className="w-full max-w-[1160px] mx-auto px-[var(--gutter)] py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[12px] text-[var(--fg-3)]">
          <div className="flex items-center gap-2.5">
            <BasaltMark size={18} decorative />
            <span>basalt-ui · v0.1.0</span>
          </div>
          <span>
            Tokens &amp; assets grounded in{" "}
            <a
              href="https://basaltllm.com/"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--fg-2)] hover:text-[var(--accent)] transition-colors"
            >
              basaltllm.com
            </a>{" "}
            &amp;{" "}
            <a
              href="https://github.com/jesdga95/basalt"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--fg-2)] hover:text-[var(--accent)] transition-colors"
            >
              jesdga95/basalt
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
