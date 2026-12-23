import { liveAppNavItems, liveApps } from "@goliath/catalog";
import { brand } from "@goliath/ui/brand";
import type { FooterLink, NavItem } from "@goliath/ui/types";
import { ACADEMY_NOTICE_PATH } from "./academyEligibility.ts";

export const nav: NavItem[] = [
  { href: "/academy/", label: "Academy" },
  { href: "/technology/", label: "Technology" },
  { href: "/partnerships/", label: "Partnerships" },
  { href: "/investors/", label: "Investors" },
  { href: "/products/", label: "Products" },
  { href: "/apps/", label: "Apps" },
  { href: "/deployments/", label: "Deployments" },
  { href: "/contact/", label: "Contact" },
  ...liveAppNavItems(),
];

export const footerLinks: FooterLink[] = [
  { href: "/academy/", label: "Academy" },
  { href: ACADEMY_NOTICE_PATH, label: "Academy Notice & Portal" },
  { href: "/technology/", label: "Technology" },
  { href: "/partnerships/", label: "Partnerships" },
  { href: "/investors/", label: "Investors" },
  { href: "/products/", label: "Products" },
  { href: "/apps/", label: "Apps" },
  ...liveApps.map((app) => ({ href: app.href, label: app.host })),
  { href: brand.github, label: "GitHub" },
  { href: "/contact/", label: "Contact" },
  { href: brand.contactMailto, label: brand.contactEmail },
];
