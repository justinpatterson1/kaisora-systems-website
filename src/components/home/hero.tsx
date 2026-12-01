import Link from "next/link";

import { ArrowIcon, MailIcon, WhatsAppIcon } from "@/components/icons";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/content/contact";
import { START_PROJECT_HREF } from "@/lib/content/nav";

import { SystemPanel } from "./system-panel";

/**
 * The opening: what we build and for whom, in the customer's words; the
 * primary action, with a direct line for people who would rather talk; and
 * proof right under it — a real production system at work, not a claim about one. The
 * caption says what the panel is, in plain words, before anyone has to read
 * the diagram.
 */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bloom" aria-hidden />
      <div className="wrap">
        <h1 id="hero-title" className="hero-title">
          Websites, online stores and systems for{" "}
          <span className="text-accent">Caribbean</span> businesses.
        </h1>
        <p className="hero-lede">
          Software that <strong>holds up</strong> after launch. We connect your
          tools, reduce repetitive work and build around how your business
          runs.
        </p>
        <div className="hero-actions">
          <a href={START_PROJECT_HREF} className="btn btn-primary">
            Start a project
            <ArrowIcon width={14} height={14} />
          </a>
          <a href="#offers" className="btn btn-ghost">
            See services and prices
          </a>
        </div>
        <TalkLine />

        <p id="system-caption" className="hero-caption">
          Below is a real online store we built, and how it works: the
          moving lights show an order travelling through it.{" "}
          <Link href="/work/sherryberries" className="hero-caption-link">
            See how we built it
          </Link>
        </p>
        <SystemPanel />
      </div>
    </section>
  );
}

/**
 * "Rather talk?": WhatsApp when the number is set (the channel Caribbean
 * clients reach for first), otherwise email. Renders nothing if neither is
 * configured, so there is never a dead link. Server-only: WHATSAPP_URL reads
 * a server env var.
 */
function TalkLine() {
  if (WHATSAPP_URL !== null) {
    return (
      <p className="hero-talk">
        Rather talk?{" "}
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon width={15} height={15} />
          Chat with us on WhatsApp
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
    );
  }
  if (CONTACT_EMAIL !== null) {
    return (
      <p className="hero-talk">
        Rather talk?{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>
          <MailIcon width={15} height={15} />
          Email {CONTACT_EMAIL}
        </a>
      </p>
    );
  }
  return null;
}
