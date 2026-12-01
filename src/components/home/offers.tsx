import Link from "next/link";

import { ArrowIcon, PlusIcon } from "@/components/icons";
import { InterestLink } from "@/components/interests/interest-link";
import { Reveal } from "@/components/ui";
import {
  FEATURES,
  INDUSTRY_EXAMPLES,
  OFFER_NOTE,
  OFFERS,
  type Offer,
  type OfferPrice,
} from "@/lib/content/catalogue";
import { FEATURES_HREF } from "@/lib/content/nav";

/**
 * What we offer, in one place. Each card opens with what the customer wants
 * ("Sell online"), then the package name and its starting price, a plain
 * sentence, the first few included items (the rest behind "Show more"), and
 * one button into the enquiry with the offer attached and the form's service
 * filled in.
 *
 * This replaces the separate Solutions and After launch sections: the four
 * problems are the card headings, and Care carries the support story. The
 * old `#solutions` and `#services` links land here.
 */
export function Offers() {
  const named = OFFERS.filter((offer) => offer.id !== "custom-systems");
  const custom = OFFERS.find((offer) => offer.id === "custom-systems");

  return (
    <section id="offers" className="section section-first" aria-labelledby="offers-title">
      {/* Old inbound links to /#solutions and /#services land here. */}
      <span id="solutions" className="anchor-alias" aria-hidden />
      <span id="services" className="anchor-alias" aria-hidden />
      <div className="wrap">
        <h2 id="offers-title" className="section-title">
          What we can do for you
        </h2>
        <p className="section-lede">
          Pick the one closest to what you need. Prices are starting points,
          and we confirm everything after a short conversation about your
          business.
        </p>

        <Reveal as="ul" stagger className="offers">
          {named.map((offer) => (
            <li key={offer.id} className="offer">
              <OfferHead offer={offer} />
              <p className="offer-who">{offer.who}</p>
              <Scope offer={offer} />
              <div className="offer-foot">
                {offer.evidence ? (
                  <Link href={offer.evidence.href} className="offer-evidence">
                    {offer.evidence.label}
                  </Link>
                ) : (
                  <span />
                )}
                <InterestLink offerId={offer.id} service={offer.service} className="btn btn-ghost btn-sm">
                  {offer.cta}
                  <ArrowIcon width={14} height={14} />
                </InterestLink>
              </div>
            </li>
          ))}

          {custom && (
            <li className="offer offer-custom">
              <div>
                <OfferHead offer={custom} />
                <p className="offer-who">{custom.who}</p>
              </div>
              <ul className="offer-scope" aria-label={`Examples of ${custom.title}`}>
                {custom.scope.map((item) => (
                  <ScopeItem key={item} item={item} />
                ))}
              </ul>
              <InterestLink offerId={custom.id} service={custom.service} className="btn btn-ghost btn-sm">
                {custom.cta}
                <ArrowIcon width={14} height={14} />
              </InterestLink>
            </li>
          )}
        </Reveal>

        <p className="offer-note">{OFFER_NOTE}</p>

        <div className="examples-head">
          <h3 className="examples-title">What this looks like in practice</h3>
          <Link href={FEATURES_HREF} className="text-link">
            Browse all {FEATURES.length} features
            <ArrowIcon width={14} height={14} />
          </Link>
        </div>
        <ul className="examples">
          {INDUSTRY_EXAMPLES.map((example) => (
            <li key={example.title}>
              <h4>{example.title}</h4>
              <p>{example.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The customer's goal as the heading, then the package and its price. */
function OfferHead({ offer }: { offer: Offer }) {
  return (
    <div className="offer-head">
      <div>
        <h3>{offer.goal}</h3>
        <p className="offer-name">{offer.title}</p>
      </div>
      <Price price={offer.price} />
    </div>
  );
}

function Price({ price }: { price: OfferPrice }) {
  if ("quote" in price) {
    return <p className="offer-price offer-price-quote">{price.quote}</p>;
  }
  return (
    <p className="offer-price">
      <span className="offer-price-line">
        <span className="offer-price-from">From</span>{" "}
        <span className="offer-price-amount">{price.from}</span>
      </span>{" "}
      <span className="offer-price-basis">{price.basis}</span>
    </p>
  );
}

/** How many included items show before "Show more". Two rows of two. */
const SCOPE_VISIBLE = 4;

/**
 * What the starting price covers: the first few items, then the rest in a
 * native disclosure, so a card scans in seconds but nothing is hidden from
 * find-in-page, screen readers or visitors without JavaScript.
 */
function Scope({ offer }: { offer: Offer }) {
  /* Folding away a single line costs a click to save a line: show it. */
  const fold = offer.scope.length - SCOPE_VISIBLE >= 2;
  const shown = fold ? offer.scope.slice(0, SCOPE_VISIBLE) : offer.scope;
  const more = fold ? offer.scope.slice(SCOPE_VISIBLE) : [];

  return (
    <div className="offer-body" role="group" aria-label={`What ${offer.title} includes`}>
      <ul className="offer-scope">
        {shown.map((item) => (
          <ScopeItem key={item} item={item} />
        ))}
      </ul>
      {more.length > 0 && (
        <details className="offer-more">
          <summary>
            <PlusIcon width={12} height={12} aria-hidden />
            <span className="offer-more-closed">
              Show {more.length} more included
            </span>
            <span className="offer-more-open">Show less</span>
          </summary>
          <ul className="offer-scope">
            {more.map((item) => (
              <ScopeItem key={item} item={item} />
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

/** One included item. "SEO setup: …" lines lead with their label in bold. */
function ScopeItem({ item }: { item: string }) {
  const split = item.indexOf(": ");
  if (split === -1) return <li>{item}</li>;
  return (
    <li>
      <span>
        <strong>{item.slice(0, split)}:</strong> {item.slice(split + 2)}
      </span>
    </li>
  );
}
