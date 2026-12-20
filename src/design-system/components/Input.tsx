import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "../utils/cn";

export type InputSize = "sm" | "md" | "lg";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  hint?: string;
  error?: string;
  mono?: boolean;
  size?: InputSize;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  wrapperClassName?: string;
}

const sizeClasses: Record<InputSize, string> = {
  sm: "h-8 text-[13px] px-2.5",
  md: "h-10 text-[14px] px-3.5",
  lg: "h-12 text-[15px] px-4",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      id,
      className,
      wrapperClassName,
      label,
      hint,
      error,
      mono = false,
      size = "md",
      leftSlot,
      rightSlot,
      disabled,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const messageId = `${inputId}-msg`;

    return (
      <div className={cn("flex flex-col gap-1.5 w-full", wrapperClassName)}>
        {label && (
          <label
            htmlFor={inputId}
            className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--fg-3)]"
          >
            {label}
          </label>
        )}
        <div
          className={cn(
            "flex items-center rounded-[var(--radius-sm)] bg-[var(--surface)] border transition-colors duration-150",
            error
              ? "border-[rgba(217,58,91,0.6)] focus-within:border-[var(--garnet)]"
              : "border-[var(--line)] hover:border-[var(--line-strong)] focus-within:border-[var(--accent-line)]",
            disabled && "opacity-50 cursor-not-allowed"
          )}
        >
          {leftSlot && (
            <span className="pl-3 flex items-center text-[var(--fg-3)] shrink-0">
              {leftSlot}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={hint || error ? messageId : undefined}
            className={cn(
              "w-full min-w-0 bg-transparent border-0 outline-none text-[var(--fg)] placeholder:text-[var(--fg-3)] disabled:cursor-not-allowed",
              mono && "font-mono tabular-nums",
              sizeClasses[size],
              leftSlot && "pl-2",
              rightSlot && "pr-2",
              className
            )}
            {...props}
          />
          {rightSlot && (
            <span className="pr-2.5 flex items-center text-[var(--fg-3)] shrink-0">
              {rightSlot}
            </span>
          )}
        </div>
        {(error || hint) && (
          <p
            id={messageId}
            className={cn(
              "text-[12px] leading-snug",
              error ? "text-[var(--garnet)] font-mono" : "text-[var(--fg-3)]"
            )}
          >
            {error ?? hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
