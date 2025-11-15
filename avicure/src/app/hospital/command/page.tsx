import Link from "next/link";
import {
  ActivitySquare,
  BellDot,
  Building,
  Hospital,
  ShieldAlert,
  Users,
} from "lucide-react";
import { RoleShell } from "@/components/role-shell";
import { MetricCard } from "@/components/ui/metric-card";
import { hospitalOperations } from "@/lib/mock-data";

export default function HospitalCommandPage() {
  return (
    <RoleShell
      role="hospital"
      title="Operational command centre"
      subtitle="Monitor bed flow, ER load, staffing, and safety events across your facility."
      actions={
        <Link
          href="/hospital/staffing"
          className="focus-outline inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-600 transition hover:border-brand-200 hover:text-brand-600"
        >
          <Users className="size-4" aria-hidden="true" />
          Manage staffing
        </Link>
      }
    >
      <div className="grid gap-6 md:grid-cols-4">
        <MetricCard
          label="Bed occupancy"
          value={`${hospitalOperations.bedOccupancy}%`}
          helper="Target 75%"
          trendLabel="3 planned discharges"
          trendDirection="neutral"
          icon={<Hospital className="size-6" aria-hidden="true" />}
        />
        <MetricCard
          label="ICU occupancy"
          value={`${hospitalOperations.icuOccupancy}%`}
          helper="Ventilators: 92% utilisation"
          trendLabel="Reroute overflow"
          trendDirection="down"
          icon={<ActivitySquare className="size-6" aria-hidden="true" />}
        />
        <MetricCard
          label="ER wait time"
          value={hospitalOperations.erWait}
          helper="Live average"
          trendLabel="Green corridor triggered"
          trendDirection="up"
          icon={<ShieldAlert className="size-6" aria-hidden="true" />}
        />
        <MetricCard
          label="Staff on duty"
          value={hospitalOperations.staffOnDuty}
          helper="Across departments"
          trendLabel="6 additional staff en-route"
          trendDirection="up"
          icon={<Building className="size-6" aria-hidden="true" />}
        />
      </div>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-neutral-900">
                Live alerts
              </h2>
              <p className="text-sm text-neutral-600">
                Prioritised events needing administrative attention.
              </p>
            </div>
            <Link
              href="/hospital/alerts"
              className="focus-outline inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold text-neutral-500 transition hover:border-brand-200 hover:text-brand-600"
            >
              <BellDot className="size-4" aria-hidden="true" />
              View history
            </Link>
          </header>
          <ul className="mt-5 space-y-4 text-sm text-neutral-600">
            {hospitalOperations.alerts.map((alert) => (
              <li
                key={alert.id}
                className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-5 py-4"
              >
                <p className="font-semibold text-neutral-900">{alert.message}</p>
                <p className="mt-1 text-xs text-neutral-500">
                  Severity: {alert.severity.toUpperCase()}
                </p>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <h2 className="font-display text-xl font-semibold text-neutral-900">
            Recent admissions
          </h2>
          <p className="text-sm text-neutral-600">
            Track patient movement, bed allocation, and pending actions.
          </p>
          <ul className="mt-5 space-y-4 text-sm text-neutral-600">
            {hospitalOperations.admissions.map((admission) => (
              <li
                key={admission.id}
                className="rounded-2xl border border-neutral-100 bg-neutral-50/80 px-5 py-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-neutral-900">{admission.name}</p>
                  <span className="text-xs text-neutral-500">{admission.time}</span>
                </div>
                <p className="text-xs text-neutral-500">
                  {admission.department} · {admission.status}
                </p>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
        <h2 className="font-display text-xl font-semibold text-neutral-900">
          Capacity planning
        </h2>
        <p className="text-sm text-neutral-600">
          Simulate tomorrow’s load based on current admission trends, surgeries, and staffing rosters.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-4 py-3 text-sm text-neutral-600">
            <p className="font-semibold text-neutral-900">Projected admissions</p>
            <p className="text-2xl font-semibold text-brand-600">42</p>
            <p className="text-xs text-neutral-500">Based on last 7 days trend</p>
          </div>
          <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-4 py-3 text-sm text-neutral-600">
            <p className="font-semibold text-neutral-900">Elective surgeries</p>
            <p className="text-2xl font-semibold text-brand-600">12</p>
            <p className="text-xs text-neutral-500">OT 4 & 5 under maintenance</p>
          </div>
          <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-4 py-3 text-sm text-neutral-600">
            <p className="font-semibold text-neutral-900">Staff coverage</p>
            <p className="text-2xl font-semibold text-brand-600">94%</p>
            <p className="text-xs text-neutral-500">Shift swap pending for ICU</p>
          </div>
        </div>
      </section>
    </RoleShell>
  );
}
