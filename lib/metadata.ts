import type { Metadata } from "next";
import { profile } from "@/lib/site-content";
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const siteConfig = {
  name: profile.name,
  description: profile.description,
  url: configuredUrl || "http://127.0.0.1:3000",
  ogImage: "/torian-avatar.png",
  isPublic: Boolean(configuredUrl),
};
export function createMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  noIndex = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
}): Metadata {
  const pageTitle = title
    ? `${title} · ${profile.name}`
    : `${profile.name} · AI 内容与工具实践`;
  return {
    title: pageTitle,
    description,
    alternates: { canonical: path },
    robots: {
      index: siteConfig.isPublic && !noIndex,
      follow: siteConfig.isPublic && !noIndex,
    },
    openGraph: {
      type: "website",
      locale: "zh_CN",
      title: pageTitle,
      description,
      siteName: profile.name,
      url: new URL(path, siteConfig.url).href,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1254,
          height: 1254,
          alt: `${profile.name}的个人网站`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [siteConfig.ogImage],
    },
  };
}
export const baseMetadata: Metadata = {
  ...createMetadata({}),
  metadataBase: new URL(siteConfig.url),
  authors: [{ name: profile.name }],
  creator: profile.name,
  publisher: profile.name,
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-icon.png",
  },
};
