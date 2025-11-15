import { RoleShell } from "@/components/role-shell";

const staffing = [
  { role: "ER Physicians", required: 12, onDuty: 10, variance: -2 },
  { role: "ICU Nurses", required: 24, onDuty: 22, variance: -2 },
  { role: "Radiology", required: 8, onDuty: 9, variance: 1 },
  { role: "Housekeeping", required: 18, onDuty: 18, variance: 0 },
];

export default function HospitalStaffingPage() {
  return (
    <RoleShell
      role="hospital"
      title="Staffing & shift visibility"
      subtitle="Compare required staffing to live availability and trigger redeployments."
      breadcrumbs={[
        { label: "Hospital command", href: "/hospital/command" },
        { label: "Staffing" },
      ]}
    >
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
        <table className="min-w-full divide-y divide-neutral-200 text-sm">
          <thead className="text-left text-xs font-semibold uppercase tracking-widest text-neutral-500">
            <tr>
              <th scope="col" className="py-3">Role</th>
              <th scope="col" className="py-3">Required</th>
              <th scope="col" className="py-3">On duty</th>
              <th scope="col" className="py-3">Variance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 text-neutral-700">
            {staffing.map((row) => (
              <tr key={row.role}>
                <td className="py-4 font-semibold text-neutral-900">{row.role}</td>
                <td className="py-4">{row.required}</td>
                <td className="py-4">{row.onDuty}</td>
                <td className="py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      row.variance < 0
                        ? "bg-rose-100 text-rose-600"
                        : row.variance > 0
                          ? "bg-emerald-100 text-emerald-600"
                          : "bg-neutral-100 text-neutral-600"
                    }`}
                  >
                    {row.variance}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </RoleShell>
  );
}
