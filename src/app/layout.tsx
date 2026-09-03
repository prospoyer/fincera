import type { Metadata, Viewport } from "next";
import { Figtree, IBM_Plex_Mono } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import { JsonLd } from "@/components/seo/json-ld";
import "./globals.css";

/*
  One sans carrying display and body, with a mono for the supporting voice —
  the structure the reference sites actually use.

  Checked against their live CSS rather than assumed: Ottit runs Apfel Grotezk
  with IBM Plex Mono under the headline, Bench runs Circular Std, Stripe runs
  Söhne, Mercury runs a commissioned face. All four are licensed commercial
  type, which is a real part of why those pages read the way they do.

  Figtree is the free choice made after comparing eight candidates in this
  site's own copy at its own sizes. It is open and even enough to carry long
  body copy without tiring, and clean enough at 4rem that the display/body
  split can come from weight and optical size rather than from a second
  typeface.

  IBM Plex Mono is the small-print voice, and it is the exact mono Ottit uses:
  figures, dates, labels, the short line under a heading. Reserved for data and
  measurement, never worn as a costume for "technical".

  This replaces Plus Jakarta Sans and Space Mono, which were carrying both
  roles with no argument behind either.

  No `weight` array on Figtree: it ships variable, and asking next/font for
  named static instances requests URLs Google does not serve — that is what
  took the page to a 500 when Geist was set the same way. Omitting it pulls the
  whole axis, which is what we want anyway.
*/
const figtree = Figtree({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const figtreeBody = Figtree({
  variable: "--font-source",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | Dedicated Bookkeeping & CPA Oversight, US-Wide`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  metadataBase: new URL(siteConfig.url),
  category: "Accounting",
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  icons: {
    icon: [
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/brand/icon-192.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/brand/favicon-32.png",
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Dedicated bookkeeping and CPA oversight for US businesses`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#faf8f3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${figtreeBody.variable} ${plexMono.variable} h-full overflow-x-hidden`}
    >
      <body className="min-h-full w-full overflow-x-hidden">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
