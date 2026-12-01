/**
 * Client testimonials, shown on the homepage inside the matching project's
 * card in Selected work.
 *
 * **Only real, approved quotes.** PRODUCT.md forbids inventing testimonials:
 * add one only when the client has written or approved the exact wording and
 * agreed to their name and business appearing with it. While this list is
 * empty, nothing renders (PRODUCT.md principle 4: no placeholders).
 *
 * To add one:
 *   {
 *     caseStudy: "sherryberries",          // a CASE_STUDIES slug
 *     quote: "Their exact words, unedited beyond typos.",
 *     name: "First Last",
 *     role: "Owner",
 *     business: "SherryBerries",
 *     approved: "2026-12-01",              // when the client approved it
 *   },
 */

export type Testimonial = {
  /** The `CASE_STUDIES` slug of the project the client is talking about. */
  caseStudy: string;
  quote: string;
  name: string;
  role: string;
  business: string;
  /** ISO date the client approved the wording and attribution. */
  approved: string;
};

export const TESTIMONIALS: readonly Testimonial[] = [];

/** The approved quote for a project, if there is one. */
export function testimonialFor(
  slug: string,
  list: readonly Testimonial[] = TESTIMONIALS,
): Testimonial | undefined {
  return list.find((item) => item.caseStudy === slug);
}
