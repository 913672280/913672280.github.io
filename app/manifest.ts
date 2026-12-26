import type { MetadataRoute } from "next";
import { profile } from "@/lib/site-content";
export const dynamic = "force-static";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name}的个人网站`,
    short_name: profile.name,
    description: profile.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0a0a0a",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icon-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
