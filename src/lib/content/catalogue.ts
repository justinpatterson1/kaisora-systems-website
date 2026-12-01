/**
 * The site's commercial content: the offers (the homepage's services), the
 * feature catalogue (/features) and the FAQ. Plain data with no icons or server-only code, so the
 * server (rendering, enquiry validation, email) and the browser (filtering,
 * selection) read the same records.
 *
 * Rules, from PRODUCT.md:
 * - Prices appear only where the owner approved one (OfferPrice), always as
 *   a starting price in TT dollars. No turnarounds, metrics or guarantees.
 * - A feature describes what can be scoped, not something every project gets.
 * - An offer's scope is what its starting price covers (see OFFER_NOTE), so
 *   every line must be deliverable at that price. "Label: detail" lines show
 *   the label in bold. SEO lines promise setup, never rankings; security
 *   lines name concrete measures, never an audit (PRODUCT.md).
 * - `evidence` links only to work that actually shows the capability, and
 *   founder experience is labelled as prior experience, never as client work.
 * - IDs are the enquiry's allowlist. Renaming one breaks nothing visible but
 *   changes what the server accepts, so keep them stable.
 */

export const OFFER_IDS = [
  "business-website",
  "commerce",
  "automation",
  "care",
  "custom-systems",
] as const;

export type OfferId = (typeof OFFER_IDS)[number];

export const FEATURE_CATEGORIES = [
  "commerce",
  "operations",
  "data-automation",
  "integrations",
] as const;

export type FeatureCategory = (typeof FEATURE_CATEGORIES)[number];

export const CATEGORY_LABELS: Record<FeatureCategory, string> = {
  commerce: "Commerce",
  operations: "Operations",
  "data-automation": "Data and automation",
  integrations: "Integrations",
};

export type Evidence = {
  href: string;
  label: string;
};

/**
 * A starting price the owner approved, or how the offer is quoted instead.
 * The approved amounts are recorded in PRODUCT.md ("Pricing"); never add one
 * that isn't. Each amount lives only here: the FAQ is built from these.
 */
export type OfferPrice =
  | {
      from: string;
      /** What the starting price covers, shown under it. */
      basis: string;
      /** The same price as a phrase for the cost FAQ; `{from}` is the amount. */
      phrase: string;
    }
  | { quote: string };

export type Offer = {
  id: OfferId;
  /** What the customer wants, in their words: the card's heading. */
  goal: string;
  /** The package name, shown under the goal and on the enquiry. */
  title: string;
  who: string;
  /** Pre-selects "What do you need?" when it is still empty. */
  service: string;
  scope: readonly string[];
  price: OfferPrice;
  cta: string;
  evidence?: Evidence;
};

export type Feature = {
  id: string;
  title: string;
  category: FeatureCategory;
  description: string;
  /** What the client has to provide or agree before it can be built. */
  needs: string;
  relatedOfferIds: readonly OfferId[];
  evidence?: Evidence;
};

export type FaqItem = { question: string; answer: string };

const SHERRYBERRIES: Evidence = {
  href: "/work/sherryberries",
  label: "Built for SherryBerries",
};

/** Short "you'll recognise this" examples under the services. */
export const INDUSTRY_EXAMPLES: readonly { title: string; body: string }[] = [
  { title: "Retail", body: "Online ordering, stock tracking and order fulfilment." },
  {
    title: "Service businesses",
    body: "Enquiries, quotations, bookings and job status.",
  },
  {
    title: "Education providers",
    body: "Programme information, registration enquiries and administrative workflows.",
  },
  {
    title: "Operations teams",
    body: "Validated imports, approvals, reconciliation and reporting.",
  },
];

export const OFFERS: readonly Offer[] = [
  {
    id: "business-website",
    goal: "Get your business online",
    title: "Kaisora Business Website",
    who: "A professional website that tells customers what you do and makes it easy to get in touch.",
    service: "Business website",
    scope: [
      "Works on phones and computers",
      "Your services explained clearly",
      "A contact form to your inbox",
      "Logins and files handed over",
      "SEO setup: page titles, descriptions and sitemap, in Google Search Console",
      "Site security: HTTPS, and a contact form protected from spam and bots",
    ],
    price: {
      from: "TT$1,000",
      basis: "Single-page website",
      phrase: "a single-page business website from {from}",
    },
    cta: "Discuss my website",
  },
  {
    id: "commerce",
    goal: "Sell online",
    title: "Kaisora Commerce",
    who: "An online store where customers browse, order and pay, with the tools to run it behind the scenes.",
    service: "E-commerce",
    scope: [
      "Products and shopping cart",
      "Online payments",
      "Stock tracking",
      "Order management",
      "Order confirmation emails",
      "A dashboard for the owner",
      "SEO setup: search-friendly product pages and sitemap, in Google Search Console",
      "Site security: HTTPS, secure sign-in and checkout, and abuse protection",
    ],
    price: {
      from: "TT$6,000",
      basis: "Base build, modules quoted separately",
      phrase: "an online store's base build from {from}, with modules quoted separately",
    },
    cta: "Discuss my store",
    evidence: { href: "/work/sherryberries", label: "See the SherryBerries case study" },
  },
  {
    id: "automation",
    goal: "Cut repetitive admin work",
    title: "Kaisora Workflow Automation",
    who: "The spreadsheet work, data entry and reports your team repeats, turned into a workflow that runs on its own and that your team can check.",
    service: "Business automation",
    scope: [
      "We map how it's done today",
      "Runs on a schedule",
      "Catches mistakes in the data",
      "Flags what needs a person",
      "AI help, with a person reviewing",
      "Set up and handed over",
      "Security: staff access controls and an activity history",
    ],
    price: { quote: "Quoted after discovery" },
    cta: "Discuss a workflow",
    evidence: {
      href: "/work/financial-data-automation",
      label: "Prior experience: financial data automation",
    },
  },
  {
    id: "care",
    goal: "Keep it running after launch",
    title: "Kaisora Care",
    who: "Ongoing care for the website or system we build, agreed separately from the build.",
    service: "Ongoing support",
    scope: [
      "Watching for errors",
      "Security and software updates",
      "Backup checks",
      "Fixing problems",
      "Small changes each month, where included",
    ],
    price: {
      from: "TT$500",
      basis: "Per month, terms agreed in writing",
      phrase: "ongoing support from {from} a month",
    },
    cta: "Ask about support",
  },
  {
    id: "custom-systems",
    goal: "Run your business from one system",
    title: "Custom Business Systems & Integrations",
    who: "Customer records, jobs, quotations and approvals in one place, or your existing tools connected so nobody types the same thing twice.",
    service: "Custom business systems",
    scope: [
      "Job and customer tracking",
      "Approval steps",
      "Reports from your data",
      "Revenue and commission calculations",
      "Connecting the tools you already use",
      "AI assistants",
      "Security: staff access controls and an activity history",
    ],
    price: { quote: "Quoted after consultation" },
    cta: "Discuss a custom system",
  },
];

export const OFFER_NOTE =
  "Starting prices are in Trinidad and Tobago dollars and cover what's described under each price; anything beyond that is quoted. Offers without a price are quoted once the scope is clear. Every proposal defines the deliverables, running costs, handover and support. Hosting, software subscriptions, payment fees and other third-party charges are identified separately where applicable.";

export const FEATURES: readonly Feature[] = [
  {
    id: "inventory-alerts",
    title: "Inventory and stock alerts",
    category: "commerce",
    description: "Track stock movements and identify products needing attention.",
    needs: "A defined stock source and update rules",
    relatedOfferIds: ["commerce"],
    evidence: SHERRYBERRIES,
  },
  {
    id: "local-payments",
    title: "Local payment integration",
    category: "commerce",
    description: "Connect a supported payment provider to your checkout.",
    needs: "A provider account, approval and API access",
    relatedOfferIds: ["commerce"],
    evidence: SHERRYBERRIES,
  },
  {
    id: "pickup-delivery",
    title: "Pickup and delivery workflows",
    category: "commerce",
    description: "Capture delivery details and manage fulfilment status.",
    needs: "Courier API access for automatic external tracking",
    relatedOfferIds: ["commerce"],
    evidence: SHERRYBERRIES,
  },
  {
    id: "order-notifications",
    title: "Order notifications",
    category: "commerce",
    description: "Send transactional order and fulfilment updates.",
    needs: "An email provider; SMS or WhatsApp automation is scoped separately",
    relatedOfferIds: ["commerce"],
    evidence: SHERRYBERRIES,
  },
  {
    id: "owner-dashboard",
    title: "Owner dashboard",
    category: "operations",
    description: "View orders, customers and useful business totals in one place.",
    needs: "An underlying application and defined data sources",
    relatedOfferIds: ["commerce", "custom-systems"],
    evidence: SHERRYBERRIES,
  },
  {
    id: "quotes-invoices",
    title: "Quotations and invoices",
    category: "operations",
    description: "Prepare quotations, track acceptance and generate invoices or receipts.",
    needs: "Agreed document fields, numbering and accounting requirements",
    relatedOfferIds: ["custom-systems"],
  },
  {
    id: "booking-deposits",
    title: "Booking and deposits",
    category: "operations",
    description: "Manage appointment requests, availability, deposit review and reminders.",
    needs: "Agreed staff calendars and payment verification rules",
    relatedOfferIds: ["custom-systems"],
  },
  {
    id: "customer-portal",
    title: "Customer portal",
    category: "operations",
    description: "Let customers view their orders, documents and request status.",
    needs: "Customer sign-in and access controls",
    relatedOfferIds: ["custom-systems"],
  },
  {
    id: "staff-access",
    title: "Staff access and activity history",
    category: "operations",
    description: "Control staff access and record important changes.",
    needs: "Agreed roles, recorded actions and retention",
    relatedOfferIds: ["custom-systems"],
    evidence: SHERRYBERRIES,
  },
  {
    id: "support-assistant",
    title: "Enquiry and support assistant",
    category: "operations",
    description:
      "Answer common customer questions from your own approved information, and hand anything else to your staff.",
    needs: "Approved source content and rules for when to hand over to a person",
    relatedOfferIds: ["custom-systems"],
  },
  {
    id: "automated-reports",
    title: "Automated reports",
    category: "data-automation",
    description: "Deliver scheduled operational summaries to the right people.",
    needs: "Agreed metrics and data access",
    relatedOfferIds: ["automation"],
  },
  {
    id: "spreadsheet-imports",
    title: "Spreadsheet imports",
    category: "data-automation",
    description: "Validate uploaded records and show what needs correction.",
    needs: "Agreed file formats and validation rules",
    relatedOfferIds: ["automation"],
  },
  {
    id: "payment-reconciliation",
    title: "Payment reconciliation",
    category: "data-automation",
    description: "Match payment records to orders and flag differences for review.",
    needs: "Authorised access to suitable payment data",
    relatedOfferIds: ["automation", "commerce"],
  },
  {
    id: "commission-rules",
    title: "Revenue and commission rules",
    category: "data-automation",
    description: "Apply agreed calculation rules and produce reviewable results.",
    needs: "Business rules, worked examples and an approval process",
    relatedOfferIds: ["automation", "custom-systems"],
    evidence: {
      href: "/work/revenue-processing-engine",
      label: "Prior experience: revenue processing",
    },
  },
  {
    id: "document-extraction",
    title: "Document extraction",
    category: "data-automation",
    description:
      "Read invoices, forms or receipts and turn them into records your team checks before they're saved.",
    needs: "Sample documents and validation rules",
    relatedOfferIds: ["automation"],
  },
  {
    id: "agent-workflows",
    title: "Agent-assisted workflows",
    category: "data-automation",
    description:
      "Draft follow-ups, sort incoming requests or prepare reports, with a person approving each action.",
    needs: "Clear limits on what it may do alone, and an AI provider account",
    relatedOfferIds: ["automation", "custom-systems"],
  },
  {
    id: "system-connections",
    title: "System connections",
    category: "integrations",
    description: "Exchange data between compatible business tools.",
    needs: "Documented APIs, licensing and permissions",
    relatedOfferIds: ["custom-systems"],
  },
  {
    id: "sync-monitoring",
    title: "Sync monitoring and exception handling",
    category: "integrations",
    description: "Surface failed transfers and records requiring investigation.",
    needs: "Agreed recovery and duplicate handling for each integration",
    relatedOfferIds: ["custom-systems", "automation"],
  },
];

/** The cost answer, built from the offers so prices are never typed twice. */
function costAnswer(): string {
  const phrases = OFFERS.flatMap((offer) =>
    "from" in offer.price ? [offer.price.phrase.replace("{from}", offer.price.from)] : [],
  );
  const listed =
    phrases.length > 1
      ? `${phrases.slice(0, -1).join("; ")}; and ${phrases[phrases.length - 1]}`
      : phrases.join("");
  const opening = listed ? `Starting prices are ${listed}. ` : "";
  return `${opening}Every project is quoted after we understand the scope, existing systems and running costs, and your proposal explains what is included and any third-party charges.`;
}

/**
 * Questions, in the order a prospect asks them: money and time first, then
 * what to bring and who owns the result, then what we can build. Ownership
 * and payment terms are the owner's standard positions (2026-11-30); a
 * proposal can vary them, and says so when it does. No turnaround times
 * (PRODUCT.md), so the timing answer explains what sets the schedule.
 */
export const FAQS: readonly FaqItem[] = [
  {
    question: "How much will my project cost?",
    answer: costAnswer(),
  },
  {
    question: "How does payment work?",
    answer:
      "Half to start and half at launch: a 50% deposit books the work, and the balance is due before your site or system goes live. Kaisora Care, if you want it, is a separate monthly fee. Your proposal sets out the amounts.",
  },
  {
    question: "How long will it take?",
    answer:
      "It depends on the scope, and on how soon we have your content and access to the tools involved. Your proposal sets out the schedule, and we plan around any date that can't move. If you need something live soon, a smaller first release is the way to get there.",
  },
  {
    question: "What do I need to have ready?",
    answer:
      "Less than you might think. It helps to know what your business does and who will use the system, what is manual or slow today, which tools, spreadsheets or data you already have, and any deadline. If some of that isn't clear yet, we work it out together in the first conversation.",
  },
  {
    question: "Who owns the website or software?",
    answer:
      "You do. Once the final invoice is paid, the domain, the logins, the content and the code are yours, and we hand them all over. Third-party services such as hosting or payment providers stay under their own terms, and your proposal lists them. If anything in a project works differently, the proposal says so before you agree to it.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes, through Kaisora Care. Building a system is a one-off project; keeping it healthy is ongoing work, so we agree it separately and you know what you're paying for. Coverage, response arrangements and any allowance for changes are set out in your proposal. New features are scoped on their own unless your agreement includes them.",
  },
  {
    question: "Can I start small?",
    answer:
      "Yes. We can agree a useful first release, get it live, and scope later improvements separately once you've seen it working.",
  },
  {
    question: "Do you only build websites?",
    answer:
      "No. We also build web applications, backend systems, integrations and automation around how your business runs.",
  },
  {
    question: "Can you improve an existing system?",
    answer:
      "Often, yes. We review what you have and recommend whether to improve it, connect it to other tools or replace it. The right approach depends on access, the state of the code and what you need it to do.",
  },
  {
    question: "Can you connect my POS or accounting software?",
    answer:
      "If the provider allows it. We first check whether it supports the integration you need and what access is available, and we confirm it's feasible before it goes into a proposal.",
  },
  {
    question: "Can you add AI to my business?",
    answer:
      "Where it fits, yes. We start by checking whether the task suits an AI assistant, decide what information it may see, and keep a person reviewing its actions. AI provider usage is a running cost, and your proposal states it separately.",
  },
];

/* Lookups, used by the browser store and by the enquiry Server Action. */

const OFFERS_BY_ID = new Map(OFFERS.map((offer) => [offer.id, offer]));
const FEATURES_BY_ID = new Map(FEATURES.map((feature) => [feature.id, feature]));

export function getOffer(id: string): Offer | undefined {
  return OFFERS_BY_ID.get(id as OfferId);
}

export function getFeature(id: string): Feature | undefined {
  return FEATURES_BY_ID.get(id);
}
