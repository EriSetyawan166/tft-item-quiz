import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/tft-item-quiz",
  assetPrefix: "/tft-item-quiz",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
