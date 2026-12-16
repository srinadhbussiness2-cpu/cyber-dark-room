import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/content/services";
import { courses } from "@/lib/content/courses";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/about", "/services", ...services.map((s) => `/services/${s.slug}`),
    "/courses", ...courses.map((c) => `/courses/${c.slug}`),
    "/team", "/blog", "/faq", "/contact", "/privacy-policy", "/terms", "/cookies",
  ];
  return paths.map((p) => ({ url: `${siteConfig.url}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : p.split("/").length > 2 ? 0.7 : 0.8 }));
}
