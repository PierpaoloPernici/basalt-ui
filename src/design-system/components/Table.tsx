import type {
  HTMLAttributes,
  TdHTMLAttributes,
  ThHTMLAttributes,
} from "react";
import { cn } from "../utils/cn";

/**
 * Hairline-only table matching basaltllm.com (assets/site.css):
 * no outer box, no vertical borders, mono uppercase headers, tabular numbers.
 */
export function Table({
  className,
  ...props
}: HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="w-full overflow-x-auto">
      <table
        className={cn("w-full border-collapse text-[14px] min-w-[540px]", className)}
        {...props}
      />
    </div>
  );
}

export function TableHeader({
  className,
  ...props
}: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={cn(className)} {...props} />;
}

export function TableBody({
  className,
  ...props
}: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={cn(className)} {...props} />;
}

export function TableRow({
  className,
  ...props
}: HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={cn(
        "border-t border-[var(--line)] last:border-b transition-colors duration-100 hover:bg-[rgba(255,255,255,0.015)]",
        className
      )}
      {...props}
    />
  );
}

export interface TableHeadProps extends ThHTMLAttributes<HTMLTableCellElement> {
  numeric?: boolean;
  accent?: boolean;
}

export function TableHead({
  className,
  numeric = false,
  accent = false,
  ...props
}: TableHeadProps) {
  return (
    <th
      className={cn(
        "font-mono text-[11px] font-medium uppercase tracking-[0.08em] pb-3.5 pt-0 pr-6 first:pl-0",
        numeric && "text-right pr-0 pl-6 whitespace-nowrap",
        accent ? "text-[var(--accent)]" : "text-[var(--fg-3)]",
        !numeric && "text-left",
        className
      )}
      {...props}
    />
  );
}

export interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  numeric?: boolean;
  accent?: boolean;
}

export function TableCell({
  className,
  numeric = false,
  accent = false,
  ...props
}: TableCellProps) {
  return (
    <td
      className={cn(
        "py-4 pr-6 align-middle text-[var(--fg-2)] first:text-[var(--fg)]",
        numeric && "text-right font-mono tabular-nums whitespace-nowrap pr-0 pl-6",
        accent && "text-[var(--accent)] font-medium",
        className
      )}
      {...props}
    />
  );
}
