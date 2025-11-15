import Image from "next/image";
import Link from "next/link";
import {
  Filter,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Star,
} from "lucide-react";
import { RoleShell } from "@/components/role-shell";
import { doctors, labs } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function PatientSearchPage() {
  return (
    <RoleShell
      role="patient"
      title="Discover doctors & diagnostics"
      subtitle="Search across specialties, availability, languages, and insurance networks. Booking syncs instantly with your calendar."
      breadcrumbs={[
        { label: "Patient dashboard", href: "/patient/dashboard" },
        { label: "Search & results" },
      ]}
      actions={
        <button
          type="button"
          className="focus-outline inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-600 transition hover:border-brand-200 hover:text-brand-600"
        >
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Save search preferences
        </button>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[0.65fr_1.35fr]">
        <aside className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <h2 className="font-display text-lg font-semibold text-neutral-900">
            Filters
          </h2>
          <form className="mt-5 space-y-6 text-sm">
            <label className="flex flex-col gap-2 text-neutral-700">
              Speciality
              <select className="focus-outline w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm">
                <option>Cardiology</option>
                <option>Endocrinology</option>
                <option>Pediatrics</option>
                <option>Orthopedics</option>
              </select>
            </label>
            <label className="flex flex-col gap-2 text-neutral-700">
              City
              <div className="relative">
                <MapPin
                  className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  placeholder="Nearby or virtual"
                  className="focus-outline w-full rounded-2xl border border-neutral-200 bg-white py-3 pl-10 pr-3 text-sm text-neutral-900"
                />
              </div>
            </label>
            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-neutral-800">
                Consultation type
              </legend>
              {["In-clinic", "Video", "Home visit"].map((type) => (
                <label
                  key={type}
                  className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 bg-neutral-50/60 px-4 py-3 text-sm text-neutral-600"
                >
                  <input type="checkbox" className="size-4 rounded border-neutral-300" />
                  {type}
                </label>
              ))}
            </fieldset>
            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-neutral-800">
                Insurance network
              </legend>
              <label className="inline-flex items-center gap-2 text-neutral-600">
                <input type="checkbox" className="size-4 rounded border-neutral-300" />
                Included in AviShield
              </label>
              <label className="inline-flex items-center gap-2 text-neutral-600">
                <input type="checkbox" className="size-4 rounded border-neutral-300" />
                Cashless supported
              </label>
            </fieldset>
            <button
              type="submit"
              className="focus-outline inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              <Filter className="size-4" aria-hidden="true" />
              Apply filters
            </button>
          </form>
        </aside>

        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
            <div>
              <h2 className="font-display text-xl font-semibold text-neutral-900">
                18 doctors match your preference
              </h2>
              <p className="text-sm text-neutral-600">
                Highlighting clinicians accepting new patients with digital records sync.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-brand-500/10 px-3 py-1 font-semibold text-brand-700">
                Instant booking
              </span>
              <span className="rounded-full bg-neutral-100 px-3 py-1 font-semibold text-neutral-600">
                Average availability 24h
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {doctors.map((doctor) => (
              <article
                key={doctor.id}
                className="group relative flex flex-col gap-4 rounded-3xl border border-neutral-200 bg-white p-6 shadow-card transition hover:border-brand-200"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <Image
                      src={doctor.avatar}
                      alt={`${doctor.name} avatar`}
                      width={80}
                      height={80}
                      className="size-20 rounded-2xl border border-neutral-100 shadow-md"
                    />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-neutral-900">
                        {doctor.name}
                      </h3>
                      <p className="text-sm text-neutral-600">
                        {doctor.specialization} · {doctor.yearsExperience} yrs experience
                      </p>
                      <p className="mt-2 text-xs text-neutral-500">
                        Languages: {doctor.languages.join(", ")}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                        <span className="inline-flex items-center gap-1 rounded-full bg-brand-500/10 px-3 py-1 font-semibold text-brand-700">
                          <Star className="size-3.5" aria-hidden="true" />
                          {doctor.rating} ({doctor.reviews})
                        </span>
                        <span className="rounded-full bg-neutral-100 px-3 py-1 font-semibold text-neutral-500">
                          {doctor.hospitalAffiliation}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <p className="font-semibold text-neutral-900">
                      {formatCurrency(doctor.consultationFee)}
                    </p>
                    <p className="text-xs text-neutral-500">Consultation fee · PayU</p>
                    <Link
                      href={`/patient/doctors/${doctor.id}`}
                      className="focus-outline mt-4 inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold text-brand-600 transition hover:border-brand-300"
                    >
                      View profile
                      <Search className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  {doctor.services.map((service) => (
                    <span
                      key={service}
                      className="rounded-2xl border border-dashed border-brand-200/70 bg-brand-50/60 px-4 py-2 text-xs text-brand-700"
                    >
                      {service}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-100 bg-neutral-50/70 px-4 py-3 text-xs text-neutral-600">
                  <p>Next available slot · {Object.keys(doctor.availableSlots)[0]}</p>
                  <Link
                    href={`/patient/booking/${doctor.id}/slots`}
                    className="focus-outline inline-flex items-center gap-2 text-brand-600"
                  >
                    Book now
                    <ShieldCheck className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <section className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
            <header className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-semibold text-neutral-900">
                  Diagnostics near you
                </h2>
                <p className="text-sm text-neutral-600">
                  Accredited labs with home sample collection and real-time tracking.
                </p>
              </div>
              <button
                type="button"
                className="focus-outline inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold text-neutral-500 transition hover:border-brand-200 hover:text-brand-600"
              >
                <Search className="size-4" aria-hidden="true" />
                Explore packages
              </button>
            </header>
            <ul className="mt-5 space-y-4">
              {labs.map((lab) => (
                <li
                  key={lab.id}
                  className="rounded-2xl border border-neutral-100 bg-neutral-50/80 px-5 py-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-neutral-900">
                        {lab.name}
                      </p>
                      <p className="text-xs text-neutral-500">
                        {lab.address} · Certified {lab.certifications.join(", ")}
                      </p>
                    </div>
                    <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">
                      Rating {lab.rating}
                    </span>
                  </div>
                  <div className="mt-3 grid gap-3 md:grid-cols-2">
                    {lab.panels.map((panel) => (
                      <div
                        key={panel.name}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-brand-200/70 bg-white px-4 py-2 text-xs text-neutral-600"
                      >
                        <span>{panel.name}</span>
                        <span className="font-semibold text-brand-600">
                          {formatCurrency(panel.price)}
                        </span>
                      </div>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </section>
      </div>
    </RoleShell>
  );
}
