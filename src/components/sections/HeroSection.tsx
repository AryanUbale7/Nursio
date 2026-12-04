"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Search,
  Stethoscope,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

export function HeroSection() {
  const [service, setService] = useState("");
  const [location, setLocation] = useState("");
  const [schedule, setSchedule] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleBookingSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      style={{ backgroundImage: "url('/images/nursio-home-care-hero.png')" }}
      className="relative overflow-hidden bg-cover bg-center bg-no-repeat pt-28 pb-10 md:bg-[center_25%] md:pt-32 md:pb-12 lg:pt-36 lg:pb-14"
    >
      {/* Subtle 20% Nursio-green tint so the nurse & patient remain clearly visible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#075B42]/20"
      />
      {/* Gentle readability gradient only behind upper text & bottom white transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-[#075B42]/55 via-[#075B42]/20 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/55 to-transparent"
      />

      <Container className="relative z-10 flex flex-col gap-8 sm:gap-10">
        {/* Centered Editorial Headline & Primary CTA */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-2xl pt-2 text-center sm:pt-4"
        >
          <h1 className="font-display text-4xl font-bold tracking-tight text-white drop-shadow-[0_2px_14px_rgba(7,91,66,0.45)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Compassionate Care
            <span className="mt-1 block text-[#DDF5E9]">Right at Home</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl font-sans text-base leading-relaxed text-white/95 drop-shadow-[0_1px_6px_rgba(7,91,66,0.45)] sm:text-lg">
            Post-operative recovery, skilled nursing, and personalized elder care —
            matched with vetted clinicians and delivered to your doorstep.
          </p>

          <div className="mt-8 flex items-center justify-center">
            <a
              href="#book-care"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[#FFFFFF] px-7 font-display text-sm font-semibold text-[#075B42] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#DDF5E9] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book Home Care
              <ArrowRight className="h-4 w-4 text-[#075B42]" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Floating Booking / Care Search Bar */}
        <motion.div
          id="book-care"
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
          className="relative z-20 mx-auto w-full max-w-4xl"
        >
          <form
            onSubmit={handleBookingSubmit}
            className="rounded-3xl border border-border bg-white/95 p-3 shadow-[var(--shadow-soft)] backdrop-blur-md sm:p-4"
          >
            <div className="grid gap-3 md:grid-cols-12 md:items-center">
              <label className="flex items-center gap-3 rounded-2xl bg-[#F5FAF7] px-4 py-3 md:col-span-4">
                <Stethoscope
                  className="h-4 w-4 shrink-0 text-[#075B42]"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={service}
                  onChange={(e) => {
                    setService(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Service (e.g. Post-op, Elder care)"
                  aria-label="Care service or clinical need"
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </label>

              <label className="flex items-center gap-3 rounded-2xl bg-[#F5FAF7] px-4 py-3 md:col-span-3">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#0D8060]"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="City or Zip code"
                  aria-label="City or Zip code"
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </label>

              <label className="flex items-center gap-3 rounded-2xl bg-[#F5FAF7] px-4 py-3 md:col-span-3">
                <Calendar
                  className="h-4 w-4 shrink-0 text-[#075B42]"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={schedule}
                  onChange={(e) => {
                    setSchedule(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Preferred date or plan"
                  aria-label="Preferred date or insurance plan"
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </label>

              <div className="md:col-span-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full rounded-2xl bg-[#075B42] hover:bg-[#0D8060]"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Find Care
                </Button>
              </div>
            </div>

            {submitted && (
              <p
                role="status"
                className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-[#F5FAF7] px-4 py-2 text-xs font-medium text-[#075B42]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Care request preview ready
                {service ? ` for ${service}` : ""}
                {location ? ` in ${location}` : ""}. Full booking flow coming in
                the next phase.
              </p>
            )}
          </form>
        </motion.div>
      </Container>
    </section>
  );
}
