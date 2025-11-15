import { RoleShell } from "@/components/role-shell";
import { labOrders } from "@/lib/mock-data";

export default function LabOrdersPage() {
  return (
    <RoleShell
      role="lab"
      title="All diagnostics orders"
      subtitle="Monitor each order across intake, processing, and fulfillment."
      breadcrumbs={[
        { label: "Lab dashboard", href: "/lab/dashboard" },
        { label: "Orders" },
      ]}
    >
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
        <table className="min-w-full divide-y divide-neutral-200 text-sm">
          <thead className="text-left text-xs font-semibold uppercase tracking-widest text-neutral-500">
            <tr>
              <th scope="col" className="py-3">Order ID</th>
              <th scope="col" className="py-3">Patient</th>
              <th scope="col" className="py-3">Test</th>
              <th scope="col" className="py-3">Priority</th>
              <th scope="col" className="py-3">Status</th>
              <th scope="col" className="py-3">ETA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 text-neutral-700">
            {labOrders.map((order) => (
              <tr key={order.id}>
                <td className="py-4 font-semibold text-neutral-900">{order.id}</td>
                <td className="py-4">{order.patient}</td>
                <td className="py-4">{order.test}</td>
                <td className="py-4 text-neutral-500">{order.priority}</td>
                <td className="py-4">
                  <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">
                    {order.status}
                  </span>
                </td>
                <td className="py-4 text-neutral-500">{order.eta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </RoleShell>
  );
}
