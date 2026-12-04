"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { FaqItem } from "@/types";

const faqItems: FaqItem[] = [
  {
    id: "booking",
    question: "How do I book a home healthcare visit with Nursio?",
    answer:
      "You can start directly from the booking bar at the top of the page by entering your required service, city or zip code, and preferred schedule. Our care coordination team then confirms availability and matches a suitable clinician.",
  },
  {
    id: "services",
    question: "What types of home healthcare services are available?",
    answer:
      "Nursio offers Elderly Care, Skilled Nursing Visits, Critical Care, Maternity & Newborn Care, Home Rehabilitation, and Medical Equipment Rentals—each tailored to your household's clinical needs.",
  },
  {
    id: "scheduling",
    question: "Can I schedule recurring shifts or adjust visit timings?",
    answer:
      "Yes. Whether you need a single nursing visit, daily support, or 12-hour and 24-hour shift coverage, schedules can be arranged around your routine and adjusted as recovery progresses.",
  },
  {
    id: "payments",
    question: "How do pricing and payment options work?",
    answer:
      "Pricing is shared transparently upfront based on the selected service, visit duration, and care requirements—with clear invoices and no unexpected charges.",
  },
  {
    id: "support",
    question: "How are family members supported and kept informed?",
    answer:
      "Our coordination team provides clear visit updates, care notes, and responsive support so both patients and family caregivers feel confident throughout the care journey.",
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="bg-white py-10 md:py-14 lg:py-16">
      <Container>
        <SectionHeader
          eyebrow="Common Questions"
          eyebrowVariant="green"
          eyebrowIcon={<HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />}
          title="Frequently Asked Questions"
          description="Clear answers on booking home care, available services, flexible scheduling, payments, and ongoing family support."
        />

        <div className="mx-auto mt-8 max-w-3xl space-y-3 sm:mt-10">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-button-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-border bg-surface/40 transition-colors hover:bg-surface/70"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-nursio-600 sm:px-6 sm:py-5"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-nursio-600 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-border/60 bg-white px-5 py-4 text-sm leading-relaxed text-muted-foreground sm:px-6 sm:py-5">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
