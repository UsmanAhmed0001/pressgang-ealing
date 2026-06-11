import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Press Gang Ealing — Premium Dry Cleaning & Laundry Collection",
  description:
    "Ealing's most trusted premium dry cleaning service. Free door-to-door collection & delivery. 48-hour turnaround. Eco-certified. Trusted for 20+ years across W5.",
  keywords: [
    "dry cleaning Ealing",
    "laundry collection Ealing",
    "dry cleaning London W5",
    "wedding dress cleaning",
    "same day dry cleaning Ealing",
    "laundry delivery Ealing",
    "Press Gang Ealing",
  ],
  authors: [{ name: "Press Gang Ealing", url: "https://pressgangealing.co.uk" }],
  openGraph: {
    title: "Press Gang Ealing — Premium Dry Cleaning",
    description:
      "Free door-to-door collection & delivery. 48-hour turnaround. Eco-certified. Trusted for 20+ years in Ealing.",
    type: "website",
    locale: "en_GB",
    url: "https://pressgangealing.co.uk",
    siteName: "Press Gang Ealing",
  },
  twitter: {
    card: "summary_large_image",
    title: "Press Gang Ealing — Premium Dry Cleaning",
    description:
      "Free door-to-door collection & delivery. 48-hour turnaround. Eco-certified.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://pressgangealing.co.uk",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A1628",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Helps prevent accidental zooming on mobile
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      {/* Added overflow-x-hidden to absolutely prevent horizontal bleed */}
      <body className="antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
