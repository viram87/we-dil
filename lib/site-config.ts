const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://digitalindialine.com";
const normalizedSiteUrl = rawSiteUrl.replace(/\/+$/, "");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME?.trim() || "DIL — Digital India Line",
  shortName: process.env.NEXT_PUBLIC_SHORT_NAME?.trim() || "DIL",
  pronunciation:
    process.env.NEXT_PUBLIC_PRONUNCIATION?.trim() ||
    "We are DIL (Digital India Line)",
  url: normalizedSiteUrl,
  basePath,
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION?.trim() ||
    "We are DIL (Digital India Line) — a multidisciplinary Indian agency delivering Digital Marketing & Branding, Web & IT Solutions, Event Management, Photography & Videography, and Travel & Tourism with bespoke Trip Planning.",
  keywords: [
    "DIL",
    "Digital India Line",
    "We are DIL",
    "Digital Marketing India",
    "Branding Agency",
    "Web Development",
    "Software Development",
    "Web and IT Solutions",
    "IT Services India",
    "Event Management",
    "Photography and Videography",
    "Travel and Tourism",
    "Trip Planning India",
  ],
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "info@wearedil.com",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "+91 98765 43210",
    address:
      process.env.NEXT_PUBLIC_CONTACT_ADDRESS?.trim() ||
      "New Delhi, India — Serving Pan-India & Global Clients",
  },
  social: {
    // Set in .env.local — the link is hidden when the variable is empty.
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() || "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || "",
    youtube:
      process.env.NEXT_PUBLIC_YOUTUBE_URL?.trim() ||
      "https://youtube.com/@digitalindialine",
    twitterHandle:
      process.env.NEXT_PUBLIC_TWITTER_HANDLE?.trim() || "@digitalindialine",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || "",
  },
  icons: {
    favicon: `${basePath}/favicon.ico`,
    icon: `${basePath}/icon.png`,
    apple: `${basePath}/apple-icon.png`,
  },
  logos: {
    transparent: `${basePath}/Digital_India_Line_6000px_Transparent.png`,
    solid: `${basePath}/Digital_India_Line_6000px.jpg`,
    ogImage: `${normalizedSiteUrl}${basePath}/Digital_India_Line_6000px.jpg`,
  },
} as const;

export function absoluteUrl(path = "/"): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${siteConfig.basePath}${cleanPath}`;
}
