import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable React strict mode for best practices
  reactStrictMode: true,

  // Optimise images (add your domain if self-hosting images)
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pressgangealing.co.uk",
      },
    ],
  },

  // Custom headers — security + cache policy
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/fonts/(.*)",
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
