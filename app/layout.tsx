import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { absoluteUrl, siteConfig } from "@/lib/site-config";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#08245B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.pronunciation}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  icons: {
    icon: [
      { url: siteConfig.icons.favicon, sizes: "32x32", type: "image/x-icon" },
      { url: siteConfig.icons.icon, sizes: "192x192", type: "image/png" },
    ],
    shortcut: siteConfig.icons.favicon,
    apple: [
      { url: siteConfig.icons.apple, sizes: "180x180", type: "image/png" },
    ],
  },
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: absoluteUrl("/"),
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.pronunciation}`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.logos.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.pronunciation} — Official Brand Logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.pronunciation}`,
    description: siteConfig.description,
    creator: siteConfig.social.twitterHandle,
    images: [siteConfig.logos.ogImage],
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
  ...(siteConfig.verification.google
    ? { verification: { google: siteConfig.verification.google } }
    : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    alternateName: [siteConfig.shortName, "Digital India Line", siteConfig.pronunciation],
    url: absoluteUrl("/"),
    logo: siteConfig.logos.ogImage,
    description: siteConfig.description,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
      streetAddress: siteConfig.contact.address,
    },
    sameAs: [
      siteConfig.social.instagram,
      siteConfig.social.linkedin,
      siteConfig.social.youtube,
    ].filter(Boolean),
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: siteConfig.pronunciation,
    url: absoluteUrl("/"),
  };

  return (
    <html
      lang="en"
      className="h-full antialiased"
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-full flex-col bg-white text-slate-900">
        <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
