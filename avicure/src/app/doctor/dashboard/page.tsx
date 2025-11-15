import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  CalendarRange,
  ClipboardCheck,
  HeartPulse,
  Pill,
  Settings,
  Stethoscope,
  Users2,
} from "lucide-react";
import { RoleShell } from "@/components/role-shell";
import { MetricCard } from "@/components/ui/metric-card";
import { doctorSchedule, patientInsights } from "@/lib/mock-data";
import { formatPercent } from "@/lib/utils";

export default function DoctorDashboardPage() {
  return (
    <RoleShell
      role="doctor"
      title="Clinician Control Centre"
      subtitle="Your hybrid practice cockpit—manage consults, monitor high-risk patients, and collaborate with the care team."
      actions={
        <Link
          href="/doctor/settings"
          className="focus-outline inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-600 transition hover:border-brand-200 hover:text-brand-600"
        >
          <Settings className="size-4" aria-hidden="true" />
          Configure clinic
        </Link>
      }
    >
      <div className="grid gap-6 md:grid-cols-4">
        <MetricCard
          label="Today’s appointments"
          value={doctorSchedule.summary.todayAppointments}
          helper="6 follow-ups · 3 new patients"
          trendLabel="On track with clinic SLA"
          trendDirection="up"
          icon={<CalendarRange className="size-6" aria-hidden="true" />}
        />
        <MetricCard
          label="High-risk alerts"
          value="4"
          helper="AI prioritised for review"
          trendLabel="2 resolved via care navigator"
          trendDirection="up"
          icon={<Activity className="size-6" aria-hidden="true" />}
        />
        <MetricCard
          label="Average rating"
          value={doctorSchedule.summary.averageRating}
          helper="Past 30 days"
          trendLabel="Consistent feedback"
          trendDirection="up"
          icon={<HeartPulse className="size-6" aria-hidden="true" />}
        />
        <MetricCard
          label="Projected payout"
          value={doctorSchedule.summary.payout}
          helper="Includes PayU settlements"
          trendLabel="+12% vs last week"
          trendDirection="up"
          icon={<ArrowUpRight className="size-6" aria-hidden="true" />}
        />
      </div>

      <section className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
        <article className="flex flex-col gap-4 rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <header className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-neutral-900">
              My clinic today
            </h2>
            <Link
              href="/doctor/schedule"
              className="focus-outline text-sm font-semibold text-brand-600"
            >
              View full calendar
            </Link>
          </header>
          <ol className="space-y-4 border-l-2 border-dashed border-brand-200 pl-6">
            {doctorSchedule.timeline.map((event) => (
              <li key={event.title} className="relative text-sm text-neutral-600">
                <span className="absolute -left-[32px] top-1 size-3 rounded-full bg-brand-500 shadow-[0_0_0_3px_rgba(31,137,255,0.2)]" />
                <p className="font-semibold text-neutral-900">{event.time}</p>
                <p>{event.title}</p>
                <p className="text-xs text-neutral-400">{event.location}</p>
              </li>
            ))}
          </ol>
        </article>

        <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-neutral-900">
                Priority patient watchlist
              </h2>
              <p className="text-sm text-neutral-600">
                AI-driven risk stratification based on vitals & adherence.
              </p>
            </div>
            <Link
              href="/doctor/patients"
              className="focus-outline inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold text-neutral-500 transition hover:border-brand-200 hover:text-brand-600"
            >
              Manage all patients
            </Link>
          </header>
          <ul className="mt-5 space-y-4">
            {doctorSchedule.patients.map((patient) => (
              <li
                key={patient.id}
                className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-5 py-4 text-sm text-neutral-600"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-neutral-900">{patient.name}</p>
                    <p className="text-xs">{patient.condition}</p>
                  </div>
                  <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">
                    Risk score {patient.riskScore}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-neutral-500">
                  <span>Last visit {patient.lastVisited}</span>
                  <span>{patient.vitals}</span>
                </div>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <h2 className="font-display text-lg font-semibold text-neutral-900">
            Recent orders
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Quick view of requests placed for patients.
          </p>
          <ul className="mt-4 space-y-3 text-sm text-neutral-600">
            {patientInsights.labResults.map((result) => (
              <li key={result.id} className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-4 py-3">
                <p className="font-semibold text-neutral-900">{result.test}</p>
                <p className="text-xs text-neutral-500">{result.date} · {result.value}</p>
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <h2 className="font-display text-lg font-semibold text-neutral-900">
            Medications
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-neutral-600">
            <li className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-4 py-3">
              <p className="font-semibold text-neutral-900">CardioShield XR</p>
              <p className="text-xs text-neutral-500">
                Refills approved · 28 days supply
              </p>
            </li>
            <li className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-4 py-3">
              <p className="font-semibold text-neutral-900">Metabolic Sync Kit</p>
              <p className="text-xs text-neutral-500">Compliance 92% · Outreach scheduled</p>
            </li>
          </ul>
        </article>
        <article className="rounded-3xl border border-brand-100 bg-white p-6 shadow-card">
          <h2 className="font-display text-lg font-semibold text-neutral-900">
            Clinical goals
          </h2>
          <div className="mt-4 space-y-3 text-sm text-neutral-600">
            <p className="rounded-2xl border border-dashed border-brand-200/70 bg-white px-4 py-3">
              <span className="font-semibold text-brand-700">82%</span> guideline adherence
            </p>
            <p className="rounded-2xl border border-dashed border-brand-200/70 bg-white px-4 py-3">
              {formatPercent(0.76 * 100, 0)} patient engagement this week
            </p>
            <p className="rounded-2xl border border-dashed border-brand-200/70 bg-white px-4 py-3">
              <Users2 className="mr-2 inline size-4 text-brand-600" aria-hidden="true" />
              Team huddle at 5:30 PM
            </p>
          </div>
        </article>
      </section>

      <section className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-neutral-900">
              Workflow automations
            </h2>
            <p className="text-sm text-neutral-600">
              AI triggers to keep your clinic efficient and patients supported.
            </p>
          </div>
          <Link
            href="/doctor/automations"
            className="focus-outline inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold text-neutral-500 transition hover:border-brand-200 hover:text-brand-600"
          >
            Configure automations
          </Link>
        </header>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-5 py-4 text-sm text-neutral-600">
            <p className="font-semibold text-neutral-900">
              <ClipboardCheck className="mr-2 inline size-4 text-brand-600" aria-hidden="true" />
              Pre-consult questionnaire
            </p>
            <p className="mt-1">
              Triggered 12 hours prior to gather symptoms, vitals, and medication logs.
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-5 py-4 text-sm text-neutral-600">
            <p className="font-semibold text-neutral-900">
              <Pill className="mr-2 inline size-4 text-brand-600" aria-hidden="true" />
              Medication adherence workflow
            </p>
            <p className="mt-1">
              Escalates to care navigator after 3 missed doses tracked via smart pill box.
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-5 py-4 text-sm text-neutral-600">
            <p className="font-semibold text-neutral-900">
              <Stethoscope className="mr-2 inline size-4 text-brand-600" aria-hidden="true" />
              Post-procedure review
            </p>
            <p className="mt-1">
              Tele-visit automatically scheduled 48 hours post discharge with templated notes.
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-5 py-4 text-sm text-neutral-600">
            <p className="font-semibold text-neutral-900">
              <Activity className="mr-2 inline size-4 text-brand-600" aria-hidden="true" />
              Remote monitoring alerts
            </p>
            <p className="mt-1">
              Custom thresholds for BP, heart rate, and glucose streaming via AviBand.
            </p>
          </div>
        </div>
      </section>
    </RoleShell>
  );
}
