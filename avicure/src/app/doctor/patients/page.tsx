import { RoleShell } from "@/components/role-shell";
import { doctorSchedule } from "@/lib/mock-data";

export default function DoctorPatientsPage() {
  return (
    <RoleShell
      role="doctor"
      title="Patient roster"
      subtitle="Track active plans, last touchpoints, and care team collaboration."
      breadcrumbs={[
        { label: "Doctor dashboard", href: "/doctor/dashboard" },
        { label: "Patients" },
      ]}
    >
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
        <table className="min-w-full divide-y divide-neutral-200 text-sm">
          <thead className="text-left text-xs font-semibold uppercase tracking-widest text-neutral-500">
            <tr>
              <th scope="col" className="py-3">Patient</th>
              <th scope="col" className="py-3">Condition</th>
              <th scope="col" className="py-3">Last visit</th>
              <th scope="col" className="py-3">Risk</th>
              <th scope="col" className="py-3">Vitals</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 text-neutral-700">
            {doctorSchedule.patients.map((patient) => (
              <tr key={patient.id}>
                <td className="py-4 font-semibold text-neutral-900">{patient.name}</td>
                <td className="py-4">{patient.condition}</td>
                <td className="py-4 text-neutral-500">{patient.lastVisited}</td>
                <td className="py-4">
                  <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">
                    {patient.riskScore}
                  </span>
                </td>
                <td className="py-4 text-neutral-500">{patient.vitals}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </RoleShell>
  );
}
