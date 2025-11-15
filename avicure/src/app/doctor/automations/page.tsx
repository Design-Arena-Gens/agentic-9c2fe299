import { RoleShell } from "@/components/role-shell";

const automations = [
  {
    name: "Remote BP monitoring",
    trigger: "3 elevated readings in 24h",
    action: "Notify doctor + schedule tele consult",
    status: "Active",
  },
  {
    name: "Missed medication escalation",
    trigger: "Smart pill box alerts x3",
    action: "Care navigator outreach",
    status: "Active",
  },
  {
    name: "Lab report reconciliation",
    trigger: "New lab result from AviLab",
    action: "Add to EMR & notify care team",
    status: "Paused",
  },
];

export default function DoctorAutomationsPage() {
  return (
    <RoleShell
      role="doctor"
      title="Workflow automations"
      subtitle="Streamline repetitive tasks with AI powered triggers and hand-offs."
      breadcrumbs={[
        { label: "Doctor dashboard", href: "/doctor/dashboard" },
        { label: "Automations" },
      ]}
    >
      <div className="space-y-4 rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
        {automations.map((item) => (
          <article
            key={item.name}
            className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-5 py-4 text-sm text-neutral-600"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-semibold text-neutral-900">{item.name}</p>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  item.status === "Active"
                    ? "bg-brand-500/10 text-brand-700"
                    : "bg-neutral-200 text-neutral-600"
                }`}
              >
                {item.status}
              </span>
            </div>
            <p className="mt-2 text-xs text-neutral-500">
              Trigger: {item.trigger}
            </p>
            <p className="text-xs text-neutral-500">Action: {item.action}</p>
          </article>
        ))}
        <button
          type="button"
          className="focus-outline inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          Create automation
        </button>
      </div>
    </RoleShell>
  );
}
