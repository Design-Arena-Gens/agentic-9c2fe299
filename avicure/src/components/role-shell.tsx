import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Role } from "@/lib/mock-data";

const roleThemes: Record<Role, string> = {
  patient:
    "from-brand-500/20 to-emerald-400/20 border-brand-200/60 text-brand-900",
  doctor:
    "from-blue-500/20 to-sky-300/20 border-blue-200/60 text-blue-900",
  lab: "from-purple-500/20 to-fuchsia-300/20 border-purple-200/60 text-purple-900",
  hospital:
    "from-amber-500/25 to-orange-300/20 border-amber-200/60 text-amber-900",
  admin:
    "from-slate-600/25 to-slate-400/25 border-slate-200/60 text-slate-900",
};

type Breadcrumb = {
  label: string;
  href?: string;
};

type RoleShellProps = {
  role: Role;
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  actions?: ReactNode;
  children: ReactNode;
};

export function RoleShell({
  role,
  title,
  subtitle,
  breadcrumbs,
  actions,
  children,
}: RoleShellProps) {
  return (
    <div className="min-h-screen bg-neutral-25 pb-12">
      <header className="border-b border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5">
          <div>
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                AviCure · {role.charAt(0).toUpperCase() + role.slice(1)} Panel
              </Link>
            </div>
            <h1 className="mt-3 text-3xl font-semibold text-neutral-900">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-2 max-w-2xl text-sm text-neutral-600">
                {subtitle}
              </p>
            ) : null}
            {breadcrumbs && breadcrumbs.length > 0 ? (
              <nav
                aria-label="Breadcrumb"
                className="mt-3 text-xs font-medium text-neutral-500"
              >
                <ol className="flex items-center gap-2">
                  {breadcrumbs.map((crumb, index) => (
                    <li key={crumb.label} className="flex items-center gap-2">
                      {crumb.href ? (
                        <Link
                          href={crumb.href}
                          className="text-neutral-500 transition hover:text-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span className="text-neutral-400">{crumb.label}</span>
                      )}
                      {index < breadcrumbs.length - 1 ? (
                        <span aria-hidden="true">/</span>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}
          </div>
          {actions ? (
            <div className="flex items-center gap-3">{actions}</div>
          ) : null}
        </div>
      </header>
      <main className="mx-auto mt-10 flex max-w-6xl flex-col gap-8 px-6">
        <section
          className={cn(
            "glass-panel relative overflow-hidden rounded-3xl border px-8 py-6 shadow-soft",
            "bg-gradient-to-br",
            roleThemes[role]
          )}
        >
          <div className="relative z-10 flex flex-col gap-2 text-neutral-800">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-900">
              Unified care insights
            </h2>
            <p className="max-w-2xl text-sm text-neutral-700">
              Tailored workflows, real-time data sync, and actionable alerts
              streamline everyday healthcare operations for the{" "}
              {role} experience.
            </p>
          </div>
          <div className="absolute -right-16 bottom-0 top-10 hidden w-80 rotate-12 rounded-3xl bg-white/40 blur-3xl md:block" />
        </section>
        <div className="grid gap-8">{children}</div>
      </main>
    </div>
  );
}
