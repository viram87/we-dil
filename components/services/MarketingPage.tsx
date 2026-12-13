import Link from "next/link";
import { ArrowRightIcon, MegaphoneIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import type { ServiceItem } from "@/lib/services-data";
import { OtherServices } from "./OtherServices";
import { SectionHeading, ServiceBreadcrumb } from "./ServiceParts";

const CHART =
  "M0 150 C 40 145 60 130 90 132 C 120 134 140 110 170 104 C 200 98 220 112 250 88 C 280 64 300 70 330 52 C 360 34 380 30 400 18";

const kpis = [
  { label: "Reach", path: "M0 22 L12 18 L24 20 L36 12 L48 14 L60 4" },
  { label: "Engagement", path: "M0 20 L12 21 L24 14 L36 16 L48 8 L60 6" },
  { label: "Leads", path: "M0 24 L12 20 L24 18 L36 10 L48 9 L60 2" },
];

const channels = [
  ["Meta", "bg-blue-500"],
  ["Google", "bg-amber-500"],
  ["LinkedIn", "bg-sky-700"],
  ["YouTube", "bg-red-500"],
  ["SEO", "bg-emerald-500"],
] as const;

const tags = ["#Branding", "#SEO", "#PaidMedia", "#Social"];
const tagColors = [
  "from-orange-500 to-rose-500",
  "from-emerald-500 to-teal-500",
  "from-blue-500 to-indigo-500",
  "from-fuchsia-500 to-pink-500",
];

const funnel = [
  { stage: "Awareness", channel: "Social media & creator campaigns", w: 100, bg: "bg-orange-700" },
  { stage: "Discovery", channel: "SEO & content marketing", w: 86, bg: "bg-rose-700" },
  { stage: "Conversion", channel: "Performance ads on Meta, Google & LinkedIn", w: 72, bg: "bg-fuchsia-800" },
  { stage: "Loyalty", channel: "A brand identity people remember", w: 58, bg: "bg-dil-navy" },
];

function Dashboard() {
  return (
    <div className="relative" aria-hidden="true">
      <div className="rounded-[1.75rem] bg-white p-4 shadow-2xl shadow-orange-900/10 ring-1 ring-slate-200 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-dil-navy">Campaign overview</p>
            <p className="font-mono text-[10px] text-slate-500">Illustration</p>
          </div>
          <div className="flex rounded-lg bg-slate-100 p-0.5 font-mono text-[10px] font-semibold text-slate-500">
            <span className="rounded-md px-2 py-1">7D</span>
            <span className="rounded-md bg-white px-2 py-1 text-dil-navy shadow-sm">30D</span>
            <span className="rounded-md px-2 py-1">90D</span>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {channels.map(([name, dot]) => (
            <span key={name} className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200">
              <span className={`h-2 w-2 rounded-full ${dot}`} />
              {name}
            </span>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
          {kpis.map((k, i) => (
            <div key={k.label} className="rounded-xl bg-slate-50 p-2.5 ring-1 ring-slate-100 sm:p-3">
              <p className="text-[10px] font-semibold text-slate-500 sm:text-xs">{k.label}</p>
              <div className="mt-1 flex items-end justify-between gap-1">
                <span className="text-sm font-extrabold text-emerald-600">▲</span>
                <svg viewBox="0 0 60 26" className="h-6 w-full max-w-16">
                  <path
                    d={k.path}
                    fill="none"
                    stroke={["#f47920", "#e11d48", "#0b9444"][i]}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl ring-1 ring-slate-100">
          <svg viewBox="0 0 400 170" className="h-auto w-full">
            <defs>
              <linearGradient id="mk-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f47920" stopOpacity="0.35" />
                <stop offset="1" stopColor="#f47920" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[40, 80, 120].map((y) => (
              <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#e2e8f0" strokeDasharray="4 6" />
            ))}
            <path d={`${CHART} L400 170 L0 170 Z`} fill="url(#mk-area)" />
            <path
              d={CHART}
              fill="none"
              stroke="#f47920"
              strokeWidth="3.5"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              className="animate-draw-line"
            />
            <circle cx="400" cy="18" r="6" fill="#f47920" className="animate-pin-pulse" />
          </svg>
        </div>
      </div>

      {/* brand kit */}
      <div className="animate-float-slow relative -mt-6 mr-2 ml-auto w-48 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-200 sm:absolute sm:-bottom-10 sm:-left-8 sm:mt-0 sm:mr-0 sm:ml-0">
        <p className="font-mono text-[10px] font-bold tracking-widest text-slate-500">BRAND KIT</p>
        <div className="mt-2 flex gap-1.5">
          {["#08245b", "#f47920", "#0b9444", "#e11d48", "#fde8d0"].map((c) => (
            <span key={c} className="h-6 w-6 rounded-full ring-1 ring-black/10" style={{ backgroundColor: c }} />
          ))}
        </div>
        <p className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-dil-navy">Aa</span>
          <span className="text-[11px] text-slate-500">Your typeface</span>
        </p>
      </div>
    </div>
  );
}

export function MarketingPage({
  service,
  otherServices,
}: {
  service: ServiceItem;
  otherServices: ServiceItem[];
}) {
  return (
    <>
      {/* ───────────── Hero: campaign dashboard ───────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-rose-50 pt-5 pb-10 sm:py-14 lg:py-16">
        <div
          className="pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full bg-orange-300/30 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServiceBreadcrumb title={service.title} />
          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-3 py-1.5 text-[11px] font-bold tracking-widest text-orange-800 uppercase shadow-sm">
                  <MegaphoneIcon className="h-3.5 w-3.5" />
                  Get seen. Get remembered.
                </p>
                <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-dil-navy sm:text-5xl lg:text-6xl">
                  Digital Marketing{" "}
                  <span className="bg-gradient-to-r from-dil-saffron-ink to-rose-600 bg-clip-text text-transparent">
                    &amp; Branding
                  </span>
                </h1>
                <p className="mt-3 text-base font-semibold text-dil-saffron-ink sm:text-lg">{service.tagline}</p>
                <p className="mt-5 text-base leading-relaxed text-slate-600">{service.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {["Brand Identity", "SEO", "Performance Ads", "Social & Creators"].map((chip) => (
                    <li key={chip} className="rounded-full border border-orange-200 bg-white/70 px-3 py-1 text-xs font-semibold text-orange-900">
                      {chip}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-dil-saffron-ink px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-orange-900/20 transition-all hover:-translate-y-0.5 hover:bg-orange-700"
                  >
                    Grow My Brand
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
                <Dashboard />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── What's Included ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <SectionHeading eyebrow="The full mix" title="What's Included" eyebrowClass="text-dil-saffron-ink" />
        <div className="mt-7 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12">
          {service.deliverables.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 70}>
              <article className="h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className={`h-1.5 bg-gradient-to-r ${tagColors[idx % tagColors.length]}`} />
                <div className="p-5 sm:p-7">
                  <span className={`inline-block bg-gradient-to-r ${tagColors[idx % tagColors.length]} rounded-full px-3 py-1 text-xs font-bold text-white`}>
                    {tags[idx % tags.length]}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-dil-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── Funnel ───────────── */}
      <section className="bg-gradient-to-b from-orange-50/70 to-rose-50/60 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Full-funnel thinking" title="From First Look to Loyal Customer" eyebrowClass="text-dil-saffron-ink">
              Every channel has a job. We plan them together, so the people who
              discover you on social find you again on search, choose you at
              checkout, and come back for more.
            </SectionHeading>
          </div>
          <div className="space-y-2 lg:col-span-7">
            {funnel.map((f, idx) => (
              <Reveal key={f.stage} delayMs={idx * 90}>
                <div
                  className={`funnel-step mx-auto px-8 py-3.5 text-center text-white sm:py-4 ${f.bg}`}
                  style={{ width: `${f.w}%` }}
                >
                  <p className="text-sm font-extrabold tracking-wide uppercase sm:text-base">{f.stage}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-white/90 sm:text-sm">{f.channel}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Process: the growth loop ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <SectionHeading eyebrow="The growth loop" title={`How We Deliver ${service.shortTitle}`} eyebrowClass="text-dil-saffron-ink" />
        <div className="mt-7 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-3 lg:mt-12">
          {service.process.map((step, idx) => (
            <Reveal key={step.step} delayMs={idx * 80}>
              <div className="relative h-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-dil-saffron-ink to-rose-600 font-mono text-sm font-bold text-white">
                  {step.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-dil-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delayMs={200}>
          <div className="mt-4 flex items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-orange-300 bg-orange-50/60 px-4 py-3 text-center text-sm font-semibold text-orange-900 sm:mt-6">
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 animate-spin-slow" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
              <path d="M21 3v5h-5" />
            </svg>
            Then repeat: test, learn and improve every week.
          </div>
        </Reveal>
      </section>

      {/* ───────────── Ideal for ───────────── */}
      <section className="bg-slate-50 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Your audience, our focus" title="Who We Grow" eyebrowClass="text-dil-saffron-ink" />
          <div className="mt-7 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-4">
            {service.idealFor.map((who, idx) => (
              <Reveal key={who} delayMs={idx * 70}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-dil-saffron-ink to-rose-600 text-white">
                    <MegaphoneIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-mono text-[11px] font-bold text-dil-saffron-ink">
                      BRAND {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-dil-navy">{who}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── CTA ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-dil-saffron-ink via-rose-700 to-fuchsia-800 px-5 py-10 text-center text-white shadow-2xl sm:px-12 sm:py-14">
            <MegaphoneIcon className="pointer-events-none absolute -right-6 -bottom-8 h-48 w-48 -rotate-12 text-white/10" />
            <p className="relative text-xs font-bold tracking-widest text-orange-100 uppercase">Let&apos;s get loud</p>
            <h2 className="relative mx-auto mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready to Be Remembered?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
              Tell us about your brand and your goals. We&apos;ll map the
              channels and creative that move you forward.
            </p>
            <div className="relative mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:justify-center sm:gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-dil-saffron-ink shadow-md transition-all hover:-translate-y-0.5 hover:bg-orange-50"
              >
                Grow My Brand
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                View All Services
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <OtherServices services={otherServices} />
    </>
  );
}
