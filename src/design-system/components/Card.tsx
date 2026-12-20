import type { HTMLAttributes } from "react";
import { ContourBackdrop } from "../motifs/ContourBackdrop";
import { cn } from "../utils/cn";

export type CardVariant = "surface" | "panel" | "interactive";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  contours?: boolean;
}

const variantClasses: Record<CardVariant, string> = {
  surface: "bg-[var(--surface)] border-[var(--line)]",
  panel: "bg-[var(--panel)] border-[var(--line-strong)]",
  interactive:
    "bg-[var(--panel)] border-[var(--line)] transition-colors duration-150 hover:border-[var(--accent-line)]",
};

export function Card({
  className,
  variant = "panel",
  contours = false,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-md)] border",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {contours && (
        <ContourBackdrop
          intensity="subtle"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
      )}
      <div className="relative z-10 flex flex-col h-full">{children}</div>
    </div>
  );
}

export function CardHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-col gap-1.5 p-6 pb-3", className)} {...props} />
  );
}

export function CardEyebrow({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent)]",
        className
      )}
      {...props}
    />
  );
}

export function CardTitle({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "m-0 text-[18px] font-semibold tracking-[-0.02em] leading-snug text-[var(--fg)]",
        className
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("m-0 text-[14px] leading-relaxed text-[var(--fg-2)]", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6 pt-3 flex-1", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 px-6 py-4 border-t border-[var(--line)]",
        className
      )}
      {...props}
    />
  );
}
