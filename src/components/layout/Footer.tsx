"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  HeartHandshake,
  Home,
  ShieldCheck,
  Smartphone,
  Stethoscope,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";

const mobileBenefits = [
  "One-tap visit booking",
  "Live visit updates",
  "Care plan summaries",
  "Direct team messaging",
];

const footerColumns = [
  {
    title: "Patients",
    links: [
      { label: "Book Home Care", href: "#book-care" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Care Team", href: "#care-team" },
      { label: "Trust & Safety", href: "#coverage" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Elderly Care", href: "#services" },
      { label: "Nursing Visits", href: "#services" },
      { label: "Critical Care", href: "#services" },
      { label: "Maternity Care", href: "#services" },
      { label: "Rehabilitation", href: "#services" },
      { label: "Equipment Rentals", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Nursio", href: "#" },
      { label: "Care Standards", href: "#coverage" },
      { label: "Patient Support", href: "#contact" },
      { label: "Schedule Care", href: "#book-care" },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [appNotice, setAppNotice] = useState<string | null>(null);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-[#E5F7EE] via-[#DCF4E8] to-[#D2F0E1] pt-10 md:pt-14 lg:pt-16"
    >
      {/* Subtle Emerald-Green Ambient Corner Tints */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#0D8060]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#075B42]/12 blur-3xl"
      />

      <Container className="relative z-10">
        {/* 1. App Promotion Banner (Deep Emerald Green #075B42 -> #0D8060) */}
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#075B42] via-[#075B42] to-[#0D8060] px-6 pt-10 text-white shadow-[var(--shadow-soft)] sm:px-10 sm:pt-12 lg:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#DDF5E9]/15 blur-3xl"
          />

          <div className="grid items-end gap-10 lg:grid-cols-12">
            {/* Left: Polished CSS-based Mobile App Mockup */}
            <div className="order-2 flex justify-center lg:order-1 lg:col-span-5 lg:justify-start">
              <div className="w-full max-w-[270px] rounded-t-[2.25rem] border-x-[6px] border-t-[6px] border-slate-900 bg-white p-3.5 pb-5 text-foreground shadow-2xl">
                {/* Phone Notch */}
                <div className="mx-auto mb-3 h-4 w-20 rounded-full bg-slate-900" />

                {/* App Top Bar */}
                <div className="flex items-center justify-between rounded-2xl border border-[#DDF5E9] bg-[#F5FAF7] px-3 py-2">
                  <Image
                    src="/nursio.png"
                    alt="Nursio — Nurturing Better Lives"
                    width={110}
                    height={55}
                    className="h-7 w-auto object-contain"
                  />
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#DDF5E9] px-2 py-0.5 text-[9px] font-semibold text-[#075B42]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0D8060]" />
                    Home Care
                  </span>
                </div>

                {/* App Quick Services */}
                <div className="mt-3">
                  <p className="font-display text-xs font-semibold text-[#075B42]">
                    Quick Care Booking
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    <div className="flex flex-col items-center rounded-xl bg-[#DDF5E9]/70 p-2 text-center">
                      <Stethoscope
                        className="h-3.5 w-3.5 text-[#075B42]"
                        aria-hidden="true"
                      />
                      <span className="mt-1 text-[10px] font-medium text-[#075B42]">
                        Nursing
                      </span>
                    </div>
                    <div className="flex flex-col items-center rounded-xl bg-[#F5FAF7] p-2 text-center ring-1 ring-[#DDF5E9]">
                      <HeartHandshake
                        className="h-3.5 w-3.5 text-[#0D8060]"
                        aria-hidden="true"
                      />
                      <span className="mt-1 text-[10px] font-medium text-[#075B42]">
                        Elderly
                      </span>
                    </div>
                    <div className="flex flex-col items-center rounded-xl bg-[#DDF5E9]/70 p-2 text-center">
                      <Activity
                        className="h-3.5 w-3.5 text-[#075B42]"
                        aria-hidden="true"
                      />
                      <span className="mt-1 text-[10px] font-medium text-[#075B42]">
                        Rehab
                      </span>
                    </div>
                  </div>
                </div>

                {/* App Upcoming Visit Card */}
                <div className="mt-3 rounded-2xl border border-[#DDF5E9] bg-[#F5FAF7] p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-[#0D8060]">
                      Next Home Visit
                    </span>
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-[#075B42]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 font-display text-xs font-semibold text-[#075B42]">
                    Skilled Home Care Nurse
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">
                    Coordinated home visit &amp; vitals check
                  </p>
                  <div className="mt-2.5 flex items-center justify-between rounded-full bg-[#075B42] px-3 py-1.5 text-[10px] font-medium text-white">
                    <span>Manage Visit</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </div>
                </div>

                {/* App Bottom Tab Bar */}
                <div className="mt-3 flex items-center justify-around border-t border-[#DDF5E9] pt-2.5 text-[10px] text-muted-foreground">
                  <span className="flex flex-col items-center gap-0.5 font-medium text-[#075B42]">
                    <Home className="h-3.5 w-3.5" aria-hidden="true" />
                    Home
                  </span>
                  <span className="flex flex-col items-center gap-0.5">
                    <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Visits
                  </span>
                  <span className="flex flex-col items-center gap-0.5">
                    <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
                    Care
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Heading, Benefits & App CTA */}
            <div className="order-1 pb-2 lg:order-2 lg:col-span-7 lg:pb-12">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Book Faster on Mobile
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#DDF5E9]/90 sm:text-base">
                Schedule home nursing visits in minutes, track clinician arrivals,
                view care summaries, and stay connected with your care team.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {mobileBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-2.5 text-sm font-medium text-white"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#DDF5E9]"
                      aria-hidden="true"
                    />
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setAppNotice(
                      "Nursio iOS app is launching soon. You can book online above."
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-3 rounded-2xl border border-[#DDF5E9]/25 bg-slate-950/90 px-4 py-2.5 text-left transition-all hover:-translate-y-0.5 hover:bg-slate-950"
                >
                  <Smartphone
                    className="h-5 w-5 text-[#DDF5E9]"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[10px] text-white/70">
                      Mobile App
                    </span>
                    <span className="block font-display text-xs font-semibold text-white">
                      iOS Experience
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setAppNotice(
                      "Nursio Android app is launching soon. You can book online above."
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-3 rounded-2xl border border-[#DDF5E9]/25 bg-slate-950/90 px-4 py-2.5 text-left transition-all hover:-translate-y-0.5 hover:bg-slate-950"
                >
                  <Smartphone
                    className="h-5 w-5 text-[#DDF5E9]"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[10px] text-white/70">
                      Mobile App
                    </span>
                    <span className="block font-display text-xs font-semibold text-white">
                      Android Experience
                    </span>
                  </span>
                </button>

                <a
                  href="#book-care"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#DDF5E9] px-5 py-3 font-display text-xs font-semibold text-[#075B42] transition-all hover:-translate-y-0.5 hover:bg-white"
                >
                  Book Online Now
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {appNotice && (
                <p role="status" className="mt-3 text-xs font-medium text-[#DDF5E9]">
                  {appNotice}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 2. Main Footer (Soft Mint / Off-White #F5FAF7) */}
        <div className="mt-10 grid gap-10 pb-8 sm:mt-12 sm:pb-10 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center transition-opacity hover:opacity-90"
            >
              <Image
                src="/nursio.png"
                alt="Nursio — Nurturing Better Lives"
                width={180}
                height={90}
                className="h-14 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 max-w-sm font-display text-xl font-medium leading-snug text-[#075B42]">
              Delivering compassionate home healthcare with expertise.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="mt-6 flex max-w-sm items-center rounded-full border border-[#DDF5E9] bg-white p-1.5 shadow-xs"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubscribed(false);
                }}
                placeholder="Sign up for Newsletter"
                aria-label="Email address for newsletter"
                className="w-full bg-transparent px-4 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#075B42] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0D8060]"
              >
                Subscribe
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>

            {subscribed && (
              <p
                role="status"
                className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[#0D8060]"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Subscribed to Nursio updates (demo preview).
              </p>
            )}
          </div>

          {/* Navigation Columns: Patients, Services, Company */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="font-display text-sm font-semibold text-[#075B42]">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-foreground/75 transition-colors hover:text-[#0D8060]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Bottom Area: Copyright & Legal Links */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#DDF5E9] pt-5 text-xs text-foreground/70 sm:flex-row">
          <p>
            &copy; 2026 {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#coverage"
              className="transition-colors hover:text-[#075B42]"
            >
              Privacy Policy
            </a>
            <a
              href="#services"
              className="transition-colors hover:text-[#075B42]"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </Container>

      {/* Oversized Faded NURSIO Typography */}
      <Container>
        <div
          aria-hidden="true"
          className="pointer-events-none mt-4 select-none overflow-hidden text-center"
        >
          <span className="block bg-gradient-to-b from-[#159B70]/75 via-[#55BFA0]/65 to-[#A8E5CD]/35 bg-clip-text font-display text-[clamp(5.5rem,23.5vw,17.5rem)] font-bold leading-[0.8] tracking-tight text-transparent">
            NURSIO
          </span>
        </div>
      </Container>
    </footer>
  );
}
