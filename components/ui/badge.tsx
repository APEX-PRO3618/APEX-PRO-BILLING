import React from "react";
import { cn } from "@/lib/utils/cn";
import { InvoiceStatus } from "@/lib/mock-data/dashboard-data";

interface StatusBadgeProps {
  status: InvoiceStatus;
  className?: string;
  showDot?: boolean;
}

export function StatusBadge({ status, className, showDot = true }: StatusBadgeProps) {
  const config = {
    paid: {
      label: "Payée",
      bg: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
      dot: "bg-emerald-500",
    },
    sent: {
      label: "Envoyée",
      bg: "bg-amber-50 text-amber-700 border-amber-200/80",
      dot: "bg-amber-500",
    },
    draft: {
      label: "Brouillon",
      bg: "bg-slate-50 text-slate-600 border-slate-200/80",
      dot: "bg-slate-400",
    },
    overdue: {
      label: "En retard",
      bg: "bg-rose-50 text-rose-700 border-rose-200/80",
      dot: "bg-rose-500",
    },
  }[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors",
        config.bg,
        className
      )}
    >
      {showDot && (
        <span
          className={cn("w-1.5 h-1.5 rounded-full animate-pulse", config.dot)}
        />
      )}
      {config.label}
    </span>
  );
}

interface GenericBadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "success" | "warning" | "danger" | "neutral";
  className?: string;
}

export function Badge({
  children,
  variant = "neutral",
  className,
}: GenericBadgeProps) {
  const variantStyles = {
    primary: "bg-indigo-50 text-indigo-700 border-indigo-200",
    secondary: "bg-slate-100 text-slate-700 border-slate-200",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border-amber-200",
    danger: "bg-rose-50 text-rose-700 border-rose-200",
    neutral: "bg-slate-50 text-slate-600 border-slate-200",
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        variantStyles,
        className
      )}
    >
      {children}
    </span>
  );
}
