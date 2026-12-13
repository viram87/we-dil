import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ServiceIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { services, stats } from "@/lib/services-data";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.pronunciation} — our story, values, and how we unite Digital Marketing, Photography & Videography, Web & IT Solutions, Event Management, and Travel & Tourism.`,
  alternates: {
    canonical: absoluteUrl("/about/"),
  },
};

const values = [
  {
    title: "Heart in Every Detail",
    description:
      "Our name DIL reflects our belief: great work comes from caring deeply about outcomes, aesthetics, and people.",
  },
  {
    title: "Single-Partner Simplicity",
    description:
      "Instead of juggling five different vendors, clients get one cohesive team across tech, marketing, media, events, and travel.",
  },
  {
    title: "Built in India, Ready for the World",
    description:
      "Rooted in Indian hospitality, agility, and engineering rigor—serving ambitious brands and travelers everywhere.",
  },
];

export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${siteConfig.name}`,
    url: absoluteUrl("/about/"),
    mainEntity: {
      "@type": "Organization",
      name: siteConfig.name,
      alternateName: siteConfig.pronunciation,
    },
  };

  return (
    <>
      <JsonLd data={aboutJsonLd} />

      <section className="overflow-x-clip bg-gradient-to-b from-slate-50 to-white pt-5 pb-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-xs font-bold tracking-widest text-dil-saffron-ink uppercase">
                  Who We Are
                </p>
                <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-dil-navy sm:text-5xl">
                  {siteConfig.pronunciation}
                </h1>

                <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                  <strong className="text-dil-navy">
                    DIL (Digital India Line)
                  </strong>{" "}
                  is a multi-vertical company driven by innovation, creativity,
                  and technology. We bring together digital marketing, IT
                  solutions, event management, creative media, and travel
                  services under one roof. Our mission is to help businesses
                  establish a strong digital presence, streamline operations,
                  create memorable experiences, tell compelling stories, and
                  explore new destinations through innovative, reliable, and
                  customer-focused solutions.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                  <Link
                    href="/services"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-dil-navy px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-dil-saffron-ink"
                  >
                    Explore Our Services
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-dil-navy transition-colors hover:bg-slate-50"
                  >
                    Work With Us
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delayMs={120}>
                <div className="relative mx-auto aspect-square w-full max-w-[260px] sm:max-w-sm">
                  {/* Rotating tricolor glow */}
                  <div
                    aria-hidden
                    className="animate-spin-slow absolute inset-4 rounded-full opacity-70 bg-[conic-gradient(from_210deg,rgba(244,121,32,0.45),rgba(255,255,255,0)_30%,rgba(11,148,68,0.4)_55%,rgba(255,255,255,0)_80%,rgba(244,121,32,0.45))] blur-2xl"
                  />
                  {/* Outer ring with orbiting dots */}
                  <div
                    aria-hidden
                    className="absolute inset-0 rounded-full border border-slate-300/60"
                  />
                  <div
                    aria-hidden
                    className="animate-spin-slower-reverse absolute inset-0"
                  >
                    <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-dil-saffron shadow-[0_0_12px_rgba(244,121,32,0.8)]" />
                    <span className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-dil-green shadow-[0_0_12px_rgba(11,148,68,0.8)]" />
                  </div>
                  {/* Emblem: tricolor rim + pearl face */}
                  <div className="absolute inset-[9%] rounded-full bg-[conic-gradient(from_200deg,#f47920,#ffffff_33%,#0b9444_66%,#f47920)] p-[2px] shadow-[0_20px_40px_-25px_rgba(8,36,91,0.25)]">
                    <div className="flex h-full w-full items-center justify-center rounded-full relative bg-[radial-gradient(circle_at_50%_38%,#ffffff_0%,#f8fafc_55%,#edf1f7_100%)] shadow-[inset_0_-12px_28px_rgba(8,36,91,0.06)]">
                      <div
                        aria-hidden
                        className="absolute inset-[6%] rounded-full border border-slate-200/80"
                      />
                      <div className="relative w-[78%]">
                        <Image
                          src={siteConfig.logos.transparent}
                          alt={`${siteConfig.pronunciation} Official Emblem`}
                          width={800}
                          height={600}
                          priority
                          className="h-auto w-full object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-0 pb-10 sm:py-14 lg:py-16">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
            Our Guiding Principles
          </h2>
        </Reveal>
        <div className="mt-7 sm:mt-10 lg:mt-12 grid gap-4 sm:gap-6 md:grid-cols-3">
          {values.map((val, idx) => (
            <Reveal key={val.title} delayMs={idx * 80}>
              <div className="h-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                <div className="tricolor-bar mb-4 h-1 w-14 rounded-full" />
                <h3 className="text-lg font-bold text-dil-navy">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {val.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats + Verticals Summary */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-0 pb-10 sm:py-14 lg:py-16">
        <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-bold tracking-widest text-dil-saffron-ink uppercase">
              By the Numbers
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
              One team, measurable impact
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Every campaign, launch, event and trip adds to a track record
              built on getting the details right.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:col-span-7">
            {stats.map((stat, idx) => (
              <Reveal key={stat.label} delayMs={idx * 70} className="h-full">
                <div className="h-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                  <div
                    aria-hidden
                    className="tricolor-bar mb-5 h-1 w-10 rounded-full"
                  />
                  <p className="text-4xl font-extrabold tracking-tight text-dil-navy sm:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-600">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-0 pb-10 sm:py-14 lg:py-16">
        <Reveal delayMs={120}>
          <div className="relative overflow-clip rounded-[2rem] border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/80 px-4 py-6 shadow-[0_20px_50px_-20px_rgba(8,36,91,0.15)] sm:p-10 lg:p-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-dil-saffron/10 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-dil-green/10 blur-3xl"
            />

            <div className="relative mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-dil-saffron-ink shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-dil-saffron" />
                What we do
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
                Our 5 Integrated Divisions
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-balance text-slate-600 sm:text-base">
                One partner, five specialist teams — working together so your
                brand, tech, events, content and travel stay in sync.
              </p>
            </div>

            <div className="relative mt-7 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-6 xl:grid-cols-5">
              {services.map((s, idx) => {
                const accent = {
                  saffron: {
                    bar: "bg-dil-saffron",
                    tint: "from-orange-50/30",
                    icon: "bg-orange-100/80 text-dil-saffron ring-orange-200/70",
                    text: "text-dil-saffron-ink",
                    hoverBorder: "hover:border-dil-saffron/40",
                  },
                  navy: {
                    bar: "bg-dil-navy",
                    tint: "from-blue-50/30",
                    icon: "bg-blue-100/80 text-dil-navy ring-blue-200/70",
                    text: "text-dil-navy",
                    hoverBorder: "hover:border-dil-navy/40",
                  },
                  green: {
                    bar: "bg-dil-green",
                    tint: "from-emerald-50/30",
                    icon: "bg-emerald-100/80 text-dil-green ring-emerald-200/70",
                    text: "text-dil-green-ink",
                    hoverBorder: "hover:border-dil-green/40",
                  },
                }[s.accent];

                return (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-b ${accent.tint} to-white p-5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl hover:shadow-slate-900/10 ${accent.hoverBorder} active:scale-[0.98] ${
                      idx < 3
                        ? "lg:col-span-2 xl:col-span-1"
                        : idx === 3
                          ? "lg:col-span-3 xl:col-span-1"
                          : "sm:col-span-2 lg:col-span-3 xl:col-span-1"
                    }`}
                  >
                    <span
                      className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${accent.bar}`}
                    />

                    <div className="flex items-start justify-between">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${accent.icon}`}
                      >
                        <ServiceIcon name={s.icon} className="h-6 w-6" />
                      </span>
                      <span className="text-xs font-bold tabular-nums text-slate-300">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-5 text-base font-bold leading-snug text-dil-navy text-balance">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                      {s.tagline}
                    </p>

                    <span
                      className={`mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold ${accent.text}`}
                    >
                      Explore
                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
