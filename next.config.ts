import type { NextConfig } from "next";

const configuracionNext: NextConfig = {
  // La base no necesita servicios externos.
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default configuracionNext;
