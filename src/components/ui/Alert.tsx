import {
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
  XCircle,
} from "lucide-react";

export type AlertVariant = "error" | "success" | "warning" | "info";

interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: React.ReactNode;
  onDismiss?: () => void;
  compact?: boolean;
  className?: string;
}

const VARIANT_STYLES: Record<
  AlertVariant,
  {
    container: string;
    icon: string;
    IconComponent: typeof Info;
    role: "alert" | "status";
  }
> = {
  error: {
    container: "border-red-500/40 bg-red-500/10 text-red-400",
    icon: "text-red-400",
    IconComponent: XCircle,
    role: "alert",
  },
  success: {
    container: "border-secondary/50 bg-primary/20 text-text",
    icon: "text-secondary",
    IconComponent: CheckCircle2,
    role: "status",
  },
  warning: {
    container: "border-accent/60 bg-accent/10 text-text",
    icon: "text-accent",
    IconComponent: AlertTriangle,
    role: "alert",
  },
  info: {
    container: "border-border bg-surface text-muted",
    icon: "text-accent",
    IconComponent: Info,
    role: "status",
  },
};

export function Alert({
  variant = "info",
  title,
  children,
  onDismiss,
  compact = false,
  className = "",
}: AlertProps) {
  const { container, icon, IconComponent, role } = VARIANT_STYLES[variant];

  return (
    <div
      role={role}
      className={`flex items-start gap-2.5 rounded-xl border leading-relaxed ${
        compact ? "px-3 py-2 text-xs" : "px-4 py-3 text-xs sm:text-sm"
      } ${container} ${className}`}
    >
      <IconComponent
        className={`mt-0.5 h-4 w-4 shrink-0 ${icon}`}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        {title ? (
          <strong className="ml-1 font-bold text-text">{title}</strong>
        ) : null}
        {children}
      </div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="إغلاق التنبيه"
          className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md opacity-70 transition-opacity hover:opacity-100"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
