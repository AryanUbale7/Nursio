import type { NavItem } from "@/types";

export const siteConfig = {
  name: "Nursio",
  tagline: "Compassionate Care, Right at Home",
  description:
    "Licensed registered nurses, post-operative recovery, and personalized home healthcare — scheduled in minutes and delivered to your doorstep.",
} as const;

export const navItems: NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "Care Team", href: "#care-team" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Coverage", href: "#coverage" },
  { label: "Contact", href: "#contact" },
];
