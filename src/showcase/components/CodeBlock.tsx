import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "../../design-system";

export interface CodeBlockProps {
  code: string;
  label?: string;
  className?: string;
}

/**
 * Terminal-style code snippet inspired by .term on basaltllm.com.
 */
export function CodeBlock({ code, label, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div
      className={cn(
        "rounded-[var(--radius-sm)] bg-[var(--bg-site)] border border-[var(--line-strong)] overflow-hidden",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-2 border-b border-[var(--line)] bg-[var(--surface)]">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--fg-3)]">
          {label ?? "snippet"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--fg-3)] hover:text-[var(--accent)] transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-[var(--olivine)]" aria-hidden="true" />
              <span className="text-[var(--olivine)]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="m-0 px-4 py-3.5 overflow-x-auto font-mono text-[13px] leading-[1.7] text-[var(--fg)]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
