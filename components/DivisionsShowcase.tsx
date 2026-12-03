"use client";

import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/services-data";
import { ArrowRightIcon, CheckCircleIcon, ServiceIcon } from "./Icons";

export function DivisionsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = services[activeIndex];

  const accentBadge = {
    saffron: "bg-orange-50 text-dil-saffron border-orange-200/80",
    navy: "bg-blue-50 text-dil-navy border-blue-200/80",
    green: "bg-emerald-50 text-dil-green border-emerald-200/80",
  }[active.accent];

  const accentButton = {
    saffron: "bg-dil-saffron-ink hover:bg-orange-700",
    navy: "bg-dil-navy hover:bg-dil-saffron-ink",
    green: "bg-dil-green-ink hover:bg-emerald-800",
  }[active.accent];

  return (
    <div className="rounded-[2rem] border border-slate-200/80 bg-white/85 p-6 shadow-[0_20px_50px_-15px_rgba(8,36,91,0.1)] backdrop-blur-xl sm:p-10 motion-reduce:backdrop-blur-none">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="tricolor-bar mb-3 h-1 w-14 rounded-full" />
          <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-dil-navy sm:text-3xl">
            Our 5 Integrated Divisions
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">
            Select a division to inspect capabilities, deliverables, and how it
            plugs into your workflow.
          </p>
        </div>
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-dil-navy transition-all duration-150 hover:text-dil-saffron-ink active:scale-[0.97]"
        >
          View all services
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>

      {/* Apple-style Segmented Selector */}
      <div
        role="tablist"
        aria-label="DIL Integrated Divisions"
        className="mt-7 flex gap-1.5 overflow-x-auto rounded-2xl border border-slate-200/70 bg-slate-100/80 p-1.5 backdrop-blur-md"
      >
        {services.map((service, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={service.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(idx)}
              className={`flex shrink-0 flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all duration-200 ease-out active:scale-[0.97] sm:text-sm ${
                isSelected
                  ? "bg-white text-dil-navy shadow-sm ring-1 ring-slate-900/5"
                  : "text-slate-600 hover:bg-white/50 hover:text-dil-navy"
              }`}
            >
              <ServiceIcon
                name={service.icon}
                className={`h-4 w-4 shrink-0 transition-colors ${
                  isSelected ? "text-dil-saffron" : "text-slate-400"
                }`}
              />
              <span className="whitespace-nowrap">{service.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Detail Stage */}
      <div
        role="tabpanel"
        aria-label={active.title}
        className="mt-6 grid gap-8 rounded-3xl border border-slate-200/70 bg-slate-50/70 p-6 sm:p-8 lg:grid-cols-12"
      >
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="flex items-center gap-3">
              <span
                className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${accentBadge}`}
              >
                <ServiceIcon name={active.icon} className="h-6 w-6" />
              </span>
              <span className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Division 0{activeIndex + 1} / 0{services.length}
              </span>
            </div>

            <h3 className="mt-5 text-2xl font-extrabold leading-[1.15] tracking-[-0.02em] text-dil-navy sm:text-3xl">
              {active.title}
            </h3>
            <p className="mt-2 text-sm font-semibold text-dil-saffron-ink">
              {active.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {active.description}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={`/services/${active.slug}`}
              className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 active:scale-[0.97] ${accentButton}`}
            >
              Explore {active.shortTitle}
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-dil-navy transition-all duration-150 hover:bg-slate-50 active:scale-[0.97]"
            >
              Book Consultation
            </Link>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
          {active.deliverables.map((del) => (
            <div
              key={del.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
            >
              <div>
                <div className="flex items-start gap-2">
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-dil-green" />
                  <h4 className="text-sm font-bold text-dil-navy">
                    {del.title}
                  </h4>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {del.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
