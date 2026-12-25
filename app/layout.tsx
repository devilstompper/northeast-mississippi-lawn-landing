import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { site } from "@/lib/site";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | ${site.slogan}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Residential and commercial lawn maintenance plus landscape design across North Mississippi and Southwest Tennessee. Get a free quote from Northeast Mississippi Lawn Care Services.",
  applicationName: site.name,
  keywords: [
    "lawn care",
    "lawn maintenance",
    "landscape design",
    "North Mississippi",
    "Southwest Tennessee",
    site.name,
  ],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: `${site.name} | ${site.slogan}`,
    description:
      "Local lawn care for homes and businesses across North Mississippi and Southwest Tennessee.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-ink">{children}</body>
    </html>
  );
}
