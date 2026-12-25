import type { MetadataRoute } from "next";
import { FEATURED_PROJECTS } from "@/data/projects";

const SITE_URL = "https://www.bhaskardev.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastUpdated = new Date("2026-12-25");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: lastUpdated,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: lastUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const caseStudyRoutes: MetadataRoute.Sitemap = FEATURED_PROJECTS.map(
    (project) => ({
      url: `${SITE_URL}/work/${project.slug}`,
      lastModified: lastUpdated,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  return [...staticRoutes, ...caseStudyRoutes];
}