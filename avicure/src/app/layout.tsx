import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: "AviCure | Intelligent Healthcare Super-App",
  description:
    "AviCure delivers a unified digital health experience for patients, doctors, labs, hospitals, and administrators.",
  keywords: [
    "healthcare",
    "patient portal",
    "telemedicine",
    "hospital management",
    "digital health",
  ],
  openGraph: {
    title: "AviCure Healthcare Super-App",
    description:
      "Modern, accessible healthcare super-app connecting patients, doctors, labs, hospitals, and administrators.",
    url: "https://agentic-9c2fe299.vercel.app",
    siteName: "AviCure",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "AviCure multi-role healthcare platform",
      },
    ],
  },
  metadataBase: new URL("https://agentic-9c2fe299.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${sora.variable} bg-[var(--background)] text-[var(--foreground)] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
