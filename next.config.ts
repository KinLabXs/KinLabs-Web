import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML for GitHub Pages; the workflow sets NEXT_PUBLIC_BASE_PATH (e.g. "/KinLabs-Web").
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
  images: { loader: "custom", loaderFile: "./src/image-loader.ts" },
  // Lets phones on the local network load dev assets (JS) via the LAN IP.
  allowedDevOrigins: ["192.168.*.*"],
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
