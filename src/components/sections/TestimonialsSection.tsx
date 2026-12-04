"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  MessageSquareQuote,
  Quote,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { TestimonialItem } from "@/types";

const AUTOPLAY_INTERVAL_MS = 5000;
const INTERACTION_RESUME_DELAY_MS = 4000;

const demoTestimonials: TestimonialItem[] = [
  {
    id: "demo-1",
    quote:
      "Sample review (demo): Having a dedicated nurse visit our home made post-surgery recovery calm and stress-free for the entire family.",
    authorLabel: "Sample Patient Family • Demo",
    careType: "Post-Op Nursing Visits",
    isDemo: true,
  },
  {
    id: "demo-2",
    quote:
      "Sample review (demo): Scheduling daily elder care support was straightforward, and the clear visit updates kept everyone in the loop.",
    authorLabel: "Sample Caregiver • Demo",
    careType: "Elderly Care Support",
    isDemo: true,
  },
  {
    id: "demo-3",
    quote:
      "Sample review (demo): The home equipment setup and follow-up nursing guidance gave us confidence from day one.",
    authorLabel: "Sample Household • Demo",
    careType: "Rehabilitation & Equipment",
    isDemo: true,
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 28 : -28,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -28 : 28,
    scale: 0.985,
  }),
};

export function TestimonialsSection() {
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isInteractionPaused, setIsInteractionPaused] = useState(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const isPaused =
    shouldReduceMotion || isHovered || isFocused || isInteractionPaused;

  const pauseBrieflyForInteraction = useCallback(() => {
    setIsInteractionPaused(true);
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = setTimeout(() => {
      setIsInteractionPaused(false);
    }, INTERACTION_RESUME_DELAY_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const intervalId = setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % demoTestimonials.length, 1]);
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [isPaused]);

  const featuredStory = demoTestimonials[activeIndex];
  const supportingStories = demoTestimonials
    .map((story, idx) => ({ story, index: idx }))
    .filter(({ index }) => index !== activeIndex);

  const handlePrev = () => {
    pauseBrieflyForInteraction();
    setSlide(([prev]) => [
      prev === 0 ? demoTestimonials.length - 1 : prev - 1,
      -1,
    ]);
  };

  const handleNext = () => {
    pauseBrieflyForInteraction();
    setSlide(([prev]) => [(prev + 1) % demoTestimonials.length, 1]);
  };

  const handleSelectIndex = (targetIndex: number) => {
    if (targetIndex === activeIndex) return;
    pauseBrieflyForInteraction();
    setSlide(([prev]) => [targetIndex, targetIndex > prev ? 1 : -1]);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      aria-label="Demo testimonials carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsFocused(false);
        }
      }}
      onKeyDown={handleKeyDown}
      className="relative overflow-hidden bg-gradient-to-b from-[#F5FAF7]/70 via-white to-white py-10 md:py-14 lg:py-16"
    >
      <Container>
        <SectionHeader
          eyebrow="Demo Testimonials • Sample Layout"
          eyebrowVariant="sky"
          eyebrowIcon={
            <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
          }
          title="Stories of Calm Care at Home"
          description="Preview of our editorial family story layout using clearly marked demo placeholder content."
        />

        {/* Asymmetric Editorial Layout: Featured Carousel Panel + Supporting Previews */}
        <div className="mt-8 grid items-stretch gap-6 sm:mt-10 lg:grid-cols-12 lg:gap-8">
          {/* Featured Story Carousel */}
          <div className="lg:col-span-7">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-[#DDF5E9] bg-[#F5FAF7] shadow-[0_20px_50px_-24px_rgba(7,91,66,0.16)]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.article
                  key={featuredStory.id}
                  custom={direction}
                  variants={shouldReduceMotion ? undefined : slideVariants}
                  initial={shouldReduceMotion ? false : "enter"}
                  animate="center"
                  exit={shouldReduceMotion ? undefined : "exit"}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.34, ease: "easeOut" }
                  }
                  drag={shouldReduceMotion ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={handleDragEnd}
                  aria-live="polite"
                  className="flex flex-1 cursor-grab flex-col justify-between p-7 active:cursor-grabbing sm:p-10 lg:cursor-default lg:active:cursor-default"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#075B42] text-[#DDF5E9]">
                        <Quote className="h-5 w-5" aria-hidden="true" />
                      </span>

                      <span className="rounded-full border border-[#DDF5E9] bg-white px-3 py-1 text-[11px] font-semibold tracking-wide text-[#075B42] uppercase">
                        Sample Placeholder • Demo
                      </span>
                    </div>

                    {/* Oversized Quotation Typography */}
                    <div className="relative mt-7">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none block font-display text-6xl leading-none font-bold text-[#0D8060]/20 select-none"
                      >
                        &ldquo;
                      </span>
                      <blockquote className="-mt-4 font-display text-xl leading-snug font-medium tracking-tight text-[#075B42] sm:text-2xl lg:text-[1.65rem]">
                        {featuredStory.quote}
                      </blockquote>
                    </div>
                  </div>

                  {/* Attribution */}
                  <div className="mt-8 border-t border-[#DDF5E9] pt-6">
                    <p className="font-display text-base font-semibold text-[#075B42]">
                      {featuredStory.authorLabel}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#0D8060]">
                      {featuredStory.careType}
                    </p>
                  </div>
                </motion.article>
              </AnimatePresence>

              {/* Controls Footer + Autoplay Progress Bar */}
              <div className="relative border-t border-[#DDF5E9]/80 bg-white/70 px-7 py-4 backdrop-blur-xs sm:px-10">
                <div className="flex items-center justify-between gap-4">
                  {/* Pagination Dots */}
                  <div
                    className="flex items-center gap-2"
                    role="tablist"
                    aria-label="Select demo story"
                  >
                    {demoTestimonials.map((item, idx) => {
                      const isSelected = idx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          aria-label={`View demo story ${idx + 1}`}
                          onClick={() => handleSelectIndex(idx)}
                          className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                            isSelected
                              ? "w-7 bg-[#075B42]"
                              : "w-2 bg-[#DDF5E9] hover:bg-[#0D8060]/50"
                          }`}
                        />
                      );
                    })}
                  </div>

                  {/* Previous / Next Buttons */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous demo story"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#DDF5E9] bg-white text-[#075B42] transition-all duration-200 hover:scale-105 hover:bg-[#DDF5E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B42]"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next demo story"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#075B42] text-white transition-all duration-200 hover:scale-105 hover:bg-[#0D8060] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B42]"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Subtle Autoplay Interval Progress Indicator */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[3px] overflow-hidden bg-[#DDF5E9]/70"
                >
                  {!isPaused ? (
                    <motion.div
                      key={`progress-${activeIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: AUTOPLAY_INTERVAL_MS / 1000,
                        ease: "linear",
                      }}
                      style={{ transformOrigin: "left center" }}
                      className="h-full w-full bg-gradient-to-r from-[#075B42] to-[#0D8060]"
                    />
                  ) : (
                    <div className="h-full w-full bg-[#0D8060]/30" />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Synchronized Supporting Stories Column */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {supportingStories.map(({ story, index }) => (
              <motion.button
                key={story.id}
                type="button"
                layout={!shouldReduceMotion}
                onClick={() => handleSelectIndex(index)}
                aria-label={`Feature ${story.careType} demo story`}
                className="group flex flex-1 cursor-pointer flex-col justify-between rounded-3xl border border-border bg-white p-6 text-left shadow-[0_8px_24px_-14px_rgba(7,91,66,0.1)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#DDF5E9] hover:bg-[#F5FAF7]/60 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B42]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-wider text-[#0D8060] uppercase">
                      {story.careType}
                    </span>
                    <span className="rounded-full bg-[#F5FAF7] px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground ring-1 ring-[#DDF5E9]">
                      Demo Placeholder
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3.5 text-xs">
                  <span className="font-display font-semibold text-[#075B42]">
                    {story.authorLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#0D8060] transition-transform group-hover:translate-x-0.5">
                    Read story
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
