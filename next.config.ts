import type { NextConfig } from "next";
import os from "node:os";
import { CACHE_DURATIONS } from "./src/config/cache";

function getLocalDevOrigins(): string[] {
  const origins = new Set<string>(["localhost", "127.0.0.1"]);
  const nets = os.networkInterfaces();
  for (const entries of Object.values(nets)) {
    for (const net of entries ?? []) {
      if (net.family === "IPv4" && !net.internal) {
        origins.add(net.address);
      }
    }
  }
  return Array.from(origins);
}

const nextConfig: NextConfig = {
  allowedDevOrigins: getLocalDevOrigins(),
  images: {
    minimumCacheTTL: CACHE_DURATIONS.IMAGE_MINIMUM_TTL_SECONDS,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "knyhyjmvmyqmaotgjwib.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  experimental: {
    agentUpgrade: "security",
    // Retry up to 3 times on EPERM race conditions (Windows)
    staticGenerationRetryCount: 3,
    // Reduce parallel workers to avoid mkdir EPERM conflicts on Windows
    staticGenerationMaxConcurrency: 4,
  },
  async headers() {
    return [
      {
        source: "/:path*.(webp|png|jpg|jpeg|svg|otf|ttf|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: `public, max-age=${CACHE_DURATIONS.STATIC_ASSET_MAX_AGE_SECONDS}, immutable`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
