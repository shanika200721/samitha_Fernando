import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No backend: `npm run build` writes a plain static site to /out.
  output: "export",
  // Hides the round "N" developer button during `npm run dev`.
  devIndicators: false,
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
