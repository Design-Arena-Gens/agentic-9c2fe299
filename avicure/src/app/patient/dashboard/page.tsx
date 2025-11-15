import Image from "next/image";
import Link from "next/link";
import {
  AlarmClock,
  BellRing,
  CalendarDays,
  ChevronRight,
  HeartPulse,
  MonitorCheck,
  Pill,
  Stethoscope,
} from "lucide-react";
import { RoleShell } from "@/components/role-shell";
import { MetricCard } from "@/components/ui/metric-card";
import {
  patientInsights,
  doctors,
  labs,
} from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function PatientDashboardPage() {
  const primaryDoctor = doctors[0];
  const preferredLab = labs[0];

  return (
    <RoleShell
      role="patient"
      title="Personalised Care Dashboard"
      subtitle="Track vitals, manage appointments, and stay ahead with proactive health nudges. Synced across your care team."
      actions={
        <Link
          href="/patient/search"
          className="focus-outline inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          <Stethoscope className="size-4" aria-hidden="true" />
          Find care options
        </Link>
      }
    >
      <div className="grid gap-6 md:grid-cols-4">
        <MetricCard
          label="Active care plans"
          value="3"
          helper="Cardiac, metabolic, wellbeing"
          trendLabel="New: Holistic wellness plan added"
          trendDirection="up"
          icon={<HeartPulse className="size-6" aria-hidden="true" />}
        />
        <MetricCard
          label="Upcoming appointments"
          value="2"
          helper="Across doctor & lab visits"
          trendLabel="Next: 18 Sep · Video consult"
          icon={<CalendarDays className="size-6" aria-hidden="true" />}
        />
        <MetricCard
          label="Pending tasks"
          value="5"
          helper="Medication, uploads & check-ins"
          trendLabel="Complete by 7:30 PM"
          trendDirection="down"
          icon={<Pill className="size-6" aria-hidden="true" />}
        />
        <MetricCard
          label="Care team response time"
          value="21 mins"
          helper="Average over last 7 days"
          trendLabel="AI triage resolved 4 tickets"
          trendDirection="up"
          icon={<BellRing className="size-6" aria-hidden="true" />}
        />
      </div>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-neutral-900">
                Today’s care snapshot
              </h2>
              <p className="mt-1 text-sm text-neutral-600">
                Your vitals and activities synced from AviBand and manual logs.
              </p>
            </div>
            <Link
              href="#"
              className="focus-outline inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500 transition hover:border-brand-200 hover:text-brand-600"
            >
              Export report
            </Link>
          </header>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            {patientInsights.vitals.map((vital) => (
              <div
                key={vital.label}
                className="flex items-center justify-between rounded-2xl border border-neutral-100 bg-neutral-50/60 px-4 py-3"
              >
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                    {vital.label}
                  </dt>
                  <dd className="mt-1 text-xl font-semibold text-neutral-900">
                    {vital.value}
                  </dd>
                </div>
                <span className="text-xs font-semibold text-emerald-600">
                  {vital.trend}
                </span>
              </div>
            ))}
          </dl>
        </article>

        <article className="flex flex-col gap-4 rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <header className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-neutral-900">
              Care tasks today
            </h2>
            <button
              type="button"
              className="focus-outline text-xs font-semibold uppercase tracking-[0.3em] text-brand-600"
            >
              Mark all done
            </button>
          </header>
          <ul className="space-y-3">
            {patientInsights.careTasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-neutral-100 bg-neutral-50/60 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-neutral-800">
                    {task.title}
                  </p>
                  <p className="text-xs text-neutral-500">Due {task.due}</p>
                </div>
                <input type="checkbox" className="size-5 rounded border-neutral-300" />
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="flex flex-col gap-5 rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <header className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-xl font-semibold text-neutral-900">
                Upcoming engagements
              </h2>
              <p className="text-sm text-neutral-600">
                Manage your confirmed and pending bookings.
              </p>
            </div>
            <Link
              href="/patient/search"
              className="focus-outline text-sm font-semibold text-brand-600"
            >
              Schedule new
            </Link>
          </header>
          <ul className="space-y-4">
            {patientInsights.appointments.map((appointment) => (
              <li
                key={appointment.id}
                className="rounded-2xl border border-neutral-100 bg-neutral-50/80 px-5 py-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-neutral-900">
                      {appointment.doctor.name}
                    </p>
                    <p className="text-xs text-neutral-500">
                      {appointment.date} · {appointment.time} · {appointment.type}
                    </p>
                  </div>
                  <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">
                    {appointment.status}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 text-xs">
                  <Link
                    href={`/patient/doctors/${appointment.doctor.id}`}
                    className="focus-outline inline-flex items-center gap-2 text-brand-600"
                  >
                    View doctor
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/patient/booking/${appointment.doctor.id}/slots`}
                    className="focus-outline inline-flex items-center gap-2 text-neutral-500 hover:text-brand-600"
                  >
                    Reschedule
                    <AlarmClock className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </article>

        <article className="flex flex-col gap-5 rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <header className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-xl font-semibold text-neutral-900">
                Latest diagnostics
              </h2>
              <p className="text-sm text-neutral-600">
                Synced across labs and available for your care team.
              </p>
            </div>
            <Link
              href="#"
              className="focus-outline text-sm font-semibold text-brand-600"
            >
              View vault
            </Link>
          </header>
          <ul className="space-y-3">
            {patientInsights.labResults.map((result) => (
              <li
                key={result.id}
                className="rounded-2xl border border-neutral-100 bg-neutral-50/80 px-5 py-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-neutral-800">
                      {result.test}
                    </p>
                    <p className="text-xs text-neutral-500">Ref: {result.reference}</p>
                  </div>
                  <span className="text-right text-sm font-semibold text-brand-600">
                    {result.value}
                  </span>
                </div>
                <p className="mt-3 text-xs text-neutral-500">{result.date}</p>
                <p className="mt-1 text-xs text-neutral-600">
                  {result.interpretation}
                </p>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <article className="flex flex-col gap-4 rounded-3xl border border-brand-100 bg-white p-6 shadow-card">
          <header>
            <h2 className="font-display text-xl font-semibold text-neutral-900">
              Primary doctor
            </h2>
            <p className="text-sm text-neutral-600">
              Coordinating care and reviewing your weekly summaries.
            </p>
          </header>
          <div className="flex flex-col gap-4 rounded-2xl border border-brand-100 bg-brand-50/50 p-4">
            <div className="flex items-center gap-4">
              <Image
                src={primaryDoctor.avatar}
                alt={`${primaryDoctor.name} avatar`}
                width={64}
                height={64}
                className="size-16 rounded-full border border-white shadow-lg"
              />
              <div>
                <p className="text-sm font-semibold text-neutral-900">
                  {primaryDoctor.name}
                </p>
                <p className="text-xs text-neutral-500">
                  {primaryDoctor.specialization} · {primaryDoctor.yearsExperience} yrs exp.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 text-xs text-neutral-600">
              <span>Avg rating {primaryDoctor.rating} ({primaryDoctor.reviews} reviews)</span>
              <Link
                href={`/patient/doctors/${primaryDoctor.id}`}
                className="focus-outline inline-flex items-center gap-2 text-brand-600"
              >
                View profile
                <ChevronRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>

        <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-neutral-900">
                Diagnostics partner
              </h2>
              <p className="text-sm text-neutral-600">
                {preferredLab.name} · Last synced {preferredLab.lastSynced}
              </p>
            </div>
            <Link
              href="/patient/search?tab=labs"
              className="focus-outline inline-flex items-center gap-2 rounded-full border border-brand-200 px-4 py-2 text-xs font-semibold text-brand-600 transition hover:border-brand-300"
            >
              Manage labs
            </Link>
          </header>
          <ul className="mt-5 space-y-3">
            {preferredLab.panels.map((panel) => (
              <li
                key={panel.name}
                className="flex items-center justify-between gap-4 rounded-2xl border border-neutral-100 bg-neutral-50/80 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-neutral-800">
                    {panel.name}
                  </p>
                  <p className="text-xs text-neutral-500">
                    Turnaround {preferredLab.turnaround}
                  </p>
                </div>
                <span className="text-sm font-semibold text-brand-600">
                  {formatCurrency(panel.price)}
                </span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-neutral-900">
              Care collaboration log
            </h2>
            <p className="text-sm text-neutral-600">
              Securely shared updates across your care team—visible to authorised clinicians only.
            </p>
          </div>
          <button
            type="button"
            className="focus-outline inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500 transition hover:border-brand-200 hover:text-brand-600"
          >
            Download transcript
          </button>
        </header>
        <ol className="mt-6 space-y-4 border-l-2 border-dashed border-brand-200 pl-6">
          <li className="relative">
            <span className="absolute -left-[34px] top-1 size-4 rounded-full border border-white bg-brand-500 shadow-[0_0_0_2px_rgba(31,137,255,0.35)]" />
            <div className="rounded-2xl border border-neutral-100 bg-neutral-50/80 px-4 py-3 text-sm text-neutral-700">
              <p className="font-semibold text-neutral-900">
                09:15 AM · Care navigator assigned follow-up nurse
              </p>
              <p className="mt-1 text-neutral-600">
                Nurse Veda to check-in on medication adherence and sleep hygiene for the next 7 days.
              </p>
            </div>
          </li>
          <li className="relative">
            <span className="absolute -left-[34px] top-1 size-4 rounded-full border border-white bg-brand-500/60 shadow-[0_0_0_2px_rgba(31,137,255,0.25)]" />
            <div className="rounded-2xl border border-neutral-100 bg-neutral-50/80 px-4 py-3 text-sm text-neutral-700">
              <p className="font-semibold text-neutral-900">
                08:40 AM · Lab report shared with Dr. Sahana Iyer
              </p>
              <p className="mt-1 text-neutral-600">
                HbA1c trends remain optimal. Cardio rehab plan to continue without changes.
              </p>
            </div>
          </li>
          <li className="relative">
            <span className="absolute -left-[34px] top-1 size-4 rounded-full border border-white bg-brand-500/40 shadow-[0_0_0_2px_rgba(31,137,255,0.2)]" />
            <div className="rounded-2xl border border-neutral-100 bg-neutral-50/80 px-4 py-3 text-sm text-neutral-700">
              <p className="font-semibold text-neutral-900">
                07:55 AM · AviBot nudged hydration reminder
              </p>
              <p className="mt-1 text-neutral-600">
                Based on your sleep patterns and step count, we recommend 3 hydration breaks today.
              </p>
            </div>
          </li>
        </ol>
        <div className="mt-6 flex items-center gap-2 text-xs text-neutral-500">
          <MonitorCheck className="size-4" aria-hidden="true" />
          Protected by zero-trust policies · Full audit trail available to admins
        </div>
      </section>
    </RoleShell>
  );
}
