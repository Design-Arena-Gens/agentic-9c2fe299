import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CalendarClock,
  CheckCircle2,
  ChevronLeft,
  CircleAlert,
  Clock4,
  CreditCard,
} from "lucide-react";
import { RoleShell } from "@/components/role-shell";
import { doctors } from "@/lib/mock-data";

type BookingSlotsPageProps = {
  params: {
    id: string;
  };
};

export default function BookingSlotsPage({ params }: BookingSlotsPageProps) {
  const doctor = doctors.find((item) => item.id === params.id);

  if (!doctor) {
    notFound();
  }

  return (
    <RoleShell
      role="patient"
      title="Step 1 · Choose a slot"
      subtitle={`Review ${doctor.name}'s availability. Slots are held for 8 minutes once selected.`}
      breadcrumbs={[
        { label: "Patient dashboard", href: "/patient/dashboard" },
        { label: "Book appointment", href: `/patient/doctors/${doctor.id}` },
        { label: "Slots" },
      ]}
      actions={
        <Link
          href={`/patient/doctors/${doctor.id}`}
          className="focus-outline inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-600 transition hover:border-brand-200 hover:text-brand-600"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          Back to profile
        </Link>
      }
    >
      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <article className="space-y-5 rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-neutral-900">
                {doctor.name}
              </h2>
              <p className="text-sm text-neutral-600">
                {doctor.specialization} · {doctor.hospitalAffiliation}
              </p>
            </div>
            <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">
              Consultation fee ₹{doctor.consultationFee}
            </span>
          </header>
          <div className="rounded-2xl border border-dashed border-brand-200/70 bg-brand-50/50 px-5 py-4 text-sm text-neutral-600">
            <p className="font-semibold text-neutral-900">
              Tip: Video consults get priority triage within 15 mins of slot.
            </p>
            <p className="mt-1">
              Clinic visits have a 10-minute grace period. Home visits include remote
              vitals kit delivery ahead of time.
            </p>
          </div>
          <div className="grid gap-6">
            {Object.entries(doctor.availableSlots).map(([date, slots]) => (
              <div
                key={date}
                className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-5 py-4"
              >
                <p className="text-sm font-semibold text-neutral-800">{date}</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {slots.map((slot) => (
                    <button
                      key={`${date}-${slot.time}`}
                      type="button"
                      className="focus-outline inline-flex items-center gap-2 rounded-2xl border border-brand-200 bg-white px-4 py-2 text-sm font-semibold text-brand-700 transition hover:border-brand-300"
                    >
                      <Clock4 className="size-4" aria-hidden="true" />
                      {slot.time} · {slot.type}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </article>

        <aside className="space-y-6">
          <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
            <h2 className="font-display text-xl font-semibold text-neutral-900">
              Slot summary
            </h2>
            <p className="mt-1 text-sm text-neutral-600">
              Your selection will move to payment next. PayU supports UPI, cards, and
              net banking with instant confirmation.
            </p>
            <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-neutral-100 bg-neutral-50/70 px-4 py-4 text-sm text-neutral-600">
              <div className="flex items-center justify-between">
                <span>Consultation fee</span>
                <span className="font-semibold text-neutral-900">
                  ₹{doctor.consultationFee}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Digital convenience fee</span>
                <span>₹49</span>
              </div>
              <div className="flex items-center justify-between border-t border-dashed border-neutral-200 pt-3">
                <span className="font-semibold text-neutral-800">Total payable</span>
                <span className="text-lg font-semibold text-brand-600">
                  ₹{doctor.consultationFee + 49}
                </span>
              </div>
            </div>
            <Link
              href={`/patient/booking/${doctor.id}/payment`}
              className="focus-outline mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              <CreditCard className="size-4" aria-hidden="true" />
              Proceed to PayU checkout
            </Link>
          </article>

          <article className="rounded-3xl border border-brand-100 bg-white p-6 shadow-card">
            <div className="flex items-start gap-3 text-sm text-neutral-600">
              <CircleAlert className="size-5 text-brand-600" aria-hidden="true" />
              <div>
                <p className="font-semibold text-neutral-900">Cancellation policy</p>
                <p className="mt-2">
                  Free cancellation up to 4 hours prior. Within 4 hours, 60% refund or
                  convert to video consult credit.
                </p>
              </div>
            </div>
          </article>

          <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
            <div className="flex items-start gap-3 text-sm text-neutral-600">
              <CalendarClock className="size-5 text-brand-600" aria-hidden="true" />
              <div>
                <p className="font-semibold text-neutral-900">
                  Sync with your calendar
                </p>
                <p className="mt-2">
                  AviCure pushes confirmed slots to Google, Outlook, and Apple calendars
                  with preparation tips.
                </p>
                <div className="mt-3 flex flex-col gap-2 rounded-2xl border border-dashed border-brand-200/70 bg-brand-50/60 px-4 py-3 text-xs text-brand-700">
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                    Reminder 24 hours before
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                    Video link unlocks 8 mins prior
                  </span>
                </div>
              </div>
            </div>
          </article>
        </aside>
      </section>
    </RoleShell>
  );
}
