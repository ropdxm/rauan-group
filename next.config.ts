import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No server: `npm run build` writes a plain static site to ./out
  output: "export",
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
