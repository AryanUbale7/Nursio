"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Clock,
  HeartHandshake,
  HeartPulse,
  Home,
  MapPin,
  ShieldCheck,
  Stethoscope,
  UserCheck,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { ProcessStep } from "@/types";

interface JourneyStep extends ProcessStep {
  subtitle: string;
  details: string[];
  icon: typeof ClipboardList;
}

const journeySteps: JourneyStep[] = [
  {
    id: "share-needs",
    stepNumber: "01",
    title: "Share Care Needs",
    subtitle: "Tell us who needs care and where",
    description:
      "Select the home healthcare service you need and share basic patient preferences and location details.",
    details: [
      "Choose from nursing, elderly, critical, maternity, or rehab care",
      "Share household location and comfort preferences",
      "Takes only a couple of minutes to get started",
    ],
    icon: ClipboardList,
  },
  {
    id: "schedule-visit",
    stepNumber: "02",
    title: "Choose a Schedule",
    subtitle: "Flexible timing around your routine",
    description:
      "Pick a convenient visit window or ongoing shift arrangement that fits your family's daily routine.",
    details: [
      "Single home visits or recurring daily schedules",
      "Morning, evening, or full-day shift options",
      "Easily adjust timings as recovery progresses",
    ],
    icon: CalendarCheck,
  },
  {
    id: "care-match",
    stepNumber: "03",
    title: "Matched With a Clinician",
    subtitle: "Thoughtful clinical alignment",
    description:
      "Our coordination team assigns a qualified care professional aligned with the patient's specific clinical needs.",
    details: [
      "Aligned to the patient's required care focus",
      "Clear clinician role & visit preparation details",
      "Dedicated coordination team oversight",
    ],
    icon: UserCheck,
  },
  {
    id: "receive-care",
    stepNumber: "04",
    title: "Receive Care at Home",
    subtitle: "Attentive care at your doorstep",
    description:
      "Your clinician arrives at your doorstep to deliver attentive care while keeping family members informed.",
    details: [
      "Calm, respectful bedside support at home",
      "Clear visit summaries for family members",
      "Continuous coordination for follow-up care",
    ],
    icon: HeartPulse,
  },
];

function StepVisualCanvas({
  step,
  reducedMotion,
}: {
  step: JourneyStep;
  reducedMotion: boolean;
}) {
  if (step.id === "share-needs") {
    return (
      <div className="relative flex flex-col gap-3 rounded-3xl border border-[#DDF5E9] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wide text-[#075B42] uppercase">
            Care Intake
          </span>
          <span className="rounded-full bg-[#DDF5E9] px-2.5 py-0.5 text-[11px] font-semibold text-[#075B42]">
            Step 01
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { label: "Elderly Care", icon: HeartHandshake, active: true },
            { label: "Nursing Visits", icon: Stethoscope, active: false },
            { label: "Rehabilitation", icon: HeartPulse, active: false },
            { label: "Home Location", icon: MapPin, active: true },
          ].map((item) => {
            const ItemIcon = item.icon;
            return (
              <div
                key={item.label}
                className={`flex items-center gap-2.5 rounded-2xl border p-3 text-xs font-medium ${
                  item.active
                    ? "border-[#075B42]/30 bg-[#F5FAF7] text-[#075B42]"
                    : "border-border bg-white text-muted-foreground"
                }`}
              >
                <ItemIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (step.id === "schedule-visit") {
    return (
      <div className="relative flex flex-col gap-3 rounded-3xl border border-[#DDF5E9] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wide text-[#075B42] uppercase">
            Preferred Window
          </span>
          <Clock className="h-4 w-4 text-[#0D8060]" aria-hidden="true" />
        </div>
        <div className="space-y-2.5">
          {[
            { title: "Morning Home Visit", tag: "Single Visit", selected: false },
            { title: "Daily Recovery Support", tag: "Recurring", selected: true },
            { title: "Extended Shift Coverage", tag: "12-Hr / 24-Hr", selected: false },
          ].map((slot) => (
            <div
              key={slot.title}
              className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-xs ${
                slot.selected
                  ? "border-[#075B42] bg-[#075B42] text-white shadow-sm"
                  : "border-[#DDF5E9] bg-[#F5FAF7] text-[#075B42]"
              }`}
            >
              <span className="font-semibold">{slot.title}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                  slot.selected
                    ? "bg-white/20 text-[#DDF5E9]"
                    : "bg-white text-[#0D8060]"
                }`}
              >
                {slot.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (step.id === "care-match") {
    return (
      <div className="relative flex flex-col gap-4 rounded-3xl border border-[#DDF5E9] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wide text-[#075B42] uppercase">
            Clinician Alignment
          </span>
          <ShieldCheck className="h-4 w-4 text-[#0D8060]" aria-hidden="true" />
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-1 flex-col items-center rounded-2xl bg-[#F5FAF7] p-3 text-center">
            <ClipboardList
              className="h-5 w-5 text-[#075B42]"
              aria-hidden="true"
            />
            <span className="mt-1.5 text-[11px] font-semibold text-[#075B42]">
              Care Plan
            </span>
          </div>
          <motion.div
            animate={reducedMotion ? undefined : { x: [0, 4, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="text-[#0D8060]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.div>
          <div className="flex flex-1 flex-col items-center rounded-2xl bg-[#075B42] p-3 text-center text-white shadow-sm">
            <UserCheck className="h-5 w-5 text-[#DDF5E9]" aria-hidden="true" />
            <span className="mt-1.5 text-[11px] font-semibold">
              Matched Nurse
            </span>
          </div>
          <motion.div
            animate={reducedMotion ? undefined : { x: [0, 4, 0] }}
            transition={{
              duration: 2.2,
              delay: 0.3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-[#0D8060]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.div>
          <div className="flex flex-1 flex-col items-center rounded-2xl bg-[#DDF5E9]/70 p-3 text-center">
            <Home className="h-5 w-5 text-[#075B42]" aria-hidden="true" />
            <span className="mt-1.5 text-[11px] font-semibold text-[#075B42]">
              Home Ready
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col gap-3 rounded-3xl border border-[#DDF5E9] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wide text-[#075B42] uppercase">
          In-Home Care &amp; Updates
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#DDF5E9] px-2.5 py-0.5 text-[11px] font-semibold text-[#075B42]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0D8060]" />
          Active Care
        </span>
      </div>
      <div className="space-y-2.5">
        <div className="flex items-center gap-3 rounded-2xl bg-[#F5FAF7] p-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#075B42] text-white">
            <HeartPulse className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold text-[#075B42]">
              Attentive Bedside Visit
            </p>
            <p className="text-[11px] text-muted-foreground">
              Delivered in the comfort of home
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-[#DDF5E9] bg-white p-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold text-[#075B42]">
              Family Care Coordination
            </p>
            <p className="text-[11px] text-muted-foreground">
              Clear updates shared after every visit
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HowItWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.75", "end 0.6"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const activeStep = journeySteps[activeIndex];
  const ActiveIcon = activeStep.icon;

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative overflow-hidden bg-white py-10 md:py-14 lg:py-16"
    >
      {/* Subtle floating decorative mint orbs */}
      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-16 -left-24 h-72 w-72 rounded-full bg-[#DDF5E9]/45 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { y: [0, 12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-0 bottom-16 h-80 w-80 rounded-full bg-sky-50/80 blur-3xl"
      />

      <Container className="relative z-10">
        <SectionHeader
          eyebrow="Interactive Care Journey"
          eyebrowVariant="green"
          eyebrowIcon={
            <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
          }
          title="How Nursio Works"
          description="Explore each stage of our home healthcare journey—from sharing your needs to welcoming your care professional at home."
        />

        {/* Desktop Horizontal Interactive Journey Track */}
        <div className="relative mt-10 hidden lg:block">
          {/* Base & Scroll-Animated Connecting Path */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-8 right-[12.5%] left-[12.5%] h-[3px] overflow-hidden rounded-full bg-[#DDF5E9]"
          >
            <motion.div
              style={{
                scaleX: shouldReduceMotion ? 1 : smoothProgress,
                transformOrigin: "left center",
              }}
              className="h-full w-full bg-gradient-to-r from-[#075B42] via-[#0D8060] to-[#075B42]"
            />
          </div>

          <div
            role="tablist"
            aria-label="Nursio booking journey steps"
            className="grid grid-cols-4 gap-6"
          >
            {journeySteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === activeIndex;
              const isCompleted = index < activeIndex;

              return (
                <motion.button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  initial={
                    shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.4, delay: index * 0.08, ease: "easeOut" }
                  }
                  className="group relative flex cursor-pointer flex-col items-center text-center focus-visible:outline-none"
                >
                  {/* Step Node */}
                  <div className="relative flex h-16 w-16 items-center justify-center">
                    {isActive && (
                      <motion.span
                        layoutId="desktopActiveStepRing"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 280, damping: 26 }
                        }
                        className="absolute inset-0 rounded-full border-2 border-[#075B42] bg-[#DDF5E9]/50"
                      />
                    )}
                    <span
                      className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-200 ${
                        isActive
                          ? "border-[#075B42] bg-[#075B42] text-white shadow-md"
                          : isCompleted
                            ? "border-[#0D8060] bg-[#DDF5E9] text-[#075B42]"
                            : "border-[#DDF5E9] bg-white text-[#075B42] group-hover:border-[#0D8060] group-hover:bg-[#F5FAF7]"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Step Number & Title */}
                  <span
                    className={`mt-4 font-display text-xs font-bold tracking-widest uppercase ${
                      isActive ? "text-[#0D8060]" : "text-muted-foreground"
                    }`}
                  >
                    Step {step.stepNumber}
                  </span>
                  <span
                    className={`mt-1 font-display text-base font-semibold transition-colors ${
                      isActive
                        ? "text-[#075B42]"
                        : "text-foreground/80 group-hover:text-[#075B42]"
                    }`}
                  >
                    {step.title}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Interactive Timeline */}
        <div className="relative mt-10 pl-8 lg:hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-3 w-[2px] bg-[#DDF5E9]"
          >
            <motion.div
              style={{
                scaleY: shouldReduceMotion ? 1 : smoothProgress,
                transformOrigin: "top center",
              }}
              className="h-full w-full bg-gradient-to-b from-[#075B42] to-[#0D8060]"
            />
          </div>

          <div className="space-y-3">
            {journeySteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === activeIndex;

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`relative flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                    isActive
                      ? "border-[#075B42] bg-[#F5FAF7] shadow-sm"
                      : "border-[#DDF5E9] bg-white hover:bg-[#F5FAF7]/60"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-1/2 -left-[25px] h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 ${
                      isActive
                        ? "border-[#075B42] bg-[#075B42]"
                        : "border-[#0D8060] bg-white"
                    }`}
                  />
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      isActive
                        ? "bg-[#075B42] text-white"
                        : "bg-[#DDF5E9] text-[#075B42]"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold tracking-wider text-[#0D8060] uppercase">
                      Step {step.stepNumber}
                    </p>
                    <p className="font-display text-sm font-semibold text-[#075B42]">
                      {step.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Featured Stage Showcase */}
        <div className="mt-6 lg:mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              role="tabpanel"
              initial={
                shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.28, ease: "easeOut" }
              }
              className="relative overflow-hidden rounded-[2.25rem] border border-[#DDF5E9] bg-gradient-to-br from-[#F5FAF7] via-white to-[#DDF5E9]/45 p-6 shadow-[0_24px_60px_-20px_rgba(7,91,66,0.14)] sm:p-10"
            >
              <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Left: Step Editorial Details */}
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#075B42] text-white">
                      <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#0D8060] uppercase">
                        Stage {activeStep.stepNumber} of 04
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {activeStep.subtitle}
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#075B42] sm:text-3xl">
                    {activeStep.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {activeStep.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#DDF5E9] pt-5">
                    {activeStep.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-center gap-2.5 text-sm font-medium text-foreground"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#0D8060]"
                          aria-hidden="true"
                        />
                        {detail}
                      </li>
                    ))}
                  </ul>

                  {/* Step Navigation & CTA */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) =>
                          prev === 0 ? journeySteps.length - 1 : prev - 1
                        )
                      }
                      aria-label="Previous step"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#DDF5E9] bg-white text-[#075B42] transition-colors hover:bg-[#DDF5E9]"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) =>
                          prev === journeySteps.length - 1 ? 0 : prev + 1
                        )
                      }
                      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#DDF5E9] bg-white px-4 font-display text-xs font-semibold text-[#075B42] transition-colors hover:bg-[#DDF5E9]"
                    >
                      Next Step
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <a
                      href="#book-care"
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-[#075B42] px-5 font-display text-xs font-semibold text-white transition-colors hover:bg-[#0D8060]"
                    >
                      Book Home Care
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Right: Bespoke Visual Identity per Stage */}
                <div className="lg:col-span-6">
                  <StepVisualCanvas
                    step={activeStep}
                    reducedMotion={shouldReduceMotion}
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
