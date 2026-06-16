import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/cba-sucre-website",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
