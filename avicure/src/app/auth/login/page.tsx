import Link from "next/link";
import {
  ArrowLeft,
  Fingerprint,
  Mail,
  Phone,
  Shield,
  Smartphone,
} from "lucide-react";

const socialProviders = [
  {
    label: "Continue with Google",
    icon: (
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        className="text-neutral-600"
      >
        <path
          fill="currentColor"
          d="M21.35 11.1h-9v2.92h5.52c-.24 1.6-1.65 4.7-5.52 4.7A6.37 6.37 0 0 1 6 12a6.37 6.37 0 0 1 6.35-6.35a5.93 5.93 0 0 1 4.14 1.6l2.18-2.18A9 9 0 0 0 12.38 3A9.38 9.38 0 1 0 21.35 12c0-.62-.05-.9-.1-1Z"
        />
      </svg>
    ),
  },
  {
    label: "Continue with Apple",
    icon: (
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        className="text-neutral-600"
      >
        <path
          fill="currentColor"
          d="M16.365 1.43c0 1.14-.418 2.09-1.254 2.85c-.837.76-1.778 1.188-2.821 1.28c-.054-.137-.081-.301-.081-.494c0-1.087.396-2.007 1.19-2.76C14.194 1.55 15.168 1.11 16.213 1c.11.21.152.325.152.43M20.708 17.25c-.305.7-.67 1.345-1.097 1.936c-.577.815-1.05 1.38-1.416 1.695c-.566.52-1.173.79-1.819.81c-.466 0-1.03-.132-1.695-.4c-.668-.266-1.283-.398-1.848-.398c-.593 0-1.225.132-1.9.398c-.674.268-1.21.405-1.606.42c-.612.025-1.23-.248-1.859-.82c-.394-.347-.887-.932-1.48-1.758c-.635-.882-1.157-1.904-1.568-3.065c-.437-1.265-.655-2.494-.655-3.69c0-1.365.293-2.543.88-3.534a4.68 4.68 0 0 1 1.67-1.671C4.888 7.069 5.417 6.9 5.96 6.9c.466 0 1.078.152 1.836.458c.757.305 1.242.458 1.452.458c.16 0 .707-.17 1.64-.51c.879-.312 1.62-.442 2.224-.39c1.642.132 2.874.778 3.697 1.94c-1.469.889-2.2 2.14-2.2 3.755c0 1.253.457 2.297 1.374 3.129c.41.39.866.688 1.367.894c.5.206 1.031.33 1.594.37c-.128.372-.284.737-.47 1.096Z"
        />
      </svg>
    ),
  },
];

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center gap-10 px-6 py-16">
      <Link
        href="/"
        className="focus-outline inline-flex items-center gap-2 self-start text-sm font-semibold text-brand-600"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to role selection
      </Link>

      <div className="grid w-full gap-12 rounded-3xl border border-neutral-200 bg-white p-10 shadow-2xl lg:grid-cols-[1.1fr_0.9fr]">
        <section aria-labelledby="auth-heading" className="space-y-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-700">
              Secure authentication
            </span>
            <h1
              id="auth-heading"
              className="mt-5 font-display text-4xl font-semibold text-neutral-900"
            >
              Sign in or create your AviCure account
            </h1>
            <p className="mt-3 max-w-xl text-sm text-neutral-600">
              Choose your preferred channel. We combine email-password, phone OTP,
              and passwordless options to match your compliance posture.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-brand-100 bg-brand-50/40 p-6 text-sm text-brand-900">
              <h2 className="text-sm font-semibold text-brand-700">
                Returning users
              </h2>
              <p className="mt-2 text-neutral-600">
                Use email-password or phone OTP. Device fingerprinting and adaptive
                MFA protect every session.
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50/60 p-6 text-sm">
              <h2 className="text-sm font-semibold text-neutral-800">
                New to AviCure?
              </h2>
              <p className="mt-2 text-neutral-600">
                Sign up with social identity or create a healthcare compliant
                account with consent-based onboarding.
              </p>
            </div>
          </div>

          <form className="grid gap-6 rounded-2xl border border-neutral-200 p-6">
            <div className="grid gap-3 md:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm text-neutral-700">
                Email address
                <div className="relative">
                  <Mail
                    className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="focus-outline w-full rounded-xl border border-neutral-200 bg-white py-3 pl-10 pr-3 text-sm text-neutral-900"
                  />
                </div>
              </label>
              <label className="flex flex-col gap-2 text-sm text-neutral-700">
                Phone number
                <div className="relative">
                  <Phone
                    className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
                    aria-hidden="true"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                    className="focus-outline w-full rounded-xl border border-neutral-200 bg-white py-3 pl-10 pr-3 text-sm text-neutral-900"
                  />
                </div>
              </label>
            </div>
            <label className="flex flex-col gap-2 text-sm text-neutral-700">
              Password
              <div className="relative">
                <Fingerprint
                  className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
                  aria-hidden="true"
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  autoComplete="current-password"
                  required
                  className="focus-outline w-full rounded-xl border border-neutral-200 bg-white py-3 pl-10 pr-3 text-sm text-neutral-900"
                />
              </div>
            </label>
            <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
              <label className="inline-flex items-center gap-2 text-neutral-600">
                <input type="checkbox" className="size-4 rounded border-neutral-300" />
                Remember this device
              </label>
              <Link
                href="/auth/forgot-password"
                className="text-sm font-semibold text-brand-600"
              >
                Forgot password?
              </Link>
            </div>
            <button
              type="submit"
              className="focus-outline inline-flex items-center justify-center rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              Continue to dashboard
            </button>
          </form>

          <div className="space-y-4">
            <div className="flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-neutral-400">
              <span className="h-px flex-1 bg-neutral-200" aria-hidden="true" />
              OR USE PASSWORDLESS
              <span className="h-px flex-1 bg-neutral-200" aria-hidden="true" />
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {socialProviders.map((provider) => (
                <button
                  key={provider.label}
                  type="button"
                  className="focus-outline inline-flex items-center justify-center gap-3 rounded-xl border border-neutral-200 bg-white px-6 py-3 text-sm font-semibold text-neutral-600 transition hover:border-brand-200 hover:text-brand-700"
                >
                  {provider.icon}
                  {provider.label}
                </button>
              ))}
              <button
                type="button"
                className="focus-outline inline-flex items-center justify-center gap-3 rounded-xl border border-brand-200 bg-brand-500/10 px-6 py-3 text-sm font-semibold text-brand-700 transition hover:border-brand-300 hover:text-brand-800"
              >
                <Smartphone className="size-4" aria-hidden="true" />
                Send me a magic link
              </button>
            </div>
          </div>
        </section>

        <aside className="flex flex-col justify-between gap-8 rounded-3xl border border-neutral-200 bg-gradient-to-br from-brand-100/80 to-white p-8 text-sm text-neutral-700">
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <Shield className="mt-1 size-5 text-brand-600" aria-hidden="true" />
              <div>
                <p className="font-semibold text-neutral-900">Enterprise-grade security</p>
                <p className="mt-1 text-neutral-600">
                  Encrypted at rest and in transit. Supports SSO, SAML, and SCIM
                  provisioning for hospital networks.
                </p>
              </div>
            </div>
            <ul className="space-y-4 rounded-2xl border border-brand-200/60 bg-white/80 p-4">
              <li className="flex items-center justify-between gap-4">
                <span>Adaptive MFA</span>
                <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">
                  Enabled
                </span>
              </li>
              <li className="flex items-center justify-between gap-4">
                <span>Audit logs</span>
                <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">
                  Monitoring
                </span>
              </li>
              <li className="flex items-center justify-between gap-4">
                <span>Privacy & consent</span>
                <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">
                  Granular
                </span>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-neutral-900">Need assistance?</h2>
            <p className="mt-2 text-neutral-600">
              Contact the AviCure onboarding team via{" "}
              <a href="mailto:onboarding@avi.care" className="font-semibold text-brand-600">
                onboarding@avi.care
              </a>{" "}
              or reach out at{" "}
              <a href="tel:+918048809988" className="font-semibold text-brand-600">
                +91 80488 09988
              </a>
              .
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
