import Link from "next/link";
import { ArrowLeft, BadgeCheck, KeyRound, ShieldAlert } from "lucide-react";

export default function ForgotPasswordPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col gap-12 px-6 py-16">
      <Link
        href="/auth/login"
        className="focus-outline inline-flex items-center gap-2 text-sm font-semibold text-brand-600"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to authentication
      </Link>

      <div className="grid gap-10 rounded-3xl border border-neutral-200 bg-white p-10 shadow-2xl md:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-8">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-brand-600">
              Step 1 · Account Recovery
            </span>
            <h1 className="font-display text-4xl font-semibold text-neutral-900">
              Securely reset your password
            </h1>
            <p className="text-sm text-neutral-600">
              We&apos;ll verify your identity via registered email or phone, enforce
              policy-based complexity, and guide you back into your workspace.
            </p>
          </div>

          <form className="grid gap-6">
            <label className="flex flex-col gap-2 text-sm text-neutral-700">
              Registered email or mobile number
              <input
                type="text"
                name="identifier"
                placeholder="Email or phone number"
                required
                className="focus-outline w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900"
              />
            </label>

            <div className="rounded-2xl border border-dashed border-brand-200 px-5 py-4 text-xs text-neutral-500">
              Reset links expire in 15 minutes. You can also trigger a one-time OTP
              for immediate authentication and set a new password inline.
            </div>

            <button
              type="submit"
              className="focus-outline inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              <KeyRound className="size-4" aria-hidden="true" />
              Send recovery link
            </button>
          </form>

          <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-6 py-5 text-sm text-neutral-600">
            <h2 className="text-sm font-semibold text-neutral-900">Need a faster path?</h2>
            <ul className="mt-3 space-y-2">
              <li>• Use adaptive MFA challenge to unlock immediately.</li>
              <li>• Ask your organization admin for delegated recovery.</li>
              <li>• Ping AviCure trust desk for urgent care overrides.</li>
            </ul>
          </div>
        </section>

        <aside className="rounded-3xl border border-brand-200/60 bg-brand-50/50 p-8 text-sm text-neutral-700">
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-1 size-5 text-brand-600" aria-hidden="true" />
              <div>
                <p className="font-semibold text-neutral-900">Security checklist</p>
                <p className="mt-1 text-neutral-600">
                  Passwords must be 14+ characters, include two character classes, and
                  avoid last 5 previous combinations.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BadgeCheck className="mt-1 size-5 text-brand-600" aria-hidden="true" />
              <div>
                <p className="font-semibold text-neutral-900">
                  Compliant with HIPAA & DISHA
                </p>
                <p className="mt-1 text-neutral-600">
                  All recovery events are immutably logged with IP, device fingerprint,
                  and actor metadata.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
