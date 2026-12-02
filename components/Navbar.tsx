"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { services } from "@/lib/services-data";
import { siteConfig } from "@/lib/site-config";
import { ArrowRightIcon, ChevronDownIcon, CloseIcon, MenuIcon } from "./Icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services", hasDropdown: true },
  { href: "/about", label: "About DIL" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="tricolor-bar h-1 w-full" />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={`${siteConfig.pronunciation} — Home`}
        >
          <div className="relative flex h-12 w-20 items-center justify-start overflow-hidden sm:h-14 sm:w-24">
            <Image
              src={siteConfig.logos.transparent}
              alt={`${siteConfig.pronunciation} Logo`}
              width={288}
              height={144}
              priority
              className="h-full w-auto origin-center scale-[1.85] object-contain transition-transform duration-300 group-hover:scale-[1.92]"
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navLinks.map((link) =>
            link.hasDropdown ? (
              <div key={link.href} className="group relative">
                <Link
                  href={link.href}
                  className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "bg-dil-navy/10 text-dil-navy font-semibold"
                      : "text-slate-700 hover:bg-slate-100 hover:text-dil-navy"
                  }`}
                >
                  {link.label}
                  <ChevronDownIcon className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
                </Link>
                <div className="pointer-events-none invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100">
                  <div className="w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl ring-1 ring-slate-900/5">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-slate-50"
                      >
                        <div className="text-sm font-semibold text-dil-navy">
                          {service.title}
                        </div>
                        <div className="line-clamp-1 text-xs text-slate-500">
                          {service.shortTitle}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-dil-navy/10 text-dil-navy font-semibold"
                    : "text-slate-700 hover:bg-slate-100 hover:text-dil-navy"
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-dil-navy px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-dil-saffron hover:shadow-md"
          >
            Start a Project
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl p-2 text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? (
            <CloseIcon className="h-6 w-6" />
          ) : (
            <MenuIcon className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-base font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-dil-navy/10 text-dil-navy font-semibold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="my-2 border-t border-slate-100 pt-2">
              <p className="px-4 pb-1 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Our 5 Verticals
              </p>
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-dil-navy"
                >
                  {service.title}
                </Link>
              ))}
            </div>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-dil-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-dil-saffron"
            >
              Start a Project
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
