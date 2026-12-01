export type NavItem = {
  /** Where the link goes: a homepage section (`/#id`) or a page. */
  href: string;
  label: string;
};

/** The feature catalogue's own page. */
export const FEATURES_HREF = "/features";

/**
 * The header navigation, in the order a customer asks: what do you do and
 * what does it cost, what have you done, what could mine have, how does it
 * work, who are you, and the questions left over. Each label matches the
 * heading it lands on ("Build your system" is the /features page's title).
 * Contact has no nav link: "Start a project" beside it goes there. Homepage links are written
 * as `/#id` so they work from every page; on the homepage they scroll in
 * place. Keep the ids in step with the homepage sections.
 */
export const NAV_ITEMS: readonly NavItem[] = [
  { href: "/#offers", label: "Services & prices" },
  { href: "/#work", label: "Work" },
  { href: FEATURES_HREF, label: "Build your system" },
  { href: "/#process", label: "How we work" },
  { href: "/#founder", label: "About" },
  { href: "/#faq", label: "FAQ" },
] as const;

/** The one primary action, everywhere on the site. */
export const START_PROJECT_HREF = "/#contact";
