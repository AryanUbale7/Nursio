"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Menu, X } from "lucide-react";
import { navItems } from "@/lib/site";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 w-full bg-transparent px-4 pt-4 sm:px-6 sm:pt-5">
      <div className="mx-auto max-w-6xl">
        <div className="pointer-events-auto flex h-[72px] items-center justify-between gap-6 rounded-full border border-[#DDF5E9] bg-[#FFFFFF] px-6 shadow-[0_12px_36px_-10px_rgba(7,91,66,0.22)] sm:h-20 sm:px-8">
            {/* Official Nursio Logo (706x353, 2:1 aspect ratio) */}
            <Link
              href="/"
              className="inline-flex shrink-0 items-center transition-opacity hover:opacity-90"
            >
              <Image
                src="/nursio.png"
                alt="Nursio — Nurturing Better Lives"
                width={200}
                height={100}
                priority
                className="h-[54px] w-auto object-contain sm:h-[60px]"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-2 md:flex"
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-[#075B42] transition-colors hover:bg-[#F5FAF7] hover:text-[#0D8060]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Desktop Primary CTA */}
            <div className="hidden items-center md:flex">
              <Link
                href="#book-care"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#075B42] px-6 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#0D8060] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B42]"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                Book Home Care
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#DDF5E9] bg-[#F5FAF7] text-[#075B42] transition-colors hover:bg-[#DDF5E9] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Animated Mobile Dropdown */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="pointer-events-auto mt-3 overflow-hidden rounded-3xl border border-[#DDF5E9] bg-[#FFFFFF] p-4 shadow-[0_16px_40px_-12px_rgba(7,91,66,0.28)] md:hidden"
              >
                <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-2xl px-4 py-2.5 text-sm font-medium text-[#075B42] transition-colors hover:bg-[#F5FAF7] hover:text-[#0D8060]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-3 border-t border-[#DDF5E9] pt-3">
                  <Link
                    href="#book-care"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#075B42] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0D8060]"
                  >
                    <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                    Book Home Care
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
  );
}
