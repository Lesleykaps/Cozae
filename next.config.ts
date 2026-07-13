import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Skip server-side optimization — browser fetches Unsplash directly.
    // Avoids /_next/image timeouts when Unsplash is slow / network is flaky.
    // (Trade-off: no automatic resize/AVIF/WebP. Fine for an Unsplash-driven dev site.)
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
    ],
  },
};

export default nextConfig;
