import { RoleShell } from "@/components/role-shell";
import { adminAnalytics } from "@/lib/mock-data";

export default function AdminTasksPage() {
  return (
    <RoleShell
      role="admin"
      title="Task backlog"
      subtitle="Cross-functional actions aligned with compliance and operations."
      breadcrumbs={[
        { label: "Admin overview", href: "/admin/overview" },
        { label: "Tasks" },
      ]}
    >
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
        <table className="min-w-full divide-y divide-neutral-200 text-sm">
          <thead className="text-left text-xs font-semibold uppercase tracking-widest text-neutral-500">
            <tr>
              <th scope="col" className="py-3">Task</th>
              <th scope="col" className="py-3">Owner</th>
              <th scope="col" className="py-3">Due</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 text-neutral-700">
            {adminAnalytics.actionItems.map((item) => (
              <tr key={item.id}>
                <td className="py-4 font-semibold text-neutral-900">{item.title}</td>
                <td className="py-4 text-neutral-500">{item.owner}</td>
                <td className="py-4 text-neutral-500">{item.due}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </RoleShell>
  );
}
