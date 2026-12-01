import type { ComponentType } from "react";

import {
  AlertIcon,
  AppIcon,
  CardIcon,
  CloudIcon,
  CodeIcon,
  DatabaseIcon,
  LayersIcon,
  MailIcon,
  PersonIcon,
  ShieldIcon,
  TriangleIcon,
  type IconProps,
} from "@/components/icons";

export type SystemNode = {
  label: string;
  sub: string;
  icon: ComponentType<IconProps>;
};

/**
 * The live system on the homepage: SherryBerries in production, drawn from
 * the same architecture as its case study (`case-studies.ts`). Every node is
 * a real part of that system — keep the two in step. Both lines are in a
 * business owner's words (owner decision, 2026-11-30): the label says what
 * the part is, `sub` what it does for the shop. The technology names live in
 * the case study, one click away. `sub` never wraps: keep it to 18
 * characters on the path and 16 on the narrower service nodes, or it clips
 * at 1000px (system.test.ts holds the line).
 */
export const SYSTEM_NAME = "sherryberries / production";

/** The request path, left to right. */
export const SYSTEM_PATH: readonly SystemNode[] = [
  { label: "Customer", sub: "Phone or computer", icon: PersonIcon },
  { label: "Storefront", sub: "Where they shop", icon: AppIcon },
  { label: "Order handling", sub: "Checks each order", icon: CodeIcon },
  { label: "Data access", sub: "Saves every change", icon: TriangleIcon },
  { label: "Database", sub: "Orders and stock", icon: DatabaseIcon },
];

/** The services order handling calls, left to right. */
export const SYSTEM_SERVICES: readonly SystemNode[] = [
  { label: "Secure sign-in", sub: "Private accounts", icon: ShieldIcon },
  { label: "Online payments", sub: "Card checkout", icon: CardIcon },
  { label: "Order emails", sub: "Confirmations", icon: MailIcon },
  { label: "File storage", sub: "Private receipts", icon: CloudIcon },
  /* Rate limiting on sign-in, search and contact. */
  { label: "Abuse protection", sub: "Limits spam", icon: LayersIcon },
  { label: "Error alerts", sub: "Flags problems", icon: AlertIcon },
];

/**
 * Events the strip cycles through, each something the real store does
 * (see the SherryBerries case study), in plain words. Pairs: left, right.
 */
export const SYSTEM_EVENTS: readonly (readonly [string, string])[] = [
  ["checkout · stock held", "payment · recorded once"],
  ["receipt uploaded · kept private", "staff review · payment approved"],
  ["order confirmed · email sent", "promo code · limit enforced"],
];
