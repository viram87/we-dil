import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/services-data";
import { siteConfig } from "@/lib/site-config";
import {
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto bg-dil-navy-dark text-slate-200">
      <div className="tricolor-bar h-1 w-full" />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-[1.35fr_1fr] gap-x-4 gap-y-8 md:grid-cols-2 md:gap-10 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="col-span-2 space-y-4 md:col-span-1">
            <Link
              href="/"
              className="inline-flex h-16 w-44 items-center justify-center overflow-hidden rounded-2xl bg-white px-4 py-2 shadow-sm"
            >
              <Image
                src={siteConfig.logos.transparent}
                alt={`${siteConfig.pronunciation} Logo`}
                width={280}
                height={140}
                className="h-full w-auto scale-[1.8] object-contain"
              />
            </Link>
            <p className="text-sm font-semibold text-white">
              {siteConfig.pronunciation}
            </p>
            <p className="text-sm leading-relaxed text-slate-400">
              Technology, creativity, events, visual stories, and travel, all
              brought together by one trusted team from India.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {siteConfig.social.instagram && (
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/60 text-slate-300 transition-colors hover:border-dil-saffron hover:text-dil-saffron"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
              )}
              {siteConfig.social.linkedin && (
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/60 text-slate-300 transition-colors hover:border-sky-400 hover:text-sky-400"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              Our Services
            </h3>
            <ul className="mt-3 space-y-0.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-block py-1.5 text-slate-300 transition-colors hover:text-dil-saffron"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              Company
            </h3>
            <ul className="mt-3 space-y-0.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="inline-block py-1.5 text-slate-300 transition-colors hover:text-dil-saffron"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="inline-block py-1.5 text-slate-300 transition-colors hover:text-dil-saffron"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="inline-block py-1.5 text-slate-300 transition-colors hover:text-dil-saffron"
                >
                  About DIL
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-block py-1.5 text-slate-300 transition-colors hover:text-dil-saffron"
                >
                  Contact &amp; Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              Get in Touch
            </h3>
            <ul className="mt-3 space-y-0.5 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <MailIcon className="h-4 w-4 shrink-0 text-dil-saffron" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-block py-1.5 transition-colors hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="h-4 w-4 shrink-0 text-dil-green" />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="inline-block py-1.5 transition-colors hover:text-white"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPinIcon className="h-4 w-4 shrink-0 text-sky-400" />
                <span className="py-1.5">{siteConfig.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-800 pt-6 sm:mt-12 sm:gap-4 sm:pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-slate-400">
            Crafted with pride &bull;{" "}
            <span className="font-medium text-slate-200">
              {siteConfig.pronunciation}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
