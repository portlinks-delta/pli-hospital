import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // Keep the dev badge away from the sidebar switcher
  devIndicators: { position: "bottom-right" },
  experimental: {
    // All data comes from localStorage, so pages render only in the browser.
    // Next.js cannot run its dev-only instant navigation check on such pages.
    instantInsights: { validationLevel: "manual-warning" },
  },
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
