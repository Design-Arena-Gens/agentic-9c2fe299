import Link from "next/link";
import {
  BadgeCheck,
  Clock8,
  FlaskConical,
  Gauge,
  MapPinned,
  PackageSearch,
  Route,
  Truck,
} from "lucide-react";
import { RoleShell } from "@/components/role-shell";
import { MetricCard } from "@/components/ui/metric-card";
import { labOrders, labs } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function LabDashboardPage() {
  const primaryLab = labs[0];
  return (
    <RoleShell
      role="lab"
      title="Diagnostics control tower"
      subtitle="Track specimen logistics, quality metrics, and partner SLAs in real time."
      actions={
        <Link
          href="/lab/orders"
          className="focus-outline inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-600 transition hover:border-brand-200 hover:text-brand-600"
        >
          <PackageSearch className="size-4" aria-hidden="true" />
          View all orders
        </Link>
      }
    >
      <div className="grid gap-6 md:grid-cols-4">
        <MetricCard
          label="Active orders"
          value={labOrders.length}
          helper="Across home pick-ups & walk-ins"
          trendLabel="2 urgent · 1 delayed"
          trendDirection="down"
          icon={<FlaskConical className="size-6" aria-hidden="true" />}
        />
        <MetricCard
          label="Avg turnaround"
          value={primaryLab.turnaround}
          helper="Across last 24 hours"
          trendLabel="-12% vs yesterday"
          trendDirection="up"
          icon={<Clock8 className="size-6" aria-hidden="true" />}
        />
        <MetricCard
          label="Home collections"
          value="68%"
          helper="On-time completion"
          trendLabel="4 escalations resolved"
          trendDirection="up"
          icon={<Truck className="size-6" aria-hidden="true" />}
        />
        <MetricCard
          label="Quality score"
          value="98.6%"
          helper="QC passed on first scan"
          trendLabel="ISO metrics stable"
          trendDirection="up"
          icon={<Gauge className="size-6" aria-hidden="true" />}
        />
      </div>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <h2 className="font-display text-xl font-semibold text-neutral-900">
            Live orders pipeline
          </h2>
          <p className="text-sm text-neutral-600">
            Real-time sync between runners, lab benches, and AviCure care teams.
          </p>
          <ul className="mt-5 space-y-4">
            {labOrders.map((order) => (
              <li
                key={order.id}
                className="rounded-2xl border border-neutral-100 bg-neutral-50/80 px-5 py-4 text-sm text-neutral-600"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-neutral-900">{order.patient}</p>
                    <p className="text-xs text-neutral-500">{order.test}</p>
                  </div>
                  <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">
                    {order.status}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-neutral-500">
                  <span>Priority: {order.priority}</span>
                  <span>Ordered by {order.orderedBy}</span>
                  <span>ETA {order.eta}</span>
                </div>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <h2 className="font-display text-xl font-semibold text-neutral-900">
            Diagnostic panels
          </h2>
          <p className="text-sm text-neutral-600">
            Price transparency and certifications for partner discovery.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {labs.map((lab) => (
              <div
                key={lab.id}
                className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-5 py-4 text-sm text-neutral-600"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-neutral-900">{lab.name}</p>
                  <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">
                    {lab.rating} ★
                  </span>
                </div>
                <p className="text-xs text-neutral-500">{lab.address}</p>
                <p className="mt-2 text-xs text-neutral-500">
                  Certifications: {lab.certifications.join(", ")}
                </p>
                <ul className="mt-3 space-y-2 text-xs text-neutral-600">
                  {lab.panels.map((panel) => (
                    <li
                      key={panel.name}
                      className="flex items-center justify-between rounded-2xl border border-dashed border-brand-200/70 bg-white px-3 py-2"
                    >
                      <span>{panel.name}</span>
                      <span className="font-semibold text-brand-600">
                        {formatCurrency(panel.price)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <h2 className="font-display text-xl font-semibold text-neutral-900">
            Logistics map
          </h2>
          <p className="text-sm text-neutral-600">
            Track rider location, collection windows, and geofencing.
          </p>
          <div className="mt-4 flex min-h-48 items-center justify-center rounded-2xl border border-dashed border-brand-200/70 bg-brand-50/40 text-sm text-brand-600">
            <Route className="mr-2 size-5" aria-hidden="true" />
            Interactive route visualisation placeholder
          </div>
        </article>
        <article className="rounded-3xl border border-brand-100 bg-white p-6 shadow-card">
          <h2 className="font-display text-xl font-semibold text-neutral-900">
            Compliance readiness
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-neutral-600">
            <li className="flex items-center gap-3 rounded-2xl border border-neutral-100 bg-white px-4 py-3">
              <BadgeCheck className="size-4 text-brand-600" aria-hidden="true" />
              NABL & CAP audits cleared in July 2024
            </li>
            <li className="flex items-center gap-3 rounded-2xl border border-neutral-100 bg-white px-4 py-3">
              <MapPinned className="size-4 text-brand-600" aria-hidden="true" />
              Cold chain temp steady · 4° variance
            </li>
          </ul>
        </article>
      </section>
    </RoleShell>
  );
}
