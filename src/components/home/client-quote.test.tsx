import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { CASE_STUDIES } from "@/lib/content/case-studies";
import { TESTIMONIALS, testimonialFor, type Testimonial } from "@/lib/content/testimonials";

import { ClientQuote } from "./client-quote";

afterEach(cleanup);

/* A test fixture only: real quotes go in testimonials.ts once approved. */
const FIXTURE: Testimonial = {
  caseStudy: "sherryberries",
  quote: "Fixture quote for the test.",
  name: "Test Person",
  role: "Owner",
  business: "Test Shop",
  approved: "2026-11-30",
};

describe("client quote", () => {
  it("renders nothing without a testimonial", () => {
    const { container } = render(<ClientQuote testimonial={undefined} />);
    expect(container.innerHTML).toBe("");
  });

  it("shows the quote with its attribution", () => {
    render(<ClientQuote testimonial={FIXTURE} />);
    expect(screen.getByText("Fixture quote for the test.").closest("blockquote")).not.toBeNull();
    expect(screen.getByText("Test Person")).toBeTruthy();
    expect(screen.getByText(/Owner, Test Shop/)).toBeTruthy();
  });

  it("finds a quote by its project", () => {
    expect(testimonialFor("sherryberries", [FIXTURE])).toBe(FIXTURE);
    expect(testimonialFor("autistic-kids-connection", [FIXTURE])).toBeUndefined();
  });
});

describe("published testimonials", () => {
  it("each belong to a real project and carry an approval date", () => {
    const slugs = new Set(CASE_STUDIES.map((study) => study.slug));
    for (const item of TESTIMONIALS) {
      expect(slugs.has(item.caseStudy)).toBe(true);
      expect(item.approved).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(item.quote.trim()).not.toBe("");
    }
  });
});
