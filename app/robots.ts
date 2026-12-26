import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/metadata";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      ...(siteConfig.isPublic ? { allow: "/" } : { disallow: "/" }),
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
