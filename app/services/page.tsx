import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ServiceIcon,
} from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/services-data";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Our Services",
  description: `Explore all 5 core verticals of ${siteConfig.pronunciation}: Digital Marketing & Branding, Web & IT Solutions, Event Management, Photography & Videography, and Travel & Tourism with Trip Planning.`,
  alternates: {
    canonical: absoluteUrl("/services/"),
  },
};

export default function ServicesPage() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} Services`,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      url: absoluteUrl(`/services/${service.slug}/`),
    })),
  };

  return (
    <>
      <JsonLd data={itemListJsonLd} />

      <section className="bg-gradient-to-b from-slate-50 to-white pt-5 pb-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-widest text-dil-saffron-ink uppercase">
                {siteConfig.pronunciation}
              </p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-dil-navy sm:text-5xl">
                Five Pillars of Growth, Technology, Production &amp; Travel
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                Whether you need a complete IT &amp; software build, a
                high-impact brand launch, a seamlessly managed corporate event,
                cinematic photography &amp; videography, or bespoke trip
                planning—DIL brings every specialist to one table.
              </p>
            </div>
          </Reveal>

          <div className="mt-7 space-y-4 sm:mt-10 sm:space-y-8 lg:mt-12">
            {services.map((service, idx) => (
              <Reveal key={service.slug} delayMs={idx * 70}>
                <article className="group grid gap-5 rounded-3xl border border-slate-200 bg-white p-5 sm:gap-8 shadow-sm transition-all duration-300 hover:border-dil-navy/35 hover:shadow-xl sm:p-10 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-dil-navy/10 text-dil-navy transition-colors group-hover:bg-dil-navy group-hover:text-white">
                        <ServiceIcon name={service.icon} className="h-6 w-6" />
                      </span>
                      <span className="font-mono text-xs font-bold tracking-wider text-slate-500 uppercase">
                        0{idx + 1} / Vertical
                      </span>
                    </div>

                    <h2 className="mt-5 text-2xl font-extrabold text-dil-navy sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-sm font-semibold text-dil-saffron-ink">
                      {service.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {service.description}
                    </p>

                    <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:flex-wrap">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-dil-navy px-6 py-3 sm:py-2.5 text-sm font-semibold text-white transition-colors hover:bg-dil-saffron-ink"
                      >
                        Explore {service.shortTitle}
                        <ArrowRightIcon className="h-4 w-4" />
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 px-6 py-3 sm:py-2.5 text-sm font-semibold text-dil-navy transition-colors hover:bg-slate-50"
                      >
                        Request Quote
                      </Link>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4 sm:p-6 lg:col-span-5">
                    <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                      Key Capabilities
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.deliverables.map((del) => (
                        <li key={del.title} className="flex items-start gap-2.5">
                          <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-dil-green" />
                          <div>
                            <div className="text-sm font-semibold text-dil-navy">
                              {del.title}
                            </div>
                            <div className="text-xs leading-relaxed text-slate-600">
                              {del.detail}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
