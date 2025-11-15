import { RoleShell } from "@/components/role-shell";
import { hospitalOperations } from "@/lib/mock-data";

export default function HospitalAlertsPage() {
  return (
    <RoleShell
      role="hospital"
      title="Alert history"
      subtitle="Audit trail of facility notifications, escalations, and resolutions."
      breadcrumbs={[
        { label: "Hospital command", href: "/hospital/command" },
        { label: "Alerts" },
      ]}
    >
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
        <ul className="space-y-4 text-sm text-neutral-600">
          {hospitalOperations.alerts.map((alert) => (
            <li
              key={alert.id}
              className="rounded-2xl border border-neutral-100 bg-neutral-50/80 px-5 py-4"
            >
              <p className="font-semibold text-neutral-900">{alert.message}</p>
              <p className="text-xs text-neutral-500">Severity: {alert.severity}</p>
              <p className="mt-2 text-xs text-neutral-400">
                Resolution owner to be assigned · Full workflow configurable in admin panel.
              </p>
            </li>
          ))}
        </ul>
      </div>
    </RoleShell>
  );
}
