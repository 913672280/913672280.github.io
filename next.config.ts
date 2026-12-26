import type { NextConfig } from "next";
const staticExport = process.env.STATIC_EXPORT === "1";
const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  ...(staticExport && {
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};
export default nextConfig;
