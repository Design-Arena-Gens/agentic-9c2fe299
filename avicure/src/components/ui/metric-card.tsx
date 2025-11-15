import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type MetricCardProps = {
  label: string;
  value: ReactNode;
  helper?: string;
  trendLabel?: string;
  trendDirection?: "up" | "down" | "neutral";
  icon?: ReactNode;
  className?: string;
};

const trendColors: Record<
  NonNullable<MetricCardProps["trendDirection"]>,
  string
> = {
  up: "text-emerald-600 bg-emerald-50",
  down: "text-rose-600 bg-rose-50",
  neutral: "text-neutral-600 bg-neutral-100",
};

export function MetricCard({
  label,
  value,
  helper,
  trendLabel,
  trendDirection = "neutral",
  icon,
  className,
}: MetricCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-card transition hover:border-brand-200/80 hover:shadow-lg",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
            {label}
          </p>
          <div className="mt-3 text-3xl font-semibold text-neutral-900">
            {value}
          </div>
          {helper ? (
            <p className="mt-1 text-sm text-neutral-500">{helper}</p>
          ) : null}
        </div>
        {icon ? (
          <div className="flex size-12 items-center justify-center rounded-full bg-brand-500/10 text-brand-600">
            {icon}
          </div>
        ) : null}
      </div>
      {trendLabel ? (
        <div
          className={cn(
            "inline-flex w-fit items-center gap-1 rounded-full px-3 py-1 text-xs font-medium",
            trendColors[trendDirection]
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "inline-block size-2 rounded-full",
              trendDirection === "up"
                ? "bg-emerald-500"
                : trendDirection === "down"
                  ? "bg-rose-500"
                  : "bg-neutral-500"
            )}
          />
          {trendLabel}
        </div>
      ) : null}
    </div>
  );
}
