import type { Testimonial } from "@/lib/content/testimonials";

/**
 * A client's own words about the project, under its summary. Renders nothing
 * without an approved testimonial, so the card never shows a gap or a
 * placeholder.
 */
export function ClientQuote({ testimonial }: { testimonial: Testimonial | undefined }) {
  if (!testimonial) return null;

  return (
    <figure className="client-quote">
      <blockquote>
        <p>{testimonial.quote}</p>
      </blockquote>
      <figcaption>
        <span className="client-quote-name">{testimonial.name}</span>
        {" · "}
        {testimonial.role}, {testimonial.business}
      </figcaption>
    </figure>
  );
}
