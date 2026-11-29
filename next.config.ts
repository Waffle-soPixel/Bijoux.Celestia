import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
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
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
