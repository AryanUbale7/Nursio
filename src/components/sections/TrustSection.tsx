"use client";

import { motion } from "framer-motion";
import {
  ClipboardCheck,
  HeartHandshake,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const trustStandards = [
  {
    id: "qualified-clinicians",
    title: "Qualified Care Professionals",
    description:
      "Every home visit is matched with trained nursing and caregiving professionals suited to the patient's needs.",
    tag: "Care Matching",
    icon: UserCheck,
    accent: "green" as const,
  },
  {
    id: "structured-protocols",
    title: "Structured Home Care Routines",
    description:
      "Consistent visit checklists and attentive clinical practices designed around safety, hygiene, and patient comfort.",
    tag: "Clinical Focus",
    icon: ClipboardCheck,
    accent: "sky" as const,
  },
  {
    id: "transparent-coordination",
    title: "Transparent Coordination",
    description:
      "Clear scheduling, straightforward service expectations, and open communication from booking through each visit.",
    tag: "Clarity First",
    icon: ShieldCheck,
    accent: "green" as const,
  },
  {
    id: "family-centered",
    title: "Family-Centered Support",
    description:
      "Thoughtful updates and responsive coordination keep loved ones informed and supported throughout recovery.",
    tag: "Ongoing Support",
    icon: HeartHandshake,
    accent: "sky" as const,
  },
];

export function TrustSection() {
  return (
    <section id="coverage" className="bg-white py-10 md:py-14 lg:py-16">
      <Container>
        <SectionHeader
          eyebrow="Trust & Clinical Standards"
          eyebrowVariant="sky"
          eyebrowIcon={<ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />}
          title="Built on Attentive Care and Clear Standards"
          description="Nursio focuses on dependable home healthcare practices, respectful bedside support, and clear communication for every household."
        />

        <div className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
          {trustStandards.map((item, index) => {
            const Icon = item.icon;
            const isGreen = item.accent === "green";

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: "easeOut",
                }}
                className="flex flex-col rounded-3xl border border-[#DDF5E9] bg-[#F5FAF7]/65 p-6 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                      isGreen
                        ? "bg-[#DDF5E9] text-[#075B42]"
                        : "bg-sky-50 text-sky-600"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                      isGreen
                        ? "bg-[#DDF5E9]/80 text-[#075B42]"
                        : "bg-sky-50 text-sky-600"
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-[#075B42]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
