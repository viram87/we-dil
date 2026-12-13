import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CameraIcon,
  CheckCircleIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import type { ServiceItem } from "@/lib/services-data";
import { OtherServices } from "./OtherServices";
import { CinematicScene } from "./photo/CinematicScene";
import { GradeSlider } from "./photo/GradeSlider";
import { Timecode } from "./photo/Timecode";

/**
 * Real DIL shoots go here. The "Featured Work" section stays hidden until
 * this list has items — never put stock or AI images in it.
 */
const featuredWork: { src: string; alt: string; title: string }[] = [];

const INK = "bg-[#07090f]";

const frameMoods = [
  {
    clip: "A001_C004",
    mood: "Teal & Orange",
    bg: "linear-gradient(135deg,#0b3b44 0%,#0f766e 38%,#f59e0b 78%,#f97316 100%)",
  },
  {
    clip: "B002_C011",
    mood: "Soft Studio",
    bg: "radial-gradient(circle at 50% 38%,#ffffff 0%,#e2e8f0 26%,#94a3b8 58%,#334155 100%)",
  },
  {
    clip: "C003_C027",
    mood: "Stage Lights",
    bg: "radial-gradient(circle at 22% 0%,rgba(244,121,32,.9),transparent 45%),radial-gradient(circle at 78% 0%,rgba(168,85,247,.85),transparent 45%),radial-gradient(circle at 50% 120%,rgba(59,130,246,.7),transparent 55%),#0b0716",
  },
  {
    clip: "D004_C002",
    mood: "Mono Contrast",
    bg: "linear-gradient(160deg,#f8fafc 0%,#94a3b8 35%,#1e293b 70%,#020617 100%)",
  },
];

const formats = [
  { ratio: "16:9", w: 16, h: 9, use: "YouTube & Web" },
  { ratio: "9:16", w: 9, h: 16, use: "Reels & Shorts" },
  { ratio: "1:1", w: 1, h: 1, use: "Feed Posts" },
  { ratio: "4:5", w: 4, h: 5, use: "Instagram Portrait" },
  { ratio: "2.39:1", w: 2.39, h: 1, use: "Cinema Widescreen" },
];

const clipColors = ["#f47920", "#3b82f6", "#0b9444"];

function Sprockets() {
  return (
    <div
      className="flex h-5 items-center gap-3 overflow-hidden px-3"
      aria-hidden="true"
    >
      {Array.from({ length: 60 }, (_, i) => (
        <span key={i} className="h-2.5 w-4 shrink-0 rounded-[3px] bg-white/85" />
      ))}
    </div>
  );
}

function Corner({ className }: { className: string }) {
  return (
    <span
      className={`absolute h-5 w-5 border-white/80 sm:h-7 sm:w-7 ${className}`}
      aria-hidden="true"
    />
  );
}

export function PhotographyPage({
  service,
  otherServices,
}: {
  service: ServiceItem;
  otherServices: ServiceItem[];
}) {
  return (
    <>
      {/* ───────────── Hero: live viewfinder ───────────── */}
      <section
        className={`film-grain relative overflow-hidden ${INK} pt-5 pb-10 text-white sm:py-14 lg:py-16`}
      >
        {/* decorative aperture */}
        <svg
          viewBox="-110 -110 220 220"
          className="animate-spin-slow pointer-events-none absolute -top-24 -right-24 h-[26rem] w-[26rem] opacity-[0.07] sm:h-[34rem] sm:w-[34rem]"
          aria-hidden="true"
        >
          <circle r="104" fill="none" stroke="white" strokeWidth="3" />
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              d="M0 -100 A100 100 0 0 1 70.7 -70.7 L22 -8 L-3 -36 Z"
              fill="white"
              fillOpacity={0.35 + (i % 2) * 0.25}
              stroke="#07090f"
              strokeWidth="2"
              transform={`rotate(${i * 45})`}
            />
          ))}
        </svg>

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
                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] font-semibold tracking-widest text-slate-200 uppercase">
                  <span className="animate-rec h-2 w-2 rounded-full bg-red-500" />
                  Photo &amp; Video Production
                </p>
                <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                  {service.title}
                </h1>
                <p className="mt-3 text-base font-semibold text-dil-saffron sm:text-lg">
                  {service.tagline}
                </p>
                <p className="mt-5 text-base leading-relaxed text-slate-300">
                  {service.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {["4K / 6K Cinema", "Licensed Drone", "Colour Graded", "Every Format"].map(
                    (chip) => (
                      <li
                        key={chip}
                        className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] tracking-wide text-slate-300"
                      >
                        {chip}
                      </li>
                    )
                  )}
                </ul>

                <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-dil-saffron-ink px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-orange-700"
                  >
                    Plan Your Shoot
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
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-black shadow-[0_30px_80px_-20px_rgba(244,121,32,0.35)] ring-1 ring-white/10 sm:aspect-[16/11]">
                  <CinematicScene
                    uid="vf"
                    className="animate-focus-pull absolute inset-0 h-full w-full"
                  />

                  {/* letterbox + HUD */}
                  <div className="absolute inset-x-0 top-0 flex h-9 items-center justify-between bg-black/70 px-3 font-mono text-[10px] text-white sm:h-10 sm:px-4 sm:text-xs">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <span className="animate-rec h-2 w-2 rounded-full bg-red-500" />
                      REC
                      <Timecode className="ml-1.5 text-slate-200" />
                    </span>
                    <span className="flex items-center gap-2 text-slate-200">
                      <span className="rounded border border-white/40 px-1">4K</span>
                      <span>24p</span>
                      <span
                        className="relative ml-1 hidden h-2.5 w-5 rounded-[2px] border border-white/70 sm:inline-block"
                        aria-hidden="true"
                      >
                        <span className="absolute inset-y-px left-px w-[70%] rounded-[1px] bg-green-400" />
                      </span>
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex h-9 items-center justify-between bg-black/70 px-3 font-mono text-[10px] text-slate-200 sm:h-10 sm:px-4 sm:text-xs">
                    <span className="flex h-4 items-end gap-0.5" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <span
                          key={i}
                          className="animate-vu w-1 rounded-sm bg-green-400"
                          style={{ animationDelay: `${i * 0.13}s` }}
                        />
                      ))}
                    </span>
                    <span>f/1.8</span>
                    <span>1/50</span>
                    <span>ISO 400</span>
                    <span className="hidden sm:inline">5600K</span>
                  </div>

                  {/* rule of thirds */}
                  <div className="pointer-events-none absolute inset-x-0 top-9 bottom-9 sm:top-10 sm:bottom-10" aria-hidden="true">
                    <span className="absolute inset-y-0 left-1/3 w-px bg-white/20" />
                    <span className="absolute inset-y-0 left-2/3 w-px bg-white/20" />
                    <span className="absolute inset-x-0 top-1/3 h-px bg-white/20" />
                    <span className="absolute inset-x-0 top-2/3 h-px bg-white/20" />
                    <Corner className="top-3 left-3 border-t-2 border-l-2" />
                    <Corner className="top-3 right-3 border-t-2 border-r-2" />
                    <Corner className="bottom-3 left-3 border-b-2 border-l-2" />
                    <Corner className="right-3 bottom-3 border-r-2 border-b-2" />
                    <span className="animate-focus-box absolute top-[52%] left-[63%] h-10 w-12 -translate-x-1/2 -translate-y-1/2 border-2 border-green-400 sm:h-14 sm:w-16" />
                  </div>
                </div>
                <p className="mt-3 text-center font-mono text-[11px] text-slate-500">
                  Illustration
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── What's Included: film strip ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <Reveal>
          <p className="text-xs font-bold tracking-widest text-dil-saffron-ink uppercase">
            On the reel
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
            What&apos;s Included
          </h2>
        </Reveal>

        <Reveal delayMs={80}>
          <div className={`mt-7 overflow-hidden rounded-3xl ${INK} py-2 shadow-xl sm:mt-10 lg:mt-12`}>
            <Sprockets />
            <div
              tabIndex={0}
              aria-label="What's included, scroll sideways for more"
              className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 py-3 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-dil-saffron lg:grid lg:grid-cols-4 lg:overflow-visible"
            >
              {service.deliverables.map((item, idx) => {
                const m = frameMoods[idx % frameMoods.length];
                return (
                  <article
                    key={item.title}
                    className="w-[80%] shrink-0 snap-start overflow-hidden rounded-xl bg-[#11151f] ring-1 ring-white/10 sm:w-[46%] lg:w-auto"
                  >
                    <div
                      className="relative aspect-video"
                      style={{ background: m.bg }}
                      aria-hidden="true"
                    >
                      <span className="absolute top-2 left-2 rounded bg-black/55 px-1.5 py-0.5 font-mono text-[10px] text-white">
                        {m.clip}
                      </span>
                      <span className="absolute right-2 bottom-2 rounded bg-black/55 px-1.5 py-0.5 font-mono text-[10px] text-white">
                        {m.mood}
                      </span>
                    </div>
                    <div className="p-4 sm:p-5">
                      <p className="font-mono text-[11px] text-slate-400">
                        FRAME {String(idx + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-1 text-base font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
            <Sprockets />
          </div>
          <p className="mt-3 text-center text-xs text-slate-500 lg:hidden">
            Swipe the reel →
          </p>
        </Reveal>
      </section>

      {/* ───────────── Formats ───────────── */}
      <section className="bg-slate-50 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-bold tracking-widest text-dil-saffron-ink uppercase">
              One shoot, every screen
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
              Delivered in Every Format
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Masters and ready-to-publish cuts for every platform, so the same
              shoot works on your website, YouTube, Instagram and the big screen.
            </p>
          </Reveal>

          <div className="mt-7 flex flex-wrap items-end justify-center gap-x-4 gap-y-6 sm:mt-10 sm:gap-x-8 lg:mt-12 lg:justify-between">
            {formats.map((f, idx) => (
              <Reveal key={f.ratio} delayMs={idx * 70}>
                <figure className="flex flex-col items-center">
                  <div
                    className="relative h-16 rounded-lg border-2 border-dil-navy bg-gradient-to-br from-dil-navy/10 via-white to-dil-saffron/15 sm:h-24 lg:h-32"
                    style={{ aspectRatio: `${f.w} / ${f.h}` }}
                    aria-hidden="true"
                  >
                    <span className="absolute inset-0 flex items-center justify-center">
                      <CameraIcon className="h-5 w-5 text-dil-navy/40" />
                    </span>
                  </div>
                  <figcaption className="mt-3 text-center">
                    <span className="block font-mono text-sm font-bold text-dil-navy">
                      {f.ratio}
                    </span>
                    <span className="block text-xs text-slate-600">{f.use}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Colour grading ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs font-bold tracking-widest text-dil-saffron-ink uppercase">
                Post-production, in-house
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
                From Flat Footage to Final Grade
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Cameras record flat, washed-out LOG footage to keep every detail.
                Our editors shape it into the finished look. Drag the slider to
                compare.
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  "DI colour grading",
                  "Editing & sound design",
                  "2D/3D titles & motion graphics",
                  "Multi-aspect social cuts",
                ].map((x) => (
                  <li
                    key={x}
                    className="flex items-center gap-2.5 text-sm font-semibold text-dil-navy"
                  >
                    <CheckCircleIcon className="h-5 w-5 shrink-0 text-dil-green" />
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delayMs={120}>
              <GradeSlider
                log={<CinematicScene uid="log" className="h-full w-full" />}
                graded={<CinematicScene uid="graded" className="h-full w-full" />}
              />
              <p className="mt-3 text-center font-mono text-[11px] text-slate-500">
                Illustration of a grading pass
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────── Process: edit timeline ───────────── */}
      <section className="pt-0 pb-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-bold tracking-widest text-dil-saffron-ink uppercase">
              The timeline
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
              How We Deliver {service.shortTitle}
            </h2>
          </Reveal>

          <Reveal delayMs={80}>
            <div
              className={`mt-7 overflow-hidden rounded-3xl ${INK} p-3 font-mono text-[10px] text-slate-400 shadow-xl sm:mt-10 sm:p-5 sm:text-xs lg:mt-12`}
              aria-hidden="true"
            >
              <div className="grid grid-cols-[2rem_1fr] gap-x-2 gap-y-1.5 sm:grid-cols-[2.5rem_1fr]">
                <span />
                <div className="flex justify-between border-b border-white/10 pb-1.5">
                  {["00:00", "00:20", "00:40", "01:00", "01:20", "01:40"].map(
                    (t, i) => (
                      <span key={t} className={i % 2 ? "hidden sm:inline" : ""}>
                        {t}
                      </span>
                    )
                  )}
                </div>

                <span className="self-center">V2</span>
                <div className="relative h-5 sm:h-6">
                  <span className="absolute inset-y-0 left-[6%] w-[14%] rounded bg-white/15" />
                  <span className="absolute inset-y-0 left-[58%] w-[10%] rounded bg-white/15" />
                  <span className="absolute inset-y-0 left-[84%] w-[12%] rounded bg-white/15" />
                </div>

                <span className="self-center">V1</span>
                <div className="relative flex h-9 gap-1 sm:h-11">
                  {service.process.map((step, i) => (
                    <span
                      key={step.step}
                      className="flex flex-1 items-center truncate rounded-md px-2 font-semibold text-white"
                      style={{ backgroundColor: clipColors[i % clipColors.length] }}
                    >
                      {step.step}
                      <span className="ml-1.5 hidden truncate sm:inline">
                        {step.title}
                      </span>
                    </span>
                  ))}
                  <span className="animate-playhead absolute -top-9 -bottom-14 w-0.5 bg-red-500 sm:-top-11 sm:-bottom-16">
                    <span className="absolute -top-1 -left-[5px] h-3 w-3 rotate-45 bg-red-500" />
                  </span>
                </div>

                <span className="self-center">A1</span>
                <div className="audio-wave h-6 rounded-md sm:h-8" />
              </div>
            </div>
          </Reveal>

          <div className="mt-4 grid gap-4 sm:mt-6 sm:gap-6 md:grid-cols-3">
            {service.process.map((step, idx) => (
              <Reveal key={step.step} delayMs={idx * 80}>
                <div className="h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                  <div
                    className="h-1.5"
                    style={{ backgroundColor: clipColors[idx % clipColors.length] }}
                  />
                  <div className="p-5 sm:p-7">
                    <span className="font-mono text-xs font-bold text-slate-500">
                      STEP {step.step}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-dil-navy">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Featured work (hidden until real shoots exist) ───────────── */}
      {featuredWork.length > 0 && (
        <section className="bg-slate-50 py-10 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
              Featured Work
            </h2>
            <div className="mt-7 columns-1 gap-4 sm:mt-10 sm:columns-2 lg:mt-12 lg:columns-3">
              {featuredWork.map((w) => (
                <figure key={w.src} className="mb-4 break-inside-avoid overflow-hidden rounded-2xl">
                  <Image src={w.src} alt={w.alt} width={1200} height={800} className="h-auto w-full" />
                  <figcaption className="bg-white p-3 text-sm font-semibold text-dil-navy">
                    {w.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───────────── Who we shoot for: shot list ───────────── */}
      <section className="bg-slate-50 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-bold tracking-widest text-dil-saffron-ink uppercase">
              The shot list
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
              Who We Shoot For
            </h2>
          </Reveal>
          <div className="mt-7 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-4">
            {service.idealFor.map((who, idx) => (
              <Reveal key={who} delayMs={idx * 70}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-dil-navy text-white">
                    <CameraIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-mono text-[11px] font-bold text-dil-saffron-ink">
                      SHOT {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-dil-navy">
                      {who}
                    </span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Clapperboard CTA ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <Reveal>
          <div className={`film-grain relative overflow-hidden rounded-[2.25rem] ${INK} text-center text-white shadow-2xl`}>
            <div className="clapper-stripes h-6 sm:h-8" aria-hidden="true" />
            <div className="px-5 py-10 sm:px-12 sm:py-14">
              <p className="font-mono text-xs font-bold tracking-widest text-dil-saffron uppercase">
                Scene 01 · Take 01
              </p>
              <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
                Lights. Camera. Your Story.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Tell us what you want to shoot: a product, a brand film, an
                event or a destination. We&apos;ll plan it with you from
                storyboard to final cut.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:justify-center sm:gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-dil-saffron-ink px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-orange-700"
                >
                  Plan Your Shoot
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
