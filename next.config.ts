import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // For standard Webpack builds
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/i,
      use: ["@svgr/webpack"],
    });
    return config;
  },
  images: {
    remotePatterns: [
      new URL(
        "https://res.cloudinary.com/dfsk9idjx/image/upload/v1798658679/Futuristic_Armored_Portrait_on_Transparency_r80spz.png",
      ),
    ],
  },

  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
