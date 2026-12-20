import { Badge } from "../components/Badge";
import { cn } from "../utils/cn";
import { BasaltMark } from "./BasaltMark";

export type BasaltLogoVariant = "lockup" | "wordmark" | "mark";
export type BasaltLogoSize = "sm" | "md" | "lg" | "xl";

export interface BasaltLogoProps {
  variant?: BasaltLogoVariant;
  size?: BasaltLogoSize;
  framed?: boolean;
  subtitle?: string;
  badge?: string;
  className?: string;
}

const sizeConfig: Record<
  BasaltLogoSize,
  { mark: number; text: string; gap: string; subtitle: string }
> = {
  sm: { mark: 22, text: "text-[16px]", gap: "gap-2", subtitle: "text-[10px]" },
  md: { mark: 28, text: "text-[20px]", gap: "gap-2.5", subtitle: "text-[10.5px]" },
  lg: { mark: 40, text: "text-[28px]", gap: "gap-3", subtitle: "text-[11px]" },
  xl: { mark: 56, text: "text-[42px]", gap: "gap-4", subtitle: "text-[12px]" },
};

/**
 * Official Basalt logo & title lockup matching .brand / .wordmark
 * from basaltllm.com and serve/web/app.css.
 */
export function BasaltLogo({
  variant = "lockup",
  size = "md",
  framed = false,
  subtitle,
  badge,
  className,
}: BasaltLogoProps) {
  const cfg = sizeConfig[size];

  if (variant === "mark") {
    return (
      <span className={cn("inline-flex items-center shrink-0", className)}>
        <BasaltMark size={cfg.mark} framed={framed} />
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center shrink-0", cfg.gap, className)}>
      {variant === "lockup" && (
        <BasaltMark size={cfg.mark} framed={framed} decorative />
      )}
      <span className="flex flex-col justify-center">
        <span className="inline-flex items-center gap-2.5">
          <span
            className={cn(
              "font-sans font-bold leading-none tracking-[-0.035em] text-[var(--fg)]",
              cfg.text
            )}
          >
            Basalt
          </span>
          {badge && (
            <Badge variant="ember" size="sm">
              {badge}
            </Badge>
          )}
        </span>
        {subtitle && (
          <span
            className={cn(
              "font-mono uppercase tracking-[0.1em] text-[var(--fg-3)] leading-tight mt-1",
              cfg.subtitle
            )}
          >
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
}
