import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "@/config/site";
import { Analytics } from "@/components/Analytics";
import "./globals.css";
const heading = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-head",
  weight: "200 800",
  display: "swap",
});
const body = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "100 900",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.domain,
    title: site.title,
    description: site.description,
    siteName: site.name,
    images: [
      {
        url: "/images/social-preview.png",
        width: 1200,
        height: 630,
        alt: site.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/images/social-preview.png"],
  },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={heading.variable + " " + body.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
