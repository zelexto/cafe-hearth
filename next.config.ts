import type { NextConfig } from "next";

const isPages = process.env.GITHUB_PAGES === "true";
const repo = "cafe-hearth";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
  },
  basePath: isPages ? `/${repo}` : undefined,
  assetPrefix: isPages ? `/${repo}/` : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: isPages ? `/${repo}` : "",
  },
  allowedDevOrigins: ["192.168.1.231", "192.168.*.*", "localhost"],
};

export default nextConfig;
