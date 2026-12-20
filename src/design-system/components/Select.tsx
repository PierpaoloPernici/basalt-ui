import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "../utils/cn";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  meta?: string;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * Accessible custom select styled after Basalt's topbar dropdown (.top .dd)
 * and popover menu (.pp).
 */
export function Select({
  options,
  value,
  defaultValue,
  onChange,
  label,
  placeholder = "Select an option",
  hint,
  error,
  disabled = false,
  className,
}: SelectProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string>(defaultValue ?? "");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const labelId = useId();
  const listboxId = useId();
  const messageId = useId();

  const selectedValue = isControlled ? value : internalValue;
  const selectedOption = options.find((opt) => opt.value === selectedValue);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  const openMenu = () => {
    if (disabled) return;
    const currentIdx = options.findIndex((o) => o.value === selectedValue && !o.disabled);
    const firstEnabled = options.findIndex((o) => !o.disabled);
    setActiveIndex(currentIdx >= 0 ? currentIdx : firstEnabled);
    setOpen(true);
  };

  const commit = (val: string) => {
    if (!isControlled) setInternalValue(val);
    onChange?.(val);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const moveActive = (delta: 1 | -1) => {
    if (options.length === 0) return;
    let next = activeIndex;
    for (let i = 0; i < options.length; i++) {
      next = (next + delta + options.length) % options.length;
      if (!options[next].disabled) {
        setActiveIndex(next);
        return;
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) openMenu();
      else moveActive(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) openMenu();
      else moveActive(-1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!open) {
        openMenu();
      } else if (activeIndex >= 0 && !options[activeIndex].disabled) {
        commit(options[activeIndex].value);
      }
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className={cn("relative flex flex-col gap-1.5 w-full", className)}>
      {label && (
        <span
          id={labelId}
          className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--fg-3)]"
        >
          {label}
        </span>
      )}
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-labelledby={label ? labelId : undefined}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={hint || error ? messageId : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleKeyDown}
        className={cn(
          "flex items-center justify-between gap-3 h-10 px-3.5 w-full rounded-[var(--radius-sm)] bg-[var(--surface)] border text-left text-[14px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
          error
            ? "border-[rgba(217,58,91,0.6)]"
            : open
            ? "border-[var(--accent-line)]"
            : "border-[var(--line)] hover:border-[var(--line-strong)]"
        )}
      >
        <span className={cn("truncate", selectedOption ? "text-[var(--fg)]" : "text-[var(--fg-3)]")}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span className="flex items-center gap-2 shrink-0">
          {selectedOption?.meta && (
            <span className="font-mono text-[11px] text-[var(--fg-3)]">
              {selectedOption.meta}
            </span>
          )}
          <ChevronDown
            className={cn(
              "size-4 text-[var(--fg-3)] transition-transform duration-150",
              open && "rotate-180 text-[var(--accent)]"
            )}
            aria-hidden="true"
          />
        </span>
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={label ? labelId : undefined}
          className="absolute left-0 right-0 top-[calc(100%+4px)] z-50 m-0 p-1 list-none rounded-[var(--radius-sm)] bg-[var(--surface-elevated)] border border-[var(--line-strong)] max-h-64 overflow-y-auto shadow-[0_14px_32px_rgba(0,0,0,0.45)]"
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === selectedValue;
            const isActive = idx === activeIndex;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                aria-disabled={opt.disabled || undefined}
                onMouseEnter={() => !opt.disabled && setActiveIndex(idx)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  if (!opt.disabled) commit(opt.value);
                }}
                className={cn(
                  "flex items-center justify-between gap-3 px-2.5 py-2 rounded-[4px] cursor-pointer transition-colors duration-100",
                  idx > 0 && "relative before:content-[''] before:absolute before:left-2 before:right-2 before:-top-px before:h-px before:bg-[var(--line-soft)]",
                  opt.disabled && "opacity-40 cursor-not-allowed",
                  isActive && !opt.disabled && "bg-[var(--panel)]",
                  isSelected ? "text-[var(--fg)]" : "text-[var(--fg-2)]"
                )}
              >
                <div className="min-w-0 flex flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-medium truncate">
                      {opt.label}
                    </span>
                    {opt.meta && (
                      <span className="font-mono text-[11px] text-[var(--fg-3)] shrink-0">
                        {opt.meta}
                      </span>
                    )}
                  </div>
                  {opt.description && (
                    <span className="text-[12px] text-[var(--fg-3)] truncate">
                      {opt.description}
                    </span>
                  )}
                </div>
                {isSelected && (
                  <Check
                    className="size-3.5 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}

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
