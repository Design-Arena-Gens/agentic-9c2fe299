import Link from "next/link";
import { ArrowLeft, Clock, LockKeyhole, MailCheck } from "lucide-react";

export default function VerifyPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col gap-8 px-6 py-16">
      <Link
        href="/auth/login"
        className="focus-outline inline-flex items-center gap-2 text-sm font-semibold text-brand-600"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to authentication
      </Link>

      <section className="rounded-3xl border border-brand-100 bg-white p-10 shadow-2xl">
        <div className="mx-auto flex max-w-lg flex-col gap-8 text-center">
          <span className="mx-auto inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-brand-600">
            Step 2 · Verification
          </span>
          <div className="space-y-3">
            <h1 className="font-display text-4xl font-semibold text-neutral-900">
              Check your inbox for the security code
            </h1>
            <p className="text-sm text-neutral-600">
              Enter the 6-digit passcode sent to <strong>megha@avi.care</strong> and
              +91 98765 43210. This code expires in 10 minutes for your security.
            </p>
          </div>

          <form className="grid gap-6">
            <fieldset className="grid grid-cols-6 gap-3">
              <legend className="sr-only">One time password</legend>
              {Array.from({ length: 6 }, (_, index) => (
                <input
                  key={index}
                  inputMode="numeric"
                  maxLength={1}
                  required
                  className="focus-outline h-14 rounded-2xl border border-neutral-200 bg-white text-center text-xl font-semibold tracking-widest text-neutral-900"
                  aria-label={`Digit ${index + 1}`}
                />
              ))}
            </fieldset>
            <button
              type="submit"
              className="focus-outline inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              <LockKeyhole className="size-4" aria-hidden="true" />
              Verify & continue
            </button>
          </form>

          <div className="rounded-2xl border border-dashed border-brand-200/60 bg-brand-50/40 px-6 py-5 text-sm text-neutral-600">
            <div className="mx-auto flex max-w-xs flex-col gap-4">
              <div className="flex items-center justify-center gap-2 text-brand-700">
                <Clock className="size-4" aria-hidden="true" />
                Code expires in <span className="font-semibold">08:42</span>
              </div>
              <button
                type="button"
                className="focus-outline inline-flex items-center justify-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-brand-600 transition hover:border-brand-300"
              >
                resend code
              </button>
              <p>
                Didn&apos;t receive the email? Check your spam folder or request a
                voice call.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 text-xs text-neutral-500">
            <MailCheck className="size-4" aria-hidden="true" />
            <p>
              AviCure uses adaptive MFA and device intelligence to keep your health
              data secure.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
