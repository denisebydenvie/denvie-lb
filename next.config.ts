import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Keystatic GitHub mode redirects localhost to 127.0.0.1 in dev (needed for its app setup).
  allowedDevOrigins: ["127.0.0.1"],
  // 85 for product/editorial photos (most sources are 720p Reel frames; less compression helps).
  images: { qualities: [75, 85] },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
