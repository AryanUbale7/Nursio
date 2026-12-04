"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Baby,
  Check,
  HeartHandshake,
  Stethoscope,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { CareRoleProfile } from "@/types";

interface CareRoleItem extends CareRoleProfile {
  icon: typeof Stethoscope;
  spanClass: string;
}

const careRoles: CareRoleItem[] = [
  {
    id: "skilled-home-nurse",
    roleTitle: "Skilled Home Care Nurse",
    department: "General & Post-Op Nursing",
    summary:
      "Supports recovery at home with attentive clinical visits, dressing changes, and routine health monitoring.",
    focusAreas: [
      "Post-surgical wound care",
      "Medication & IV support",
      "Vitals & recovery checkups",
    ],
    accent: "green",
    icon: Stethoscope,
    spanClass: "lg:col-span-7",
  },
  {
    id: "critical-care-nurse",
    roleTitle: "Critical Care Nurse",
    department: "Intensive Home Support",
    summary:
      "Provides focused bedside monitoring and specialized clinical care for patients requiring continuous attention.",
    focusAreas: [
      "Continuous bedside observation",
      "Airway & respiratory support",
      "Coordinated shift handovers",
    ],
    accent: "sky",
    icon: Activity,
    spanClass: "lg:col-span-5",
  },
  {
    id: "elder-rehab-specialist",
    roleTitle: "Senior & Mobility Specialist",
    department: "Elderly & Rehabilitation",
    summary:
      "Assists older adults and recovering patients with safe movement, daily routines, and guided rehabilitation.",
    focusAreas: [
      "Gentle mobility assistance",
      "Daily wellness & routine aid",
      "Strength & balance exercises",
    ],
    accent: "sky",
    icon: HeartHandshake,
    spanClass: "lg:col-span-5",
  },
  {
    id: "maternal-newborn-specialist",
    roleTitle: "Maternal & Newborn Specialist",
    department: "Postpartum Home Care",
    summary:
      "Offers calm, supportive care for new mothers and infants during the crucial early weeks at home.",
    focusAreas: [
      "Postpartum recovery support",
      "Newborn care & comfort",
      "Parent guidance & check-ins",
    ],
    accent: "green",
    icon: Baby,
    spanClass: "lg:col-span-7",
  },
];

function MedicalIllustration({ roleId }: { roleId: string }) {
  if (roleId === "skilled-home-nurse") {
    return (
      <svg
        viewBox="0 0 220 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-40 w-44 drop-shadow-[0_18px_24px_rgba(7,91,66,0.16)] sm:h-44 sm:w-48"
      >
        <defs>
          <linearGradient id="clipBoardBody" x1="30" y1="20" x2="155" y2="180" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0D8060" />
            <stop offset="1" stopColor="#075B42" />
          </linearGradient>
          <linearGradient id="paperSheet" x1="50" y1="35" x2="140" y2="165" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#ECFDF5" />
          </linearGradient>
          <linearGradient id="stethoTube" x1="120" y1="75" x2="195" y2="170" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" />
            <stop offset="1" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        {/* 3D Clipboard Base */}
        <rect x="36" y="24" width="114" height="150" rx="20" fill="url(#clipBoardBody)" />
        <rect x="48" y="38" width="90" height="122" rx="12" fill="url(#paperSheet)" />
        {/* Metallic Clip */}
        <rect x="70" y="14" width="46" height="18" rx="9" fill="#DDF5E9" stroke="#075B42" strokeWidth="2.5" />
        <circle cx="93" cy="23" r="3.5" fill="#075B42" />
        {/* Chart Lines & Check */}
        <circle cx="66" cy="64" r="8" fill="#DDF5E9" />
        <path d="M62.5 64L65 66.5L69.5 61.5" stroke="#075B42" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="82" y="60" width="42" height="7" rx="3.5" fill="#075B42" fillOpacity="0.85" />
        <rect x="60" y="86" width="64" height="6" rx="3" fill="#0D8060" fillOpacity="0.28" />
        <rect x="60" y="102" width="52" height="6" rx="3" fill="#0D8060" fillOpacity="0.28" />
        <rect x="60" y="118" width="58" height="6" rx="3" fill="#0D8060" fillOpacity="0.2" />
        {/* 3D Stethoscope */}
        <path d="M142 64C142 48 166 48 166 64V94C166 112 140 112 140 94" stroke="url(#stethoTube)" strokeWidth="7" strokeLinecap="round" />
        <path d="M154 110V136C154 152 178 152 178 136V124" stroke="url(#stethoTube)" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="178" cy="118" r="14" fill="#FFFFFF" stroke="#075B42" strokeWidth="4" />
        <circle cx="178" cy="118" r="6" fill="#0D8060" />
      </svg>
    );
  }

  if (roleId === "critical-care-nurse") {
    return (
      <svg
        viewBox="0 0 220 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-40 w-44 drop-shadow-[0_18px_24px_rgba(2,132,199,0.16)] sm:h-44 sm:w-48"
      >
        <defs>
          <linearGradient id="monitorCase" x1="25" y1="25" x2="195" y2="165" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#E0F2FE" />
          </linearGradient>
          <linearGradient id="monitorScreen" x1="40" y1="40" x2="170" y2="135" gradientUnits="userSpaceOnUse">
            <stop stopColor="#075B42" />
            <stop offset="1" stopColor="#0F3D3E" />
          </linearGradient>
        </defs>
        {/* Stand */}
        <path d="M88 150H132L142 174H78L88 150Z" fill="#BAE6FD" />
        <rect x="66" y="170" width="88" height="10" rx="5" fill="#0284C7" fillOpacity="0.35" />
        {/* Monitor Outer Shell */}
        <rect x="26" y="28" width="168" height="124" rx="22" fill="url(#monitorCase)" stroke="#BAE6FD" strokeWidth="3" />
        {/* Screen */}
        <rect x="40" y="42" width="140" height="86" rx="14" fill="url(#monitorScreen)" />
        {/* ECG Waveform */}
        <path
          d="M50 88H74L83 68L93 108L104 58L114 96L122 88H166"
          stroke="#38BDF8"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Pulse Indicator */}
        <circle cx="154" cy="60" r="6" fill="#10B981" />
        <circle cx="154" cy="60" r="10" stroke="#DDF5E9" strokeOpacity="0.4" strokeWidth="2" />
        {/* Bottom Knobs */}
        <circle cx="64" cy="140" r="4" fill="#0284C7" fillOpacity="0.45" />
        <circle cx="80" cy="140" r="4" fill="#0D8060" fillOpacity="0.55" />
        <rect x="132" y="137" width="32" height="6" rx="3" fill="#0284C7" fillOpacity="0.35" />
      </svg>
    );
  }

  if (roleId === "elder-rehab-specialist") {
    return (
      <svg
        viewBox="0 0 220 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-40 w-44 drop-shadow-[0_18px_24px_rgba(2,132,199,0.14)] sm:h-44 sm:w-48"
      >
        <defs>
          <linearGradient id="frameMetal" x1="55" y1="30" x2="165" y2="175" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" />
            <stop offset="1" stopColor="#075B42" />
          </linearGradient>
          <linearGradient id="gripMint" x1="50" y1="35" x2="105" y2="55" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0D8060" />
            <stop offset="1" stopColor="#075B42" />
          </linearGradient>
        </defs>
        {/* Mobility Walker Frame */}
        <path
          d="M66 168V60C66 46 76 38 90 38H130C144 38 154 46 154 60V168"
          stroke="url(#frameMetal)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Cross Support Bar */}
        <path d="M68 98H152" stroke="#BAE6FD" strokeWidth="8" strokeLinecap="round" />
        <path d="M74 134H146" stroke="#DDF5E9" strokeWidth="6" strokeLinecap="round" />
        {/* Ergonomic Hand Grips */}
        <rect x="52" y="34" width="38" height="14" rx="7" fill="url(#gripMint)" />
        <rect x="130" y="34" width="38" height="14" rx="7" fill="url(#gripMint)" />
        {/* Base Wheels / Glides */}
        <circle cx="66" cy="170" r="10" fill="#FFFFFF" stroke="#075B42" strokeWidth="4" />
        <circle cx="154" cy="170" r="10" fill="#FFFFFF" stroke="#075B42" strokeWidth="4" />
        {/* Comfort Badge */}
        <circle cx="110" cy="98" r="16" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="3" />
        <path d="M110 91V105M103 98H117" stroke="#0D8060" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-40 w-44 drop-shadow-[0_18px_24px_rgba(7,91,66,0.16)] sm:h-44 sm:w-48"
    >
      <defs>
        <linearGradient id="careCushion" x1="35" y1="50" x2="150" y2="170" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DDF5E9" />
          <stop offset="1" stopColor="#BAE6FD" />
        </linearGradient>
        <linearGradient id="bottleBody" x1="125" y1="60" x2="180" y2="165" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>
      {/* Soft Heart / Care Cushion */}
      <path
        d="M92 162C92 162 38 128 38 86C38 66 54 52 72 52C82 52 90 57 92 64C94 57 102 52 112 52C130 52 146 66 146 86C146 128 92 162 92 162Z"
        fill="url(#careCushion)"
        stroke="#FFFFFF"
        strokeWidth="3"
      />
      <circle cx="92" cy="100" r="18" fill="#FFFFFF" fillOpacity="0.85" />
      <path d="M92 92V108M84 100H100" stroke="#0D8060" strokeWidth="3.5" strokeLinecap="round" />
      {/* 3D Baby Care Bottle */}
      <rect x="132" y="72" width="44" height="92" rx="16" fill="url(#bottleBody)" stroke="#0D8060" strokeWidth="2.5" />
      <rect x="138" y="56" width="32" height="18" rx="6" fill="#0D8060" />
      <path d="M148 56C148 44 160 44 160 56" fill="#BAE6FD" stroke="#075B42" strokeWidth="2" />
      <rect x="142" y="96" width="16" height="4" rx="2" fill="#0D8060" fillOpacity="0.45" />
      <rect x="142" y="110" width="12" height="4" rx="2" fill="#0D8060" fillOpacity="0.45" />
      <rect x="142" y="124" width="16" height="4" rx="2" fill="#0D8060" fillOpacity="0.45" />
    </svg>
  );
}

export function CareTeamSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section
      id="care-team"
      className="relative overflow-hidden bg-white py-10 md:py-14 lg:py-16"
    >
      {/* Subtle Ambient Mint Background Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-24 h-96 w-96 rounded-full bg-[#DDF5E9]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-16 h-96 w-96 rounded-full bg-sky-50/80 blur-3xl"
      />

      <Container className="relative z-10">
        {/* Editorial Section Header */}
        <motion.div
          initial={
            shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.45, ease: "easeOut" }
          }
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#DDF5E9] bg-[#F5FAF7] px-3.5 py-1 text-xs font-semibold text-[#075B42]">
            <Users className="h-3.5 w-3.5 text-[#0D8060]" aria-hidden="true" />
            Dedicated Care Team
          </span>

          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#075B42] sm:text-4xl lg:leading-[1.12]">
            Meet the People Behind Your Care
          </h2>

          <p className="mt-3.5 font-sans text-base leading-relaxed text-muted-foreground sm:text-lg">
            Our multidisciplinary home care professionals are matched to your
            family&apos;s specific clinical and daily support requirements.
          </p>
        </motion.div>

        {/* Asymmetric Editorial Showcase Grid */}
        <div className="mt-8 grid gap-6 sm:mt-10 md:grid-cols-2 lg:grid-cols-12">
          {careRoles.map((role, index) => {
            const Icon = role.icon;
            const isGreen = role.accent === "green";

            return (
              <motion.article
                key={role.id}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.45,
                        delay: index * 0.08,
                        ease: "easeOut",
                      }
                }
                className={`group relative overflow-hidden rounded-[2rem] border p-6 shadow-[0_14px_38px_-18px_rgba(7,91,66,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_52px_-18px_rgba(7,91,66,0.2)] sm:p-8 ${
                  role.spanClass
                } ${
                  isGreen
                    ? "border-[#DDF5E9] bg-gradient-to-br from-[#F5FAF7] via-white to-[#DDF5E9]/55 hover:border-[#0D8060]/45"
                    : "border-sky-100 bg-gradient-to-br from-sky-50/65 via-white to-[#F5FAF7]/80 hover:border-sky-300/75"
                }`}
              >
                {/* Subtle Organic Background Shape */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-12 -bottom-12 h-56 w-56 rounded-full blur-2xl ${
                    isGreen ? "bg-[#DDF5E9]/70" : "bg-sky-100/70"
                  }`}
                />

                <div className="relative z-10 grid h-full items-center gap-6 sm:grid-cols-12">
                  {/* Left Side: Role Content & CTA */}
                  <div className="flex h-full flex-col justify-between sm:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-all duration-300 group-hover:scale-105 ${
                            isGreen
                              ? "border-[#DDF5E9] bg-white text-[#075B42] group-hover:bg-[#075B42] group-hover:text-white"
                              : "border-sky-100 bg-white text-sky-600 group-hover:bg-sky-600 group-hover:text-white"
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>

                        <span
                          className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${
                            isGreen
                              ? "border-[#DDF5E9] bg-white/90 text-[#075B42]"
                              : "border-sky-100 bg-white/90 text-sky-600"
                          }`}
                        >
                          {role.department}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#075B42] sm:text-2xl">
                        {role.roleTitle}
                      </h3>

                      <p className="mt-2.5 font-sans text-sm leading-relaxed text-muted-foreground">
                        {role.summary}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-border/60 pt-4">
                        {role.focusAreas.map((area) => (
                          <li
                            key={area}
                            className="flex items-center gap-2 text-xs font-medium text-foreground/90"
                          >
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                                isGreen
                                  ? "bg-[#DDF5E9] text-[#075B42]"
                                  : "bg-sky-50 text-sky-600"
                              }`}
                            >
                              <Check className="h-2.5 w-2.5" aria-hidden="true" />
                            </span>
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-1">
                      <a
                        href="#book-care"
                        className={`group/cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B42] ${
                          isGreen
                            ? "bg-[#075B42] text-white hover:bg-[#0D8060]"
                            : "border border-[#DDF5E9] bg-white text-[#075B42] hover:border-[#075B42] hover:bg-[#075B42] hover:text-white"
                        }`}
                      >
                        Request Support
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover/cta:translate-x-1"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>

                  {/* Right Side: 3D-Style Medical Illustration */}
                  <div className="flex items-center justify-center sm:col-span-5">
                    <motion.div
                      animate={
                        shouldReduceMotion ? undefined : { y: [0, -6, 0] }
                      }
                      transition={{
                        duration: 5.5 + index * 0.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="transition-transform duration-300 group-hover:scale-105"
                    >
                      <MedicalIllustration roleId={role.id} />
                    </motion.div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
