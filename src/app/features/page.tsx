import type { Metadata } from "next";

import { Features } from "@/components/home/features";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { SITE_NAME } from "@/lib/content/profile";
import { FEATURES_HREF } from "@/lib/content/nav";

/* The page's heading and its nav label, so the tab matches both. */
const TITLE = "Build your system";
const DESCRIPTION =
  "Pick the features your business needs, from online payments and stock alerts to automated reports, and send them to Kaisora Systems with your enquiry.";

/* Every top-level key the root layout sets and this page doesn't is
   inherited whole, so Open Graph and Twitter are restated here. */
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: FEATURES_HREF },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: FEATURES_HREF,
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  },
};

/** `/features`: the feature catalogue, then the contact section with the picks attached. */
export default function FeaturesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Features />
      </main>
      <SiteFooter />
    </>
  );
}
