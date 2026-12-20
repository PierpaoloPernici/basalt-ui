import type { HTMLAttributes } from "react";
import { cn } from "../utils/cn";

export type BadgeVariant =
  | "neutral"
  | "ember"
  | "olivine"
  | "sulfur"
  | "garnet"
  | "glass"
  | "vram"
  | "peer"
  | "cpu";

export type BadgeSize = "sm" | "md";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  mono?: boolean;
}

const variantClasses: Record<BadgeVariant, { container: string; dot: string }> = {
  neutral: {
    container: "bg-[var(--raised)] text-[var(--fg-2)] border-[var(--line-strong)]",
    dot: "bg-[var(--fg-3)]",
  },
  ember: {
    container: "bg-[var(--accent-bg)] text-[var(--accent)] border-[var(--accent-line)]",
    dot: "bg-[var(--accent)]",
  },
  olivine: {
    container: "bg-[rgba(163,184,75,0.1)] text-[var(--olivine)] border-[rgba(163,184,75,0.35)]",
    dot: "bg-[var(--olivine)]",
  },
  sulfur: {
    container: "bg-[rgba(233,195,65,0.1)] text-[var(--sulfur)] border-[rgba(233,195,65,0.35)]",
    dot: "bg-[var(--sulfur)]",
  },
  garnet: {
    container: "bg-[rgba(217,58,91,0.1)] text-[var(--garnet)] border-[rgba(217,58,91,0.38)]",
    dot: "bg-[var(--garnet)]",
  },
  glass: {
    container: "bg-[rgba(110,156,201,0.1)] text-[var(--glass)] border-[rgba(110,156,201,0.35)]",
    dot: "bg-[var(--glass)]",
  },
  vram: {
    container: "bg-[rgba(194,202,208,0.1)] text-[var(--tier-vram)] border-[rgba(194,202,208,0.28)]",
    dot: "bg-[var(--tier-vram)]",
  },
  peer: {
    container: "bg-[rgba(154,134,224,0.12)] text-[var(--tier-peer)] border-[rgba(154,134,224,0.35)]",
    dot: "bg-[var(--tier-peer)]",
  },
  cpu: {
    container: "bg-[rgba(94,106,117,0.15)] text-[var(--fg-2)] border-[rgba(94,106,117,0.4)]",
    dot: "bg-[var(--tier-cpu)]",
  },
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: "h-5 px-2 text-[10.5px] gap-1.5 tracking-[0.06em]",
  md: "h-6 px-2.5 text-[11px] gap-1.5 tracking-[0.07em]",
};

export function Badge({
  className,
  variant = "neutral",
  size = "md",
  dot = false,
  mono = true,
  children,
  ...props
}: BadgeProps) {
  const styles = variantClasses[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-full)] border font-medium whitespace-nowrap leading-none",
        mono ? "font-mono uppercase" : "font-sans",
        styles.container,
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn("size-1.5 rounded-full shrink-0", styles.dot)}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
