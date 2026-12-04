"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  HeartHandshake,
  Home,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { ValuePillar } from "@/types";

const valuePillars: Array<ValuePillar & { icon: typeof Home }> = [
  {
    id: "patient-convenience",
    title: "Patient Convenience",
    description:
      "Receive attentive clinical care in the familiarity of home—eliminating stressful commutes and clinic waiting rooms.",
    accent: "green",
    icon: Home,
  },
  {
    id: "personalized-care",
    title: "Personalized Care",
    description:
      "Every care plan is tailored around the patient's daily routine, recovery pace, and individual comfort needs.",
    accent: "sky",
    icon: HeartHandshake,
  },
  {
    id: "professional-support",
    title: "Professional Support",
    description:
      "Dedicated healthcare professionals bring calm, structured clinical support directly to your household.",
    accent: "green",
    icon: Stethoscope,
  },
  {
    id: "family-coordination",
    title: "Family Coordination",
    description:
      "Clear visit summaries and open communication keep loved ones informed and confident at every step.",
    accent: "sky",
    icon: Users,
  },
];

export function WhyNursioSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F5FAF7] via-white to-white py-10 md:py-14 lg:py-16">
      {/* Subtle decorative mint aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 h-96 w-96 rounded-full bg-[#DDF5E9]/45 blur-3xl"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Side: Heading, Description, Compact Feature Rows & CTA */}
          <div className="lg:col-span-6">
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
            >
              <SectionHeader
                align="left"
                eyebrow="Why Choose Nursio"
                eyebrowVariant="green"
                title="Thoughtful Home Care Built Around Your Family"
                description="Healthcare feels clearer when support comes to you. Nursio combines clinical reliability with warm, human-centered coordination."
              />
            </motion.div>

            {/* Compact Feature Rows */}
            <div className="mt-8 space-y-3">
              {valuePillars.map((pillar, index) => {
                const Icon = pillar.icon;
                const isGreen = pillar.accent === "green";

                return (
                  <motion.div
                    key={pillar.id}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: -14 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.4,
                            delay: index * 0.07,
                            ease: "easeOut",
                          }
                    }
                    className="group flex items-start gap-4 rounded-2xl border border-transparent bg-[#F5FAF7]/65 p-4 transition-all duration-200 hover:translate-x-1 hover:border-[#DDF5E9] hover:bg-white hover:shadow-[0_10px_28px_-14px_rgba(7,91,66,0.16)]"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                        isGreen
                          ? "bg-[#DDF5E9] text-[#075B42]"
                          : "bg-sky-50 text-sky-600"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <div>
                      <h3 className="font-display text-base font-semibold text-[#075B42]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {pillar.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-8">
              <a
                href="#book-care"
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#075B42] px-7 font-display text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#0D8060] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B42]"
              >
                Schedule a Care Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Side: Prominent Authentic Home Care Photograph */}
          <div className="lg:col-span-6">
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.97 }
              }
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.55, ease: "easeOut" }
              }
              className="relative mx-auto max-w-lg lg:max-w-none"
            >
              <div className="relative aspect-[4/4.2] overflow-hidden rounded-[2rem] border border-[#DDF5E9] bg-[#F5FAF7] shadow-[0_24px_60px_-20px_rgba(7,91,66,0.22)]">
                <Image
                  src="/images/nursio-home-care-hero.png"
                  alt="Professional Nursio nurse providing compassionate care to an elderly patient at home"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Subtle Floating Info Element 1 */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mt-4 flex items-center gap-3 rounded-2xl border border-[#DDF5E9] bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md sm:absolute sm:-top-5 sm:-left-5 sm:mt-0"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DDF5E9] text-[#075B42]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold text-[#075B42]">
                    In-Home Clinical Support
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Calm, familiar home environment
                  </p>
                </div>
              </motion.div>

              {/* Subtle Floating Info Element 2 */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mt-3 flex items-center gap-3 rounded-2xl border border-[#DDF5E9] bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md sm:absolute sm:-right-4 sm:-bottom-5 sm:mt-0"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold text-[#075B42]">
                    Family-First Coordination
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Clear updates after every visit
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
