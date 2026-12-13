import Link from "next/link";
import { ArrowRightIcon, CodeIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import type { ServiceItem } from "@/lib/services-data";
import { OtherServices } from "./OtherServices";

type Tok = [string, string?];

const K = "text-pink-400"; // keyword
const S = "text-emerald-300"; // string
const P = "text-sky-300"; // property
const C = "text-slate-500"; // comment
const B = "text-amber-300"; // boolean

const codeLines: Tok[][] = [
  [["// DIL · Web & IT", C]],
  [
    ["const ", K],
    ["project", P],
    [" = "],
    ["await ", K],
    ["dil.build", P],
    ["({"],
  ],
  [["  type", P], [": "], ['"web-app"', S], [","]],
  [
    ["  platforms", P],
    [": ["],
    ['"web"', S],
    [", "],
    ['"ios"', S],
    [", "],
    ['"android"', S],
    ["],"],
  ],
  [["  seo", P], [": "], ["true", B], [","]],
  [["  cloud", P], [": "], ['"secure"', S], [","]],
  [["});"]],
  [["project", P], ["."], ["launch", P], ["();"]],
];

const terminal = [
  ["$ npm run deploy", "text-slate-300"],
  ["✓ Build complete", "text-emerald-400"],
  ["✓ Tests passed", "text-emerald-400"],
  ["✓ Live in production", "text-emerald-400"],
] as const;

const files = ["websites.tsx", "mobile-app.kt", "enterprise.sql", "cloud.yaml"];

const quality = [
  {
    title: "Fast Performance",
    detail: "Performance tuning so pages and apps load quickly.",
  },
  {
    title: "SEO-First",
    detail: "Clean structure that search engines can read.",
  },
  {
    title: "Secure by Default",
    detail: "Security hardening and safe handling of data.",
  },
  {
    title: "Mobile-Ready",
    detail: "Works smoothly on phones, tablets and desktops.",
  },
];

const commits = [
  { hash: "a1f3c9e", ref: "branch: plan" },
  { hash: "7be2d40", ref: "branch: build" },
  { hash: "e94c1b8", ref: "tag: v1.0 · live" },
];

function WindowBar({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
      <span className="ml-2 truncate font-mono text-[11px] text-slate-400">
        {title}
      </span>
    </div>
  );
}

function Connector() {
  return (
    <div
      className="relative mx-auto h-10 w-px shrink-0 border-l-2 border-dashed border-sky-400/50 lg:mx-0 lg:h-px lg:w-16 lg:self-center lg:border-t-2 lg:border-l-0 xl:w-24"
      aria-hidden="true"
    >
      <span className="animate-packet-y absolute -left-[5px] h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8] lg:hidden" />
      <span className="animate-packet-x absolute -top-[5px] hidden h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8] lg:block" />
    </div>
  );
}

function NodeGroup({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-1">
      <p className="font-mono text-[11px] font-bold tracking-widest text-slate-500 uppercase">
        {label}
      </p>
      <ul className="mt-3 grid grid-cols-3 gap-2 lg:grid-cols-1">
        {items.map((x) => (
          <li
            key={x}
            className="rounded-lg bg-slate-50 px-2 py-2 text-center text-xs font-semibold text-dil-navy ring-1 ring-slate-200 lg:px-3 lg:text-left lg:text-sm"
          >
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function WebDevPage({
  service,
  otherServices,
}: {
  service: ServiceItem;
  otherServices: ServiceItem[];
}) {
  return (
    <>
      {/* ───────────── Hero: code editor + live preview ───────────── */}
      <section className="blueprint-grid relative overflow-hidden bg-dil-navy-dark pt-5 pb-10 text-white sm:py-14 lg:py-16">
        <div
          className="pointer-events-none absolute -top-40 right-0 h-[30rem] w-[30rem] rounded-full bg-sky-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-slate-400"
          >
            <Link href="/" className="-my-2 inline-block py-2 hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/services"
              className="-my-2 inline-block py-2 hover:text-white"
            >
              Services
            </Link>
            <span>/</span>
            <span className="font-semibold text-white">{service.title}</span>
          </nav>

          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-sky-200">
                  <CodeIcon className="h-3.5 w-3.5" />
                  ~/dil $ build --your-idea
                  <span className="animate-caret inline-block h-3 w-1.5 bg-sky-300" />
                </p>
                <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                  {service.title}
                </h1>
                <p className="mt-3 text-base font-semibold text-sky-300 sm:text-lg">
                  {service.tagline}
                </p>
                <p className="mt-5 text-base leading-relaxed text-slate-300">
                  {service.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {[
                    "Next.js",
                    "iOS & Android",
                    "APIs & Integrations",
                    "Cloud & DevOps",
                  ].map((chip) => (
                    <li
                      key={chip}
                      className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-900/40 transition-all hover:-translate-y-0.5 hover:bg-blue-700"
                  >
                    Start Your Project
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                  >
                    All Services
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delayMs={120}>
                <div className="relative" aria-hidden="true">
                  {/* browser with a site being built */}
                  <div className="hidden overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-white/20 sm:ml-16 sm:block">
                    <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-3 py-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      <span className="ml-2 flex-1 truncate rounded-md bg-white px-2 py-0.5 font-mono text-[11px] text-slate-500">
                        https://your-brand.in
                      </span>
                    </div>
                    <div className="wire-shimmer space-y-3 p-4">
                      <div className="flex items-center justify-between">
                        <span className="h-3 w-16 rounded bg-dil-navy/80" />
                        <span className="flex gap-2">
                          <span className="h-2 w-8 rounded bg-slate-200" />
                          <span className="h-2 w-8 rounded bg-slate-200" />
                          <span className="h-2 w-8 rounded bg-slate-200" />
                        </span>
                      </div>
                      <div className="rounded-xl bg-gradient-to-br from-blue-50 to-sky-100 p-4">
                        <span className="block h-3.5 w-3/4 rounded bg-dil-navy/70" />
                        <span className="mt-2 block h-3.5 w-1/2 rounded bg-dil-navy/70" />
                        <span className="mt-3 block h-2 w-2/3 rounded bg-slate-300" />
                        <span className="mt-4 block h-5 w-24 rounded-full bg-blue-600" />
                      </div>
                      <div className="grid grid-cols-3 gap-2 pb-20">
                        {[0, 1, 2].map((i) => (
                          <span
                            key={i}
                            className="h-12 rounded-lg bg-slate-100 ring-1 ring-slate-200"
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* code editor + terminal */}
                  <div className="relative overflow-hidden rounded-2xl bg-[#0b1220] shadow-2xl ring-1 ring-white/15 sm:-mt-28 sm:mr-16">
                    <WindowBar title="app/launch.ts" />
                    <pre className="overflow-hidden px-3 py-3 font-mono text-[10.5px] leading-[1.7] sm:px-4 sm:text-[13px]">
                      {codeLines.map((line, i) => (
                        <span key={i} className="flex">
                          <span className="mr-3 w-4 shrink-0 text-right text-slate-600 select-none">
                            {i + 1}
                          </span>
                          <span
                            className="animate-type-line whitespace-pre text-slate-200"
                            style={{ animationDelay: `${i * 0.45}s` }}
                          >
                            {line.map(([t, c], j) => (
                              <span key={j} className={c}>
                                {t}
                              </span>
                            ))}
                          </span>
                        </span>
                      ))}
                    </pre>
                    <div className="border-t border-white/10 bg-black/30 px-3 py-2.5 font-mono text-[10.5px] leading-[1.8] sm:px-4 sm:text-xs">
                      {terminal.map(([t, c], i) => (
                        <span
                          key={t}
                          className={`animate-type-line block ${c}`}
                          style={{ animationDelay: `${3.8 + i * 0.6}s` }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-center font-mono text-[11px] text-slate-400">
                  Illustration
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── What's Included: editor tabs ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <Reveal>
          <p className="font-mono text-xs font-bold tracking-widest text-blue-700 uppercase">
            /services/web-and-it
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
            What&apos;s Included
          </h2>
        </Reveal>
        <div className="mt-7 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12">
          {service.deliverables.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 70}>
              <article className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">
                <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                  <span className="ml-2 rounded-t-md border-b-2 border-blue-600 font-mono text-xs font-semibold text-slate-600">
                    {files[idx % files.length]}
                  </span>
                </div>
                <div className="p-5 sm:p-7">
                  <h3 className="text-lg font-bold text-dil-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── Architecture ───────────── */}
      <section className="bg-slate-50 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs font-bold tracking-widest text-blue-700 uppercase">
              One team, every layer
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
              How the Pieces Connect
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Your website and apps, the APIs behind them, and the business
              systems they talk to, all designed and built by one team.
            </p>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-7 flex flex-col sm:mt-10 lg:mt-12 lg:flex-row lg:items-stretch">
              <NodeGroup
                label="Your users"
                items={["Website", "iOS App", "Android App"]}
              />
              <Connector />
              <div className="flex flex-col items-center justify-center rounded-2xl bg-dil-navy p-5 text-center text-white shadow-lg lg:w-56 lg:shrink-0">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600">
                  <CodeIcon className="h-5 w-5" />
                </span>
                <p className="mt-3 text-base font-bold">Secure API Layer</p>
                <p className="mt-1 font-mono text-[11px] text-sky-200">
                  integrations · auth · data
                </p>
              </div>
              <Connector />
              <NodeGroup
                label="Your business"
                items={["CRM / ERP", "Database", "Cloud & DevOps"]}
              />
            </div>
            <p className="mt-4 text-center text-xs text-slate-500">
              A typical setup. Every project is shaped around your needs.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Quality ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <Reveal>
          <p className="font-mono text-xs font-bold tracking-widest text-blue-700 uppercase">
            Under the hood
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
            Built In From Day One
          </h2>
        </Reveal>
        <div className="mt-7 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-6 lg:mt-12 lg:grid-cols-4">
          {quality.map((q, idx) => (
            <Reveal key={q.title} delayMs={idx * 70}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm sm:p-6">
                <svg
                  viewBox="0 0 64 64"
                  className="mx-auto h-14 w-14 sm:h-16 sm:w-16"
                  aria-hidden="true"
                >
                  <circle
                    cx="32"
                    cy="32"
                    r="27"
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="6"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="27"
                    fill="none"
                    stroke="#0b9444"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray="170"
                    className="animate-ring origin-center -rotate-90"
                    style={{ animationDelay: `${idx * 0.15}s` }}
                  />
                  <path
                    d="m22 33 7 7 13-15"
                    fill="none"
                    stroke="#087a38"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <h3 className="mt-3 text-sm font-bold text-dil-navy sm:text-base">
                  {q.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {q.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── Process: git log ───────────── */}
      <section className="bg-slate-50 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs font-bold tracking-widest text-blue-700 uppercase">
              git log --project
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
              How We Deliver {service.shortTitle}
            </h2>
          </Reveal>
          <div className="relative mt-7 sm:mt-10 lg:mt-12">
            <span
              className="absolute top-6 bottom-6 left-[19px] w-0.5 bg-gradient-to-b from-blue-600 via-sky-400 to-dil-green sm:left-[23px]"
              aria-hidden="true"
            />
            <ol className="relative space-y-4 sm:space-y-6">
              {service.process.map((step, idx) => {
                const c = commits[idx % commits.length];
                const last = idx === service.process.length - 1;
                return (
                  <li key={step.step} className="relative flex gap-4 sm:gap-6">
                    <span
                      className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold text-white ring-4 ring-slate-50 sm:h-12 sm:w-12 sm:text-sm ${
                        last ? "bg-dil-green-ink" : "bg-blue-600"
                      }`}
                    >
                      {step.step}
                    </span>
                    <Reveal delayMs={idx * 80} className="flex-1">
                      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                        <p className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                          <span className="text-amber-700">
                            commit {c.hash}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 font-semibold ${
                              last
                                ? "bg-green-100 text-dil-green-ink"
                                : "bg-blue-50 text-blue-700"
                            }`}
                          >
                            {c.ref}
                          </span>
                        </p>
                        <h3 className="mt-2 text-lg font-bold text-dil-navy">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {step.detail}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* ───────────── Ideal for ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <Reveal>
          <p className="font-mono text-xs font-bold tracking-widest text-blue-700 uppercase">
            $ whoami
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
            Who We Build For
          </h2>
        </Reveal>
        <div className="mt-7 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-4">
          {service.idealFor.map((who, idx) => (
            <Reveal key={who} delayMs={idx * 70}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-dil-navy text-white">
                  <CodeIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-mono text-[11px] font-bold text-blue-700">
                    {`// client 0${idx + 1}`}
                  </span>
                  <span className="mt-0.5 block text-sm font-bold text-dil-navy">
                    {who}
                  </span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── Terminal CTA ───────────── */}
      <section className="mx-auto max-w-7xl px-4 pt-0 pb-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <Reveal>
          <div className="blueprint-grid relative overflow-hidden rounded-[2.25rem] bg-dil-navy-dark text-center text-white shadow-2xl">
            <WindowBar title="dil — zsh" />
            <div className="px-5 py-10 sm:px-12 sm:py-14">
              <p className="font-mono text-xs font-bold text-sky-300 sm:text-sm">
                $ dil start --project
                <span className="animate-caret ml-1 inline-block h-3.5 w-2 translate-y-0.5 bg-sky-300" />
              </p>
              <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
                Let&apos;s Build Something Reliable.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Tell us about the website, app or IT setup you need. We&apos;ll
                help you plan it, build it and keep it running.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:justify-center sm:gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-blue-700"
                >
                  Start Your Project
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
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
