import type { MetadataRoute } from "next";
import { CASE_STUDIES, INSIGHTS, SERVICES, SITE } from "@/data/vcm";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/ugc",
    "/case-studies",
    "/insights",
    "/contact",
    "/careers",
    "/privacy-policy",
    "/terms",
  ].map((path) => ({
    url: `${SITE.url}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${SITE.url}/services/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const caseStudyRoutes = CASE_STUDIES.map((cs) => ({
    url: `${SITE.url}/case-studies/${cs.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const insightRoutes = INSIGHTS.map((a) => ({
    url: `${SITE.url}/insights/${a.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...caseStudyRoutes, ...insightRoutes];
}
