import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

export function ServiceBreadcrumb({
  title,
  dark = false,
}: {
  title: string;
  dark?: boolean;
}) {
  const link = dark ? "hover:text-white" : "hover:text-dil-navy";
  return (
    <nav
      aria-label="Breadcrumb"
      className={`mb-6 flex items-center gap-2 text-xs font-medium ${
        dark ? "text-slate-400" : "text-slate-500"
      }`}
    >
      <Link href="/" className={`-my-2 inline-block py-2 ${link}`}>
        Home
      </Link>
      <span>/</span>
      <Link href="/services" className={`-my-2 inline-block py-2 ${link}`}>
        Services
      </Link>
      <span>/</span>
      <span className={`font-semibold ${dark ? "text-white" : "text-dil-navy"}`}>
        {title}
      </span>
    </nav>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  eyebrowClass,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  eyebrowClass: string;
  children?: ReactNode;
}) {
  return (
    <Reveal>
      <p className={`text-xs font-bold tracking-widest uppercase ${eyebrowClass}`}>
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-dil-navy sm:text-4xl">
        {title}
      </h2>
      {children && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
          {children}
        </p>
      )}
    </Reveal>
  );
}
