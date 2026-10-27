import type { NextConfig } from "next";

// A static site: `next build` writes plain HTML, CSS and JS to `out/`,
// which any static host (GitHub Pages, Netlify, Vercel) can serve.
//
// PAGES_BASE_PATH is set by the GitHub Pages workflow: empty for a <user>.github.io
// repository, "/<repo>" for a project repository. Locally it is empty.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
