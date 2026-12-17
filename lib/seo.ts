import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

/** Per-page metadata with canonical URL, Open Graph and Twitter basics. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${siteConfig.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url, siteName: siteConfig.name, type: "website", locale: "en_IN" },
    twitter: { card: "summary", title, description },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  slogan: siteConfig.tagline,
  description: "A cybersecurity services and professional training company.",
  email: siteConfig.contact.businessEmail ?? undefined,
  telephone: siteConfig.contact.phones[0]?.tel,
  sameAs: [siteConfig.social.linkedin, siteConfig.social.instagram, siteConfig.social.youtube].filter(Boolean),
};

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${siteConfig.url}${it.path}` })),
});
