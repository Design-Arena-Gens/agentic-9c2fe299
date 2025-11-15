import { RoleShell } from "@/components/role-shell";

const controls = [
  { name: "Role-based access control", detail: "Granular policies for patient, clinician, lab, hospital, and admin personas.", status: "Active" },
  { name: "Audit logging", detail: "Immutable event stream stored for 7 years with tamper detection.", status: "Active" },
  { name: "Data encryption", detail: "AES-256 at rest, TLS 1.3 in transit, keys rotated every 8 hours.", status: "Active" },
  { name: "Anomaly detection", detail: "Machine learning monitoring for session anomalies across geographies.", status: "Monitoring" },
];

export default function AdminSecurityPage() {
  return (
    <RoleShell
      role="admin"
      title="Security & governance"
      subtitle="Consolidated view of platform controls, trust policies, and compliance posture."
      breadcrumbs={[
        { label: "Admin overview", href: "/admin/overview" },
        { label: "Security" },
      ]}
    >
      <div className="space-y-4 rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
        {controls.map((control) => (
          <article
            key={control.name}
            className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-5 py-4 text-sm text-neutral-600"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-semibold text-neutral-900">{control.name}</p>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  control.status === "Active"
                    ? "bg-emerald-100 text-emerald-600"
                    : "bg-amber-100 text-amber-600"
                }`}
              >
                {control.status}
              </span>
            </div>
            <p className="mt-2 text-xs text-neutral-500">{control.detail}</p>
          </article>
        ))}
        <div className="rounded-2xl border border-dashed border-brand-200/70 bg-brand-50/60 px-5 py-4 text-xs text-brand-700">
          External audits scheduled · HIPAA (Oct 2024), ISO 27001 (Dec 2024), SOC2 (Jan 2025).
        </div>
      </div>
    </RoleShell>
  );
}
