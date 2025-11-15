import { RoleShell } from "@/components/role-shell";

export default function DoctorSettingsPage() {
  return (
    <RoleShell
      role="doctor"
      title="Clinic preferences & availability"
      subtitle="Update consultation hours, telemedicine policies, and integrated services."
      breadcrumbs={[
        { label: "Doctor dashboard", href: "/doctor/dashboard" },
        { label: "Settings" },
      ]}
    >
      <form className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
        <div className="grid gap-6 md:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm text-neutral-700">
            Clinic display name
            <input
              type="text"
              placeholder="AviCure Heart Studio"
              className="focus-outline rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-neutral-700">
            Contact number
            <input
              type="tel"
              placeholder="+91 80488 00900"
              className="focus-outline rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-neutral-700">
            Consultation hours
            <input
              type="text"
              placeholder="Mon - Sat, 8:30 AM - 7:00 PM"
              className="focus-outline rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-neutral-700">
            Video consultation buffer
            <select className="focus-outline rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm">
              <option>10 minutes</option>
              <option>15 minutes</option>
              <option>20 minutes</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm text-neutral-700 md:col-span-2">
            Service description
            <textarea
              rows={4}
              placeholder="Describe your practice highlights and expectations for patients joining remotely."
              className="focus-outline rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900"
            />
          </label>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-neutral-600">
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" className="size-4 rounded border-neutral-300" defaultChecked />
            Enable auto-approve follow-ups
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" className="size-4 rounded border-neutral-300" defaultChecked />
            Allow shared visit notes
          </label>
        </div>
        <button
          type="submit"
          className="focus-outline mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          Save settings
        </button>
      </form>
    </RoleShell>
  );
}
