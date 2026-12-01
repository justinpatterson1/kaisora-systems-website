# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three client groups, all addressed at once (confirmed 2026-10-10):

- **Small and mid-sized businesses** in Trinidad & Tobago and the Caribbean that need a website, an online store, or manual processes automated.
- **Established companies** with existing systems that need integration, automation, backend or data work.
- **Startups and founders** who need a technical partner to build a new product.

They arrive judging whether Kaisora can be trusted with their system, and want to see what it builds, how it works, and how to start a conversation.

## Product Purpose

The site is the business website for **Kaisora Systems**, a software studio. It is no longer a personal portfolio. Success means a prospective client understands what Kaisora builds, believes it can deliver, and gets in touch.

## Positioning

Kaisora is an engineering-led studio, run by its founder, that builds systems meant to hold up in production: e-commerce, backend services and APIs, business process automation, database work and system integration. Its proof is depth that can be checked, such as architecture diagrams, failure modes handled and reliability decisions, not volume of logos.

## Operating Context

- Based in Trinidad & Tobago. Payment work includes WiPay and bank-transfer flows (see the SherryBerries case study).
- Each project gets a case study at `/work/[slug]`, driven by one record in `src/lib/content/case-studies.ts`.
- All copy lives in `src/lib/content/`.

## Capabilities and Constraints

- Services (current list in `src/lib/content/services.ts`): Web Application Development, Backend Systems & APIs, Business Process Automation, Database Solutions, System Integration, Technical Consulting. Only what can be delivered today: no mobile apps, no security audits.
- AI services are deliverable today (confirmed by the owner 2026-11-06): AI assistants that answer from approved information, document extraction, and agent-assisted workflows with a person reviewing actions. No AI case study exists yet, so describe them as capabilities and never invent results.
- Next.js 16 App Router, statically prerendered, Tailwind CSS 4, light and dark themes.
- Domain: kaisorasystems.com. Contact email: info@kaisorasystems.com (`src/lib/content/contact.ts`). Any value that is unset must hide the UI it drives rather than show a placeholder.

## Brand Commitments

- Name: **Kaisora Systems**. The studio speaks as "we".
- The founder, Justin Patterson (Software Developer & Systems Analyst), stays visible in a short founder section. Personal experience and education are condensed into it rather than kept as standalone portfolio sections.
- The name "Justin Patterson" should stay findable in metadata.
- Logo: the Pixel K mark with the KAISORA wordmark, from the owner-supplied brand sheet at brand/kaisora-pixel-k-sheet.png (supplied 2026-10-11). Brand colours are #7B2FF7, #0B0B0F and #FFFFFF.
- **Visual standing preference (2026-10-10):** a modern, techy look. Dark theme by default, with light mode available. It should sit alongside Vercel/Linear, Raycast/Supabase and Railway/Resend, and their craft level is the bar. The brand accent is the logo purple #7B2FF7, set by the owner. Convention executed at full fidelity, with no smuggled quirk.
- Primary homepage action: **start a project / enquire**. It leads to contact, where email is the primary channel.

## Evidence on Hand

- **SherryBerries E-Commerce Platform**: a real, live, public project with a repository. Every claim has been checked against the code.
- **Autistic Kids Connection**: a real, live website for a Curepe learning center (autistickidsconnect.com), built by Kaisora. Every claim has been checked against its code. It sits below SherryBerries as a secondary project.
- Case studies link to the live site only, never to a project's repository (owner decision, 2026-10-28).
- **Financial Data Automation, Market Pricing Automation, Revenue Processing Engine**: the founder's prior professional work, not Kaisora client work. Show them honestly as founder experience, and also as capability examples ("what we can build, based on this experience"). Never present them as Kaisora clients. Keep them generalized: no employer, vendor or system names, no figures.
- Founder photo in `public/images/about/`.
- **Testimonials** go in `src/lib/content/testimonials.ts`, only with the client's approved wording and attribution; the list is empty until one exists, and nothing renders while it is.
- **Absent, never fabricate:** testimonials, client logos, metrics or impact figures, team members beyond the founder, and completion dates for credentials.
- **Pricing (approved by the owner 2026-11-06):** starting prices in TT dollars for three offers only: Kaisora Business Website from TT$1,000 (single-page website), Kaisora Commerce from TT$6,000 (base build, modules quoted separately) and Kaisora Care from TT$500 a month. Workflow Automation and custom work have no published price. Never invent or extrapolate other prices, and keep prices out of structured data.

## Commercial Terms

Standard positions, set by the owner 2026-11-30 and stated in the FAQ. A proposal can vary them, and says so when it does.

- **Ownership:** once the final invoice is paid, the client owns the domain, logins, content and code, and all of it is handed over. Third-party services stay under their own terms.
- **Payment:** a 50% deposit to start, the balance due before launch. Kaisora Care is a separate monthly fee.
- **Reply time:** every enquiry is answered within one business day (`REPLY_TIME` in `src/lib/content/contact.ts`).
- **Plain language:** the homepage system panel describes each part in a business owner's words; technology names stay in the case studies.

## Product Principles

1. Every claim survives the question "what exactly was done?"
2. Be honest about scale: a founder-led studio with checkable depth, not an agency pretending to be big.
3. Lead with the client's problem and Kaisora's capability, then the person behind it.
4. Nothing on the page is a placeholder. Missing values hide their UI.
