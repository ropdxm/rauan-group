import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No server: `npm run build` writes a plain static site to ./out
  output: "export",
  // Every page is a folder with index.html, so it opens on any hosting without extra settings.
  trailingSlash: true,
  // The two languages have separate root layouts, so the page for a wrong address stands alone.
  experimental: { globalNotFound: true },
  // public/images holds each picture pre-sized to these widths.
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [640, 1080, 1400, 2000],
    imageSizes: [],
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
