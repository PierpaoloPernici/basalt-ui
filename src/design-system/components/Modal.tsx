import { useEffect, useId, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "../utils/cn";

export type ModalSize = "sm" | "md" | "lg";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  eyebrow?: string;
  size?: ModalSize;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

const sizeClasses: Record<ModalSize, string> = {
  sm: "max-w-[440px]",
  md: "max-w-[640px]",
  lg: "max-w-[820px]",
};

/**
 * Modal dialog styled after Basalt's dialog.demo component:
 * #151A1F panel, 1px hairline border, mono header bar, backdrop blur.
 */
export function Modal({
  open,
  onClose,
  title,
  eyebrow,
  size = "md",
  children,
  footer,
  className,
}: ModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
    >
      <div
        className="fixed inset-0 bg-[rgba(2,6,12,0.74)] backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={cn(
          "relative z-10 w-full max-h-[calc(100dvh-32px)] flex flex-col rounded-[var(--radius-lg)] bg-[var(--panel)] border border-[var(--line-strong)] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.6)]",
          sizeClasses[size],
          className
        )}
      >
        {(title || eyebrow) && (
          <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[var(--line)] bg-[var(--surface)]">
            <div className="flex items-center gap-3 min-w-0">
              {eyebrow && (
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)] shrink-0">
                  {eyebrow}
                </span>
              )}
              {title && (
                <h2
                  id={titleId}
                  className="m-0 text-[15px] font-semibold tracking-[-0.015em] text-[var(--fg)] truncate"
                >
                  {title}
                </h2>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="grid place-items-center size-8 rounded-[var(--radius-sm)] text-[var(--fg-3)] hover:text-[var(--accent)] hover:bg-[var(--panel)] transition-colors cursor-pointer shrink-0"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
        <div className="p-5 overflow-y-auto flex-1 text-[14px] text-[var(--fg-2)] leading-relaxed">
          {children}
        </div>
        {footer && (
          <div className="flex items-center justify-end gap-2.5 px-5 py-3.5 border-t border-[var(--line)] bg-[var(--surface)]">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
