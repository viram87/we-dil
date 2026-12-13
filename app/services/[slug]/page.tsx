import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ServiceIcon,
} from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/services-data";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.title,
    description: `${service.summary} — ${siteConfig.pronunciation}.`,
    keywords: [...siteConfig.keywords, ...service.seoKeywords],
    alternates: {
      canonical: absoluteUrl(`/services/${service.slug}/`),
    },
    openGraph: {
      title: `${service.title} | ${siteConfig.name}`,
      description: service.summary,
      url: absoluteUrl(`/services/${service.slug}/`),
      images: [
        {
          url: siteConfig.logos.ogImage,
          width: 1200,
          height: 630,
          alt: `${service.title} — ${siteConfig.pronunciation}`,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = services.filter((s) => s.slug !== service.slug);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: service.title,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: absoluteUrl("/"),
    },
    areaServed: "India",
    url: absoluteUrl(`/services/${service.slug}/`),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: absoluteUrl("/services/"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: absoluteUrl(`/services/${service.slug}/`),
      },
    ],
  };

  return (
    <>
      <JsonLd data={[serviceJsonLd, breadcrumbJsonLd]} />

      {/* Service Hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white pt-5 pb-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-slate-500"
          >
            <Link href="/" className="-my-2 inline-block py-2 hover:text-dil-navy">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="-my-2 inline-block py-2 hover:text-dil-navy">
              Services
            </Link>
            <span>/</span>
            <span className="font-semibold text-dil-navy">{service.title}</span>
          </nav>

          <div className="grid items-start gap-8 sm:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-dil-navy text-white shadow-md">
                  <ServiceIcon name={service.icon} className="h-7 w-7" />
                </div>
                <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-dil-navy sm:text-5xl">
                  {service.title}
                </h1>
                <p className="mt-3 text-base font-semibold text-dil-saffron-ink sm:text-lg">
                  {service.tagline}
                </p>
                <p className="mt-5 text-base leading-relaxed text-slate-600">
                  {service.description}
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-dil-navy px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-dil-saffron-ink"
                  >
                    <span>
                      Discuss Your{" "}
                      <span className="hidden sm:inline">
                        {service.shortTitle}{" "}
                      </span>
                      Needs
                    </span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-dil-navy transition-colors hover:bg-slate-50"
                  >
                    All Services
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delayMs={120}>
                <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-lg">
                  <div className="tricolor-bar mb-5 h-1 w-20 rounded-full" />
                  <h2 className="text-sm font-bold tracking-wider text-slate-500 uppercase">
                    Ideal For
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {service.idealFor.map((audience) => (
                      <li
                        key={audience}
                        className="flex items-center gap-2.5 text-sm font-semibold text-dil-navy"
                      >
                        <CheckCircleIcon className="h-5 w-5 shrink-0 text-dil-green" />
                        <span>{audience}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <p className="text-xs font-medium text-slate-500">
                      Delivered by{" "}
                      <strong className="text-dil-navy">
                        {siteConfig.pronunciation}
                      </strong>
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-0 pb-10 sm:py-14 lg:py-16">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
            What&apos;s Included
          </h2>
        </Reveal>
        <div className="mt-7 sm:mt-10 lg:mt-12 grid gap-4 sm:grid-cols-2 sm:gap-6">
          {service.deliverables.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 70}>
              <div className="h-full rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-dil-navy/30 hover:shadow-md">
                <h3 className="text-lg font-bold text-dil-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Execution Process */}
      <section className="pt-0 pb-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
              How We Deliver {service.shortTitle}
            </h2>
          </Reveal>
          <div className="mt-7 sm:mt-10 lg:mt-12 grid gap-4 sm:gap-6 md:grid-cols-3">
            {service.process.map((step, idx) => (
              <Reveal key={step.step} delayMs={idx * 80}>
                <div className="h-full rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-dil-saffron-ink font-mono text-sm font-bold text-white">
                    {step.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-dil-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="bg-slate-50 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
            Explore Other DIL Verticals
          </h2>
          <div className="mt-7 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-1 hover:border-dil-navy/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <ServiceIcon
                    name={other.icon}
                    className="h-5 w-5 text-dil-navy group-hover:text-dil-saffron"
                  />
                  <ArrowRightIcon className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-dil-saffron" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-dil-navy">
                  {other.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
