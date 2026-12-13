import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ServiceIcon,
} from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { faqs, processSteps, services, stats } from "@/lib/services-data";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `${siteConfig.name} | ${siteConfig.pronunciation}`,
  description: siteConfig.description,
  alternates: {
    canonical: absoluteUrl("/"),
  },
};

const marqueeItems = [
  "Digital Marketing & Branding",
  "Photography & Videography",
  "Web & IT Solutions",
  "Full-Stack IT Services",
  "Event Management",
  "Travel & Tourism",
  "Bespoke Trip Planning",
  "We are DIL (Digital India Line)",
];

const accentBadgeMap = {
  saffron: "bg-orange-50 text-dil-saffron border-orange-200/80",
  navy: "bg-blue-50 text-dil-navy border-blue-200/80",
  green: "bg-emerald-50 text-dil-green border-emerald-200/80",
};

const accentBorderHoverMap = {
  saffron: "hover:border-dil-saffron/50",
  navy: "hover:border-dil-navy/50",
  green: "hover:border-dil-green/50",
};

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqJsonLd} />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white pt-5 pb-10 sm:py-14 lg:py-16">
        {/* Subtle ambient background glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-24 h-96 w-96 rounded-full bg-dil-saffron/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-16 h-96 w-96 rounded-full bg-dil-green/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-dil-navy/5 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Reveal delayMs={0}>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-dil-navy shadow-sm sm:text-sm">
                <span>{siteConfig.pronunciation}</span>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <h1 className="mt-5 sm:mt-6 text-4xl font-extrabold tracking-tight text-dil-navy sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                Where Digital Craft Meets{" "}
                <span className="tricolor-gradient-text">
                  Real&#8209;World Experiences
                </span>
              </h1>
            </Reveal>

            <Reveal delayMs={160}>
              <p className="mt-4 max-w-2xl sm:mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
                From high-converting{" "}
                <strong className="font-semibold text-dil-navy">
                  Digital Marketing
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-dil-navy">
                  Visual Production
                </strong>{" "}
                to{" "}
                <strong className="font-semibold text-dil-navy">
                  Web &amp; IT Solutions
                </strong>
                , unforgettable{" "}
                <strong className="font-semibold text-dil-navy">
                  Events, and Custom Trip Planning
                </strong>
                <br />
                DIL is your single, dependable partner built in India for the
                world.
              </p>
            </Reveal>

            <Reveal delayMs={240}>
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  href="/services"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-dil-navy px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-dil-saffron-ink hover:shadow-lg"
                >
                  Explore Our Services
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-dil-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-dil-navy hover:bg-slate-50"
                >
                  Book a Consultation
                </Link>
              </div>
            </Reveal>

            <Reveal delayMs={320}>
              <div className="mt-6 flex flex-col gap-2.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2 text-xs font-medium text-slate-500 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircleIcon className="h-4 w-4 text-dil-green" />
                  Pan-India Execution
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircleIcon className="h-4 w-4 text-dil-saffron" />
                  End-to-End IT &amp; Creative
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircleIcon className="h-4 w-4 text-dil-navy" />
                  Bespoke Trip Planning
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right Showcase Card featuring DIL Logo & Floating Pills */}
          <div className="lg:col-span-5">
            <Reveal delayMs={150} direction="left">
              <div className="relative mx-auto max-w-md">
                {/* Animated pulse ring */}
                <div
                  aria-hidden="true"
                  className="animate-pulse-ring absolute -inset-3 rounded-[2rem] border-2 border-dil-saffron/30"
                />
                <div
                  aria-hidden="true"
                  className="animate-pulse-ring-delayed absolute -inset-3 rounded-[2rem] border-2 border-dil-green/30"
                />
                <div className="relative rounded-[2rem] border border-slate-200/90 bg-white p-5 shadow-2xl sm:p-8 sm:pb-10 shadow-dil-navy/10">
                  <div className="tricolor-bar mb-5 h-1.5 sm:mb-6 w-24 rounded-full" />
                  <div className="animate-float-slow flex items-center justify-center overflow-hidden rounded-2xl bg-slate-50/90 p-4">
                    <Image
                      src={siteConfig.logos.transparent}
                      alt={`${siteConfig.pronunciation} Brand Mark`}
                      width={600}
                      height={300}
                      priority
                      className="h-44 w-auto scale-[1.65] object-contain sm:h-52"
                    />
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2.5 text-xs sm:mt-6 font-semibold">
                    <Link
                      href="/services/digital-marketing-and-branding"
                      className="rounded-xl border border-orange-200/80 bg-orange-50/70 flex items-center justify-center px-2 py-2 text-center text-balance sm:block sm:px-3 sm:text-left text-dil-saffron-ink transition-transform hover:-translate-y-0.5"
                    >
                      Marketing &amp; Branding
                    </Link>
                    <Link
                      href="/services/event-management"
                      className="rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center px-2 py-2 text-center text-balance sm:block sm:px-3 sm:text-left text-slate-700 transition-transform hover:-translate-y-0.5"
                    >
                      Event Management
                    </Link>
                    <Link
                      href="/services/web-and-software-development"
                      className="rounded-xl border border-blue-200/80 bg-blue-50/70 flex items-center justify-center px-2 py-2 text-center text-balance sm:block sm:px-3 sm:text-left text-dil-navy transition-transform hover:-translate-y-0.5"
                    >
                      Web &amp; IT Solutions
                    </Link>
                    <Link
                      href="/services/travel-and-tourism"
                      className="rounded-xl border border-emerald-200/80 bg-emerald-50/70 flex items-center justify-center px-2 py-2 text-center text-balance sm:block sm:px-3 sm:text-left text-dil-green-ink transition-transform hover:-translate-y-0.5"
                    >
                      Travel &amp; Trip Planning
                    </Link>
                  </div>
                </div>

                {/* Floating badge */}
                <div className="animate-float-delayed absolute -right-4 -top-4 hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lg sm:block">
                  <p className="whitespace-nowrap text-sm font-bold text-dil-navy">
                    1 Unified Agency
                  </p>
                  <p className="mt-0.5 whitespace-nowrap text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    Endless Possibilities
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Infinite Marquee Strip */}
      <div className="overflow-hidden border-y border-slate-200 bg-dil-navy py-3.5 text-white">
        <div className="animate-marquee flex items-center gap-8">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex items-center gap-8 whitespace-nowrap text-xs font-semibold tracking-wider uppercase sm:text-sm"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-dil-saffron" />
            </span>
          ))}
        </div>
      </div>

      {/* 5 Core Services Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-dil-saffron-ink uppercase">
              What We Do
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
              Five Specialized Verticals. Zero Fragmentation.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Each vertical is led by its own team of specialists, and they all
              work as one. Your brand, technology, events, content, and travel
              stay aligned from start to finish.
            </p>
          </div>
        </Reveal>

        <div className="mt-7 sm:mt-10 lg:mt-12 grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal
              key={service.slug}
              delayMs={index * 70}
              className={index === 4 ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <Link
                href={`/services/${service.slug}`}
                className={`group flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${accentBorderHoverMap[service.accent]}`}
              >
                <div>
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${accentBadgeMap[service.accent]} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <ServiceIcon name={service.icon} className="h-6 w-6" />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-dil-navy transition-colors group-hover:text-dil-saffron-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs font-medium text-slate-600">
                    {service.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2">
                        <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-dil-green" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-dil-navy group-hover:text-dil-saffron-ink">
                  Explore {service.shortTitle}
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Impact Stats & Why DIL */}
      <section className="bg-slate-50 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-xs font-bold tracking-widest text-dil-saffron-ink uppercase">
                  Why Choose DIL
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
                  Built with Heart. Driven by Execution.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  We pronounce it{" "}
                  <strong className="text-dil-navy">
                    We are DIL — Digital India Line
                  </strong>
                  . In Hindi, <em>Dil</em> means heart—and that is exactly how
                  we approach every line of code, every brand story, every live
                  stage, and every journey we plan.
                </p>
                <Link
                  href="/about"
                  className="mt-4 inline-flex items-center gap-2 py-2 text-sm font-semibold text-dil-navy transition-colors hover:text-dil-saffron-ink"
                >
                  Read Our Story
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-7">
              {stats.map((stat, idx) => (
                <Reveal key={stat.label} delayMs={idx * 80}>
                  <div className="rounded-3xl border h-full border-slate-200/80 bg-white p-5 sm:p-7 shadow-sm transition-transform duration-300 hover:-translate-y-1">
                    <div
                      className={`text-4xl font-extrabold tracking-tight sm:text-5xl ${
                        stat.accent === "saffron"
                          ? "text-dil-saffron-ink"
                          : stat.accent === "green"
                            ? "text-dil-green-ink"
                            : "text-dil-navy"
                      }`}
                    >
                      {stat.value}
                    </div>
                    <p className="mt-2 text-sm font-semibold text-slate-600">
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How We Work (4-Step Process) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-widest text-dil-saffron-ink uppercase">
              Our Process
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
              From Idea to Impact in Four Clear Steps
            </h2>
          </div>
        </Reveal>

        <div className="mt-7 sm:mt-10 lg:mt-12 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {processSteps.map((step, idx) => (
            <Reveal key={step.number} delayMs={idx * 90}>
              <div className="relative h-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 transition-all duration-300 hover:border-dil-navy/40 hover:shadow-md">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-dil-navy font-mono text-sm font-bold text-white">
                  {step.number}
                </span>
                <h3 className="mt-4 text-lg font-bold text-dil-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-slate-50 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <p className="text-xs font-bold tracking-widest text-dil-saffron-ink uppercase">
                Frequently Asked Questions
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
                Everything You Need to Know About DIL
              </h2>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="mt-7 sm:mt-10 lg:mt-12">
            <FaqAccordion items={faqs} />
          </Reveal>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.25rem] bg-dil-navy px-5 py-10 text-center text-white shadow-2xl sm:px-12 sm:py-16">
            <div className="tricolor-bar absolute left-0 top-0 h-1.5 w-full" />
            <p className="text-xs font-bold tracking-widest text-dil-saffron uppercase">
              {siteConfig.pronunciation}
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready to Build, Market, Celebrate, Capture, or Explore?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Tell us what you are planning next—our team will respond with a
              clear roadmap and tailored proposal.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-dil-saffron-ink px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-700"
              >
                Start a Conversation
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                View All Services
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
