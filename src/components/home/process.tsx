import { Reveal } from "@/components/ui";

const STEPS = [
  {
    title: "Discover",
    body: "We learn how your business runs, where the friction is, and what success has to look like.",
    you: "Tell us about the business, in a call or a message.",
  },
  {
    title: "Design the system",
    body: "We map the data, the integrations and the failure cases before writing code, and agree the scope with you.",
    you: "Approve the proposal and pay the 50% deposit.",
  },
  {
    title: "Build and test",
    body: "We build in small, reviewable pieces and test against real conditions: bad input, slow services, two people at once.",
    you: "Send content and access, and try each piece as it's ready.",
  },
  {
    title: "Launch and support",
    body: "We deploy with monitoring and backups in place, then support the system on terms agreed for your project.",
    you: "Pay the balance, approve go-live, and choose whether you want Kaisora Care.",
  },
] as const;

/**
 * How we work. The steps are a real sequence, so they carry numbers. Each
 * says what we do, then what the client does, so nobody is surprised by a
 * deposit or a request for logins. The payments match the terms in
 * PRODUCT.md ("Commercial Terms") and the FAQ.
 */
export function Process() {
  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div className="wrap">
        <h2 id="process-title" className="section-title">
          How we work
        </h2>
        <p className="section-lede">
          The same discipline on a five-page website as on a payments system:
          understand the business first, and agree the scope and the failure
          cases before development starts.
        </p>
        <Reveal as="ol" stagger className="steps">
          {STEPS.map((step) => (
            <li key={step.title} className="step">
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <p className="step-you">
                <span>You:</span> {step.you}
              </p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
