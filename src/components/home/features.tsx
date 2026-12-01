import { FeatureCatalogue } from "./feature-catalogue";

/**
 * The /features page body: the heading, then the catalogue. It lives on its
 * own page so the homepage can stay short; picks still reach the enquiry
 * form, because the interest store is mounted in the root layout.
 */
export function Features() {
  return (
    <section id="features" className="section section-first" aria-labelledby="features-title">
      <div className="wrap">
        <h1 id="features-title" className="section-title">
          Build your system
        </h1>
        <p className="section-lede section-lede-wide">
          Tick the features you&apos;re interested in and we&apos;ll sketch the
          system they make, with what each one needs from you. Then send them
          to us with your message: it&apos;s a starting point for the
          conversation, not a quote.
        </p>
        <FeatureCatalogue />
      </div>
    </section>
  );
}
