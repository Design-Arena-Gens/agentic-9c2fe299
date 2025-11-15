import Link from "next/link";
import {
  Activity,
  Building2,
  FlaskConical,
  HeartPulse,
  ShieldCheck,
  UserRoundCheck,
} from "lucide-react";

const roleCards = [
  {
    title: "Patient",
    description:
      "Continuous care, virtual consults, smart reminders, and unified health records in one compassionate hub.",
    href: "/patient/dashboard",
    icon: HeartPulse,
    highlights: ["360° Health Timeline", "Care Team Messaging", "PayU Payments"],
  },
  {
    title: "Doctor",
    description:
      "Clinic-first telehealth cockpit for orchestrating appointments, monitoring risk, and supercharging decisions.",
    href: "/doctor/dashboard",
    icon: Activity,
    highlights: ["AI Decision Support", "Dynamic Scheduling", "E-prescriptions"],
  },
  {
    title: "Lab",
    description:
      "Automated logistics, SLA monitoring, smart batching, and integrator-ready APIs to scale diagnostics.",
    href: "/lab/dashboard",
    icon: FlaskConical,
    highlights: ["Realtime Logistics", "Specimen Tracking", "Quality Flags"],
  },
  {
    title: "Hospital",
    description:
      "Command centre for bed flow, ER load, staffing visibility, and enterprise-grade integration readiness.",
    href: "/hospital/command",
    icon: Building2,
    highlights: ["Operational Command", "Staff Co-ordination", "FHIR-first APIs"],
  },
  {
    title: "Admin",
    description:
      "Financial analytics, compliance reporting, access governance, and cross-network intelligence.",
    href: "/admin/overview",
    icon: ShieldCheck,
    highlights: ["Revenue Intelligence", "Security Controls", "Audit Trails"],
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-indigo-50">
      <div className="absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-brand-500/20 via-transparent to-transparent blur-3xl" />
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col items-center gap-16 px-6 pb-24 pt-20">
        <header className="w-full rounded-3xl border border-white/60 bg-white/80 px-8 py-12 text-center shadow-2xl shadow-brand-500/10 backdrop-blur">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">
            AviCure · Integrated Digital Health
          </span>
          <h1 className="mt-6 font-display text-5xl font-semibold tracking-tight text-neutral-900 sm:text-6xl">
            One super-app. Infinite healthcare possibilities.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-neutral-600">
            AviCure aligns patients, doctors, labs, hospitals, and administrators
            on a single secure platform. Configure journeys, automate workflows,
            and deliver proactive care—ready for enterprise compliance from day
            zero.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/auth/login"
              className="focus-outline inline-flex items-center gap-3 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              <UserRoundCheck className="size-4" aria-hidden="true" />
              Continue with existing account
            </Link>
            <Link
              href="/auth/profile-setup"
              className="focus-outline inline-flex items-center gap-3 rounded-full border border-brand-200 bg-white px-6 py-3 text-sm font-semibold text-brand-700 transition hover:border-brand-300"
            >
              Launch guided onboarding
            </Link>
          </div>
        </header>

        <section className="grid w-full gap-8 md:grid-cols-2">
          {roleCards.map(({ title, description, href, icon: Icon, highlights }) => (
            <article
              key={title}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white p-8 shadow-xl transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-2xl"
            >
              <div className="absolute right-0 top-0 h-full w-1/2 translate-x-1/4 bg-gradient-to-br from-brand-300/10 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="relative">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h2 className="mt-6 font-display text-2xl font-semibold text-neutral-900">
                  {title} Panel
                </h2>
                <p className="mt-3 text-sm text-neutral-600">{description}</p>
                <ul className="mt-6 space-y-2 text-sm text-neutral-500">
                  {highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="inline-flex size-2 rounded-full bg-brand-500/80" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative mt-8 flex items-center justify-between text-sm">
                <Link
                  href={href}
                  className="focus-outline inline-flex items-center gap-2 font-semibold text-brand-600 transition hover:text-brand-700"
                >
                  Enter {title} Experience
                  <span aria-hidden="true">→</span>
                </Link>
                <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  Role based
                </span>
              </div>
            </article>
          ))}
        </section>

        <section className="w-full rounded-3xl border border-dashed border-brand-200 bg-brand-50/50 px-7 py-8 text-left shadow-inner">
          <h2 className="font-display text-2xl font-semibold text-neutral-900">
            Security, compliance & scale built in.
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-brand-700">Trust & Safety</p>
              <p className="mt-2 text-sm text-neutral-600">
                HIPAA, NABH, and DISHA-ready foundation with RBAC, session timeouts,
                and audit trails configured out of the box.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-brand-700">
                API & Integration Fabric
              </p>
              <p className="mt-2 text-sm text-neutral-600">
                FHIR-compliant resources, HL7 bridges, and PayU reconciliation built
                for multi-hospital deployments.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-brand-700">Accessibility</p>
              <p className="mt-2 text-sm text-neutral-600">
                WCAG 2.2 AA defaults with full keyboard navigation, screen reader
                labeling, and low-vision contrast profiles.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
