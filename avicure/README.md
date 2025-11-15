## AviCure · Healthcare Super-App

AviCure is a production-ready blueprint for a unified healthcare super-app with tailored experiences for patients, doctors, labs, hospitals, and administrators. The interface is built with Next.js (App Router), TypeScript, and Tailwind CSS and is optimised for deployment on Vercel.

### Features

- **Role-based panels** covering patient journeys, clinician dashboards, diagnostic control towers, hospital command centres, and administrative control rooms.
- **End-to-end onboarding** including multi-factor authentication, OTP verification, profile setup, and password recovery.
- **Healthcare-first UI** with modern cards, actionable insights, scheduled workflows, and mock integration points (PayU, EHR, logistics).
- **Accessibility** focused with semantic structure, focus-visible outlines, and WCAG-friendly colour contrast.

### Getting Started

```bash
npm install
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
```

### Deploy

Use the Vercel CLI to deploy as instructed:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-9c2fe299
```
