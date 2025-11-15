import Link from "next/link";
import {
  BarChart3,
  FileWarning,
  Globe2,
  LockKeyhole,
  ShieldCheck,
  Users2,
} from "lucide-react";
import { RoleShell } from "@/components/role-shell";
import { MetricCard } from "@/components/ui/metric-card";
import { adminAnalytics } from "@/lib/mock-data";
import { formatCurrency, formatPercent } from "@/lib/utils";

export default function AdminOverviewPage() {
  return (
    <RoleShell
      role="admin"
      title="Enterprise observability"
      subtitle="Command, compliance, and financial intelligence for AviCure networks."
      actions={
        <Link
          href="/admin/security"
          className="focus-outline inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-600 transition hover:border-brand-200 hover:text-brand-600"
        >
          <LockKeyhole className="size-4" aria-hidden="true" />
          Security centre
        </Link>
      }
    >
      <div className="grid gap-6 md:grid-cols-4">
        <MetricCard
          label="Monthly revenue"
          value={formatCurrency(adminAnalytics.revenue.monthly)}
          helper="Across all business lines"
          trendLabel={`Growth ${formatPercent(adminAnalytics.revenue.growth)}`}
          trendDirection="up"
          icon={<BarChart3 className="size-6" aria-hidden="true" />}
        />
        <MetricCard
          label="Patient NPS"
          value={adminAnalytics.nps.patient}
          helper="Last 90 days"
          trendLabel="Doctor NPS 71"
          trendDirection="up"
          icon={<Users2 className="size-6" aria-hidden="true" />}
        />
        <MetricCard
          label="Compliance tasks"
          value="6"
          helper="HIPAA, NABL, internal"
          trendLabel="2 due this week"
          trendDirection="down"
          icon={<ShieldCheck className="size-6" aria-hidden="true" />}
        />
        <MetricCard
          label="Data residency"
          value="100%"
          helper="Hosted in India"
          trendLabel="No external transfers"
          trendDirection="up"
          icon={<Globe2 className="size-6" aria-hidden="true" />}
        />
      </div>

      <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <h2 className="font-display text-xl font-semibold text-neutral-900">
            Revenue segmentation
          </h2>
          <p className="text-sm text-neutral-600">
            Breakdown by service line, updated hourly from PayU settlement feeds.
          </p>
          <ul className="mt-5 space-y-4 text-sm text-neutral-600">
            {adminAnalytics.revenue.segments.map((segment) => (
              <li
                key={segment.label}
                className="flex items-center justify-between rounded-2xl border border-neutral-100 bg-neutral-50/80 px-5 py-4"
              >
                <span className="font-semibold text-neutral-900">{segment.label}</span>
                <span className="text-brand-600">{segment.value}%</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <h2 className="font-display text-xl font-semibold text-neutral-900">
            Compliance readiness
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-neutral-600">
            {adminAnalytics.compliance.map((item) => (
              <li
                key={item.label}
                className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-4 py-3"
              >
                <p className="font-semibold text-neutral-900">{item.label}</p>
                <p className="text-xs text-neutral-500">{item.status}</p>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-neutral-900">
              Action items
            </h2>
            <p className="text-sm text-neutral-600">
              Cross-functional tasks for finance, security, and operations.
            </p>
          </div>
          <Link
            href="/admin/tasks"
            className="focus-outline inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold text-neutral-500 transition hover:border-brand-200 hover:text-brand-600"
          >
            <FileWarning className="size-4" aria-hidden="true" />
            View backlog
          </Link>
        </header>
        <ul className="mt-5 space-y-4 text-sm text-neutral-600">
          {adminAnalytics.actionItems.map((item) => (
            <li
              key={item.id}
              className="rounded-2xl border border-neutral-100 bg-neutral-50/80 px-5 py-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-semibold text-neutral-900">{item.title}</p>
                <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">
                  {item.due}
                </span>
              </div>
              <p className="text-xs text-neutral-500">Owner: {item.owner}</p>
            </li>
          ))}
        </ul>
      </section>
    </RoleShell>
  );
}
