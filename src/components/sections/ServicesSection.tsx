"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Baby,
  Check,
  HeartHandshake,
  HeartPulse,
  PackageCheck,
  Play,
  RotateCcw,
  Stethoscope,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { HealthcareService } from "@/types";

interface DetailedService extends HealthcareService {
  shortLabel: string;
  imageSrc: string;
  imageAlt: string;
  /** Optional path to a real video asset in /public (e.g. "/videos/elderly-care.mp4") */
  videoSrc?: string;
  icon: typeof Stethoscope;
}

const services: DetailedService[] = [
  {
    id: "elderly-care",
    category: "Daily Support",
    title: "Elderly Care",
    shortLabel: "Attentive daily support & mobility assistance for seniors.",
    description:
      "Dignified, attentive assistance for seniors at home—supporting daily routines, mobility, medication reminders, and comforting companionship.",
    highlights: [
      "Personalized daily care routines",
      "Safe mobility & fall-prevention support",
      "Clear updates for family caregivers",
    ],
    accent: "green",
    imageSrc: "/images/nursio-home-care-hero.png",
    imageAlt: "Nursio nurse supporting an elderly patient at home",
    icon: HeartHandshake,
  },
  {
    id: "nursing-visits",
    category: "Skilled Nursing",
    title: "Nursing Visits",
    shortLabel: "Scheduled home visits for wound care, vitals & injections.",
    description:
      "Convenient home nursing visits for wound dressing, post-surgical checkups, vitals monitoring, and routine clinical support.",
    highlights: [
      "Flexible visit scheduling at home",
      "Attentive wound & recovery care",
      "Coordinated visit notes for families",
    ],
    accent: "sky",
    imageSrc: "/images/hero-nurse.jpg",
    imageAlt: "Nursio registered nurse prepared for a home visit",
    icon: Stethoscope,
  },
  {
    id: "critical-care",
    category: "Intensive Home Care",
    title: "Critical Care",
    shortLabel: "Focused bedside monitoring for complex recovery needs.",
    description:
      "Dedicated bedside nursing support for patients requiring continuous observation, structured shift handovers, and attentive recovery care at home.",
    highlights: [
      "Extended & shift-based home coverage",
      "Continuous bedside observation",
      "Structured care team coordination",
    ],
    accent: "green",
    imageSrc: "/images/nursio-home-care-hero.png",
    imageAlt: "Nursio home care clinician assisting a patient in a calm home setting",
    icon: Activity,
  },
  {
    id: "maternity-care",
    category: "Mother & Newborn",
    title: "Maternity Care",
    shortLabel: "Gentle postpartum and newborn care in the comfort of home.",
    description:
      "Supportive postpartum nursing and newborn care helping new mothers and families feel confident during the early weeks at home.",
    highlights: [
      "Post-delivery maternal comfort checks",
      "Gentle newborn care assistance",
      "Practical guidance for new parents",
    ],
    accent: "sky",
    imageSrc: "/images/hero-nurse.jpg",
    imageAlt: "Nursio care specialist ready to support mother and baby at home",
    icon: Baby,
  },
  {
    id: "rehabilitation",
    category: "Recovery & Mobility",
    title: "Rehabilitation",
    shortLabel: "Guided at-home recovery to rebuild strength and balance.",
    description:
      "Structured home recovery support for orthopedic, post-surgical, and mobility needs—helping patients regain independence safely.",
    highlights: [
      "Post-operative mobility assistance",
      "Guided strength & balance routines",
      "Step-by-step recovery support",
    ],
    accent: "green",
    imageSrc: "/images/nursio-home-care-hero.png",
    imageAlt: "Nursio clinician supporting senior mobility and rehabilitation at home",
    icon: HeartPulse,
  },
  {
    id: "equipment-rentals",
    category: "Medical Gear",
    title: "Equipment Rentals",
    shortLabel: "Home medical equipment delivered and set up at your doorstep.",
    description:
      "Clean, reliable home healthcare equipment delivered directly to your household with clear setup guidance and flexible rental durations.",
    highlights: [
      "Doorstep delivery & home setup",
      "Essential mobility & recovery gear",
      "Flexible short- and long-term plans",
    ],
    accent: "sky",
    imageSrc: "/images/hero-nurse.jpg",
    imageAlt: "Nursio clinician coordinating home medical equipment support",
    icon: PackageCheck,
  },
];

type PlaybackState = "idle" | "playing" | "ended" | "unavailable";

export function ServicesSection() {
  const [activeId, setActiveId] = useState<string>(services[0].id);
  const [playbackState, setPlaybackState] = useState<PlaybackState>("idle");
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeService =
    services.find((service) => service.id === activeId) ?? services[0];
  const ActiveIcon = activeService.icon;

  const handleSelectService = (id: string) => {
    setActiveId(id);
    setPlaybackState("idle");
  };

  const handleStartPlayback = () => {
    if (!activeService.videoSrc) {
      setPlaybackState("unavailable");
      return;
    }
    setPlaybackState("playing");
  };

  const handleReplay = () => {
    if (!activeService.videoSrc) return;
    setPlaybackState("playing");
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      void videoRef.current.play();
    }
  };

  return (
    <section
      id="services"
      className="bg-gradient-to-b from-[#F5FAF7] via-white to-white py-10 md:py-14 lg:py-16"
    >
      <Container>
        <SectionHeader
          eyebrow="Holistic Care Solutions"
          eyebrowVariant="green"
          eyebrowIcon={<Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />}
          title="Comprehensive Home Care, Tailored to Your Family"
          description="Explore our core home healthcare services. Select a care area below to view details, key benefits, and booking options."
        />

        <div className="mt-8 grid items-start gap-8 sm:mt-10 lg:grid-cols-12">
          {/* Left Side: Vertical Clickable Service Navigation */}
          <div
            role="tablist"
            aria-label="Nursio home healthcare services"
            className="flex flex-col gap-3 lg:col-span-5"
          >
            {services.map((service) => {
              const Icon = service.icon;
              const isActive = service.id === activeService.id;
              const isGreen = service.accent === "green";

              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectService(service.id)}
                  className={`group flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-200 ${
                    isActive
                      ? "border-[#075B42] bg-[#F5FAF7] shadow-[var(--shadow-soft)]"
                      : "border-border bg-white hover:border-[#DDF5E9] hover:bg-[#F5FAF7]/60"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? "bg-[#075B42] text-white"
                        : isGreen
                          ? "bg-[#DDF5E9] text-[#075B42]"
                          : "bg-sky-50 text-sky-600"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`font-display text-base font-semibold ${
                          isActive ? "text-[#075B42]" : "text-foreground"
                        }`}
                      >
                        {service.title}
                      </h3>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isActive
                            ? "translate-x-0.5 text-[#075B42]"
                            : "text-muted-foreground/50 group-hover:translate-x-0.5"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {service.shortLabel}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Side: Interactive Media Preview & Service Details */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="overflow-hidden rounded-3xl border border-[#DDF5E9] bg-white shadow-[var(--shadow-soft)]"
              >
                {/* Interactive Media / Video Preview */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F5FAF7]">
                  {playbackState === "playing" && activeService.videoSrc ? (
                    <video
                      ref={videoRef}
                      src={activeService.videoSrc}
                      poster={activeService.imageSrc}
                      controls
                      autoPlay
                      playsInline
                      onEnded={() => setPlaybackState("ended")}
                      aria-label={`${activeService.title} service video`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <>
                      <Image
                        src={activeService.imageSrc}
                        alt={activeService.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover object-top"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#075B42]/50 via-[#075B42]/10 to-transparent"
                      />

                      {playbackState === "idle" && (
                        <button
                          type="button"
                          onClick={handleStartPlayback}
                          aria-label={`Play ${activeService.title} overview video`}
                          className="group/play absolute inset-0 flex cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
                        >
                          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/60 bg-white/95 text-[#075B42] shadow-xl backdrop-blur-sm transition-transform duration-200 group-hover/play:scale-108">
                            <Play
                              className="ml-0.5 h-6 w-6 fill-[#075B42]"
                              aria-hidden="true"
                            />
                          </span>
                        </button>
                      )}

                      {playbackState === "ended" && (
                        <div className="absolute inset-0 flex items-center justify-center bg-[#075B42]/45 backdrop-blur-[2px]">
                          <button
                            type="button"
                            onClick={handleReplay}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 font-display text-sm font-semibold text-[#075B42] shadow-lg transition-transform hover:scale-105"
                          >
                            <RotateCcw className="h-4 w-4" aria-hidden="true" />
                            Replay Video
                          </button>
                        </div>
                      )}

                      {playbackState === "unavailable" && (
                        <div
                          role="status"
                          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#075B42]/75 px-6 text-center text-white backdrop-blur-xs"
                        >
                          <p className="max-w-sm text-sm font-medium text-[#DDF5E9]">
                            No video asset is configured yet for{" "}
                            <span className="font-semibold text-white">
                              {activeService.title}
                            </span>
                            . Add a video file path in{" "}
                            <code className="rounded bg-white/15 px-1.5 py-0.5 text-xs">
                              videoSrc
                            </code>{" "}
                            to enable inline playback.
                          </p>
                          <button
                            type="button"
                            onClick={() => setPlaybackState("idle")}
                            className="cursor-pointer rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/25"
                          >
                            Back to Preview
                          </button>
                        </div>
                      )}

                      <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#075B42] shadow-sm backdrop-blur-sm">
                        <ActiveIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        {activeService.category}
                      </div>
                    </>
                  )}
                </div>

                {/* Service Content */}
                <div className="p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-semibold text-[#075B42] sm:text-3xl">
                    {activeService.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {activeService.description}
                  </p>

                  <ul className="mt-6 grid gap-2.5 border-t border-[#DDF5E9] pt-5 sm:grid-cols-1">
                    {activeService.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm font-medium text-foreground"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DDF5E9] text-[#075B42]">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href="#book-care"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#075B42] px-6 font-display text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0D8060]"
                    >
                      Book {activeService.title}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#how-it-works"
                      className="inline-flex h-11 items-center justify-center rounded-full border border-[#DDF5E9] bg-[#F5FAF7] px-5 font-display text-sm font-medium text-[#075B42] transition-colors hover:bg-[#DDF5E9]"
                    >
                      How Booking Works
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
