import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "default" | "accent" | "outline";

type Props = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  icon?: ReactNode;
};

const variants: Record<Variant, string> = {
  default: "bg-surface text-foreground border border-border",
  accent: "bg-accent text-accent-foreground border border-accent",
  outline: "bg-transparent text-foreground border border-border-strong",
};

export function Pill({ children, className, variant = "default", icon }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide",
        variants[variant],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
