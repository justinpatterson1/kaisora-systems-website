import type { MetadataRoute } from "next";

import { CASE_STUDIES, caseStudyHref } from "@/lib/content/case-studies";
import { FEATURES_HREF } from "@/lib/content/nav";
import { SITE_URL } from "@/lib/site-url";

/** sitemap.xml — the homepage, the feature catalogue and every case study (Prompt 21). */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}${FEATURES_HREF}`, changeFrequency: "monthly", priority: 0.9 },
    ...CASE_STUDIES.map((study) => ({
      url: `${SITE_URL}${caseStudyHref(study)}`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
