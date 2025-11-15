import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Award,
  CalendarCheck2,
  ChevronRight,
  GraduationCap,
  HeartHandshake,
  Languages,
  Star,
} from "lucide-react";
import { RoleShell } from "@/components/role-shell";
import { doctors } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

type DoctorProfilePageProps = {
  params: {
    id: string;
  };
};

export default function DoctorProfilePage({ params }: DoctorProfilePageProps) {
  const doctor = doctors.find((item) => item.id === params.id);

  if (!doctor) {
    notFound();
  }

  return (
    <RoleShell
      role="patient"
      title={doctor.name}
      subtitle={`${doctor.specialization} · ${doctor.yearsExperience} years of practice · ${doctor.hospitalAffiliation}`}
      breadcrumbs={[
        { label: "Patient dashboard", href: "/patient/dashboard" },
        { label: "Search results", href: "/patient/search" },
        { label: doctor.name },
      ]}
      actions={
        <Link
          href={`/patient/booking/${doctor.id}/slots`}
          className="focus-outline inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          <CalendarCheck2 className="size-4" aria-hidden="true" />
          Book a slot
        </Link>
      }
    >
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <article className="space-y-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <div className="flex flex-wrap items-center gap-5">
            <Image
              src={doctor.avatar}
              alt={`${doctor.name} avatar`}
              width={96}
              height={96}
              className="size-24 rounded-3xl border border-neutral-100 shadow-lg"
            />
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">
                  <Star className="size-3.5" aria-hidden="true" />
                  {doctor.rating} ({doctor.reviews} reviews)
                </span>
                <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-500">
                  Fee {formatCurrency(doctor.consultationFee)}
                </span>
              </div>
              <p className="mt-3 text-sm text-neutral-600">{doctor.about}</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-5 py-4 text-sm">
              <div className="flex items-center gap-3 text-neutral-700">
                <Languages className="size-5 text-brand-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-neutral-900">Languages</p>
                  <p className="text-xs text-neutral-500">
                    {doctor.languages.join(" · ")}
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-5 py-4 text-sm">
              <div className="flex items-center gap-3 text-neutral-700">
                <Award className="size-5 text-brand-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-neutral-900">Experience</p>
                  <p className="text-xs text-neutral-500">
                    {doctor.yearsExperience} years · Outcomes matched 98%
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-brand-100 bg-brand-50/60 p-6">
            <h2 className="font-display text-xl font-semibold text-neutral-900">
              Consultation formats
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Choose your preferred mode. All visits include a 48-hour follow-up
              window and synced medical notes.
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-brand-200/80 bg-white px-4 py-3 text-sm text-neutral-700">
                • Video sessions (Mon-Sat) — ₹{doctor.consultationFee - 100}
              </div>
              <div className="rounded-2xl border border-brand-200/80 bg-white px-4 py-3 text-sm text-neutral-700">
                • In-clinic consultation — {doctor.hospitalAffiliation}
              </div>
            </div>
          </div>

          <section>
            <h2 className="font-display text-xl font-semibold text-neutral-900">
              Specialised programs
            </h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {doctor.services.map((service) => (
                <div
                  key={service}
                  className="rounded-2xl border border-dashed border-brand-200/70 bg-white px-4 py-3 text-sm text-neutral-700"
                >
                  {service}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-neutral-900">
              Education & credentials
            </h2>
            <ul className="mt-4 space-y-3 rounded-2xl border border-neutral-100 bg-neutral-50/60 px-5 py-4 text-sm">
              {doctor.education.map((education) => (
                <li key={education} className="flex items-center gap-3 text-neutral-700">
                  <GraduationCap className="size-4 text-brand-600" aria-hidden="true" />
                  {education}
                </li>
              ))}
            </ul>
          </section>
        </article>

        <aside className="space-y-6">
          <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
            <h2 className="font-display text-xl font-semibold text-neutral-900">
              Availability
            </h2>
            <p className="mt-1 text-sm text-neutral-600">
              Pick a slot that works for you. Real-time sync prevents double booking.
            </p>
            <div className="mt-4 space-y-4">
              {Object.entries(doctor.availableSlots).map(([date, slots]) => (
                <div key={date} className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-4 py-3 text-sm">
                  <p className="font-semibold text-neutral-800">{date}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {slots.map((slot) => (
                      <span
                        key={`${date}-${slot.time}`}
                        className="rounded-full border border-brand-200 px-3 py-1 text-xs font-semibold text-brand-700"
                      >
                        {slot.time} · {slot.type}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <Link
              href={`/patient/booking/${doctor.id}/slots`}
              className="focus-outline mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              Continue to slot selection
            </Link>
          </article>

          <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
            <h2 className="font-display text-xl font-semibold text-neutral-900">
              Patient testimonials
            </h2>
            <div className="mt-4 space-y-4 text-sm text-neutral-600">
              <blockquote className="rounded-2xl border border-neutral-100 bg-neutral-50/80 px-4 py-3">
                “Compassionate, data-driven, and decisive. My chest pain has been in
                check thanks to her structured plan.”
              </blockquote>
              <blockquote className="rounded-2xl border border-neutral-100 bg-neutral-50/80 px-4 py-3">
                “Weekly follow-ups and clearly explained diet changes made recovery so
                much easier.”
              </blockquote>
            </div>
          </article>

          <article className="rounded-3xl border border-brand-100 bg-white p-6 shadow-card">
            <div className="flex items-start gap-3">
              <HeartHandshake className="size-5 text-brand-600" aria-hidden="true" />
              <div>
                <p className="font-semibold text-neutral-900">
                  Collaborative care promise
                </p>
                <p className="mt-2 text-sm text-neutral-600">
                  All consult notes, prescriptions, and diagnostics are shared with your
                  AviCure care team with your consent for 360° continuity.
                </p>
                <Link
                  href="/patient/dashboard"
                  className="focus-outline mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.28em] text-brand-600"
                >
                  Back to patient home
                  <ChevronRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </aside>
      </section>
    </RoleShell>
  );
}
