import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "green" | "sky" | "neutral";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  green: "bg-nursio-50 text-nursio-700 border-nursio-100",
  sky: "bg-sky-50 text-sky-600 border-sky-100",
  neutral: "bg-surface text-muted-foreground border-border",
};

export function Badge({
  children,
  variant = "green",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
