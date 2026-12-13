import Link from "next/link";
import { ArrowRightIcon, CompassIcon, MapPinIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import type { ServiceItem } from "@/lib/services-data";
import { OtherServices } from "./OtherServices";
import { SectionHeading, ServiceBreadcrumb } from "./ServiceParts";

const ROUTE =
  "M95 172 C 100 140 108 125 118 112 C 135 80 150 55 178 42 C 205 70 215 110 196 152 C 180 190 150 215 126 246";

const pins = [
  { x: 95, y: 172, label: "Ahmedabad", home: true, anchor: "end" as const, dx: -10 },
  { x: 118, y: 112, label: "Heritage Trails", anchor: "end" as const, dx: -10 },
  { x: 178, y: 42, label: "Himalayan Escapes", anchor: "start" as const, dx: 10 },
  { x: 196, y: 152, label: "Wildlife Safaris", anchor: "start" as const, dx: 10 },
  { x: 126, y: 246, label: "Beach Retreats", anchor: "start" as const, dx: 10 },
];

const ticketColors = ["bg-emerald-600", "bg-teal-600", "bg-sky-600", "bg-amber-500"];

const sampleDays = [
  { title: "Arrive & Settle In", detail: "Airport pickup, hotel check-in and an easy first evening." },
  { title: "Guided Local Experience", detail: "Heritage walks, local food and the best views in town." },
  { title: "Your Kind of Day", detail: "Adventure, relaxation or a day trip, chosen by you." },
  { title: "Head Home", detail: "Relaxed checkout, souvenirs and a transfer to your flight." },
];

function RouteMap() {
  return (
    <div className="relative" aria-hidden="true">
      <div className="map-dots relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-[#f6efdf] shadow-xl ring-1 ring-amber-900/10">
        <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full">
          {/* compass rose */}
          <g transform="translate(40 262)" className="text-amber-900/40">
            <circle r="16" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M0 -22 L4 0 L0 22 L-4 0 Z" fill="currentColor" />
            <text y="-25" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor">N</text>
          </g>
          <path d={ROUTE} fill="none" stroke="#0f766e" strokeOpacity="0.18" strokeWidth="7" strokeLinecap="round" />
          <path
            d={ROUTE}
            fill="none"
            stroke="#0f766e"
            strokeWidth="2.2"
            strokeDasharray="6 6"
            strokeLinecap="round"
            className="animate-dash-march"
          />
          {pins.map((p) => (
            <g key={p.label}>
              {p.home && <circle cx={p.x} cy={p.y} r="11" fill="#f47920" opacity="0.25" className="animate-pin-pulse" />}
              <circle cx={p.x} cy={p.y} r="5.5" fill={p.home ? "#f47920" : "#0f766e"} stroke="#fff" strokeWidth="2" />
              <text
                x={p.x + p.dx}
                y={p.y + 3.5}
                textAnchor={p.anchor}
                fontSize="10.5"
                fontWeight="700"
                fill="#1f2937"
                stroke="#f6efdf"
                strokeWidth="3"
                paintOrder="stroke"
              >
                {p.label}
              </text>
            </g>
          ))}
          <g className="animate-fly" style={{ offsetPath: `path("${ROUTE}")` }}>
            <path d="M-8 -1.5 L3 -1.5 L8 0 L3 1.5 L-8 1.5 Z M-2 -1.5 L-5 -8 L-2 -8 L3 -1.5 Z M-2 1.5 L-5 8 L-2 8 L3 1.5 Z M-8 -1 L-10 -4 L-8.5 -4 L-6 -1 Z M-8 1 L-10 4 L-8.5 4 L-6 1 Z" fill="#0b2a5b" />
          </g>
        </svg>
      </div>

      {/* boarding pass */}
      <div className="relative mx-3 -mt-12 flex overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200 sm:mx-10 sm:-mt-16">
        <div className="flex-1 p-4 sm:p-5">
          <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-emerald-700">BOARDING PASS</p>
          <div className="mt-2 flex items-center gap-3">
            <div>
              <p className="text-2xl font-extrabold text-dil-navy sm:text-3xl">AMD</p>
              <p className="text-[11px] text-slate-500">Ahmedabad</p>
            </div>
            <div className="flex flex-1 items-center gap-1 text-slate-400">
              <span className="h-px flex-1 border-t border-dashed border-slate-300" />
              <CompassIcon className="h-4 w-4 text-emerald-600" />
              <span className="h-px flex-1 border-t border-dashed border-slate-300" />
            </div>
            <div className="text-right">
              <p className="text-2xl font-extrabold text-dil-navy sm:text-3xl">ANY</p>
              <p className="text-[11px] text-slate-500">Your pick</p>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-[10px] sm:text-[11px]">
            {[
              ["Passenger", "You"],
              ["Class", "Stress-free"],
              ["Support", "24/7"],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="font-mono tracking-wider text-slate-500 uppercase">{k}</p>
                <p className="font-bold text-dil-navy">{v}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative hidden w-20 border-l-2 border-dashed border-slate-200 sm:block">
          <div className="barcode absolute inset-3" />
        </div>
      </div>
    </div>
  );
}

export function TravelPage({
  service,
  otherServices,
}: {
  service: ServiceItem;
  otherServices: ServiceItem[];
}) {
  return (
    <>
      {/* ───────────── Hero: route map + boarding pass ───────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-amber-50 pt-5 pb-10 sm:py-14 lg:py-16">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServiceBreadcrumb title={service.title} />
          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-[11px] font-bold tracking-widest text-emerald-800 uppercase shadow-sm">
                  <CompassIcon className="h-3.5 w-3.5" />
                  Pack light. We&apos;ve got the rest.
                </p>
                <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-dil-navy sm:text-5xl lg:text-6xl">
                  {service.title}
                </h1>
                <p className="mt-3 text-base font-semibold text-emerald-700 sm:text-lg">{service.tagline}</p>
                <p className="mt-5 text-base leading-relaxed text-slate-600">{service.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {["Day-by-Day Itineraries", "Handpicked Stays", "Group & Corporate", "24/7 Support"].map((chip) => (
                    <li key={chip} className="rounded-full border border-emerald-200 bg-white/70 px-3 py-1 text-xs font-semibold text-emerald-800">
                      {chip}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-dil-green-ink px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-green-800"
                  >
                    Plan My Trip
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
            <div className="lg:col-span-6">
              <Reveal delayMs={120}>
                <RouteMap />
                <p className="mt-3 text-center font-mono text-[11px] text-slate-500">Illustration, not to scale</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── What's Included: tickets ───────────── */}
      <section className="mx-auto max-w-7xl px-4 pt-0 pb-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <SectionHeading eyebrow="Your travel kit" title="What's Included" eyebrowClass="text-emerald-700" />
        <div className="mt-7 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12">
          {service.deliverables.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 70}>
              <article className="relative flex h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className={`flex w-16 shrink-0 flex-col items-center justify-center gap-2 text-white sm:w-20 ${ticketColors[idx % ticketColors.length]}`}>
                  <CompassIcon className="h-6 w-6" />
                  <span className="font-mono text-[10px] font-bold tracking-widest">No.{String(idx + 1).padStart(2, "0")}</span>
                </div>
                <div className="flex-1 border-l-2 border-dashed border-slate-200 p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-dil-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── Sample itinerary ───────────── */}
      <section className="bg-[#f6efdf] py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Day by day" title="A Sample Itinerary" eyebrowClass="text-emerald-800">
            Every plan is built around your dates, pace and budget. Here is how
            a short getaway might flow.
          </SectionHeading>
          <div className="relative mt-7 sm:mt-10 lg:mt-12">
            <span
              className="absolute top-0 bottom-0 left-[19px] border-l-2 border-dashed border-emerald-700/40 lg:top-[19px] lg:right-[calc(25%-1.75rem)] lg:bottom-auto lg:left-0 lg:border-t-2 lg:border-l-0"
              aria-hidden="true"
            />
            <ol className="relative grid gap-4 lg:grid-cols-4 lg:gap-6">
              {sampleDays.map((d, idx) => (
                <li key={d.title} className="flex gap-4 lg:flex-col lg:gap-5">
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-700 font-mono text-xs font-bold text-white ring-4 ring-[#f6efdf]">
                    D{idx + 1}
                  </span>
                  <Reveal delayMs={idx * 70} className="flex-1">
                    <div className="h-full rounded-2xl bg-white p-5 shadow-sm ring-1 ring-amber-900/10">
                      <p className="font-mono text-[11px] font-bold tracking-widest text-emerald-700">
                        DAY {String(idx + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-1 text-base font-bold text-dil-navy">{d.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{d.detail}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ───────────── Process: the journey ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <SectionHeading eyebrow="Your journey with us" title={`How We Deliver ${service.shortTitle}`} eyebrowClass="text-emerald-700" />
        <div className="mt-7 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-3 lg:mt-12">
          {service.process.map((step, idx) => (
            <Reveal key={step.step} delayMs={idx * 80}>
              <div className="relative h-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
                    <MapPinIcon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-bold tracking-widest text-slate-500">STOP {step.step}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-dil-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── Ideal for: stamps ───────────── */}
      <section className="bg-slate-50 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Passport stamps" title="Who We Plan For" eyebrowClass="text-emerald-700" />
          <div className="mt-7 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-6 lg:mt-12 lg:grid-cols-4">
            {service.idealFor.map((who, idx) => (
              <Reveal key={who} delayMs={idx * 70}>
                <div
                  className={`flex h-full flex-col items-center justify-center rounded-2xl border-2 border-dashed bg-white p-4 text-center sm:p-6 ${
                    ["border-emerald-400", "border-sky-400", "border-amber-400", "border-teal-400"][idx % 4]
                  } ${idx % 2 ? "rotate-[1deg]" : "-rotate-[1deg]"}`}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-current text-emerald-700">
                    <CompassIcon className="h-6 w-6" />
                  </span>
                  <span className="mt-3 text-sm font-bold text-dil-navy">{who}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Postcard CTA ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <Reveal>
          <div className="grid overflow-hidden rounded-[2.25rem] bg-white shadow-2xl ring-1 ring-slate-200 lg:grid-cols-2">
            <div className="relative flex min-h-48 items-end bg-gradient-to-br from-teal-700 via-emerald-600 to-amber-400 p-6 sm:min-h-64 sm:p-10" aria-hidden="true">
              <span className="absolute top-6 right-6 h-16 w-16 rounded-full bg-amber-200/80 blur-[1px] sm:h-24 sm:w-24" />
              <p className="relative text-3xl leading-none font-extrabold text-white drop-shadow sm:text-5xl">
                Greetings from
                <br />
                your next trip
              </p>
            </div>
            <div className="relative p-6 sm:p-10">
              <span className="absolute top-5 right-5 flex h-16 w-14 items-center justify-center border-2 border-dashed border-emerald-600 text-emerald-700 sm:top-6 sm:right-6" aria-hidden="true">
                <CompassIcon className="h-6 w-6" />
              </span>
              <p className="font-mono text-xs font-bold tracking-widest text-emerald-700 uppercase">Where to next?</p>
              <h2 className="mt-3 max-w-xs text-3xl font-extrabold tracking-tight text-dil-navy sm:max-w-sm sm:text-4xl">
                Your Next Trip Starts Here.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Tell us where, when and who is travelling. We&apos;ll send a
                day-by-day plan with stays to choose from.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-dil-green-ink px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-green-800"
                >
                  Plan My Trip
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-dil-navy transition-colors hover:bg-slate-50"
                >
                  View All Services
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <OtherServices services={otherServices} />
    </>
  );
}
