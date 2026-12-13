import Link from "next/link";
import { ArrowRightIcon, ServiceIcon } from "@/components/Icons";
import type { ServiceItem } from "@/lib/services-data";

export function OtherServices({ services }: { services: ServiceItem[] }) {
  return (
    <section className="bg-slate-50 py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
          Explore Other DIL Verticals
        </h2>
        <div className="mt-7 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {services.map((other) => (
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
  );
}
