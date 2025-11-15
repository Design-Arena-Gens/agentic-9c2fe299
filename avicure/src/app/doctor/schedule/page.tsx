import { RoleShell } from "@/components/role-shell";
import { doctorSchedule } from "@/lib/mock-data";

export default function DoctorSchedulePage() {
  return (
    <RoleShell
      role="doctor"
      title="Full schedule overview"
      subtitle="Manage your hybrid practice calendar across clinic, telemedicine, and procedures."
      breadcrumbs={[
        { label: "Doctor dashboard", href: "/doctor/dashboard" },
        { label: "Schedule" },
      ]}
    >
      <div className="space-y-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {doctorSchedule.timeline.map((entry) => (
            <div
              key={entry.title}
              className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-4 py-3 text-sm text-neutral-600"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                {entry.time}
              </p>
              <p className="mt-1 font-semibold text-neutral-900">{entry.title}</p>
              <p className="text-xs text-neutral-500">{entry.location}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-dashed border-brand-200/70 bg-brand-50/50 px-5 py-4 text-sm text-neutral-600">
          Syncs with Google Calendar, Outlook, and AviCure hospital rosters in real time.
          Automatic buffers prevent double-bookings.
        </div>
      </div>
    </RoleShell>
  );
}
