import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  CreditCard,
  Lock,
  Shield,
  SmartphoneNfc,
  Wallet,
} from "lucide-react";
import { RoleShell } from "@/components/role-shell";
import { doctors } from "@/lib/mock-data";

type BookingPaymentPageProps = {
  params: {
    id: string;
  };
};

export default function BookingPaymentPage({ params }: BookingPaymentPageProps) {
  const doctor = doctors.find((item) => item.id === params.id);

  if (!doctor) {
    notFound();
  }

  const baseFee = doctor.consultationFee;
  const convenienceFee = 49;
  const gst = Math.round((baseFee * 0.18) / 1);
  const total = baseFee + convenienceFee + gst;

  return (
    <RoleShell
      role="patient"
      title="Step 2 · Secure PayU checkout"
      subtitle="Complete your payment securely. UPI, cards, and net banking are supported with instant confirmation."
      breadcrumbs={[
        { label: "Patient dashboard", href: "/patient/dashboard" },
        { label: "Book appointment", href: `/patient/doctors/${doctor.id}` },
        { label: "Payment" },
      ]}
      actions={
        <Link
          href={`/patient/booking/${doctor.id}/slots`}
          className="focus-outline inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-600 transition hover:border-brand-200 hover:text-brand-600"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Change slot
        </Link>
      }
    >
      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <form className="space-y-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <header>
            <h2 className="font-display text-xl font-semibold text-neutral-900">
              Choose payment method
            </h2>
            <p className="text-sm text-neutral-600">
              PayU tokenises your details. No card data reaches AviCure servers.
            </p>
          </header>
          <fieldset className="space-y-4">
            <legend className="sr-only">Payment method</legend>
            <label className="focus-outline flex flex-col gap-3 rounded-2xl border border-brand-200 bg-brand-50/60 px-4 py-3 text-sm text-neutral-700 transition hover:border-brand-300">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-semibold text-brand-700">
                  <SmartphoneNfc className="size-4" aria-hidden="true" />
                  UPI app / ID
                </span>
                <input type="radio" name="payment-method" defaultChecked className="size-5 border-neutral-300" />
              </div>
              <input
                type="text"
                placeholder="Enter UPI ID (e.g. megha@upi)"
                className="focus-outline w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-900"
              />
            </label>

            <label className="focus-outline flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-700 transition hover:border-brand-200">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-semibold text-neutral-900">
                  <CreditCard className="size-4" aria-hidden="true" />
                  Credit / Debit card
                </span>
                <input type="radio" name="payment-method" className="size-5 border-neutral-300" />
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Card number"
                  className="focus-outline w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-900 md:col-span-2"
                />
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="focus-outline w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-900"
                />
                <input
                  type="password"
                  placeholder="CVV"
                  className="focus-outline w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-900"
                />
              </div>
            </label>

            <label className="focus-outline flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-700 transition hover:border-brand-200">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-semibold text-neutral-900">
                  <Wallet className="size-4" aria-hidden="true" />
                  Net banking
                </span>
                <input type="radio" name="payment-method" className="size-5 border-neutral-300" />
              </div>
              <select className="focus-outline w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-900">
                <option>Select bank</option>
                <option>HDFC Bank</option>
                <option>ICICI Bank</option>
                <option>Axis Bank</option>
                <option>SBI</option>
              </select>
            </label>
          </fieldset>

          <div className="rounded-2xl border border-dashed border-brand-200/70 bg-brand-50/50 px-5 py-4 text-xs text-neutral-600">
            By proceeding, you authorise AviCure & PayU to debit the chosen instrument.
            Refunds process instantly via the same channel.
          </div>

          <button
            type="submit"
            className="focus-outline inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            <Lock className="size-4" aria-hidden="true" />
            Pay ₹{total} securely
          </button>
        </form>

        <aside className="space-y-6">
          <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
            <h2 className="font-display text-xl font-semibold text-neutral-900">
              Payment summary
            </h2>
            <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-neutral-100 bg-neutral-50/70 px-5 py-4 text-sm text-neutral-600">
              <div className="flex items-center justify-between">
                <span>Consultation fee</span>
                <span className="font-semibold text-neutral-900">₹{baseFee}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Digital convenience fee</span>
                <span>₹{convenienceFee}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>GST (18%)</span>
                <span>₹{gst}</span>
              </div>
              <div className="flex items-center justify-between border-t border-dashed border-neutral-200 pt-3 text-base font-semibold text-neutral-900">
                <span>Total due</span>
                <span className="text-brand-600">₹{total}</span>
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-brand-200 bg-brand-50/50 px-4 py-3 text-xs text-brand-700">
              <p className="font-semibold text-brand-800">PayU compliant</p>
              <p>
                PCI-DSS Level 1 certified · Tokenised payments · Instant reconciliations
                in AviCure admin.
              </p>
            </div>
          </article>

          <article className="rounded-3xl border border-brand-100 bg-white p-6 shadow-card">
            <div className="flex items-start gap-3 text-sm text-neutral-600">
              <Shield className="size-5 text-brand-600" aria-hidden="true" />
              <div>
                <p className="font-semibold text-neutral-900">
                  Fraud prevention & alerts
                </p>
                <p className="mt-2">
                  Adaptive risk scoring, device fingerprinting, and OTP-based step-up
                  authentication secure every transaction.
                </p>
                <div className="mt-3 flex flex-col gap-2 rounded-2xl border border-dashed border-brand-200/70 bg-white px-4 py-3 text-xs text-brand-700">
                  <span>• SMS confirmation to +91 98765 43210</span>
                  <span>• Email invoice to megha@avi.care</span>
                  <span>• Auto-sync to billing wallet</span>
                </div>
              </div>
            </div>
          </article>

          <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
            <div className="flex items-start gap-3 text-sm text-neutral-600">
              <BadgeCheck className="size-5 text-brand-600" aria-hidden="true" />
              <div>
                <p className="font-semibold text-neutral-900">
                  After-payment guidance
                </p>
                <p className="mt-2">
                  We will direct you to a confirmation page with visit checklist,
                  pre-consult questionnaire, and ability to add collaborators.
                </p>
              </div>
            </div>
          </article>
        </aside>
      </section>
    </RoleShell>
  );
}
