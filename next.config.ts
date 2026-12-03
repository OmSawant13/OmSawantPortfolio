import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/OmSawantPortfolio" : "";

const nextConfig: NextConfig = {
  // The site is fully static. cacheComponents is left off because the
  // `dynamic = "force-static"` exports needed for the GitHub Pages export
  // are not allowed alongside it.
  ...(isGithubPages
    ? {
        output: "export" as const,
        basePath,
        images: { unoptimized: true },
      }
    : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
