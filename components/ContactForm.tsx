"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/lib/services-data";
import { siteConfig } from "@/lib/site-config";
import { ArrowRightIcon, CheckCircleIcon, ChevronDownIcon } from "./Icons";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(services[0].title);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    `[${service}] Project Inquiry from ${name || "Client"}`,
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\nDetails:\n${message}`,
  )}`;

  if (submitted) {
    return (
      <div className="rounded-3xl border border-dil-green/30 bg-emerald-50/70 p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-dil-green/15 text-dil-green">
          <CheckCircleIcon className="h-8 w-8" />
        </div>
        <h3 className="text-2xl font-bold text-dil-navy">
          Thank you, {name || "Friend"}!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
          Your inquiry for{" "}
          <span className="font-semibold text-dil-navy">{service}</span> is
          ready. Click below to send it directly via your email client, or reach
          us at{" "}
          <span className="font-semibold">{siteConfig.contact.email}</span>.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-full bg-dil-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-dil-saffron"
          >
            Open Email Draft
            <ArrowRightIcon className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setPhone("");
              setMessage("");
            }}
            className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Full Name<span className="ml-0.5 text-red-500">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Aarav Sharma"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-dil-navy focus:ring-2 focus:ring-dil-navy/15"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Email<span className="ml-0.5 text-red-500">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="aarav@company.in"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-dil-navy focus:ring-2 focus:ring-dil-navy/15"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Phone / WhatsApp
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-dil-navy focus:ring-2 focus:ring-dil-navy/15"
          />
        </div>
        <div>
          <label
            htmlFor="contact-service"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Service Interested In<span className="ml-0.5 text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              id="contact-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full cursor-pointer appearance-none rounded-xl border border-slate-300 bg-white py-3 pl-4 pr-11 text-sm text-slate-900 outline-none transition focus:border-dil-navy focus:ring-2 focus:ring-dil-navy/15"
            >
              {services.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
              <option value="Multiple Services / Integrated Package">
                Multiple Services / Integrated Package
              </option>
            </select>
            <ChevronDownIcon className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          Tell Us About Your Brand, Project or Trip
          <span className="ml-0.5 text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your goals, timeline, destination, or requirements..."
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-dil-navy focus:ring-2 focus:ring-dil-navy/15"
        />
      </div>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-dil-navy px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-dil-saffron hover:shadow-md sm:w-auto"
      >
        Send Inquiry
        <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </form>
  );
}
