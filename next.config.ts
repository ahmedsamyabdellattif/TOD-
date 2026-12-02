import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [90],
    minimumCacheTTL: 31536000,
  },
  async redirects() {
    return [
      "about",
      "approach",
      "associates",
      "services",
      "who-we-work-with",
      "library",
      "contact",
      "privacy",
      "terms",
    ].map((p) => ({
      source: `/${p}`,
      destination: `/en/${p}`,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};
export default config;
