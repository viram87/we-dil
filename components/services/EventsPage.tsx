import Link from "next/link";
import { ArrowRightIcon, CalendarIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import type { ServiceItem } from "@/lib/services-data";
import { OtherServices } from "./OtherServices";
import { SectionHeading, ServiceBreadcrumb } from "./ServiceParts";

const NIGHT = "bg-[#0d0618]";

const beams = [
  { x: 14, color: "rgba(244,121,32,.95)", delay: "0s" },
  { x: 32, color: "rgba(217,70,239,.9)", delay: "-1.4s" },
  { x: 50, color: "rgba(255,255,255,.85)", delay: "-2.6s" },
  { x: 68, color: "rgba(217,70,239,.9)", delay: "-0.7s" },
  { x: 86, color: "rgba(244,121,32,.95)", delay: "-2s" },
];

const passStyles = [
  { bg: "from-fuchsia-50 to-purple-100", text: "text-fuchsia-800", bar: "bg-fuchsia-300" },
  { bg: "from-orange-50 to-rose-100", text: "text-orange-800", bar: "bg-orange-300" },
  { bg: "from-violet-50 to-indigo-100", text: "text-violet-800", bar: "bg-violet-300" },
  { bg: "from-amber-50 to-orange-100", text: "text-amber-800", bar: "bg-amber-300" },
];

const runOfShow = [
  { time: "07:00", cue: "Venue handover & stage setup" },
  { time: "11:00", cue: "Sound, light & LED checks" },
  { time: "15:00", cue: "Full rehearsal with speakers & artists" },
  { time: "17:30", cue: "Guest arrivals & registrations" },
  { time: "19:00", cue: "Showtime, called cue by cue" },
  { time: "22:30", cue: "Wrap-up & teardown" },
];

const countdown = ["Weeks before", "Days before", "Show day"];

// deterministic crowd silhouette
const crowd = Array.from({ length: 34 }, (_, i) => {
  const x = i * 12 + ((i * 7) % 5);
  const h = 12 + ((i * 13) % 7);
  return { x, h, hand: i % 6 === 2, light: i % 9 === 4 };
});

function Stage() {
  return (
    <div
      className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-[#07030d] shadow-[0_30px_80px_-20px_rgba(217,70,239,0.45)] ring-1 ring-white/10 sm:aspect-[16/11]"
      aria-hidden="true"
    >
      {/* haze */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(168,85,247,0.35),transparent_65%)]" />

      {/* truss + fixtures */}
      <div className="truss absolute inset-x-[6%] top-[5%] h-2.5 rounded-sm sm:h-3" />
      {beams.map((b) => (
        <span
          key={b.x}
          className="absolute top-[7%] h-3 w-4 -translate-x-1/2 rounded-b-md bg-slate-700 sm:h-4 sm:w-5"
          style={{ left: `${b.x}%` }}
        />
      ))}

      {/* light beams */}
      {beams.map((b) => (
        <span
          key={`beam-${b.x}`}
          className="animate-beam absolute top-[9%] h-[88%] w-[46%] -translate-x-1/2 origin-top mix-blend-screen"
          style={{
            left: `${b.x}%`,
            animationDelay: b.delay,
            background: `linear-gradient(to bottom, ${b.color}, transparent 88%)`,
            clipPath: "polygon(47% 0, 53% 0, 100% 100%, 0 100%)",
            opacity: 0.42,
          }}
        />
      ))}

      {/* LED wall */}
      <div className="led-wall absolute top-[27%] left-1/2 flex aspect-video w-[54%] -translate-x-1/2 flex-col items-center justify-center rounded-md ring-1 ring-white/20">
        <span className="font-mono text-[9px] tracking-[0.3em] text-white/80 sm:text-[11px]">
          WELCOME TO
        </span>
        <span className="mt-1 text-lg font-extrabold tracking-tight text-white sm:text-3xl">
          YOUR EVENT
        </span>
      </div>

      {/* stage deck */}
      <div className="absolute inset-x-[8%] bottom-[15%] h-[7%] rounded-t-md bg-gradient-to-b from-[#2a1640] to-[#120a1f] shadow-[0_-2px_18px_rgba(244,121,32,0.55)]" />

      {/* crowd */}
      <svg
        viewBox="0 0 410 60"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 h-[22%] w-full"
      >
        {crowd.map((p, i) => (
          <g key={i} fill="#030106">
            <circle cx={p.x + 6} cy={60 - p.h - 22} r="7" />
            <rect x={p.x - 2} y={60 - p.h - 16} width="16" height={p.h + 16} rx="7" />
            {p.hand && (
              <rect x={p.x + 10} y={60 - p.h - 42} width="3.5" height="26" rx="1.75" transform={`rotate(12 ${p.x + 11} ${60 - p.h - 16})`} />
            )}
            {p.light && (
              <circle cx={p.x + 15} cy={60 - p.h - 44} r="2.2" fill="#fde68a" className="animate-twinkle" style={{ animationDelay: `${(i % 4) * 0.4}s` }} />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

export function EventsPage({
  service,
  otherServices,
}: {
  service: ServiceItem;
  otherServices: ServiceItem[];
}) {
  return (
    <>
      {/* ───────────── Hero: live stage ───────────── */}
      <section className={`relative overflow-hidden ${NIGHT} pt-5 pb-10 text-white sm:py-14 lg:py-16`}>
        <div
          className="pointer-events-none absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-fuchsia-600/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServiceBreadcrumb title={service.title} dark />
          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3 py-1.5 font-mono text-[11px] font-semibold tracking-widest text-fuchsia-100 uppercase">
                  <span className="h-2 w-2 rounded-full bg-amber-400 animate-twinkle" />
                  Standby · Lights · Go
                </p>
                <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                  {service.title}
                </h1>
                <p className="mt-3 text-base font-semibold text-amber-300 sm:text-lg">
                  {service.tagline}
                </p>
                <p className="mt-5 text-base leading-relaxed text-slate-300">
                  {service.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {["Stage & AV", "LED Walls", "Live Streaming", "Guest Hospitality"].map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-fuchsia-700 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-fuchsia-900/40 transition-all hover:-translate-y-0.5 hover:bg-fuchsia-800"
                  >
                    Plan Your Event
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
                <Stage />
                <p className="mt-3 text-center font-mono text-[11px] text-slate-400">Illustration</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── What's Included: backstage passes ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <SectionHeading eyebrow="All access" title="What's Included" eyebrowClass="text-fuchsia-700" />
        <div className="mt-7 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-4">
          {service.deliverables.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 70}>
              <article className="h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:rotate-[-0.6deg] hover:shadow-lg">
                <div className={`relative border-b border-slate-100 bg-gradient-to-br ${passStyles[idx % passStyles.length].bg} px-5 pt-7 pb-4`}>
                  <span className="absolute top-2.5 left-1/2 h-2 w-10 -translate-x-1/2 rounded-full bg-white ring-1 ring-slate-200" aria-hidden="true" />
                  <span className={`absolute inset-x-0 top-0 h-1 ${passStyles[idx % passStyles.length].bar}`} aria-hidden="true" />
                  <p className={`font-mono text-[11px] font-bold tracking-[0.25em] ${passStyles[idx % passStyles.length].text}`}>
                    ALL ACCESS
                  </p>
                  <p className={`mt-0.5 font-mono text-[11px] opacity-80 ${passStyles[idx % passStyles.length].text}`}>
                    PASS {String(idx + 1).padStart(2, "0")}
                  </p>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-dil-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── Run of show ───────────── */}
      <section className={`relative overflow-hidden ${NIGHT} py-10 text-white sm:py-14 lg:py-16`}>
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs font-bold tracking-widest text-amber-300 uppercase">Show day</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Every Minute, Planned
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Behind every smooth event is a run of show: a minute-by-minute
                script our on-site team follows from setup to teardown. Here is
                what a typical evening event day looks like.
              </p>
              <p className="mt-5 inline-flex rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-slate-300">
                Sample schedule
              </p>
            </Reveal>
          </div>
          <ol className="relative lg:col-span-7">
            {runOfShow.map((r, idx) => (
              <li key={r.time} className="relative flex gap-4 pb-5 last:pb-0 sm:gap-6">
                <span className="w-14 shrink-0 pt-0.5 text-right font-mono text-sm font-bold text-amber-300 sm:w-16 sm:text-base">
                  {r.time}
                </span>
                <span className="relative flex flex-col items-center" aria-hidden="true">
                  <span
                    className={`mt-1.5 h-3 w-3 rounded-full ${
                      idx === 4 ? "bg-fuchsia-400 shadow-[0_0_14px_#e879f9]" : "bg-white/70"
                    }`}
                  />
                  {idx < runOfShow.length - 1 && <span className="mt-1 w-px flex-1 bg-white/20" />}
                </span>
                <Reveal delayMs={idx * 60} className="flex-1">
                  <div
                    className={`rounded-xl px-4 py-3 ${
                      idx === 4 ? "bg-fuchsia-500/20 ring-1 ring-fuchsia-400/50" : "bg-white/5 ring-1 ring-white/10"
                    }`}
                  >
                    <p className="font-mono text-[10px] text-slate-400">
                      CUE {String(idx + 1).padStart(2, "0")}
                    </p>
                    <p className="text-sm font-semibold text-white sm:text-base">{r.cue}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Process: countdown ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <SectionHeading eyebrow="The countdown" title={`How We Deliver ${service.shortTitle}`} eyebrowClass="text-fuchsia-700" />
        <div className="mt-7 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-3 lg:mt-12">
          {service.process.map((step, idx) => (
            <Reveal key={step.step} delayMs={idx * 80}>
              <div className="h-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-extrabold text-fuchsia-700">
                    {idx === service.process.length - 1 ? "T-0" : `T-${service.process.length - 1 - idx}`}
                  </span>
                  <span className="rounded-full bg-fuchsia-50 px-2.5 py-1 text-[11px] font-semibold text-fuchsia-800">
                    {countdown[idx] ?? ""}
                  </span>
                </div>
                <div className="mt-4 flex gap-1" aria-hidden="true">
                  {service.process.map((_, j) => (
                    <span key={j} className={`h-1.5 flex-1 rounded-full ${j <= idx ? "bg-fuchsia-600" : "bg-slate-200"}`} />
                  ))}
                </div>
                <h3 className="mt-4 text-lg font-bold text-dil-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── Ideal for ───────────── */}
      <section className="bg-slate-50 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="The guest list" title="Who We Host For" eyebrowClass="text-fuchsia-700" />
          <div className="mt-7 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-4">
            {service.idealFor.map((who, idx) => (
              <Reveal key={who} delayMs={idx * 70}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fuchsia-700 text-white">
                    <CalendarIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-mono text-[11px] font-bold text-fuchsia-700">
                      GUEST {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-dil-navy">{who}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Marquee-lights CTA ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <Reveal>
          <div className="marquee-bulbs rounded-[2.5rem] p-3 shadow-2xl">
            <div className={`rounded-[2rem] ${NIGHT} px-5 py-10 text-center text-white sm:px-12 sm:py-14`}>
              <p className="font-mono text-xs font-bold tracking-widest text-amber-300 uppercase">
                Now booking
              </p>
              <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
                Your Event. Our Stage.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                A summit, a launch, an award night or a private celebration.
                Tell us the date and the dream, and we&apos;ll handle every cue.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:justify-center sm:gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-fuchsia-700 px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-fuchsia-800"
                >
                  Plan Your Event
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
