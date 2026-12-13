import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { CopyButton } from "@/components/CopyButton";
import {
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.pronunciation} for Digital Marketing, Web & IT Solutions, Event Management, Photography & Videography, or Travel & Trip Planning.`,
  alternates: {
    canonical: absoluteUrl("/contact/"),
  },
};

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.name}`,
    url: absoluteUrl("/contact/"),
  };

  return (
    <>
      <JsonLd data={contactJsonLd} />

      <section className="bg-gradient-to-b from-slate-50 to-white pt-5 pb-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-dil-saffron-ink uppercase">
                Let&apos;s Connect
              </p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-dil-navy sm:text-5xl">
                Start Something Great with DIL
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Have a brand to grow, software to build, an event to host, a
                shoot to direct, or a trip to plan? Drop us a note and our team
                will get right back to you.
              </p>
            </div>
          </Reveal>

          <div className="mt-7 grid gap-4 sm:mt-10 sm:gap-10 lg:mt-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <Reveal delayMs={80} className="h-full">
                <div className="h-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-10">
                  <ContactForm />
                </div>
              </Reveal>
            </div>

            <div className="min-w-0 space-y-6 lg:col-span-5">
              <Reveal delayMs={140} className="h-full">
                <div className="h-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-10">
                  <div className="tricolor-bar mb-5 h-1 w-16 rounded-full" />
                  <h2 className="text-lg font-bold text-dil-navy">
                    Direct Contact
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {siteConfig.pronunciation}
                  </p>

                  <div className="mt-5 space-y-3 sm:mt-6 sm:space-y-5">
                    <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:border-dil-navy/30">
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="flex min-w-0 flex-1 items-start gap-3"
                      >
                        <MailIcon className="mt-0.5 h-5 w-5 shrink-0 text-dil-saffron" />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-500 uppercase">
                            Email
                          </div>
                          <div className="truncate text-sm font-semibold text-dil-navy">
                            {siteConfig.contact.email}
                          </div>
                        </div>
                      </a>
                      <CopyButton
                        value={siteConfig.contact.email}
                        label="email address"
                      />
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:border-dil-navy/30">
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                        className="flex min-w-0 flex-1 items-start gap-3"
                      >
                        <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-dil-green" />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-500 uppercase">
                            Phone / WhatsApp
                          </div>
                          <div className="truncate text-sm font-semibold text-dil-navy">
                            {siteConfig.contact.phone}
                          </div>
                        </div>
                      </a>
                      <CopyButton
                        value={siteConfig.contact.phone}
                        label="phone number"
                      />
                    </div>

                    <div className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                      <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-dil-navy" />
                      <div>
                        <div className="text-xs font-semibold text-slate-500 uppercase">
                          Location
                        </div>
                        <div className="text-sm font-semibold text-dil-navy">
                          {siteConfig.contact.address}
                        </div>
                      </div>
                    </div>
                  </div>

                  {(siteConfig.social.instagram ||
                    siteConfig.social.linkedin) && (
                    <div className="mt-6 border-t border-slate-100 pt-5">
                      <div className="text-xs font-semibold text-slate-500 uppercase">
                        Connect With Us
                      </div>
                      <div className="mt-3 flex flex-wrap gap-3">
                        {siteConfig.social.instagram && (
                          <a
                            href={siteConfig.social.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-dil-navy transition-colors hover:border-dil-saffron/50 hover:bg-orange-50/50 hover:text-dil-saffron-ink"
                          >
                            <InstagramIcon className="h-4 w-4 text-dil-saffron" />
                            <span>Instagram</span>
                          </a>
                        )}
                        {siteConfig.social.linkedin && (
                          <a
                            href={siteConfig.social.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-dil-navy transition-colors hover:border-dil-navy/50 hover:bg-blue-50/50"
                          >
                            <LinkedInIcon className="h-4 w-4 text-dil-navy" />
                            <span>LinkedIn</span>
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
