import {
  createContext,
  useContext,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "../utils/cn";

export type TabsVariant = "underline" | "segmented";

interface TabsContextValue {
  active: string;
  setActive: (value: string) => void;
  variant: TabsVariant;
  baseId: string;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const ctx = useContext(TabsContext);
  if (!ctx) {
    throw new Error("Tabs compound components must be used within <Tabs />");
  }
  return ctx;
}

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: TabsVariant;
}

export function Tabs({
  value,
  defaultValue = "",
  onValueChange,
  variant = "underline",
  className,
  children,
  ...props
}: TabsProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const baseId = useId();

  const active = isControlled ? value : internal;
  const setActive = (next: string) => {
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <TabsContext.Provider value={{ active, setActive, variant, baseId }}>
      <div className={cn("w-full", className)} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export function TabsList({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const { variant } = useTabsContext();
  const listRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const tabs = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])') ?? []
    );
    if (tabs.length === 0) return;
    const currentIndex = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (currentIndex < 0) return;
    e.preventDefault();
    const nextIndex =
      e.key === "ArrowRight"
        ? (currentIndex + 1) % tabs.length
        : (currentIndex - 1 + tabs.length) % tabs.length;
    tabs[nextIndex].focus();
    tabs[nextIndex].click();
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      onKeyDown={handleKeyDown}
      className={cn(
        variant === "underline"
          ? "flex items-center gap-6 border-b border-[var(--line)] overflow-x-auto"
          : "inline-flex items-center gap-1 p-1 rounded-[var(--radius-md)] bg-[var(--surface)] border border-[var(--line)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface TabsTriggerProps extends HTMLAttributes<HTMLButtonElement> {
  value: string;
  count?: number | string;
  disabled?: boolean;
  children: ReactNode;
}

export function TabsTrigger({
  value,
  count,
  disabled = false,
  className,
  children,
  ...props
}: TabsTriggerProps) {
  const { active, setActive, variant, baseId } = useTabsContext();
  const isSelected = active === value;

  return (
    <button
      id={`${baseId}-tab-${value}`}
      type="button"
      role="tab"
      disabled={disabled}
      aria-selected={isSelected}
      aria-controls={`${baseId}-panel-${value}`}
      tabIndex={isSelected ? 0 : -1}
      onClick={() => !disabled && setActive(value)}
      className={cn(
        "inline-flex items-center gap-2 whitespace-nowrap cursor-pointer font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2 disabled:opacity-40 disabled:cursor-not-allowed",
        variant === "underline"
          ? cn(
              "pb-3 pt-2 -mb-px text-[14px] border-b-2",
              isSelected
                ? "text-[var(--fg)] border-[var(--accent)]"
                : "text-[var(--fg-2)] border-transparent hover:text-[var(--fg)]"
            )
          : cn(
              "h-8 px-3 text-[13px] rounded-[var(--radius-sm)]",
              isSelected
                ? "bg-[var(--raised)] text-[var(--fg)]"
                : "text-[var(--fg-3)] hover:text-[var(--fg)]"
            ),
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {count !== undefined && (
        <span
          className={cn(
            "font-mono text-[11px] tabular-nums",
            isSelected ? "text-[var(--accent)]" : "text-[var(--fg-3)]"
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
}

export interface TabsContentProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
}

export function TabsContent({
  value,
  className,
  children,
  ...props
}: TabsContentProps) {
  const { active, baseId } = useTabsContext();
  if (active !== value) return null;

  return (
    <div
      id={`${baseId}-panel-${value}`}
      role="tabpanel"
      aria-labelledby={`${baseId}-tab-${value}`}
      tabIndex={0}
      className={cn("pt-5 outline-none", className)}
      {...props}
    >
      {children}
    </div>
  );
}
